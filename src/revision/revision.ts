/*
 * Révision : les exercices déjà faits qui méritent d'être repris, tous modules confondus.
 * D'abord les ratés (le plus ancien d'abord), puis les réussis dont le dernier essai date de plus de 7 jours.
 */
import { estExercice, type BlocExercice, type Catalogue } from '../contenu/types';
import type { Progression } from '../progression/types';

const DELAI_REUSSIS_MS = 7 * 86_400_000;

/** Exercices révisables : ceux des étapes (sauf l'Histoire, simple question de lecture) et des Bonus. */
function revisables(c: Catalogue): Map<string, BlocExercice> {
  const r = new Map<string, BlocExercice>();
  for (const m of c.niveaux.flatMap((n) => n.modules)) {
    for (const e of m.etapes) if (e.id !== 'histoire') for (const b of e.blocs.filter(estExercice)) r.set(b.id, b);
    for (const b of m.bonus) r.set(b.id, b);
  }
  return r;
}

function candidats(c: Catalogue, p: Progression, maintenant: Date): BlocExercice[] {
  const blocs = revisables(c);
  const faits = Object.entries(p.exercices ?? {}).filter(([id]) => blocs.has(id));
  const parDate = (a: [string, { derniere: string }], b: [string, { derniere: string }]) => a[1].derniere.localeCompare(b[1].derniere);
  const rates = faits.filter(([, r]) => !r.reussi).sort(parDate);
  const limite = new Date(maintenant.getTime() - DELAI_REUSSIS_MS).toISOString();
  const anciens = faits.filter(([, r]) => r.reussi && r.derniere < limite).sort(parDate);
  return [...rates, ...anciens].map(([id]) => blocs.get(id)!);
}

export function exercicesARevoir(c: Catalogue, p: Progression, maintenant: Date, n = 10): BlocExercice[] {
  return candidats(c, p, maintenant).slice(0, n);
}

/** Nombre d'exercices en attente de révision (affiché sur le parcours). */
export function aReviser(c: Catalogue, p: Progression, maintenant: Date): number {
  return candidats(c, p, maintenant).length;
}
