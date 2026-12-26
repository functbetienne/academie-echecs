/*
 * Le conseil d'une partie rapportée : un seul, le premier qui se vérifie sur l'échiquier.
 * Il dit un fait de la partie, jamais une cause supposée (spec 2026-12-26-vraies-parties-design.md).
 */
import { Chess } from 'chess.js';
import { cibleDe, clouages, detecterThemes, pieces, VALEUR, type Piece, type Theme } from '../contenu/themes';
import type { Module } from '../contenu/types';
import { deUci, rejouer, sanFrancais, texteCout } from '../jeu/analyse';
import type { Moment, VraiePartie } from '../progression/types';

/** Où mène le conseil ; plusieurs leçons : la première ouverte. */
export type Cible = { theme: Theme } | { modules: string[] } | { revision: true } | null;

export interface Conseil {
  regle: 'mat' | 'piece' | 'theme' | 'roi' | 'ouverture' | 'menace' | 'aucune';
  texte: string;
  cible: Cible;
  /** Position montrée à côté du conseil, et le coup dont il parle. */
  fen?: string;
  fleche?: string;
}

/** Un mat permis ne compte d'abord que si la partie n'était pas déjà perdue : il coûte alors sept pions ou plus. */
const COUT_MAT_PERMIS = 700;
const NOMS = { p: 'le pion', n: 'le cavalier', b: 'le fou', r: 'la tour', q: 'la dame', k: 'le roi' };
const TIENS = { p: 'ton pion', n: 'ton cavalier', b: 'ton fou', r: 'ta tour', q: 'ta dame', k: 'ton roi' };

const numero = (demiCoup: number) => Math.floor(demiCoup / 2) + 1;
const cout = (m: Moment) => m.rang ?? (m.sorte === 'perte' ? m.valeur : 1000);
const parCout = (moments: Moment[]) => [...moments].sort((a, b) => cout(b) - cout(a));
const nommer = (p: Piece) => (p.type === 'k' ? NOMS.k : `${NOMS[p.type]} ${p.case}`);
const apres = (fen: string, uci: string) => {
  const c = new Chess(fen);
  return { coup: c.move(deUci(uci)), c };
};

export const plusCouteux = (moments: Moment[]): Moment | undefined => parCout(moments)[0];

/** La réponse de l'élève à « Où la partie a-t-elle basculé ? », face au moment le plus coûteux. */
export function comparerBascule(bascule: number | undefined, moments: Moment[]): string {
  const m = plusCouteux(moments);
  if (!m) return 'Je ne vois aucune erreur nette de ta part.';
  const vrai = numero(m.demiCoup);
  if (bascule === undefined || bascule < 0) return `Ton erreur la plus coûteuse est au coup ${vrai}.`;
  const dit = numero(bascule);
  return Math.abs(dit - vrai) <= 1
    ? `Tu pensais au coup ${dit} : c’est bien là${dit === vrai ? '' : `, au coup ${vrai},`} que ton erreur la plus coûteuse est arrivée.`
    : `Tu pensais au coup ${dit}. Ton erreur la plus coûteuse est plutôt au coup ${vrai}.`;
}

function mat(moments: Moment[]): Conseil | null {
  const m = moments.find((x) => x.sorte === 'mat-rate' || (x.sorte === 'mat-permis' && cout(x) >= COUT_MAT_PERMIS));
  if (!m) return null;
  const base = { regle: 'mat' as const, cible: { theme: 'mat' as const }, fen: m.fen };
  if (m.sorte === 'mat-permis')
    return {
      ...base,
      fleche: m.joue,
      texte: `Au coup ${numero(m.demiCoup)}, ${sanFrancais(m.fen, m.joue)} permettait un mat en ${m.valeur}. Avant de jouer, cherche les échecs que ton adversaire pourra donner.`,
    };
  const san = sanFrancais(m.fen, m.acceptes[0]);
  const suite = m.valeur === 1 ? 'donnait mat' : `menait au mat en ${m.valeur} coups`;
  const methode = /[+#]$/.test(san) ? 'Commence par regarder tous tes échecs.' : 'Il ne commence pas par un échec : cherche aussi les coups qui enferment le roi.';
  return { ...base, fleche: m.acceptes[0], texte: `Au coup ${numero(m.demiCoup)}, ${san} ${suite}. ${methode}` };
}

/** Après une erreur, l'adversaire a pris une pièce et au moins deux points de plus que l’élève dans les deux échanges suivants. */
function piecePerdue(p: Pick<VraiePartie, 'coups' | 'camp'>, moments: Moment[]): Conseil | null {
  const h = rejouer(p).history({ verbose: true });
  const solde = (de: number, a: number) =>
    h.slice(Math.max(0, de), a).reduce((s, c) => s + (c.captured ? VALEUR[c.captured] * (c.color === p.camp ? -1 : 1) : 0), 0);
  for (const m of moments) {
    const d = m.demiCoup;
    // Compté aussi depuis le coup d'avant : la fin d'un échange déjà commencé n'est pas une pièce perdue.
    if (m.sorte !== 'perte' || solde(d, d + 5) < 2 || solde(d - 2, d + 5) < 2) continue;
    const prises = h.slice(d + 1, d + 5).filter((c) => c.color !== p.camp && c.captured && VALEUR[c.captured] >= 3);
    const prise = prises.sort((a, b) => VALEUR[b.captured!] - VALEUR[a.captured!])[0];
    if (!prise) continue;
    const points = p.camp === 'w' ? '.' : '…';
    return {
      regle: 'piece',
      cible: { theme: 'gain' },
      fen: prise.before,
      fleche: prise.from + prise.to,
      texte: `Après ${numero(d)}${points}${sanFrancais(m.fen, m.joue)}, ton adversaire a pris ${TIENS[prise.captured!]} en ${prise.to}, sans que tu récupères autant. Avant de jouer, regarde ce qu’il pourra prendre.`,
    };
  }
  return null;
}

/** Ce que le meilleur coup manqué faisait de sûr, en clair ; null si rien ne se vérifie. */
function idee(m: Moment): { theme: Theme; texte: string } | null {
  const uci = m.acceptes[0];
  const san = sanFrancais(m.fen, uci);
  const { coup, c } = apres(m.fen, uci);
  const nous = coup.color;
  const debut = `Au coup ${numero(m.demiCoup)}, ${san}`;
  // D'abord la prise : si le coup gagne une pièce, le reste n'est qu'un détail.
  if (coup.captured && VALEUR[coup.captured] >= 3) {
    const defendue = c.attackers(coup.to, c.turn()).length > 0;
    if (!defendue) return { theme: 'gain', texte: `${debut} prenait ${NOMS[coup.captured]}, que rien ne défendait. Avant de jouer, regarde toutes les prises possibles.` };
    if (VALEUR[coup.captured] - VALEUR[coup.piece] >= 2)
      return { theme: 'gain', texte: `${debut} prenait ${NOMS[coup.captured]} avec ${coup.piece === 'p' ? 'un simple pion' : 'une pièce moins forte'}. Avant de jouer, regarde toutes les prises possibles.` };
    return null;
  }
  // Une pièce que l'adversaire peut prendre sans y perdre : fourchette ou clouage ne suffisent plus à expliquer le coup.
  const soutenue = c.attackers(coup.to, nous).length > 0;
  const forte = VALEUR[coup.promotion ?? coup.piece];
  const prenable = c.moves({ verbose: true }).some((x) => x.to === coup.to && !(soutenue && VALEUR[x.piece] - forte >= 2));
  const themes = detecterThemes(m.fen, [uci]);
  if (themes.includes('promotion')) return { theme: 'promotion', texte: `${debut} transformait ton pion. Un pion si près du but passe avant le reste.` };
  if (prenable) return null;
  const mobile = c.get(coup.to)!;
  const adverses = pieces(c).filter((x) => x.couleur !== nous);
  if (themes.includes('fourchette')) {
    const cibles = adverses
      .filter((x) => c.attackers(x.case, nous).includes(coup.to) && cibleDe(c, mobile.type, x))
      .sort((a, b) => VALEUR[b.type] - VALEUR[a.type]);
    const methode = c.inCheck() ? 'Avant de jouer, regarde d’abord tous tes échecs.' : 'Cherche les coups qui attaquent deux pièces d’un coup.';
    return { theme: 'fourchette', texte: `${debut} attaquait à la fois ${nommer(cibles[0])} et ${nommer(cibles[1])} : une fourchette. ${methode}` };
  }
  if (themes.includes('clouage')) {
    const avant = new Set(clouages(new Chess(m.fen), nous).map(([cloue]) => cloue));
    const nouveau = clouages(c, nous).find(([cloue, par]) => par === coup.to && !avant.has(cloue));
    const cloue = nouveau && adverses.find((x) => x.case === nouveau[0]);
    if (cloue) {
      const sans = new Chess(c.fen());
      sans.remove(cloue.case);
      const derriere = adverses.find((x) => x !== cloue && sans.attackers(x.case, nous).includes(coup.to) && !c.attackers(x.case, nous).includes(coup.to));
      // Devant une pièce qui ne vaut pas plus que le cloueur, rien ne retient vraiment la pièce clouée.
      if (derriere && VALEUR[derriere.type] > forte)
        return { theme: 'clouage', texte: `${debut} clouait ${nommer(cloue)} devant ${nommer(derriere)}. Cherche les pièces adverses alignées.` };
    }
  }
  return null;
}

function theme(moments: Moment[]): Conseil | null {
  for (const m of moments) {
    const i = m.sorte === 'perte' ? idee(m) : null;
    if (i) return { regle: 'theme', cible: { theme: i.theme }, texte: i.texte, fen: m.fen, fleche: m.acceptes[0] };
  }
  return null;
}

function roiAuCentre(p: Pick<VraiePartie, 'coups' | 'camp'>, moments: Moment[]): Conseil | null {
  const h = rejouer(p).history({ verbose: true });
  const roque = h.findIndex((c) => c.color === p.camp && /^O-O/.test(c.san));
  const m = [...moments].sort((a, b) => a.demiCoup - b.demiCoup).find((x) => {
    if (x.demiCoup < 24 || (roque >= 0 && roque < x.demiCoup)) return false;
    const l = pieces(new Chess(x.fen));
    const roi = l.find((y) => y.type === 'k' && y.couleur === p.camp)!;
    return 'de'.includes(roi.case[0]) && new Set(l.filter((y) => y.type === 'q').map((y) => y.couleur)).size === 2;
  });
  if (!m) return null;
  return {
    regle: 'roi',
    cible: { modules: ['n2-roi-f7', 'n1-roi'] },
    fen: m.fen,
    texte: `Au coup ${numero(m.demiCoup)}, ton roi était encore au centre, avec les dames sur l’échiquier. La prochaine fois, mets-le à l’abri plus tôt.`,
  };
}

/** L'élève a suivi au moins trois coups d'une ligne enseignée, puis l'a quittée le premier. */
function ouverture(p: Pick<VraiePartie, 'coups' | 'camp'>, moments: Moment[], ouvertures: Module[]): Conseil | null {
  const coups = p.coups.split(' ');
  const depart = new Chess().fen();
  let mieux: { module: Module; k: number; attendu?: string } | null = null;
  for (const module of ouvertures)
    for (const b of module.etapes.flatMap((e) => e.blocs)) {
      if (b.type !== 'ligne' || b.fen !== depart) continue;
      const ligne = b.coups.map((c) => c.uci);
      let k = 0;
      while (k < ligne.length && k < coups.length && ligne[k] === coups[k]) k++;
      if (!mieux || k > mieux.k) mieux = { module, k, attendu: ligne[k] };
    }
  if (!mieux?.attendu || mieux.k < 6 || mieux.k >= coups.length) return null;
  const { module, k, attendu } = mieux;
  const eleve = k % 2 === (p.camp === 'w' ? 0 : 1);
  if (!eleve || !moments.some((m) => m.demiCoup >= k && m.demiCoup < 20)) return null;
  const fen = rejouer({ coups: coups.slice(0, k).join(' ') }).fen();
  return {
    regle: 'ouverture',
    cible: { modules: [module.id] },
    fen,
    fleche: attendu,
    texte: `Au coup ${numero(k)}, tu as quitté la ligne de la leçon « ${module.titre.replace(/'/g, '’')} » : elle continue par ${sanFrancais(fen, attendu)}. Relis-la avant ta prochaine partie.`,
  };
}

/** `ouvertures` : les modules d'ouverture déjà ouverts à l'élève. */
export function conseiller(p: Pick<VraiePartie, 'coups' | 'camp' | 'moments'>, ouvertures: Module[]): Conseil {
  const moments = parCout(p.moments ?? []);
  if (!moments.length) return { regle: 'aucune', cible: null, texte: 'Aucune erreur nette dans cette partie. Joues-en une autre, et rapporte-la.' };
  const pire = moments[0];
  const meilleur = sanFrancais(pire.fen, pire.acceptes[0]);
  const methode = /[x+]/.test(meilleur) ? 'Avant chaque coup, regarde d’abord les échecs et les prises.' : 'Avant chaque coup, regarde d’abord ce que ton adversaire menace.';
  return (
    mat(moments) ??
    piecePerdue(p, moments) ??
    theme(moments) ??
    roiAuCentre(p, moments) ??
    ouverture(p, moments, ouvertures) ?? {
      regle: 'menace',
      cible: { revision: true },
      fen: pire.fen,
      fleche: pire.acceptes[0],
      texte: `Au coup ${numero(pire.demiCoup)}, tu as joué ${sanFrancais(pire.fen, pire.joue)}. ${texteCout(pire)} Le meilleur était ${meilleur}. ${methode}`,
    }
  );
}
