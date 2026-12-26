import { describe, expect, it } from 'vitest';
import type { ButTheme } from '../../src/contenu/types';
import { atteint, bilanTheme, COUPS_PAR_THEME, themeFini } from '../../src/plans/theme';

describe('objectifs d’une partie à thème', () => {
  const sansPion = (colonnes: string): ButTheme => ({ type: 'sans-pion', colonnes });
  it('sans-pion : une des colonnes n’a plus de pion à toi', () => {
    const fen = '4k3/1p6/8/8/8/8/P6P/4K3 w - - 0 1';
    expect(atteint(fen, 'w', sansPion('b'))).toBe(true); // le pion b est noir
    expect(atteint(fen, 'w', sansPion('a'))).toBe(false);
    expect(atteint(fen, 'w', sansPion('gh'))).toBe(true);
    expect(atteint(fen, 'b', sansPion('b'))).toBe(false);
  });
  it('passe : un pion que plus aucun pion adverse ne peut arrêter', () => {
    const passe: ButTheme = { type: 'passe', colonnes: 'abc' };
    expect(atteint('4k3/8/8/1P6/8/8/8/4K3 w - - 0 1', 'w', passe)).toBe(true);
    expect(atteint('4k3/p7/8/1P6/8/8/8/4K3 w - - 0 1', 'w', passe)).toBe(false);
    expect(atteint('4k3/8/8/pP6/8/8/8/4K3 w - - 0 1', 'w', passe)).toBe(true); // déjà dépassé
    expect(atteint('4k3/8/8/8/8/8/6P1/4K3 w - - 0 1', 'w', passe)).toBe(false); // autre aile
    expect(atteint('4k3/8/8/8/1p6/8/1P6/4K3 b - - 0 1', 'b', passe)).toBe(false);
  });
  it('tenir : une pièce à toi sur la case, pas un pion', () => {
    const tenir: ButTheme = { type: 'tenir', cases: ['d5'] };
    expect(atteint('4k3/8/8/3n4/8/8/8/4K3 b - - 0 1', 'b', tenir)).toBe(true);
    expect(atteint('4k3/8/8/3p4/8/8/8/4K3 b - - 0 1', 'b', tenir)).toBe(false);
    expect(atteint('4k3/8/8/3n4/8/8/8/4K3 b - - 0 1', 'w', tenir)).toBe(false);
  });
  it('tenir et placer : pièces précises, plusieurs cases, colonne ou rangée entière', () => {
    const fen = '4k3/3R4/8/8/4P3/8/8/4K3 b - - 0 1';
    const sur = (cases: string[], pieces?: string): ButTheme => ({ type: 'placer', cases, ...(pieces ? { pieces } : {}) });
    expect(atteint(fen, 'w', sur(['*7'], 'r'))).toBe(true);
    expect(atteint(fen, 'w', sur(['d*'], 'r'))).toBe(true);
    expect(atteint(fen, 'w', sur(['d*'], 'q'))).toBe(false);
    expect(atteint(fen, 'w', sur(['e4', 'f4'], 'p'))).toBe(true);
    expect(atteint(fen, 'w', sur(['e4', 'f4']))).toBe(false); // sans précision, un pion ne compte pas
    expect(atteint(fen, 'b', sur(['*7'], 'r'))).toBe(false);
  });
  it('placer s’arrête dès que la pièce a survécu à la réponse', () => {
    const fen = '4k3/8/8/3n4/8/8/8/4K3 b - - 0 1';
    expect(themeFini(fen, 'b', { type: 'placer', cases: ['d5'] }, 3)).toBe(true);
    expect(themeFini(fen, 'b', { type: 'placer', cases: ['d4'] }, 3)).toBe(false);
  });
  it('fin : dès l’objectif atteint, sauf « tenir », qui dure dix coups', () => {
    const cavalier = '4k3/8/8/3n4/8/8/8/4K3 b - - 0 1';
    expect(COUPS_PAR_THEME).toBe(10);
    expect(themeFini(cavalier, 'b', { type: 'tenir', cases: ['d5'] }, 3)).toBe(false);
    expect(themeFini(cavalier, 'b', { type: 'tenir', cases: ['d5'] }, 10)).toBe(true);
    expect(themeFini(cavalier, 'b', sansPion('b'), 0)).toBe(false);
    expect(themeFini(cavalier, 'b', sansPion('b'), 1)).toBe(true);
  });
});

describe('bilan d’une partie à thème', () => {
  it('l’objectif et la position sont jugés séparément', () => {
    expect(bilanTheme({ atteint: true, coups: 7, depart: 50, arrivee: -40 })).toMatchObject({ objectif: 'Objectif atteint en 7 coups.', position: 'Ta position reste saine.' });
    expect(bilanTheme({ atteint: true, coups: 1, depart: 50, arrivee: -160 })).toMatchObject({ objectif: 'Objectif atteint en 1 coup.', position: 'Ta position a perdu environ 2 pions depuis le départ.' });
    expect(bilanTheme({ atteint: false, coups: 10, depart: 0, arrivee: 0 }).conseil).toContain('Un adversaire a le droit');
    expect(bilanTheme({ atteint: false, coups: 10, depart: 0, arrivee: -150 }).conseil).toContain('Recommence');
  });
  it('un avantage déjà décisif ne se perd pas en passant de très grand à grand', () => {
    expect(bilanTheme({ atteint: true, coups: 4, depart: 9990, arrivee: 1200 }).position).toBe('Ta position reste saine.');
  });
  it('sans évaluation, on ne juge que l’objectif', () => {
    expect(bilanTheme({ atteint: true, coups: 4, depart: null, arrivee: 10 }).position).toBe('Stockfish n’a pas pu juger la position.');
  });
});
