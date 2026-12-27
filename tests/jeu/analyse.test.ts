import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import type { LigneMoteur } from '../../src/jeu/adversaire';
import { analyserPartie, classer, coupsAcceptes, sanFrancais, texteCout, texteSuite, themesSurs } from '../../src/jeu/analyse';
import type { Glissade, Moment, PartieJouee } from '../../src/progression/types';

const EXEMPLE = 'e2e4 e7e5 g1f3 b8c6 f1c4 c6d4 f3e5 d8g5 e5f7 g5g2 h1f1 g2e4 c4e2 d4f3';
const partie = (coups: string, o: Partial<PartieJouee> = {}): PartieJouee => ({
  id: 'p-1', debut: '2026-12-25', maj: '2026-12-25', camp: 'w', niveau: 1, coups, issue: 'defaite', ...o,
});
const jouer = (coups: string[], depart?: string) => {
  const j = new Chess(depart);
  for (const u of coups) j.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
  return j.fen();
};
/** Position avant le demi-coup n, et après. */
const avantCoup = (coups: string, n: number) => jouer(coups.split(' ').slice(0, n));
const l = (...x: [string, number][]): LigneMoteur[] => x.map(([coup, valeur]) => ({ coup, valeur }));

/** Faux moteur : lignes connues, sinon tous les coups légaux à égalité. */
function moteur(table: Record<string, LigneMoteur[]> = {}) {
  const demandes: { fen: string; nombre: number; parmi?: string[] }[] = [];
  return {
    demandes,
    analyser: async (fen: string, _p: number, nombre = 1, parmi?: string[]) => {
      demandes.push({ fen, nombre, ...(parmi && { parmi }) });
      const legaux = new Chess(fen).moves({ verbose: true }).map((m) => ({ coup: m.from + m.to + (m.promotion ?? ''), valeur: 0 }));
      return (table[fen] ?? legaux).filter((x) => !parmi || parmi.includes(x.coup)).slice(0, nombre);
    },
  };
}
const toujours = { continuer: () => true };

describe('classer', () => {
  it.each([
    [-49, -490, 'perte', 441],
    [57, -93, 'perte', 150],
    [900, 250, 'perte', 650],
    [100, -9994, 'perte', 1100],
    [-704, -9999, 'mat-permis', 1],
    [9998, 700, 'mat-rate', 2],
  ])('%i → %i : %s (%i)', (avant, apres, sorte, valeur) => expect(classer(avant, apres)).toMatchObject({ sorte, valeur }));
  it.each([[57, -92], [900, 310], [-300, -800], [-704, -9994], [9998, 9995], [-9998, -9999]])('%i → %i : rien', (avant, apres) =>
    expect(classer(avant, apres)).toBeNull());
  it('un mat compte au moins comme trois pions', () => {
    expect(classer(-990, -9999)!.rang).toBe(300);
    expect(classer(0, -9999)!.rang).toBe(1000);
  });
});

describe('coupsAcceptes', () => {
  it('à un demi-pion au plus du meilleur ; tout mat vaut le meilleur mat', () => {
    expect(coupsAcceptes(l(['a', 100], ['b', 50], ['c', 49]))).toEqual(['a', 'b']);
    expect(coupsAcceptes(l(['a', 9997], ['b', 9990], ['c', 800]))).toEqual(['a', 'b']);
    expect(coupsAcceptes([])).toEqual([]);
  });
});

describe('analyserPartie', () => {
  const tableExemple = {
    [avantCoup(EXEMPLE, 8)]: l(['c4f7', -49], ['e1g1', -147], ['e5f7', -490]),
    [avantCoup(EXEMPLE, 9)]: l(['g5g2', 490]),
    [avantCoup(EXEMPLE, 12)]: l(['d1e2', -704], ['c4e2', -9999]),
    [avantCoup(EXEMPLE, 13)]: l(['d4f3', 9999]),
  };

  it('la partie d’exemple : deux moments, dans l’ordre', async () => {
    const m = moteur(tableExemple);
    const r = await analyserPartie(partie(EXEMPLE), { ...m, ...toujours });
    expect(r).toEqual([
      { fen: avantCoup(EXEMPLE, 8), demiCoup: 8, joue: 'e5f7', acceptes: ['c4f7'], sorte: 'perte', valeur: 441, replique: 'g5g2' },
      { fen: avantCoup(EXEMPLE, 12), demiCoup: 12, joue: 'c4e2', acceptes: ['d1e2'], sorte: 'mat-permis', valeur: 1, rang: 300, replique: 'd4f3' },
    ]);
    // La confirmation compare quelques coups, pas tous.
    expect(m.demandes).toContainEqual({ fen: avantCoup(EXEMPLE, 8), nombre: 5 });
    expect(Math.max(...m.demandes.map((d) => d.nombre))).toBe(5);
  });

  it('rend l’évaluation après chaque coup, du point de vue de l’élève', async () => {
    const vues: number[][] = [];
    const m = moteur(tableExemple);
    await analyserPartie(partie(EXEMPLE), { ...m, ...toujours, surEvaluations: (e) => vues.push(e) });
    expect(vues).toEqual([[0, 0, 0, 0, 0, 0, 0, -49, -490, 0, 0, -704, -9999]]);
    // Les Noirs : la position avant leur premier coup compte, et leur mat aussi.
    vues.length = 0;
    await analyserPartie(partie(EXEMPLE, { camp: 'b', issue: 'victoire' }), { ...m, ...toujours, surEvaluations: (e) => vues.push(e) });
    expect(vues[0]).toHaveLength(14);
    expect(vues[0].slice(7, 9)).toEqual([49, 490]);
    expect(vues[0][13]).toBe(9999);
  });

  it('beaucoup de bons coups : la liste s’allonge jusqu’au premier qui ne l’est plus', async () => {
    const fen = avantCoup(EXEMPLE, 8);
    const legaux = new Chess(fen).moves({ verbose: true }).map((x) => x.from + x.to).filter((u) => u !== 'e5f7');
    const lignes = l(...legaux.slice(0, 7).map((u): [string, number] => [u, 0]), ...legaux.slice(7, 12).map((u): [string, number] => [u, -200]), ['e5f7', -490]);
    const m = moteur({ ...tableExemple, [fen]: lignes });
    const r = await analyserPartie(partie(EXEMPLE), { ...m, ...toujours });
    expect(r![0].acceptes).toEqual(legaux.slice(0, 7));
    expect(m.demandes.filter((d) => d.fen === fen).map((d) => [d.nombre, d.parmi])).toEqual([[1, undefined], [5, undefined], [10, undefined], [1, ['e5f7']]]);
  });

  it('avec les Noirs, seuls les coups des Noirs comptent', async () => {
    const coups = 'e2e4 f7f6 d2d4 g7g5 d1h5';
    const table = { [avantCoup(coups, 3)]: l(['e7e5', -100], ['g7g5', -9999]), [avantCoup(coups, 4)]: l(['d1h5', 9999]) };
    const r = await analyserPartie(partie(coups, { camp: 'b' }), { ...moteur(table), ...toujours });
    expect(r!.map((m) => [m.demiCoup, m.joue, m.sorte])).toEqual([[3, 'g7g5', 'mat-permis']]);
  });

  const LONGUE = 'a2a3 a7a6 b2b3 b7b6 c2c3 c7c6 d2d3 d7d6 e2e3 e7e6';
  const erreurs = (pertes: number[]) => {
    const t: Record<string, LigneMoteur[]> = {};
    pertes.forEach((p, k) => {
      if (!p) return;
      t[avantCoup(LONGUE, 2 * k)] = l(['h2h3', 0], [LONGUE.split(' ')[2 * k], -p]);
      t[avantCoup(LONGUE, 2 * k + 1)] = l(['h7h6', p]);
    });
    return t;
  };

  it('garde les trois plus coûteux, dans l’ordre de la partie', async () => {
    const r = await analyserPartie(partie(LONGUE), { ...moteur(erreurs([200, 500, 300, 160, 400])), ...toujours });
    expect(r!.map((m) => m.valeur)).toEqual([500, 300, 400]);
  });

  it('un candidat non confirmé est écarté ; le suivant prend sa place', async () => {
    const t = erreurs([200, 500, 300, 160, 400]);
    t[avantCoup(LONGUE, 2)] = l(['h2h3', 0], ['b2b3', -20]);
    const r = await analyserPartie(partie(LONGUE), { ...moteur(t), ...toujours });
    expect(r!.map((m) => m.valeur)).toEqual([200, 300, 400]);
  });

  it('un coup repris compte ; depuis la même position, seul le plus coûteux reste', async () => {
    const fen = avantCoup(LONGUE, 2);
    const t = {
      [fen]: l(['h2h3', 0], ['b2b3', -200], ['g2g4', -600]),
      [avantCoup(LONGUE, 3)]: l(['h7h6', 200]),
      [jouer(['g2g4'], fen)]: l(['h7h6', 600]),
    };
    const r = await analyserPartie(partie(LONGUE, { repris: [{ fen, coup: 'g2g4' }] }), { ...moteur(t), ...toujours });
    expect(r).toEqual([{ fen, demiCoup: 2, joue: 'g2g4', acceptes: ['h2h3'], sorte: 'perte', valeur: 600, replique: 'h7h6', repris: true }]);
  });

  it('une répétition que personne n’a réclamée ne compte pas pour nulle', async () => {
    const coups = 'g1f3 g8f6 f3g1 f6g8 g1f3 g8f6 f3g1 f6g8 e2e4 e7e5';
    const gagnant = moteur({ [avantCoup(coups, 7)]: l(['f6g8', 900]) });
    expect(await analyserPartie(partie(coups, { camp: 'b', issue: 'victoire' }), { ...gagnant, analyser: async (fen: string, _p: number, n?: number) => (fen.split(' ')[1] === 'b' ? l(['f6g8', 900]) : l(['g1f3', -900])).slice(0, n), ...toujours })).toEqual([]);
  });

  it('aucune erreur nette : liste vide', async () => {
    expect(await analyserPartie(partie(LONGUE), { ...moteur(), ...toujours })).toEqual([]);
  });

  /** Pat le plus court connu (Sam Loyd) : le dernier coup des Blancs donne pat avec une dame de plus. */
  const PAT = 'e2e3 a7a5 d1h5 a8a6 h5a5 h7h5 h2h4 a6h6 a5c7 f7f6 c7d7 e8f7 d7b7 d8d3 b7b8 d3h7 b8c8 f7g6 c8e6';
  it('un pat alors qu’on gagnait est un moment clé ; le moteur ne voit jamais une position finale', async () => {
    const fen = avantCoup(PAT, 18);
    const m = moteur({ [fen]: l(['c8c7', 900], ['c8e6', 0]) });
    const r = await analyserPartie(partie(PAT, { issue: 'nulle' }), { ...m, ...toujours });
    expect(r!.map((x) => [x.joue, x.valeur])).toEqual([['c8e6', 900]]);
    expect(m.demandes.some((d) => new Chess(d.fen).isGameOver())).toBe(false);
  });

  it('une triple répétition alors qu’on gagnait aussi, même si la position reste gagnante', async () => {
    const coups = 'g1f3 g8f6 f3g1 f6g8 g1f3 g8f6 f3g1 f6g8 g1f3';
    const court = 'g1f3 g8f6 f3g1 f6g8 g1f3 g8f6 f3g1';
    expect(new Chess(avantCoup(coups, 8)).isGameOver()).toBe(false);
    // Avec les Noirs, 4…Cg8 ramène la position de départ une troisième fois.
    const p = partie(`${court} f6g8`, { camp: 'b', issue: 'nulle' });
    const fen = avantCoup(coups, 7);
    const m = moteur({ [fen]: l(['e7e5', 900], ['f6g8', 890]) });
    const r = await analyserPartie(p, { ...m, ...toujours });
    expect(r!.map((x) => [x.demiCoup, x.joue, x.valeur])).toEqual([[7, 'f6g8', 900]]);
  });

  it('la triple répétition amenée par la réponse de Stockfish compte pour le dernier coup de l’élève', async () => {
    const coups = 'g1f3 g8f6 f3g1 f6g8 g1f3 g8f6 f3g1 f6g8';
    const analyser = async (fen: string, _p: number, nombre = 1) => {
      const j = new Chess(fen);
      const v = j.turn() === 'w' ? 900 : -900;
      return j.moves({ verbose: true }).map((m) => ({ coup: m.from + m.to, valeur: v })).slice(0, nombre);
    };
    const r = await analyserPartie(partie(coups, { issue: 'nulle' }), { analyser, ...toujours });
    expect(r!.map((x) => [x.demiCoup, x.joue, x.valeur])).toEqual([[6, 'f3g1', 900]]);
  });

  it('le coup qui donne mat n’est jamais une erreur', async () => {
    const coups = 'f2f3 e7e5 g2g4 d8h4';
    const t = { [avantCoup(coups, 3)]: l(['d8h4', 9999]) };
    expect(await analyserPartie(partie(coups, { camp: 'b', issue: 'victoire' }), { ...moteur(t), ...toujours })).toEqual([]);
  });

  it('interrompue : rien, et plus aucune demande', async () => {
    const m = moteur(tableExemple);
    let stop = false;
    const analyser = async (fen: string, p: number, n?: number) => {
      const r = await m.analyser(fen, p, n);
      if (m.demandes.length === 3) stop = true;
      return stop ? [] : r;
    };
    expect(await analyserPartie(partie(EXEMPLE), { analyser, continuer: () => !stop })).toBeNull();
    expect(m.demandes).toHaveLength(3);
  });

  it('un moteur muet provoque un échec, pas un faux moment', async () => {
    await expect(analyserPartie(partie(EXEMPLE), { analyser: async () => [], ...toujours })).rejects.toThrow();
  });

  it('annonce la vérification une seule fois, barre pleine, et seulement s’il y a de quoi vérifier', async () => {
    const vus: string[] = [];
    const suivre = { surAvancement: (f: number, t: number) => vus.push(`${f}/${t}`), surVerification: () => vus.push('vérification') };
    await analyserPartie(partie(EXEMPLE), { ...moteur(tableExemple), ...toujours, ...suivre });
    expect(vus.slice(-2)).toEqual(['14/14', 'vérification']);
    vus.length = 0;
    await analyserPartie(partie(LONGUE), { ...moteur(), ...toujours, ...suivre });
    expect(vus.at(-1)).toBe('10/10');
    expect(vus).not.toContain('vérification');
  });

  it('l’avancement monte jusqu’au total', async () => {
    const vus: [number, number][] = [];
    await analyserPartie(partie(EXEMPLE), { ...moteur(tableExemple), ...toujours, surAvancement: (f, t) => vus.push([f, t]) });
    expect(vus.every(([f, t], k) => f <= t && (k === 0 || f >= vus[k - 1][0]))).toBe(true);
    expect(vus.at(-1)![0]).toBe(vus.at(-1)![1]);
  });
});

describe('la partie qui glisse', () => {
  const LONGUE = 'a2a3 a7a6 b2b3 b7b6 c2c3 c7c6 d2d3 d7d6 e2e3 e7e6';
  /** Valeurs pour l'élève (Blancs) : avant chacun de ses coups, puis après le dernier. */
  const table = (valeurs: number[]) => {
    const coups = LONGUE.split(' ');
    const t: Record<string, LigneMoteur[]> = {};
    for (let k = 0; k < 5; k++) {
      t[avantCoup(LONGUE, 2 * k)] = l(['h2h3', valeurs[k]], [coups[2 * k], valeurs[k + 1]]);
      t[avantCoup(LONGUE, 2 * k + 1)] = l(['h7h6', -valeurs[k + 1]]);
    }
    return t;
  };
  const chercher = async (t: Record<string, LigneMoteur[]>, o: Partial<PartieJouee> = {}) => {
    const vues: (Glissade | undefined)[] = [];
    const moments = await analyserPartie(partie(LONGUE, o), { ...moteur(t), ...toujours, surGlissade: (g) => vues.push(g) });
    return { moments, vues };
  };

  it('la période, puis son coup le plus coûteux, confirmé', async () => {
    const { moments, vues } = await chercher(table([90, 80, -20, -140, -240, -330]));
    expect(moments).toEqual([]);
    expect(vues).toEqual([{
      de: 0, a: 8, avant: 90, apres: -330,
      pire: { fen: avantCoup(LONGUE, 4), demiCoup: 4, joue: 'c2c3', acceptes: ['h2h3'], sorte: 'perte', valeur: 120, replique: 'h7h6' },
    }]);
  });
  it('elle s’arrête dès que la partie est nettement perdue', async () => {
    const { vues } = await chercher(table([90, -50, -180, -310, -420, -500]));
    expect(vues[0]).toMatchObject({ de: 0, a: 4, apres: -310 });
  });
  it('un coup que la vérification ne confirme pas n’est pas nommé', async () => {
    const t = table([90, 80, -20, -140, -240, -330]);
    for (const k of [2, 4]) t[avantCoup(LONGUE, k)] = l(['h2h3', 0], [LONGUE.split(' ')[k], -10]);
    const { vues } = await chercher(t);
    expect(vues[0]).toBeDefined();
    expect(vues[0]!.pire?.demiCoup).not.toBe(2);
    expect(vues[0]!.pire?.demiCoup).not.toBe(4);
  });
  it('rien si la partie est gagnée, si la baisse est faible, ou s’il y a un moment clé', async () => {
    const glisse = table([90, 80, -20, -140, -240, -330]);
    expect((await chercher(glisse, { issue: 'victoire' })).vues).toEqual([]);
    expect((await chercher(table([20, 0, -30, -60, -90, -120]))).vues).toEqual([]);
    const { moments, vues } = await chercher(table([90, 80, -120, -140, -240, -330]));
    expect(moments).toHaveLength(1);
    expect(vues).toEqual([]);
  });
});

describe('textes', () => {
  const m = (o: Partial<Moment>): Moment => ({ fen: avantCoup(EXEMPLE, 8), demiCoup: 8, joue: 'e5f7', acceptes: ['c4f7'], sorte: 'perte', valeur: 441, ...o });
  it('coût', () => {
    expect(texteCout(m({}))).toBe('Ce coup coûte environ 4 pions.');
    expect(texteCout(m({ valeur: 150 }))).toBe('Ce coup coûte environ 2 pions.');
    expect(texteCout(m({ valeur: 110 }))).toBe('Ce coup coûte environ un pion.');
    expect(texteCout(m({ valeur: 60 }))).toBe('Ce coup coûte environ un demi-pion.');
    expect(texteCout(m({ sorte: 'mat-permis', valeur: 1 }))).toBe('Ce coup permet le mat.');
    expect(texteCout(m({ sorte: 'mat-rate', valeur: 2 }))).toBe('Tu avais un mat en 2.');
  });
  it('suite de la partie, en français', () => {
    expect(texteSuite(partie(EXEMPLE), m({}))).toBe('5…Dxg2 6.Tf1 Dxe4+');
    expect(texteSuite(partie(EXEMPLE), m({ demiCoup: 12 }))).toBe('7…Cf3#');
    expect(texteSuite(partie(EXEMPLE), m({ demiCoup: 13 }))).toBe('');
    expect(texteSuite(partie(EXEMPLE), m({ repris: true }))).toBe('');
  });
  it('coup en notation française', () => {
    expect(sanFrancais(avantCoup(EXEMPLE, 8), 'c4f7')).toBe('Fxf7+');
    expect(sanFrancais('8/4P1k1/8/8/8/8/8/4K3 w - - 0 1', 'e7e8q')).toBe('e8=D');
  });
});

describe('themesSurs', () => {
  const m = (fen: string, coup: string, sorte: Moment['sorte'] = 'perte'): Moment => ({ fen, demiCoup: 0, joue: 'a1a2', acceptes: [coup], sorte, valeur: 200 });
  it('garde seulement les thèmes reconnus avec certitude, sans doublon', () => {
    const mat = m('6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1', 'a1a8');
    const gain = m('4k3/8/8/3r4/8/8/8/3RK3 w - - 0 1', 'd1d5');
    expect(themesSurs([mat, mat])).toEqual(['mat']);
    expect(themesSurs([gain])).toEqual([]);
    expect(themesSurs([m('4k3/8/8/8/8/8/8/R3K3 w - - 0 1', 'a1a7', 'mat-rate')])).toEqual(['mat']);
  });
});
