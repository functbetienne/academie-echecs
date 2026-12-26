/** Vérification des positions « Que jouerais-tu ? » et coût de chaque coup légal. Fonctions pures. */
import { Chess } from 'chess.js';
import type { BlocPlan, Catalogue } from '../../src/contenu/types';
import { ECART_MAX_ATTENDU, ECART_OUVERTURE, enCentipions, type Ligne } from './regles';

/** Tous les coups légaux, à une profondeur un peu moindre que le reste du contenu : c'est bien plus long. */
export const PROFONDEUR_PLAN = 16;
export const MULTIPV_PLAN = 250;
/** Un mat permis n'a pas de coût en pions : on le plafonne. */
export const COUT_MAX = 9999;

export const clePlan = (fen: string) => `${fen}|p${PROFONDEUR_PLAN}|m${MULTIPV_PLAN}|*`;
const pions = (cp: number) => (cp / 100).toFixed(2).replace('.', ',');

export function coutsDesCoups(lignes: Ligne[]): Record<string, number> {
  const meilleur = Math.max(...lignes.map((l) => enCentipions(l.score)));
  return Object.fromEntries(lignes.map((l) => [l.coup, Math.min(COUT_MAX, meilleur - enCentipions(l.score))]));
}

export function verifierPlans(b: BlocPlan, lignes: Ligne[]): string[] {
  const legaux = new Chess(b.fen).moves().length;
  if (lignes.length !== legaux) return [`Analyse incomplète : ${lignes.length} coup(s) sur ${legaux}.`];
  const couts = coutsDesCoups(lignes);
  const problemes: string[] = [];
  for (const p of b.plans) {
    for (const coup of p.coups) {
      const cher = couts[coup] > ECART_OUVERTURE;
      if (p.valeur !== 'non' && cher) problemes.push(`Le coup ${coup} du plan « ${p.html} » (${p.valeur}) perd ${pions(couts[coup])} pion.`);
      if (p.valeur === 'non' && !cher) problemes.push(`Le coup ${coup} du plan « ${p.html} » (non) est valable : il ne perd que ${pions(couts[coup])} pion.`);
    }
    if (p.valeur === 'bon' && Math.min(...p.coups.map((c) => couts[c])) > ECART_MAX_ATTENDU)
      problemes.push(`Le bon plan « ${p.html} » n'a aucun coup à ${pions(ECART_MAX_ATTENDU)} pion ou moins du meilleur.`);
  }
  return problemes;
}

/** Inscrit les coûts dans les blocs ; renvoie les identifiants des positions sans analyse. */
export function appliquerCouts(c: Catalogue, cache: Record<string, Ligne[]>): string[] {
  const manquants: string[] = [];
  for (const b of c.niveaux.flatMap((n) => n.plans ?? [])) {
    const lignes = cache[clePlan(b.fen)];
    if (lignes?.length) b.couts = coutsDesCoups(lignes);
    else manquants.push(b.id);
  }
  return manquants;
}
