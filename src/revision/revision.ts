/*
 * Révision par répétition espacée : les exercices déjà faits arrivés à échéance, tous modules confondus,
 * les erreurs d'examen et celles des parties jouées.
 * D'abord les ratés (le plus ancien d'abord), puis les réussis, les plus en retard d'abord ;
 * dans chaque groupe, les positions passent avant les questions.
 */
import { estExercice, type BlocExercice, type Catalogue, type Module } from '../contenu/types';
import { echeance, palierDe } from '../progression/paliers';
import type { Progression, ResultatExercice } from '../progression/types';
import { exercicesDesErreurs } from './erreurs';

/** Exercices révisables : ceux des étapes (sauf l'Histoire, simple question de lecture), des Bonus, et les plans. */
export function revisables(c: Catalogue): Map<string, BlocExercice> {
  const r = new Map<string, BlocExercice>();
  for (const m of c.niveaux.flatMap((n) => n.modules)) {
    for (const e of m.etapes) if (e.id !== 'histoire') for (const b of e.blocs.filter(estExercice)) r.set(b.id, b);
    for (const b of m.bonus) r.set(b.id, b);
  }
  for (const n of c.niveaux) for (const b of n.plans ?? []) r.set(b.id, b);
  return r;
}

/** Exercices d'examen encore ratés : ils reviennent jusqu'à la première réussite. Les réussis n'allongent pas la Révision. */
function erreursDExamen(c: Catalogue, p: Progression): [string, BlocExercice][] {
  return c.niveaux
    .flatMap((n) => n.examen?.blocs ?? [])
    .filter(estExercice)
    .filter((b) => p.exercices?.[b.id] && palierDe(p.exercices[b.id]) === 0)
    .map((b) => [b.id, b]);
}

function faits(c: Catalogue, p: Progression): { blocs: Map<string, BlocExercice>; liste: [string, ResultatExercice][] } {
  const blocs = new Map<string, BlocExercice>([...revisables(c), ...erreursDExamen(c, p), ...exercicesDesErreurs(p)]);
  return { blocs, liste: Object.entries(p.exercices ?? {}).filter(([id]) => blocs.has(id)) };
}

function candidats(c: Catalogue, p: Progression, maintenant: Date): BlocExercice[] {
  const { blocs, liste } = faits(c, p);
  const dus = liste.filter(([, r]) => echeance(r).getTime() <= maintenant.getTime());
  const rates = dus.filter(([, r]) => palierDe(r) === 0).sort((a, b) => a[1].derniere.localeCompare(b[1].derniere));
  const autres = dus.filter(([, r]) => palierDe(r) > 0).sort((a, b) => echeance(a[1]).getTime() - echeance(b[1]).getTime());
  const positionsDAbord = (l: BlocExercice[]) => [...l.filter((b) => b.type !== 'qcm'), ...l.filter((b) => b.type === 'qcm')];
  return [rates, autres].flatMap((l) => positionsDAbord(l.map(([id]) => blocs.get(id)!)));
}

/** Longueur d'une série de révision. */
const SERIE = 10;

/** À l'accueil, une tâche qu'on peut finir ; dans la Révision, le total sans rien cacher. */
export function annonceRevision(total: number): { accueil: string; page: string } {
  const aReprendre = `${total} exercice${total > 1 ? 's' : ''} à reprendre`;
  if (total <= SERIE) return { accueil: aReprendre, page: aReprendre };
  return { accueil: `Une série de ${SERIE} exercices`, page: `${SERIE} exercices sur ${total} à reprendre` };
}

export function exercicesARevoir(c: Catalogue, p: Progression, maintenant: Date, n = SERIE): BlocExercice[] {
  return candidats(c, p, maintenant).slice(0, n);
}

/** Nombre d'exercices en attente de révision. */
export function aReviser(c: Catalogue, p: Progression, maintenant: Date): number {
  return candidats(c, p, maintenant).length;
}

/** Date de la prochaine révision à venir, ou null s'il n'y a aucun exercice fait. */
export function prochaineRevision(c: Catalogue, p: Progression, maintenant: Date): Date | null {
  const a = faits(c, p)
    .liste.map(([, r]) => echeance(r).getTime())
    .filter((t) => t > maintenant.getTime());
  return a.length ? new Date(Math.min(...a)) : null;
}

/**
 * « + d'exercices » d'un module : d'abord ses exercices à retravailler (ratés, hors Histoire), le plus ancien
 * d'abord, puis les Bonus restants dans l'ordre donné par `melanger`.
 */
export function exercicesSupplementaires(m: Module, p: Progression, melanger: <T>(t: T[]) => T[]): BlocExercice[] {
  const exercices = [...m.etapes.filter((e) => e.id !== 'histoire').flatMap((e) => e.blocs.filter(estExercice)), ...m.bonus.filter(estExercice)];
  const rates = exercices
    .map((b) => [b, p.exercices?.[b.id]] as const)
    .filter((x): x is readonly [BlocExercice, ResultatExercice] => !!x[1] && palierDe(x[1]) === 0)
    .sort((a, b) => a[1].derniere.localeCompare(b[1].derniere))
    .map(([b]) => b);
  const dejaLa = new Set(rates.map((b) => b.id));
  return [...rates, ...melanger(m.bonus.filter(estExercice).filter((b) => !dejaLa.has(b.id)))];
}
