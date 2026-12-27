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

/** Questions des leçons et des Bonus (pas de l'Évaluation) : réussies d'emblée, elles ne reviennent pas. */
function questionsDeLecon(c: Catalogue): Set<string> {
  const blocs = c.niveaux.flatMap((n) => n.modules).flatMap((m) => [...m.etapes.filter((e) => e.id !== 'evaluation').flatMap((e) => e.blocs), ...m.bonus]);
  return new Set(blocs.flatMap((b) => (b.type === 'qcm' ? [b.id] : [])));
}

function faits(c: Catalogue, p: Progression): { blocs: Map<string, BlocExercice>; liste: [string, ResultatExercice][] } {
  const blocs = new Map<string, BlocExercice>([...revisables(c), ...erreursDExamen(c, p), ...exercicesDesErreurs(p)]);
  const legeres = questionsDeLecon(c);
  return { blocs, liste: Object.entries(p.exercices ?? {}).filter(([id, r]) => blocs.has(id) && !(legeres.has(id) && palierDe(r) > 0 && !r.rate)) };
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

/** Exercices différents à revoir par jour : au-delà, c'est en plus. */
export const DOSE_DU_JOUR = 20;

/** Exercices différents déjà revus aujourd'hui dans la Révision. */
export function revusAujourdhui(p: Progression, maintenant: Date): number {
  const jour = maintenant.toDateString();
  return Object.values(p.exercices ?? {}).filter((r) => r.revu && new Date(r.derniere).toDateString() === jour).length;
}

const exercices = (n: number) => `${n} exercice${n > 1 ? 's' : ''}`;

/** Ce qu'il reste à faire aujourd'hui, et le retard sans le cacher. `faite` : la dose du jour est atteinte. */
export function annonceRevision(total: number, revus: number): { accueil: string; page: string; faite: boolean } {
  const reste = DOSE_DU_JOUR - revus;
  if (reste <= 0) return { accueil: `C’est fait pour aujourd’hui (${total} en attente)`, page: 'Ta dose du jour est faite : cette série est en plus', faite: true };
  if (total > reste) return { accueil: `${exercices(reste)} aujourd’hui, sur ${total}`, page: `Encore ${exercices(reste)} aujourd’hui, sur ${total} en attente`, faite: false };
  const aReprendre = `${exercices(total)} à reprendre`;
  return { accueil: aReprendre, page: total > SERIE ? `${SERIE} exercices sur ${total} à reprendre` : aReprendre, faite: false };
}

/** Le mot de la fin d'une série. `suite` : encore dans la dose du jour, en plus, ou rien à reprendre. */
export function finDeRevision(total: number, revus: number): { texte: string; suite: 'aujourdhui' | 'en-plus' | null } {
  if (!total) return { texte: 'Plus rien à reprendre pour l’instant.', suite: null };
  const reste = DOSE_DU_JOUR - revus;
  if (reste > 0) return { texte: `Encore ${exercices(Math.min(total, reste))} aujourd’hui.`, suite: 'aujourdhui' };
  return { texte: `C’est fait pour aujourd’hui. ${exercices(total)} ${total > 1 ? 'attendent' : 'attend'} encore : rien ne presse.`, suite: 'en-plus' };
}

export function exercicesARevoir(c: Catalogue, p: Progression, maintenant: Date, n = SERIE): BlocExercice[] {
  const reste = DOSE_DU_JOUR - revusAujourdhui(p, maintenant);
  return candidats(c, p, maintenant).slice(0, reste > 0 ? Math.min(n, reste) : n);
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
