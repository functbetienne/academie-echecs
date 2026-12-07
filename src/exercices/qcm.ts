import type { Qcm } from '../contenu/types';

export function evaluerQcm(ex: Qcm, choix: string): boolean {
  return ex.reponse === choix;
}

/** Ordre d'affichage des choix, tiré au hasard à chaque rendu (la place de la bonne réponse ne doit rien révéler). */
export function ordreDesChoix<T>(choix: readonly T[], hasard: () => number = Math.random): T[] {
  const t = [...choix];
  for (let i = t.length - 1; i > 0; i--) {
    const j = Math.floor(hasard() * (i + 1));
    [t[i], t[j]] = [t[j], t[i]];
  }
  return t;
}
