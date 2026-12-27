import { describe, expect, it } from 'vitest';
import { lignesTesteurs, plusRates, type Testeur } from '../../src/en-ligne/suivi';
import { progressionVide } from '../../src/progression/verrou';

const r = (validee: boolean) => ({ validee, meilleurScore: validee ? 1 : 0, tentatives: 1, derniere: '2026-12-21T10:00:00.000Z' });

const testeurs: Testeur[] = [
  {
    pseudo: 'Paul',
    creeLe: '2026-12-20T09:00:00.000Z',
    progression: {
      ...progressionVide(),
      majLe: '2026-12-21T10:00:00.000Z',
      etapes: { 'a/histoire': r(true), 'a/theorie': r(true), 'a/exercices': r(false) },
      positionnement: { date: '2026-12-20T09:10:00.000Z', niveauxValides: [0, 1], niveauStockfish: 2 },
      exercices: { x: { reussi: false, derniere: 'd' }, y: { reussi: false, derniere: 'd' }, z: { reussi: true, derniere: 'd' } },
    },
  },
  {
    pseudo: 'Anne',
    creeLe: '2026-12-21T09:00:00.000Z',
    progression: { ...progressionVide(), exercices: { x: { reussi: false, derniere: 'd' }, z: { reussi: false, derniere: 'd' } } },
  },
  { pseudo: 'Léo', creeLe: '2026-12-22T09:00:00.000Z', progression: null },
];

describe('suivi des testeurs', () => {
  it('une ligne par testeur, du plus récent au plus ancien', () => {
    expect(lignesTesteurs(testeurs, 4)).toEqual([
      { pseudo: 'Léo', inscrit: '2026-12-22', depart: '—', etapes: 0, dernier: '—' },
      { pseudo: 'Anne', inscrit: '2026-12-21', depart: 'pas fait', etapes: 0, dernier: '—' },
      { pseudo: 'Paul', inscrit: '2026-12-20', depart: 'niveau 2', etapes: 2, dernier: '2026-12-21' },
    ]);
  });

  it('départ : « tout validé » quand le testeur a validé tous les niveaux existants, sinon le niveau de départ', () => {
    const niveauxValides = [0, 1, 2, 3];
    const fort: Testeur = {
      pseudo: 'Zoé',
      creeLe: '2026-12-23T09:00:00.000Z',
      progression: { ...progressionVide(), positionnement: { date: '2026-12-23T09:10:00.000Z', niveauxValides, niveauStockfish: 3 } },
    };
    expect(lignesTesteurs([fort], 4)[0].depart).toBe('tout validé');
    // Un cinquième niveau (le niveau 4) existe : ce testeur y commence.
    expect(lignesTesteurs([fort], 5)[0].depart).toBe('niveau 4');
  });

  it('départ : la porte choisie, ou la question du test où il s’est arrêté', () => {
    const avec = (depart: object) =>
      lignesTesteurs([{ pseudo: 'X', creeLe: '2026-12-27', progression: { ...progressionVide(), depart: { date: 'd', ...depart } as never } }], 4)[0].depart;
    expect(avec({ porte: 'decouvre' })).toBe('découvre');
    expect(avec({ porte: 'regles' })).toBe('connaît les règles');
    expect(avec({ porte: 'accueil' })).toBe('sans porte');
    expect(avec({ porte: 'joue', test: { niveau: 2, questions: ['a', 'b'], reponses: [true] } })).toBe('test : niveau 2, question 2');
  });

  it('test raté dès le niveau 1 : il commence au niveau 1', () => {
    const p = { ...progressionVide(), depart: { date: 'd', porte: 'joue' as const }, positionnement: { date: 'd', niveauxValides: [] } };
    expect(lignesTesteurs([{ pseudo: 'X', creeLe: '2026-12-27', progression: p }], 4)[0].depart).toBe('niveau 1');
  });

  it('les exercices les plus ratés, tous testeurs confondus', () => {
    expect(plusRates(testeurs, 5)).toEqual([
      { id: 'x', rates: 2, faits: 2 },
      { id: 'y', rates: 1, faits: 1 },
      { id: 'z', rates: 1, faits: 2 },
    ]);
  });
});
