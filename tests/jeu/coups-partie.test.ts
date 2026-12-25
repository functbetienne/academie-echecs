import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { aReprendre, avecCoup, lisible, nouvellePartie, peutReprendre, reprendreCoup, resumePartie, terminee } from '../../src/jeu/coups-partie';
import type { Progression } from '../../src/progression/types';
import { progressionVide } from '../../src/progression/verrou';

const T = new Date('2026-12-25T10:00:00.000Z');
const partie = (camp: 'w' | 'b', coups = '') => ({ ...nouvellePartie(camp, 1, T, () => 0.5), coups });

describe('partie jouée', () => {
  it('nouvelle partie : en cours, sans coup, avec un identifiant simple', () => {
    const p = nouvellePartie('b', 2, T);
    expect(p).toMatchObject({ camp: 'b', niveau: 2, coups: '', debut: T.toISOString() });
    expect(p.issue).toBeUndefined();
    expect(p.id).toMatch(/^[a-z0-9-]+$/);
    expect(nouvellePartie('b', 2, T).id).not.toBe(p.id);
  });

  it('avecCoup ajoute à la suite', () => expect(avecCoup(avecCoup(partie('w'), 'e2e4'), 'e7e5').coups).toBe('e2e4 e7e5'));

  it('reprendre : le coup de l’élève et la réponse disparaissent, le coup repris est noté', () => {
    const p = reprendreCoup(partie('w', 'e2e4 e7e5 g1f3 b8c6'));
    expect(p.coups).toBe('e2e4 e7e5');
    const j = new Chess();
    j.move('e4');
    j.move('e5');
    expect(p.repris).toEqual([{ fen: j.fen(), coup: 'g1f3' }]);
    expect(reprendreCoup(partie('w', 'e2e4 e7e5 g1f3')).coups).toBe('e2e4 e7e5'); // Stockfish réfléchissait
    expect(reprendreCoup(partie('b', 'e2e4 e7e5 g1f3')).coups).toBe('e2e4');
  });

  it('20 coups repris au plus, les derniers', () => {
    let p = partie('w', 'e2e4 e7e5');
    for (let k = 0; k < 25; k++) p = reprendreCoup({ ...p, coups: `e2e4 e7e5 ${k < 5 ? 'a2a3' : 'h2h3'}` });
    expect(p.repris).toHaveLength(20);
    expect(p.repris!.every((r) => r.coup === 'h2h3')).toBe(true);
  });

  it('peutReprendre : seulement après un coup de l’élève, partie en cours', () => {
    expect(peutReprendre(partie('w'))).toBe(false);
    expect(peutReprendre(partie('w', 'e2e4'))).toBe(true);
    expect(peutReprendre(partie('b', 'e2e4'))).toBe(false);
    expect(peutReprendre(partie('b', 'e2e4 e7e5'))).toBe(true);
    expect(peutReprendre({ ...partie('w', 'e2e4'), issue: 'abandon' })).toBe(false);
  });

  it('terminee : mat, pat et répétition, pour les deux camps', () => {
    const MAT = 'f2f3 e7e5 g2g4 d8h4';
    const PAT = 'e2e3 a7a5 d1h5 a8a6 h5a5 h7h5 h2h4 a6h6 a5c7 f7f6 c7d7 e8f7 d7b7 d8d3 b7b8 d3h7 b8c8 f7g6 c8e6';
    const TROIS = 'g1f3 g8f6 f3g1 f6g8 g1f3 g8f6 f3g1 f6g8';
    expect(terminee(partie('w', MAT)).issue).toBe('defaite');
    expect(terminee(partie('b', MAT)).issue).toBe('victoire');
    expect(terminee(partie('w', PAT)).issue).toBe('nulle');
    expect(terminee(partie('b', TROIS)).issue).toBe('nulle');
    const enCours = partie('w', 'e2e4');
    expect(terminee(enCours)).toBe(enCours);
  });

  it('aReprendre : la partie en cours, sauf si l’élève n’y a aucun coup', () => {
    const p = (x: object) => ({ ...progressionVide(), parties: [x] }) as Progression;
    const cours = partie('w', 'e2e4');
    expect(aReprendre(p(cours))).toBe(cours);
    expect(aReprendre(p(partie('w', '')))).toBeUndefined();
    expect(aReprendre(p(partie('b', 'e2e4')))).toBeUndefined();
    expect(aReprendre(p({ ...cours, issue: 'abandon' }))).toBeUndefined();
    expect(aReprendre(progressionVide())).toBeUndefined();
  });

  it('lisible : faux si un coup est impossible', () => {
    expect(lisible(partie('w', 'e2e4 e7e5'))).toBe(true);
    expect(lisible(partie('w', 'e2e5'))).toBe(false);
    expect(lisible({ ...partie('w'), coups: undefined as unknown as string })).toBe(false);
  });

  it('résumé dans la liste des parties', () => {
    const m = { fen: '', demiCoup: 0, joue: '', acceptes: [], sorte: 'perte' as const, valeur: 200 };
    const p = partie('w', 'f2f3 e7e5 g2g4 d8h4');
    expect(resumePartie({ ...p, issue: 'defaite' })).toBe('Perdue en 2 coups · à analyser');
    expect(resumePartie({ ...p, issue: 'defaite', moments: [] })).toBe('Perdue en 2 coups · aucune erreur nette');
    expect(resumePartie({ ...p, issue: 'abandon', moments: [m, { ...m, trouve: true }] })).toBe('Abandonnée après 2 coups · 2 moments clés, dont 1 à revoir');
    expect(resumePartie({ ...p, issue: 'defaite', moments: [m, m] })).toBe('Perdue en 2 coups · 2 moments clés à revoir');
    expect(resumePartie({ ...p, issue: 'nulle', moments: [{ ...m, trouve: false }] })).toBe('Nulle en 2 coups · 1 moment clé');
  });
});
