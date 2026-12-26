import type { Chess } from 'chess.js';

export interface Issue {
  type: 'victoire' | 'defaite' | 'nulle';
  texte: string;
}

/** Fin de partie du point de vue de l'élève (camp « w » ou « b ») ; null tant qu'elle continue. */
export function issuePartie(jeu: Chess, campEleve: 'w' | 'b'): Issue | null {
  if (jeu.isCheckmate()) {
    // Le camp au trait est maté.
    return jeu.turn() === campEleve
      ? { type: 'defaite', texte: 'Échec et mat : Stockfish a gagné.' }
      : { type: 'victoire', texte: 'Échec et mat : tu as gagné !' };
  }
  if (jeu.isStalemate()) return { type: 'nulle', texte: 'Pat : partie nulle.' };
  if (jeu.isThreefoldRepetition()) return { type: 'nulle', texte: 'Triple répétition : partie nulle.' };
  if (jeu.isInsufficientMaterial()) return { type: 'nulle', texte: 'Plus assez de matériel pour mater : partie nulle.' };
  if (jeu.isDrawByFiftyMoves()) return { type: 'nulle', texte: 'Cinquante coups sans prise ni coup de pion : partie nulle.' };
  return null;
}

export const LETTRES_FR: Record<string, string> = { K: 'R', Q: 'D', R: 'T', B: 'F', N: 'C' };

/** Coups joués depuis la position de départ, en notation française : « 1.e4 e5 2.Cf3 », « 1…c5 2.Cf3 ». */
export function notationPartie(jeu: Chess): string {
  const coups = jeu.history({ verbose: true });
  if (!coups.length) return '';
  let numero = Number(coups[0].before.split(' ')[5]);
  const morceaux: string[] = [];
  coups.forEach((c, k) => {
    const san = c.san.replace(/[KQRBN]/g, (l) => LETTRES_FR[l]);
    if (c.color === 'w') morceaux.push(`${numero}.${san}`);
    else {
      morceaux.push(k === 0 ? `${numero}…${san}` : san);
      numero++;
    }
  });
  return morceaux.join(' ');
}
