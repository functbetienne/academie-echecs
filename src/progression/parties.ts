/*
 * Parties jouées et erreurs à réviser (spec docs/superpowers/specs/2026-12-25-jouer-ses-parties-design.md) :
 * ce qu'on garde, et ce qui entre dans la Révision. Mêmes règles que serveur.py.
 */
import { PALIER_ACQUIS, palierDe } from './paliers';
import type { ErreurPartie, Moment, PartieJouee, Progression, ResultatExercice } from './types';
import { enregistrerExercice } from './verrou';

/** Parties terminées conservées ; s'y ajoute au plus une partie en cours. */
export const PARTIES_MAX = 20;
export const ERREURS_MAX = 60;
export const REPRIS_MAX = 20;

/** Les dernières parties terminées et une seule partie en cours, de la plus récente à la plus ancienne. */
export function rangerParties(parties: PartieJouee[]): PartieJouee[] {
  const parDebut = (a: PartieJouee, b: PartieJouee) => b.debut.localeCompare(a.debut) || b.id.localeCompare(a.id);
  const terminees = parties.filter((p) => p.issue).sort(parDebut).slice(0, PARTIES_MAX);
  const enCours = parties.filter((p) => !p.issue).sort((a, b) => b.maj.localeCompare(a.maj) || b.id.localeCompare(a.id)).slice(0, 1);
  return [...enCours, ...terminees].sort(parDebut);
}

/** Limite le nombre d'erreurs : les acquises les plus anciennes partent d'abord, sinon les plus récentes n'entrent pas. */
export function rangerErreurs(erreurs: ErreurPartie[], exercices: Record<string, ResultatExercice>): ErreurPartie[] {
  const triees = [...erreurs].sort((a, b) => a.cree.localeCompare(b.cree) || a.id.localeCompare(b.id));
  const acquise = (e: ErreurPartie) => !!exercices[e.id] && palierDe(exercices[e.id]) >= PALIER_ACQUIS;
  const enTrop = triees.length - ERREURS_MAX;
  if (enTrop <= 0) return triees;
  const partantes = new Set(triees.filter(acquise).slice(0, enTrop));
  return triees.filter((e) => !partantes.has(e)).slice(0, ERREURS_MAX);
}

// ——— Éléments bien formés d'une liste venue d'une sauvegarde. Mêmes règles que serveur.py. ———
type Brut = Record<string, unknown>;
export const objet = (x: unknown): x is Brut => !!x && typeof x === 'object' && !Array.isArray(x);
export const textes = (x: Brut, ...cles: string[]) => cles.every((c) => typeof x[c] === 'string');
const coupsAcceptesValides = (x: unknown) => Array.isArray(x) && x.length > 0 && x.every((c) => typeof c === 'string');
export const momentValide = (m: unknown) =>
  objet(m) &&
  textes(m, 'fen', 'joue') &&
  coupsAcceptesValides(m.acceptes) &&
  typeof m.demiCoup === 'number' &&
  typeof m.valeur === 'number' &&
  ['mat-permis', 'mat-rate', 'perte'].includes(m.sorte as string);
const repriseValide = (r: unknown) => objet(r) && textes(r, 'fen', 'coup');
const partieValide = (p: unknown): p is Brut =>
  objet(p) &&
  textes(p, 'id', 'debut', 'maj', 'coups') &&
  (p.camp === 'w' || p.camp === 'b') &&
  typeof p.niveau === 'number' &&
  (!('issue' in p) || p.issue === undefined || ['victoire', 'defaite', 'nulle', 'abandon'].includes(p.issue as string));

/** Des moments abîmés sont retirés en bloc : la partie s'analyse alors de nouveau. */
export function partiesBienFormees(l: unknown): PartieJouee[] {
  if (!Array.isArray(l)) return [];
  return l.filter(partieValide).map((p) => {
    const r = { ...p };
    if (!Array.isArray(r.moments) || !r.moments.every(momentValide)) delete r.moments;
    if (!Array.isArray(r.repris)) delete r.repris;
    else r.repris = r.repris.filter(repriseValide);
    return r as unknown as PartieJouee;
  });
}

export function erreursBienFormees(l: unknown): ErreurPartie[] {
  if (!Array.isArray(l)) return [];
  return l.filter((e) => objet(e) && textes(e, 'id', 'fen', 'joue', 'cree') && coupsAcceptesValides(e.acceptes));
}

/** Pour chaque partie, la version modifiée en dernier. À la même date : la terminée, puis la plus avancée. */
export function fusionnerParties(a: PartieJouee[] | undefined, b: PartieJouee[] | undefined): PartieJouee[] {
  const parId = new Map<string, PartieJouee>();
  const cle = (p: PartieJouee) => `${p.maj}|${p.issue ? 1 : 0}|${String(p.coups.length).padStart(6, '0')}`;
  for (const p of [...partiesBienFormees(a), ...partiesBienFormees(b)]) {
    const deja = parId.get(p.id);
    if (!deja || cle(p) > cle(deja)) parId.set(p.id, p);
  }
  return rangerParties([...parId.values()]);
}

export function fusionnerErreurs(
  a: ErreurPartie[] | undefined,
  b: ErreurPartie[] | undefined,
  exercices: Record<string, ResultatExercice>,
): ErreurPartie[] {
  return rangerErreurs([...new Map([...erreursBienFormees(a), ...erreursBienFormees(b)].map((e) => [e.id, e])).values()], exercices);
}

export function partieEnCours(p: Progression): PartieJouee | undefined {
  return p.parties?.find((x) => !x.issue);
}

export function enregistrerPartie(p: Progression, partie: PartieJouee, maintenant: Date): Progression {
  const maj = maintenant.toISOString();
  return { ...p, majLe: maj, parties: rangerParties([...(p.parties ?? []).filter((x) => x.id !== partie.id), { ...partie, maj }]) };
}

/** Une position est la même quels que soient les compteurs de coups. */
export const position = (fen: string) => fen.split(' ').slice(0, 4).join(' ');

/** Cette position est-elle parmi les erreurs à réviser ? */
export function dansLaRevision(p: Progression, fen: string): boolean {
  return !!p.erreurs?.some((e) => position(e.fen) === position(fen));
}

/** Première réponse de l'élève à un moment clé : elle est notée, et l'erreur entre dans la Révision s'il y a de la place. */
export function repondreMoment(p: Progression, partieId: string, indice: number, trouve: boolean, maintenant: Date): Progression {
  const partie = p.parties?.find((x) => x.id === partieId);
  const m = partie?.moments?.[indice];
  if (!partie || !m || m.trouve !== undefined) return p;
  const moments: Moment[] = partie.moments!.map((x, k) => (k === indice ? { ...x, trouve } : x));
  return noterErreur(enregistrerPartie(p, { ...partie, moments }, maintenant), `partie/${partieId}/${indice}`, m, trouve, maintenant);
}

/** L'erreur entre dans la Révision s'il y a de la place ; la même position, déjà connue, reçoit le nouveau résultat. */
export function noterErreur(p: Progression, id: string, m: Moment, trouve: boolean, maintenant: Date): Progression {
  const connue = p.erreurs?.find((e) => position(e.fen) === position(m.fen));
  if (connue) return enregistrerExercice(p, connue.id, trouve, maintenant);
  const nouvelle: ErreurPartie = { id, fen: m.fen, joue: m.joue, acceptes: m.acceptes, cree: maintenant.toISOString() };
  const erreurs = rangerErreurs([...(p.erreurs ?? []), nouvelle], p.exercices ?? {});
  if (!erreurs.includes(nouvelle)) return p;
  return enregistrerExercice({ ...p, erreurs }, id, trouve, maintenant);
}
