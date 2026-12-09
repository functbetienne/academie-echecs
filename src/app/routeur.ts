import { ORDRE_ETAPES, type IdEtape } from '../contenu/types';

export type Route =
  | { vue: 'carte' }
  | { vue: 'etape'; moduleId: string; etape: IdEtape }
  | { vue: 'examen'; niveau: number }
  | { vue: 'bonus'; moduleId: string }
  | { vue: 'rappel'; moduleId: string; etape?: IdEtape }
  | { vue: 'entrainement' }
  | { vue: 'revision' };

export function analyserRoute(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  if (parts[0] === 'module' && parts.length === 3 && (ORDRE_ETAPES as string[]).includes(parts[2]))
    return { vue: 'etape', moduleId: parts[1], etape: parts[2] as IdEtape };
  if (parts[0] === 'entrainement' && parts.length === 1) return { vue: 'entrainement' };
  if (parts[0] === 'revision' && parts.length === 1) return { vue: 'revision' };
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
    case 'rappel':
      return `#/rappel/${encodeURIComponent(r.moduleId)}${r.etape ? `/${r.etape}` : ''}`;
  }
}
