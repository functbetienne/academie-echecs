import { describe, expect, it } from 'vitest';
import { fusionner } from '../../src/progression/fusion';
import { normaliser } from '../../src/progression/normaliser';
import { creerStockage } from '../../src/progression/stockage';
import type { Progression } from '../../src/progression/types';
import { progressionVide } from '../../src/progression/verrou';

const T = '2026-12-01T10:00:00.000Z';
const etape = { validee: true, meilleurScore: 1, tentatives: 2, derniere: T };
const pleine: Progression = {
  ...progressionVide(), majLe: T, etapes: { 'a/theorie': etape }, examens: { 0: etape }, tempsParJour: { '2026-12-01': 60 },
  exercices: { 'a/evaluation/0': { reussi: true, derniere: T, palier: 1 } }, rappelsVus: ['a'], repertoire: ['b'], repertoireMajLe: T,
  positionnement: { date: T, niveauxValides: [0] }, presentationVue: T,
};

/** Un champ abîmé à la fois. */
const ABIMEES: [string, object][] = [
  ['etapes null', { etapes: null }], ['etapes absentes', { etapes: undefined }], ['une étape null', { etapes: { x: null, 'a/theorie': etape } }],
  ['examens en liste', { examens: [] }], ['temps null', { tempsParJour: null }], ['temps en texte', { tempsParJour: { '2026-12-01': 'x' } }],
  ['exercices null', { exercices: null }], ['un exercice null', { exercices: { x: null } }], ['exercice sans date', { exercices: { x: { reussi: true } } }],
  ['rappelsVus en objet', { rappelsVus: {} }], ['rappelsVus mêlés', { rappelsVus: [{}, 'a'] }], ['répertoire en texte', { repertoire: 'x' }],
  ['positionnement en texte', { positionnement: 'x' }], ['positionnement sans niveaux', { positionnement: { date: T } }],
  ['départ null', { depart: null }], ['majLe absente', { majLe: undefined }], ['présentation en nombre', { presentationVue: 3 }],
];

describe('normaliser', () => {
  it('une sauvegarde saine ne change pas, champs inconnus compris', () => {
    expect(normaliser(pleine)).toEqual(pleine);
    expect(normaliser({ ...pleine, futur: 1 })).toMatchObject({ futur: 1 });
  });
  it('ce qui n’est pas une progression : null', () => {
    for (const x of [null, undefined, 'x', 3, [], {}, { version: 2 }]) expect(normaliser(x)).toBeNull();
  });
  it('un document réduit à sa version devient une progression vide', () => {
    expect(normaliser({ version: 1 })).toMatchObject({ version: 1, etapes: {}, examens: {}, tempsParJour: {} });
  });
  it('une étape à moitié lisible garde ce qui se lit', () => {
    expect(normaliser({ ...pleine, etapes: { x: { validee: true, meilleurScore: 'a' } } })!.etapes.x).toEqual({ validee: true, meilleurScore: 0, tentatives: 0, derniere: '' });
  });
  it.each(ABIMEES)('%s : l’Académie s’ouvre, et la fusion garde le reste', async (_, defaut) => {
    const abimee = { ...pleine, ...defaut };
    for (const [local, distant] of [[abimee, pleine], [pleine, abimee], [abimee, null], [null, abimee]] as const) {
      const s = creerStockage({
        fetch: (async () => new Response(distant ? JSON.stringify(distant) : null, { status: distant ? 200 : 404 })) as typeof fetch,
        cache: { getItem: () => (local ? JSON.stringify(local) : null), setItem: () => undefined },
        delaiMs: 1e8,
      });
      const p = await s.charger();
      expect(s.etat()).not.toBe('hors-ligne');
      if (local && distant) {
        expect(p.etapes['a/theorie']).toEqual(etape);
        expect(p.exercices!['a/evaluation/0'].reussi).toBe(true);
        expect(p.rappelsVus).toContain('a');
      }
      expect(() => fusionner(p, pleine)).not.toThrow();
    }
  });
});
