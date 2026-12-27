/*
 * Lire une partie collée (PGN, avec ou sans en-têtes, notation anglaise ou française).
 * Lecture maison plutôt que celle de chess.js : elle nomme le coup fautif, lit le français et refuse les variantes.
 */
import { Chess } from 'chess.js';

export type Resultat = '1-0' | '0-1' | '1/2-1/2';

export interface PartieLue {
  /** UCI séparés par des espaces. */
  coups: string;
  resultat?: Resultat;
  /** AAAA-MM-JJ */
  date?: string;
  /** Pour aider l'élève à reconnaître sa couleur ; jamais enregistrés. */
  noms: { w?: string; b?: string };
  /** Cadence, telle que le site l'écrit : « 600+5 ». */
  controle?: string;
  /** Secondes restantes après chaque coup de chaque camp ; absent si un seul temps manque. */
  pendules?: { w: number[]; b: number[] };
}

/** Cinq coups de chaque camp : en dessous, il n'y a rien à revoir. */
export const DEMI_COUPS_MIN = 10;
const TEXTE_MAX = 100_000;
const DEPART = new Chess().fen();
const FRANCAIS: Record<string, string> = { R: 'K', D: 'Q', T: 'R', F: 'B', C: 'N' };

export function issuePour(r: Resultat, camp: 'w' | 'b'): 'victoire' | 'defaite' | 'nulle' {
  if (r === '1/2-1/2') return 'nulle';
  return (r === '1-0') === (camp === 'w') ? 'victoire' : 'defaite';
}

/** Résultat écrit sur l'échiquier : mat ou pat. Une répétition ne compte que si les joueurs l'ont réclamée. */
export function resultatCertain(jeu: Chess): Resultat | undefined {
  if (jeu.isCheckmate()) return jeu.turn() === 'w' ? '0-1' : '1-0';
  return jeu.isStalemate() ? '1/2-1/2' : undefined;
}

function sansVariantes(t: string): string {
  let r = '';
  let niveau = 0;
  for (const c of t) {
    if (c === '(') niveau++;
    else if (c === ')') niveau = Math.max(0, niveau - 1);
    else if (!niveau) r += c;
  }
  return r;
}

function lireDate(t: string | undefined): string | undefined {
  const m = t?.match(/^(\d{4})[.-](\d{2})[.-](\d{2})$/);
  if (!m) return undefined;
  const iso = `${m[1]}-${m[2]}-${m[3]}`;
  const d = new Date(`${iso}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(iso) ? iso : undefined;
}

/** Remplace, dans le texte, les commentaires par le temps qu'ils donnent. */
const TEMPS = '⏱';
function tempsDuCommentaire(c: string): string {
  const m = /\[%clk\s+(\d+):(\d{1,2}):(\d{1,2}(?:\.\d+)?)\]/.exec(c);
  return m ? ` ${TEMPS}${Math.round(Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]))} ` : ' ';
}

export function lirePartie(texte: string): PartieLue | { erreur: string } {
  if (!texte.trim()) return { erreur: 'Colle d’abord le texte de ta partie.' };
  if (texte.length > TEXTE_MAX) return { erreur: 'Ce texte est trop long pour une seule partie.' };

  const entetes = new Map<string, string>();
  let doublon = false;
  let corps = texte.replace(/^[^\S\n]*\[(\w+)\s+"(.*)"\][^\S\n]*$/gm, (_, cle: string, valeur: string) => {
    doublon ||= entetes.has(cle);
    entetes.set(cle, valeur.trim());
    return '';
  });
  const UNE_SEULE = { erreur: 'Il y a plusieurs parties dans ce texte. Colle-en une seule.' };
  if (doublon) return UNE_SEULE;
  const variante = entetes.get('Variant');
  if (variante && !/^(standard|chess)$/i.test(variante)) return { erreur: 'C’est une variante des échecs : je ne sais revoir que les parties classiques.' };
  const depart = entetes.get('FEN');
  if (depart && depart !== DEPART) return { erreur: 'Cette partie n’a pas la position de départ habituelle : je ne peux pas la revoir.' };

  corps = sansVariantes(corps.replaceAll(TEMPS, ' ').replace(/\{[^}]*\}/g, tempsDuCommentaire).replace(/;.*$/gm, ' '))
    .replace(/\$\d+/g, ' ')
    .replace(/\be\.p\./g, ' ');
  const mots = corps.split(/\s+/).flatMap((m) => {
    if (/^(1-0|0-1|1\/2-1\/2|½-½|\*)$/.test(m)) return [m];
    const coup = m.replace(/^\d+(\.+|…)/, '').replace(/^(\.+|…)/, '').replace(/[!?]+$/, '');
    return coup && !/^\d+$/.test(coup) ? [coup] : [];
  });

  // Le « R » veut dire roi ou tour : la langue se décide sur tout le texte.
  const lettres = mots.filter((m) => /^[A-Z][a-h1-8x]/.test(m) || /=[A-Z]/.test(m)).join('');
  const langues = /[DTFC]/.test(lettres) ? [true] : /[KQBN]/.test(lettres) ? [false] : [false, true];
  let echec = { erreur: 'Je ne trouve aucun coup dans ce texte.' };
  for (const francais of langues) {
    const jeu = new Chess();
    const pendules: { w: number[]; b: number[] } = { w: [], b: [] };
    let resultat = entetes.get('Result');
    let fini = false;
    let erreur: { erreur: string } | null = null;
    for (const mot of mots) {
      if (mot.startsWith(TEMPS)) {
        const n = jeu.history().length;
        // Le temps suit son coup : un seul par coup, sinon le compte final ne tombera pas juste.
        if (n) pendules[jeu.turn() === 'w' ? 'b' : 'w'].push(Number(mot.slice(1)));
        continue;
      }
      if (/^(1-0|0-1|1\/2-1\/2|½-½|\*)$/.test(mot)) {
        if (mot !== '*') resultat = mot.replace('½-½', '1/2-1/2');
        fini = true;
        continue;
      }
      if (fini) return UNE_SEULE;
      const san = (francais ? mot.replace(/[RDTFC]/g, (l) => FRANCAIS[l]) : mot).replace(/0/g, 'O');
      try {
        jeu.move(san);
      } catch {
        const montre = mot.length > 12 ? `${mot.slice(0, 12)}…` : mot;
        erreur = { erreur: `Je ne comprends pas le coup ${jeu.moveNumber()} des ${jeu.turn() === 'w' ? 'Blancs' : 'Noirs'} : « ${montre} ».` };
        break;
      }
    }
    if (erreur) {
      echec = erreur;
      continue;
    }
    const historique = jeu.history({ verbose: true });
    if (!historique.length) return echec;
    if (historique.length < DEMI_COUPS_MIN) return { erreur: 'Cette partie est trop courte : il faut au moins cinq coups de chaque camp.' };
    const connu = resultat === '1-0' || resultat === '0-1' || resultat === '1/2-1/2' ? resultat : undefined;
    const controle = entetes.get('TimeControl');
    const n = historique.length;
    return {
      coups: historique.map((c) => c.from + c.to + (c.promotion ?? '')).join(' '),
      resultat: resultatCertain(jeu) ?? connu,
      date: lireDate(entetes.get('Date')) ?? lireDate(entetes.get('UTCDate')),
      noms: { w: entetes.get('White'), b: entetes.get('Black') },
      ...(controle && /^\d{1,7}([+/]\d{1,7})?$/.test(controle) && { controle }),
      ...(pendules.w.length === Math.ceil(n / 2) && pendules.b.length === Math.floor(n / 2) && { pendules }),
    };
  }
  return echec;
}
