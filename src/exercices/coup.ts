import type { ExerciceCoup } from '../contenu/types';

export type VerdictCoup = { statut: 'faux' } | { statut: 'juste'; reponse?: string; fini: boolean };

/**
 * Vérifie le coup `coup` (UCI) de l'élève, après les coups déjà joués `historique`
 * (élève et app alternés). Les coups pairs des lignes sont joués par l'app.
 */
export function evaluerCoup(ex: ExerciceCoup, historique: string[], coup: string): VerdictCoup {
  const joue = [...historique, coup];
  const restantes = ex.lignes.filter((l) => joue.every((c, i) => l[i] === c));
  if (restantes.length === 0) return { statut: 'faux' };
  if (restantes.some((l) => l.length === joue.length)) return { statut: 'juste', fini: true };
  const ligne = restantes[0];
  const reponse = ligne[joue.length];
  return { statut: 'juste', reponse, fini: ligne.length === joue.length + 1 };
}
