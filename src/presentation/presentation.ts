import type { Progression } from '../progression/types';

/** La présentation d'accueil ne se montre qu'une fois, en ligne comme en local. */
export function doitAfficherPresentation(p: Progression): boolean {
  return !p.presentationVue;
}

export function marquerPresentationVue(p: Progression, quand: Date): Progression {
  const iso = quand.toISOString();
  return { ...p, presentationVue: iso, majLe: iso };
}
