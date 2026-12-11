export interface Resultat {
  validee: boolean;
  meilleurScore: number;
  tentatives: number;
  /** ISO 8601 */
  derniere: string;
}

/** Dernier résultat d'un exercice : réussi du premier coup, sans indice. */
export interface ResultatExercice {
  reussi: boolean;
  /** ISO 8601 */
  derniere: string;
  /** Palier de répétition espacée (voir paliers.ts) ; absent dans les anciennes progressions. */
  palier?: number;
}

export interface Progression {
  version: 1;
  /** ISO 8601 — sert à départager la copie du serveur et celle du navigateur. */
  majLe: string;
  /** clé "<moduleId>/<idEtape>" */
  etapes: Record<string, Resultat>;
  /** clé "<numeroNiveau>" */
  examens: Record<string, Resultat>;
  /** "AAAA-MM-JJ" → secondes */
  tempsParJour: Record<string, number>;
  /** clé = identifiant d'exercice ; facultatif (progressions antérieures au rappel). */
  exercices?: Record<string, ResultatExercice>;
  /** Modules dont le rappel a déjà été montré ; facultatif. */
  rappelsVus?: string[];
  /** Modules d'ouverture que l'élève a mis dans son répertoire ; facultatif. */
  repertoire?: string[];
  /** Date de la dernière modification du répertoire (arbitre la fusion, indépendamment de majLe). */
  repertoireMajLe?: string;
}

export type Etat = 'verrouille' | 'ouvert' | 'valide';
