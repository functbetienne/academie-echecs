/*
 * Bilan des faiblesses : réussite par thème tactique, par type d'exercice et par module,
 * et séries « Retravailler » ciblées sur un module ou un thème.
 */
import { NOMS_THEMES, type Theme } from '../contenu/themes';
import { estExercice, type BlocExercice, type Catalogue, type Module } from '../contenu/types';
import { niveauDeDepart } from '../depart/depart';
import { echeance, PALIER_ACQUIS, palierDe } from '../progression/paliers';
import type { Progression } from '../progression/types';
import { cleEtape, etatModule } from '../progression/verrou';
import { revisables } from '../revision/revision';

export interface Stat {
  faits: number;
  reussis: number;
}
export type TypeExercice = 'qcm' | 'coup' | 'plan' | 'ouverture' | 'reperage';
export const NOMS_TYPES: Record<TypeExercice, string> = {
  qcm: 'Questions',
  coup: 'Trouver le coup',
  plan: 'Trouver un plan',
  ouverture: 'Lignes d’ouverture',
  reperage: 'Repérer les cases',
};

export interface Bilan {
  global: Stat & { acquis: number };
  parType: { type: TypeExercice; stat: Stat }[];
  parTheme: { theme: Theme; stat: Stat }[];
  modulesFragiles: { module: Module; rates: number; faits: number }[];
}

const THEMES_HORS_BILAN: Theme[] = ['ouverture', 'autre'];

function typeDe(b: BlocExercice): TypeExercice {
  if (b.type === 'qcm') return 'qcm';
  if (b.type === 'reperage') return 'reperage';
  if (b.type === 'plan') return 'plan';
  return b.moteur === 'ouverture' ? 'ouverture' : 'coup';
}

function themesDe(b: BlocExercice): Theme[] {
  return b.type === 'exercice-coup' ? (b.themes ?? []) : [];
}

const taux = (s: Stat) => s.reussis / s.faits;

export function calculerBilan(c: Catalogue, p: Progression): Bilan {
  const blocs = revisables(c);
  const global = { faits: 0, reussis: 0, acquis: 0 };
  const parType = new Map<TypeExercice, Stat>();
  const parTheme = new Map<Theme, Stat>();
  const ajouter = <K>(m: Map<K, Stat>, k: K, reussi: boolean) => {
    const s = m.get(k) ?? { faits: 0, reussis: 0 };
    s.faits++;
    if (reussi) s.reussis++;
    m.set(k, s);
  };
  for (const [id, r] of Object.entries(p.exercices ?? {})) {
    const b = blocs.get(id);
    if (!b) continue;
    global.faits++;
    if (r.reussi) global.reussis++;
    if (r.reussi && palierDe(r) >= PALIER_ACQUIS) global.acquis++;
    ajouter(parType, typeDe(b), r.reussi);
    for (const t of themesDe(b)) if (!THEMES_HORS_BILAN.includes(t)) ajouter(parTheme, t, r.reussi);
  }

  const ordreTypes = Object.keys(NOMS_TYPES) as TypeExercice[];
  const ordreThemes = Object.keys(NOMS_THEMES) as Theme[];
  const modulesFragiles = c.niveaux
    .flatMap((n) => n.modules)
    .map((module) => {
      const ids = idsDuModule(module);
      const res = ids.map((id) => p.exercices?.[id]).filter((r) => r !== undefined);
      return { module, faits: res.length, rates: res.filter((r) => !r.reussi).length };
    })
    .filter((m) => m.rates > 0)
    // Les plus de ratés d'abord ; à égalité, la plus forte proportion de ratés.
    .sort((a, b) => b.rates - a.rates || b.rates / b.faits - a.rates / a.faits)
    .slice(0, 5);

  return {
    global,
    parType: ordreTypes.filter((t) => parType.has(t)).map((type) => ({ type, stat: parType.get(type)! })),
    parTheme: [...parTheme]
      .map(([theme, stat]) => ({ theme, stat }))
      .sort((a, b) => taux(a.stat) - taux(b.stat) || ordreThemes.indexOf(a.theme) - ordreThemes.indexOf(b.theme)),
    modulesFragiles,
  };
}

function idsDuModule(m: Module): string[] {
  const ids: string[] = [];
  for (const e of m.etapes) if (e.id !== 'histoire') for (const b of e.blocs.filter(estExercice)) ids.push(b.id);
  for (const b of m.bonus) ids.push(b.id);
  return ids;
}

export type CibleRetravail = { module: string } | { theme: Theme };

/** En dessous, la série d'un thème va chercher un peu plus loin que les exercices déjà ouverts. */
const SERIE_MIN = 3;

/** Le niveau où en est l'élève : son départ (porte ou test), ou plus haut s'il y a déjà validé une étape. */
function niveauDeLEleve(c: Catalogue, p: Progression): number {
  const atteints = c.niveaux.flatMap(({ numero, modules }) => [
    ...(p.examens[String(numero)]?.validee ? [numero + 1] : []),
    ...(modules.some((m) => m.etapes.some((e) => p.etapes[cleEtape(m.id, e.id)]?.validee)) ? [numero] : []),
  ]);
  return Math.min(Math.max(niveauDeDepart(p), ...atteints), Math.max(...c.niveaux.map((n) => n.numero)));
}

/**
 * Les exercices d'un thème, du plus proche au plus lointain. Toujours : ceux déjà faits, les modules ouverts du niveau
 * de l'élève et les niveaux d'en dessous. S'il y en a trop peu : le reste de son niveau, puis les niveaux suivants, un par un.
 */
function exercicesDuTheme(c: Catalogue, p: Progression, theme: Theme, blocs: Map<string, BlocExercice>): BlocExercice[] {
  const eleve = niveauDeLEleve(c, p);
  const groupes = new Map<number, BlocExercice[]>();
  const base: BlocExercice[] = [];
  for (const { numero, modules } of [...c.niveaux].sort((a, b) => Math.abs(a.numero - eleve) - Math.abs(b.numero - eleve)))
    for (const m of modules) {
      const proche = numero < eleve || (numero === eleve && etatModule(c, p, m.id) !== 'verrouille');
      for (const id of idsDuModule(m)) {
        const b = blocs.get(id);
        if (!b || !themesDe(b).includes(theme)) continue;
        if (proche || p.exercices?.[id]) base.push(b);
        else groupes.set(numero, [...(groupes.get(numero) ?? []), b]);
      }
    }
  for (const numero of [...groupes.keys()].sort((a, b) => a - b)) {
    if (base.length >= SERIE_MIN) break;
    base.push(...groupes.get(numero)!);
  }
  return base;
}

/**
 * Série ciblée : les ratés, puis les réussites encore fragiles (palier 1 ou 2), puis les exercices
 * jamais faits, puis les autres (les plus proches de leur échéance d'abord). Pour un thème, au niveau de l'élève.
 */
export function serieRetravail(c: Catalogue, p: Progression, cible: CibleRetravail, maintenant: Date, n = 10): BlocExercice[] {
  const blocs = revisables(c);
  const candidats =
    'theme' in cible
      ? exercicesDuTheme(c, p, cible.theme, blocs)
      : c.niveaux
          .flatMap((niv) => niv.modules)
          .filter((m) => m.id === cible.module)
          .flatMap(idsDuModule)
          .map((id) => blocs.get(id))
          .filter((b): b is BlocExercice => b !== undefined);

  const rang = (b: BlocExercice): number => {
    const r = p.exercices?.[b.id];
    if (!r) return 2;
    if (!r.reussi) return 0;
    return palierDe(r) < PALIER_ACQUIS ? 1 : 3;
  };
  const proche = (b: BlocExercice) => {
    const r = p.exercices?.[b.id];
    return r ? echeance(r).getTime() - maintenant.getTime() : 0;
  };
  return candidats
    .map((b, i) => ({ b, i }))
    .sort((x, y) => rang(x.b) - rang(y.b) || (rang(x.b) === 3 ? proche(x.b) - proche(y.b) : x.i - y.i))
    .slice(0, n)
    .map((x) => x.b);
}
