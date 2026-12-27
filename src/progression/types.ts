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
  /** Parties jouées depuis la page « Jouer », la plus récente d'abord (limites : parties.ts) ; facultatif. */
  parties?: PartieJouee[];
  /** Parties jouées ailleurs et rapportées, la plus récente d'abord (limites : vraies-parties.ts) ; facultatif. */
  vraiesParties?: VraiePartie[];
  /** Erreurs de ces parties, à retrouver dans la Révision ; leurs résultats sont dans « exercices ». */
  erreurs?: ErreurPartie[];
}

/** Coup joué puis repris par l'élève : il compte quand même dans l'analyse. */
export interface CoupRepris {
  /** Position avant le coup. */
  fen: string;
  coup: string;
}

/** Moment clé d'une partie : une position où l'élève aurait pu jouer nettement mieux. */
export interface Moment {
  /** Position avant le coup. */
  fen: string;
  /** Numéro du demi-coup dans la partie (0 = premier). */
  demiCoup: number;
  joue: string;
  /** Coups acceptés (UCI), le meilleur d'abord. */
  acceptes: string[];
  sorte: 'mat-permis' | 'mat-rate' | 'perte';
  /** Centipions pour « perte » ; nombre de coups du mat pour les deux autres. */
  valeur: number;
  /** Coût en centipions d'un mat manqué ou permis (300 au moins) ; pour une perte, c'est `valeur`. */
  rang?: number;
  /** Meilleure réponse adverse au coup joué (UCI) ; absente si le coup terminait la partie. */
  replique?: string;
  repris?: boolean;
  /** Première réponse de l'élève : trouvé du premier coup, sans indice ? Absent tant qu'il n'a pas répondu. */
  trouve?: boolean;
}

export interface PartieJouee {
  id: string;
  /** ISO 8601 */
  debut: string;
  /** ISO 8601 — dernière modification ; départage deux copies à la fusion. */
  maj: string;
  camp: 'w' | 'b';
  /** Indice du niveau de Stockfish dans NIVEAUX. */
  niveau: number;
  /** Coups joués depuis la position de départ : UCI séparés par des espaces. */
  coups: string;
  repris?: CoupRepris[];
  /** Absent : partie en cours. */
  issue?: 'victoire' | 'defaite' | 'nulle' | 'abandon';
  /** Absent : pas encore analysée ; vide : aucune erreur nette. */
  moments?: Moment[];
}

/** Partie jouée ailleurs, rapportée par l'élève. Ni noms, ni texte d'origine. */
export interface VraiePartie {
  /** Tiré des coups et de la couleur : la même partie n'est gardée qu'une fois. */
  id: string;
  /** Jour de la partie, AAAA-MM-JJ. */
  date: string;
  /** ISO 8601 — quand elle a été rapportée. */
  cree: string;
  /** ISO 8601 — dernière modification ; départage deux copies à la fusion. */
  maj: string;
  camp: 'w' | 'b';
  coups: string;
  issue: 'victoire' | 'defaite' | 'nulle';
  /** Demi-coup où l'élève pense que la partie a basculé ; -1 s'il a passé la question. */
  bascule?: number;
  moments?: Moment[];
  /** Retirée : il n'en reste que cette marque, pour qu'une autre copie ne la ramène pas. */
  retiree?: true;
}

export interface ErreurPartie {
  id: string;
  fen: string;
  joue: string;
  acceptes: string[];
  /** ISO 8601 */
  cree: string;
}

export interface Positionnement {
  /** ISO 8601 — le plus récent l'emporte à la fusion. */
  date: string;
  niveauxValides: number[];
  /** Niveau de Stockfish proposé par défaut (0 Débutant … 3 Fort). */
  niveauStockfish: number;
}

export type Etat = 'verrouille' | 'ouvert' | 'valide';
