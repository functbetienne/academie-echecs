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
  /** Résultat du test de positionnement ; facultatif (absent tant que le test n'est pas fini). */
  positionnement?: Positionnement;
  /** ISO 8601 — date à laquelle la présentation d'accueil a été vue ou passée ; absente tant qu'elle ne l'a pas été. */
  presentationVue?: string;
}

export interface Positionnement {
  /** ISO 8601 — le plus récent l'emporte à la fusion. */
  date: string;
  niveauxValides: number[];
  /** Niveau de Stockfish proposé par défaut (0 Débutant … 3 Fort). */
  niveauStockfish: number;
}

export type Etat = 'verrouille' | 'ouvert' | 'valide';
