/** Seuil de réussite des contrôles d'étape, évaluations et examens. */
export const SEUIL_REUSSITE = 0.8;

/** Part des exercices réussis du premier coup sans indice. Sans exercice : 1. */
export function calculerScore(reussites: boolean[]): number {
  if (reussites.length === 0) return 1;
  return reussites.filter(Boolean).length / reussites.length;
}

export function estReussi(score: number): boolean {
  return score >= SEUIL_REUSSITE - 1e-9;
}
