/**
 * Couverture du vrai contenu (plan 3) : structure et volume minimal de chaque module.
 * Chaque nouveau module est d'abord ajouté à ATTENDUS (le test échoue), puis rédigé.
 */
import { describe, expect, it } from 'vitest';
import { construire } from '../../scripts/contenu/construire';
import { estExercice, ORDRE_ETAPES, type Bloc } from '../../src/contenu/types';

const ATTENDUS: Record<number, string[]> = {
  0: ['n0-echiquier', 'n0-deplacements', 'n0-regles-speciales', 'n0-echec-mat', 'n0-mats-elementaires'],
  1: ['n1-pion', 'n1-cavalier', 'n1-fou', 'n1-tour', 'n1-dame', 'n1-roi'],
};
const NB_MODULES: Record<number, number> = { 0: 5, 1: 6 };
const EXAMEN_MIN: Record<number, number> = { 0: 20, 1: 24 };

const catalogue = construire('contenu');
const niveau = (n: number) => catalogue.niveaux.find((x) => x.numero === n);
const modules = () => catalogue.niveaux.flatMap((n) => n.modules);
const exercices = (blocs: Bloc[]) => blocs.filter(estExercice);
const coupsMoteur = (blocs: Bloc[]) => blocs.filter((b) => b.type === 'exercice-coup' && !b.moteur);
const qcmSansExplication = (blocs: Bloc[]) => blocs.filter((b) => b.type === 'qcm' && !b.explicationHtml);

describe('contenu réel', () => {
  it('les modules attendus existent, dans l\'ordre', () => {
    for (const [n, ids] of Object.entries(ATTENDUS)) {
      if (!ids.length) continue;
      expect(niveau(Number(n))?.modules.map((m) => m.id)).toEqual(ids);
    }
  });

  it('chaque étape contient un contrôle final', () => {
    for (const m of modules())
      for (const e of m.etapes) {
        expect(exercices(e.blocs).length, `${m.id} › ${e.id}`).toBeGreaterThan(0);
        expect(estExercice(e.blocs[e.blocs.length - 1]), `${m.id} › ${e.id} : dernier bloc`).toBe(true);
      }
  });

  it('niveau 1 : les sept étapes', () => {
    for (const m of niveau(1)?.modules ?? []) expect(m.etapes.map((e) => e.id), m.id).toEqual(ORDRE_ETAPES);
  });

  it('évaluation : volume minimal', () => {
    for (const m of modules()) {
      const ev = m.etapes.find((e) => e.id === 'evaluation')!;
      if (m.niveau === 0) expect(exercices(ev.blocs).length, m.id).toBeGreaterThanOrEqual(6);
      else {
        expect(exercices(ev.blocs).length, m.id).toBeGreaterThanOrEqual(8);
        expect(coupsMoteur(ev.blocs).length, `${m.id} : coups vérifiés`).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it('bonus : au moins 12 exercices', () => {
    for (const m of modules()) expect(m.bonus.length, m.id).toBeGreaterThanOrEqual(12);
  });

  it('examen : volume et couverture', () => {
    for (const [n, ids] of Object.entries(ATTENDUS)) {
      const num = Number(n);
      if (ids.length < NB_MODULES[num]) continue;
      expect(exercices(niveau(num)!.examen.blocs).length, `examen ${n}`).toBeGreaterThanOrEqual(EXAMEN_MIN[num]);
    }
  });

  it('les QCM notés ont une explication', () => {
    for (const m of modules()) {
      expect(qcmSansExplication(m.etapes.find((e) => e.id === 'evaluation')!.blocs).length, `${m.id} › evaluation`).toBe(0);
      expect(qcmSansExplication(m.bonus).length, `${m.id} › bonus`).toBe(0);
    }
    for (const n of catalogue.niveaux) expect(qcmSansExplication(n.examen.blocs).length, `examen ${n.numero}`).toBe(0);
  });
});
