/*
 * Chemin d'un passage pour la lecture coup par coup : départ → coups « avant » → position du passage
 * (le repère, où s'affichent flèches et cases) → coups de la suite.
 */
import type { CoupNote, Position } from '../contenu/types';

export interface Chemin {
  depart: string;
  coups: CoupNote[];
  /** Nombre de coups joués quand l'échiquier montre la position du passage. */
  repere: number;
  fen: string;
}

export function cheminDuPassage(p: Position): Chemin {
  const avant = p.avant ?? [];
  return { depart: avant.length ? p.depart! : p.fen, coups: [...avant, ...(p.suite ?? [])], repere: avant.length, fen: p.fen };
}

/** Position après k coups du chemin ; le repère renvoie la FEN écrite du passage. */
export function fenAu(ch: Chemin, k: number): string {
  if (k === ch.repere) return ch.fen;
  return k === 0 ? ch.depart : ch.coups[k - 1].fenApres;
}
