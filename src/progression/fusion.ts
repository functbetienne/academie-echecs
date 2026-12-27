import { fusionnerErreurs, fusionnerParties } from './parties';
import { fusionnerVraies, sansRetirees } from './vraies-parties';
import type { Progression, Resultat, ResultatExercice } from './types';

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
 * le reste, meilleurs scores et tentatives au maximum, temps d'étude maximal par jour,
 * union des rappels vus, résultat d'exercice le plus récent, répertoire de la copie qui l'a modifié en dernier.
 */
export function fusionner(a: Progression, b: Progression): Progression {
  const temps: Record<string, number> = { ...a.tempsParJour };
  for (const [j, s] of Object.entries(b.tempsParJour)) temps[j] = Math.max(temps[j] ?? 0, s);
  const r: Progression = {
    version: 1,
    majLe: a.majLe > b.majLe ? a.majLe : b.majLe,
    etapes: fusionnerTable(a.etapes, b.etapes),
    examens: fusionnerTable(a.examens, b.examens),
    tempsParJour: temps,
  };
  if (a.rappelsVus || b.rappelsVus) r.rappelsVus = [...new Set([...(a.rappelsVus ?? []), ...(b.rappelsVus ?? [])])].sort();
  if (a.exercices || b.exercices) {
    const ex: Record<string, ResultatExercice> = { ...(a.exercices ?? {}) };
    for (const [k, v] of Object.entries(b.exercices ?? {})) if (!ex[k] || v.derniere > ex[k].derniere) ex[k] = v;
    r.exercices = ex;
  }
  // Le répertoire se modifie dans les deux sens (ajout, retrait) : la copie qui l'a modifié en dernier fait foi
  // (sa propre date, pas majLe, qui change à chaque exercice). Même date : union. Même règle que serveur.py.
  const da = a.repertoireMajLe ?? '';
  const db = b.repertoireMajLe ?? '';
  const [recente, autre] = da > db ? [a, b] : [b, a];
  const repertoire =
    da === db
      ? a.repertoire || b.repertoire
        ? [...new Set([...(a.repertoire ?? []), ...(b.repertoire ?? [])])].sort()
        : undefined
      : (recente.repertoire ?? autre.repertoire);
  if (repertoire) r.repertoire = repertoire;
  if (da || db) r.repertoireMajLe = da > db ? da : db;
  const pa = a.positionnement;
  const pb = b.positionnement;
  if (pa || pb) r.positionnement = !pb || (pa && pa.date > pb.date) ? pa : pb;
  // Départ : la copie la plus récente fait foi, test en cours compris. Même règle que serveur.py.
  const [xa, xb] = [a.depart, b.depart];
  if (xa || xb) r.depart = !xb || (xa && xa.date > xb.date) ? xa : xb;
  // Présentation d'accueil : vue dès qu'une copie l'a vue (on garde la première date). Même règle que serveur.py.
  const vues = [a.presentationVue, b.presentationVue].filter((d): d is string => !!d).sort();
  if (vues.length) r.presentationVue = vues[0];
  if (a.parties || b.parties) r.parties = fusionnerParties(a.parties, b.parties);
  if (a.vraiesParties || b.vraiesParties) r.vraiesParties = fusionnerVraies(a.vraiesParties, b.vraiesParties);
  // Après les exercices : la limite dépend de ce qui est acquis dans les résultats réunis.
  if (a.erreurs || b.erreurs) r.erreurs = fusionnerErreurs(sansRetirees(a.erreurs, r), sansRetirees(b.erreurs, r), r.exercices ?? {});
  return r;
}
