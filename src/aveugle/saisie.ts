/*
 * Lecture d'un coup tapé par l'élève, en notation française (« Cf3 », « exd5 », « O-O »),
 * en toutes lettres (« cavalier f3 », « petit roque ») ou en coordonnées (« e2e4 », « Cg1-f3 »).
 */
import type { Chess, Move, PieceSymbol, Square } from 'chess.js';

export type Lecture = { ok: true; coup: Move } | { ok: false; raison: string };

const LETTRES: Record<string, PieceSymbol> = { R: 'k', D: 'q', T: 'r', F: 'b', C: 'n' };
const MOTS: Record<string, string> = { roi: 'R', dame: 'D', tour: 'T', fou: 'F', cavalier: 'C', pion: '', prend: 'x' };
const NOMS: Record<PieceSymbol, { nom: string; aucun: string; pluriel: string; feminin: boolean }> = {
  k: { nom: 'roi', aucun: 'Aucun roi', pluriel: 'rois', feminin: false },
  q: { nom: 'dame', aucun: 'Aucune dame', pluriel: 'dames', feminin: true },
  r: { nom: 'tour', aucun: 'Aucune tour', pluriel: 'tours', feminin: true },
  b: { nom: 'fou', aucun: 'Aucun fou', pluriel: 'fous', feminin: false },
  n: { nom: 'cavalier', aucun: 'Aucun cavalier', pluriel: 'cavaliers', feminin: false },
  p: { nom: 'pion', aucun: 'Aucun pion', pluriel: 'pions', feminin: false },
};
const INCOMPRIS = 'Je n’ai pas compris ce coup. Exemples : e4, Cf3, exd5, O-O.';

interface Demande {
  /** Absent : n'importe quelle pièce (coordonnées seules). */
  piece?: PieceSymbol;
  vers: string;
  colonne?: string;
  rangee?: string;
  promotion?: PieceSymbol;
}

const promotionDe = (l?: string) => (l ? LETTRES[l.toUpperCase()] : undefined);

/**
 * Lectures possibles d'un texte nettoyé (« Cf3 », « cd5 », « e2e4 ») ; « cd5 » en a deux.
 * `prisePion` : le texte disait « cxd5 », la notation exacte d'une prise par le pion, et rien d'autre.
 */
function interpreter(t: string, prisePion: boolean): Demande[] {
  const coord = /^([RDTFC])?([a-h])([1-8])([a-h][1-8])=?([DTFC])?$/i.exec(t);
  if (coord && (!coord[1] || /[RDTFC]/.test(coord[1]))) {
    const [, lettre, colonne, rangee, vers, promo] = coord;
    return [{ piece: lettre ? LETTRES[lettre] : undefined, vers, colonne, rangee, promotion: promotionDe(promo) }];
  }
  const m = /^([RDTFCrtdfc])?([a-h])?([1-8])?([a-h][1-8])=?([DTFCdtfc])?$/.exec(t);
  if (!m) return [];
  const [, lettre, colonne, rangee, vers, promo] = m;
  const promotion = promotionDe(promo);
  const r: Demande[] = [];
  if (lettre && !prisePion) r.push({ piece: LETTRES[lettre.toUpperCase()], vers, colonne, rangee });
  // « c », « d », « f » minuscules peuvent aussi être la colonne d'un pion (« cd5 » : c prend d5).
  if (!lettre) r.push({ piece: 'p', vers, colonne, rangee, promotion });
  else if ('cdf'.includes(lettre) && !colonne && !rangee) r.push({ piece: 'p', vers, colonne: lettre, promotion });
  return r;
}

function correspond(c: Move, d: Demande): boolean {
  return (
    (!d.piece || c.piece === d.piece) &&
    c.to === d.vers &&
    (!d.colonne || c.from[0] === d.colonne) &&
    (!d.rangee || c.from[1] === d.rangee) &&
    (!c.promotion || c.promotion === (d.promotion ?? 'q'))
  );
}

const sanFr = (c: Move) => c.san.replace(/[KQRBN]/g, (l) => ({ K: 'R', Q: 'D', R: 'T', B: 'F', N: 'C' })[l]!).replace(/[+#]$/, '');

/** `pieceExigee` : une promotion doit nommer sa pièce ; sinon, c'est une dame. */
export function lireSaisie(jeu: Chess, saisie: string, { pieceExigee = false } = {}): Lecture {
  const legaux = jeu.moves({ verbose: true });
  const minuscule = saisie.trim().toLowerCase().replace(/\s+/g, ' ');
  const roque = /^(grand roque|[o0]-?[o0]-?[o0])$/.test(minuscule) ? 'q' : /^(petit roque|[o0]-?[o0])$/.test(minuscule) ? 'k' : null;
  if (roque) {
    const c = legaux.find((x) => x.flags.includes(roque));
    return c ? { ok: true, coup: c } : { ok: false, raison: `Le ${roque === 'k' ? 'petit' : 'grand'} roque n’est pas possible ici.` };
  }
  const lettres = saisie.trim().replace(/[a-zé]+/gi, (mot) => (mot.toLowerCase() in MOTS ? MOTS[mot.toLowerCase()] : mot));
  const prisePion = /^\s*[cdf]\s*[x×:]/.test(lettres);
  const demandes = interpreter(lettres.replace(/[\s\-x×:+#!?]/g, ''), prisePion);
  if (!demandes.length) return { ok: false, raison: INCOMPRIS };

  const lectures = demandes.map((d) => ({ d, coups: legaux.filter((c) => correspond(c, d)) }));
  // « cd5 » : si le pion et la pièce peuvent tous deux y aller, on ne devine pas.
  if (lectures.length === 2 && lectures.every((l) => l.coups.length)) {
    const [figure, pion] = lectures.map((l) => l.coups);
    const n = NOMS[figure[0].piece];
    const le = n.feminin ? 'la' : 'le';
    return {
      ok: false,
      raison: `Le pion et ${le} ${n.nom} peuvent aller en ${figure[0].to} : écris ${sanFr(pion[0])} pour le pion ou ${figure.map(sanFr).join(' ou ')} pour ${le} ${n.nom}.`,
    };
  }
  for (const { d, coups } of lectures) {
    if (coups.length === 1 && coups[0].promotion && !d.promotion && pieceExigee) {
      const vers = coups[0].san.replace(/=.*/, '');
      return { ok: false, raison: `Quelle pièce veux-tu ? Écris ${['D', 'T', 'F'].map((l) => `${vers}=${l}`).join(', ')} ou ${vers}=C.` };
    }
    if (coups.length === 1) return { ok: true, coup: coups[0] };
    if (coups.length > 1) {
      const nom = NOMS[coups[0].piece];
      const combien = coups.length === 2 ? 'Deux' : 'Plusieurs';
      const liste = coups.map(sanFr).join(' ou ');
      return { ok: false, raison: `${combien} ${nom.pluriel} peuvent aller en ${d.vers} : précise ${nom.feminin ? 'laquelle' : 'lequel'} (${liste}).` };
    }
  }
  const d = demandes[0];
  // Case de départ connue (clic ou « e2e4 ») : on parle de la pièce qui s'y trouve.
  if (d.colonne && d.rangee) {
    const de = `${d.colonne}${d.rangee}` as Square;
    const p = jeu.get(de);
    if (!p || p.color !== jeu.turn()) return { ok: false, raison: `Tu n’as pas de pièce en ${de}.` };
    if (jeu.inCheck()) return { ok: false, raison: 'Ton roi est en échec : ce coup ne le protège pas.' };
    const n = NOMS[p.type];
    return { ok: false, raison: `${n.feminin ? 'Ta' : 'Ton'} ${n.nom} en ${de} ne peut pas aller en ${d.vers}.` };
  }
  if (jeu.inCheck()) return { ok: false, raison: 'Ton roi est en échec : ce coup ne le protège pas.' };
  const refus = `${d.piece ? NOMS[d.piece].aucun : 'Aucune pièce'} ne peut aller en ${d.vers}.`;
  // « cxe5 » alors que seul le cavalier peut prendre : on le dit, sans jouer à sa place.
  const figure = prisePion ? legaux.filter((c) => c.to === d.vers && c.piece === LETTRES[d.colonne!.toUpperCase()]) : [];
  if (!figure.length) return { ok: false, raison: refus };
  const n = NOMS[figure[0].piece];
  return { ok: false, raison: `${refus} Pour ${n.feminin ? 'la' : 'le'} ${n.nom}, écris ${figure.map(sanFr).join(' ou ')}, avec une majuscule.` };
}
