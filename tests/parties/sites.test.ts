import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { dernieresParties, PARTIES_MONTREES, type PartieTrouvee } from '../../src/parties/sites';

const COUPS = '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. O-O Nf6 5. d3 d6';
const UCI = 'e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 e1g1 g8f6 d2d3 d7d6';
const pgn = (w: string, b: string, r: string, plus = '') => `[Event "x"]\n[White "${w}"]\n[Black "${b}"]\n[Result "${r}"]\n${plus}\n${COUPS} ${r}\n`;
// À midi, heure locale : le jour affiché ne dépend pas du fuseau de la machine.
const midi = (jour: number) => new Date(2026, 11, jour, 12).getTime();

const lichess = (o: object = {}) => ({
  id: 'a', variant: 'standard', speed: 'rapid', lastMoveAt: midi(20), status: 'mate',
  players: { white: { user: { name: 'Ana', id: 'ana' } }, black: { user: { name: 'leo', id: 'leo' } } },
  pgn: pgn('Ana', 'leo', '1-0'), ...o,
});
const chesscom = (o: object = {}) => ({
  rules: 'chess', time_class: 'blitz', end_time: midi(20) / 1000,
  white: { username: 'Ana' }, black: { username: 'leo' }, pgn: pgn('Ana', 'leo', '0-1'), ...o,
});
const M = 'https://api.chess.com/pub/player/ana/games/';

/** Faux réseau : une réponse par adresse (sans ses paramètres), et la liste des appels. */
function reseau(reponses: Record<string, unknown>) {
  const appels: string[] = [];
  const options: (RequestInit | undefined)[] = [];
  const f = (async (url: string, init?: RequestInit) => {
    appels.push(url);
    options.push(init);
    const r = reponses[url.split('?')[0]];
    if (r instanceof Error) throw r;
    if (typeof r === 'number') return new Response('{}', { status: r });
    return new Response(typeof r === 'string' ? r : JSON.stringify(r));
  }) as typeof fetch;
  return { f, appels, options };
}
const LI = 'https://lichess.org/api/games/user/ana';
const nd = (...l: object[]) => l.map((x) => JSON.stringify(x)).join('\n') + '\n';
const bonnes = async (p: ReturnType<typeof dernieresParties>): Promise<PartieTrouvee[]> => {
  const r = await p;
  if ('erreur' in r) throw new Error(r.erreur);
  return r.parties;
};
const erreur = async (p: ReturnType<typeof dernieresParties>) => ((await p) as { erreur: string }).erreur;

describe('Lichess', () => {
  it('lit la couleur, le résultat, la date, l’adversaire et la cadence', async () => {
    const { f, options, appels } = reseau({ [LI]: nd(lichess()) });
    expect(await bonnes(dernieresParties('lichess', ' Ana ', f))).toEqual([
      { coups: UCI, camp: 'w', issue: 'victoire', date: '2026-12-20', adversaire: 'leo', cadence: 'rapide' },
    ]);
    expect(appels[0]).toContain('clocks=true');
    expect(options[0]).toMatchObject({ credentials: 'omit', referrerPolicy: 'no-referrer' });
  });

  it('garde la cadence et la pendule de l’élève, pas celle de l’adversaire', async () => {
    const mots = COUPS.split(' ').filter((m) => !/^\d+\.$/.test(m));
    const p = `[Result "1-0"]\n[TimeControl "600+5"]\n\n${mots.map((c, i) => `${c} {[%clk 0:0${i % 2 ? 5 : 9}:0${i}]}`).join(' ')} 1-0`;
    const r = await bonnes(dernieresParties('lichess', 'ana', reseau({ [LI]: nd(lichess({ pgn: p })) }).f));
    expect(r[0]).toMatchObject({ controle: '600+5', pendules: [540, 542, 544, 546, 548] });
  });

  it('écarte variantes, parties sans résultat et parties trop courtes', async () => {
    const l = nd(
      lichess({ variant: 'chess960' }),
      lichess({ pgn: pgn('Ana', 'leo', '*') }),
      lichess({ pgn: '[Result "1-0"]\n\n1. e4 1-0' }),
      lichess({ players: { white: { user: { name: 'leo', id: 'leo' } }, black: { user: { name: 'Ana', id: 'ana' } } }, pgn: pgn('leo', 'Ana', '1-0') }),
    );
    const r = await bonnes(dernieresParties('lichess', 'ana', reseau({ [LI]: l }).f));
    expect(r.map((p) => [p.camp, p.issue, p.adversaire])).toEqual([['b', 'defaite', 'leo']]);
  });

  it('un adversaire sans compte, ou l’ordinateur du site', async () => {
    const l = nd(lichess({ players: { white: { user: { name: 'Ana', id: 'ana' } }, black: { aiLevel: 3 } }, pgn: pgn('Ana', 'lichess AI level 3', '1-0') }));
    expect((await bonnes(dernieresParties('lichess', 'ana', reseau({ [LI]: l }).f)))[0].adversaire).toBe('lichess AI level 3');
  });
});

describe('Chess.com', () => {
  it('remonte les mois jusqu’à en avoir assez, la plus récente d’abord', async () => {
    const { f, appels } = reseau({
      [M + 'archives']: { archives: [M + '2026/10', M + '2026/11', M + '2026/12'] },
      [M + '2026/12']: { games: [chesscom({ end_time: midi(3) / 1000 }), chesscom({ rules: 'chess960' }), chesscom({ end_time: midi(9) / 1000 })] },
      [M + '2026/11']: { games: Array.from({ length: 30 }, () => chesscom({ end_time: midi(1) / 1000 })) },
    });
    const r = await bonnes(dernieresParties('chesscom', 'ANA', f));
    expect(r).toHaveLength(PARTIES_MONTREES);
    expect(r.slice(0, 3).map((p) => p.date)).toEqual(['2026-12-09', '2026-12-03', '2026-12-01']);
    expect(r[0]).toMatchObject({ camp: 'w', issue: 'defaite', adversaire: 'leo', cadence: 'blitz' });
    expect(appels).toEqual([M + 'archives', M + '2026/12', M + '2026/11']);
  });

  it('ne suit jamais une adresse étrangère, et ne remonte pas toute une vie', async () => {
    const mois = Array.from({ length: 12 }, (_, i) => `${M}2025/${String(i + 1).padStart(2, '0')}`);
    const { f, appels } = reseau({
      [M + 'archives']: { archives: ['https://ailleurs.example/x', ...mois, 'https://api.chess.com.ailleurs.example/pub/player/ana/games/2026/12'] },
      ...Object.fromEntries(mois.map((m) => [m, { games: [] }])),
    });
    expect(await erreur(dernieresParties('chesscom', 'ana', f))).toMatch(/aucune partie/);
    expect(appels.every((a) => a.startsWith(M))).toBe(true);
    expect(appels.length).toBeLessThanOrEqual(7);
  });
});

describe('quand ça ne marche pas', () => {
  it.each(['', '   ', 'a', 'ana/../leo', 'ana?x=1', 'é'.repeat(5), 'a'.repeat(40)])('pseudo refusé sans rien demander : « %s »', async (p) => {
    const { f, appels } = reseau({});
    expect(await erreur(dernieresParties('lichess', p, f))).toMatch(/pseudo/);
    expect(appels).toEqual([]);
  });

  it.each([
    [404, /Lichess ne connaît pas/],
    [429, /minute/],
    [500, /ne répond pas/],
    [new TypeError('réseau'), /ne répond pas/],
    ['<html>', /ne répond pas/],
    ['null\n', /ne répond pas/],
    ['', /aucune partie/i],
  ])('réponse %s', async (r, message) => {
    expect(await erreur(dernieresParties('lichess', 'ana', reseau({ [LI]: r }).f))).toMatch(message);
  });

  it('un pseudo Chess.com inconnu', async () => {
    expect(await erreur(dernieresParties('chesscom', 'ana', reseau({ [M + 'archives']: 404 }).f))).toMatch(/Chess\.com ne connaît pas/);
  });
});

it('le site publié autorise ces deux adresses, et elles seules', () => {
  const csp = readFileSync('public/_headers', 'utf8').match(/connect-src ([^;]+)/)![1];
  expect(csp.split(' ')).toEqual(["'self'", 'https://api.chess.com', 'https://lichess.org']);
});
