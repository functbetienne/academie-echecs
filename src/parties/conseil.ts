/*
 * Le conseil d'une partie rapportée : un seul, le premier qui se vérifie sur l'échiquier.
 * Il dit un fait de la partie, jamais une cause supposée (spec 2026-12-26-vraies-parties-design.md).
 */
import { Chess, type Move } from 'chess.js';
import { cibleDe, clouages, detecterThemes, pieces, VALEUR, type Piece, type Theme } from '../contenu/themes';
import type { Module } from '../contenu/types';
import { deUci, enPions, rejouer, sanFrancais, texteCout } from '../jeu/analyse';
import type { Glissade, Moment, VraiePartie } from '../progression/types';
import { GAIN_MIN, gainEchange, piecesCondamnees } from './echange';

/** Où mène le conseil ; plusieurs leçons : la première ouverte. */
export type Cible = { theme: Theme } | { modules: string[] } | { revision: true } | null;

export interface Conseil {
  regle: 'mat' | 'piece' | 'theme' | 'reprise' | 'replique' | 'roi' | 'ouverture' | 'pion' | 'echec' | 'attaque' | 'finale' | 'menace' | 'glissade' | 'aucune';
  texte: string;
  /** Le fait seul, sans la leçon de méthode qui le suit. */
  fait?: string;
  cible: Cible;
  /** Position montrée à côté du conseil, et le coup dont il parle. */
  fen?: string;
  fleche?: string;
  /** Le demi-coup dont il part ; absent s'il n'en vise aucun. */
  demiCoup?: number;
}

/** Moment où l'avantage net a changé de camp, du premier au dernier demi-coup du changement. */
export interface Tournant {
  de: number;
  a: number;
  pour: 'toi' | 'lui' | 'personne';
}

/** La phrase sur la bascule, et les passages de la partie qu'elle cite. */
export interface Bilan {
  texte: string;
  cites: Pick<Tournant, 'de' | 'a'>[];
}

/** Un mat permis ne compte d'abord que si la partie n'était pas déjà perdue : il coûte alors sept pions ou plus. */
const COUT_MAT_PERMIS = 700;
const NOMS = { p: 'le pion', n: 'le cavalier', b: 'le fou', r: 'la tour', q: 'la dame', k: 'le roi' };
const UN = { p: 'un pion', n: 'un cavalier', b: 'un fou', r: 'une tour', q: 'une dame', k: 'un roi' };
const TIENS = { p: 'ton pion', n: 'ton cavalier', b: 'ton fou', r: 'ta tour', q: 'ta dame', k: 'ton roi' };

const dire = (fait: string, methode: string) => ({ fait, texte: `${fait} ${methode}` });
const numero = (demiCoup: number) => Math.floor(demiCoup / 2) + 1;
const cout = (m: Moment) => m.rang ?? (m.sorte === 'perte' ? m.valeur : 1000);
const parCout = (moments: Moment[]) => [...moments].sort((a, b) => cout(b) - cout(a));
const nommer = (p: Piece) => (p.type === 'k' ? NOMS.k : `${NOMS[p.type]} ${p.case}`);
/** Coût minimal, en centipions par point perdu : en dessous, la pièce est tombée à cause d'un coup suivant. */
const COUT_PAR_POINT = 50;
/** « sauver » s'accorde avec la pièce. */
const pronom = (p: Piece) => ('rq'.includes(p.type) ? 'la' : 'le');
const apres = (fen: string, uci: string) => {
  const c = new Chess(fen);
  return { coup: c.move(deUci(uci)), c };
};

export const plusCouteux = (moments: Moment[]): Moment | undefined => parCout(moments)[0];

/** Avantage net : trois pions ; en dessous d'un pion et demi, il a disparu ; en dessous d'un demi-pion, il n'a pas commencé. */
const NET = 300;
const PERDU = 150;
const EQUILIBRE = 50;

/**
 * Où la partie a vraiment basculé, d'après les évaluations gardées. Un avantage net ne compte que s'il tient encore
 * après la réplique : une erreur que l'adversaire n'a pas punie n'a rien changé.
 */
export function tournants(p: Pick<VraiePartie, 'evaluations' | 'issue'>): Tournant[] {
  const v = p.evaluations ?? [];
  const net = (k: number, s: number) => s * v[k] >= NET;
  const r: Tournant[] = [];
  let camp = 0;
  v.forEach((x, k) => {
    const s = Math.sign(x);
    if (s === camp || !net(k, s) || (k + 1 < v.length && !net(k + 1, s))) return;
    let de = k;
    // Depuis le dernier équilibre. Une erreur du même camp au coup d'avant, restée impunie, fait partie du même tournant.
    for (let fin = k; fin >= 0 && net(fin, s); fin = de - 2) {
      de = fin;
      while (de > 0 && s * v[de - 1] >= EQUILIBRE) de--;
    }
    r.push({ de, a: k, pour: s > 0 ? 'toi' : 'lui' });
    camp = s;
  });
  if (camp && p.issue !== (camp > 0 ? 'victoire' : 'defaite')) {
    const de = v.map((_, k) => net(k, camp)).lastIndexOf(true) + 1;
    const a = v.map((x) => camp * x >= PERDU).lastIndexOf(true) + 1;
    if (a < v.length) r.push({ de, a, pour: 'personne' });
  }
  return r;
}

const lieu = (t: Pick<Tournant, 'de' | 'a'>) =>
  numero(t.de) === numero(t.a) ? `au coup ${numero(t.a)}` : `entre les coups ${numero(t.de)} et ${numero(t.a)}`;
const FAVEUR = { toi: ' en ta faveur', lui: ' en faveur de ton adversaire', personne: ' : l’avantage a disparu' };

function direTournants(bascule: number | undefined, l: Tournant[]): Bilan {
  const dit = bascule === undefined || bascule < 0 ? null : numero(bascule);
  const pres = (marge: number) => l.find((t) => dit !== null && dit >= numero(t.de) - marge && dit <= numero(t.a) + marge);
  const juste = pres(0) ?? pres(1);
  if (juste) {
    const precision = dit === numero(juste.de) && dit === numero(juste.a) ? '' : `, ${lieu(juste)},`;
    const quoi = juste.pour === 'personne' ? 'l’avantage a disparu' : `la partie a basculé${FAVEUR[juste.pour]}`;
    return { texte: `Tu pensais au coup ${dit} : c’est bien là${precision} que ${quoi}.`, cites: [juste] };
  }
  const debut = dit === null ? 'La partie a' : `Tu pensais au coup ${dit}. La partie a`;
  const dernier = l.at(-1)!;
  if (l.length > 2) return { texte: `${debut} basculé ${l.length} fois, la dernière ${lieu(dernier)}${FAVEUR[dernier.pour]}.`, cites: [dernier] };
  return { texte: `${debut} ${dit === null ? '' : 'plutôt '}basculé ${l.map((t) => lieu(t) + FAVEUR[t.pour]).join(', puis ')}.`, cites: l };
}

/** La réponse de l'élève à « Où la partie a-t-elle basculé ? », face aux tournants, ou au moment le plus coûteux s'il n'y en a pas. */
export function bilanBascule(bascule: number | undefined, moments: Moment[], glissade?: Glissade, l: Tournant[] = []): Bilan {
  if (!moments.length && glissade) return { texte: comparerPeriode(bascule, glissade), cites: [glissade] };
  const m = plusCouteux(moments);
  if (!m) return { texte: 'Je ne vois aucune erreur nette de ta part.', cites: [] };
  if (l.length) return direTournants(bascule, l);
  const cites = [{ de: m.demiCoup, a: m.demiCoup }];
  const vrai = numero(m.demiCoup);
  if (bascule === undefined || bascule < 0) return { texte: `Ton erreur la plus coûteuse est au coup ${vrai}.`, cites };
  const dit = numero(bascule);
  return {
    texte:
      Math.abs(dit - vrai) <= 1
        ? `Tu pensais au coup ${dit} : c’est bien là${dit === vrai ? '' : `, au coup ${vrai},`} que ton erreur la plus coûteuse est arrivée.`
        : `Tu pensais au coup ${dit}. Ton erreur la plus coûteuse est plutôt au coup ${vrai}.`,
    cites,
  };
}

export const comparerBascule = (...a: Parameters<typeof bilanBascule>): string => bilanBascule(...a).texte;

/** Quand le conseil part d'un autre coup que ceux du bilan, une phrase le dit ; sinon rien. */
export function relier(c: Conseil, b: Bilan): string {
  const { demiCoup } = c;
  if (demiCoup === undefined || !b.cites.length) return '';
  const n = numero(demiCoup);
  if (b.cites.some((t) => n >= numero(t.de) && n <= numero(t.a))) return '';
  return `Ton conseil, lui, revient sur un autre moment, le coup ${n}.`;
}

const periode = (g: Glissade) => `du coup ${numero(g.de)} au coup ${numero(g.a)}`;

function comparerPeriode(bascule: number | undefined, g: Glissade): string {
  if (bascule === undefined || bascule < 0) return `La partie n’a pas basculé d’un coup : elle a glissé ${periode(g)}.`;
  const dit = numero(bascule);
  return dit >= numero(g.de) && dit <= numero(g.a)
    ? `Tu pensais au coup ${dit} : c’est bien dans cette période.`
    : `Tu pensais au coup ${dit}. La partie a plutôt glissé ${periode(g)}.`;
}

export const matCourt = (moments: Moment[]): Moment | undefined =>
  moments.find((x) => x.sorte === 'mat-rate' || (x.sorte === 'mat-permis' && cout(x) >= COUT_MAT_PERMIS));

const menaitAuMat = (m: Moment) => (m.valeur === 1 ? 'donnait mat' : `menait au mat en ${m.valeur} coups`);

function mat(moments: Moment[]): Conseil | null {
  const m = matCourt(moments);
  if (!m) return null;
  const base = { regle: 'mat' as const, demiCoup: m.demiCoup, cible: { theme: 'mat' as const }, fen: m.fen };
  if (m.sorte === 'mat-permis')
    return {
      ...base,
      fleche: m.joue,
      texte: `Au coup ${numero(m.demiCoup)}, ${sanFrancais(m.fen, m.joue)} permettait un mat en ${m.valeur}. Avant de jouer, cherche les échecs que ton adversaire pourra donner.`,
    };
  const san = sanFrancais(m.fen, m.acceptes[0]);
  const methode = /[+#]$/.test(san) ? 'Commence par regarder tous tes échecs.' : 'Il ne commence pas par un échec : cherche aussi les coups qui enferment le roi.';
  return { ...base, fleche: m.acceptes[0], texte: `Au coup ${numero(m.demiCoup)}, ${san} ${menaitAuMat(m)}. ${methode}` };
}

/**
 * Rien ne prouve que cette erreur a coûté la pièce prise au demi-coup `prise` : la réplique adverse avait rendu
 * l'essentiel, ou un coup suivant de l'élève a tout perdu.
 */
function causeDouteuse(p: Pick<VraiePartie, 'coups' | 'evaluations'>, m: Moment, prise: number): boolean {
  const d = m.demiCoup;
  const borne = (k: number) => Math.max(-1000, Math.min(1000, p.evaluations?.[k] ?? NaN));
  // Une évaluation manquante ne prouve rien : on s'en tient alors à la réplique.
  if (Number.isNaN(borne(d) + borne(d + 1))) return prise > d + 1 && !!m.replique && p.coups.split(' ')[d + 1] !== m.replique;
  if (borne(d + 1) - borne(d) > m.valeur / 2) return true;
  return prise > d + 1 && borne(d + 1) - borne(d + 2) >= PERDU;
}

/** Après une erreur, l'adversaire a pris une pièce et au moins deux points de plus que l’élève dans les deux échanges suivants. */
export function piecePerdue(p: Pick<VraiePartie, 'coups' | 'camp' | 'evaluations'>, moments: Moment[]): Conseil | null {
  const h = rejouer(p).history({ verbose: true });
  const solde = (de: number, a: number) =>
    h.slice(Math.max(0, de), a).reduce((s, c) => s + (c.captured ? VALEUR[c.captured] * (c.color === p.camp ? -1 : 1) : 0), 0);
  for (const m of moments) {
    const d = m.demiCoup;
    // Compté aussi depuis le coup d'avant : la fin d'un échange déjà commencé n'est pas une pièce perdue.
    if (m.sorte !== 'perte' || solde(d, d + 5) < 2 || solde(d - 2, d + 5) < 2) continue;
    if (m.valeur < solde(d, d + 5) * COUT_PAR_POINT) continue;
    const prises = h.slice(d + 1, d + 5).filter((c) => c.color !== p.camp && c.captured && VALEUR[c.captured] >= 3);
    const prise = prises.sort((a, b) => VALEUR[b.captured!] - VALEUR[a.captured!])[0];
    if (!prise || causeDouteuse(p, m, h.indexOf(prise))) continue;
    const points = p.camp === 'w' ? '.' : '…';
    return {
      regle: 'piece',
      demiCoup: d,
      cible: { theme: 'gain' },
      fen: prise.before,
      fleche: prise.from + prise.to,
      texte: `Après ${numero(d)}${points}${sanFrancais(m.fen, m.joue)}, ton adversaire a pris ${TIENS[prise.captured!]} en ${prise.to}, sans que tu récupères autant. Avant de jouer, regarde ce qu’il pourra prendre.`,
    };
  }
  return null;
}

/** Ce que le meilleur coup manqué faisait de sûr, en clair ; null si rien ne se vérifie. */
export function idee(m: Moment): { theme: Theme; fait: string; texte: string } | null {
  const uci = m.acceptes[0];
  const san = sanFrancais(m.fen, uci);
  const { coup, c } = apres(m.fen, uci);
  const nous = coup.color;
  const debut = `Au coup ${numero(m.demiCoup)}, ${san}`;
  // D'abord la prise : si le coup gagne une pièce, le reste n'est qu'un détail.
  if (coup.captured && VALEUR[coup.captured] >= 3) {
    const defendue = c.attackers(coup.to, c.turn()).length > 0;
    if (!defendue) return { theme: 'gain', ...dire(`${debut} prenait ${NOMS[coup.captured]}, que rien ne défendait.`, 'Avant de jouer, regarde toutes les prises possibles.') };
    if (VALEUR[coup.captured] - VALEUR[coup.piece] >= 2)
      return { theme: 'gain', ...dire(`${debut} prenait ${NOMS[coup.captured]} avec ${coup.piece === 'p' ? 'un simple pion' : 'une pièce moins forte'}.`, 'Avant de jouer, regarde toutes les prises possibles.') };
    if (gainEchange(new Chess(m.fen), coup) >= GAIN_MIN)
      return { theme: 'gain', ...dire(`${debut} prenait ${NOMS[coup.captured]} et, toutes les reprises comptées, tu y gagnais.`, 'Avant de jouer, compte les pièces qui attaquent et celles qui défendent.') };
    return null;
  }
  // Une pièce que l'adversaire peut prendre sans y perdre : fourchette ou clouage ne suffisent plus à expliquer le coup.
  const soutenue = c.attackers(coup.to, nous).length > 0;
  const forte = VALEUR[coup.promotion ?? coup.piece];
  const prenable = c.moves({ verbose: true }).some((x) => x.to === coup.to && !(soutenue && VALEUR[x.piece] - forte >= 2));
  const themes = detecterThemes(m.fen, [uci]);
  if (themes.includes('promotion')) return { theme: 'promotion', ...dire(`${debut} transformait ton pion.`, 'Un pion si près du but passe avant le reste.') };
  if (prenable) return null;
  const mobile = c.get(coup.to)!;
  const adverses = pieces(c).filter((x) => x.couleur !== nous);
  if (themes.includes('fourchette')) {
    const cibles = adverses
      .filter((x) => c.attackers(x.case, nous).includes(coup.to) && cibleDe(c, mobile.type, x))
      .sort((a, b) => VALEUR[b.type] - VALEUR[a.type]);
    const methode = c.inCheck() ? 'Avant de jouer, regarde d’abord tous tes échecs.' : 'Cherche les coups qui attaquent deux pièces d’un coup.';
    return { theme: 'fourchette', ...dire(`${debut} attaquait à la fois ${nommer(cibles[0])} et ${nommer(cibles[1])} : une fourchette.`, methode) };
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
        return { theme: 'clouage', ...dire(`${debut} clouait ${nommer(cloue)} devant ${nommer(derriere)}.`, 'Cherche les pièces adverses alignées.') };
    }
  }
  const condamnees = piecesCondamnees(c, coup.to);
  if (condamnees.length === 1)
    return { theme: 'gain', ...dire(`${debut} attaquait ${nommer(condamnees[0])}, et rien ne pouvait plus ${pronom(condamnees[0])} sauver.`, 'Cherche les pièces adverses qui n’ont plus de bonne case.') };
  return null;
}

/** La réplique adverse, si le moment la connaît et qu'elle se joue bien. */
function lireReplique(m: Moment) {
  if (m.sorte === 'mat-rate' || !m.replique) return null;
  try {
    const { coup: joue, c: avant } = apres(m.fen, m.joue);
    const { coup, c } = apres(avant.fen(), m.replique);
    const coupJoue = `${numero(m.demiCoup)}${joue.color === 'w' ? '.' : '…'}${sanFrancais(m.fen, m.joue)}`;
    const debut = `Après ${coupJoue}, ton adversaire pouvait`;
    return { coupJoue, joue, avant, coup, c, debut, san: sanFrancais(avant.fen(), m.replique), montrer: { fen: avant.fen(), fleche: m.replique } };
  } catch {
    return null;
  }
}

/**
 * Points perdus après cette prise adverse, une fois jouée la meilleure réponse de l'élève : reprendre sur la case,
 * ou prendre une pièce ailleurs. Un pion pris ailleurs ne rachète pas une pièce.
 */
function perteNette(prise: Move, apresPrise: Chess): number {
  const reponses = apresPrise.moves({ verbose: true }).filter((x) => x.captured && (x.to === prise.to || VALEUR[x.captured] >= 3)).map((x) => gainEchange(apresPrise, x));
  return VALEUR[prise.captured!] - Math.max(0, ...reponses);
}

/** Ce que l'erreur laissait gagner à l'adversaire : une pièce en prise, un sacrifice à perte, une pièce sans issue. */
export function repliqueGagnante(m: Moment): Conseil | null {
  const r = m.sorte === 'perte' ? lireReplique(m) : null;
  if (!r) return null;
  const base = { regle: 'replique' as const, demiCoup: m.demiCoup, cible: { theme: 'gain' as const }, ...r.montrer };
  const pris = r.joue.captured;
  const perdu = r.coup.captured ? perteNette(r.coup, r.c) - (pris ? VALEUR[pris] : 0) : 0;
  if (r.coup.captured && VALEUR[r.coup.captured] >= 3 && perdu >= GAIN_MIN && m.valeur >= perdu * COUT_PAR_POINT) {
    const piece = TIENS[r.coup.captured];
    if (pris && r.coup.to === r.joue.to)
      return { ...base, ...dire(`Au coup ${numero(m.demiCoup)}, ${sanFrancais(m.fen, m.joue)} donnait ${piece} pour ${UN[pris]}, et la suite ne le compensait pas.`, 'Avant de donner une pièce, compte ce que tu récupères.') };
    return { ...base, ...dire(`${r.debut} prendre ${piece} ${r.coup.to} par ${r.san}, sans que tu récupères autant.`, 'Avant de jouer, regarde ce qu’il pourra prendre.') };
  }
  // Un pion pris au passage ne cache pas l'essentiel : les pièces que la réplique attaque.
  if (r.coup.captured && VALEUR[r.coup.captured] >= 3) return null;
  const condamnees = piecesCondamnees(r.c, r.coup.to);
  const tienne = (p: Piece) => `${TIENS[p.type]} ${p.case}`;
  if (condamnees.length === 1) {
    const [p] = condamnees;
    const accord = pronom(p) === 'la' ? 'attaquée' : 'attaqué';
    return { ...base, ...dire(`${r.debut} jouer ${r.san} : ${tienne(p)} était ${accord}, et rien ne pouvait plus ${pronom(p)} sauver.`, 'Avant de jouer, demande-toi quelle pièce il pourra attaquer.') };
  }
  if (condamnees.length > 1)
    return { ...base, cible: { theme: 'fourchette' }, ...dire(`${r.debut} jouer ${r.san}, qui attaquait à la fois ${tienne(condamnees[0])} et ${tienne(condamnees[1])}.`, 'Avant de jouer, cherche les coups qui attaquent deux de tes pièces.') };
  return null;
}

/** L'élève a bien pris sur la bonne case, mais avec une autre pièce que la meilleure. */
function mauvaiseReprise(m: Moment): Conseil | null {
  const [a, b] = [apres(m.fen, m.joue).coup, apres(m.fen, m.acceptes[0]).coup];
  if (!a.captured || a.to !== b.to || a.from === b.from) return null;
  const nom = (x: typeof a, y: typeof a) => `${TIENS[x.piece]}${x.piece === y.piece ? ` ${x.from}` : ''}`;
  return {
    regle: 'reprise', demiCoup: m.demiCoup, cible: { revision: true }, fen: m.fen, fleche: m.acceptes[0],
    ...dire(`Au coup ${numero(m.demiCoup)}, mieux valait prendre en ${b.to} avec ${nom(b, a)} qu’avec ${nom(a, b)}.`, 'Quand plusieurs pièces peuvent prendre, compare-les avant de choisir.'),
  };
}

/** Moment par moment, du plus coûteux au moins coûteux : le coup manqué, puis ce que l'erreur permettait. */
function themeOuReplique(moments: Moment[]): Conseil | null {
  for (const m of moments) {
    if (m.sorte !== 'perte') continue;
    const reprise = mauvaiseReprise(m);
    if (reprise) return reprise;
    const i = idee(m);
    if (i) return { regle: 'theme', demiCoup: m.demiCoup, cible: { theme: i.theme }, texte: i.texte, fen: m.fen, fleche: m.acceptes[0] };
    const r = repliqueGagnante(m);
    if (r) return r;
  }
  return null;
}

/** Faute de pièce : un pion laissé en prise, ou un échec que l'erreur permettait. */
function petitFait(m: Moment): Conseil | null {
  const r = m.sorte === 'perte' ? lireReplique(m) : null;
  if (!r) return null;
  if (r.coup.captured === 'p' && !r.joue.captured && gainEchange(r.avant, r.coup) >= 1)
    return { regle: 'pion', demiCoup: m.demiCoup, cible: { theme: 'gain' }, ...r.montrer, ...dire(`${r.debut} prendre ton pion ${r.coup.to} par ${r.san}, sans y perdre.`, 'Avant de jouer, regarde ce qu’il pourra prendre, même un pion.') };
  if (r.c.inCheck())
    return { regle: 'echec', demiCoup: m.demiCoup, cible: { revision: true }, ...r.montrer, ...dire(`${r.debut} donner échec par ${r.san}, et c’était sa meilleure réponse.`, 'Avant de jouer, cherche les échecs qu’il pourra donner.') };
  const { to, color, piece } = r.coup;
  const forte = pieces(r.c)
    .filter((x) => x.couleur !== color && VALEUR[x.type] > VALEUR[piece] && r.c.attackers(x.case, color).includes(to))
    .sort((a, b) => VALEUR[b.type] - VALEUR[a.type])[0];
  // La pièce qui attaque doit tenir : si l'élève pouvait la prendre avec profit, ce n'était pas une menace.
  const tient = !r.c.moves({ verbose: true }).some((x) => x.to === to && gainEchange(r.c, x) > 0);
  if (!r.coup.captured && forte && tient)
    return { regle: 'attaque', demiCoup: m.demiCoup, cible: { theme: 'menace' }, ...r.montrer, ...dire(`${r.debut} jouer ${r.san}, qui attaquait ${TIENS[forte.type]} ${forte.case}, et c’était sa meilleure réponse.`, 'Avant de jouer, demande-toi quelle pièce il pourra attaquer.') };
  return null;
}

/**
 * Pourquoi ce moment compte, en une phrase : ce que le meilleur coup faisait, sinon ce que l'erreur permettait,
 * sinon la meilleure réponse adverse. Seulement ce qui se vérifie ; null si rien n'est sûr.
 */
export function expliquer(m: Moment): string | null {
  const debut = lireReplique(m);
  if (m.sorte === 'mat-rate') return `${sanFrancais(m.fen, m.acceptes[0])} ${menaitAuMat(m)}.`;
  if (m.sorte === 'mat-permis') return debut && `${debut.debut} jouer ${debut.san}.`;
  const fait = mauvaiseReprise(m)?.fait ?? idee(m)?.fait ?? repliqueGagnante(m)?.fait ?? petitFait(m)?.fait;
  return fait ?? (debut && `Après ${debut.coupJoue}, la meilleure réponse de ton adversaire était ${debut.san}.`);
}

/** Finale : plus de dame, et 13 points de pièces au plus par camp, sans compter les pions. */
export function enFinale(fen: string): boolean {
  const l = pieces(new Chess(fen)).filter((x) => !'pk'.includes(x.type));
  const points = (camp: 'w' | 'b') => l.filter((x) => x.couleur === camp).reduce((s, x) => s + VALEUR[x.type], 0);
  return !l.some((x) => x.type === 'q') && points('w') <= 13 && points('b') <= 13;
}

/** Roi sur la colonne d ou e, avec les deux dames sur l'échiquier. */
export function roiExpose(fen: string, camp: 'w' | 'b'): boolean {
  const l = pieces(new Chess(fen));
  const roi = l.find((y) => y.type === 'k' && y.couleur === camp)!;
  return 'de'.includes(roi.case[0]) && new Set(l.filter((y) => y.type === 'q').map((y) => y.couleur)).size === 2;
}

function roiAuCentre(p: Pick<VraiePartie, 'coups' | 'camp'>, moments: Moment[]): Conseil | null {
  const h = rejouer(p).history({ verbose: true });
  const roque = h.findIndex((c) => c.color === p.camp && /^O-O/.test(c.san));
  const m = [...moments].sort((a, b) => a.demiCoup - b.demiCoup).find((x) => {
    if (x.demiCoup < 24 || (roque >= 0 && roque < x.demiCoup)) return false;
    return roiExpose(x.fen, p.camp);
  });
  if (!m) return null;
  return {
    regle: 'roi',
    demiCoup: m.demiCoup,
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
    demiCoup: k,
    cible: { modules: [module.id] },
    fen,
    fleche: attendu,
    texte: `Au coup ${numero(k)}, tu as quitté la ligne de la leçon « ${module.titre.replace(/'/g, '’')} » : elle continue par ${sanFrancais(fen, attendu)}. Relis-la avant ta prochaine partie.`,
  };
}

/** L'évaluation en mots, après « de » ou « à ». */
function situation(v: number): string {
  if (Math.abs(v) < 50) return 'une position égale';
  if (Math.abs(v) >= 1000) return v > 0 ? 'une position gagnée' : 'une position perdue';
  return `un ${v > 0 ? 'avantage' : 'retard'} d’environ ${enPions(Math.abs(v))}`;
}

/** Aucune erreur nette, mais une position qui se dégrade : la période, et son coup le plus coûteux s'il est confirmé. */
function glisse(g: Glissade): Conseil {
  const debut = `Aucune erreur nette, mais ta position a glissé peu à peu : ${periode(g)}, tu passes d’${situation(g.avant)} à ${situation(g.apres)}.`;
  const m = g.pire;
  if (!m) return { regle: 'glissade', cible: null, texte: `${debut} Relis ces coups un par un : à chacun, cherche ce que ton adversaire préparait.` };
  const fait = `Le plus coûteux de ces coups est ${sanFrancais(m.fen, m.joue)}, au coup ${numero(m.demiCoup)} : environ ${enPions(m.valeur)}.`;
  const raison = themeOuReplique([m]) ?? petitFait(m);
  // Ce coup n'est pas un moment clé : il n'entre pas dans la Révision, inutile d'y envoyer l'élève.
  if (raison) return { ...raison, regle: 'glissade', demiCoup: undefined, cible: raison.cible && 'revision' in raison.cible ? null : raison.cible, texte: `${debut} ${fait} ${raison.texte}` };
  return {
    regle: 'glissade',
    cible: enFinale(m.fen) ? { theme: 'finale' } : null,
    fen: m.fen,
    fleche: m.acceptes[0],
    texte: `${debut} ${fait} Le meilleur était ${sanFrancais(m.fen, m.acceptes[0])}. Même quand rien ne presse, compare deux coups avant de choisir.`,
  };
}

/** `ouvertures` : les modules d'ouverture déjà ouverts à l'élève. */
export function conseiller(
  p: Pick<VraiePartie, 'coups' | 'camp' | 'moments' | 'glissade' | 'evaluations'> & Partial<Pick<VraiePartie, 'issue'>>,
  ouvertures: Module[],
): Conseil {
  // Les erreurs qui ont fait basculer la partie passent avant les plus chères : l'écran ne raconte qu'une histoire.
  const contre = p.issue ? tournants({ evaluations: p.evaluations, issue: p.issue }).filter((t) => t.pour !== 'toi') : [];
  const decisif = (m: Moment) => contre.some((t) => m.demiCoup >= t.de && m.demiCoup <= t.a);
  const tous = parCout(p.moments ?? []);
  const moments = [...tous.filter(decisif), ...tous.filter((m) => !decisif(m))];
  if (!moments.length && p.glissade) return glisse(p.glissade);
  if (!moments.length) return { regle: 'aucune', cible: null, texte: 'Aucune erreur nette dans cette partie. Joues-en une autre, et rapporte-la.' };
  const pire = moments[0];
  const meilleur = sanFrancais(pire.fen, pire.acceptes[0]);
  const methode = /[x+]/.test(meilleur) ? 'Avant chaque coup, regarde d’abord les échecs et les prises.' : 'Avant chaque coup, regarde d’abord ce que ton adversaire menace.';
  const faits = `tu as joué ${sanFrancais(pire.fen, pire.joue)}. ${texteCout(pire)} Le meilleur était ${meilleur}.`;
  const montrer = { demiCoup: pire.demiCoup, fen: pire.fen, fleche: pire.acceptes[0] };
  const general: Conseil =
    !/[x+]/.test(meilleur) && enFinale(pire.fen)
      ? { regle: 'finale', cible: { theme: 'finale' }, ...montrer, texte: `Au coup ${numero(pire.demiCoup)}, en finale, ${faits} Avec si peu de pièces, chaque coup pèse lourd : prends le temps de calculer.` }
      : { regle: 'menace', cible: { revision: true }, ...montrer, texte: `Au coup ${numero(pire.demiCoup)}, ${faits} ${methode}` };
  return (
    mat(moments) ??
    piecePerdue(p, moments) ??
    themeOuReplique(moments) ??
    roiAuCentre(p, moments) ??
    ouverture(p, moments, ouvertures) ??
    (/[x+]/.test(meilleur) ? null : petitFait(pire)) ??
    general
  );
}
