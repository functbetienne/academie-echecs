/*
 * Serveur de la version en ligne (spec docs/superpowers/specs/2026-12-22-version-en-ligne-design.md) :
 * pseudos uniques, progression par testeur, retours, lecture réservée à l'administrateur.
 * Logique pure sur un magasin clé-valeur ; l'adaptateur Cloudflare est dans functions/api/.
 */
import { fusionner } from '../progression/fusion';
import { normaliser } from '../progression/normaliser';
import type { Progression } from '../progression/types';

export interface Magasin {
  get(cle: string): Promise<string | null>;
  /** `ttlSecondes` : la clé s'efface d'elle-même après ce délai (60 s au minimum chez Cloudflare). */
  put(cle: string, valeur: string, ttlSecondes?: number): Promise<void>;
  delete(cle: string): Promise<void>;
  list(prefixe: string): Promise<string[]>;
}

export function magasinMemoire(): Magasin {
  const m = new Map<string, string>();
  return {
    get: async (c) => m.get(c) ?? null,
    put: async (c, v) => void m.set(c, v),
    delete: async (c) => void m.delete(c),
    list: async (p) => [...m.keys()].filter((k) => k.startsWith(p)).sort(),
  };
}

interface FichePseudo {
  pseudo: string;
  jetonHache: string;
  creeLe: string;
  /** Dernière prolongation de la fiche (conservation : six mois après la dernière activité). */
  vuLe?: string;
}

const TEXTE_MAX = 5000;
const CHAMP_MAX = 500;
const CORPS_MAX = 5 * 1024 * 1024;
const RETOURS_PAR_MINUTE = 10;
const PSEUDOS_PAR_HEURE = 5;
const PROGRESSION_MAX = 1024 * 1024;
/** Durée de conservation après la dernière activité, annoncée sur la page « Mentions légales et confidentialité ». */
const CONSERVATION_S = 180 * 86400;
const PROLONGER_FICHE_MS = 7 * 86400 * 1000;

/** Clé de limite d'une adresse : une connexion IPv6 dispose de tout un /64, on le compte comme une seule adresse. */
function adresseLimitee(ip: string): string {
  return ip.includes(':') ? ip.split(':').slice(0, 4).join(':') : ip;
}

/** Secondes jusqu'à la fin de l'heure (au moins 60, le minimum de Cloudflare). */
function finDeLHeure(d: Date): number {
  return Math.max(60, 3600 - (d.getUTCMinutes() * 60 + d.getUTCSeconds()));
}
const ID_RETOUR = /^R-\d{8}-\d{6}-[a-z0-9]{4}$/;
const CHAMPS_RETOUR = ['date', 'ou', 'route', 'bloc', 'extrait', 'fenBloc', 'fenEchiquier', 'exercice', 'fenetre'];

/** Clé d'unicité : minuscules, sans accents (« Pàul » = « paul »). */
export function cleDePseudo(pseudo: string): string {
  return pseudo.trim().normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

export function pseudoValide(pseudo: string): boolean {
  return /^[\p{L}\p{N}-]{3,20}$/u.test(pseudo.trim());
}

const json = (code: number, corps?: unknown) =>
  new Response(corps === undefined ? null : JSON.stringify(corps), {
    status: code,
    headers: corps === undefined ? {} : { 'Content-Type': 'application/json; charset=utf-8' },
  });

async function hacher(texte: string): Promise<string> {
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texte));
  return [...new Uint8Array(h)].map((o) => o.toString(16).padStart(2, '0')).join('');
}

function nouveauJeton(): string {
  const o = crypto.getRandomValues(new Uint8Array(16));
  return [...o].map((x) => x.toString(16).padStart(2, '0')).join('');
}

/** Requête mal formée (corps illisible ou trop grand) : 400 ; toute autre erreur est une panne (503). */
class ErreurEntree extends Error {}
/** Corps qui n'est pas déclaré comme du JSON : 415. */
class ErreurType extends Error {}

/** Corps trop volumineux : 413. */
class ErreurTaille extends Error {}

async function lireCorps(req: Request, max = CORPS_MAX): Promise<unknown> {
  // Seul le JSON est accepté : un formulaire posté depuis un autre site ne passe pas.
  if (!(req.headers.get('Content-Type') ?? '').startsWith('application/json')) throw new ErreurType();
  if (Number(req.headers.get('Content-Length') ?? 0) > max) throw new ErreurTaille();
  const texte = await req.text();
  if (texte.length > max) throw new ErreurTaille();
  try {
    return JSON.parse(texte);
  } catch {
    throw new ErreurEntree('illisible');
  }
}

async function lireFiche(m: Magasin, cle: string): Promise<FichePseudo | null> {
  const brut = await m.get(`pseudo:${cle}`);
  return brut ? (JSON.parse(brut) as FichePseudo) : null;
}

/** Clé du testeur authentifié par « Pseudo <pseudo>:<jeton> », ou null. */
async function testeur(req: Request, m: Magasin): Promise<{ cle: string; fiche: FichePseudo } | null> {
  const a = /^Pseudo (.+):([0-9a-f]{32})$/.exec(req.headers.get('Authorization') ?? '');
  if (!a) return null;
  // Le pseudo voyage encodé (encodeURIComponent) : un en-tête HTTP n'accepte que l'ASCII.
  let pseudo: string;
  try {
    pseudo = decodeURIComponent(a[1]);
  } catch {
    return null;
  }
  const cle = cleDePseudo(pseudo);
  const fiche = await lireFiche(m, cle);
  if (!fiche || !fiche.jetonHache || !egal(fiche.jetonHache, await hacher(a[2]))) return null;
  return { cle, fiche };
}

/** Comparaison en temps constant (la durée ne trahit pas le nombre de caractères justes). */
function egal(a: string, b: string): boolean {
  let d = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) d |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return d === 0;
}

function estAdmin(req: Request, cleAdmin: string): boolean {
  return !!cleAdmin && egal(req.headers.get('Authorization') ?? '', `Bearer ${cleAdmin}`);
}

function retourValide(d: unknown): d is Record<string, string> {
  if (!d || typeof d !== 'object') return false;
  const r = d as Record<string, unknown>;
  if (typeof r.id !== 'string' || !ID_RETOUR.test(r.id)) return false;
  if (typeof r.texte !== 'string' || !r.texte.trim() || r.texte.trim().length > TEXTE_MAX) return false;
  return CHAMPS_RETOUR.every((c) => r[c] === undefined || (typeof r[c] === 'string' && (r[c] as string).length <= CHAMP_MAX * 4));
}

function minute(d: Date): string {
  return d.toISOString().slice(0, 16).replace(/[-T:]/g, '');
}

function heure(d: Date): string {
  return d.toISOString().slice(0, 13).replace(/[-T:]/g, '');
}

export async function traiter(
  req: Request,
  env: { magasin: Magasin; cleAdmin: string; maintenant?: () => Date },
): Promise<Response> {
  const m = env.magasin;
  const maintenant = env.maintenant ?? (() => new Date());
  const chemin = new URL(req.url).pathname.replace(/\/+$/, '');
  const route = `${req.method} ${chemin}`;

  try {
    if (route === 'POST /api/pseudo') {
      const d = (await lireCorps(req)) as { pseudo?: unknown };
      // Au plus quelques créations réussies par heure et par adresse. L'adresse n'est gardée que sous une empreinte
      // salée par un secret du serveur, et jusqu'à la fin de l'heure.
      const ip = req.headers.get('CF-Connecting-IP');
      const cleLimite = ip ? `limite-ip:${(await hacher(`${env.cleAdmin}:${adresseLimitee(ip)}`)).slice(0, 24)}:${heure(maintenant())}` : null;
      const creees = cleLimite ? Number((await m.get(cleLimite)) ?? 0) : 0;
      if (creees >= PSEUDOS_PAR_HEURE) return json(429, { erreur: 'trop-de-pseudos' });
      if (typeof d?.pseudo !== 'string' || !pseudoValide(d.pseudo)) return json(400, { erreur: 'invalide' });
      const pseudo = d.pseudo.trim();
      const cle = cleDePseudo(pseudo);
      const existante = await lireFiche(m, cle);
      if (existante?.jetonHache) return json(409, { erreur: 'pris' });
      const jeton = nouveauJeton();
      const fiche: FichePseudo = { pseudo, jetonHache: await hacher(jeton), creeLe: existante?.creeLe ?? maintenant().toISOString(), vuLe: maintenant().toISOString() };
      // Pseudo neuf : rien ne doit rester d'un compte effacé (un envoi tardif a pu réécrire sa progression).
      // Un pseudo libéré par l'administrateur (fiche sans jeton) garde, lui, sa progression.
      if (!existante) await m.delete(`progression:${cle}`);
      await m.put(`pseudo:${cle}`, JSON.stringify(fiche), CONSERVATION_S);
      if (cleLimite) await m.put(cleLimite, String(creees + 1), finDeLHeure(maintenant()));
      return json(201, { pseudo, jeton });
    }

    if (chemin === '/api/progression' || route === 'POST /api/retours' || route === 'DELETE /api/moi') {
      const t = await testeur(req, m);
      if (!t) return json(401, { erreur: 'non-identifie' });

      if (route === 'GET /api/progression') {
        const p = await m.get(`progression:${t.cle}`);
        return p ? new Response(p, { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8' } }) : json(404);
      }
      if (route === 'PUT /api/progression') {
        const recue = normaliser(await lireCorps(req, PROGRESSION_MAX));
        if (!recue) return json(400, { erreur: 'invalide' });
        const brut = await m.get(`progression:${t.cle}`);
        const gardee = brut ? normaliser(JSON.parse(brut)) : null;
        const fusion = gardee ? fusionner(gardee, recue) : recue;
        await m.put(`progression:${t.cle}`, JSON.stringify(fusion), CONSERVATION_S);
        // Prolonger la fiche du pseudo avec la progression, au plus une fois par semaine (quota d'écritures).
        const vu = Date.parse(t.fiche.vuLe ?? t.fiche.creeLe);
        if (!(maintenant().getTime() - vu < PROLONGER_FICHE_MS))
          await m.put(`pseudo:${t.cle}`, JSON.stringify({ ...t.fiche, vuLe: maintenant().toISOString() }), CONSERVATION_S);
        return json(204);
      }
      if (route === 'POST /api/retours') {
        const cleLimite = `limite:${t.cle}:${minute(maintenant())}`;
        const deja = Number((await m.get(cleLimite)) ?? 0);
        if (deja >= RETOURS_PAR_MINUTE) return json(429, { erreur: 'trop-de-retours' });
        await m.put(cleLimite, String(deja + 1), 120);
        const d = await lireCorps(req);
        if (!retourValide(d)) return json(400, { erreur: 'invalide' });
        if (await m.get(`retour-id:${d.id}`)) return json(200, { deja: true });
        const recuLe = maintenant().toISOString();
        await m.put(`retour:${recuLe}:${d.id}`, JSON.stringify({ ...d, pseudo: t.fiche.pseudo, cle: t.cle, recuLe }), CONSERVATION_S);
        await m.put(`retour-id:${d.id}`, recuLe, CONSERVATION_S);
        return json(201);
      }
      if (route === 'DELETE /api/moi') {
        // Droit à l'effacement : pseudo, progression et retours du testeur ; le pseudo redevient libre.
        for (const k of await m.list('retour:')) {
          const brut = await m.get(k);
          const r = brut ? (JSON.parse(brut) as { id?: string; pseudo?: string; cle?: string }) : null;
          // Les retours récents portent la clé du pseudo ; les anciens, seulement le nom affiché.
          if (!r || (r.cle ? r.cle !== t.cle : cleDePseudo(r.pseudo ?? '') !== t.cle)) continue;
          await m.delete(k);
          if (r.id) await m.delete(`retour-id:${r.id}`);
        }
        await m.delete(`progression:${t.cle}`);
        await m.delete(`pseudo:${t.cle}`);
        return json(204);
      }
      return json(405);
    }

    if (chemin.startsWith('/api/admin/')) {
      if (!estAdmin(req, env.cleAdmin)) return json(401, { erreur: 'non-autorise' });
      if (route === 'GET /api/admin/retours') {
        const cles = await m.list('retour:');
        const liste = await Promise.all(cles.map(async (k) => JSON.parse((await m.get(k))!) as { recuLe: string }));
        return json(200, liste.sort((a, b) => a.recuLe.localeCompare(b.recuLe)));
      }
      if (route === 'GET /api/admin/testeurs') {
        const cles = await m.list('pseudo:');
        const liste = await Promise.all(
          cles.map(async (k) => {
            const f = JSON.parse((await m.get(k))!) as FichePseudo;
            const p = await m.get(`progression:${k.slice('pseudo:'.length)}`);
            return { pseudo: f.pseudo, creeLe: f.creeLe, progression: p ? (JSON.parse(p) as Progression) : null };
          }),
        );
        return json(200, liste);
      }
      if (route === 'POST /api/admin/liberer') {
        const d = (await lireCorps(req)) as { pseudo?: unknown };
        const cle = typeof d?.pseudo === 'string' ? cleDePseudo(d.pseudo) : '';
        const fiche = cle ? await lireFiche(m, cle) : null;
        if (!fiche) return json(404);
        await m.put(`pseudo:${cle}`, JSON.stringify({ ...fiche, jetonHache: '' }), CONSERVATION_S);
        return json(204);
      }
    }
    return json(404);
  } catch (e) {
    // Une panne du stockage (quota dépassé…) n'est pas la faute du client : il doit garder et renvoyer.
    if (e instanceof ErreurTaille) return json(413, { erreur: 'trop-grand' });
    if (e instanceof ErreurType) return json(415, { erreur: 'json-attendu' });
    return e instanceof ErreurEntree ? json(400, { erreur: 'invalide' }) : json(503, { erreur: 'indisponible' });
  }
}
