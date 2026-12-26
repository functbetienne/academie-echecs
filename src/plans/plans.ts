/*
 * « Que jouerais-tu ? » : choisir un plan sans indice, puis jouer le coup qui le lance.
 * Verdict et choix de la série ; aucun DOM.
 */
import type { BlocPlan, Catalogue } from '../contenu/types';
import { echeance } from '../progression/paliers';
import type { Progression } from '../progression/types';
import { etatModule } from '../progression/verrou';

/** Au-delà, un coup est une faute (même seuil que les ouvertures et les plans des leçons). */
export const COUT_ADMIS = 60;
export const PLANS_PAR_SERIE = 5;

export type VerdictPlan = { type: 'lance' } | { type: 'autre-idee' } | { type: 'couteux'; cout: number } | { type: 'plan-faible' };

export function juger(b: BlocPlan, planId: string, uci: string): VerdictPlan {
  const plan = b.plans.find((p) => p.id === planId)!;
  if (plan.valeur === 'non') return { type: 'plan-faible' };
  if (plan.coups.includes(uci)) return { type: 'lance' };
  // Coût inconnu (catalogue construit sans moteur) : on n'accuse pas un coup sans preuve.
  const cout = b.couts[uci] ?? 0;
  return cout > COUT_ADMIS ? { type: 'couteux', cout } : { type: 'autre-idee' };
}

export function texteCoutCoup(cout: number): string {
  if (cout >= 1000) return 'Ce coup coûte très cher.';
  const pions = Math.max(1, Math.round(cout / 100));
  return `Ce coup coûte environ ${pions === 1 ? 'un pion' : `${pions} pions`}.`;
}

/** Jamais faites (modules terminés d'abord), puis ratées, puis les plus proches de leur échéance. */
export function serieDePlans(c: Catalogue, p: Progression, maintenant: Date, melanger: <T>(t: T[]) => T[], n = PLANS_PAR_SERIE): BlocPlan[] {
  const attente = (b: BlocPlan) => echeance(p.exercices![b.id]).getTime() - maintenant.getTime();
  const rang = (b: BlocPlan) => {
    const r = p.exercices?.[b.id];
    if (!r) return etatModule(c, p, b.moduleId) === 'valide' ? 0 : 1;
    return r.reussi ? 3 : 2;
  };
  return melanger(c.niveaux.flatMap((x) => x.plans ?? []))
    .map((b) => ({ b, rang: rang(b) }))
    .sort((x, y) => x.rang - y.rang || (x.rang === 3 ? attente(x.b) - attente(y.b) : 0))
    .slice(0, n)
    .map((x) => x.b);
}
