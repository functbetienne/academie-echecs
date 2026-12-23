import { describe, expect, it } from 'vitest';
import type { BlocExercice, Catalogue, Module } from '../../src/contenu/types';
import { aReviser, exercicesARevoir, exercicesSupplementaires, prochaineRevision } from '../../src/revision/revision';
import { progressionVide } from '../../src/progression/verrou';

const qcm = (id: string): BlocExercice => ({ type: 'qcm', id, questionHtml: 'Q', choix: [{ id: 'a', html: 'A' }, { id: 'b', html: 'B' }], reponse: 'a' });

const module = (id: string, ordre: number): Module => ({
  id,
  niveau: 0,
  ordre,
  titre: id,
  etapes: [
    { id: 'histoire', titre: 'Histoire', blocs: [qcm(`${id}/histoire/0`)] },
    { id: 'evaluation', titre: 'Évaluation', blocs: [qcm(`${id}/evaluation/0`), qcm(`${id}/evaluation/1`)] },
  ],
  bonus: [qcm(`${id}/bonus/0`)],
  aRetenir: [],
});

const catalogue: Catalogue = { niveaux: [{ numero: 0, titre: 'N0', modules: [module('a', 1), module('b', 2)] }], glossaire: {} };
const MAINTENANT = new Date('2026-12-20T12:00:00Z');
const jour = (j: number) => new Date(MAINTENANT.getTime() - j * 86_400_000).toISOString();

describe('révision', () => {
  it('rien à réviser sans exercice fait', () => {
    expect(aReviser(catalogue, progressionVide(), MAINTENANT)).toBe(0);
    expect(exercicesARevoir(catalogue, progressionVide(), MAINTENANT)).toEqual([]);
  });

  it('les ratés d’abord (du plus ancien au plus récent), puis les réussis arrivés à échéance, les plus en retard d’abord', () => {
    const p = {
      ...progressionVide(),
      exercices: {
        'a/evaluation/0': { reussi: true, derniere: jour(10) },
        'a/evaluation/1': { reussi: false, derniere: jour(1) },
        'b/evaluation/0': { reussi: false, derniere: jour(3) },
        'b/evaluation/1': { reussi: true, derniere: jour(2) }, // trop récent
        'b/bonus/0': { reussi: true, derniere: jour(30) },
      },
    };
    expect(exercicesARevoir(catalogue, p, MAINTENANT).map((b) => b.id)).toEqual([
      'b/evaluation/0',
      'a/evaluation/1',
      'b/bonus/0',
      'a/evaluation/0',
    ]);
    expect(aReviser(catalogue, p, MAINTENANT)).toBe(4);
  });

  it('au plus n exercices, et jamais un identifiant disparu du catalogue', () => {
    const exercices = Object.fromEntries(
      ['a/evaluation/0', 'a/evaluation/1', 'b/evaluation/0', 'b/evaluation/1', 'disparu/x/0'].map((id) => [id, { reussi: false, derniere: jour(1) }]),
    );
    const r = exercicesARevoir(catalogue, { ...progressionVide(), exercices }, MAINTENANT, 3);
    expect(r).toHaveLength(3);
    expect(r.map((b) => b.id)).not.toContain('disparu/x/0');
  });

  it('les exercices d’histoire et ceux des examens ne sont pas révisés', () => {
    const p = { ...progressionVide(), exercices: { 'a/histoire/0': { reussi: false, derniere: jour(1) }, 'examen-0/3': { reussi: false, derniere: jour(1) } } };
    expect(exercicesARevoir(catalogue, p, MAINTENANT)).toEqual([]);
  });

  it('un palier plus haut revient plus tard', () => {
    const p = {
      ...progressionVide(),
      exercices: {
        'a/evaluation/0': { reussi: true, derniere: jour(5), palier: 2 }, // 7 jours : pas encore
        'a/evaluation/1': { reussi: true, derniere: jour(8), palier: 2 }, // 7 jours : dû
        'b/evaluation/0': { reussi: true, derniere: jour(30), palier: 4 }, // 60 jours : pas encore
      },
    };
    expect(exercicesARevoir(catalogue, p, MAINTENANT).map((b) => b.id)).toEqual(['a/evaluation/1']);
  });

  it('prochaineRevision : la plus proche échéance à venir, ou null', () => {
    expect(prochaineRevision(catalogue, progressionVide(), MAINTENANT)).toBeNull();
    const p = {
      ...progressionVide(),
      exercices: {
        'a/evaluation/0': { reussi: true, derniere: jour(5), palier: 2 }, // échéance dans 2 jours
        'b/evaluation/0': { reussi: true, derniere: jour(1), palier: 1 }, // échéance dans 2 jours aussi
        'b/bonus/0': { reussi: true, derniere: jour(0), palier: 1 }, // dans 3 jours
      },
    };
    expect(prochaineRevision(catalogue, p, MAINTENANT)?.toISOString()).toBe(new Date(MAINTENANT.getTime() + 2 * 86_400_000).toISOString());
  });
});

describe('exercices supplémentaires', () => {
  const m: Module = { ...module('m', 1), bonus: [qcm('m/bonus/0'), qcm('m/bonus/1'), qcm('m/bonus/2')] };
  const identite = <T,>(t: T[]) => t;
  const ids = (b: BlocExercice[]) => b.map((x) => x.id);

  it('sans exercice raté : les Bonus seuls, dans l’ordre du mélange', () => {
    expect(ids(exercicesSupplementaires(m, progressionVide(), identite))).toEqual(['m/bonus/0', 'm/bonus/1', 'm/bonus/2']);
    expect(ids(exercicesSupplementaires(m, progressionVide(), (t) => [...t].reverse()))).toEqual(['m/bonus/2', 'm/bonus/1', 'm/bonus/0']);
  });

  it('les exercices « à retravailler » du module passent en premier, le plus ancien d’abord, sans doublon', () => {
    const p = {
      ...progressionVide(),
      exercices: {
        'm/bonus/2': { reussi: false, derniere: jour(1) },
        'm/evaluation/1': { reussi: false, derniere: jour(3) },
        'm/evaluation/0': { reussi: true, derniere: jour(2) },
        'm/histoire/0': { reussi: false, derniere: jour(5) }, // question de lecture : pas reprise
        'b/evaluation/0': { reussi: false, derniere: jour(4) }, // autre module
      },
    };
    expect(ids(exercicesSupplementaires(m, p, identite))).toEqual(['m/evaluation/1', 'm/bonus/2', 'm/bonus/0', 'm/bonus/1']);
  });
});
