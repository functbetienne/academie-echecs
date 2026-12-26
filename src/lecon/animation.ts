/*
 * Coups animés : l'échiquier part d'une position et joue une suite de coups, à la vitesse choisie.
 */
import type { CoupNote } from '../contenu/types';
import type { Echiquier, Orientation } from '../echiquier/echiquier';

export const attendreMs = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/**
 * Montre `depart`, puis joue les coups un à un, une pause de `delai` ms avant chacun.
 * Délai 0 : affiche directement la dernière position. Renvoie false si l'animation a été interrompue.
 */
export async function animerCoups(
  echiquier: Pick<Echiquier, 'afficher' | 'jouer'>,
  depart: string,
  orientation: Orientation,
  coups: CoupNote[],
  delai: number,
  o: { perime: () => boolean; attendre?: (ms: number) => Promise<void>; surCoup?: (c: CoupNote | null) => void; glisse?: number },
): Promise<boolean> {
  const attendre = o.attendre ?? attendreMs;
  if (delai === 0 || coups.length === 0) {
    echiquier.afficher({ fen: coups.at(-1)?.fenApres ?? depart }, orientation);
    return true;
  }
  echiquier.afficher({ fen: depart }, orientation);
  for (const c of coups) {
    await attendre(delai);
    if (o.perime()) return false;
    o.surCoup?.(c);
    echiquier.jouer(c.uci, o.glisse);
  }
  // Laisse la dernière pièce finir de glisser avant que l'appelant ne redessine l'échiquier.
  if (o.glisse) await attendre(o.glisse);
  return !o.perime();
}

/** Placement et trait : deux FEN de la même position peuvent différer par la prise en passant ou les compteurs. */
const meme = (a: string, b: string) => a.split(' ').slice(0, 2).join(' ') === b.split(' ').slice(0, 2).join(' ');

/**
 * Nombre de coups déjà joués si l'échiquier montre une position du chemin (départ = 0, fin = coups.length) ;
 * 0 sinon. Deux passages qui suivent la même ligne enchaînent ainsi leurs coups au lieu de tout rejouer.
 */
export function reprise(fenAffichee: string, coups: CoupNote[]): number {
  for (let k = coups.length; k > 0; k--) if (meme(coups[k - 1].fenApres, fenAffichee)) return k;
  return 0;
}

/**
 * Clic sur « Revoir les coups » / « Passer ». Activer un passage lance déjà ses coups : on lit donc
 * l'état du bouton avant d'activer, sinon « Revoir » serait pris pour « Passer ».
 */
export function clicRevoir(o: { enLecture: () => boolean; activer: () => void; jouer: (quoi: 'revoir' | 'passer') => void }): void {
  const quoi = o.enLecture() ? 'passer' : 'revoir';
  o.activer();
  o.jouer(quoi);
}
