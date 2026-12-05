import { Chess, type Square } from 'chess.js';

/** Destinations légales par case de départ, pour le camp au trait (format « dests » de Chessground). */
export function destinationsLegales(fen: string): Map<string, string[]> {
  const jeu = new Chess(fen);
  const dests = new Map<string, string[]>();
  for (const c of jeu.moves({ verbose: true })) {
    const liste = dests.get(c.from) ?? [];
    if (!liste.includes(c.to)) liste.push(c.to);
    dests.set(c.from, liste);
  }
  for (const l of dests.values()) l.sort();
  return dests;
}

export function estPromotion(fen: string, de: string, vers: string): boolean {
  const jeu = new Chess(fen);
  return jeu.moves({ square: de as Square, verbose: true }).some((c) => c.to === vers && !!c.promotion);
}
