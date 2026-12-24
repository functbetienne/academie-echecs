/*
 * Test de positionnement (spec docs/superpowers/specs/2026-12-22-version-en-ligne-design.md) :
 * questions tirées des examens, niveau par niveau, puis positions à jouer qui règlent Stockfish.
 */
import { estExercice, type BlocExercice, type Catalogue, type ExerciceCoup } from '../contenu/types';
import { SEUIL_REUSSITE } from '../progression/score';
import type { Progression, Resultat } from '../progression/types';

export const QUESTIONS_PAR_NIVEAU = 8;
const THEMES_DE_JEU = ['mat', 'fourchette', 'clouage', 'gain'];
const POSITIONS_PAR_NIVEAU = 2;
/**
 * Les positions à jouer mesurent la tactique, qui s'enseigne aux niveaux 0 à 2 ; à partir du niveau 3, c'est de la
 * stratégie. L'échelle de niveauStockfish compte sur 6 positions : en ajouter la fausserait.
 */
const DERNIER_NIVEAU_DE_JEU = 2;

/** Niveaux interrogés par le test de connaissances : tous ceux qui ont un examen (un niveau en construction n'en a pas). */
export function niveauxDuTest(c: Catalogue): number[] {
  return c.niveaux.filter((n) => n.examen).map((n) => n.numero);
}

/** 8 exercices tirés au hasard (sans répétition) dans l'examen du niveau. */
export function questionsDuNiveau(c: Catalogue, niveau: number, hasard: () => number = Math.random): BlocExercice[] {
  const t = (c.niveaux.find((n) => n.numero === niveau)?.examen?.blocs ?? []).filter(estExercice);
  for (let i = t.length - 1; i > 0; i--) {
    const j = Math.floor(hasard() * (i + 1));
    [t[i], t[j]] = [t[j], t[i]];
  }
  return t.slice(0, QUESTIONS_PAR_NIVEAU);
}

export function niveauReussi(nbReussis: number, nbQuestions: number): boolean {
  return nbQuestions > 0 && nbReussis / nbQuestions >= SEUIL_REUSSITE - 1e-9;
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
  r: { niveauxValides: number[]; niveauStockfish: number },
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
    positionnement: { date: quand, niveauxValides: [...r.niveauxValides], niveauStockfish: r.niveauStockfish },
  };
}
