import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { creerStockage } from '../../src/progression/stockage';
import { progressionVide } from '../../src/progression/verrou';
import type { Progression } from '../../src/progression/types';

function prog(majLe: string, marque = 'x'): Progression {
  return { ...progressionVide(), majLe, tempsParJour: { [marque]: 1 } };
}

function fauxCache(initial?: Progression) {
  const donnees = new Map<string, string>();
  if (initial) donnees.set('academie.progression', JSON.stringify(initial));
  return { getItem: (k: string) => donnees.get(k) ?? null, setItem: (k: string, v: string) => void donnees.set(k, v), donnees };
}

type Rep = { status: number; corps?: unknown } | 'erreur';
function fauxFetch(reponses: Rep[]) {
  const appels: { methode: string; corps?: string }[] = [];
  const f = vi.fn(async (_url: string, init?: RequestInit) => {
    appels.push({ methode: init?.method ?? 'GET', corps: init?.body as string | undefined });
    const r = reponses.length > 1 ? reponses.shift()! : reponses[0];
    if (r === 'erreur') throw new TypeError('réseau');
    return new Response(r.corps === undefined ? null : JSON.stringify(r.corps), { status: r.status });
  });
  return { f: f as unknown as typeof fetch, appels };
}

describe('stockage', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('charger sans sauvegarde renvoie une progression vide', async () => {
    const { f } = fauxFetch([{ status: 404 }]);
    const s = creerStockage({ fetch: f, cache: fauxCache() });
    expect(await s.charger()).toEqual(progressionVide());
    expect(s.etat()).toBe('synchronise');
  });

  it('charger choisit la version la plus récente entre serveur et cache', async () => {
    const serveur = prog('2026-12-05T10:00:00.000Z', 'serveur');
    const cache = prog('2026-12-05T11:00:00.000Z', 'cache');
    const { f } = fauxFetch([{ status: 200, corps: serveur }]);
    expect(await creerStockage({ fetch: f, cache: fauxCache(cache) }).charger()).toEqual(cache);
    const { f: f2 } = fauxFetch([{ status: 200, corps: cache }]);
    expect(await creerStockage({ fetch: f2, cache: fauxCache(serveur) }).charger()).toEqual(cache);
  });

  it('serveur injoignable : renvoie le cache et état hors-ligne', async () => {
    const cache = prog('2026-12-05T11:00:00.000Z', 'cache');
    const { f } = fauxFetch(['erreur']);
    const s = creerStockage({ fetch: f, cache: fauxCache(cache) });
    expect(await s.charger()).toEqual(cache);
    expect(s.etat()).toBe('hors-ligne');
  });

  it('enregistrer regroupe deux appels rapprochés en un seul PUT', async () => {
    const { f, appels } = fauxFetch([{ status: 204 }]);
    const s = creerStockage({ fetch: f, cache: fauxCache() });
    s.enregistrer(prog('2026-12-05T10:00:00.000Z', 'a'));
    s.enregistrer(prog('2026-12-05T10:00:01.000Z', 'b'));
    expect(s.etat()).toBe('en-attente');
    await vi.advanceTimersByTimeAsync(1000);
    const puts = appels.filter((a) => a.methode === 'PUT');
    expect(puts.length).toBe(1);
    expect(JSON.parse(puts[0].corps!).tempsParJour).toEqual({ b: 1 });
    expect(s.etat()).toBe('synchronise');
  });

  it('échec du PUT : cache écrit, état hors-ligne, nouvel essai réussi après 10 s', async () => {
    const cache = fauxCache();
    const { f, appels } = fauxFetch(['erreur', { status: 204 }]);
    const s = creerStockage({ fetch: f, cache });
    const etats: string[] = [];
    s.surChangementEtat((e) => etats.push(e));
    const p = prog('2026-12-05T10:00:00.000Z', 'a');
    s.enregistrer(p);
    expect(JSON.parse(cache.donnees.get('academie.progression')!)).toEqual(p);
    await vi.advanceTimersByTimeAsync(1000);
    expect(s.etat()).toBe('hors-ligne');
    await vi.advanceTimersByTimeAsync(10000);
    expect(appels.filter((a) => a.methode === 'PUT').length).toBe(2);
    expect(s.etat()).toBe('synchronise');
    expect(etats).toEqual(['en-attente', 'hors-ligne', 'synchronise']);
  });
});
