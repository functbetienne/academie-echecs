/*
 * Répétitions : état d'une série de récitations enchaînées (file d'attente, reprises,
 * enchaînement sans faute, bilan). Logique pure, sans DOM.
 */

export type Serie = 'toutes' | 'etoiles' | 'une';

/** « Une seule » s'arrête après ce nombre de récitations sans faute d'affilée. */
export const SANS_FAUTE_REQUIS = 3;

export interface EtatSerie {
  serie: Serie;
  /** Ids des modules restant à réciter ; la tête est la suivante. */
  file: string[];
  /** Nombre d'ouvertures distinctes dans la série. */
  total: number;
  /** Récitations faites, par id. */
  passages: Record<string, number>;
  /** Ids réussis sans faute dès leur premier passage. */
  reussiesDuPremierCoup: string[];
  /** « Une seule » : série en cours de récitations sans faute. */
  enchaines: number;
}

/** Prépare une série ; `null` si elle serait vide (ex. « Mes ★ » sans ouverture marquée). */
export function demarrerSerie(
  serie: Serie,
  proposees: { id: string; marquee: boolean }[],
  choisie: string,
): EtatSerie | null {
  const ids =
    serie === 'une'
      ? proposees.filter((p) => p.id === choisie).map((p) => p.id)
      : proposees.filter((p) => serie === 'toutes' || p.marquee).map((p) => p.id);
  if (ids.length === 0) return null;
  return { serie, file: ids, total: ids.length, passages: {}, reussiesDuPremierCoup: [], enchaines: 0 };
}

/** Id de la prochaine ligne à réciter, ou `null` si la série est terminée. */
export const prochaine = (e: EtatSerie): string | null => e.file[0] ?? null;

/**
 * Enregistre une récitation et rend le nouvel état. `compteEspacement` est vrai pour le
 * tout premier passage de l'ouverture dans la série (le seul à nourrir la répétition espacée).
 */
export function enregistrerPassage(
  e: EtatSerie,
  id: string,
  reussi: boolean,
): { etat: EtatSerie; compteEspacement: boolean } {
  const avant = e.passages[id] ?? 0;
  const etat: EtatSerie = {
    ...e,
    file: [...e.file],
    passages: { ...e.passages, [id]: avant + 1 },
    reussiesDuPremierCoup: [...e.reussiesDuPremierCoup],
  };
  if (avant === 0 && reussi) etat.reussiesDuPremierCoup.push(id);
  const reste = etat.file.filter((x) => x !== id);
  if (e.serie === 'une') {
    etat.enchaines = reussi ? e.enchaines + 1 : 0;
    etat.file = etat.enchaines >= SANS_FAUTE_REQUIS ? [] : [id];
  } else {
    etat.file = reussi ? reste : [...reste, id];
  }
  return { etat, compteEspacement: avant === 0 };
}

/** Texte d'avancement : « 3 sur 9 », ou « ✓✓○ » pour « Une seule ». */
export function avancement(e: EtatSerie): string {
  if (e.serie === 'une')
    return '✓'.repeat(e.enchaines) + '○'.repeat(Math.max(0, SANS_FAUTE_REQUIS - e.enchaines));
  return `${e.total - e.file.length} sur ${e.total}`;
}

/** Bilan : les lignes réussies du premier coup, et celles qui ont demandé plusieurs passages. */
export function bilan(e: EtatSerie): { duPremierCoup: string[]; plusieurs: { id: string; passages: number }[] } {
  return {
    duPremierCoup: [...e.reussiesDuPremierCoup],
    plusieurs: Object.entries(e.passages)
      .filter(([, n]) => n > 1)
      .map(([id, passages]) => ({ id, passages })),
  };
}

/**
 * Annonce d'une nouvelle ligne pour les lecteurs d'écran : « Ligne n sur N : Titre » (n = ouvertures
 * commencées), « Reprise : Titre » pour un nouveau passage, ou « Récitation n : Titre » pour « Une seule ».
 */
export function annonceLigne(e: EtatSerie, id: string, titreDe: (id: string) => string): string {
  const faits = e.passages[id] ?? 0;
  if (e.serie === 'une') return `Récitation ${faits + 1} : ${titreDe(id)}`;
  if (faits > 0) return `Reprise : ${titreDe(id)}`;
  return `Ligne ${Object.keys(e.passages).length + 1} sur ${e.total} : ${titreDe(id)}`;
}
