/*
 * Test de positionnement (spec docs/superpowers/specs/2026-12-27-depart-allege-design.md) :
 * questions tirées des examens, niveau par niveau. À part, les positions à jouer qui règlent Stockfish.
 */
import { estExercice, type BlocExercice, type Catalogue, type ExerciceCoup } from '../contenu/types';
import { SEUIL_REUSSITE } from '../progression/score';
import type { Progression, Resultat, TestEnCours } from '../progression/types';

export const QUESTIONS_PAR_NIVEAU = 5;
const THEMES_DE_JEU = ['mat', 'fourchette', 'clouage', 'gain'];
const POSITIONS_PAR_NIVEAU = 2;
/**
 * Les positions à jouer mesurent la tactique, qui s'enseigne aux niveaux 0 à 2 ; à partir du niveau 3, c'est de la
 * stratégie. L'échelle de niveauStockfish compte sur 6 positions : en ajouter la fausserait.
 */
const DERNIER_NIVEAU_DE_JEU = 2;

/** Le test commence au niveau 1 : qui joue déjà connaît le niveau 0, et réussir le niveau 1 le valide aussi. */
const PREMIER_NIVEAU = 1;

/** Niveaux interrogés : à partir du premier, tous ceux qui ont un examen (un niveau en construction n'en a pas). */
export function niveauxDuTest(c: Catalogue): number[] {
  return c.niveaux.filter((n) => n.examen && n.numero >= PREMIER_NIVEAU).map((n) => n.numero);
}

const exercicesExamen = (c: Catalogue, niveau: number): BlocExercice[] =>
  (c.niveaux.find((n) => n.numero === niveau)?.examen?.blocs ?? []).filter(estExercice);

/** 5 exercices tirés au hasard (sans répétition) dans l'examen du niveau. */
export function questionsDuNiveau(c: Catalogue, niveau: number, hasard: () => number = Math.random): BlocExercice[] {
  const t = exercicesExamen(c, niveau);
  for (let i = t.length - 1; i > 0; i--) {
    const j = Math.floor(hasard() * (i + 1));
    [t[i], t[j]] = [t[j], t[i]];
  }
  return t.slice(0, QUESTIONS_PAR_NIVEAU);
}

/** Niveau réussi ou raté dès que c'est acquis, même s'il reste des questions ; null tant que ça se joue. */
export function verdict(reponses: boolean[], nbQuestions: number): 'reussi' | 'rate' | null {
  const requis = Math.max(1, Math.ceil(nbQuestions * SEUIL_REUSSITE - 1e-9));
  const justes = reponses.filter(Boolean).length;
  if (justes >= requis) return 'reussi';
  return nbQuestions - (reponses.length - justes) < requis ? 'rate' : null;
}

/** Les questions du test en cours, retrouvées dans l'examen ; null si l'une d'elles n'existe plus. */
function questionsDuTest(c: Catalogue, t: TestEnCours): BlocExercice[] | null {
  const connues = new Map(exercicesExamen(c, t.niveau).map((b) => [b.id, b]));
  const q = t.questions.map((id) => connues.get(id));
  return q.length && q.every((b) => b !== undefined) ? q : null;
}

export function questionsRestantes(c: Catalogue, p: Progression): BlocExercice[] {
  const t = p.depart?.test;
  return t ? (questionsDuTest(c, t) ?? []).slice(t.reponses.length) : [];
}

export function noterReponse(p: Progression, juste: boolean, maintenant: Date): Progression {
  if (!p.depart?.test) return p;
  const quand = maintenant.toISOString();
  const test = { ...p.depart.test, reponses: [...p.depart.test.reponses, juste] };
  return { ...p, majLe: quand, depart: { ...p.depart, date: quand, test } };
}

/**
 * Amène le test à sa prochaine question : le commence, passe au niveau suivant, ou le termine et applique son résultat.
 * Rend la même progression s'il n'y a rien à faire (question en attente, ou test déjà fini).
 */
export function avancerTest(c: Catalogue, p: Progression, maintenant: Date, hasard: () => number = Math.random): Progression {
  const test = p.depart?.test;
  if (!p.depart || (!test && p.positionnement)) return p;
  const quand = maintenant.toISOString();
  const niveaux = niveauxDuTest(c);
  const tirer = (niveau: number): Progression => {
    const questions = questionsDuNiveau(c, niveau, hasard).map((b) => b.id);
    return { ...p, majLe: quand, depart: { ...p.depart!, date: quand, test: { niveau, questions, reponses: [] } } };
  };
  if (!test) return niveaux.length ? tirer(niveaux[0]) : p;
  const v = verdict(test.reponses, test.questions.length);
  if (v === null && questionsDuTest(c, test)) return p;
  if (v === null && niveaux.includes(test.niveau)) return tirer(test.niveau);
  const suivant = niveaux.find((n) => n > test.niveau);
  if (v === 'reussi' && suivant !== undefined) return tirer(suivant);
  const { test: _, ...depart } = p.depart;
  const dernierValide = v === 'reussi' ? test.niveau : test.niveau - 1;
  const niveauxValides = dernierValide < PREMIER_NIVEAU ? [] : c.niveaux.map((n) => n.numero).filter((n) => n <= dernierValide);
  return appliquerPositionnement({ ...p, depart: { ...depart, date: quand } }, { niveauxValides }, maintenant);
}

/** « niveau 1, question 4 » : où en est le test ; null s'il n'y en a pas en cours. */
export function libelleTest(p: Progression): string | null {
  const t = p.depart?.test;
  return t ? `niveau ${t.niveau}, question ${Math.min(t.reponses.length + 1, t.questions.length)}` : null;
}

/**
 * 6 positions tactiques, deux par niveau (0, 1, 2), toujours les mêmes : prises au tiers et aux deux tiers
 * des candidates du niveau dans l'ordre du catalogue, pour une difficulté croissante sans les tout premiers exercices.
 */
export function positionsDeJeu(c: Catalogue): ExerciceCoup[] {
  const r: ExerciceCoup[] = [];
  for (const n of c.niveaux.filter((x) => x.numero <= DERNIER_NIVEAU_DE_JEU)) {
    const candidates: ExerciceCoup[] = [];
    for (const m of n.modules)
      for (const b of [...m.etapes.flatMap((e) => e.blocs), ...m.bonus])
        if (b.type === 'exercice-coup' && !b.moteur && (b.themes ?? []).some((t) => THEMES_DE_JEU.includes(t))) candidates.push(b);
    if (candidates.length <= POSITIONS_PAR_NIVEAU) {
      r.push(...candidates);
      continue;
    }
    for (let k = 1; k <= POSITIONS_PAR_NIVEAU; k++) r.push(candidates[Math.floor((k * candidates.length) / (POSITIONS_PAR_NIVEAU + 1))]);
  }
  return r;
}

/** 0–1 → Débutant (0), 2–3 → Facile (1), 4 → Moyen (2), 5–6 → Fort (3). */
export function niveauStockfish(nbReussies: number): number {
  if (nbReussies <= 1) return 0;
  if (nbReussies <= 3) return 1;
  if (nbReussies === 4) return 2;
  return 3;
}

export function appliquerPositionnement(
  p: Progression,
  r: { niveauxValides: number[] },
  maintenant: Date,
): Progression {
  const quand = maintenant.toISOString();
  const examens: Record<string, Resultat> = { ...p.examens };
  for (const n of r.niveauxValides) {
    const avant = examens[String(n)];
    examens[String(n)] = {
      validee: true,
      meilleurScore: Math.max(avant?.meilleurScore ?? 0, 1),
      tentatives: avant?.tentatives ?? 0,
      derniere: avant?.validee ? avant.derniere : quand,
    };
  }
  return {
    ...p,
    majLe: quand,
    examens,
    positionnement: { date: quand, niveauxValides: [...r.niveauxValides] },
  };
}
