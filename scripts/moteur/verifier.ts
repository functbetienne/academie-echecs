/**
 * Vérifie tout le catalogue avec un moteur (spec §8 bis) : coups attendus des exercices
 * et évaluations annoncées. Les analyses sont mises en cache par position.
 */
import { Chess } from 'chess.js';
import type { Bloc, Catalogue, ExerciceCoup, Position } from '../../src/contenu/types';
import { MULTIPV_PLAN, PROFONDEUR_PLAN, verifierPlans } from './plans';
import { enCentipions, verifierCoupsAttendus, verifierCoupsOuverture, verifierEval, type Ligne, type Score } from './regles';

export type Analyseur = (
  fen: string,
  o: { profondeur: number; multipv: number; coups?: string[] },
) => Promise<Ligne[]>;
export interface Cache {
  [cle: string]: Ligne[];
}
export interface Probleme {
  ou: string;
  id?: string;
  fen: string;
  raison: string;
}

const PROFONDEUR = 18;
const MULTIPV = 5;

export async function verifierCatalogue(
  c: Catalogue,
  analyser: Analyseur,
  cache: Cache,
): Promise<{ problemes: Probleme[]; cache: Cache; analyses: number }> {
  const problemes: Probleme[] = [];
  const utilise: Cache = {};
  let analyses = 0;

  const analyse = async (fen: string, multipv: number, coups: string[] = [], profondeur = PROFONDEUR): Promise<Ligne[]> => {
    const cle = `${fen}|p${profondeur}|m${multipv}|${coups.join(',') || '*'}`;
    if (!(cle in utilise)) {
      if (cle in cache) utilise[cle] = cache[cle];
      else {
        analyses++;
        utilise[cle] = await analyser(fen, { profondeur, multipv, ...(coups.length ? { coups } : {}) });
      }
    }
    return utilise[cle];
  };

  const verifierExercice = async (ou: string, ex: ExerciceCoup) => {
    if (ex.moteur === 'libre') return;
    // Préfixes (demi-coups pairs = au trait de l'élève) → coups acceptés à cet endroit.
    const parPrefixe = new Map<string, { prefixe: string[]; acceptes: Set<string> }>();
    for (const ligne of ex.lignes)
      for (let i = 0; i < ligne.length; i += 2) {
        const prefixe = ligne.slice(0, i);
        const cle = prefixe.join(' ');
        if (!parPrefixe.has(cle)) parPrefixe.set(cle, { prefixe, acceptes: new Set() });
        parPrefixe.get(cle)!.acceptes.add(ligne[i]);
      }

    for (const { prefixe, acceptes } of parPrefixe.values()) {
      const jeu = new Chess(ex.fen);
      for (const u of prefixe) jeu.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
      const fen = jeu.fen();
      const meilleures = await analyse(fen, MULTIPV);
      if (!meilleures.length) {
        // La position a forcément des coups légaux : une analyse vide est une panne du moteur.
        problemes.push({ ou, id: ex.id, fen, raison: "Stockfish n'a renvoyé aucune analyse pour cette position." });
        continue;
      }
      const attendus = new Map<string, Score>();
      const dediees: Ligne[] = [];
      for (const coup of acceptes) {
        let l = meilleures.find((x) => x.coup === coup);
        if (!l) {
          l = (await analyse(fen, 1, [coup]))[0];
          if (l) dediees.push(l);
        }
        if (l) attendus.set(coup, l.score);
        else problemes.push({ ou, id: ex.id, fen, raison: `Stockfish n'a donné aucun score pour le coup attendu ${coup}.` });
      }
      // Une recherche restreinte peut, à profondeur égale, trouver mieux que le MultiPV : on trie l'ensemble.
      const toutes = [...meilleures, ...dediees].sort((a, b) => enCentipions(b.score) - enCentipions(a.score));
      const regle = ex.moteur === 'ouverture' || ex.moteur === 'plan' ? verifierCoupsOuverture : verifierCoupsAttendus;
      for (const raison of regle(toutes, attendus)) problemes.push({ ou, id: ex.id, fen, raison });
    }
  };

  const verifierPosition = async (ou: string, id: string | undefined, p: Position) => {
    if (!p.eval) return;
    const jeu = new Chess(p.fen);
    const etat = jeu.isCheckmate() ? 'mat' : jeu.isStalemate() ? 'pat' : 'normal';
    const score = etat === 'normal' ? ((await analyse(p.fen, 1))[0]?.score ?? null) : null;
    const raison = verifierEval(p.eval, score, jeu.turn(), etat);
    if (raison) problemes.push({ ou, ...(id ? { id } : {}), fen: p.fen, raison });
  };

  const verifierBlocs = async (ou: string, blocs: Bloc[]) => {
    for (const b of blocs) {
      if (b.type === 'exercice-coup') await verifierExercice(ou, b);
      else if ((b.type === 'texte' || b.type === 'qcm') && b.position) await verifierPosition(ou, b.type === 'qcm' ? b.id : undefined, b.position);
    }
  };

  for (const n of c.niveaux) {
    for (const m of n.modules) {
      for (const e of m.etapes) await verifierBlocs(`${m.id} › ${e.id}`, e.blocs);
      await verifierBlocs(`${m.id} › bonus`, m.bonus);
      await verifierBlocs(`${m.id} › a-retenir`, m.aRetenir ?? []);
    }
    for (const b of n.plans ?? []) {
      const lignes = await analyse(b.fen, MULTIPV_PLAN, [], PROFONDEUR_PLAN);
      for (const raison of verifierPlans(b, lignes)) problemes.push({ ou: `${b.moduleId} › plan`, id: b.id, fen: b.fen, raison });
    }
    if (n.examen) await verifierBlocs(`examen ${n.numero}`, n.examen.blocs);
  }

  // Une analyse vide n'est jamais attendue (positions sans coup légal non analysées) : on ne la garde pas.
  const cacheUtile = Object.fromEntries(Object.entries(utilise).filter(([, v]) => v.length));
  return { problemes, cache: cacheUtile, analyses };
}
