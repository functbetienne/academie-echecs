import { describe, expect, it } from 'vitest';
import type { Ligne } from '../../scripts/moteur/regles';
import { verifierCatalogue, type Analyseur, type Cache } from '../../scripts/moteur/verifier';
import type { Bloc, Catalogue, Eval } from '../../src/contenu/types';

const DEPART = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const APRES_E4_E5 = 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2';
const MATE = 'r1bqkb1r/pppp1Qpp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 4';

type Appel = { fen: string; multipv: number; coups?: string[] };

/** Faux moteur : MultiPV tiré de `table`, recherche restreinte notée d'après `scores` (0 par défaut). */
function faux(table: Record<string, Ligne[]>, scores: Record<string, number> = {}) {
  const appels: Appel[] = [];
  const analyser: Analyseur = async (fen, o) => {
    appels.push({ fen, multipv: o.multipv, coups: o.coups });
    if (o.coups?.length) return [{ coup: o.coups[0], score: { cp: scores[o.coups[0]] ?? 0 } }];
    return (table[fen] ?? []).slice(0, o.multipv);
  };
  return { analyser, appels };
}

function catalogue(blocs: Bloc[], o: { bonus?: Bloc[]; examen?: Bloc[]; aRetenir?: Bloc[] } = {}): Catalogue {
  return {
    glossaire: {},
    niveaux: [
      {
        numero: 0,
        titre: 'Test',
        examen: { niveau: 0, titre: 'Examen', blocs: o.examen ?? [] },
        modules: [
          {
            id: 'm1',
            niveau: 0,
            ordre: 1,
            titre: 'Module',
            etapes: [{ id: 'exercices', titre: 'Exercices', blocs }],
            bonus: (o.bonus ?? []) as Catalogue['niveaux'][0]['modules'][0]['bonus'],
            aRetenir: o.aRetenir ?? [],
          },
        ],
      },
    ],
  };
}

const coup = (id: string, lignes: string[][], fen = DEPART, moteur?: 'libre' | 'ouverture' | 'plan'): Bloc => ({
  type: 'exercice-coup',
  id,
  fen,
  lignes,
  consigneHtml: '',
  ...(moteur ? { moteur } : {}),
});
const texte = (fen: string, e: Eval): Bloc => ({ type: 'texte', html: '', position: { fen, eval: e } });

const L = (coup: string, cp: number): Ligne => ({ coup, score: { cp } });

describe('verifierCatalogue', () => {
  it('exercice moteur libre : aucune analyse', async () => {
    const f = faux({});
    const r = await verifierCatalogue(catalogue([coup('x', [['e2e4']], DEPART, 'libre')]), f.analyser, {});
    expect(f.appels).toEqual([]);
    expect(r.problemes).toEqual([]);
    expect(r.analyses).toBe(0);
  });

  it('exercice ouverture : coup sain accepté malgré une alternative, coups de l’adversaire non analysés', async () => {
    const f = faux({ [DEPART]: [L('e2e4', 40), L('d2d4', 38)], [APRES_E4_E5]: [L('g1f3', 45), L('f1c4', 20)] });
    const r = await verifierCatalogue(catalogue([coup('x', [['e2e4', 'e7e5', 'f1c4']], DEPART, 'ouverture')]), f.analyser, {});
    expect(r.problemes).toEqual([]);
    expect(f.appels.map((a) => a.fen)).toEqual([DEPART, APRES_E4_E5]);
  });

  it('exercice ouverture : coup qui perd plus de 0,60 pion signalé', async () => {
    const f = faux({ [DEPART]: [L('e2e4', 40)] }, { g2g4: -50 });
    const r = await verifierCatalogue(catalogue([coup('x', [['g2g4']], DEPART, 'ouverture')]), f.analyser, {});
    expect(r.problemes).toHaveLength(1);
  });

  it('exercice plan : coup sain accepté malgré une alternative', async () => {
    const f = faux({ [DEPART]: [L('e2e4', 40), L('d2d4', 38)] });
    const r = await verifierCatalogue(catalogue([coup('x', [['d2d4']], DEPART, 'plan')]), f.analyser, {});
    expect(r.problemes).toEqual([]);
  });

  it('exercice plan : coup qui perd plus de 0,60 pion signalé', async () => {
    const f = faux({ [DEPART]: [L('e2e4', 40)] }, { g2g4: -50 });
    const r = await verifierCatalogue(catalogue([coup('x', [['g2g4']], DEPART, 'plan')]), f.analyser, {});
    expect(r.problemes).toHaveLength(1);
  });

  it('exercice juste : aucun problème', async () => {
    const f = faux({ [DEPART]: [L('e2e4', 300), L('d2d4', 100)] });
    const r = await verifierCatalogue(catalogue([coup('x', [['e2e4']])]), f.analyser, {});
    expect(r.problemes).toEqual([]);
    expect(f.appels).toEqual([{ fen: DEPART, multipv: 5, coups: undefined }]);
    expect(r.analyses).toBe(1);
  });

  it('ligne élève–app–élève : deux positions analysées', async () => {
    const f = faux({ [DEPART]: [L('e2e4', 300)], [APRES_E4_E5]: [L('g1f3', 300)] });
    const r = await verifierCatalogue(catalogue([coup('x', [['e2e4', 'e7e5', 'g1f3']])]), f.analyser, {});
    expect(f.appels.map((a) => a.fen)).toEqual([DEPART, APRES_E4_E5]);
    expect(r.problemes).toEqual([]);
  });

  it('deux lignes au même préfixe : coups acceptés réunis', async () => {
    const f = faux({ [DEPART]: [L('e2e4', 300), L('d2d4', 290), L('a2a3', 0)] });
    const r = await verifierCatalogue(catalogue([coup('x', [['e2e4'], ['d2d4']])]), f.analyser, {});
    expect(r.problemes).toEqual([]);
    expect(f.appels).toHaveLength(1);
  });

  it('coup attendu absent du MultiPV : analyse dédiée avec searchmoves', async () => {
    const f = faux({ [DEPART]: [L('e2e4', 30), L('d2d4', 25)] }, { a2a3: -10 });
    const r = await verifierCatalogue(catalogue([coup('x', [['a2a3']])]), f.analyser, {});
    expect(f.appels[1]).toEqual({ fen: DEPART, multipv: 1, coups: ['a2a3'] });
    expect(r.analyses).toBe(2);
    // a2a3 (-0,10) perd 0,40 pion et e2e4/d2d4 ne sont pas acceptés.
    expect(r.problemes).toHaveLength(3);
  });

  it('problème renvoyé avec ou, id, fen et raison', async () => {
    const f = faux({ [DEPART]: [L('e2e4', 300), L('d2d4', 0)] });
    const r = await verifierCatalogue(catalogue([], { examen: [coup('q7', [['d2d4']])] }), f.analyser, {});
    // d2d4 perd 3 pions, et e2e4 (meilleur) n'est pas accepté.
    expect(r.problemes).toHaveLength(2);
    expect(r.problemes[0]).toMatchObject({ ou: 'examen 0', id: 'q7', fen: DEPART });
    expect(r.problemes[0].raison).toContain('d2d4');
  });

  it('les bonus sont vérifiés', async () => {
    const f = faux({ [DEPART]: [L('e2e4', 300), L('d2d4', 0)] });
    const r = await verifierCatalogue(catalogue([], { bonus: [coup('b1', [['d2d4']])] }), f.analyser, {});
    expect(r.problemes[0]).toMatchObject({ ou: 'm1 › bonus', id: 'b1' });
  });

  it('eval vérifiée sur un bloc texte', async () => {
    const f = faux({ [DEPART]: [L('e2e4', 30)] });
    const ok = await verifierCatalogue(catalogue([texte(DEPART, '=')]), f.analyser, {});
    expect(ok.problemes).toEqual([]);
    expect(f.appels[0]).toEqual({ fen: DEPART, multipv: 1, coups: undefined });
    const faux2 = faux({ [DEPART]: [L('e2e4', 30)] });
    const ko = await verifierCatalogue(catalogue([texte(DEPART, '+-')]), faux2.analyser, {});
    expect(ko.problemes).toHaveLength(1);
    expect(ko.problemes[0]).toMatchObject({ ou: 'm1 › exercices', fen: DEPART });
  });

  it('vérifie les positions évaluées de À retenir', async () => {
    const f = faux({ [DEPART]: [L('e2e4', 30)] });
    const r = await verifierCatalogue(catalogue([], { aRetenir: [texte(DEPART, '+-')] }), f.analyser, {});
    expect(r.problemes).toHaveLength(1);
    expect(r.problemes[0]).toMatchObject({ ou: 'm1 › a-retenir', fen: DEPART });
  });

  it('eval="#" sur une position déjà matée : aucune analyse, aucun problème', async () => {
    const f = faux({});
    const r = await verifierCatalogue(catalogue([texte(MATE, '#')]), f.analyser, {});
    expect(f.appels).toEqual([]);
    expect(r.problemes).toEqual([]);
  });

  it('le cache évite les analyses', async () => {
    const f = faux({ [DEPART]: [L('e2e4', 300)], [APRES_E4_E5]: [L('g1f3', 300)] });
    const c = catalogue([coup('x', [['e2e4', 'e7e5', 'g1f3']]), texte(DEPART, '+-')]);
    const premier = await verifierCatalogue(c, f.analyser, {});
    expect(premier.analyses).toBe(3);
    const second = await verifierCatalogue(c, f.analyser, premier.cache);
    expect(second.analyses).toBe(0);
    expect(second.problemes).toEqual(premier.problemes);
    expect(Object.keys(premier.cache)).toContain(`${DEPART}|p18|m5|*`);
  });

  it('le cache ne garde que les clés utiles', async () => {
    const f = faux({ [DEPART]: [L('e2e4', 300)] });
    const entree: Cache = { 'vieille|p18|m5|*': [L('a2a3', 0)] };
    const r = await verifierCatalogue(catalogue([coup('x', [['e2e4']])]), f.analyser, entree);
    expect(Object.keys(r.cache)).toEqual([`${DEPART}|p18|m5|*`]);
  });

  it('analyse vide pour un exercice : problème signalé, rien en cache', async () => {
    const f = faux({});
    const r = await verifierCatalogue(catalogue([coup('x', [['e2e4']])]), f.analyser, {});
    expect(r.problemes.length).toBeGreaterThan(0);
    expect(r.problemes[0]).toMatchObject({ id: 'x', fen: DEPART });
    expect(r.cache).toEqual({});
  });

  it('coup attendu sans score : problème signalé', async () => {
    const f = faux({ [DEPART]: [L('e2e4', 30)] });
    const analyser: Analyseur = (fen, o) => (o.coups ? Promise.resolve([]) : f.analyser(fen, o));
    const r = await verifierCatalogue(catalogue([coup('x', [['e2e4'], ['a2a3']])]), analyser, {});
    expect(r.problemes.some((p) => p.raison.includes('a2a3'))).toBe(true);
  });

  it('exercice côté Noirs : scores comparés du point de vue du trait', async () => {
    const NOIRS = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1';
    const f = faux({ [NOIRS]: [L('c7c5', 30), L('a7a6', -200)] });
    const r = await verifierCatalogue(catalogue([coup('x', [['c7c5']], NOIRS)]), f.analyser, {});
    expect(r.problemes).toEqual([]);
  });
});
