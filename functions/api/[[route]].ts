/*
 * Adaptateur Cloudflare Pages : toutes les routes /api/* passent par traiter()
 * (src/en-ligne/api.ts), avec l'espace KV « ACADEMIE » comme magasin.
 */
import { traiter, type Magasin } from '../../src/en-ligne/api';

interface Env {
  ACADEMIE: KVNamespace;
  CLE_ADMIN: string;
}

function magasinKV(kv: KVNamespace): Magasin {
  return {
    get: (c) => kv.get(c),
    put: (c, v, ttl) => kv.put(c, v, ttl ? { expirationTtl: Math.max(60, ttl) } : undefined),
    delete: (c) => kv.delete(c),
    async list(prefixe) {
      const cles: string[] = [];
      let curseur: string | undefined;
      for (;;) {
        const r = await kv.list({ prefix: prefixe, cursor: curseur });
        cles.push(...r.keys.map((k) => k.name));
        if (r.list_complete) return cles;
        curseur = r.cursor;
      }
    },
  };
}

export const onRequest: PagesFunction<Env> = (ctx) =>
  traiter(ctx.request, { magasin: magasinKV(ctx.env.ACADEMIE), cleAdmin: ctx.env.CLE_ADMIN ?? '' });
