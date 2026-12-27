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

  it('un champ abîmé, reçu ou déjà enregistré, ne fait rien perdre', async () => {
    const { appeler, inscrire } = banc();
    const auth = await inscrire('Paul');
    const bonne = progression({ 'a/theorie': { validee: true, meilleurScore: 1, tentatives: 1, derniere: '2026-12-22' } });
    const abimee = { ...progression(), etapes: null, exercices: { x: null }, tempsParJour: undefined };
    for (const p of [abimee, bonne, abimee]) expect((await appeler('PUT', '/api/progression', p, auth)).status).toBe(204);
    const r = (await (await appeler('GET', '/api/progression', undefined, auth)).json()) as Progression;
    expect(r.etapes['a/theorie'].validee).toBe(true);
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
      const r = await traiter(new Request('https://x/api/pseudo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pseudo: 'Paul' }) }), { magasin: m, cleAdmin: CLE_ADMIN });
      const j = (await r.json()) as { pseudo: string; jeton: string };
      return `Pseudo ${j.pseudo}:${j.jeton}`;
    })();
    const enPanne: Magasin = { ...m, put: async () => { throw new Error('quota KV dépassé'); } };
    const r = await traiter(
      new Request('https://x/api/retours', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: auth }, body: JSON.stringify(retour('R-20261222-100000-abcd')) }),
      { magasin: enPanne, cleAdmin: CLE_ADMIN },
    );
    expect(r.status).toBe(503);
    const illisible = await traiter(
      new Request('https://x/api/retours', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: auth }, body: '{pas du json' }),
      { magasin: m, cleAdmin: CLE_ADMIN },
    );
    expect(illisible.status).toBe(400);
  });

  it('les doublons de retours se repèrent sans parcourir la liste', async () => {
    const m = magasinMemoire();
    const sansListe: Magasin = { ...m, list: async (p) => { if (p.startsWith('retour')) throw new Error('list interdit'); return m.list(p); } };
    const env = { magasin: sansListe, cleAdmin: CLE_ADMIN };
    const r0 = await traiter(new Request('https://x/api/pseudo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pseudo: 'Paul' }) }), env);
    const j = (await r0.json()) as { pseudo: string; jeton: string };
    const envoyer = () =>
      traiter(new Request('https://x/api/retours', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Pseudo ${j.pseudo}:${j.jeton}` }, body: JSON.stringify(retour('R-20261222-100000-abcd')) }), env);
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

describe('protections', () => {
  const appelerDepuis = (magasin: Magasin, ip: string, pseudo: string, quand = new Date('2026-12-22T10:00:00Z')) =>
    traiter(
      new Request('https://x/api/pseudo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': ip },
        body: JSON.stringify({ pseudo }),
      }),
      { magasin, cleAdmin: CLE_ADMIN, maintenant: () => quand },
    );

  it('création de pseudos : 429 à la 6e dans l’heure pour une même adresse, sans gêner une autre', async () => {
    const m = magasinMemoire();
    for (let i = 1; i <= 5; i++) expect((await appelerDepuis(m, '1.2.3.4', `joueur${i}`)).status).toBe(201);
    const r = await appelerDepuis(m, '1.2.3.4', 'joueur6');
    expect(r.status).toBe(429);
    expect(await r.json()).toEqual({ erreur: 'trop-de-pseudos' });
    expect((await appelerDepuis(m, '5.6.7.8', 'joueur6')).status).toBe(201);
    expect((await appelerDepuis(m, '1.2.3.4', 'joueur7', new Date('2026-12-22T11:00:00Z'))).status).toBe(201);
  });

  it('création de pseudos : l’adresse IP n’est jamais gardée en clair', async () => {
    const m = magasinMemoire();
    await appelerDepuis(m, '1.2.3.4', 'joueur1');
    for (const cle of await m.list('')) {
      expect(cle).not.toContain('1.2.3.4');
      expect((await m.get(cle)) ?? '').not.toContain('1.2.3.4');
    }
  });

  it('les compteurs de limite expirent d’eux-mêmes', async () => {
    const vus: { cle: string; ttl?: number }[] = [];
    const base = magasinMemoire();
    const m: Magasin = { ...base, put: (c, v, ttl) => (vus.push({ cle: c, ttl }), base.put(c, v, ttl)) };
    await appelerDepuis(m, '1.2.3.4', 'joueur1');
    const r = await traiter(
      new Request('https://x/api/retours', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: await (async () => {
          const j = (await (await appelerDepuis(m, '1.2.3.4', 'joueur2')).json()) as { pseudo: string; jeton: string };
          return `Pseudo ${j.pseudo}:${j.jeton}`;
        })() },
        body: JSON.stringify(retour('R-20261222-100000-aaaa')),
      }),
      { magasin: m, cleAdmin: CLE_ADMIN },
    );
    expect(r.status).toBe(201);
    const limites = vus.filter((v) => v.cle.startsWith('limite'));
    expect(limites.length).toBeGreaterThanOrEqual(2); // compteur d'adresse et compteur de retours
    expect(limites.every((v) => (v.ttl ?? 0) >= 60)).toBe(true);
  });

  it('accepte 300 Ko, refuse une progression de plus de 1 Mo (413)', async () => {
    const { appeler, inscrire } = banc();
    const auth = await inscrire('Paul');
    expect((await appeler('PUT', '/api/progression', { ...progression(), bourrage: 'x'.repeat(300 * 1024) }, auth)).status).toBe(204);
    const grosse = { ...progression(), bourrage: 'x'.repeat(1100 * 1024) };
    expect((await appeler('PUT', '/api/progression', grosse, auth)).status).toBe(413);
    expect((await appeler('PUT', '/api/progression', progression(), auth)).status).toBe(204);
  });

  it('refuse une requête qui n’est pas du JSON (formulaire d’un autre site)', async () => {
    const m = magasinMemoire();
    const r = await traiter(
      new Request('https://x/api/pseudo', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: '{"pseudo":"Paul"}' }),
      { magasin: m, cleAdmin: CLE_ADMIN },
    );
    expect(r.status).toBe(415);
  });
});

describe('effacer mes données', () => {
  it('efface le pseudo, la progression et les retours du testeur, pas ceux des autres', async () => {
    const { appeler, inscrire, magasin } = banc();
    const paul = await inscrire('Paul');
    const zoe = await inscrire('Zoe');
    await appeler('PUT', '/api/progression', progression(), paul);
    await appeler('PUT', '/api/progression', progression(), zoe);
    await appeler('POST', '/api/retours', retour('R-20261222-100000-aaaa'), paul);
    await appeler('POST', '/api/retours', retour('R-20261222-100001-bbbb'), zoe);

    expect((await appeler('DELETE', '/api/moi', undefined, paul)).status).toBe(204);

    const cles = await magasin.list('');
    // Seul le compteur de limite des retours reste, le temps de s'effacer de lui-même (deux minutes).
    expect(cles.filter((c) => !c.startsWith('limite')).some((c) => c.includes(':paul'))).toBe(false);
    expect(cles.some((c) => c.includes('aaaa'))).toBe(false);
    expect(cles).toContain('pseudo:zoe');
    expect(cles).toContain('progression:zoe');
    expect(cles.some((c) => c.includes('bbbb'))).toBe(true);
    // Le jeton ne sert plus, et le pseudo redevient libre.
    expect((await appeler('GET', '/api/progression', undefined, paul)).status).toBe(401);
    expect((await appeler('POST', '/api/pseudo', { pseudo: 'Paul' })).status).toBe(201);
  });

  it('401 sans jeton', async () => {
    const { appeler } = banc();
    expect((await appeler('DELETE', '/api/moi')).status).toBe(401);
  });
});

describe('relecture sécurité', () => {
  const SIX_MOIS = 180 * 86400;
  function bancTtl(quand = new Date('2026-12-22T10:30:00Z')) {
    const vus: { cle: string; ttl?: number }[] = [];
    const base = magasinMemoire();
    const magasin: Magasin = { ...base, put: (c, v, ttl) => (vus.push({ cle: c, ttl }), base.put(c, v, ttl)) };
    const appeler = (methode: string, chemin: string, corps?: unknown, auth?: string, ip?: string) =>
      traiter(
        new Request(`https://x${chemin}`, {
          method: methode,
          headers: { 'Content-Type': 'application/json', ...(auth ? { Authorization: auth } : {}), ...(ip ? { 'CF-Connecting-IP': ip } : {}) },
          body: corps === undefined ? undefined : JSON.stringify(corps),
        }),
        { magasin, cleAdmin: CLE_ADMIN, maintenant: () => quand },
      );
    const inscrire = async (pseudo: string, ip?: string) => {
      const j = (await (await appeler('POST', '/api/pseudo', { pseudo }, undefined, ip)).json()) as { pseudo: string; jeton: string };
      return `Pseudo ${j.pseudo}:${j.jeton}`;
    };
    return { vus, magasin, appeler, inscrire };
  }

  it('conservation : pseudo, progression et retours expirent après six mois sans activité', async () => {
    const { vus, appeler, inscrire } = bancTtl();
    const auth = await inscrire('Paul');
    await appeler('PUT', '/api/progression', progression(), auth);
    await appeler('POST', '/api/retours', retour('R-20261222-100000-aaaa'), auth);
    for (const prefixe of ['pseudo:', 'progression:', 'retour:', 'retour-id:'])
      expect(vus.filter((v) => v.cle.startsWith(prefixe)).every((v) => v.ttl === SIX_MOIS), prefixe).toBe(true);
  });

  it('conservation : la fiche du pseudo est prolongée au plus une fois par semaine', async () => {
    const base = magasinMemoire();
    const ecrits: string[] = [];
    let quand = new Date('2026-12-01T10:00:00Z');
    const magasin: Magasin = { ...base, put: (c, v, ttl) => (ecrits.push(c), base.put(c, v, ttl)) };
    const appeler = (methode: string, chemin: string, corps?: unknown, auth?: string) =>
      traiter(new Request(`https://x${chemin}`, { method: methode, headers: { 'Content-Type': 'application/json', ...(auth ? { Authorization: auth } : {}) }, body: corps === undefined ? undefined : JSON.stringify(corps) }), { magasin, cleAdmin: CLE_ADMIN, maintenant: () => quand });
    const j = (await (await appeler('POST', '/api/pseudo', { pseudo: 'Paul' })).json()) as { pseudo: string; jeton: string };
    const auth = `Pseudo ${j.pseudo}:${j.jeton}`;
    ecrits.length = 0;
    quand = new Date('2026-12-03T10:00:00Z');
    await appeler('PUT', '/api/progression', progression(), auth);
    expect(ecrits.filter((c) => c.startsWith('pseudo:'))).toHaveLength(0);
    quand = new Date('2026-12-09T10:00:00Z');
    await appeler('PUT', '/api/progression', progression(), auth);
    expect(ecrits.filter((c) => c.startsWith('pseudo:'))).toHaveLength(1);
  });

  it('limite : seules les créations réussies comptent (pseudos déjà pris essayés librement)', async () => {
    const { appeler, inscrire } = bancTtl();
    await inscrire('Paul', '9.9.9.9');
    for (let i = 0; i < 8; i++) expect((await appeler('POST', '/api/pseudo', { pseudo: 'Paul' }, undefined, '1.2.3.4')).status).toBe(409);
    expect((await appeler('POST', '/api/pseudo', { pseudo: 'Zoe' }, undefined, '1.2.3.4')).status).toBe(201);
  });

  it('limite : une connexion IPv6 compte pour tout son préfixe /64', async () => {
    const { appeler } = bancTtl();
    for (let i = 1; i <= 5; i++) expect((await appeler('POST', '/api/pseudo', { pseudo: `joueur${i}` }, undefined, `2001:db8:1:2::${i}`)).status).toBe(201);
    expect((await appeler('POST', '/api/pseudo', { pseudo: 'joueur6' }, undefined, '2001:db8:1:2:ffff::9')).status).toBe(429);
  });

  it('limite : le compteur expire à la fin de l’heure, pas une heure après le dernier essai', async () => {
    const { vus, inscrire } = bancTtl(new Date('2026-12-22T10:59:00Z'));
    await inscrire('Paul', '1.2.3.4');
    const ttl = vus.find((v) => v.cle.startsWith('limite-ip:'))!.ttl!;
    expect(ttl).toBeLessThanOrEqual(120);
    expect(ttl).toBeGreaterThanOrEqual(60);
  });

  it('limite : l’empreinte de l’adresse dépend d’un secret du serveur', async () => {
    const cles = async (cleAdmin: string) => {
      const m = magasinMemoire();
      await traiter(new Request('https://x/api/pseudo', { method: 'POST', headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '1.2.3.4' }, body: JSON.stringify({ pseudo: 'Paul' }) }), { magasin: m, cleAdmin });
      return (await m.list('limite-ip:'))[0];
    };
    expect(await cles('secret-1')).not.toBe(await cles('secret-2'));
  });

  it('un pseudo neuf ne récupère jamais une progression restée d’un compte effacé', async () => {
    const { magasin, appeler } = bancTtl();
    await magasin.put('progression:paul', JSON.stringify(progression({ x: { validee: true } as never })));
    const r = await appeler('POST', '/api/pseudo', { pseudo: 'Paul' });
    expect(r.status).toBe(201);
    expect(await magasin.get('progression:paul')).toBeNull();
  });
});
