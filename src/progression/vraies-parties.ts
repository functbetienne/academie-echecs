/*
 * Parties jouées ailleurs et rapportées (spec docs/superpowers/specs/2026-12-26-vraies-parties-design.md) :
 * ce qu'on garde, ce qui part. Mêmes règles que serveur.py.
 */
import { erreursBienFormees, momentValide, noterErreur, objet, position, rangerErreurs, textes } from './parties';
import type { ErreurPartie, Progression, VraiePartie } from './types';

export const VRAIES_MAX = 50;
/** Marques de retrait conservées : bien plus que ce qu'une autre copie peut ramener. */
const RETIREES_MAX = 100;

/** Empreinte de 53 bits (cyrb53) : la même partie, rapportée deux fois ou sur deux ordinateurs, a le même identifiant. */
export function idVraie(coups: string, camp: 'w' | 'b'): string {
  let a = 0xdeadbeef;
  let b = 0x41c6ce57;
  for (const c of `${camp} ${coups}`) {
    a = Math.imul(a ^ c.charCodeAt(0), 2654435761);
    b = Math.imul(b ^ c.charCodeAt(0), 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36).padStart(11, '0');
}

/** Les 50 dernières rapportées, montrées par date de partie, puis les marques de retrait. */
export function rangerVraies(l: VraiePartie[]): VraiePartie[] {
  const par = (...cles: ('cree' | 'maj' | 'date' | 'id')[]) => (a: VraiePartie, b: VraiePartie) => {
    const c = cles.find((k) => a[k] !== b[k]);
    return !c ? 0 : a[c] < b[c] ? 1 : -1;
  };
  const gardees = l.filter((p) => !p.retiree).sort(par('cree', 'id')).slice(0, VRAIES_MAX);
  const retirees = l.filter((p) => p.retiree).sort(par('maj', 'id')).slice(0, RETIREES_MAX);
  return [...gardees.sort(par('date', 'cree', 'id')), ...retirees];
}

const glissadeValide = (g: unknown): boolean =>
  objet(g) && [g.de, g.a, g.avant, g.apres].every((x) => typeof x === 'number') && (g.pire === undefined || momentValide(g.pire));

/** Mesures de l'analyse et de la pendule : une valeur par coup au plus. */
const MESURES_MAX = 1200;
const CONTROLE_MAX = 20;
const mesuresValides = (l: unknown): boolean => Array.isArray(l) && l.length <= MESURES_MAX && l.every((x) => typeof x === 'number');

export function vraiesBienFormees(l: unknown): VraiePartie[] {
  if (!Array.isArray(l)) return [];
  return l
    .filter(
      (p) =>
        objet(p) &&
        textes(p, 'id', 'date', 'cree', 'maj', 'coups') &&
        (p.camp === 'w' || p.camp === 'b') &&
        ['victoire', 'defaite', 'nulle'].includes(p.issue as string),
    )
    .map((p) => {
      const r = { ...p };
      if (!Array.isArray(r.moments) || !r.moments.every(momentValide)) delete r.moments;
      if (!glissadeValide(r.glissade)) delete r.glissade;
      if (typeof r.bascule !== 'number') delete r.bascule;
      if (!mesuresValides(r.evaluations)) delete r.evaluations;
      if (!mesuresValides(r.pendules)) delete r.pendules;
      if (typeof r.controle !== 'string' || r.controle.length > CONTROLE_MAX) delete r.controle;
      if (r.retiree !== true) delete r.retiree;
      return r as VraiePartie;
    });
}

export const visibles = (p: Progression): VraiePartie[] => (p.vraiesParties ?? []).filter((x) => !x.retiree);

/** Celles qui sortiront du carnet si l'on en ajoute `n` nouvelles. */
export const partiront = (p: Progression, n: number): VraiePartie[] =>
  visibles({ ...p, vraiesParties: rangerVraies(p.vraiesParties ?? []) })
    .sort((a, b) => (a.cree !== b.cree ? (a.cree < b.cree ? 1 : -1) : a.id < b.id ? 1 : -1))
    .slice(n > 0 ? VRAIES_MAX - n : VRAIES_MAX);

export function enregistrerVraie(p: Progression, partie: VraiePartie, maintenant: Date): Progression {
  const maj = maintenant.toISOString();
  return { ...p, majLe: maj, vraiesParties: rangerVraies([...(p.vraiesParties ?? []).filter((x) => x.id !== partie.id), { ...partie, maj }]) };
}

/** Première réponse à un moment clé : notée, et l'erreur entre dans la Révision. */
export function repondreVraie(p: Progression, id: string, indice: number, trouve: boolean, maintenant: Date): Progression {
  const partie = visibles(p).find((x) => x.id === id);
  const m = partie?.moments?.[indice];
  if (!partie || !m || m.trouve !== undefined) return p;
  const moments = partie.moments!.map((x, k) => (k === indice ? { ...x, trouve } : x));
  return noterErreur(enregistrerVraie(p, { ...partie, moments }, maintenant), `vraie/${id}/${indice}`, m, trouve, maintenant);
}

/** Les erreurs, sans celles des parties retirées, sauf si la même position vient d'une autre partie. */
export function sansRetirees(erreurs: ErreurPartie[] | undefined, p: Pick<Progression, 'parties' | 'vraiesParties'>): ErreurPartie[] {
  const retirees = new Set((p.vraiesParties ?? []).filter((x) => x.retiree).map((x) => x.id));
  const ailleurs = new Set([...(p.vraiesParties ?? []), ...(p.parties ?? [])].flatMap((x) => (x.moments ?? []).map((m) => position(m.fen))));
  return erreursBienFormees(erreurs).filter((e) => {
    const [sorte, id] = e.id.split('/');
    return !(sorte === 'vraie' && retirees.has(id)) || ailleurs.has(position(e.fen));
  });
}

export function retirerVraie(p: Progression, id: string, maintenant: Date): Progression {
  const x = visibles(p).find((y) => y.id === id);
  if (!x) return p;
  const { date, cree, camp, issue } = x;
  const r = enregistrerVraie(p, { id, date, cree, maj: '', camp, issue, coups: '', retiree: true }, maintenant);
  return r.erreurs ? { ...r, erreurs: rangerErreurs(sansRetirees(r.erreurs, r), r.exercices ?? {}) } : r;
}

export function fusionnerVraies(a: VraiePartie[] | undefined, b: VraiePartie[] | undefined): VraiePartie[] {
  const parId = new Map<string, VraiePartie>();
  const cle = (p: VraiePartie) => `${p.maj}|${p.retiree ? 1 : 0}|${p.moments?.length ?? 0}`;
  for (const p of [...vraiesBienFormees(a), ...vraiesBienFormees(b)]) {
    const deja = parId.get(p.id);
    if (!deja || cle(p) > cle(deja)) parId.set(p.id, p);
  }
  return rangerVraies([...parId.values()]);
}
