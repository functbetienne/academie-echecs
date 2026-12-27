import { describe, expect, it } from 'vitest';
import { construire } from '../../scripts/contenu/construire';
import type { Bloc, BlocExercice, Catalogue, Module } from '../../src/contenu/types';
import {
  QUESTIONS_PAR_NIVEAU,
  appliquerPositionnement,
  avancerTest,
  libelleTest,
  noterReponse,
  niveauStockfish,
  niveauxDuTest,
  positionsDeJeu,
  questionsDuNiveau,
  questionsRestantes,
  verdict,
} from '../../src/positionnement/positionnement';
import { choisirPorte } from '../../src/depart/depart';
import { etatModule, etatNiveau, progressionVide } from '../../src/progression/verrou';

const qcm = (id: string): BlocExercice => ({ type: 'qcm', id, questionHtml: 'Q', choix: [{ id: 'a', html: 'A' }], reponse: 'a' });
const coup = (id: string, themes: string[], moteur?: 'libre'): BlocExercice =>
  ({ type: 'exercice-coup', id, fen: '8/8/8/8/8/8/8/K6k w - - 0 1', lignes: [['a1a2']], consigneHtml: 'C', themes, ...(moteur ? { moteur } : {}) }) as BlocExercice;

const module = (niveau: number, id: string, blocs: BlocExercice[]): Module => ({
  id,
  niveau,
  ordre: 1,
  titre: id,
  etapes: [{ id: 'evaluation', titre: 'Évaluation', blocs }],
  bonus: [],
  aRetenir: [],
});

function niveau(n: number) {
  const examen: Bloc[] = [{ type: 'texte', html: 'Intro' }, ...Array.from({ length: 12 }, (_, i) => qcm(`ex${n}/${i}`))];
  const positions = Array.from({ length: 6 }, (_, i) => coup(`n${n}/p${i}`, [['mat', 'gain', 'fourchette', 'clouage', 'finale', 'menace'][i]]));
  return {
    numero: n,
    titre: `N${n}`,
    modules: [module(n, `m${n}a`, [...positions, coup(`n${n}/libre`, ['gain'], 'libre')]), module(n, `m${n}b`, [qcm(`n${n}/q`)])],
    examen: { niveau: n, titre: `Examen ${n}`, blocs: examen },
  };
}

const catalogue: Catalogue = { niveaux: [niveau(0), niveau(1), niveau(2)], glossaire: {} };
const MAINTENANT = new Date('2026-12-22T10:00:00Z');

describe('niveaux du test', () => {
  it('à partir du niveau 1, tous ceux qui ont un examen', () => {
    expect(niveauxDuTest(catalogue)).toEqual([1, 2]);
    expect(niveauxDuTest({ ...catalogue, niveaux: [...catalogue.niveaux, niveau(3), niveau(4)] })).toEqual([1, 2, 3, 4]);
  });

  it('un niveau en construction, sans examen, n’est pas proposé', () => {
    const { examen: _, ...sansExamen } = niveau(3);
    expect(niveauxDuTest({ ...catalogue, niveaux: [...catalogue.niveaux, { ...sansExamen, enConstruction: true }] })).toEqual([1, 2]);
  });

  it('le vrai catalogue : trois niveaux, donc 15 questions au plus', () => {
    expect(niveauxDuTest(construire('contenu'))).toEqual([1, 2, 3]);
  });
});

describe('questions', () => {
  it("5 questions distinctes tirées de l'examen", () => {
    const q = questionsDuNiveau(catalogue, 1, () => 0.42);
    expect(QUESTIONS_PAR_NIVEAU).toBe(5);
    expect(new Set(q.map((b) => b.id)).size).toBe(5);
    expect(q.every((b) => b.id.startsWith('ex1/'))).toBe(true);
  });

  it('niveau sans examen : aucune question', () => {
    expect(questionsDuNiveau(catalogue, 7)).toEqual([]);
  });

  it('verdict dès que c’est joué : 4 justes, ou 2 erreurs', () => {
    const v = (s: string) => verdict([...s].map((x) => x === '1'), 5);
    for (const s of ['', '1', '0', '111', '1101', '0111']) expect(v(s)).toBeNull();
    for (const s of ['1111', '01111', '11101']) expect(v(s)).toBe('reussi');
    for (const s of ['00', '0110', '11100']) expect(v(s)).toBe('rate');
    expect(verdict([], 0)).toBe('rate');
  });
});

describe('déroulé du test', () => {
  const depart = () => avancerTest(catalogue, choisirPorte(progressionVide(), 'joue', MAINTENANT), MAINTENANT);
  const repondre = (p: ReturnType<typeof depart>, reponses: string) =>
    [...reponses].reduce((q, r) => avancerTest(catalogue, noterReponse(q, r === '1', MAINTENANT), MAINTENANT), p);

  it('commence au niveau 1 et garde les questions tirées', () => {
    const p = depart();
    expect(p.depart).toMatchObject({ porte: 'joue', test: { niveau: 1, reponses: [] } });
    expect(p.depart!.test!.questions).toHaveLength(5);
    expect(avancerTest(catalogue, p, MAINTENANT)).toEqual(p);
  });

  it('reprend à la question suivante, avec les mêmes questions', () => {
    const p = noterReponse(noterReponse(depart(), true, MAINTENANT), false, MAINTENANT);
    const relue = JSON.parse(JSON.stringify(p)) as typeof p;
    const reste = questionsRestantes(catalogue, avancerTest(catalogue, relue, MAINTENANT));
    expect(reste.map((b) => b.id)).toEqual(p.depart!.test!.questions.slice(2));
    expect(libelleTest(p)).toBe('niveau 1, question 3');
    expect(libelleTest(progressionVide())).toBeNull();
  });

  it('niveau réussi : le suivant commence', () => {
    const p = repondre(depart(), '1111');
    expect(p.depart!.test).toMatchObject({ niveau: 2, reponses: [] });
    expect(p.positionnement).toBeUndefined();
  });

  it('deux erreurs au niveau 1 : fini, rien n’est validé', () => {
    const p = repondre(depart(), '00');
    expect(p.positionnement).toEqual({ date: MAINTENANT.toISOString(), niveauxValides: [] });
    expect(p.depart).toEqual({ date: MAINTENANT.toISOString(), porte: 'joue' });
    expect(p.examens).toEqual({});
  });

  it('niveau 1 réussi, niveau 2 raté : les niveaux 0 et 1 sont validés', () => {
    const p = repondre(repondre(depart(), '1111'), '1010');
    expect(p.positionnement!.niveauxValides).toEqual([0, 1]);
    expect(etatNiveau(catalogue, p, 0)).toBe('valide');
    expect(etatNiveau(catalogue, p, 2)).toBe('ouvert');
  });

  it('tout réussi : tous les niveaux', () => {
    const p = repondre(repondre(depart(), '1111'), '1111');
    expect(p.positionnement!.niveauxValides).toEqual([0, 1, 2]);
    expect(p.depart!.test).toBeUndefined();
  });

  it('un test fini ne recommence pas tout seul', () => {
    const p = repondre(depart(), '00');
    expect(avancerTest(catalogue, p, MAINTENANT)).toEqual(p);
  });

  it('question disparue du contenu : le niveau en cours est tiré de nouveau', () => {
    const p = repondre(depart(), '1111');
    const casse = { ...p, depart: { ...p.depart!, test: { niveau: 2, questions: ['disparue', 'ex2/1'], reponses: [true] } } };
    const q = avancerTest(catalogue, casse, MAINTENANT);
    expect(q.depart!.test).toMatchObject({ niveau: 2, reponses: [] });
    expect(q.depart!.test!.questions).toHaveLength(5);
    expect(q.depart!.test!.questions).not.toContain('disparue');
  });
});

describe('jeu', () => {
  it('positionsDeJeu : 6 positions, deux par niveau, sans exercice libre ni thème hors liste', () => {
    const p = positionsDeJeu(catalogue);
    expect(p).toHaveLength(6);
    expect(p.map((b) => b.id.slice(0, 2))).toEqual(['n0', 'n0', 'n1', 'n1', 'n2', 'n2']);
    for (const b of p) {
      expect(b.moteur).toBeUndefined();
      expect(b.themes!.some((t) => ['mat', 'fourchette', 'clouage', 'gain'].includes(t))).toBe(true);
    }
    expect(positionsDeJeu(catalogue)).toEqual(p);
  });

  it('positionsDeJeu : un niveau de stratégie en plus ne change pas l’échelle (6 positions, les mêmes)', () => {
    const complet = { ...catalogue, niveaux: [...catalogue.niveaux, niveau(3), niveau(4)] };
    expect(positionsDeJeu(complet)).toEqual(positionsDeJeu(catalogue));
  });

  it('niveauStockfish par tranches', () => {
    expect([0, 1, 2, 3, 4, 5, 6].map(niveauStockfish)).toEqual([0, 0, 1, 1, 2, 3, 3]);
  });
});

describe('appliquerPositionnement', () => {
  it('valide les examens et ouvre le niveau suivant', () => {
    const p = appliquerPositionnement(progressionVide(), { niveauxValides: [0, 1] }, MAINTENANT);
    expect(etatNiveau(catalogue, p, 0)).toBe('valide');
    expect(etatNiveau(catalogue, p, 1)).toBe('valide');
    expect(etatNiveau(catalogue, p, 2)).toBe('ouvert');
    expect(etatModule(catalogue, p, 'm0b')).not.toBe('verrouille');
    expect(p.examens['1']).toEqual({ validee: true, meilleurScore: 1, tentatives: 0, derniere: MAINTENANT.toISOString() });
    expect(p.positionnement).toEqual({ date: MAINTENANT.toISOString(), niveauxValides: [0, 1] });
    expect(p.majLe).toBe(MAINTENANT.toISOString());
  });

  it("sans niveau validé, rien n'est validé (test abandonné ou raté)", () => {
    const p = appliquerPositionnement(progressionVide(), { niveauxValides: [] }, MAINTENANT);
    expect(p.examens).toEqual({});
    expect(etatNiveau(catalogue, p, 0)).toBe('ouvert'); // ouvert, pas validé
  });

  it('ne baisse pas un résultat déjà meilleur', () => {
    const avant = { ...progressionVide(), examens: { '0': { validee: true, meilleurScore: 1, tentatives: 3, derniere: '2026-12-01' } } };
    const p = appliquerPositionnement(avant, { niveauxValides: [0] }, MAINTENANT);
    expect(p.examens['0'].tentatives).toBe(3);
  });
});
