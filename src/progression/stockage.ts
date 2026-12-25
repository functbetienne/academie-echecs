import type { Progression } from './types';
import { assainir } from './assainir';
import { fusionner } from './fusion';
import { progressionVide } from './verrou';

export type EtatSauvegarde = 'synchronise' | 'en-attente' | 'hors-ligne';

const CLE_CACHE = 'academie.progression';
const URL_API = '/api/progression';
const DELAI_NOUVEL_ESSAI_MS = 10_000;
/** Les navigateurs refusent un envoi « keepalive » de plus de 64 Ko : au-delà, l'envoi part sans cette garantie. */
export const KEEPALIVE_MAX = 60_000;

export interface Stockage {
  charger(): Promise<Progression>;
  enregistrer(p: Progression): void;
  etat(): EtatSauvegarde;
  /** Envoie tout de suite ce qui attend (fermeture de la page : keepalive). */
  envoyerMaintenant(): void;
  surChangementEtat(f: (e: EtatSauvegarde) => void): void;
}

function lireCache(cache: Pick<Storage, 'getItem'>): Progression | null {
  try {
    const brut = cache.getItem(CLE_CACHE);
    const p = brut ? (JSON.parse(brut) as Progression) : null;
    return p && p.version === 1 ? p : null;
  } catch {
    return null;
  }
}

/**
 * Le fichier du serveur est la source de vérité ; le cache du navigateur garantit
 * qu'aucune progression n'est perdue si le serveur est arrêté. La plus récente (majLe) gagne.
 */
export function creerStockage(deps: {
  fetch: typeof fetch;
  cache: Pick<Storage, 'getItem' | 'setItem'>;
  delaiMs?: number;
  /**
   * Espacer plutôt que regrouper (version en ligne, quota d'écritures) : un enregistrement ne repousse pas
   * l'envoi déjà prévu, donc une activité continue part au plus une fois par délai.
   */
  espacer?: boolean;
}): Stockage {
  const delai = deps.delaiMs ?? 1000;
  let etat: EtatSauvegarde = 'synchronise';
  const abonnes: ((e: EtatSauvegarde) => void)[] = [];
  let enAttente: Progression | null = null;
  let minuteur: ReturnType<typeof setTimeout> | null = null;
  let enVol = false; // un seul PUT à la fois, pour que les écritures arrivent dans l'ordre

  const changer = (e: EtatSauvegarde) => {
    if (e === etat) return;
    etat = e;
    for (const f of abonnes) f(e);
  };

  const planifier = (ms: number) => {
    if (minuteur && deps.espacer) return;
    if (minuteur) clearTimeout(minuteur);
    minuteur = setTimeout(() => void envoyer(), ms);
  };

  async function envoyer(keepalive = false) {
    if (minuteur) clearTimeout(minuteur);
    minuteur = null;
    const p = enAttente;
    if (!p || enVol) return;
    enVol = true;
    const corps = JSON.stringify(p);
    const garanti = keepalive && new TextEncoder().encode(corps).length <= KEEPALIVE_MAX;
    try {
      const r = await deps.fetch(URL_API, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: corps,
        ...(garanti ? { keepalive: true } : {}),
      });
      if (r.status === 413 || r.status === 415) {
        // Refus définitif (progression trop grande) : réessayer ne servirait qu'à user le quota.
        changer('hors-ligne');
        return;
      }
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      if (enAttente === p) {
        enAttente = null;
        changer('synchronise');
      }
    } catch {
      changer('hors-ligne');
      if (!minuteur) planifier(DELAI_NOUVEL_ESSAI_MS);
    } finally {
      enVol = false;
    }
    if (enAttente && enAttente !== p && !minuteur) planifier(delai);
  }

  function enregistrer(p: Progression) {
    try {
      deps.cache.setItem(CLE_CACHE, JSON.stringify(p));
    } catch {
      /* cache indisponible : le serveur reste la référence */
    }
    enAttente = p;
    if (etat !== 'hors-ligne') changer('en-attente');
    planifier(delai);
  }

  const charger = async (): Promise<Progression> => assainir(await lire());

  async function lire(): Promise<Progression> {
    const local = lireCache(deps.cache);
    let distant: Progression | null = null;
    try {
      const r = await deps.fetch(URL_API);
      if (r.status === 404) distant = null;
      else if (r.ok) distant = (await r.json()) as Progression;
      else throw new Error(`HTTP ${r.status}`);
    } catch {
      changer('hors-ligne');
      if (local) {
        enAttente = local; // sera recopiée sur disque dès le retour du serveur
        planifier(DELAI_NOUVEL_ESSAI_MS);
      }
      return local ?? progressionVide();
    }
    if (!local) return distant ?? progressionVide();
    const reunie = distant ? fusionner(distant, local) : local;
    // Le navigateur sait quelque chose que le disque ignore : on le recopie.
    if (JSON.stringify(reunie) !== JSON.stringify(distant)) enregistrer(reunie);
    return reunie;
  }

  return {
    charger,
    enregistrer,
    etat: () => etat,
    envoyerMaintenant: () => void envoyer(true),
    surChangementEtat: (f) => void abonnes.push(f),
  };
}
