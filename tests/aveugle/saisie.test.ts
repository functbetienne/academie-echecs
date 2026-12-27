import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { lireSaisie } from '../../src/aveugle/saisie';

const san = (fen: string | undefined, saisie: string) => {
  const r = lireSaisie(new Chess(fen), saisie);
  return r.ok ? r.coup.san : `refus: ${r.raison}`;
};

describe('lireSaisie', () => {
  it('notation française, avec ou sans prise, échec, tirets', () => {
    expect(san(undefined, 'e4')).toBe('e4');
    expect(san(undefined, 'Cf3')).toBe('Nf3');
    expect(san(undefined, 'C g1 f3')).toBe('Nf3');
    expect(san(undefined, 'g1-f3')).toBe('Nf3');
    expect(san(undefined, 'e2e4')).toBe('e4');
    const fen = 'rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2';
    expect(san(fen, 'exd5')).toBe('exd5');
    expect(san(fen, 'ed5')).toBe('exd5');
    expect(san(fen, 'e prend d5')).toBe('exd5');
  });

  it('en toutes lettres', () => {
    expect(san(undefined, 'cavalier f3')).toBe('Nf3');
    expect(san(undefined, 'Pion e4')).toBe('e4');
  });

  it('promotion : la dame par défaut, sauf si l’on exige la pièce', () => {
    const fen = '8/2q1P3/5k2/8/7P/7K/8/8 w - - 0 1';
    expect(san(fen, 'e8')).toBe('e8=Q');
    const stricte = (t: string) => lireSaisie(new Chess(fen), t, { pieceExigee: true });
    expect(stricte('e8')).toEqual({ ok: false, raison: 'Quelle pièce veux-tu ? Écris e8=D, e8=T, e8=F ou e8=C.' });
    expect(stricte('e7e8')).toMatchObject({ ok: false });
    expect(stricte('e8=C')).toMatchObject({ ok: true, coup: { promotion: 'n' } });
    expect(stricte('e8D+')).toMatchObject({ ok: true, coup: { promotion: 'q' } });
    expect(stricte('Rg4')).toMatchObject({ ok: true });
  });

  it('roques', () => {
    const fen = 'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1';
    expect(san(fen, 'O-O')).toBe('O-O');
    expect(san(fen, '0-0-0')).toBe('O-O-O');
    expect(san(fen, 'petit roque')).toBe('O-O');
    expect(san(fen, 'grand roque')).toBe('O-O-O');
  });

  it('minuscule c ou d : cavalier ou pion, selon ce qui est légal', () => {
    expect(san(undefined, 'cf3')).toBe('Nf3');
    const fen = 'rnbqkbnr/ppp1pppp/8/3p4/2P5/8/PP1PPPPP/RNBQKBNR w KQkq - 0 2';
    expect(san(fen, 'cd5')).toBe('cxd5');
  });

  it('« cxd5 » est toujours le pion ; « cd5 », s’il y a deux lectures, demande de choisir', () => {
    const fen = 'rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4';
    expect(san(fen, 'cxd5')).toBe('cxd5');
    expect(san(fen, 'c prend d5')).toBe('cxd5');
    expect(san(fen, 'c4d5')).toBe('cxd5');
    expect(san(fen, 'Cxd5')).toBe('Nxd5');
    expect(san(fen, 'cavalier prend d5')).toBe('Nxd5');
    expect(san(fen, 'cd5')).toBe('refus: Le pion et le cavalier peuvent aller en d5 : écris cxd5 pour le pion ou Cxd5 pour le cavalier.');
  });

  it('même règle pour la dame et le fou', () => {
    const dame = '4k3/8/8/4p3/3P3Q/8/8/4K3 w - - 0 1';
    expect(san(dame, 'dxe5')).toBe('dxe5');
    const deux = '4k3/8/8/4p3/3P4/6Q1/8/4K3 w - - 0 1';
    expect(san(deux, 'dxe5')).toBe('dxe5');
    expect(san(deux, 'Dxe5+')).toBe('Qxe5+');
    const fou = '4k3/8/8/8/4p3/5P2/6B1/4K3 w - - 0 1';
    expect(san(fou, 'fxe4')).toBe('fxe4');
  });

  it('« cxe5 » sans pion possible : refusé, jamais joué par le cavalier à la place', () => {
    const fen = 'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 2';
    expect(san(fen, 'cxe5')).toBe('refus: Aucun pion ne peut aller en e5. Pour le cavalier, écris Cxe5, avec une majuscule.');
    expect(san(fen, 'exd5')).toBe('refus: Aucun pion ne peut aller en d5.');
  });

  it('promotion : dame par défaut, ou la pièce demandée', () => {
    const fen = '8/P6k/8/8/8/8/8/K7 w - - 0 1';
    expect(san(fen, 'a8')).toBe('a8=Q');
    expect(san(fen, 'a8=C')).toBe('a8=N');
    expect(san(fen, 'a8T')).toBe('a8=R');
  });

  it('refus expliqués', () => {
    expect(san(undefined, 'Cd5')).toBe('refus: Aucun cavalier ne peut aller en d5.');
    expect(san(undefined, 'e5')).toBe('refus: Aucun pion ne peut aller en e5.');
    expect(san('4k3/8/8/8/8/8/8/R3K2R w K - 0 1', 'O-O-O')).toBe('refus: Le grand roque n’est pas possible ici.');
    expect(san('4k3/8/8/8/8/8/4K3/R6R w - - 0 1', 'Td1')).toBe('refus: Deux tours peuvent aller en d1 : précise laquelle (Tad1 ou Thd1).');
    expect(san(undefined, 'e3e4')).toBe('refus: Tu n’as pas de pièce en e3.');
    expect(san(undefined, 'e7e5')).toBe('refus: Tu n’as pas de pièce en e7.');
    expect(san(undefined, 'b1d2')).toBe('refus: Ton cavalier en b1 ne peut pas aller en d2.');
    expect(san(undefined, 'd1d3')).toBe('refus: Ta dame en d1 ne peut pas aller en d3.');
    expect(san(undefined, 'bonjour')).toBe('refus: Je n’ai pas compris ce coup. Exemples : e4, Cf3, exd5, O-O.');
    expect(san('4k3/8/8/8/8/8/8/4K2r w - - 0 1', 'Rf1')).toBe('refus: Ton roi est en échec : ce coup ne le protège pas.');
  });
});
