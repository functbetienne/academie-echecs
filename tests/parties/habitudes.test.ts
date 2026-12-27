import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { rejouer } from '../../src/jeu/analyse';
import { habitudes, traits, type Trait } from '../../src/parties/habitudes';
import type { Moment, VraiePartie } from '../../src/progression/types';

const uci = (san: string) => {
  const j = new Chess();
  for (const s of san.split(' ')) j.move(s);
  return j.history({ verbose: true }).map((c) => c.from + c.to + (c.promotion ?? '')).join(' ');
};
const moment = (coups: string, demiCoup: number, meilleur: string, o: Partial<Moment> = {}): Moment => ({
  fen: rejouer({ coups: coups.split(' ').slice(0, demiCoup).join(' ') }).fen(),
  demiCoup, joue: coups.split(' ')[demiCoup], acceptes: [meilleur], sorte: 'perte', valeur: 300, rang: 300, ...o,
});
let n = 0;
const partie = (o: Partial<VraiePartie> = {}): VraiePartie => {
  const jour = `2026-12-${String(++n % 28 + 1).padStart(2, '0')}`;
  return { id: `p${n}`, date: jour, cree: jour, maj: jour, camp: 'w', coups: CALME, issue: 'nulle', moments: [], ...o };
};

const CALME = uci('e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 c3 O-O');
const PIECE = uci('e4 e5 Nf3 Nc6 Nxe5 Nxe5 d4 Nc6');
const MAT = uci('e4 e5 Bc4 Nc6 Qh5 Nf6 Nf3 g6');
// Le roi reste en e1 pendant douze coups, dames présentes.
const CENTRE = uci('e4 e5 Nf3 Nc6 Bc4 Bc5 d3 d6 c3 Nf6 h3 h6 a3 a6 b4 Ba7 Nbd2 O-O Bb3 Re8 Nf1 Be6 Ng3 Qd7 Bd2');
const FINALE: Moment = { fen: '8/5pk1/6p1/8/8/1P3KP1/5P2/8 w - - 0 40', demiCoup: 78, joue: 'f3e4', acceptes: ['b3b4'], sorte: 'perte', valeur: 300, rang: 300 };

const pieceDonnee = () => partie({ coups: PIECE, moments: [moment(PIECE, 4, 'f1b5')] });
const matManque = () => partie({ coups: MAT, moments: [moment(MAT, 6, 'h5f7', { sorte: 'mat-rate', valeur: 1, rang: 1000 })] });
const enFinale = () => partie({ moments: [FINALE] });
const cles = (p: VraiePartie) => [...traits(p)].sort();
const noms = (l: VraiePartie[]) => habitudes(l).liste.map((h) => h.trait);
const fois = (k: number, f: () => VraiePartie) => Array.from({ length: k }, f);

describe('ce qu’une partie montre', () => {
  it('une partie sans erreur ne montre rien', () => expect(cles(partie())).toEqual([]));

  it('une pièce perdue, au début de la partie', () => expect(cles(pieceDonnee())).toEqual<Trait[]>(['ouverture', 'piece']));

  it('une pièce à portée, même si l’adversaire ne l’a pas prise', () => {
    // Après 4.Cxe5, le cavalier noir pouvait reprendre ; il joue autre chose.
    const coups = uci('e4 e5 Nf3 Nc6 Nxe5 d6 Nf3 Nf6');
    expect(cles(partie({ coups, moments: [moment(coups, 4, 'f1b5', { replique: 'c6e5' })] }))).toContain('piece');
  });

  it('un mat manqué ; un mat permis dans une partie déjà perdue ne compte pas', () => {
    expect(cles(matManque())).toContain('mat');
    const m = moment(MAT, 6, 'h5f7', { sorte: 'mat-permis', valeur: 3, rang: 300 });
    expect(cles(partie({ coups: MAT, moments: [m] }))).not.toContain('mat');
  });

  it('un thème manqué : la fourchette', () => {
    const m: Moment = { fen: '2kr1r2/ppp3pp/2nb4/8/3P2n1/1B2B3/PPP3PP/2KR2NR w - - 7 16', demiCoup: 30, joue: 'e3g5', acceptes: ['b3e6'], sorte: 'perte', valeur: 300, rang: 300 };
    expect(cles(partie({ moments: [m] }))).toEqual(['fourchette']);
  });

  it('la phase est celle du moment le plus coûteux ; le milieu de partie n’est jamais noté', () => {
    expect(cles(enFinale())).toEqual(['finale']);
    const pire = { ...FINALE, valeur: 900, rang: 900 };
    expect(cles(partie({ coups: PIECE, moments: [moment(PIECE, 4, 'f1b5'), pire] }))).toContain('finale');
    expect(cles(partie({ coups: PIECE, moments: [moment(PIECE, 4, 'f1b5'), pire] }))).not.toContain('ouverture');
    const milieu: Moment = { ...FINALE, fen: 'r2q1rk1/ppp2ppp/2np1n2/4p3/4P3/2NP1N2/PPP2PPP/R2Q1RK1 w - - 0 11', demiCoup: 20, joue: 'h2h3', acceptes: ['a2a3'] };
    expect(cles(partie({ moments: [milieu] }))).toEqual([]);
  });

  it('le roi encore au centre au 12e coup, dames présentes', () => {
    expect(cles(partie({ coups: CENTRE }))).toEqual(['roi']);
    expect(cles(partie({ coups: CENTRE, camp: 'b' }))).toEqual([]);
  });
});

describe('habitudes', () => {
  it('rien avant cinq parties revues, et on dit combien il en manque', () => {
    const l = [...fois(4, pieceDonnee), partie({ moments: undefined })];
    expect(habitudes(l)).toEqual({ sur: 4, manque: 1, liste: [] });
  });

  it('au moins trois parties et 40 %', () => {
    expect(noms([...fois(3, enFinale), ...fois(2, partie)])).toEqual(['finale']);
    expect(noms([...fois(2, enFinale), ...fois(3, partie)])).toEqual([]);
    expect(noms([...fois(3, enFinale), ...fois(5, partie)])).toEqual([]);
    expect(noms([...fois(4, enFinale), ...fois(6, partie)])).toEqual(['finale']);
  });

  it('un chiffre, les parties en preuve, un travail', () => {
    const l = [...fois(3, enFinale), ...fois(2, partie)];
    const [h] = habitudes(l).liste;
    expect(h.texte).toBe('Dans 3 de tes 5 dernières parties revues, ton erreur la plus coûteuse arrive en finale.');
    expect(h.parties).toEqual(l.slice(0, 3).map((p) => p.id));
    expect(h.cible).toEqual({ theme: 'finale' });
    expect(habitudes(fois(5, enFinale)).liste[0].texte).toMatch(/^Dans chacune de tes 5 dernières parties revues, /);
  });

  it('seules comptent les dix plus récentes, dans l’ordre reçu', () => {
    expect(habitudes([...fois(10, partie), ...fois(5, enFinale)])).toMatchObject({ sur: 10, manque: 0, liste: [] });
  });

  it('la plus fréquente d’abord, trois au plus', () => {
    const tout = () => partie({ coups: MAT, moments: [...matManque().moments!, ...pieceDonnee().moments!.map((m) => ({ ...m, replique: 'c6e5' }))] });
    const l = [...fois(3, tout), ...fois(2, pieceDonnee)];
    const liste = habitudes(l).liste;
    expect(liste.length).toBeLessThanOrEqual(3);
    expect(liste.map((h) => h.parties.length)).toEqual([...liste.map((h) => h.parties.length)].sort((a, b) => b - a));
    expect(liste[0].trait).toBe('piece');
  });

  it('résultats par couleur : quatre parties de chaque côté et un net écart', () => {
    const joue = (camp: 'w' | 'b', issue: VraiePartie['issue']) => () => partie({ camp, issue });
    const l = [...fois(4, joue('w', 'victoire')), ...fois(3, joue('b', 'defaite')), partie({ camp: 'b', issue: 'nulle' })];
    const [h] = habitudes(l).liste;
    expect(h).toMatchObject({ trait: 'couleur', cible: null, parties: l.slice(4).map((p) => p.id) });
    expect(h.texte).toBe('Tu marques 4 points sur 4 avec les Blancs, et ½ sur 4 avec les Noirs.');
    expect(habitudes(l.slice(1)).liste).toEqual([]);
    expect(habitudes([...fois(3, joue('w', 'victoire')), joue('w', 'defaite')(), ...fois(2, joue('b', 'victoire')), ...fois(2, joue('b', 'defaite'))]).liste).toEqual([]);
  });

  it('jamais « reine », ni « toujours » ni « jamais »', () => {
    const l = [...fois(5, matManque), ...fois(5, pieceDonnee)];
    for (const h of habitudes(l).liste) expect(h.texte).not.toMatch(/reine|toujours|jamais/i);
  });
});
