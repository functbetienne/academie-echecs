import { describe, expect, it } from 'vitest';
import type { BlocExercice, Catalogue, Module } from '../../src/contenu/types';
import { calculerBilan, serieRetravail } from '../../src/bilan/bilan';
import { progressionVide } from '../../src/progression/verrou';

const qcm = (id: string): BlocExercice => ({ type: 'qcm', id, questionHtml: 'Q', choix: [{ id: 'a', html: 'A' }, { id: 'b', html: 'B' }], reponse: 'a' });
const coup = (id: string, themes: string[], moteur?: 'ouverture'): BlocExercice =>
  ({ type: 'exercice-coup', id, fen: '8/8/8/8/8/8/8/K6k w - - 0 1', lignes: [['a1a2']], consigneHtml: 'C', themes, ...(moteur ? { moteur } : {}) }) as BlocExercice;

const module = (id: string, ordre: number, evaluation: BlocExercice[], bonus: BlocExercice[] = []): Module => ({
  id,
  niveau: 0,
  ordre,
  titre: `Module ${id}`,
  etapes: [
    { id: 'histoire', titre: 'Histoire', blocs: [qcm(`${id}/histoire/0`)] },
    { id: 'evaluation', titre: 'Évaluation', blocs: evaluation },
  ],
  bonus,
  aRetenir: [],
});

const catalogue: Catalogue = {
  niveaux: [
    {
      numero: 0,
      titre: 'N0',
      modules: [
        module('a', 1, [qcm('a/evaluation/0'), coup('a/evaluation/1', ['fourchette']), coup('a/evaluation/2', ['clouage'])], [coup('a/bonus/0', ['clouage'])]),
        module('b', 2, [coup('b/evaluation/0', ['fourchette']), coup('b/evaluation/1', ['ouverture'], 'ouverture')], [coup('b/bonus/0', ['clouage'])]),
        module('c', 3, [coup('c/evaluation/0', ['clouage'])]),
      ],
    },
  ],
  glossaire: {},
};
const T = '2026-12-01T10:00:00.000Z';
const MAINTENANT = new Date('2026-12-11T10:00:00Z');
const ok = (palier = 1) => ({ reussi: true, derniere: T, palier });
const rate = { reussi: false, derniere: T, palier: 0 };

describe('calculerBilan', () => {
  const p = {
    ...progressionVide(),
    exercices: { 'a/evaluation/0': ok(3), 'a/evaluation/1': ok(), 'a/evaluation/2': rate, 'b/evaluation/0': rate, 'b/evaluation/1': ok(4), 'a/histoire/0': rate },
  };
  const bilan = calculerBilan(catalogue, p);

  it('résumé : faits, réussis, acquis (palier 3 ou plus), sans l’Histoire', () => {
    expect(bilan.global).toEqual({ faits: 5, reussis: 3, acquis: 2 });
  });

  it('par type d’exercice', () => {
    expect(bilan.parType.map((t) => [t.type, t.stat.faits, t.stat.reussis])).toEqual([
      ['qcm', 1, 1],
      ['coup', 3, 1],
      ['ouverture', 1, 1],
    ]);
  });

  it('par thème tactique, les plus faibles d’abord, sans « ouverture » ni « autre »', () => {
    expect(bilan.parTheme.map((t) => [t.theme, t.stat.faits, t.stat.reussis])).toEqual([
      ['clouage', 1, 0],
      ['fourchette', 2, 1],
    ]);
  });

  it('modules fragiles : les plus de ratés d’abord, puis la plus forte proportion de ratés', () => {
    // a : 1 raté sur 4 ; b : 1 raté sur 2.
    expect(bilan.modulesFragiles.map((m) => [m.module.id, m.rates])).toEqual([
      ['b', 1],
      ['a', 1],
    ]);
  });
});

describe('serieRetravail', () => {
  const p = { ...progressionVide(), exercices: { 'a/evaluation/1': ok(1), 'a/evaluation/2': rate, 'a/evaluation/0': ok(4) } };

  it('module : les ratés, puis les réussites fragiles, puis les bonus jamais faits, puis le reste', () => {
    expect(serieRetravail(catalogue, p, { module: 'a' }, MAINTENANT).map((b) => b.id)).toEqual([
      'a/evaluation/2',
      'a/evaluation/1',
      'a/bonus/0',
      'a/evaluation/0',
    ]);
  });

  it('thème : seulement les modules ouverts ; les ratés, puis les jamais faits', () => {
    // Seul le module a est ouvert (b et c sont verrouillés tant que a n'est pas validé).
    expect(serieRetravail(catalogue, p, { theme: 'clouage' }, MAINTENANT).map((b) => b.id)).toEqual(['a/evaluation/2', 'a/bonus/0']);
  });
});
