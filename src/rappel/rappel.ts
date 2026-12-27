/*
 * Rappel du module précédent (spec docs/superpowers/specs/2026-12-06-rappel-design.md) :
 * quand le montrer, quels exercices tirer, où aller ensuite. Aucun effet sur le verrou.
 */
import type { Route } from '../app/routeur';
import { estExercice, type BlocExercice, type Catalogue, type IdEtape, type Module } from '../contenu/types';
import type { Progression } from '../progression/types';
import { cleEtape, etatEtape, etatModule } from '../progression/verrou';

/** Étapes où l'on pioche les exercices du rappel (les étapes de leçon en sont exclues). */
const ETAPES_PIOCHE: IdEtape[] = ['exercices', 'evaluation'];

/** Module d'ordre juste inférieur dans le niveau ; pour le premier d'un niveau, le dernier du niveau précédent. */
export function modulePrecedent(c: Catalogue, moduleId: string): Module | null {
  const modules = c.niveaux.flatMap((n) => [...n.modules].sort((a, b) => a.ordre - b.ordre));
  const i = modules.findIndex((m) => m.id === moduleId);
  return i > 0 ? modules[i - 1] : null;
}

/** Le rappel s'ouvre tout seul : précédent avec fiche et déjà travaillé (au moins une étape validée), module pas encore validé, rappel jamais montré. */
export function rappelAutomatique(c: Catalogue, p: Progression, moduleId: string): boolean {
  const precedent = modulePrecedent(c, moduleId);
  if (!precedent || !precedent.aRetenir.length) return false;
  if (!precedent.etapes.some((e) => p.etapes[cleEtape(precedent.id, e.id)]?.validee)) return false;
  if (etatModule(c, p, moduleId) === 'valide') return false;
  return !(p.rappelsVus ?? []).includes(moduleId);
}

function melanger<T>(t: T[], hasard: () => number): T[] {
  const r = [...t];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(hasard() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

const piocher = (m: Module): BlocExercice[] => [
  ...m.etapes.filter((e) => ETAPES_PIOCHE.includes(e.id)).flatMap((e) => e.blocs.filter(estExercice)),
  ...m.bonus,
];

/** Jusqu'à n exercices du module : d'abord les ratés, puis les jamais faits, puis les autres. */
export function choisirExercices(precedent: Module, p: Progression, hasard: () => number = Math.random, n = 3): BlocExercice[] {
  return trier(piocher(precedent), p, hasard).slice(0, n);
}

function trier(candidats: BlocExercice[], p: Progression, hasard: () => number): BlocExercice[] {
  const resultats = p.exercices ?? {};
  const rates = candidats.filter((b) => resultats[b.id]?.reussi === false);
  const jamais = candidats.filter((b) => !resultats[b.id]);
  const reussis = candidats.filter((b) => resultats[b.id]?.reussi === true);
  return [rates, jamais, reussis].flatMap((g) => melanger(g, hasard));
}

/** Nombre d'exercices tirés du répertoire au début de chaque rappel. */
const DU_REPERTOIRE = 2;

/**
 * Exercices du rappel : d'abord ceux des ouvertures du répertoire (sur l'échiquier seulement :
 * une ligne à rejouer ou un coup à trouver), puis ceux du module précédent.
 */
export function exercicesDuRappel(c: Catalogue, precedent: Module, p: Progression, hasard: () => number = Math.random): BlocExercice[] {
  const marques = new Set((p.repertoire ?? []).filter((id) => id !== precedent.id));
  const ouvertures = c.niveaux.flatMap((n) => n.modules).filter((m) => marques.has(m.id));
  const surEchiquier = ouvertures.flatMap(piocher).filter((b) => b.type === 'exercice-coup');
  return [...trier(surEchiquier, p, hasard).slice(0, DU_REPERTOIRE), ...choisirExercices(precedent, p, hasard)];
}

/** Après le rappel : l'étape demandée si elle est accessible, sinon la première étape ouverte, sinon la page du niveau. */
export function destinationApresRappel(c: Catalogue, p: Progression, moduleId: string, etape?: IdEtape): Route {
  const module = c.niveaux.flatMap((n) => n.modules).find((m) => m.id === moduleId);
  if (!module || etatModule(c, p, moduleId) === 'verrouille') return { vue: 'carte' };
  const versEtape = (e: IdEtape): Route => ({ vue: 'etape', moduleId, etape: e });
  if (etape && module.etapes.some((e) => e.id === etape) && etatEtape(c, p, moduleId, etape) !== 'verrouille') return versEtape(etape);
  const ouverte = module.etapes.find((e) => etatEtape(c, p, moduleId, e.id) === 'ouvert');
  return ouverte ? versEtape(ouverte.id) : { vue: 'niveau', niveau: module.niveau };
}
