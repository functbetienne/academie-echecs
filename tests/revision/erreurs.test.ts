import { describe, expect, it } from 'vitest';
import { calculerBilan } from '../../src/bilan/bilan';
import type { Catalogue } from '../../src/contenu/types';
import type { ErreurPartie, Progression } from '../../src/progression/types';
import { progressionVide } from '../../src/progression/verrou';
import { exercicesDesErreurs } from '../../src/revision/erreurs';
import { aReviser, exercicesARevoir, prochaineRevision } from '../../src/revision/revision';

const FEN = 'r1b1kbnr/pppp1ppp/8/4N1q1/2BnP3/8/PPPP1PPP/RNBQK2R w KQkq - 1 5';
const erreur = (o: Partial<ErreurPartie> = {}): ErreurPartie => ({
  id: 'partie/p-1/0', fen: FEN, joue: 'e5f7', acceptes: ['c4f7', 'e1g1'], cree: '2026-12-25T10:00:00.000Z', ...o,
});
const avec = (erreurs: unknown, o: Partial<Progression> = {}): Progression => ({ ...progressionVide(), erreurs: erreurs as ErreurPartie[], ...o });
const vide: Catalogue = { niveaux: [], glossaire: {} };
const T = new Date('2026-12-26T12:00:00.000Z');

describe('exercicesDesErreurs', () => {
  it('une erreur devient un exercice « trouve le coup »', () => {
    const b = exercicesDesErreurs(avec([erreur()])).get('partie/p-1/0')!;
    expect(b).toMatchObject({ type: 'exercice-coup', id: 'partie/p-1/0', fen: FEN, lignes: [['c4f7'], ['e1g1']] });
    expect(b.consigneHtml).toContain('25 décembre');
    expect(b.consigneHtml).toContain('Cxf7');
    expect(b.consigneHtml).toContain('Trouve mieux');
    expect(b.explicationHtml).toContain('Fxf7+');
    expect(b.moteur).toBeUndefined();
  });

  it('une erreur abîmée est ignorée, sans casser la page', () => {
    const abimees = [erreur({ id: 'a', fen: 'x' }), erreur({ id: 'b', joue: 'a1a8' }), erreur({ id: 'c', acceptes: [] }), erreur({ id: 'd', acceptes: ['h1h8'] }), null, { id: 'e' }];
    expect([...exercicesDesErreurs(avec([...abimees, erreur()])).keys()]).toEqual(['partie/p-1/0']);
    expect(exercicesDesErreurs(avec('n’importe quoi')).size).toBe(0);
    expect(exercicesDesErreurs(progressionVide()).size).toBe(0);
  });
});

describe('erreurs dans la Révision', () => {
  const resultat = (reussi: boolean, palier: number) => ({ exercices: { 'partie/p-1/0': { reussi, palier, derniere: '2026-12-25T10:00:00.000Z' } } });
  it('ratée : tout de suite', () => {
    const p = avec([erreur()], resultat(false, 0));
    expect(aReviser(vide, p, T)).toBe(1);
    expect(exercicesARevoir(vide, p, T).map((b) => b.id)).toEqual(['partie/p-1/0']);
  });
  it('trouvée : trois jours plus tard', () => {
    const p = avec([erreur()], resultat(true, 1));
    expect(aReviser(vide, p, T)).toBe(0);
    expect(prochaineRevision(vide, p, T)?.toISOString()).toBe('2026-12-28T10:00:00.000Z');
    expect(aReviser(vide, p, new Date('2026-12-28T10:00:00.000Z'))).toBe(1);
  });
  it('le Bilan ne change pas', () => {
    const p = avec([erreur()], resultat(false, 0));
    expect(calculerBilan(vide, p)).toEqual(calculerBilan(vide, progressionVide()));
  });
});
