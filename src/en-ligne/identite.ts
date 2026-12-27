/*
 * Identité du testeur dans la version en ligne : pseudo et jeton gardés par le navigateur,
 * ajoutés à chaque appel /api/ (voir src/en-ligne/api.ts).
 */

import { lireCache } from '../progression/stockage';

/** Vrai dans le build en ligne (VITE_EN_LIGNE=1) ; le mode local (serveur.py) ne change pas. */
export const EN_LIGNE: boolean = import.meta.env.VITE_EN_LIGNE === '1';

export interface Identite {
  pseudo: string;
  jeton: string;
}

const CLE = 'academie.identite';

export function lireIdentite(cache: Pick<Storage, 'getItem'>): Identite | null {
  try {
    const v = JSON.parse(cache.getItem(CLE) ?? 'null') as Partial<Identite> | null;
    return v && typeof v.pseudo === 'string' && typeof v.jeton === 'string' ? { pseudo: v.pseudo, jeton: v.jeton } : null;
  } catch {
    return null;
  }
}

export function enregistrerIdentite(cache: Pick<Storage, 'setItem'>, i: Identite): void {
  cache.setItem(CLE, JSON.stringify(i));
}

export function fetchIdentifie(f: typeof fetch, i: Identite): typeof fetch {
  return (url, init) => {
    if (!String(url).startsWith('/api/')) return f(url, init);
    const headers = new Headers(init?.headers);
    headers.set('Authorization', `Pseudo ${encodeURIComponent(i.pseudo)}:${i.jeton}`);
    return f(url, { ...init, headers });
  };
}

export async function reserverPseudo(
  f: typeof fetch,
  pseudo: string,
): Promise<{ ok: true; identite: Identite } | { ok: false; erreur: 'invalide' | 'pris' | 'trop' | 'reseau' }> {
  try {
    const r = await f('/api/pseudo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pseudo }) });
    if (r.status === 201) {
      const j = (await r.json()) as Identite;
      return { ok: true, identite: { pseudo: j.pseudo, jeton: j.jeton } };
    }
    if (r.status === 409) return { ok: false, erreur: 'pris' };
    if (r.status === 400) return { ok: false, erreur: 'invalide' };
    if (r.status === 429) return { ok: false, erreur: 'trop' };
    return { ok: false, erreur: 'reseau' };
  } catch {
    return { ok: false, erreur: 'reseau' };
  }
}

/** Le serveur reconnaît-il encore ce pseudo et ce jeton (pseudo libéré, données effacées ailleurs) ? */
export async function verifierIdentite(f: typeof fetch, i: Identite): Promise<'ok' | 'refuse' | 'reseau'> {
  try {
    const r = await fetchIdentifie(f, i)('/api/progression');
    if (r.status === 401) return 'refuse';
    return r.ok || r.status === 404 ? 'ok' : 'reseau';
  } catch {
    return 'reseau';
  }
}

/** Ce navigateur garde-t-il une progression que l'élève regretterait ? */
export function progressionGardee(cache: Pick<Storage, 'getItem'>): boolean {
  const p = lireCache(cache);
  return !!p && [p.etapes, p.examens, p.exercices, p.parties, p.vraiesParties].some((x) => x && Object.keys(x).length > 0);
}

/** Ce que ce navigateur garde pour un testeur ; les réglages (thème, Stockfish…) restent. */
const CLES_DU_TESTEUR = [CLE, 'academie.progression', 'academie.retours-en-attente', 'academie.partie-brouillon', 'academie.pseudo-parties', 'academie.nouveautes-vues'];

/**
 * Droit à l'effacement : le serveur efface pseudo, progression et retours, puis ce navigateur oublie le testeur.
 * Un pseudo déjà inconnu du serveur (401) n'a plus rien là-bas : on efface quand même ici.
 */
export async function effacerMesDonnees(
  f: typeof fetch,
  i: Identite,
  cache: Pick<Storage, 'removeItem'>,
): Promise<'ok' | 'reseau'> {
  try {
    const r = await fetchIdentifie(f, i)('/api/moi', { method: 'DELETE' });
    if (!r.ok && r.status !== 401) return 'reseau';
  } catch {
    return 'reseau';
  }
  for (const k of CLES_DU_TESTEUR) cache.removeItem(k);
  return 'ok';
}
