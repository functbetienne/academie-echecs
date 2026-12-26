import { describe, expect, it } from 'vitest';
import type { BlocPlan, Catalogue, Module } from '../../src/contenu/types';
import { juger, serieDePlans, texteCoutCoup } from '../../src/plans/plans';
import { progressionVide } from '../../src/progression/verrou';
import { exercicesARevoir } from '../../src/revision/revision';
import { calculerBilan } from '../../src/bilan/bilan';
import { analyserRoute, versHash } from '../../src/app/routeur';
import { decrireOu } from '../../src/retours/retours';

const DEPART = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const plan = (module: string): BlocPlan => ({
  type: 'plan',
  id: `plan/${module}/0`,
  moduleId: module,
  fen: DEPART,
  plans: [
    { id: 'a', html: 'Centre', valeur: 'bon', coups: ['e2e4', 'd2d4'], pourquoiHtml: 'P' },
    { id: 'b', html: 'Flanc', valeur: 'jouable', coups: ['c2c4'], pourquoiHtml: 'P' },
    { id: 'c', html: 'Aile roi', valeur: 'non', coups: ['g2g4'], pourquoiHtml: 'P' },
  ],
  couts: { e2e4: 0, d2d4: 5, c2c4: 20, g1f3: 10, g2g4: 130, f2f3: 61, a2a3: 60 },
});
const module = (id: string, ordre: number): Module => ({ id, niveau: 3, ordre, titre: id, etapes: [{ id: 'evaluation', titre: 'Évaluation', blocs: [] }], bonus: [], aRetenir: [] });
const ids = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'];
const catalogue: Catalogue = { niveaux: [{ numero: 3, titre: 'N3', ordreLibre: true, modules: ids.map(module), plans: ids.map(plan) }], glossaire: {} };
const MAINTENANT = new Date('2026-12-26T12:00:00Z');
const jour = (j: number) => new Date(MAINTENANT.getTime() - j * 86_400_000).toISOString();

describe('juger un plan et son coup', () => {
  const b = plan('m1');
  it('un coup qui lance le plan choisi, bon ou jouable', () => {
    expect(juger(b, 'a', 'd2d4')).toEqual({ type: 'lance' });
    expect(juger(b, 'b', 'c2c4')).toEqual({ type: 'lance' });
  });
  it('un coup sain qui sert une autre idée n’est pas une faute, jusqu’à 0,60 pion inclus', () => {
    for (const c of ['g1f3', 'c2c4', 'a2a3']) expect(juger(b, 'a', c), c).toEqual({ type: 'autre-idee' });
  });
  it('au-delà de 0,60 pion, le coup est coûteux', () => {
    expect(juger(b, 'a', 'f2f3')).toEqual({ type: 'couteux', cout: 61 });
  });
  it('un plan qui ne convient pas l’emporte sur le coup, même bon', () => {
    expect(juger(b, 'c', 'g2g4')).toEqual({ type: 'plan-faible' });
    expect(juger(b, 'c', 'e2e4')).toEqual({ type: 'plan-faible' });
  });
  it('un coup dont le coût est inconnu n’est jamais déclaré mauvais', () => {
    expect(juger({ ...b, couts: {} }, 'a', 'f2f3')).toEqual({ type: 'autre-idee' });
  });
  it('coût en clair', () => {
    expect(texteCoutCoup(61)).toBe('Ce coup coûte environ un pion.');
    expect(texteCoutCoup(266)).toBe('Ce coup coûte environ 3 pions.');
    expect(texteCoutCoup(9999)).toBe('Ce coup coûte très cher.');
  });
});

describe('série de plans', () => {
  const sansHasard = <T>(t: T[]) => t;
  const modulesDe = (p = progressionVide(), n = 5) => serieDePlans(catalogue, p, MAINTENANT, sansHasard, n).map((b) => b.moduleId);
  it('cinq positions au plus', () => expect(modulesDe()).toHaveLength(5));
  it('modules terminés d’abord, puis les autres jamais faites, les ratées, les plus proches de leur échéance', () => {
    const p = {
      ...progressionVide(),
      etapes: { 'm3/evaluation': { validee: true, meilleurScore: 1, tentatives: 1, derniere: jour(1) } },
      exercices: {
        'plan/m1/0': { reussi: true, derniere: jour(1), palier: 1 },
        'plan/m2/0': { reussi: false, derniere: jour(1), palier: 0 },
        'plan/m4/0': { reussi: true, derniere: jour(3), palier: 1 },
      },
    };
    expect(modulesDe(p, 7)).toEqual(['m3', 'm5', 'm6', 'm7', 'm2', 'm4', 'm1']);
  });
  it('catalogue sans positions de plan : série vide', () => {
    expect(serieDePlans({ niveaux: [{ numero: 0, titre: '', modules: [] }], glossaire: {} }, progressionVide(), MAINTENANT, sansHasard)).toEqual([]);
  });
});

describe('plans : révision et bilan', () => {
  const p = { ...progressionVide(), exercices: { 'plan/m1/0': { reussi: false, derniere: jour(1), palier: 0 } } };
  it('une position ratée revient en Révision', () => {
    expect(exercicesARevoir(catalogue, p, MAINTENANT).map((b) => b.id)).toEqual(['plan/m1/0']);
  });
  it('le bilan compte les plans à part', () => {
    expect(calculerBilan(catalogue, p).parType).toEqual([{ type: 'plan', stat: { faits: 1, reussis: 0 } }]);
  });
});

describe('plans : navigation', () => {
  it('une adresse, et un nom dans les retours', () => {
    expect(versHash({ vue: 'plans' })).toBe('#/plans');
    expect(analyserRoute('#/plans')).toEqual({ vue: 'plans' });
    expect(decrireOu(catalogue, { vue: 'plans' })).toBe('Que jouerais-tu ?');
  });
});
