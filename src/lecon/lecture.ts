/** Règles de la ligne de lecture du livre interactif. */

/** En dessous de ce défilement (px), on est « en haut de page » : la lecture commence au premier bloc. */
const HAUT_DE_PAGE = 10;

/** Délai entre une réponse acceptée et le passage au bloc suivant (ms). */
export const DELAI_AVANT_SUIVANT = 450;

/**
 * Bloc à activer quand la ligne de lecture croise le bloc `sousLaLigne`.
 * En haut de page, on reste sur le premier bloc : la lecture commence au début, pas au bloc
 * que la ligne (placée plus bas dans l'écran) croise par hasard à l'ouverture.
 */
export function blocALire(defilement: number, sousLaLigne: number, premier: number): number {
  return defilement < HAUT_DE_PAGE ? premier : sousLaLigne;
}
