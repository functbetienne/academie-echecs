/*
 * Moments clés d'une partie (spec docs/superpowers/specs/2026-12-25-jouer-ses-parties-design.md) :
 * les positions où l'élève aurait pu jouer nettement mieux. Rien n'est affirmé que le moteur n'ait confirmé.
 */
import { Chess } from 'chess.js';
import { detecterThemes, type Theme } from '../contenu/themes';
import type { Moment, PartieJouee } from '../progression/types';
import { coupsAvantMat, estMat, type LigneMoteur } from './adversaire';
import { notationPartie } from './partie';

export const PROFONDEUR_ANALYSE = 14;
export const MOMENTS_MAX = 3;
/** Un coup est un moment clé à partir d'un pion et demi perdu. */
const PERTE_MIN = 150;
/** Au-delà de trois pions d'écart, la partie est nettement gagnée ou perdue. */
const DECISIF = 300;
/** Les évaluations sont plafonnées : entre deux positions écrasantes, l'écart ne dit rien. */
const PLAFOND = 1000;
const MAT_COURT = 3;
const TOLERANCE = 50;
const THEMES_SURS: Theme[] = ['mat', 'fourchette', 'clouage', 'decouverte', 'promotion'];

/** Ce que l'analyse demande à une partie : contre Stockfish, ou jouée ailleurs. */
export type PartieRevue = Pick<PartieJouee, 'camp' | 'coups' | 'issue' | 'repris' | 'moments'>;

export const deUci = (uci: string) => ({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
const plafonner = (v: number) => Math.max(-PLAFOND, Math.min(PLAFOND, v));

/** Ce qu'un coup a changé, du point de vue de l'élève ; null si ce n'est pas un moment clé. */
export function classer(avant: number, apres: number): { sorte: Moment['sorte']; valeur: number; rang: number } | null {
  const perte = plafonner(avant) - plafonner(apres);
  const matPour = (v: number) => estMat(v) && v > 0;
  const matContre = (v: number) => estMat(v) && v < 0;
  if (matPour(avant) && coupsAvantMat(avant) <= MAT_COURT && !matPour(apres))
    return { sorte: 'mat-rate', valeur: coupsAvantMat(avant), rang: Math.max(perte, DECISIF) };
  if (matContre(apres) && coupsAvantMat(apres) <= MAT_COURT && !matContre(avant))
    return { sorte: 'mat-permis', valeur: coupsAvantMat(apres), rang: Math.max(perte, DECISIF) };
  if (perte >= PERTE_MIN && avant > -DECISIF && apres < DECISIF) return { sorte: 'perte', valeur: perte, rang: perte };
  return null;
}

/** Coups à un demi-pion au plus du meilleur ; si le meilleur donne un mat forcé, tous ceux qui en gardent un. */
export function coupsAcceptes(lignes: LigneMoteur[]): string[] {
  if (!lignes.length) return [];
  const meilleur = Math.max(...lignes.map((l) => l.valeur));
  const accepte = (v: number) => (estMat(meilleur) && meilleur > 0 ? estMat(v) && v > 0 : meilleur - v <= TOLERANCE);
  return [...lignes].sort((a, b) => b.valeur - a.valeur).filter((l) => accepte(l.valeur)).map((l) => l.coup);
}

/** La partie rejouée depuis le début : indispensable pour reconnaître une répétition. */
export function rejouer(p: Pick<PartieJouee, 'coups'>): Chess {
  const jeu = new Chess();
  for (const uci of p.coups.split(' ').filter(Boolean)) jeu.move(deUci(uci));
  return jeu;
}

interface Candidat {
  fen: string;
  demiCoup: number;
  joue: string;
  repris?: true;
  fenApres: string;
  /** Valeur pour l'élève si le coup termine la partie : le moteur n'a alors rien à dire. */
  finale?: number;
}

/** Tous les coups de l'élève, joués puis repris compris. */
function coupsDeLEleve(p: PartieRevue): Candidat[] {
  // Dans une vraie partie, une répétition que personne n'a réclamée n'arrête rien : seule une partie nulle finit ainsi.
  const nulle = !p.issue || p.issue === 'nulle';
  const finale = (jeu: Chess, dernier = true) => (jeu.isCheckmate() ? 9999 : dernier && nulle && jeu.isDraw() ? 0 : undefined);
  const r: Candidat[] = [];
  const jeu = new Chess();
  const coups = p.coups.split(' ').filter(Boolean);
  coups.forEach((joue, demiCoup) => {
    const fen = jeu.fen();
    const eleve = jeu.turn() === p.camp;
    jeu.move(deUci(joue));
    if (eleve) r.push({ fen, demiCoup, joue, fenApres: jeu.fen(), finale: finale(jeu, demiCoup === coups.length - 1) });
  });
  // Nulle amenée par la réponse de Stockfish (répétition, cinquante coups) : le moteur, qui ne voit qu'une position,
  // l'ignore. Elle compte pour le dernier coup de l'élève.
  if (r.length && jeu.turn() === p.camp && nulle && jeu.isDraw()) r[r.length - 1].finale = 0;
  for (const { fen, coup } of p.repris ?? []) {
    const j = new Chess(fen);
    const demiCoup = 2 * (j.moveNumber() - 1) + (j.turn() === 'w' ? 0 : 1);
    j.move(deUci(coup));
    r.push({ fen, demiCoup, joue: coup, repris: true, fenApres: j.fen(), finale: finale(j) });
  }
  return r;
}

/**
 * Cherche les moments clés : une première passe évalue chaque coup de l'élève, puis les plus coûteux sont
 * confirmés en analysant tous les coups légaux de leur position. `null` si `continuer()` devient faux en route.
 */
export async function analyserPartie(
  p: PartieRevue,
  o: {
    analyser: (fen: string, profondeur: number, nombre?: number) => Promise<LigneMoteur[]>;
    continuer: () => boolean;
    /** Première passe, coup par coup. */
    surAvancement?: (fait: number, total: number) => void;
    /** Début de la vérification des moments trouvés, dont la durée ne se prévoit pas. */
    surVerification?: () => void;
  },
): Promise<Moment[] | null> {
  const coups = coupsDeLEleve(p);
  const total = 2 * coups.length;
  let fait = 0;
  const avancer = () => o.surAvancement?.(++fait, total);
  /** Lignes du moteur, ou null si l'analyse a été interrompue pendant la recherche. */
  const demander = async (fen: string, nombre: number) => {
    if (!o.continuer()) return null;
    const lignes = await o.analyser(fen, PROFONDEUR_ANALYSE, nombre);
    if (!o.continuer()) return null;
    if (!lignes.length) throw new Error('Le moteur n’a pas répondu.');
    return lignes;
  };
  const connues = new Map<string, number>();
  const repliques = new Map<string, string>();
  const evaluer = async (fen: string) => {
    const deja = connues.get(fen);
    if (deja !== undefined) return deja;
    const lignes = await demander(fen, 1);
    if (!lignes) return null;
    connues.set(fen, lignes[0].valeur);
    repliques.set(fen, lignes[0].coup);
    return lignes[0].valeur;
  };

  const suspects = new Map<string, { c: Candidat; rang: number }>();
  for (const c of coups) {
    const avant = await evaluer(c.fen);
    if (avant === null) return null;
    avancer();
    const adverse = c.finale === undefined ? await evaluer(c.fenApres) : -c.finale;
    if (adverse === null) return null;
    avancer();
    const k = classer(avant, -adverse);
    // Depuis une même position (coup repris, puis rejoué), seul le plus coûteux compte.
    if (k && k.rang > (suspects.get(c.fen)?.rang ?? 0)) suspects.set(c.fen, { c, rang: k.rang });
  }

  if (suspects.size) o.surVerification?.();
  const moments: Moment[] = [];
  for (const { c } of [...suspects.values()].sort((a, b) => b.rang - a.rang)) {
    if (moments.length === MOMENTS_MAX) break;
    const lignes = await demander(c.fen, new Chess(c.fen).moves().length);
    if (!lignes) return null;
    const joue = c.finale ?? lignes.find((l) => l.coup === c.joue)?.valeur;
    const k = joue === undefined ? null : classer(Math.max(...lignes.map((l) => l.valeur)), joue);
    const acceptes = coupsAcceptes(lignes).filter((u) => u !== c.joue);
    if (!k || !acceptes.length) continue;
    const replique = c.finale === undefined ? repliques.get(c.fenApres) : undefined;
    moments.push({ fen: c.fen, demiCoup: c.demiCoup, joue: c.joue, acceptes, sorte: k.sorte, valeur: k.valeur, ...(replique && { replique }), ...(k.sorte !== 'perte' && { rang: k.rang }), ...(c.repris && { repris: true }) });
  }
  return moments.sort((a, b) => a.demiCoup - b.demiCoup);
}

export function texteCout(m: Moment): string {
  if (m.sorte === 'mat-permis') return 'Ce coup permet le mat.';
  if (m.sorte === 'mat-rate') return `Tu avais un mat en ${m.valeur}.`;
  return `Ce coup coûte environ ${Math.round(m.valeur / 100)} pions.`;
}

/** Les trois demi-coups joués ensuite ; vide pour un coup repris ou le dernier de la partie. */
export function texteSuite(p: Pick<PartieJouee, 'coups'>, m: Moment): string {
  if (m.repris) return '';
  const coups = p.coups.split(' ');
  const jeu = new Chess(rejouer({ coups: coups.slice(0, m.demiCoup + 1).join(' ') }).fen());
  for (const uci of coups.slice(m.demiCoup + 1, m.demiCoup + 4)) jeu.move(deUci(uci));
  return notationPartie(jeu);
}

const LETTRES_FR: Record<string, string> = { K: 'R', Q: 'D', R: 'T', B: 'F', N: 'C' };

export function sanFrancais(fen: string, uci: string): string {
  return new Chess(fen).move(deUci(uci)).san.replace(/[KQRBN]/g, (l) => LETTRES_FR[l]);
}

/** Thèmes reconnus avec certitude dans les bons coups manqués : ils mènent à des exercices du même genre. */
export function themesSurs(moments: Moment[]): Theme[] {
  const vus = moments.flatMap((m): Theme[] => (m.sorte === 'mat-rate' ? ['mat'] : detecterThemes(m.fen, [m.acceptes[0]])));
  return THEMES_SURS.filter((t) => vus.includes(t));
}
