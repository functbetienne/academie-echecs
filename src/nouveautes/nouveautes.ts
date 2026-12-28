/*
 * Ce qui a changé dans l'Académie, montré en haut de l'accueil.
 * Seulement l'essentiel : ce que l'élève peut faire et ne pouvait pas faire avant. L'entrée va EN TÊTE, à la date de publication.
 * Ni réparation, ni perfectionnement (texte plus clair, analyse plus juste, étape plus courte) : au plus, on retouche
 * l'annonce de la fonction concernée. Des mots que l'élève connaît sans avoir ouvert la page.
 */
import type { Progression } from '../progression/types';

export interface Nouveaute {
  /** Ne change jamais : le navigateur retient le dernier lu. */
  id: string;
  /** Annonces retirées, publiées après celle-ci : qui les a lues a lu celle-ci. */
  remplace?: string[];
  /** AAAA-MM-JJ */
  date: string;
  titre: string;
  texte: string;
  /** Page où l'essayer, si elle est ouverte à tous. */
  lien?: string;
}

export const NOUVEAUTES: Nouveaute[] = [
  {
    id: 'precision',
    date: '2026-12-28',
    titre: 'Mesure ta précision',
    texte: 'Chaque vraie partie revue a maintenant sa note, en pourcentage : tu peux comparer tes parties et suivre tes progrès.',
    lien: '#/parties',
  },
  {
    id: 'clavier',
    date: '2026-12-27',
    titre: 'Écris tes coups au clavier',
    texte: 'Sous l’échiquier, un champ t’attend : écris « e4 » ou « Cf3 », puis appuie sur Entrée. La souris marche toujours.',
  },
  {
    id: 'pseudo',
    remplace: ['glissade', 'moments-expliques'],
    date: '2026-12-27',
    titre: 'Revois tes vraies parties',
    texte: 'Choisis jusqu’à cinq parties de Lichess ou Chess.com : tu revois tes plus grosses erreurs, puis tu reçois un conseil et des exercices.',
    lien: '#/parties',
  },
  {
    id: 'plans',
    date: '2026-12-26',
    titre: 'Apprends à trouver un plan',
    texte: 'Un nouvel exercice, « Que jouerais-tu ? » : devant une position, choisis un plan, puis le premier coup pour le suivre.',
    lien: '#/plans',
  },
];

/** Jour de la première visite, AAAA-MM-JJ : un ancien peut n'avoir choisi sa porte que bien après. */
export function arrivee(p: Pick<Progression, 'tempsParJour' | 'depart'>): string | undefined {
  const jours = Object.keys(p.tempsParJour ?? {});
  if (p.depart) jours.push(p.depart.date.slice(0, 10));
  return jours.sort()[0];
}

/** `vue` : la plus récente déjà lue dans ce navigateur. `depuis` : le jour d'arrivée ; ce qui date d'avant n'est pas nouveau pour l'élève. */
export function nonVues(liste: Nouveaute[], vue: string | null, depuis: string | undefined): Nouveaute[] {
  const i = liste.findIndex((n) => vue !== null && (n.id === vue || n.remplace?.includes(vue)));
  if (i >= 0) return liste.slice(0, i);
  return liste.filter((n) => !depuis || n.date > depuis);
}
