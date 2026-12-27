import type { CibleRetravail } from '../bilan/bilan';
import { NOMS_THEMES, type Theme } from '../contenu/themes';
import { ORDRE_ETAPES, type IdEtape } from '../contenu/types';

/** `partie` d'une série : la vraie partie d'où vient l'élève, ou « carnet » ; il y revient en sortant. */
export type Route =
  | { vue: 'carte' }
  | { vue: 'niveau'; niveau: number }
  | { vue: 'etape'; moduleId: string; etape: IdEtape }
  | { vue: 'examen'; niveau: number }
  | { vue: 'bonus'; moduleId: string }
  | { vue: 'rappel'; moduleId: string; etape?: IdEtape }
  | { vue: 'entrainement' }
  | { vue: 'revision' }
  | { vue: 'plans' }
  | { vue: 'bilan' }
  | { vue: 'aveugle' }
  | { vue: 'jouer'; partie?: string }
  | { vue: 'parties'; partie?: string }
  | { vue: 'repertoire' }
  | { vue: 'apparence' }
  | { vue: 'bienvenue' }
  | { vue: 'positionnement' }
  | { vue: 'reglage' }
  | { vue: 'licences' }
  | { vue: 'confidentialite' }
  | { vue: 'presentation' }
  | { vue: 'retravail'; cible: CibleRetravail; partie?: string };

export function analyserRoute(hash: string): Route {
  let parts: string[];
  try {
    parts = hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  } catch {
    return { vue: 'carte' }; // adresse abîmée (« %E0%A4%A »)
  }
  if (parts[0] === 'module' && parts.length === 3 && (ORDRE_ETAPES as string[]).includes(parts[2]))
    return { vue: 'etape', moduleId: parts[1], etape: parts[2] as IdEtape };
  if (parts[0] === 'entrainement' && parts.length === 1) return { vue: 'entrainement' };
  if (parts[0] === 'revision' && parts.length === 1) return { vue: 'revision' };
  if (parts[0] === 'plans' && parts.length === 1) return { vue: 'plans' };
  if (parts[0] === 'bilan' && parts.length === 1) return { vue: 'bilan' };
  if (parts[0] === 'aveugle' && parts.length === 1) return { vue: 'aveugle' };
  if (parts[0] === 'jouer' && parts.length === 1) return { vue: 'jouer' };
  if (parts[0] === 'jouer' && parts.length === 2 && /^[a-z0-9-]+$/.test(parts[1])) return { vue: 'jouer', partie: parts[1] };
  if (parts[0] === 'parties' && parts.length === 1) return { vue: 'parties' };
  if (parts[0] === 'parties' && parts.length === 2 && /^[a-z0-9]+$/.test(parts[1])) return { vue: 'parties', partie: parts[1] };
  if (parts[0] === 'repertoire' && parts.length === 1) return { vue: 'repertoire' };
  if (parts[0] === 'apparence' && parts.length === 1) return { vue: 'apparence' };
  if (parts[0] === 'positionnement' && parts.length === 1) return { vue: 'positionnement' };
  if (parts[0] === 'bienvenue' && parts.length === 1) return { vue: 'bienvenue' };
  if (parts[0] === 'reglage' && parts.length === 1) return { vue: 'reglage' };
  if (parts[0] === 'licences' && parts.length === 1) return { vue: 'licences' };
  if (parts[0] === 'confidentialite' && parts.length === 1) return { vue: 'confidentialite' };
  if (parts[0] === 'presentation' && parts.length === 1) return { vue: 'presentation' };
  if (parts[0] === 'retravail' && parts.length === 3 && parts[2]) {
    if (parts[1] === 'module') return { vue: 'retravail', cible: { module: parts[2] } };
    if (parts[1] === 'theme' && parts[2] in NOMS_THEMES) return { vue: 'retravail', cible: { theme: parts[2] as Theme } };
  }
  if (parts[0] === 'retravail' && parts.length === 4 && parts[1] === 'theme' && parts[2] in NOMS_THEMES && /^[a-z0-9]+$/.test(parts[3]))
    return { vue: 'retravail', cible: { theme: parts[2] as Theme }, partie: parts[3] };
  if (parts[0] === 'niveau' && parts.length === 2 && /^\d+$/.test(parts[1])) return { vue: 'niveau', niveau: Number(parts[1]) };
  if (parts[0] === 'examen' && parts.length === 2 && /^\d+$/.test(parts[1])) return { vue: 'examen', niveau: Number(parts[1]) };
  if (parts[0] === 'bonus' && parts.length === 2 && parts[1]) return { vue: 'bonus', moduleId: parts[1] };
  if (parts[0] === 'rappel' && (parts.length === 2 || parts.length === 3) && parts[1]) {
    const etape = parts[2];
    return etape && (ORDRE_ETAPES as string[]).includes(etape)
      ? { vue: 'rappel', moduleId: parts[1], etape: etape as IdEtape }
      : { vue: 'rappel', moduleId: parts[1] };
  }
  return { vue: 'carte' };
}

export function versHash(r: Route): string {
  switch (r.vue) {
    case 'carte':
      return '#/';
    case 'niveau':
      return `#/niveau/${r.niveau}`;
    case 'etape':
      return `#/module/${encodeURIComponent(r.moduleId)}/${r.etape}`;
    case 'examen':
      return `#/examen/${r.niveau}`;
    case 'bonus':
      return `#/bonus/${encodeURIComponent(r.moduleId)}`;
    case 'entrainement':
      return '#/entrainement';
    case 'revision':
      return '#/revision';
    case 'plans':
      return '#/plans';
    case 'bilan':
      return '#/bilan';
    case 'aveugle':
      return '#/aveugle';
    case 'jouer':
      return r.partie ? `#/jouer/${r.partie}` : '#/jouer';
    case 'parties':
      return r.partie ? `#/parties/${r.partie}` : '#/parties';
    case 'repertoire':
      return '#/repertoire';
    case 'apparence':
      return '#/apparence';
    case 'positionnement':
      return '#/positionnement';
    case 'bienvenue':
      return '#/bienvenue';
    case 'reglage':
      return '#/reglage';
    case 'licences':
      return '#/licences';
    case 'confidentialite':
      return '#/confidentialite';
    case 'presentation':
      return '#/presentation';
    case 'retravail':
      return 'module' in r.cible ? `#/retravail/module/${encodeURIComponent(r.cible.module)}` : `#/retravail/theme/${r.cible.theme}${r.partie ? `/${r.partie}` : ''}`;
    case 'rappel':
      return `#/rappel/${encodeURIComponent(r.moduleId)}${r.etape ? `/${r.etape}` : ''}`;
  }
}
