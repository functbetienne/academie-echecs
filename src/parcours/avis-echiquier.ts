import type { Catalogue } from '../contenu/types';
import type { Progression } from '../progression/types';
import { etatModule } from '../progression/verrou';

/** Le module où l'on apprend le nom des cases. */
export const MODULE_ECHIQUIER = 'n0-echiquier';

/**
 * Tous les niveaux sont ouverts : un débutant peut sauter au niveau 2, dont les
 * explications nomment les cases (e4, f7…). Tant que « L'échiquier » n'est pas
 * validé (ou l'examen du niveau 0, test de positionnement compris), on l'invite
 * à passer d'abord par là.
 */
export function avisEchiquier(c: Catalogue, p: Progression): boolean {
  const existe = c.niveaux.some((n) => n.modules.some((m) => m.id === MODULE_ECHIQUIER));
  const niveau2 = c.niveaux.some((n) => n.numero >= 2);
  return existe && niveau2 && etatModule(c, p, MODULE_ECHIQUIER) !== 'valide';
}
