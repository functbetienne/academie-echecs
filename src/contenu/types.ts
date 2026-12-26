// Types partagés du catalogue de contenu (produit par scripts/contenu, lu par l'app).
import type { Theme } from './themes';

export type IdEtape =
  | 'histoire'
  | 'theorie'
  | 'demonstration'
  | 'exercices'
  | 'pieges'
  | 'limites'
  | 'evaluation';

export const ORDRE_ETAPES: IdEtape[] = [
  'histoire',
  'theorie',
  'demonstration',
  'exercices',
  'pieges',
  'limites',
  'evaluation',
];

export const TITRES_ETAPES: Record<IdEtape, string> = {
  histoire: 'Histoire',
  theorie: 'Théorie',
  demonstration: 'Démonstration',
  exercices: 'Exercices',
  pieges: 'Pièges',
  limites: 'Limites',
  evaluation: 'Évaluation',
};

/** Évaluation annoncée, du point de vue des Blancs (vérifiée par Stockfish). */
export type Eval = '=' | '+=' | '=+' | '+-' | '-+' | '#';
export const EVALS: Eval[] = ['=', '+=', '=+', '+-', '-+', '#'];

/** fleches au format "e2e4", cases au format "e4". */
/** Un coup d'une suite : UCI, notation française numérotée (« 6…Cxd5 ») et position atteinte. */
export interface CoupNote {
  uci: string;
  libelle: string;
  fenApres: string;
}

export interface Position {
  fen: string;
  fleches?: string[];
  cases?: string[];
  eval?: Eval;
  /** Coups animés qui mènent de `depart` à `fen` (cités par le texte du passage). */
  depart?: string;
  avant?: CoupNote[];
  /** Coups cités après la position, joués à la demande (« Voir la suite »). */
  suite?: CoupNote[];
}

export type Bloc =
  | { type: 'texte'; html: string; position?: Position }
  | {
      type: 'exercice-coup';
      id: string;
      fen: string;
      lignes: string[][];
      consigneHtml: string;
      indiceHtml?: string;
      /** Pourquoi ce coup : affiché une fois l'exercice réussi ou la solution montrée. */
      explicationHtml?: string;
      /**
       * « libre » : pas d'analyse moteur (exercice de notation, sans enjeu de calcul).
       * « ouverture » : ligne d'ouverture ; chaque coup de l'élève doit être sain, pas forcément le seul bon.
       * « plan » : exercice de stratégie ; le coup demandé (idée nommée par la consigne) doit être sain, pas forcément le seul bon.
       */
      moteur?: 'libre' | 'ouverture' | 'plan';
      /** Thèmes tactiques détectés à la construction du catalogue (voir themes.ts). */
      themes?: Theme[];
    }
  | {
      /** Ligne commentée : l'élève la parcourt coup par coup, un commentaire par coup. */
      type: 'ligne';
      fen: string;
      orientation: 'white' | 'black';
      introHtml: string;
      coups: { uci: string; libelle: string; html: string; fenApres: string }[];
    }
  | {
      /** Repérage : une série de cases tirées au hasard, à trouver, à nommer ou dont dire la couleur. */
      type: 'reperage';
      id: string;
      mode: 'cliquer' | 'nommer' | 'couleur';
      nombre: number;
      orientation: 'white' | 'black';
      coordonnees: boolean;
      /** Cases possibles ; absent = les 64. */
      cases?: string[];
      consigneHtml: string;
    }
  | {
      type: 'qcm';
      id: string;
      questionHtml: string;
      choix: { id: string; html: string }[];
      reponse: string;
      explicationHtml?: string;
      position?: Position;
    }
  | BlocPlan;

/** « bon » : le plan attendu ; « jouable » : accepté aussi ; « non » : ses coups coûtent trop cher. */
export type ValeurPlan = 'bon' | 'jouable' | 'non';
export interface PlanPropose {
  id: string;
  html: string;
  valeur: ValeurPlan;
  /** Coups (UCI) qui lancent ce plan. */
  coups: string[];
  pourquoiHtml: string;
}
/**
 * But vérifiable sur l'échiquier : une colonne sans pion à soi, un pion passé, ou une pièce sur une case,
 * au dixième coup (« tenir ») ou dès que l'adversaire a répondu (« placer »).
 * Une case peut être « d* » (colonne) ou « *7 » (rangée) ; `pieces` : lettres de chess.js, tout sauf un pion par défaut.
 */
export type ButTheme = { type: 'sans-pion' | 'passe'; colonnes: string } | { type: 'tenir' | 'placer'; cases: string[]; pieces?: string };
export interface ObjectifTheme {
  html: string;
  but: ButTheme;
}
/** « Que jouerais-tu ? » : choisir un plan, puis jouer le coup qui le lance. */
export interface BlocPlan {
  type: 'plan';
  id: string;
  /** Module d'origine : montré seulement après la réponse, son titre donnerait la solution. */
  moduleId: string;
  fen: string;
  plans: PlanPropose[];
  /** Coût de chaque coup légal, en centipions, par rapport au meilleur (calculé par Stockfish à la construction). */
  couts: Record<string, number>;
  /** « Joue ce plan » : dix coups contre Stockfish (facultatif). */
  objectif?: ObjectifTheme;
}

export type BlocExercice = Extract<Bloc, { type: 'exercice-coup' | 'qcm' | 'reperage' | 'plan' }>;
export type Reperage = Extract<Bloc, { type: 'reperage' }>;
export type ExerciceCoup = Extract<Bloc, { type: 'exercice-coup' }>;
export type Qcm = Extract<Bloc, { type: 'qcm' }>;

export interface Etape {
  id: IdEtape;
  titre: string;
  blocs: Bloc[];
}

export interface Application {
  fen: string;
  objectif: string;
  adversaire: string;
  niveau: number;
}

export interface Module {
  id: string;
  niveau: number;
  ordre: number;
  titre: string;
  etapes: Etape[];
  bonus: BlocExercice[];
  /** Fiche « À retenir » : 3 à 5 idées clés, montrée en rappel au début du module suivant. */
  aRetenir: Bloc[];
  application?: Application;
  /** Ouverture nommée que l'élève peut ajouter à son répertoire (révisée en priorité dans le Rappel). */
  repertoire?: boolean;
}

export interface Examen {
  niveau: number;
  titre: string;
  blocs: Bloc[];
}

/** Modules réunis sous un titre dans la page du niveau. */
export interface GroupeModules {
  titre: string;
  /** Identifiants, dans l'ordre d'affichage. */
  modules: string[];
}

export interface Niveau {
  numero: number;
  titre: string;
  modules: Module[];
  /** Absent tant que le niveau est en construction (un examen partiel validerait tout le niveau). */
  examen?: Examen;
  enConstruction?: boolean;
  /** Ordre libre : tous les modules s'ouvrent avec le niveau (les ouvertures se choisissent selon ce qu'on joue). */
  ordreLibre?: boolean;
  /** Absents : une seule liste. Présents : chaque module y figure exactement une fois. */
  groupes?: GroupeModules[];
  /** Positions de « Que jouerais-tu ? » (plans.md). */
  plans?: BlocPlan[];
}

export interface Catalogue {
  niveaux: Niveau[];
  glossaire: Record<string, { titre: string; html: string }>;
}

export function estExercice(b: Bloc): b is BlocExercice {
  return b.type === 'exercice-coup' || b.type === 'qcm' || b.type === 'reperage' || b.type === 'plan';
}
