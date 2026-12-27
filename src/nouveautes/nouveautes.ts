/*
 * Ce qui a changé dans l'Académie, montré en haut de l'accueil.
 * À chaque publication qui change quelque chose pour l'élève : ajouter une entrée EN TÊTE, à la date de publication.
 * Une ou deux phrases sur ce qu'il peut faire maintenant ; les réparations invisibles n'y vont pas.
 */
import type { Progression } from '../progression/types';

export interface Nouveaute {
  /** Ne change jamais : le navigateur retient le dernier lu. */
  id: string;
  /** AAAA-MM-JJ */
  date: string;
  titre: string;
  texte: string;
  /** Page où l'essayer, si elle est ouverte à tous. */
  lien?: string;
}

export const NOUVEAUTES: Nouveaute[] = [
  {
    id: 'moments-expliques',
    date: '2026-12-27',
    titre: 'Le pourquoi de chaque moment clé',
    texte: 'Après ta réponse, tu lis pourquoi le coup comptait. Les exercices proposés ensuite partent de ton niveau, et te ramènent à ta partie.',
    lien: '#/parties',
  },
  {
    id: 'glissade',
    date: '2026-12-27',
    titre: 'Quand une partie s’échappe peu à peu',
    texte: 'Aucune grosse erreur, et pourtant la partie est perdue ? Ton conseil montre maintenant où ta position a glissé, et le coup qui t’a coûté le plus cher.',
    lien: '#/parties',
  },
  {
    id: 'pseudo',
    date: '2026-12-27',
    titre: 'Rapporte tes vraies parties',
    texte: 'Avec ton pseudo Lichess ou Chess.com, choisis une partie : tu y retrouves tes moments clés et un conseil.',
    lien: '#/parties',
  },
  {
    id: 'habitudes',
    date: '2026-12-27',
    titre: 'Tes habitudes',
    texte: 'Dès cinq parties revues, ton carnet montre ce qui revient de l’une à l’autre, avec de quoi t’entraîner.',
    lien: '#/parties',
  },
  {
    id: 'depart',
    date: '2026-12-27',
    titre: 'Un départ plus léger',
    texte: 'Le test de niveau est plus court. Si tu t’arrêtes en route, il reprend où tu l’avais laissé.',
  },
  {
    id: 'plans',
    date: '2026-12-26',
    titre: 'Que jouerais-tu ?',
    texte: 'Une position, aucune consigne : choisis un plan, puis le coup qui le lance.',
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
  const i = liste.findIndex((n) => n.id === vue);
  if (i >= 0) return liste.slice(0, i);
  return liste.filter((n) => !depuis || n.date > depuis);
}
