/*
 * La précision de l'élève sur une partie, de 0 à 100 : la formule publiée par Lichess, appliquée aux évaluations
 * gardées avec la partie. Chess.com a la sienne : les deux chiffres ne se comparent pas.
 */
import type { VraiePartie } from '../progression/types';

type Lue = Pick<VraiePartie, 'camp' | 'evaluations'>;

/** L'avantage des Blancs avant le premier coup, en centipions. */
const DEPART = 15;
const PLAFOND = 1000;
const borner = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
/** Chances de gain, sur 100 : perdre un pion coûte cher à égalité, presque rien dans une position écrasante. */
const chances = (v: number) => 100 / (1 + Math.exp(-0.00368208 * borner(v, -PLAFOND, PLAFOND)));
/** Précision d'un seul coup, d'après les chances qu'il a coûtées. */
const duCoup = (perdu: number) => (perdu <= 0 ? 100 : borner(103.1668 * Math.exp(-0.04354 * perdu) - 3.1669 + 1, 0, 100));
const moyenne = (l: number[]) => l.reduce((s, x) => s + x, 0) / l.length;
const ecartType = (l: number[]) => Math.sqrt(moyenne(l.map((x) => (x - moyenne(l)) ** 2)));

/** `null` si la partie n'a pas d'évaluations : elle a été analysée avant qu'on les garde. */
export function precision({ camp, evaluations }: Lue): number | null {
  if (!evaluations?.length) return null;
  const c = [camp === 'w' ? DEPART : -DEPART, ...evaluations].map(chances);
  // Les coups joués quand la partie est agitée pèsent plus lourd.
  const largeur = Math.min(borner(Math.floor(evaluations.length / 10), 2, 8), c.length);
  const coups: { note: number; poids: number }[] = [];
  for (let k = camp === 'w' ? 0 : 1; k < evaluations.length; k += 2) {
    const debut = Math.max(0, k + 2 - largeur);
    coups.push({ note: duCoup(c[k] - c[k + 1]), poids: borner(ecartType(c.slice(debut, debut + largeur)), 0.5, 12) });
  }
  if (!coups.length) return null;
  const ponderee = coups.reduce((s, x) => s + x.note * x.poids, 0) / coups.reduce((s, x) => s + x.poids, 0);
  const harmonique = coups.length / coups.reduce((s, x) => s + 1 / Math.max(1, x.note), 0);
  return Math.round((ponderee + harmonique) / 2);
}

/** « 72 % », ou rien. */
export const textePrecision = (p: Lue): string => {
  const n = precision(p);
  return n === null ? '' : `${n}\u00a0%`;
};
