import { describe, expect, it } from 'vitest';
import { issuePour, lirePartie, type PartieLue } from '../../src/parties/lecture';

const DIX = '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. O-O Nf6 5. d3 d6';
const UCI = 'e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 e1g1 g8f6 d2d3 d7d6';
const lue = (t: string) => {
  const r = lirePartie(t);
  if ('erreur' in r) throw new Error(r.erreur);
  return r as PartieLue;
};
const erreur = (t: string) => (lirePartie(t) as { erreur: string }).erreur;

describe('lirePartie', () => {
  it('Chess.com : en-têtes, pendule, résultat, date et noms', () => {
    const t = `[Event "Live Chess"]\n[Site "Chess.com"]\n[Date "2026.12.01"]\n[White "ana"]\n[Black "leo"]\n[Result "1-0"]\n[TimeControl "600"]\n\n1. e4 {[%clk 0:09:58]} 1... e5 {[%clk 0:09:55]} 2. Nf3 {[%clk 0:09:50]} 2... Nc6 3. Bc4 Bc5 4. O-O Nf6 5. d3 d6 1-0`;
    // Il manque des temps : on n'en garde aucun.
    expect(lue(t)).toEqual({ coups: UCI, resultat: '1-0', date: '2026-12-01', noms: { w: 'ana', b: 'leo' }, controle: '600' });
  });
  it('temps restant à chaque coup, en secondes, sans ceux des variantes', () => {
    const temps = ['0:03:00', '0:02:59.9', '0:02:58', '0:02:50', '0:02:40', '0:02:41', '0:02:30', '0:02:20', '1:02:20', '0:00:00.4'];
    const coups = DIX.split(' ').filter((m) => !/^\d+\.$/.test(m));
    const t = `[TimeControl "180+2"]\n\n${coups.map((c, i) => `${c} { [%eval 0.2] [%clk ${temps[i]}] }${i === 1 ? ' (1... d5 {[%clk 0:00:01]})' : ''}`).join(' ')} 1-0`;
    expect(lue(t)).toMatchObject({ coups: UCI, controle: '180+2', pendules: { w: [180, 178, 160, 150, 3740], b: [180, 170, 161, 140, 0] } });
  });
  it.each(['-', '?', '40/7200:3600', ''])('cadence illisible ou absente : « %s »', (c) => expect(lue(`[TimeControl "${c}"]\n\n${DIX}`).controle).toBeUndefined());
  it.each([
    ['sans en-tête', DIX],
    ['fins de ligne Windows', `[Event "x"]\r\n[Variant "Standard"]\r\n\r\n${DIX}\r\n`],
    ['sans numéros', DIX.replace(/\d+\. /g, '')],
    ['numéros collés', DIX.replace(/\. /g, '.')],
    ['variantes imbriquées, annotations et commentaires', '1. e4! (1. d4 d5 (1... Nf6 2. c4)) e5 $1 2. Nf3!? ; un commentaire (\n Nc6 3. Bc4 {bon (vraiment)} Bc5 4. O-O Nf6 5. d3 d6'],
    ['roque écrit avec des zéros', DIX.replace('O-O', '0-0')],
    ['notation française', '1. e4 e5 2. Cf3 Cc6 3. Fc4 Fc5 4. O-O Cf6 5. d3 d6'],
  ])('%s', (_, t) => expect(lue(t).coups).toBe(UCI));
  it('le « R » est un roi en français, une tour en anglais', () => {
    const fr = '1. e4 e5 2. Re2 Re7 3. Re3 d6 4. Cf3 Cf6 5. d3 a6';
    expect(lue(fr).coups.split(' ')[2]).toBe('e1e2');
    const en = '1. a4 a5 2. Ra3 Ra6 3. Rh3 d6 4. Nf3 Nf6 5. d3 h6';
    expect(lue(en).coups.split(' ')[2]).toBe('a1a3');
  });
  it('promotion en français', () => {
    const t = '1. h4 g5 2. hxg5 h6 3. gxh6 Cf6 4. h7 Cg8 5. hxg8=D a6';
    expect(lue(t).coups).toContain('h7g8q');
  });
  it('mat et pat : le résultat de l’échiquier l’emporte', () => {
    expect(lue('[Result "1-0"]\n\n1. a3 a6 2. b3 b6 3. c3 c6 4. f3 e5 5. g4 Qh4#').resultat).toBe('0-1');
  });
  it('résultat inconnu et date absurde : laissés à l’élève', () => {
    const r = lue(`[Date "????.??.??"]\n\n${DIX} *`);
    expect([r.resultat, r.date]).toEqual([undefined, undefined]);
    expect(lue(`[Date "2026.02.31"]\n\n${DIX}`).date).toBeUndefined();
  });
  it.each([
    ['vide', '  ', /colle/i],
    ['pas une partie', 'bonjour tout le monde', /comprends pas/],
    ['coup illégal', DIX.replace('3. Bc4', '3. Bb6'), /coup 3 des Blancs.*Bb6/],
    ['deux parties', `[Event "a"]\n\n${DIX} 1-0\n\n[Event "b"]\n\n${DIX} 0-1`, /une seule/],
    ['deux parties sans en-tête', `${DIX} 1-0\n${DIX}`, /une seule/],
    ['Chess960', `[Variant "Chess960"]\n\n${DIX}`, /variante/],
    ['position de départ', `[FEN "4k3/8/8/8/8/8/8/4K3 w - - 0 1"]\n\n${DIX}`, /position de départ/],
    ['trop courte', '1. e4 e5 2. Nf3', /cinq coups/],
    ['trop longue', 'e4 '.repeat(60000), /trop long/],
  ])('refuse : %s', (_, t, message) => expect(erreur(t)).toMatch(message));
});

describe('issuePour', () => {
  it('selon la couleur de l’élève', () => {
    expect(issuePour('1-0', 'w')).toBe('victoire');
    expect(issuePour('1-0', 'b')).toBe('defaite');
    expect(issuePour('0-1', 'b')).toBe('victoire');
    expect(issuePour('1/2-1/2', 'w')).toBe('nulle');
  });
});
