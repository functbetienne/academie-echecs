/**
 * Règles de vérification du contenu par le moteur (spec §8 bis). Fonctions pures.
 */
import type { Eval } from '../../src/contenu/types';

/** Score UCI, du point de vue du camp au trait. mat > 0 : le camp au trait mate ; < 0 : il est maté. */
export type Score = { cp: number } | { mat: number };
/** Une ligne d'analyse : coup UCI et score (MultiPV trié du meilleur au moins bon). */
export interface Ligne {
  coup: string;
  score: Score;
}

export const ECART_MAX_ATTENDU = 30;
export const ECART_ALTERNATIVE = 150;
export const TOLERANCE_MAT = 2;

const estMat = (s: Score): s is { mat: number } => 'mat' in s;

export function enCentipions(s: Score): number {
  if (estMat(s)) return Math.sign(s.mat) * (100000 - 100 * Math.abs(s.mat));
  return s.cp;
}

export function pointDeVueBlancs(s: Score, trait: 'w' | 'b'): Score {
  if (trait === 'w') return s;
  return estMat(s) ? { mat: -s.mat } : { cp: -s.cp };
}

const pions = (cp: number) => (cp / 100).toFixed(2).replace('.', ',');

function decrire(s: Score): string {
  if (estMat(s)) return s.mat > 0 ? `mat en ${s.mat}` : `maté en ${-s.mat}`;
  return `${s.cp >= 0 ? '+' : ''}${pions(s.cp)}`;
}

export function verifierCoupsAttendus(meilleures: Ligne[], attendus: Map<string, Score>): string[] {
  const problemes: string[] = [];
  const premier = meilleures[0];
  const meilleur = enCentipions(premier.score);
  const matDisponible = estMat(premier.score) && premier.score.mat > 0;

  for (const [coup, score] of attendus) {
    if (matDisponible) {
      const n = (premier.score as { mat: number }).mat;
      if (!estMat(score) || score.mat <= 0 || score.mat > n + TOLERANCE_MAT)
        problemes.push(
          `Le coup attendu ${coup} (${decrire(score)}) ne mate pas assez vite : ${premier.coup} donne ${decrire(premier.score)}.`,
        );
    } else if (meilleur - enCentipions(score) > ECART_MAX_ATTENDU) {
      problemes.push(
        `Le coup attendu ${coup} perd ${pions(meilleur - enCentipions(score))} pion par rapport au meilleur coup ${premier.coup} (${decrire(score)} contre ${decrire(premier.score)}).`,
      );
    }
  }

  // Mat le plus rapide parmi les coups attendus (Infinity s'il n'y en a pas).
  const matAttenduLePlusRapide = Math.min(
    ...[...attendus.values()].map((s) => (estMat(s) && s.mat > 0 ? s.mat : Infinity)),
  );
  for (const l of meilleures) {
    if (attendus.has(l.coup)) continue;
    const aussiBon = matDisponible
      ? estMat(l.score) && l.score.mat > 0 && l.score.mat <= matAttenduLePlusRapide
      : meilleur - enCentipions(l.score) < ECART_ALTERNATIVE;
    if (aussiBon)
      problemes.push(
        `Le coup ${l.coup} est presque aussi bon (${decrire(l.score)}) mais n'est pas accepté : ajoute-le aux solutions ou change la position.`,
      );
  }
  return problemes;
}

/** En ouverture, un coup est sain s'il ne perd pas plus de 0,60 pion ; d'autres bons coups peuvent exister. */
export const ECART_OUVERTURE = 60;

export function verifierCoupsOuverture(meilleures: Ligne[], attendus: Map<string, Score>): string[] {
  const premier = meilleures[0];
  const meilleur = enCentipions(premier.score);
  const problemes: string[] = [];
  for (const [coup, score] of attendus)
    if (meilleur - enCentipions(score) > ECART_OUVERTURE)
      problemes.push(
        `Le coup d'ouverture ${coup} perd ${pions(meilleur - enCentipions(score))} pion par rapport au meilleur coup ${premier.coup} (${decrire(score)} contre ${decrire(premier.score)}).`,
      );
  return problemes;
}

const FOURCHETTES: Record<Exclude<Eval, '#'>, (cp: number) => boolean> = {
  '=': (cp) => cp >= -50 && cp <= 50,
  '+=': (cp) => cp > 50 && cp <= 200,
  '=+': (cp) => cp >= -200 && cp < -50,
  '+-': (cp) => cp > 200,
  '-+': (cp) => cp < -200,
};

export function verifierEval(
  annoncee: Eval,
  s: Score | null,
  trait: 'w' | 'b',
  etat: 'mat' | 'pat' | 'normal',
): string | null {
  if (etat === 'mat') return annoncee === '#' ? null : `Position déjà matée : l'évaluation doit être « # », pas « ${annoncee} ».`;
  if (etat === 'pat') return annoncee === '=' ? null : `Position de pat : l'évaluation doit être « = », pas « ${annoncee} ».`;
  if (!s) return `Pas d'analyse disponible pour vérifier « ${annoncee} ».`;
  const blancs = pointDeVueBlancs(s, trait);
  const ok = annoncee === '#' ? estMat(blancs) : FOURCHETTES[annoncee](enCentipions(blancs));
  return ok ? null : `Évaluation annoncée « ${annoncee} », mais Stockfish donne ${decrire(blancs)} (point de vue des Blancs).`;
}
