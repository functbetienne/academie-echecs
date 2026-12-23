/*
 * Vitesse des coups animés dans les passages des leçons (réglage Apparence, gardé dans ce navigateur).
 */

export const VITESSES = {
  lente: { nom: 'Lente', delai: 1300 },
  moyenne: { nom: 'Moyenne', delai: 850 },
  rapide: { nom: 'Rapide', delai: 450 },
  aucune: { nom: 'Sans animation', delai: 0 },
} as const;
export type IdVitesse = keyof typeof VITESSES;
export const CLE_VITESSE = 'academie-vitesse-coups';

/** Le choix enregistré ; à défaut, lente (ou sans animation si le système demande moins de mouvement). */
export function lireVitesse(brut: string | null, mouvementReduit: boolean): IdVitesse {
  if (brut && brut in VITESSES) return brut as IdVitesse;
  return mouvementReduit ? 'aucune' : 'lente';
}

/** Temps entre deux coups, en millisecondes ; 0 = afficher directement la position finale. */
export function delaiCoup(v: IdVitesse): number {
  return VITESSES[v].delai;
}

/** Réglage courant, lu dans le navigateur. */
export function vitesseCourante(): IdVitesse {
  const reduit = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  return lireVitesse(localStorage.getItem(CLE_VITESSE), reduit);
}
