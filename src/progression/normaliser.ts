/*
 * La forme d'une progression, avant toute fusion : un champ abîmé est réparé ou écarté, le reste est gardé.
 * Sans règle du jeu d'échecs (voir assainir.ts) : ce fichier sert aussi au serveur en ligne. Mêmes règles que serveur.py.
 */
import { objet } from './parties';
import type { Progression, Resultat, ResultatExercice } from './types';

const texte = (x: unknown): x is string => typeof x === 'string';
const nombre = (x: unknown): number => (typeof x === 'number' ? x : 0);

/** Les entrées lisibles d'une table ; `lire` rend undefined pour écarter. */
function table<T>(x: unknown, lire: (v: unknown) => T | undefined): Record<string, T> {
  if (!objet(x) || Array.isArray(x)) return {};
  return Object.fromEntries(Object.entries(x).flatMap(([k, v]): [string, T][] => {
    const r = lire(v);
    return r === undefined ? [] : [[k, r]];
  }));
}

const resultat = (v: unknown): Resultat | undefined =>
  objet(v)
    ? { ...v, validee: v.validee === true, meilleurScore: nombre(v.meilleurScore), tentatives: nombre(v.tentatives), derniere: texte(v.derniere) ? v.derniere : '' }
    : undefined;

const exercice = (v: unknown): ResultatExercice | undefined => {
  if (!objet(v) || typeof v.reussi !== 'boolean' || !texte(v.derniere)) return undefined;
  const { palier, ...r } = v;
  return { ...r, ...(typeof palier === 'number' && { palier }) } as ResultatExercice;
};

/** La progression remise en forme ; null si ce n'en est pas une. */
export function normaliser(x: unknown): Progression | null {
  if (!objet(x) || x.version !== 1) return null;
  const r: Record<string, unknown> = {
    ...x,
    majLe: texte(x.majLe) ? x.majLe : new Date(0).toISOString(),
    etapes: table(x.etapes, resultat),
    examens: table(x.examens, resultat),
    tempsParJour: table(x.tempsParJour, (v) => (typeof v === 'number' ? v : undefined)),
  };
  if ('exercices' in x) r.exercices = table(x.exercices, exercice);
  for (const cle of ['rappelsVus', 'repertoire']) {
    const l = x[cle];
    if (Array.isArray(l)) r[cle] = l.filter(texte);
    else delete r[cle];
  }
  for (const cle of ['repertoireMajLe', 'presentationVue']) if (!texte(x[cle])) delete r[cle];
  const p = x.positionnement;
  if (!objet(p) || !texte(p.date) || !Array.isArray(p.niveauxValides) || !p.niveauxValides.every((n) => typeof n === 'number')) delete r.positionnement;
  if (!objet(x.depart) || !texte(x.depart.date)) delete r.depart;
  return r as unknown as Progression;
}
