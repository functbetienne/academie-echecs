import { describe, expect, it } from 'vitest';
import { assainir } from '../../src/progression/assainir';
import { fusionner } from '../../src/progression/fusion';
import { creerStockage } from '../../src/progression/stockage';
import type { ErreurPartie, Moment, PartieJouee, Progression } from '../../src/progression/types';
import { progressionVide } from '../../src/progression/verrou';

const DEPART = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const moment: Moment = { fen: DEPART, demiCoup: 0, joue: 'f2f3', acceptes: ['e2e4'], sorte: 'perte', valeur: 200 };
const saine: PartieJouee = {
  id: 'a', debut: '2026-12-01', maj: '2026-12-02', camp: 'w', niveau: 1, coups: 'f2f3 e7e5', issue: 'abandon',
  repris: [{ fen: DEPART, coup: 'g2g4' }], moments: [moment],
};
const erreur: ErreurPartie = { id: 'partie/a/0', fen: DEPART, joue: 'f2f3', acceptes: ['e2e4'], cree: '2026-12-02' };
const avec = (parties: unknown, erreurs: unknown = [erreur]) => ({ ...progressionVide(), parties, erreurs }) as Progression;
const sans = (o: object, cle: string) => Object.fromEntries(Object.entries(o).filter(([k]) => k !== cle));

/** Éléments aux champs manquants ou du mauvais type : écartés dès la fusion. */
const PARTIES_MAL_FORMEES: [string, unknown][] = [
  ['null', null], ['sans debut', sans(saine, 'debut')], ['sans maj', sans(saine, 'maj')], ['sans coups', sans(saine, 'coups')],
  ['camp inconnu', { ...saine, camp: 'x' }], ['niveau en texte', { ...saine, niveau: '1' }], ['issue inconnue', { ...saine, issue: 'autre' }],
];
const ERREURS_MAL_FORMEES: [string, unknown][] = [
  ['null', null], ['sans cree', sans(erreur, 'cree')], ['sans fen', sans(erreur, 'fen')], ['acceptes vide', { ...erreur, acceptes: [] }],
];

describe('sauvegarde abîmée', () => {
  it('une sauvegarde saine ne change pas', () => {
    const p = avec([saine]);
    expect(assainir(p)).toEqual(p);
    expect(assainir(progressionVide())).toEqual(progressionVide());
  });

  it.each(PARTIES_MAL_FORMEES)('partie %s : écartée, les autres restent', (_, x) => {
    const autre = { ...saine, id: 'b' };
    expect(assainir(avec([x, autre])).parties).toEqual([autre]);
    expect(fusionner(avec([x, autre]), progressionVide()).parties).toEqual([autre]);
    expect(fusionner(progressionVide(), avec([x, autre])).parties).toEqual([autre]);
  });

  it.each(ERREURS_MAL_FORMEES)('erreur %s : écartée, les autres restent', (_, x) => {
    const autre = { ...erreur, id: 'partie/b/0' };
    expect(assainir(avec([], [x, autre])).erreurs).toEqual([autre]);
    expect(fusionner(avec([], [x, autre]), progressionVide()).erreurs).toEqual([autre]);
  });

  it('une copie sans date ne remplace pas la bonne', () => {
    expect(fusionner(avec([saine]), avec([sans(saine, 'maj')])).parties).toEqual([saine]);
  });

  it('listes qui n’en sont pas : vides', () => {
    expect(assainir(avec({}, 'x'))).toMatchObject({ parties: [], erreurs: [] });
  });

  it.each([['texte', 'x'], ['null', [null]], ['sans acceptes', [sans(moment, 'acceptes')]]])(
    'moments illisibles (%s) : la partie reste, à analyser de nouveau', (_, moments) => {
      expect(assainir(avec([{ ...saine, moments }])).parties).toEqual([sans(saine, 'moments')]);
      expect(fusionner(avec([{ ...saine, moments }]), progressionVide()).parties).toEqual([sans(saine, 'moments')]);
    });

  it('départ abîmé : écarté au chargement', () => {
    const p = { ...progressionVide(), depart: { date: 'd', porte: 'joue', test: { niveau: 1, questions: 'x', reponses: [] } } } as unknown as Progression;
    expect(assainir(p).depart).toEqual({ date: 'd', porte: 'joue' });
    expect('depart' in assainir({ ...progressionVide(), depart: 'x' } as unknown as Progression)).toBe(false);
  });

  it('positions et coups impossibles : écartés au chargement', () => {
    expect(assainir(avec([{ ...saine, coups: 'e2e5' }])).parties).toEqual([]);
    expect(assainir(avec([{ ...saine, moments: [{ ...moment, fen: 'x' }] }])).parties).toEqual([sans(saine, 'moments')]);
    expect(assainir(avec([{ ...saine, moments: [{ ...moment, acceptes: ['e2e5'] }] }])).parties).toEqual([sans(saine, 'moments')]);
    const bon = saine.repris![0];
    expect(assainir(avec([{ ...saine, repris: [{ fen: 'x', coup: 'e2e4' }, bon] }])).parties).toEqual([saine]);
    expect(assainir(avec([{ ...saine, repris: 'x' }])).parties).toEqual([sans(saine, 'repris')]);
    expect(assainir(avec([], [{ ...erreur, fen: 'x' }])).erreurs).toEqual([]);
  });

  it('le chargement les écarte, avec ou sans copie dans le navigateur', async () => {
    const doc = avec([null, { ...saine, coups: 'e2e5' }, { ...saine, id: 'b' }], [{ ...erreur, fen: 'x' }]);
    for (const [local, statut] of [[null, 200], [doc, 200], [doc, 404], [doc, 500]] as const) {
      const s = creerStockage({
        fetch: (async () => new Response(statut === 200 ? JSON.stringify(doc) : '', { status: statut })) as typeof fetch,
        cache: { getItem: () => (local ? JSON.stringify(local) : null), setItem: () => undefined },
        delaiMs: 1e8,
      });
      const p = await s.charger();
      expect([p.parties!.map((x) => x.id), p.erreurs]).toEqual([['b'], []]);
    }
  });
});
