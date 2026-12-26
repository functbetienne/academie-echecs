// Ce que l'accueil et la page d'un niveau affichent : calculs purs, sans DOM.
import type { Route } from '../app/routeur';
import type { Catalogue, Module, Niveau } from '../contenu/types';
import type { Progression } from '../progression/types';
import { etatEtape, etatModule, etatNiveau, prochaineEtape } from '../progression/verrou';

export interface ResumeNiveau {
  modules: number;
  modulesFaits: number;
  etapes: number;
  etapesFaites: number;
  etat: 'termine' | 'en-cours' | 'a-decouvrir';
}

/** Libellé lisible de la prochaine étape du parcours. */
export function libelleProchaine(c: Catalogue, p: Progression): { titre: string; route: Route } | null {
  const suivante = prochaineEtape(c, p);
  if (!suivante) return null;
  if ('examen' in suivante) {
    const n = c.niveaux.find((x) => x.numero === suivante.examen)!;
    return { titre: `Examen de passage — ${n.titre}`, route: { vue: 'examen', niveau: suivante.examen } };
  }
  for (const n of c.niveaux) {
    const m = n.modules.find((x) => x.id === suivante.moduleId);
    if (m) {
      const e = m.etapes.find((x) => x.id === suivante.etape)!;
      return {
        titre: `${m.titre} — ${e.titre}`,
        route: { vue: 'etape', moduleId: m.id, etape: e.id },
      };
    }
  }
  return null;
}

/** Comme `libelleProchaine`, mais dans ce niveau seulement ; `null` s'il n'y reste rien à faire. */
export function prochaineDuNiveau(c: Catalogue, p: Progression, numero: number): { titre: string; route: Route } | null {
  return libelleProchaine({ ...c, niveaux: c.niveaux.filter((n) => n.numero === numero) }, p);
}

/** « Continuer » en fin de leçon : d'abord la suite du même niveau, puis celle du parcours. */
export function suiteApres(c: Catalogue, p: Progression, numero: number): { titre: string; route: Route } | null {
  return prochaineDuNiveau(c, p, numero) ?? libelleProchaine(c, p);
}

export function resumeNiveau(c: Catalogue, p: Progression, numero: number): ResumeNiveau {
  const modules = c.niveaux.find((n) => n.numero === numero)?.modules ?? [];
  const etapes = modules.flatMap((m) => m.etapes.map((e) => etatEtape(c, p, m.id, e.id)));
  const etapesFaites = etapes.filter((e) => e === 'valide').length;
  return {
    modules: modules.length,
    modulesFaits: modules.filter((m) => etatModule(c, p, m.id) === 'valide').length,
    etapes: etapes.length,
    etapesFaites,
    etat: etatNiveau(c, p, numero) === 'valide' ? 'termine' : etapesFaites ? 'en-cours' : 'a-decouvrir',
  };
}

/** Le niveau auquel appartient une page, s'il y en a un. */
export function niveauDe(c: Catalogue, r: Route): number | undefined {
  if ('niveau' in r) return r.niveau;
  if ('moduleId' in r) return c.niveaux.find((n) => n.modules.some((m) => m.id === r.moduleId))?.numero;
  return undefined;
}

/** Les modules d'un niveau, réunis sous leurs titres (une seule liste sans titre si le niveau n'en a pas). */
export function groupesDe(n: Niveau): { titre?: string; modules: Module[] }[] {
  if (!n.groupes) return [{ modules: n.modules }];
  return n.groupes.map((g) => ({ titre: g.titre, modules: g.modules.flatMap((id) => n.modules.find((m) => m.id === id) ?? []) }));
}

/** « 1 module », « 0 module », « 32 modules ». */
export const nombre = (n: number, mot: string) => `${n} ${mot}${n > 1 ? 's' : ''}`;

/** Fin de leçon : « Retour au niveau 2 », « Retour à l’accueil »… */
export const retourVers = (page: string) => (page === 'Accueil' ? 'Retour à l’accueil' : `Retour au ${page.toLowerCase()}`);
