/*
 * Pourquoi un coup faux est faux : la réplique de Stockfish, en une phrase. Le bon coup n'est jamais donné.
 */
import { Chess, type PieceSymbol } from 'chess.js';
import { coupsAvantMat, estMat, type LigneMoteur } from '../jeu/adversaire';
import { deUci, enPions, sanFrancais } from '../jeu/analyse';

/** Rapide (l'élève attend), assez profond pour voir une pièce perdue ou un mat court. */
const PROFONDEUR = 12;
/** En dessous, le coup se vaut : on ne l'accuse pas. */
const PERTE_NETTE = 75;
/** À partir d'un pion de retard, c'est bien la réplique qui fait mal, pas seulement une occasion manquée. */
const EN_DANGER = -100;
const PLAFOND = 1000;

const TES_PIECES: Record<PieceSymbol, string> = { p: 'ton pion', n: 'ton cavalier', b: 'ton fou', r: 'ta tour', q: 'ta dame', k: 'ton roi' };

/** Au-delà de neuf pions (une dame), le compte ne dit plus rien. */
const cout = (perte: number) => (perte >= 950 ? 'Ce coup coûte très cher.' : `Ce coup coûte environ ${enPions(perte)}.`);
const plafonner = (v: number) => Math.max(-PLAFOND, Math.min(PLAFOND, v));

/** Une ou deux phrases, ou null s'il n'y a rien de sûr à dire. */
export async function expliquerCoupFaux(
  fen: string,
  joue: string,
  analyser: (fen: string, profondeur: number) => Promise<LigneMoteur[]>,
): Promise<string | null> {
  try {
    const jeu = new Chess(fen);
    const adversaire = jeu.turn() === 'w' ? 'les Noirs' : 'les Blancs';
    const coup = sanFrancais(fen, joue);
    jeu.move(deUci(joue));
    if (jeu.isStalemate()) return `Après ${coup}, ${adversaire} n’ont plus aucun coup et leur roi n’est pas attaqué : c’est pat, donc nulle.`;
    if (jeu.isGameOver()) return null;
    const suite = jeu.fen();
    const [apres] = await analyser(suite, PROFONDEUR);
    const [avant] = await analyser(fen, PROFONDEUR);
    if (!apres || !avant) return null;

    const reste = -apres.valeur;
    const perte = plafonner(avant.valeur) - plafonner(reste);
    const debut = `Après ${coup}, ${adversaire} jouent ${sanFrancais(suite, apres.coup)}`;
    if (estMat(reste) && reste < 0) {
      if (estMat(avant.valeur) && avant.valeur < 0) return null;
      const n = coupsAvantMat(reste);
      return n <= 1 ? `${debut} : c’est mat.` : `${debut} et matent en ${n} coups.`;
    }
    if (estMat(avant.valeur) && avant.valeur > 0 && estMat(reste)) return `${coup} gagne aussi, mais il y a plus rapide.`;
    if (perte < PERTE_NETTE) return `${coup} ne coûte presque rien, mais l’exercice cherche un autre coup.`;
    const prise = jeu.move(deUci(apres.coup)).captured;
    if (prise) {
      if (reste <= EN_DANGER) return `${debut} et prennent ${TES_PIECES[prise]}. ${cout(perte)}`;
      return `${debut} et prennent ${TES_PIECES[prise]} : il y a nettement mieux.`;
    }
    if (reste <= EN_DANGER) return `${debut}. ${cout(perte)}`;
    return `${debut} et l’occasion est passée : il y a nettement mieux.`;
  } catch {
    return null; // moteur en panne : l'exercice continue sans explication
  }
}
