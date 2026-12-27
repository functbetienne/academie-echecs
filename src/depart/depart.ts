/*
 * Le départ d'un nouveau venu (spec docs/superpowers/specs/2026-12-27-depart-allege-design.md) :
 * la porte choisie, et le niveau où le parcours commence. Calculs purs, sans DOM.
 */
import type { Depart, Porte, Progression, TestEnCours } from '../progression/types';

const PORTES: Porte[] = ['decouvre', 'regles', 'joue', 'accueil'];

/** A-t-il déjà choisi son départ, ou travaillé ? Lire la présentation ou passer sur le site ne compte pas. */
export function aCommence(p: Progression): boolean {
  return (
    !!p.depart ||
    !!p.positionnement ||
    [p.etapes, p.examens, p.exercices ?? {}, p.parties ?? [], p.vraiesParties ?? []].some((x) => Object.keys(x).length > 0)
  );
}

/** Un test en cours est gardé si l'on repasse par la même porte. */
export function choisirPorte(p: Progression, porte: Porte, maintenant: Date): Progression {
  const quand = maintenant.toISOString();
  const test = p.depart?.porte === porte ? p.depart.test : undefined;
  return { ...p, majLe: quand, depart: { date: quand, porte, ...(test && { test }) } };
}

/** Le niveau où commence le parcours conseillé : après le dernier niveau validé par le test, sinon selon la porte. */
export function niveauDeDepart(p: Progression): number {
  const valides = p.positionnement?.niveauxValides ?? [];
  if (valides.length) return Math.max(...valides) + 1;
  return p.depart?.porte === 'regles' || p.depart?.porte === 'joue' ? 1 : 0;
}

function testBienForme(t: unknown): t is TestEnCours {
  const x = t as TestEnCours | null | undefined;
  return (
    !!x &&
    Number.isInteger(x.niveau) &&
    Array.isArray(x.questions) &&
    x.questions.every((q) => typeof q === 'string') &&
    Array.isArray(x.reponses) &&
    x.reponses.every((r) => typeof r === 'boolean')
  );
}

/** Le départ lu dans une sauvegarde ; un test abîmé est oublié, la porte reste. */
export function departBienForme(brut: unknown): Depart | undefined {
  const d = brut as Depart | null | undefined;
  if (!d || typeof d.date !== 'string' || !PORTES.includes(d.porte)) return undefined;
  return { date: d.date, porte: d.porte, ...(testBienForme(d.test) && { test: d.test }) };
}
