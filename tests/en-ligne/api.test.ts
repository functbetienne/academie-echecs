import { describe, expect, it } from 'vitest';
import { cleDePseudo, magasinMemoire, pseudoValide, traiter, type Magasin } from '../../src/en-ligne/api';
import type { Progression } from '../../src/progression/types';

const CLE_ADMIN = 'secret-admin';

function banc(maintenant = () => new Date('2026-12-22T10:00:00Z')) {
  const magasin: Magasin = magasinMemoire();
  const appeler = (methode: string, chemin: string, corps?: unknown, auth?: string) =>
    traiter(
      new Request(`https://x${chemin}`, {
        method: methode,
        headers: { 'Content-Type': 'application/json', ...(auth ? { Authorization: auth } : {}) },
        body: corps === undefined ? undefined : JSON.stringify(corps),
      }),
      { magasin, cleAdmin: CLE_ADMIN, maintenant },
    );
  const inscrire = async (pseudo: string) => {
    const r = await appeler('POST', '/api/pseudo', { pseudo });
    const j = (await r.json()) as { pseudo: string; jeton: string };
    return `Pseudo ${j.pseudo}:${j.jeton}`;
  };
  return { magasin, appeler, inscrire };
}

function progression(etapes: Progression['etapes'] = {}): Progression {
  return { version: 1, majLe: '2026-12-22T09:00:00.000Z', etapes, examens: {}, tempsParJour: {} };
}

function retour(id: string) {
  return { id, texte: 'Une coquille ici.', date: '22/12/2026', ou: 'Parcours', route: '#/' };
}

describe('pseudos', () => {
  it('réserve un pseudo et renvoie un jeton de 32 caractères hexadécimaux', async () => {
    const { appeler } = banc();
    const r = await appeler('POST', '/api/pseudo', { pseudo: 'Paul' });
    expect(r.status).toBe(201);
    const j = (await r.json()) as { pseudo: string; jeton: string };
    expect(j.pseudo).toBe('Paul');
    expect(j.jeton).toMatch(/^[0-9a-f]{32}$/);
  });

  it('refuse un pseudo déjà pris, à la casse et aux accents près', async () => {
    const { appeler } = banc();
    expect((await appeler('POST', '/api/pseudo', { pseudo: 'Paul' })).status).toBe(201);
    expect((await appeler('POST', '/api/pseudo', { pseudo: 'paul' })).status).toBe(409);
    const r = await appeler('POST', '/api/pseudo', { pseudo: 'Pàul' });
    expect(r.status).toBe(409);
    expect(await r.json()).toEqual({ erreur: 'pris' });
  });

  it('refuse un pseudo invalide', async () => {
    const { appeler } = banc();
    for (const pseudo of ['ab', 'a'.repeat(21), 'a b c', 42]) {
      const r = await appeler('POST', '/api/pseudo', { pseudo });
      expect(r.status).toBe(400);
      expect(await r.json()).toEqual({ erreur: 'invalide' });
    }
  });

  it('pseudoValide et cleDePseudo', () => {
    expect(pseudoValide('  Élodie-2 ')).toBe(true);
    expect(pseudoValide('a_b')).toBe(false);
    expect(cleDePseudo('Pàul')).toBe(cleDePseudo('PAUL'));
  });
});

describe('progression', () => {
  it('progression : 404, puis enregistrée et relue avec le bon jeton', async () => {
    const { appeler, inscrire } = banc();
    const auth = await inscrire('Paul');
    expect((await appeler('GET', '/api/progression', undefined, auth)).status).toBe(404);
    const p = progression({ 'a/theorie': { validee: true, meilleurScore: 1, tentatives: 1, derniere: '2026-12-22' } });
    expect((await appeler('PUT', '/api/progression', p, auth)).status).toBe(204);
    const r = await appeler('GET', '/api/progression', undefined, auth);
    expect(r.status).toBe(200);
    expect(((await r.json()) as Progression).etapes['a/theorie'].validee).toBe(true);
  });

  it("progression : 401 sans jeton, avec un faux jeton, ou avec le jeton d'un autre pseudo", async () => {
    const { appeler, inscrire } = banc();
    const paul = await inscrire('Paul');
    const anne = await inscrire('Anne');
    await appeler('PUT', '/api/progression', progression(), paul);
    expect((await appeler('GET', '/api/progression')).status).toBe(401);
    expect((await appeler('GET', '/api/progression', undefined, 'Pseudo Paul:' + '0'.repeat(32))).status).toBe(401);
    const jetonAnne = anne.split(':')[1];
    expect((await appeler('GET', '/api/progression', undefined, `Pseudo Paul:${jetonAnne}`)).status).toBe(401);
    expect((await appeler('GET', '/api/progression', undefined, 'Bearer ' + CLE_ADMIN)).status).toBe(401);
  });

  it('refuse une progression mal formée', async () => {
    const { appeler, inscrire } = banc();
    const auth = await inscrire('Paul');
    expect((await appeler('PUT', '/api/progression', { version: 2 }, auth)).status).toBe(400);
  });

  it('une progression plus ancienne ne fait rien perdre', async () => {
    const { appeler, inscrire } = banc();
    const auth = await inscrire('Paul');
    const avec = progression({ 'a/theorie': { validee: true, meilleurScore: 1, tentatives: 1, derniere: '2026-12-22' } });
    await appeler('PUT', '/api/progression', avec, auth);
    await appeler('PUT', '/api/progression', { ...progression(), majLe: '2026-12-01T00:00:00.000Z' }, auth);
    const r = (await (await appeler('GET', '/api/progression', undefined, auth)).json()) as Progression;
    expect(r.etapes['a/theorie'].validee).toBe(true);
  });
});

describe('retours', () => {
  it('retours : enregistrés avec le pseudo ; un id en double ne crée pas de doublon', async () => {
    const { appeler, inscrire } = banc();
    const auth = await inscrire('Paul');
    expect((await appeler('POST', '/api/retours', retour('R-20261222-100000-abcd'), auth)).status).toBe(201);
    expect((await appeler('POST', '/api/retours', retour('R-20261222-100000-abcd'), auth)).status).toBe(200);
    expect((await appeler('POST', '/api/retours', { id: 'x', texte: '' }, auth)).status).toBe(400);
    expect((await appeler('POST', '/api/retours', retour('R-20261222-100001-abcd'))).status).toBe(401);
    const liste = (await (await appeler('GET', '/api/admin/retours', undefined, 'Bearer ' + CLE_ADMIN)).json()) as {
      id: string;
      pseudo: string;
      recuLe: string;
    }[];
    expect(liste).toHaveLength(1);
    expect(liste[0]).toMatchObject({ id: 'R-20261222-100000-abcd', pseudo: 'Paul', recuLe: '2026-12-22T10:00:00.000Z' });
  });

  it('retours : 429 au 11e envoi dans la même minute, sans gêner un autre testeur', async () => {
    let t = new Date('2026-12-22T10:00:05Z');
    const { appeler, inscrire } = banc(() => t);
    const paul = await inscrire('Paul');
    const anne = await inscrire('Anne');
    for (let i = 0; i < 10; i++) {
      const id = `R-20261222-1000${String(i).padStart(2, '0')}-abcd`;
      expect((await appeler('POST', '/api/retours', retour(id), paul)).status).toBe(201);
    }
    expect((await appeler('POST', '/api/retours', retour('R-20261222-100010-abcd'), paul)).status).toBe(429);
    expect((await appeler('POST', '/api/retours', retour('R-20261222-100011-abcd'), anne)).status).toBe(201);
    t = new Date('2026-12-22T10:01:05Z');
    expect((await appeler('POST', '/api/retours', retour('R-20261222-100012-abcd'), paul)).status).toBe(201);
  });
});

describe('administration', () => {
  it('administration : 401 sans la clé ; liste des retours et des testeurs avec la clé', async () => {
    const { appeler, inscrire } = banc();
    const auth = await inscrire('Paul');
    await appeler('PUT', '/api/progression', progression(), auth);
    await inscrire('Anne');
    expect((await appeler('GET', '/api/admin/retours')).status).toBe(401);
    expect((await appeler('GET', '/api/admin/testeurs', undefined, 'Bearer faux')).status).toBe(401);
    expect((await appeler('GET', '/api/admin/testeurs', undefined, auth)).status).toBe(401);
    const r = await appeler('GET', '/api/admin/testeurs', undefined, 'Bearer ' + CLE_ADMIN);
    expect(r.status).toBe(200);
    const t = (await r.json()) as { pseudo: string; creeLe: string; progression: Progression | null }[];
    expect(t.map((x) => x.pseudo).sort()).toEqual(['Anne', 'Paul']);
    expect(t.find((x) => x.pseudo === 'Paul')!.progression?.version).toBe(1);
    expect(t.find((x) => x.pseudo === 'Anne')!.progression).toBeNull();
  });

  it('liberer : le pseudo peut être repris et retrouve sa progression', async () => {
    const { appeler, inscrire } = banc();
    const ancien = await inscrire('Paul');
    const p = progression({ 'a/theorie': { validee: true, meilleurScore: 1, tentatives: 1, derniere: '2026-12-22' } });
    await appeler('PUT', '/api/progression', p, ancien);
    expect((await appeler('POST', '/api/admin/liberer', { pseudo: 'Inconnu' }, 'Bearer ' + CLE_ADMIN)).status).toBe(404);
    expect((await appeler('POST', '/api/admin/liberer', { pseudo: 'paul' }, 'Bearer ' + CLE_ADMIN)).status).toBe(204);
    expect((await appeler('GET', '/api/progression', undefined, ancien)).status).toBe(401);
    const nouveau = await inscrire('Paul');
    const r = (await (await appeler('GET', '/api/progression', undefined, nouveau)).json()) as Progression;
    expect(r.etapes['a/theorie'].validee).toBe(true);
  });

  it('panne du stockage : 503 (pas 400), pour que le client garde le retour', async () => {
    const m = magasinMemoire();
    const auth = await (async () => {
      const r = await traiter(new Request('https://x/api/pseudo', { method: 'POST', body: JSON.stringify({ pseudo: 'Paul' }) }), { magasin: m, cleAdmin: CLE_ADMIN });
      const j = (await r.json()) as { pseudo: string; jeton: string };
      return `Pseudo ${j.pseudo}:${j.jeton}`;
    })();
    const enPanne: Magasin = { ...m, put: async () => { throw new Error('quota KV dépassé'); } };
    const r = await traiter(
      new Request('https://x/api/retours', { method: 'POST', headers: { Authorization: auth }, body: JSON.stringify(retour('R-20261222-100000-abcd')) }),
      { magasin: enPanne, cleAdmin: CLE_ADMIN },
    );
    expect(r.status).toBe(503);
    const illisible = await traiter(
      new Request('https://x/api/retours', { method: 'POST', headers: { Authorization: auth }, body: '{pas du json' }),
      { magasin: m, cleAdmin: CLE_ADMIN },
    );
    expect(illisible.status).toBe(400);
  });

  it('les doublons de retours se repèrent sans parcourir la liste', async () => {
    const m = magasinMemoire();
    const sansListe: Magasin = { ...m, list: async (p) => { if (p.startsWith('retour')) throw new Error('list interdit'); return m.list(p); } };
    const env = { magasin: sansListe, cleAdmin: CLE_ADMIN };
    const r0 = await traiter(new Request('https://x/api/pseudo', { method: 'POST', body: JSON.stringify({ pseudo: 'Paul' }) }), env);
    const j = (await r0.json()) as { pseudo: string; jeton: string };
    const envoyer = () =>
      traiter(new Request('https://x/api/retours', { method: 'POST', headers: { Authorization: `Pseudo ${j.pseudo}:${j.jeton}` }, body: JSON.stringify(retour('R-20261222-100000-abcd')) }), env);
    expect((await envoyer()).status).toBe(201);
    expect((await envoyer()).status).toBe(200);
  });

  it('pseudo accentué : authentifié avec le pseudo encodé dans l’en-tête', async () => {
    const { appeler } = banc();
    const r = await appeler('POST', '/api/pseudo', { pseudo: 'Cœur-Hélène' });
    const j = (await r.json()) as { pseudo: string; jeton: string };
    const auth = `Pseudo ${encodeURIComponent(j.pseudo)}:${j.jeton}`;
    expect((await appeler('GET', '/api/progression', undefined, auth)).status).toBe(404);
    expect((await appeler('GET', '/api/progression', undefined, `Pseudo %E0%A4%A:${j.jeton}`)).status).toBe(401);
  });

  it('route inconnue : 404', async () => {
    const { appeler } = banc();
    expect((await appeler('GET', '/api/rien')).status).toBe(404);
  });
});
