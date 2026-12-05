export interface Resultat {
  validee: boolean;
  meilleurScore: number;
  tentatives: number;
  /** ISO 8601 */
  derniere: string;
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
}

export type Etat = 'verrouille' | 'ouvert' | 'valide';
