/*
 * Échauffement à l'aveugle : questions de visualisation générées, sans échiquier.
 * Le hasard est injecté (`hasard`, comme Math.random) pour que les tests soient reproductibles.
 */
import { Chess, type PieceSymbol } from 'chess.js';
import type { Catalogue } from '../contenu/types';
import { notationPartie } from '../jeu/partie';

export interface Question {
  sorte: 'contenu' | 'cavalier' | 'diagonale';
  question: string;
  choix: string[];
  reponse: string;
}
type Hasard = () => number;

const DEPART = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const COLONNES = 'abcdefgh';
const xy = (c: string): [number, number] => [COLONNES.indexOf(c[0]), Number(c[1]) - 1];
const nom = (x: number, y: number) => `${COLONNES[x]}${y + 1}`;
const tirer = <T>(liste: T[], h: Hasard): T => liste[Math.floor(h() * liste.length)];
function melanger<T>(liste: T[], h: Hasard): T[] {
  const r = [...liste];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(h() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}
const caseAuHasard = (h: Hasard) => nom(Math.floor(h() * 8), Math.floor(h() * 8));

export function distanceCavalier(de: string, vers: string): number {
  const fin = vers;
  let front = [de];
  const vus = new Set(front);
  for (let d = 0; front.length; d++) {
    if (front.includes(fin)) return d;
    const suivant: string[] = [];
    for (const c of front) {
      const [x, y] = xy(c);
      for (const [dx, dy] of [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]]) {
        const [nx, ny] = [x + dx, y + dy];
        if (nx < 0 || nx > 7 || ny < 0 || ny > 7) continue;
        const n = nom(nx, ny);
        if (!vus.has(n)) {
          vus.add(n);
          suivant.push(n);
        }
      }
    }
    front = suivant;
  }
  return -1;
}

export function memeDiagonale(a: string, b: string): boolean {
  const [ax, ay] = xy(a);
  const [bx, by] = xy(b);
  return a !== b && Math.abs(ax - bx) === Math.abs(ay - by);
}

const NOMS_PIECES: Record<PieceSymbol, string> = { p: 'pion', n: 'cavalier', b: 'fou', r: 'tour', q: 'dame', k: 'roi' };
const FEMININ = new Set<PieceSymbol>(['r', 'q']);
function decrire(type: PieceSymbol, couleur: 'w' | 'b'): string {
  const f = FEMININ.has(type);
  return `${f ? 'Une' : 'Un'} ${NOMS_PIECES[type]} ${couleur === 'w' ? (f ? 'blanche' : 'blanc') : f ? 'noire' : 'noir'}`;
}
const TOUTES = (['p', 'n', 'b', 'r', 'q', 'k'] as PieceSymbol[]).flatMap((t) => [decrire(t, 'w'), decrire(t, 'b')]);

/** « Après 1.e4 e5 2.Cf3, qu'y a-t-il en f3 ? » — la case est le plus souvent une case touchée par la suite. */
export function questionContenu(suite: string[], h: Hasard): Question {
  const jeu = new Chess(DEPART);
  for (const uci of suite) jeu.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
  const touchees = suite.flatMap((u) => [u.slice(0, 2), u.slice(2, 4)]);
  const c = h() < 0.8 ? tirer(touchees, h) : caseAuHasard(h);
  const p = jeu.get(c as Parameters<Chess['get']>[0]);
  const reponse = p ? decrire(p.type, p.color) : 'Rien';
  // Leurres : surtout des pièces qui ont bougé dans la suite, pour que la question demande de suivre la partie.
  const plausibles = [...new Set(jeu.history({ verbose: true }).map((m) => decrire(m.piece, m.color)))];
  const leurres = melanger([...new Set([...melanger(plausibles, h), 'Rien', ...melanger(TOUTES, h)])].filter((x) => x !== reponse), h);
  const choix = melanger([reponse, ...leurres.slice(0, 3)], h);
  return { sorte: 'contenu', question: `Après ${notationPartie(jeu)}, qu’y a-t-il en ${c} ?`, choix, reponse };
}

export function questionCavalier(h: Hasard): Question {
  const de = caseAuHasard(h);
  let vers = caseAuHasard(h);
  while (vers === de) vers = caseAuHasard(h);
  const d = distanceCavalier(de, vers);
  const nombres = melanger([1, 2, 3, 4, 5, 6].filter((n) => n !== d), h).slice(0, 3);
  const choix = [d, ...nombres].sort((a, b) => a - b).map(String);
  return {
    sorte: 'cavalier',
    question: `Un cavalier est en ${de}, sur un échiquier vide. En combien de coups, au minimum, atteint-il ${vers} ?`,
    choix,
    reponse: String(d),
  };
}

export function questionDiagonale(h: Hasard): Question {
  const a = caseAuHasard(h);
  const [x, y] = xy(a);
  // Une fois sur deux, une vraie diagonale ; sinon une case voisine d'une diagonale, pour piéger l'œil.
  const diagonales = [];
  for (let k = 1; k < 8; k++)
    for (const [dx, dy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      const [nx, ny] = [x + k * dx, y + k * dy];
      if (nx >= 0 && nx < 8 && ny >= 0 && ny < 8) diagonales.push(nom(nx, ny));
    }
  let b: string;
  if (h() < 0.5) b = tirer(diagonales, h);
  else {
    const [bx, by] = xy(tirer(diagonales, h));
    const voisins = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [bx + dx, by + dy]).filter(([vx, vy]) => vx >= 0 && vx < 8 && vy >= 0 && vy < 8);
    const v = tirer(voisins, h);
    b = nom(v[0], v[1]);
    if (b === a) b = nom(bx, by);
  }
  return {
    sorte: 'diagonale',
    question: `Les cases ${a} et ${b} sont-elles sur la même diagonale ?`,
    choix: ['Oui', 'Non'],
    reponse: memeDiagonale(a, b) ? 'Oui' : 'Non',
  };
}

/** Suites de coups (UCI) des lignes d'ouverture du catalogue qui partent de la position initiale. */
export function suitesDuCatalogue(c: Catalogue): string[][] {
  const r: string[][] = [];
  for (const m of c.niveaux.flatMap((n) => n.modules))
    for (const b of [...m.etapes.flatMap((e) => e.blocs), ...m.bonus])
      if (b.type === 'ligne' && b.fen.split(' ')[0] === DEPART.split(' ')[0] && b.coups.length >= 4) r.push(b.coups.map((x) => x.uci));
  return r;
}

/** Série de 10 : 5 « qu'y a-t-il en… » (suites de 4 à 10 demi-coups), 3 cavaliers, 2 diagonales, mélangées. */
export function genererSerie(suites: string[][], h: Hasard = Math.random): Question[] {
  const qs: Question[] = [];
  for (let i = 0; i < 5 && suites.length; i++) {
    const s = tirer(suites, h);
    const n = Math.min(s.length, 4 + Math.floor(h() * 7));
    qs.push(questionContenu(s.slice(0, n), h));
  }
  while (qs.length < 8) qs.push(questionCavalier(h));
  while (qs.length < 10) qs.push(questionDiagonale(h));
  return melanger(qs, h);
}
