import type { Progression, Resultat } from './types';

function fusionnerResultat(a: Resultat | undefined, b: Resultat | undefined): Resultat {
  if (!a) return b!;
  if (!b) return a;
  return {
    validee: a.validee || b.validee,
    meilleurScore: Math.max(a.meilleurScore, b.meilleurScore),
    tentatives: Math.max(a.tentatives, b.tentatives),
    derniere: a.derniere > b.derniere ? a.derniere : b.derniere,
  };
}

function fusionnerTable(a: Record<string, Resultat>, b: Record<string, Resultat>): Record<string, Resultat> {
  const r: Record<string, Resultat> = {};
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) r[k] = fusionnerResultat(a[k], b[k]);
  return r;
}

/**
 * Réunit deux progressions sans rien perdre (même règle que serveur.py) : une étape validée
 * le reste, meilleurs scores et tentatives au maximum, temps d'étude maximal par jour.
 */
export function fusionner(a: Progression, b: Progression): Progression {
  const temps: Record<string, number> = { ...a.tempsParJour };
  for (const [j, s] of Object.entries(b.tempsParJour)) temps[j] = Math.max(temps[j] ?? 0, s);
  return {
    version: 1,
    majLe: a.majLe > b.majLe ? a.majLe : b.majLe,
    etapes: fusionnerTable(a.etapes, b.etapes),
    examens: fusionnerTable(a.examens, b.examens),
    tempsParJour: temps,
  };
}
