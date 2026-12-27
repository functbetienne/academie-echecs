/*
 * Répétition espacée : chaque exercice monte d'un palier à chaque réussite arrivée à échéance,
 * et revient de plus en plus tard. Une réussite tardive compte pour tout le temps écoulé.
 * Un échec le ramène au palier 0 (à revoir tout de suite).
 */
import type { ResultatExercice } from './types';

/** Délai avant la prochaine révision, en jours, pour chaque palier. */
export const INTERVALLES_JOURS = [0, 3, 7, 21, 60, 150];
export const PALIER_MAX = INTERVALLES_JOURS.length - 1;
/** Palier à partir duquel un exercice est considéré comme acquis (3 semaines). */
export const PALIER_ACQUIS = 3;
const JOUR_MS = 86_400_000;

/** Palier d'un résultat ; les résultats d'avant les paliers valent 1 (réussi) ou 0 (raté). */
export function palierDe(r: ResultatExercice): number {
  return r.palier ?? (r.reussi ? 1 : 0);
}

/** Date à partir de laquelle l'exercice est à revoir. */
export function echeance(r: ResultatExercice): Date {
  return new Date(new Date(r.derniere).getTime() + INTERVALLES_JOURS[Math.min(palierDe(r), PALIER_MAX)] * JOUR_MS);
}

export function estDu(r: ResultatExercice, maintenant: Date): boolean {
  return echeance(r).getTime() <= maintenant.getTime();
}

/** Nouveau résultat après un essai ; `null` si rien ne change (réussite avant l'échéance). */
export function apresEssai(avant: ResultatExercice | undefined, reussi: boolean, maintenant: Date): ResultatExercice | null {
  const derniere = maintenant.toISOString();
  if (!reussi) return { reussi, derniere, palier: 0 };
  if (!avant) return { reussi, derniere, palier: 1 };
  if (!estDu(avant, maintenant)) return null;
  const ancien = palierDe(avant);
  let palier = Math.min(ancien + 1, PALIER_MAX);
  if (ancien > 0) {
    const jours = (maintenant.getTime() - new Date(avant.derniere).getTime()) / JOUR_MS;
    while (palier < PALIER_MAX && INTERVALLES_JOURS[palier] <= jours) palier++;
  }
  return { reussi, derniere, palier, ...((avant.rate || ancien === 0) && { rate: true as const }) };
}
