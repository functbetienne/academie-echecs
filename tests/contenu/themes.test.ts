import { describe, expect, it } from 'vitest';
import { detecterThemes } from '../../src/contenu/themes';

describe('detecterThemes', () => {
  it('fourchette de cavalier', () => {
    expect(detecterThemes('r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1', ['b5c7'])).toContain('fourchette');
  });

  it('mat', () => {
    expect(detecterThemes('rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2', ['d8h4'])).toEqual(['mat']);
  });

  it('clouage exploité : on attaque une pièce clouée', () => {
    expect(detecterThemes('rnbqkb1r/pp1p2pp/4pn2/2p2pB1/3PP3/2N5/PPP2PPP/R2QKBNR w KQkq - 0 5', ['e4e5'])).toContain('clouage');
  });

  it('clouage créé par le coup', () => {
    expect(detecterThemes('4k3/8/4n3/8/8/8/8/2B1K3 w - - 0 1', ['c1g5'])).not.toContain('clouage');
    expect(detecterThemes('4k3/8/2n5/8/8/8/8/4KR2 w - - 0 1', ['f1f8'])).not.toContain('clouage');
    expect(detecterThemes('4k3/8/8/2n5/8/8/8/4K3 w - - 0 1', ['e1e2'])).not.toContain('clouage');
    expect(detecterThemes('k7/8/2q5/8/8/8/8/4KB2 w - - 0 1', ['f1e2'])).not.toContain('clouage');
    expect(detecterThemes('k7/1q6/8/8/8/8/2B5/4K3 w - - 0 1', ['c2e4'])).toContain('clouage');
  });

  it('attaque à la découverte', () => {
    expect(detecterThemes('rnbqkb1r/pppp1ppp/5n2/4N3/8/8/PPPPQPPP/RNB1KB1R w KQkq - 2 5', ['e5c6'])).toContain('decouverte');
  });

  it('promotion', () => {
    expect(detecterThemes('rnbqk1nr/ppp2ppp/8/4P3/1BP5/4p3/PP3PPP/RN1QKBNR b KQkq - 0 6', ['e3f2', 'e1e2', 'f2g1n'])).toContain('promotion');
  });

  it('prise d’une pièce non défendue', () => {
    expect(detecterThemes('r1bqkbnr/1ppp1ppp/p1n5/1B2p3/3PP3/5N2/PPP2PPP/RNBQK2R b KQkq - 0 4', ['a6b5'])).toEqual(['gain']);
  });

  it('finale de pions', () => {
    expect(detecterThemes('8/1ppp3k/8/1PPP4/8/8/8/K7 w - - 0 1', ['c5c6', 'b7c6', 'd5d6'])).toContain('finale');
  });

  it('ligne d’ouverture, et rien pour un exercice de notation', () => {
    const debut = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
    expect(detecterThemes(debut, ['e2e4', 'e7e5'], 'ouverture')).toEqual(['ouverture']);
    expect(detecterThemes(debut, ['e2e4'], 'libre')).toEqual([]);
  });

  it('autre quand rien n’est reconnu', () => {
    expect(detecterThemes('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', ['g1f3'])).toEqual(['autre']);
  });
});

describe('detecterThemes : menace', () => {
  it('un pion qui attaque une pièce', () => {
    expect(detecterThemes('r1bq1rk1/ppp2pbp/2np1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 0 8', ['d4d5'])).toEqual(['menace']);
  });
});
