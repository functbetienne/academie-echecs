import { describe, expect, it } from 'vitest';
import { effacerMesDonnees, enregistrerIdentite, fetchIdentifie, lireIdentite, progressionGardee, reserverPseudo } from '../../src/en-ligne/identite';

function cacheMemoire(initial: Record<string, string> = {}) {
  const m = new Map(Object.entries(initial));
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
}

describe('identité', () => {
  it("fetchIdentifie ajoute l'en-tête aux appels /api/ seulement", async () => {
    const vus: { url: string; auth: string | null; type: string | null }[] = [];
    const f = (async (url: RequestInfo | URL, init?: RequestInit) => {
      const h = new Headers(init?.headers);
      vus.push({ url: String(url), auth: h.get('Authorization'), type: h.get('Content-Type') });
      return new Response('');
    }) as typeof fetch;
    const g = fetchIdentifie(f, { pseudo: 'Paul', jeton: 'a'.repeat(32) });
    await g('/api/progression', { method: 'PUT', headers: { 'Content-Type': 'application/json' } });
    await g('./contenu/catalogue.json');
    expect(vus[0]).toEqual({ url: '/api/progression', auth: `Pseudo Paul:${'a'.repeat(32)}`, type: 'application/json' });
    expect(vus[1].auth).toBeNull();
  });

  it('fetchIdentifie encode un pseudo accentué (en-tête HTTP en ASCII)', async () => {
    let auth: string | null = null;
    const f = (async (_u: RequestInfo | URL, init?: RequestInit) => {
      auth = new Headers(init?.headers).get('Authorization');
      return new Response('');
    }) as typeof fetch;
    await fetchIdentifie(f, { pseudo: 'Cœur', jeton: 'e'.repeat(32) })('/api/progression');
    expect(auth).toBe(`Pseudo C%C5%93ur:${'e'.repeat(32)}`);
  });

  it('reserverPseudo traduit 201, 400, 409 et une panne réseau', async () => {
    const repondre = (code: number, corps: unknown) => (async () => new Response(JSON.stringify(corps), { status: code })) as unknown as typeof fetch;
    expect(await reserverPseudo(repondre(201, { pseudo: 'Paul', jeton: 'b'.repeat(32) }), 'Paul')).toEqual({
      ok: true,
      identite: { pseudo: 'Paul', jeton: 'b'.repeat(32) },
    });
    expect(await reserverPseudo(repondre(400, { erreur: 'invalide' }), 'ab')).toEqual({ ok: false, erreur: 'invalide' });
    expect(await reserverPseudo(repondre(409, { erreur: 'pris' }), 'Paul')).toEqual({ ok: false, erreur: 'pris' });
    expect(await reserverPseudo(repondre(429, { erreur: 'trop-de-pseudos' }), 'Paul')).toEqual({ ok: false, erreur: 'trop' });
    expect(await reserverPseudo(repondre(500, {}), 'Paul')).toEqual({ ok: false, erreur: 'reseau' });
    const panne = (async () => {
      throw new TypeError('hors ligne');
    }) as unknown as typeof fetch;
    expect(await reserverPseudo(panne, 'Paul')).toEqual({ ok: false, erreur: 'reseau' });
  });

  it('lireIdentite ignore une valeur abîmée', () => {
    expect(lireIdentite(cacheMemoire({ 'academie.identite': '{pas du json' }))).toBeNull();
    expect(lireIdentite(cacheMemoire({ 'academie.identite': '{"pseudo":"Paul"}' }))).toBeNull();
    const c = cacheMemoire();
    enregistrerIdentite(c, { pseudo: 'Paul', jeton: 'c'.repeat(32) });
    expect(lireIdentite(c)).toEqual({ pseudo: 'Paul', jeton: 'c'.repeat(32) });
  });
});

describe('vérification', () => {
  it('verifierIdentite : 200 ou 404 → ok, 401 → refuse, panne → reseau', async () => {
    const { verifierIdentite } = await import('../../src/en-ligne/identite');
    const i = { pseudo: 'Paul', jeton: 'd'.repeat(32) };
    const code = (n: number) => (async () => new Response(null, { status: n })) as unknown as typeof fetch;
    expect(await verifierIdentite(code(200), i)).toBe('ok');
    expect(await verifierIdentite(code(404), i)).toBe('ok');
    expect(await verifierIdentite(code(401), i)).toBe('refuse');
    expect(await verifierIdentite(code(503), i)).toBe('reseau');
  });
});

describe('effacer mes données', () => {
  const i = { pseudo: 'Paul', jeton: 'a'.repeat(32) };
  const cacheComplet = () => {
    const m = new Map([
      ['academie.identite', '{}'],
      ['academie.progression', '{}'],
      ['academie.retours-en-attente', '[]'],
      ['academie.pseudo-parties', '{}'],
      ['academie.nouveautes-vues', 'pseudo'],
      ['academie.theme', 'sombre'],
    ]);
    return { m, cache: { removeItem: (k: string) => void m.delete(k) } };
  };

  it('envoie DELETE /api/moi identifié, puis vide ce navigateur sauf les réglages', async () => {
    const vus: { url: string; methode?: string; auth: string | null }[] = [];
    const f = (async (url: RequestInfo | URL, init?: RequestInit) => {
      vus.push({ url: String(url), methode: init?.method, auth: new Headers(init?.headers).get('Authorization') });
      return new Response(null, { status: 204 });
    }) as typeof fetch;
    const { m, cache } = cacheComplet();
    expect(await effacerMesDonnees(f, i, cache)).toBe('ok');
    expect(vus).toEqual([{ url: '/api/moi', methode: 'DELETE', auth: `Pseudo Paul:${'a'.repeat(32)}` }]);
    expect([...m.keys()]).toEqual(['academie.theme']);
  });

  it('un pseudo déjà inconnu du serveur (401) est aussi effacé de ce navigateur', async () => {
    const f = (async () => new Response(null, { status: 401 })) as typeof fetch;
    const { m, cache } = cacheComplet();
    expect(await effacerMesDonnees(f, i, cache)).toBe('ok');
    expect(m.has('academie.identite')).toBe(false);
  });

  it('serveur injoignable : rien n’est effacé, pour pouvoir réessayer', async () => {
    const f = (async () => {
      throw new Error('hors ligne');
    }) as typeof fetch;
    const { m, cache } = cacheComplet();
    expect(await effacerMesDonnees(f, i, cache)).toBe('reseau');
    expect(m.size).toBe(6);
  });
});

describe('progressionGardee : y a-t-il quelque chose à perdre sur ce navigateur ?', () => {
  const vide = { version: 1, majLe: '', etapes: {}, examens: {}, tempsParJour: {} };
  const cache = (p: unknown) => cacheMemoire({ 'academie.progression': JSON.stringify(p) });
  it('oui, dès qu’une étape, un exercice ou une partie est gardé', () => {
    for (const plus of [{ etapes: { x: {} } }, { examens: { 0: {} } }, { exercices: { x: { reussi: true, derniere: '' } } }, { parties: [{}] }, { vraiesParties: [{}] }])
      expect(progressionGardee(cache({ ...vide, ...plus }))).toBe(true);
  });
  it('non, si elle est vide, absente ou illisible', () => {
    expect(progressionGardee(cache(vide))).toBe(false);
    expect(progressionGardee(cacheMemoire())).toBe(false);
    expect(progressionGardee(cacheMemoire({ 'academie.progression': '{abîmée' }))).toBe(false);
  });
});
