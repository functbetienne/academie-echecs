/*
 * Compter un échange, sans moteur : ce qu'une prise rapporte une fois toutes les reprises jouées,
 * et les pièces qu'aucune réponse ne sauve. Tout se vérifie coup légal par coup légal.
 */
import type { Chess, Move, Square } from 'chess.js';
import { cibleDe, pieces, VALEUR, type Piece } from '../contenu/themes';

/** À partir de deux points nets, une prise gagne « une pièce » (un cavalier contre un pion). */
export const GAIN_MIN = 2;

const jouer = (c: Chess, m: Move) => c.move({ from: m.from, to: m.to, promotion: m.promotion });
const rapport = (m: Move) => (m.captured ? VALEUR[m.captured] : 0) + (m.promotion ? VALEUR[m.promotion] - 1 : 0);

/** Gain net de ce coup en points ; chacun reprend sur la même case avec sa pièce la plus faible, ou s'arrête. */
export function gainEchange(c: Chess, m: Move): number {
  jouer(c, m);
  const reprises = c.attackers(m.to, c.turn()).map((s) => ({ s, v: VALEUR[c.get(s)!.type] })).sort((a, b) => a.v - b.v);
  let reprise: Move | undefined;
  for (const { s } of reprises) {
    reprise = c.moves({ square: s, verbose: true }).filter((x) => x.to === m.to).sort((a, b) => rapport(b) - rapport(a))[0];
    if (reprise) break;
  }
  const perdu = reprise ? Math.max(0, gainEchange(c, reprise)) : 0;
  c.undo();
  return rapport(m) - perdu;
}

/**
 * `c` : position juste après un coup arrivé en `depuis`. Rend les pièces adverses qu'il attaque et qui tombent, quelle
 * que soit la réponse ; une liste vide dès qu'une réponse les sauve toutes. Si la réponse prend quelque chose, il
 * suffit que l'échange reste perdant pour elle : un fou contre deux pions, ou la pièce qui vient de prendre.
 */
export function piecesCondamnees(c: Chess, depuis: Square): Piece[] {
  const p = c.get(depuis)!;
  const cibles = pieces(c).filter((x) => x.couleur !== p.color && x.type !== 'k' && VALEUR[x.type] >= 3 && c.attackers(x.case, p.color).includes(depuis) && cibleDe(c, p.type, x));
  if (!cibles.length) return [];
  const tombees = new Set<Square>();
  for (const r of c.moves({ verbose: true })) {
    jouer(c, r);
    const pris = rapport(r);
    const prises = c.moves({ verbose: true }).filter((x) => x.captured).map((x) => ({ x, gain: gainEchange(c, x) - pris }));
    c.undo();
    // Une pièce attaquée qui s'est déplacée garde le nom de sa case de départ.
    const visees = prises
      .filter(({ gain }) => gain >= (pris ? 1 : GAIN_MIN))
      .map(({ x }) => (x.to === r.to ? r.from : x.to))
      .filter((s) => cibles.some((y) => y.case === s));
    if (!visees.length && !(pris && prises.some(({ gain }) => gain >= GAIN_MIN))) return [];
    visees.forEach((s) => tombees.add(s));
  }
  return cibles.filter((x) => tombees.has(x.case));
}
