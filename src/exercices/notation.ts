import { Chess } from 'chess.js';
import { LETTRES_FR } from '../jeu/partie';

/** Une suite de coups UCI en notation française : « Cc7+ Rd7 Cxa8 ». Un coup illisible garde ses cases (« a1-a5 »). */
export function ligneFrancaise(fen: string, coups: string[]): string {
  const j = new Chess(fen, { skipValidation: true });
  return coups
    .map((u) => {
      try {
        return j.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }).san.replace(/[KQRBN]/g, (l) => LETTRES_FR[l]);
      } catch {
        return `${u.slice(0, 2)}-${u.slice(2, 4)}`;
      }
    })
    .join(' ');
}
