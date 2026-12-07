import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { issuePartie, notationPartie } from '../../src/jeu/partie';

const jouer = (coups: string, fen?: string) => {
  const j = new Chess(fen);
  for (const c of coups.split(' ').filter(Boolean)) j.move(c);
  return j;
};

describe('issue de la partie contre Stockfish', () => {
  it('rien tant que la partie continue', () => {
    expect(issuePartie(jouer('e4 e5'), 'w')).toBeNull();
  });
  it('mat donné par l’élève : victoire', () => {
    expect(issuePartie(jouer('e4 e5 Bc4 Nc6 Qh5 Nf6 Qxf7#'), 'w')).toEqual({ type: 'victoire', texte: 'Échec et mat : tu as gagné !' });
  });
  it('mat reçu : défaite', () => {
    expect(issuePartie(jouer('f3 e5 g4 Qh4#'), 'w')).toEqual({ type: 'defaite', texte: 'Échec et mat : Stockfish a gagné.' });
  });
  it('pat : nulle', () => {
    const j = new Chess('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1');
    expect(issuePartie(j, 'w')).toEqual({ type: 'nulle', texte: 'Pat : partie nulle.' });
  });
  it('triple répétition : nulle', () => {
    const j = jouer('Nf3 Nf6 Ng1 Ng8 Nf3 Nf6 Ng1 Ng8');
    expect(issuePartie(j, 'b')).toEqual({ type: 'nulle', texte: 'Triple répétition : partie nulle.' });
  });
  it('matériel insuffisant : nulle', () => {
    expect(issuePartie(new Chess('8/8/4k3/8/8/4K3/8/8 w - - 0 1'), 'w')).toEqual({ type: 'nulle', texte: 'Plus assez de matériel pour mater : partie nulle.' });
  });
  it('règle des cinquante coups : nulle', () => {
    expect(issuePartie(new Chess('8/8/4k3/8/8/4K3/8/R7 w - - 100 80'), 'w')).toEqual({ type: 'nulle', texte: 'Cinquante coups sans prise ni coup de pion : partie nulle.' });
  });
});

describe('notation de la partie', () => {
  it('numérote les coups et traduit les pièces en français', () => {
    expect(notationPartie(jouer('e4 e5 Nf3 Nc6 Bb5'))).toBe('1.e4 e5 2.Cf3 Cc6 3.Fb5');
  });
  it('partie commencée avec les Noirs au trait', () => {
    const j = new Chess('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1');
    j.move('c5'); j.move('Nf3'); j.move('d6');
    expect(notationPartie(j)).toBe('1…c5 2.Cf3 d6');
  });
  it('vide au départ', () => {
    expect(notationPartie(new Chess())).toBe('');
  });
});
