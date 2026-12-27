/*
 * Thèmes tactiques d'un exercice « trouve le coup », détectés à partir de sa solution.
 * Détection simple et prudente : elle sert au bilan des faiblesses, pas à l'analyse.
 */
import { Chess, type Color, type PieceSymbol, type Square } from 'chess.js';

export type Theme = 'mat' | 'fourchette' | 'clouage' | 'decouverte' | 'promotion' | 'gain' | 'menace' | 'finale' | 'ouverture' | 'autre';

export const NOMS_THEMES: Record<Theme, string> = {
  mat: 'Mats',
  fourchette: 'Fourchettes',
  clouage: 'Clouages',
  decouverte: 'Attaques à la découverte',
  promotion: 'Promotions',
  gain: 'Prises et gain de matériel',
  menace: 'Attaquer une pièce plus forte',
  finale: 'Finales',
  ouverture: 'Lignes d’ouverture',
  autre: 'Autres coups',
};

export const VALEUR: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
const COLONNES = 'abcdefgh';

export interface Piece {
  case: Square;
  type: PieceSymbol;
  couleur: Color;
}

export function pieces(c: Chess): Piece[] {
  return c.board().flat().filter((p) => p !== null).map((p) => ({ case: p!.square, type: p!.type, couleur: p!.color }));
}

function materiel(c: Chess, couleur: Color): number {
  return pieces(c).filter((p) => p.couleur === couleur && p.type !== 'k').reduce((s, p) => s + VALEUR[p.type], 0);
}

/** Cibles intéressantes : le roi, une pièce plus forte que l'attaquant, ou une pièce non défendue. */
export function cibleDe(c: Chess, attaquant: PieceSymbol, cible: Piece): boolean {
  if (cible.type === 'k') return true;
  if (VALEUR[cible.type] > VALEUR[attaquant]) return true;
  return VALEUR[cible.type] >= 3 && c.attackers(cible.case, cible.couleur).length === 0;
}

/** Pièces adverses clouées par une pièce à longue portée de `nous` : [pièce clouée, cloueur]. */
export function clouages(c: Chess, nous: Color): [Square, Square][] {
  const r: [Square, Square][] = [];
  const grille = new Map(pieces(c).map((p) => [p.case, p]));
  const directions: Record<string, [number, number][]> = {
    b: [[1, 1], [1, -1], [-1, 1], [-1, -1]],
    r: [[1, 0], [-1, 0], [0, 1], [0, -1]],
  };
  directions.q = [...directions.b, ...directions.r];
  for (const s of pieces(c).filter((p) => p.couleur === nous && 'brq'.includes(p.type))) {
    for (const [dx, dy] of directions[s.type]) {
      let x = COLONNES.indexOf(s.case[0]);
      let y = Number(s.case[1]);
      let premiere: Piece | undefined;
      for (;;) {
        x += dx;
        y += dy;
        if (x < 0 || x > 7 || y < 1 || y > 8) break;
        const p = grille.get(`${COLONNES[x]}${y}` as Square);
        if (!p) continue;
        if (p.couleur === nous) break;
        if (!premiere) {
          premiere = p;
          continue;
        }
        // Seuls comptent les clouages sur le roi ou la dame, ou d'une pièce mineure sur une tour.
        const derriere = p.type === 'k' || p.type === 'q' || (p.type === 'r' && 'nb'.includes(premiere.type));
        if (derriere && VALEUR[p.type] > VALEUR[premiere.type]) r.push([premiere.case, s.case]);
        break;
      }
    }
  }
  return r;
}

export function detecterThemes(fen: string, ligne: string[], moteur?: 'libre' | 'ouverture' | 'plan'): Theme[] {
  if (moteur === 'libre' || moteur === 'plan') return [];
  if (moteur === 'ouverture') return ['ouverture'];
  const c = new Chess(fen);
  const nous = c.turn();
  const eux: Color = nous === 'w' ? 'b' : 'w';
  const themes = new Set<Theme>();

  // Finale : plus de dame, et au plus deux pièces (hors pions et rois) sur l'échiquier.
  const lourdes = pieces(c).filter((p) => p.type !== 'p' && p.type !== 'k');
  if (lourdes.length <= 2 && !lourdes.some((p) => p.type === 'q')) themes.add('finale');

  const materielAvant = materiel(c, nous) - materiel(c, eux);
  const ciblesAvant = new Set<string>();
  for (const s of pieces(c).filter((p) => p.couleur === nous && 'brq'.includes(p.type)))
    for (const cible of pieces(c).filter((p) => p.couleur === eux))
      if (c.attackers(cible.case, nous).includes(s.case) && cibleDe(c, s.type, cible)) ciblesAvant.add(`${s.case}>${cible.case}`);

  const coup = c.move({ from: ligne[0].slice(0, 2), to: ligne[0].slice(2, 4), promotion: ligne[0][4] });
  const mobile = c.get(coup.to)!;

  // Fourchette : la pièce jouée attaque au moins deux cibles.
  const adverses = pieces(c).filter((p) => p.couleur === eux);
  const attaquees = adverses.filter((p) => c.attackers(p.case, nous).includes(coup.to) && cibleDe(c, mobile.type, p));
  if (attaquees.length >= 2) themes.add('fourchette');

  // Clouage : créé par le coup, ou une pièce clouée attaquée par la pièce jouée.
  for (const [cloue, cloueur] of clouages(c, nous))
    if (cloueur === coup.to || c.attackers(cloue, nous).includes(coup.to)) themes.add('clouage');

  // Découverte : une autre pièce à longue portée attaque une nouvelle cible.
  for (const s of pieces(c).filter((p) => p.couleur === nous && 'brq'.includes(p.type) && p.case !== coup.to))
    for (const cible of adverses)
      if (c.attackers(cible.case, nous).includes(s.case) && cibleDe(c, s.type, cible) && !ciblesAvant.has(`${s.case}>${cible.case}`))
        themes.add('decouverte');

  // Le reste de la ligne : promotion et mat.
  if (coup.promotion) themes.add('promotion');
  for (const [k, uci] of ligne.slice(1).entries()) {
    const m = c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
    if (k % 2 === 1 && m.promotion) themes.add('promotion');
  }
  if (c.isCheckmate()) {
    // Un mat se suffit : fourchette, clouage ou découverte n'en sont que le moyen.
    themes.delete('fourchette');
    themes.delete('decouverte');
    themes.delete('clouage');
    themes.add('mat');
  }

  const tactiques: Theme[] = ['mat', 'fourchette', 'clouage', 'decouverte', 'promotion'];
  if (!tactiques.some((t) => themes.has(t)) && materiel(c, nous) - materiel(c, eux) - materielAvant >= 2) themes.add('gain');
  // Menace : la pièce jouée attaque une pièce adverse plus forte qu'elle (hors roi).
  if (!tactiques.some((t) => themes.has(t)) && !themes.has('gain') && attaquees.some((p) => p.type !== 'k' && VALEUR[p.type] > VALEUR[mobile.type]))
    themes.add('menace');
  if (themes.size === 0) themes.add('autre');
  const ordre = Object.keys(NOMS_THEMES) as Theme[];
  return ordre.filter((t) => themes.has(t));
}
