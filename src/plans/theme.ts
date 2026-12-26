/*
 * « Joue ce plan » : dix coups contre Stockfish avec un objectif visible sur l'échiquier.
 * Objectif et santé de la position sont jugés séparément ; aucun DOM.
 */
import { Chess, type Color, type PieceSymbol, type Square } from 'chess.js';
import type { ButTheme } from '../contenu/types';

export const COUPS_PAR_THEME = 10;
/** Perte admise depuis le départ, en centipions : au-delà, la position n'est plus « saine ». */
const PERTE_ADMISE = 100;
/** Au-delà, un avantage est décisif : passer de très grand à grand n'est pas une perte. */
const PLAFOND = 1000;

export function atteint(fen: string, camp: Color, but: ButTheme): boolean {
  const jeu = new Chess(fen);
  if ('cases' in but) {
    const { cases, pieces = 'nbrqk' } = but;
    const couvre = (motif: string, s: Square) => [0, 1].every((i) => motif[i] === '*' || motif[i] === s[i]);
    return jeu.board().flat().some((p) => p?.color === camp && pieces.includes(p.type) && cases.some((c) => couvre(c, p.square)));
  }
  const pions = (c: Color) =>
    jeu.board().flat().filter((p): p is { square: Square; type: PieceSymbol; color: Color } => p?.type === 'p' && p.color === c).map((p) => p.square);
  const miens = pions(camp);
  if (but.type === 'sans-pion') return [...but.colonnes].some((col) => !miens.some((s) => s[0] === col));
  const devant = (moi: Square, lui: Square) =>
    Math.abs(moi.charCodeAt(0) - lui.charCodeAt(0)) <= 1 && (camp === 'w' ? lui[1] > moi[1] : lui[1] < moi[1]);
  const adverses = pions(camp === 'w' ? 'b' : 'w');
  return miens.some((s) => but.colonnes.includes(s[0]) && !adverses.some((a) => devant(s, a)));
}

/** À demander quand l'adversaire a répondu : `coups` compte ceux de l'élève. « Tenir » se juge au dixième. */
export function themeFini(fen: string, camp: Color, but: ButTheme, coups: number): boolean {
  if (coups >= COUPS_PAR_THEME) return true;
  return coups > 0 && but.type !== 'tenir' && atteint(fen, camp, but);
}

export interface BilanTheme {
  objectif: string;
  position: string;
  conseil: string;
}

/** `depart` et `arrivee` : évaluations en centipions du point de vue de l'élève ; null si le moteur n'a pas répondu. */
export function bilanTheme(o: { atteint: boolean; coups: number; depart: number | null; arrivee: number | null }): BilanTheme {
  const objectif = o.atteint ? `Objectif atteint en ${o.coups} coup${o.coups > 1 ? 's' : ''}.` : 'Objectif non atteint.';
  if (o.depart === null || o.arrivee === null) return { objectif, position: 'Stockfish n’a pas pu juger la position.', conseil: '' };
  const borner = (v: number) => Math.max(-PLAFOND, Math.min(PLAFOND, v));
  const perte = borner(o.depart) - borner(o.arrivee);
  const saine = perte <= PERTE_ADMISE;
  const pions = Math.max(1, Math.round(perte / 100));
  return {
    objectif,
    position: saine ? 'Ta position reste saine.' : `Ta position a perdu environ ${pions === 1 ? 'un pion' : `${pions} pions`} depuis le départ.`,
    conseil: o.atteint
      ? saine
        ? 'Ton plan a tenu face à quelqu’un qui répond.'
        : 'Le plan est mené, mais il a coûté cher. Recommence en regardant d’abord ce que prépare ton adversaire.'
      : saine
        ? 'Un adversaire a le droit de s’opposer à ton plan. Une position saine vaut mieux qu’un plan forcé.'
        : 'Recommence : avant chaque coup, demande-toi ce que ton adversaire menace.',
  };
}
