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

  it('charger réunit serveur et cache (rien n\'est perdu, majLe le plus récent)', async () => {
    const serveur = prog('2026-12-05T10:00:00.000Z', 'serveur');
    const cache = prog('2026-12-05T11:00:00.000Z', 'cache');
    const attendu = { ...cache, tempsParJour: { serveur: 1, cache: 1 } };
    const { f } = fauxFetch([{ status: 200, corps: serveur }]);
    expect(await creerStockage({ fetch: f, cache: fauxCache(cache) }).charger()).toEqual(attendu);
    const { f: f2 } = fauxFetch([{ status: 200, corps: cache }]);
    expect(await creerStockage({ fetch: f2, cache: fauxCache(serveur) }).charger()).toEqual(attendu);
  });

  it('un seul PUT à la fois : le suivant attend la fin du précédent', async () => {
    let liberer!: () => void;
    const appels: string[] = [];
    const f = vi.fn(async (_u: string, init?: RequestInit) => {
      appels.push(JSON.parse(init!.body as string).majLe);
      if (appels.length === 1) await new Promise<void>((r) => (liberer = r));
      return new Response(null, { status: 204 });
    }) as unknown as typeof fetch;
    const s = creerStockage({ fetch: f, cache: fauxCache() });
    s.enregistrer(prog('a'));
    await vi.advanceTimersByTimeAsync(1000);
    s.enregistrer(prog('b'));
    await vi.advanceTimersByTimeAsync(3000);
    expect(appels).toEqual(['a']);
    liberer();
    await vi.advanceTimersByTimeAsync(1000);
    expect(appels).toEqual(['a', 'b']);
    expect(s.etat()).toBe('synchronise');
  });

  it('charger fusionne cache et serveur : le temps étudié hors ligne n\'est pas perdu', async () => {
    const serveur = { ...prog('2026-12-05T10:00:00.000Z', 'serveur'), tempsParJour: { '2026-12-05': 600 } };
    const cache = { ...prog('2026-12-05T10:00:00.000Z', 'cache'), tempsParJour: { '2026-12-05': 900 } };
    const { f, appels } = fauxFetch([{ status: 200, corps: serveur }]);
    const p = await creerStockage({ fetch: f, cache: fauxCache(cache) }).charger();
    expect(p.tempsParJour).toEqual({ '2026-12-05': 900 });
    await vi.advanceTimersByTimeAsync(1000);
    expect(appels.filter((a) => a.methode === 'PUT').length).toBe(1);
  });

  it('progression refusée pour de bon (413) : pas de nouvel essai toutes les 10 s', async () => {
    const { f, appels } = fauxFetch([{ status: 404 }, { status: 413 }]);
    const s = creerStockage({ fetch: f, cache: fauxCache() });
    await s.charger();
    s.enregistrer(prog('2026-12-05T12:00:00.000Z'));
    await vi.advanceTimersByTimeAsync(1000);
    await vi.advanceTimersByTimeAsync(60_000);
    expect(appels.filter((a) => a.methode === 'PUT')).toHaveLength(1);
    expect(s.etat()).toBe('hors-ligne');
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

  it('espacement (en ligne) : des enregistrements continus partent au plus une fois par intervalle', async () => {
    const { f, appels } = fauxFetch([{ status: 204 }]);
    const s = creerStockage({ fetch: f, cache: fauxCache(), delaiMs: 120_000, espacer: true });
    for (let i = 0; i < 16; i++) {
      s.enregistrer(prog(`2026-12-05T10:00:${String(i).padStart(2, '0')}.000Z`, String(i)));
      await vi.advanceTimersByTimeAsync(15_000);
    }
    // 240 s d'activité continue : 2 PUT, le dernier état envoyé est récent.
    const puts = appels.filter((a) => a.methode === 'PUT');
    expect(puts.length).toBe(2);
    expect(Object.keys(JSON.parse(puts[1].corps!).tempsParJour)).toEqual(['15']);
  });

  it('envoyerMaintenant : part tout de suite, avec keepalive', async () => {
    const inits: RequestInit[] = [];
    const f = (async (_u: string, init?: RequestInit) => {
      inits.push(init ?? {});
      return new Response(null, { status: 204 });
    }) as unknown as typeof fetch;
    const s = creerStockage({ fetch: f, cache: fauxCache(), delaiMs: 120_000, espacer: true });
    s.enregistrer(prog('2026-12-05T10:00:00.000Z', 'a'));
    s.envoyerMaintenant();
    await vi.advanceTimersByTimeAsync(0);
    expect(inits.filter((i) => i.method === 'PUT').map((i) => i.keepalive)).toEqual([true]);
    await vi.advanceTimersByTimeAsync(200_000);
    expect(inits.filter((i) => i.method === 'PUT').length).toBe(1);
  });

  it('envoyerMaintenant : sans keepalive au-delà de la limite des navigateurs, comptée en octets', async () => {
    const envoi = async (cle: string) => {
      const inits: RequestInit[] = [];
      const f = (async (_u: string, init?: RequestInit) => {
        inits.push(init ?? {});
        return new Response(null, { status: 204 });
      }) as unknown as typeof fetch;
      const s = creerStockage({ fetch: f, cache: fauxCache(), delaiMs: 120_000, espacer: true });
      s.enregistrer(prog('2026-12-05T10:00:00.000Z', cle));
      s.envoyerMaintenant();
      await vi.advanceTimersByTimeAsync(0);
      return inits.filter((i) => i.method === 'PUT').map((i) => i.keepalive ?? false);
    };
    expect(await envoi('x'.repeat(59_000))).toEqual([true]);
    expect(await envoi('x'.repeat(61_000))).toEqual([false]);
    expect(await envoi('é'.repeat(31_000))).toEqual([false]);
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

  describe('deux onglets ouverts', () => {
    const faite = { validee: true, meilleurScore: 1, tentatives: 1, derniere: '2026-12-27T10:00:00.000Z' };

    it('le second onglet ne fait pas oublier ce que le premier vient de valider', async () => {
      const { f, appels } = fauxFetch(['erreur', 'erreur', { status: 204 }]);
      const cache = fauxCache();
      const a = creerStockage({ fetch: f, cache });
      const b = creerStockage({ fetch: f, cache });
      const pa = await a.charger();
      const pb = await b.charger();
      a.enregistrer({ ...pa, etapes: { 'm/histoire': faite } });
      const reunie = b.enregistrer({ ...pb, tempsParJour: { '2026-12-27': 15 } });
      expect(reunie.etapes['m/histoire']).toEqual(faite);
      expect(JSON.parse(cache.donnees.get('academie.progression')!)).toEqual(reunie);
      b.envoyerMaintenant();
      await vi.advanceTimersByTimeAsync(0);
      expect(JSON.parse(appels.at(-1)!.corps!).etapes['m/histoire']).toEqual(faite);
    });

    it('rejoindre : l’onglet apprend ce que l’autre a écrit, avant de modifier sa propre copie', async () => {
      const { f } = fauxFetch([{ status: 404 }]);
      const cache = fauxCache();
      const a = creerStockage({ fetch: f, cache });
      const b = creerStockage({ fetch: f, cache });
      const pa = await a.charger();
      const pb = await b.charger();
      a.enregistrer({ ...pa, repertoire: ['espagnole'], repertoireMajLe: '2026-12-27T10:00:00.000Z' });
      expect(b.rejoindre(pb).repertoire).toEqual(['espagnole']);
    });

    it('un seul onglet : la copie est écrite telle quelle, sans fusion', async () => {
      const { f } = fauxFetch([{ status: 404 }]);
      const s = creerStockage({ fetch: f, cache: fauxCache() });
      const p = prog('2026-12-27T10:00:00.000Z', 'a');
      expect(s.enregistrer(p)).toBe(p);
      expect(s.rejoindre(p)).toBe(p);
      const q = prog('2026-12-27T11:00:00.000Z', 'b');
      expect(s.enregistrer(q)).toBe(q);
    });

    it('données effacées ailleurs : cet onglet n’écrit et n’envoie plus rien', async () => {
      const { f, appels } = fauxFetch([{ status: 404 }]);
      const cache = fauxCache();
      let actif = true;
      const s = creerStockage({ fetch: f, cache, actif: () => actif });
      const p = await s.charger();
      s.enregistrer({ ...p, etapes: { 'm/histoire': faite } });
      actif = false;
      cache.donnees.delete('academie.progression');
      s.enregistrer({ ...p, etapes: { 'm/histoire': faite } });
      s.envoyerMaintenant();
      await vi.advanceTimersByTimeAsync(60_000);
      expect(cache.donnees.has('academie.progression')).toBe(false);
      expect(appels.filter((x) => x.methode === 'PUT')).toEqual([]);
    });
  });
});
