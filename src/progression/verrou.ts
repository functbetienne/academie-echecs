/*
 * Règles du verrou strict (spec §5.3) :
 * 1. Tous les niveaux sont ouverts dès le départ : l'élève choisit où commencer. Niveau validé ssi son examen l'est.
 *    Le parcours conseillé (prochaineEtape) suit les niveaux dans l'ordre, à partir du niveau de départ.
 * 2. Module validé ssi son étape « evaluation » est validée, ou l'examen de son niveau l'est.
 * 3. Dans un niveau ouvert, le premier module est ouvert ; le suivant s'ouvre quand le précédent est validé.
 *    Exception (ordre libre, niveau.yaml) : tous les modules d'un niveau ouvert sont ouverts.
 * 4. Dans un module ouvert, la première étape est ouverte ; une étape s'ouvre quand la précédente est validée.
 *    Exception (validation directe) : l'évaluation d'un module ouvert est toujours ouverte.
 * 5. L'examen d'un niveau est toujours ouvert (test d'entrée).
 * 6. Ce qui est validé le reste, même si le contenu change ; les étapes d'un module validé sont accessibles.
 *    Les clés inconnues du catalogue sont ignorées.
 *    Une étape de leçon finie est validée, quel que soit le score ; l'Évaluation et l'examen demandent 80 %.
 * 7. Une tentative garde le meilleur score ; « validee » ne redevient jamais faux.
 */
import { niveauDeDepart } from '../depart/depart';
import type { Catalogue, IdEtape, Module, Niveau } from '../contenu/types';
import { apresEssai } from './paliers';
import { estReussi } from './score';
import type { Etat, Progression, Resultat } from './types';

export type { Etat, Progression, Resultat } from './types';

export function progressionVide(): Progression {
  return { version: 1, majLe: new Date(0).toISOString(), etapes: {}, examens: {}, tempsParJour: {}, exercices: {}, rappelsVus: [] };
}

export const cleEtape = (moduleId: string, etape: IdEtape) => `${moduleId}/${etape}`;

function trouverModule(c: Catalogue, moduleId: string): { niveau: Niveau; module: Module; index: number } | null {
  for (const niveau of c.niveaux) {
    const index = niveau.modules.findIndex((m) => m.id === moduleId);
    if (index >= 0) return { niveau, module: niveau.modules[index], index };
  }
  return null;
}

function examenValide(p: Progression, niveau: number): boolean {
  return p.examens[String(niveau)]?.validee === true;
}

export function etatNiveau(c: Catalogue, p: Progression, niveau: number): Etat {
  if (examenValide(p, niveau)) return 'valide';
  return c.niveaux.some((n) => n.numero === niveau) ? 'ouvert' : 'verrouille';
}

export function etatExamen(c: Catalogue, p: Progression, niveau: number): Etat {
  if (examenValide(p, niveau)) return 'valide';
  if (!c.niveaux.find((n) => n.numero === niveau)?.examen) return 'verrouille';
  return etatNiveau(c, p, niveau) === 'verrouille' ? 'verrouille' : 'ouvert';
}

function moduleValide(p: Progression, m: Module): boolean {
  return p.etapes[cleEtape(m.id, 'evaluation')]?.validee === true || examenValide(p, m.niveau);
}

export function etatModule(c: Catalogue, p: Progression, moduleId: string): Etat {
  const t = trouverModule(c, moduleId);
  if (!t) return 'verrouille';
  if (moduleValide(p, t.module)) return 'valide';
  if (etatNiveau(c, p, t.niveau.numero) === 'verrouille') return 'verrouille';
  if (t.index === 0 || t.niveau.ordreLibre) return 'ouvert';
  return moduleValide(p, t.niveau.modules[t.index - 1]) ? 'ouvert' : 'verrouille';
}

export function etatEtape(c: Catalogue, p: Progression, moduleId: string, etape: IdEtape): Etat {
  const t = trouverModule(c, moduleId);
  if (!t) return 'verrouille';
  const rang = t.module.etapes.findIndex((e) => e.id === etape);
  if (rang < 0) return 'verrouille';
  const em = etatModule(c, p, moduleId);
  if (em === 'valide' || p.etapes[cleEtape(moduleId, etape)]?.validee) return 'valide';
  if (em === 'verrouille') return 'verrouille';
  if (rang === 0 || etape === 'evaluation') return 'ouvert';
  const precedente = t.module.etapes[rang - 1].id;
  return p.etapes[cleEtape(moduleId, precedente)]?.validee ? 'ouvert' : 'verrouille';
}

export function enregistrerTentative(
  p: Progression,
  cle: { moduleId: string; etape: IdEtape } | { niveau: number },
  score: number,
  maintenant: Date,
): Progression {
  const quand = maintenant.toISOString();
  // Une étape de leçon est validée dès qu'elle est finie : tous ses exercices sont alors résolus.
  const acquise = ('etape' in cle && cle.etape !== 'evaluation') || estReussi(score);
  const maj = (ancien: Resultat | undefined): Resultat => ({
    validee: (ancien?.validee ?? false) || acquise,
    meilleurScore: Math.max(ancien?.meilleurScore ?? 0, score),
    tentatives: (ancien?.tentatives ?? 0) + 1,
    derniere: quand,
  });
  if ('niveau' in cle) {
    const k = String(cle.niveau);
    return { ...p, majLe: quand, examens: { ...p.examens, [k]: maj(p.examens[k]) } };
  }
  const k = cleEtape(cle.moduleId, cle.etape);
  return { ...p, majLe: quand, etapes: { ...p.etapes, [k]: maj(p.etapes[k]) } };
}

/** Le parcours conseillé : à partir du niveau de départ, puis les niveaux d'avant qui ne sont pas validés. */
export function prochaineEtape(
  c: Catalogue,
  p: Progression,
): { moduleId: string; etape: IdEtape } | { examen: number } | null {
  const depart = niveauDeDepart(p);
  const niveaux = [...c.niveaux.filter((n) => n.numero >= depart), ...c.niveaux.filter((n) => n.numero < depart)];
  for (const niveau of niveaux) {
    const en = etatNiveau(c, p, niveau.numero);
    if (en === 'valide') continue;
    if (en === 'verrouille') return null;
    for (const m of niveau.modules) {
      if (etatModule(c, p, m.id) !== 'ouvert') continue;
      for (const e of m.etapes) {
        if (etatEtape(c, p, m.id, e.id) === 'ouvert') return { moduleId: m.id, etape: e.id };
      }
    }
    if (!niveau.examen) return null;
    return { examen: niveau.numero };
  }
  return null;
}

/** Note un essai d'exercice (réussi du premier coup, sans indice) et met à jour son palier de révision. */
export function enregistrerExercice(p: Progression, idExercice: string, reussi: boolean, maintenant: Date, enRevision = false): Progression {
  const essai = apresEssai(p.exercices?.[idExercice], reussi, maintenant);
  if (!essai) return p;
  const nouveau = enRevision ? { ...essai, revu: true as const } : essai;
  return { ...p, majLe: nouveau.derniere, exercices: { ...(p.exercices ?? {}), [idExercice]: nouveau } };
}

/** Note que le rappel d'un module a été montré. */
export function marquerRappelVu(p: Progression, moduleId: string, maintenant: Date): Progression {
  const vus = p.rappelsVus ?? [];
  return { ...p, majLe: maintenant.toISOString(), rappelsVus: vus.includes(moduleId) ? vus : [...vus, moduleId] };
}

/** Ajoute l'ouverture au répertoire, ou l'en retire. */
export function basculerRepertoire(p: Progression, moduleId: string, maintenant: Date): Progression {
  const r = p.repertoire ?? [];
  const date = maintenant.toISOString();
  return { ...p, majLe: date, repertoireMajLe: date, repertoire: r.includes(moduleId) ? r.filter((x) => x !== moduleId) : [...r, moduleId] };
}
