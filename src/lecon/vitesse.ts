/*
 * Vitesse des coups animés dans les passages des leçons (réglage Apparence, gardé dans ce navigateur).
 */

/** delai : pause avant chaque coup joué automatiquement (0 = rien d'automatique) ; glisse : durée du glissement d'une pièce. */
export const VITESSES = {
  lente: { nom: 'Lente', delai: 1800, glisse: 650 },
  moyenne: { nom: 'Moyenne', delai: 1200, glisse: 450 },
  rapide: { nom: 'Rapide', delai: 650, glisse: 300 },
  pas: { nom: 'Coup par coup', delai: 0, glisse: 500 },
  aucune: { nom: 'Sans animation', delai: 0, glisse: 0 },
} as const;
export type IdVitesse = keyof typeof VITESSES;
export const CLE_VITESSE = 'academie-vitesse-coups';

/** Le choix enregistré ; à défaut, lente (ou sans animation si le système demande moins de mouvement). */
export function lireVitesse(brut: string | null, mouvementReduit: boolean): IdVitesse {
  if (brut && brut in VITESSES) return brut as IdVitesse;
  return mouvementReduit ? 'aucune' : 'lente';
}

/** Temps entre deux coups, en millisecondes ; 0 = rien d'automatique (coup par coup, ou position finale directe). */
export function delaiCoup(v: IdVitesse): number {
  return VITESSES[v].delai;
}

/** Durée du glissement d'une pièce, en millisecondes. */
export function glissement(v: IdVitesse): number {
  return VITESSES[v].glisse;
}

/** Réglage courant, lu dans le navigateur. */
export function vitesseCourante(): IdVitesse {
  const reduit = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  return lireVitesse(localStorage.getItem(CLE_VITESSE), reduit);
}
