/* Une partie jouée depuis la page « Jouer » : ajouter un coup, en reprendre un, reconnaître la fin. */
import { partieEnCours, REPRIS_MAX } from '../progression/parties';
import type { PartieJouee, Progression } from '../progression/types';
import { rejouer } from './analyse';
import { issuePartie } from './partie';

const liste = (p: Pick<PartieJouee, 'coups'>) => p.coups.split(' ').filter(Boolean);

export function nouvellePartie(camp: 'w' | 'b', niveau: number, maintenant: Date, hasard: () => number = Math.random): PartieJouee {
  const suffixe = Math.floor(hasard() * 36 ** 4).toString(36).padStart(4, '0');
  const quand = maintenant.toISOString();
  return { id: `${maintenant.getTime().toString(36)}-${suffixe}`, debut: quand, maj: quand, camp, niveau, coups: '' };
}

export function avecCoup(p: PartieJouee, uci: string): PartieJouee {
  return { ...p, coups: [...liste(p), uci].join(' ') };
}

/** Indice du dernier demi-coup de l'élève, ou un nombre négatif s'il n'a pas encore joué. */
function dernierDeLEleve(p: PartieJouee): number {
  const dernier = liste(p).length - 1;
  return dernier % 2 === (p.camp === 'w' ? 0 : 1) ? dernier : dernier - 1;
}

export const aJoue = (p: PartieJouee): boolean => dernierDeLEleve(p) >= 0;
export const peutReprendre = (p: PartieJouee): boolean => !p.issue && aJoue(p);

/** Revient avant le dernier coup de l'élève ; ce coup reste noté pour l'analyse. */
export function reprendreCoup(p: PartieJouee): PartieJouee {
  const i = dernierDeLEleve(p);
  if (i < 0) return p;
  const coups = liste(p);
  const avant = coups.slice(0, i).join(' ');
  const repris = [...(p.repris ?? []), { fen: rejouer({ coups: avant }).fen(), coup: coups[i] }].slice(-REPRIS_MAX);
  return { ...p, coups: avant, repris };
}

/** Note l'issue si la partie vient de finir ; sinon, la rend telle quelle. */
export function terminee(p: PartieJouee): PartieJouee {
  const issue = issuePartie(rejouer(p), p.camp);
  return issue ? { ...p, issue: issue.type } : p;
}

/** Une sauvegarde abîmée ne doit pas bloquer la page. */
export function lisible(p: Pick<PartieJouee, 'coups'>): boolean {
  try {
    rejouer(p);
    return true;
  } catch {
    return false;
  }
}

/** La partie en cours, si l'élève y a joué au moins un coup : sinon, il peut encore choisir sa couleur et la force. */
export function aReprendre(p: Progression): PartieJouee | undefined {
  const x = partieEnCours(p);
  return x && lisible(x) && aJoue(x) ? x : undefined;
}

const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? 's' : ''}`;

/** « Perdue en 36 coups ». */
export function titrePartie(p: Pick<PartieJouee, 'coups' | 'issue'>): string {
  const coups = pluriel(Math.ceil(liste(p).length / 2), 'coup');
  const issue = { victoire: 'Gagnée en', defaite: 'Perdue en', nulle: 'Nulle en', abandon: 'Abandonnée après' }[p.issue ?? 'abandon'];
  return `${issue} ${coups}`;
}

export function resumeMoments(p: Pick<PartieJouee, 'moments'>): string {
  if (!p.moments) return 'à analyser';
  const n = p.moments.length;
  if (!n) return 'aucune erreur nette';
  const reste = p.moments.filter((m) => m.trouve === undefined).length;
  return `${n} moment${n > 1 ? 's' : ''} clé${n > 1 ? 's' : ''}${reste === n ? ' à revoir' : reste ? `, dont ${reste} à revoir` : ''}`;
}

export const resumePartie = (p: PartieJouee): string => `${titrePartie(p)} · ${resumeMoments(p)}`;
