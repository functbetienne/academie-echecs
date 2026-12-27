/*
 * Les dernières parties d'un pseudo, lues sur Lichess ou Chess.com (adresses publiques, sans compte ni mot de passe).
 * Le navigateur les demande lui-même : ni le pseudo ni la liste ne passent par le serveur de l'Académie.
 */
import type { VraiePartie } from '../progression/types';
import { issuePour, lirePartie } from './lecture';

export type Site = 'lichess' | 'chesscom';
export const NOMS_SITES: Record<Site, string> = { lichess: 'Lichess', chesscom: 'Chess.com' };

export interface PartieTrouvee extends Pick<VraiePartie, 'coups' | 'camp' | 'issue' | 'date' | 'controle' | 'pendules'> {
  /** Montrés dans la liste, jamais enregistrés. */
  adversaire: string;
  cadence: string;
}

export const PARTIES_MONTREES = 20;
/** Un peu plus que montré : quelques-unes seront trop courtes ou sans résultat. */
const LICHESS_DEMANDEES = 30;
/** Chess.com range les parties par mois ; au-delà de six mois joués, on s'arrête. */
const MOIS_MAX = 6;
const ATTENTE_MAX = 20_000;
const CHESSCOM = 'https://api.chess.com/pub/player/';
const LICHESS = 'https://lichess.org/api/games/user/';

const CADENCES: Record<string, string> = {
  ultraBullet: 'ultrabullet', bullet: 'bullet', blitz: 'blitz', rapid: 'rapide', classical: 'classique',
  correspondence: 'correspondance', daily: 'correspondance',
};

class Refus extends Error {
  constructor(readonly statut: number) {
    super(`HTTP ${statut}`);
  }
}

const jourLocal = (ms: number) => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

function trouvee(pgn: string, camp: 'w' | 'b', fin: number, cadence: string): PartieTrouvee | null {
  const lue = lirePartie(pgn);
  if ('erreur' in lue || !lue.resultat) return null;
  return {
    coups: lue.coups,
    camp,
    issue: issuePour(lue.resultat, camp),
    date: jourLocal(fin),
    adversaire: lue.noms[camp === 'w' ? 'b' : 'w'] ?? '',
    cadence: CADENCES[cadence] ?? '',
    ...(lue.controle && { controle: lue.controle }),
    ...(lue.pendules && { pendules: lue.pendules[camp] }),
  };
}

/** Garde les premières parties lisibles : les suivantes ne sont même pas rejouées. */
function garder<T>(parties: T[], lire: (p: T) => PartieTrouvee | null, dans: PartieTrouvee[]): void {
  for (const p of parties) {
    if (dans.length >= PARTIES_MONTREES) return;
    const t = lire(p);
    if (t) dans.push(t);
  }
}

interface PartieLichess {
  variant: string;
  speed: string;
  lastMoveAt: number;
  players: { white: { user?: { id: string } } };
  pgn: string;
}

interface PartieChessCom {
  rules: string;
  time_class: string;
  end_time: number;
  white: { username: string };
  pgn?: string;
}

type Demande = (url: string, accepte?: string) => Promise<Response>;

async function surLichess(pseudo: string, demande: Demande): Promise<PartieTrouvee[]> {
  const parametres = new URLSearchParams({ max: String(LICHESS_DEMANDEES), pgnInJson: 'true', finished: 'true', ongoing: 'false', clocks: 'true' });
  const texte = await (await demande(`${LICHESS}${pseudo}?${parametres}`, 'application/x-ndjson')).text();
  const parties: PartieLichess[] = texte.split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l));
  const r: PartieTrouvee[] = [];
  garder(parties.filter((p) => p.variant === 'standard'), (p) => trouvee(p.pgn, p.players.white.user?.id === pseudo ? 'w' : 'b', p.lastMoveAt, p.speed), r);
  return r;
}

async function surChessCom(pseudo: string, demande: Demande): Promise<PartieTrouvee[]> {
  const base = `${CHESSCOM}${pseudo}/games/`;
  const { archives } = (await (await demande(`${base}archives`)).json()) as { archives: string[] };
  // La liste donne des adresses toutes faites : on n'en garde que le mois.
  const mois = archives.map((a) => a.match(/\/games\/(\d{4}\/\d{2})$/)?.[1]).filter((m) => m !== undefined && archives.includes(`${base}${m}`));
  const r: PartieTrouvee[] = [];
  for (const m of [...new Set(mois)].reverse().slice(0, MOIS_MAX)) {
    if (r.length >= PARTIES_MONTREES) break;
    const { games } = (await (await demande(base + m)).json()) as { games: PartieChessCom[] };
    const recentes = games.filter((p) => p.rules === 'chess' && p.pgn).sort((a, b) => b.end_time - a.end_time);
    garder(recentes, (p) => trouvee(p.pgn!, p.white.username.toLowerCase() === pseudo ? 'w' : 'b', p.end_time * 1000, p.time_class), r);
  }
  return r;
}

/** Les parties classiques terminées, la plus récente d'abord. `quitter` abandonne la demande. */
export async function dernieresParties(site: Site, saisi: string, f: typeof fetch, quitter?: AbortSignal): Promise<{ parties: PartieTrouvee[] } | { erreur: string }> {
  const pseudo = saisi.trim().toLowerCase();
  const nom = NOMS_SITES[site];
  if (!/^[a-z0-9_-]{2,30}$/.test(pseudo)) return { erreur: `Écris ton pseudo ${nom} : des lettres, des chiffres, « - » ou « _ ».` };
  const delai = AbortSignal.timeout(ATTENTE_MAX);
  const signal = quitter ? AbortSignal.any([quitter, delai]) : delai;
  const demande: Demande = async (url, accepte = 'application/json') => {
    const r = await f(url, { headers: { Accept: accepte }, credentials: 'omit', referrerPolicy: 'no-referrer', signal });
    if (!r.ok) throw new Refus(r.status);
    return r;
  };
  try {
    const parties = await (site === 'lichess' ? surLichess : surChessCom)(pseudo, demande);
    return parties.length ? { parties } : { erreur: `${nom} n’a aucune partie récente à montrer pour ce pseudo. Les variantes, comme Chess960, ne comptent pas.` };
  } catch (e) {
    const statut = e instanceof Refus ? e.statut : 0;
    if (statut === 404) return { erreur: `${nom} ne connaît pas ce pseudo. Vérifie l’orthographe, ou le site choisi.` };
    if (statut === 429) return { erreur: `${nom} reçoit trop de demandes. Réessaie dans une minute.` };
    return { erreur: `${nom} ne répond pas comme prévu. Réessaie plus tard, ou colle le texte de ta partie.` };
  }
}
