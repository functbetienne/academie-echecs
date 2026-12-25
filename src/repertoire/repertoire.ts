/*
 * Entraînement au répertoire : réciter la ligne de référence d'une ouverture contre l'application,
 * ou la jouer jusqu'à ce que l'adversaire en sorte (« Surprise ! »).
 */
import type { Catalogue, Module } from '../contenu/types';
import { echeance } from '../progression/paliers';
import type { Progression } from '../progression/types';
import { etatModule } from '../progression/verrou';

/** Perte au-delà de laquelle un écart à la ligne est jugé faible (centipions). */
export const PERTE_JOUABLE = 60;
/** En dessous de cette perte, aucun coup n'est signalé comme « le moment délicat ». */
const PERTE_NOTABLE = 50;

export const idRepertoire = (moduleId: string) => `repertoire/${moduleId}`;

export interface Ligne {
  fen: string;
  camp: 'w' | 'b';
  orientation: 'white' | 'black';
  coups: string[];
}

/** Nombre de coups que l'élève joue dans la ligne (les demi-coups de son camp). */
export function coupsDeLEleve(l: Ligne): number {
  const premier = l.fen.split(' ')[1] === l.camp ? 0 : 1;
  return Math.max(0, Math.ceil((l.coups.length - premier) / 2));
}

/** « 1 coup à jouer », « 4 coups à jouer ». */
export const coupsAJouer = (n: number) => `${n} coup${n > 1 ? 's' : ''} à jouer`;

/** La ligne de référence d'un module d'ouverture (sa première ligne commentée). */
export function ligneDe(m: Module): Ligne | null {
  for (const e of m.etapes)
    for (const b of e.blocs)
      if (b.type === 'ligne' && b.coups.length >= 2)
        return { fen: b.fen, camp: b.orientation === 'white' ? 'w' : 'b', orientation: b.orientation, coups: b.coups.map((c) => c.uci) };
  return null;
}

export interface Proposee {
  module: Module;
  marquee: boolean;
  /** Jamais récitée, ou arrivée à échéance. */
  due: boolean;
}

/**
 * Ouvertures de répertoire déjà ouvertes : les ★ d'abord ; puis les jamais récitées,
 * les dues (la plus ancienne échéance d'abord), et les autres (la plus proche échéance d'abord).
 */
export function ouverturesProposees(c: Catalogue, p: Progression, maintenant: Date): Proposee[] {
  const marques = new Set(p.repertoire ?? []);
  const cle = (m: Module) => {
    const r = p.exercices?.[idRepertoire(m.id)];
    return r ? echeance(r).getTime() : -Infinity;
  };
  return c.niveaux
    .flatMap((n) => n.modules)
    .filter((m) => m.repertoire && ligneDe(m) && etatModule(c, p, m.id) !== 'verrouille')
    .map((module) => ({ module, marquee: marques.has(module.id), due: cle(module) <= maintenant.getTime() }))
    .sort((a, b) => Number(b.marquee) - Number(a.marquee) || cle(a.module) - cle(b.module));
}

/**
 * Combien annoncer « à revoir » sur l'accueil : avec un répertoire ★, ses ouvertures dues ; sinon,
 * celles déjà récitées et dues. Une ouverture jamais apprise n'est pas à revoir.
 */
export function ouverturesARevoir(c: Catalogue, p: Progression, maintenant: Date): number {
  const proposees = ouverturesProposees(c, p, maintenant);
  const avecRepertoire = proposees.some((x) => x.marquee);
  return proposees.filter((x) => x.due && (avecRepertoire ? x.marquee : !!p.exercices?.[idRepertoire(x.module.id)])).length;
}

/** Écart à la ligne : `ligne` et `eleve` sont les évaluations après chacun des deux coups, du point de vue de l'élève. */
export function jugerEcart(ligne: number, eleve: number): 'jouable' | 'faible' {
  return ligne - eleve <= PERTE_JOUABLE ? 'jouable' : 'faible';
}

/** Verdict de sortie d'ouverture, d'après l'évaluation finale (point de vue de l'élève, centipions). */
export function verdict(cp: number): string {
  if (cp > 150) return 'Tu sors de l’ouverture avec un net avantage.';
  if (cp > 50) return 'Tu sors de l’ouverture avec un léger avantage.';
  if (cp >= -50) return 'Tu sors de l’ouverture avec une position équilibrée.';
  if (cp >= -150) return 'Tu sors de l’ouverture un peu moins bien.';
  return 'Tu sors de l’ouverture en difficulté.';
}

/**
 * Demi-coup (indice dans la ligne) où l'adversaire quittera la ligne : un de ses coups,
 * jamais son premier, et avant la fin de la ligne.
 */
export function pointDeSortie(longueur: number, camp: 'w' | 'b', hasard: () => number = Math.random): number {
  const premier = camp === 'w' ? 1 : 0;
  const possibles: number[] = [];
  for (let k = premier + 2; k < longueur; k += 2) possibles.push(k);
  if (!possibles.length) return Math.min(premier, longueur - 1);
  return possibles[Math.min(possibles.length - 1, Math.floor(hasard() * possibles.length))];
}

/** Le coup de l'élève qui a le plus fait baisser l'évaluation, s'il a coûté au moins un demi-pion. */
export function pireCoup(coups: { san: string; avant: number; apres: number }[]): { san: string; perte: number } | null {
  let pire: { san: string; perte: number } | null = null;
  for (const c of coups) {
    const perte = c.avant - c.apres;
    if (perte >= PERTE_NOTABLE && (!pire || perte > pire.perte)) pire = { san: c.san, perte };
  }
  return pire;
}
