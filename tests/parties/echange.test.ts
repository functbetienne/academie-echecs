import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { gainEchange, piecesCondamnees } from '../../src/parties/echange';

const gain = (fen: string, san: string) => {
  const c = new Chess(fen);
  const coup = new Chess(fen).move(san);
  const r = gainEchange(c, coup);
  expect(c.fen()).toBe(fen);
  return r;
};

describe('gainEchange', () => {
  it('pièce non défendue : toute sa valeur', () => {
    expect(gain('4k3/8/8/3n4/8/8/8/3RK3 w - - 0 1', 'Rxd5')).toBe(3);
  });
  it('pièce défendue : la reprise compte', () => {
    expect(gain('4k3/8/4p3/3n4/8/8/8/3RK3 w - - 0 1', 'Rxd5')).toBe(-2);
  });
  it('personne n’est obligé de reprendre à perte', () => {
    // Le pion prend le cavalier ; la dame ne reprend pas, car une tour garde d5.
    expect(gain('3qk3/8/8/3n4/4P3/8/8/3RK3 w - - 0 1', 'exd5')).toBe(3);
  });
  it('une pièce clouée ne reprend pas', () => {
    expect(gain('4k3/8/4p3/3n4/8/8/8/3RR1K1 w - - 0 1', 'Rxd5')).toBe(3);
  });
});

describe('piecesCondamnees', () => {
  const cases = (fen: string, san: string) => {
    const c = new Chess(fen);
    const coup = c.move(san);
    return piecesCondamnees(c, coup.to).map((p) => p.case);
  };
  it('un fou enfermé par un pion', () => {
    expect(cases('r2q1rk1/ppp2ppp/2np1n2/8/2BPPB1b/2P2Q1P/PP4P1/RN3K1R w - - 1 12', 'g3')).toEqual(['h4']);
  });
  it('la pièce attaquée peut partir : rien n’est gagné', () => {
    expect(cases('4k3/8/8/8/5b2/8/6P1/4K3 w - - 0 1', 'g3')).toEqual([]);
  });
  it('attaque double : aucune réponse ne sauve les deux pièces', () => {
    expect(cases('6k1/8/8/2n1n3/8/8/3P4/7K w - - 0 1', 'd4').sort()).toEqual(['c5', 'e5']);
  });
  it('une prise en échange ne sauve pas la pièce si elle tombe quand même', () => {
    // Après c4, Dxd6 prend un pion, mais le fou d3 tombe pour deux pions.
    expect(cases('2rq1r2/1b1n1pkp/p2ppnp1/1pp5/3PP3/2NB1PQ1/PPP1N1PP/4RRK1 b - - 1 15', 'c4')).toEqual(['d3']);
  });
  it('un contre-échec qui sauve la pièce suffit à tout annuler', () => {
    // Le cavalier e5 attaqué part en f3 avec échec.
    expect(cases('6k1/8/8/4n3/8/8/3P4/4K3 w - - 0 1', 'd4')).toEqual([]);
  });
});
