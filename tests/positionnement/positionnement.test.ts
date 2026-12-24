import { describe, expect, it } from 'vitest';
import { construire } from '../../scripts/contenu/construire';
import type { Bloc, BlocExercice, Catalogue, Module } from '../../src/contenu/types';
import {
  QUESTIONS_PAR_NIVEAU,
  appliquerPositionnement,
  niveauReussi,
  niveauStockfish,
  niveauxDuTest,
  positionsDeJeu,
  questionsDuNiveau,
} from '../../src/positionnement/positionnement';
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
  it('tous les niveaux qui ont un examen, dans l’ordre du catalogue', () => {
    expect(niveauxDuTest(catalogue)).toEqual([0, 1, 2]);
    expect(niveauxDuTest({ ...catalogue, niveaux: [...catalogue.niveaux, niveau(3), niveau(4)] })).toEqual([0, 1, 2, 3, 4]);
  });

  it('un niveau en construction, sans examen, n’est pas proposé', () => {
    const { examen: _, ...sansExamen } = niveau(3);
    expect(niveauxDuTest({ ...catalogue, niveaux: [...catalogue.niveaux, { ...sansExamen, enConstruction: true }] })).toEqual([0, 1, 2]);
  });

  it('le vrai catalogue : les quatre niveaux', () => {
    expect(niveauxDuTest(construire('contenu'))).toEqual([0, 1, 2, 3]);
  });
});

describe('questions', () => {
  it("8 questions distinctes tirées de l'examen", () => {
    const q = questionsDuNiveau(catalogue, 1, () => 0.42);
    expect(QUESTIONS_PAR_NIVEAU).toBe(8);
    expect(q).toHaveLength(8);
    expect(new Set(q.map((b) => b.id)).size).toBe(8);
    expect(q.every((b) => b.id.startsWith('ex1/'))).toBe(true);
  });

  it('niveau sans examen : aucune question', () => {
    expect(questionsDuNiveau(catalogue, 7)).toEqual([]);
  });

  it('niveauReussi au seuil de 80 %', () => {
    expect(niveauReussi(6, 8)).toBe(false);
    expect(niveauReussi(7, 8)).toBe(true);
    expect(niveauReussi(0, 0)).toBe(false);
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
    const p = appliquerPositionnement(progressionVide(), { niveauxValides: [0, 1], niveauStockfish: 2 }, MAINTENANT);
    expect(etatNiveau(catalogue, p, 0)).toBe('valide');
    expect(etatNiveau(catalogue, p, 1)).toBe('valide');
    expect(etatNiveau(catalogue, p, 2)).toBe('ouvert');
    expect(etatModule(catalogue, p, 'm0b')).not.toBe('verrouille');
    expect(p.examens['1']).toEqual({ validee: true, meilleurScore: 1, tentatives: 0, derniere: MAINTENANT.toISOString() });
    expect(p.positionnement).toEqual({ date: MAINTENANT.toISOString(), niveauxValides: [0, 1], niveauStockfish: 2 });
    expect(p.majLe).toBe(MAINTENANT.toISOString());
  });

  it("sans niveau validé, rien n'est validé (test abandonné ou raté)", () => {
    const p = appliquerPositionnement(progressionVide(), { niveauxValides: [], niveauStockfish: 0 }, MAINTENANT);
    expect(p.examens).toEqual({});
    expect(etatNiveau(catalogue, p, 0)).toBe('ouvert'); // ouvert, pas validé
  });

  it('ne baisse pas un résultat déjà meilleur', () => {
    const avant = { ...progressionVide(), examens: { '0': { validee: true, meilleurScore: 1, tentatives: 3, derniere: '2026-12-01' } } };
    const p = appliquerPositionnement(avant, { niveauxValides: [0], niveauStockfish: 1 }, MAINTENANT);
    expect(p.examens['0'].tentatives).toBe(3);
  });
});
