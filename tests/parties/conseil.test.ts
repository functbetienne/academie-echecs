import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import type { Module } from '../../src/contenu/types';
import { rejouer } from '../../src/jeu/analyse';
import { bilanBascule, comparerBascule, conseiller, expliquer, plusCouteux, relier, repliqueGagnante, tournants, type Tournant } from '../../src/parties/conseil';
import type { Glissade, Moment } from '../../src/progression/types';

const uci = (san: string) => {
  const j = new Chess();
  for (const s of san.split(' ')) j.move(s);
  return j.history({ verbose: true }).map((c) => c.from + c.to + (c.promotion ?? '')).join(' ');
};
/** Moment au demi-coup donné de la partie ; seuls comptent le coup joué et les bons coups. */
const moment = (coups: string, demiCoup: number, meilleur: string, o: Partial<Moment> = {}): Moment => ({
  fen: rejouer({ coups: coups.split(' ').slice(0, demiCoup).join(' ') }).fen(),
  demiCoup, joue: coups.split(' ')[demiCoup], acceptes: [meilleur], sorte: 'perte', valeur: 300, rang: 300, ...o,
});
const conseil = (coups: string, moments: Moment[], o: { camp?: 'w' | 'b'; ouvertures?: Module[] } = {}) =>
  conseiller({ coups, camp: o.camp ?? 'w', moments }, o.ouvertures ?? []);

const CALME = uci('e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 c3 O-O');

describe('conseiller', () => {
  it('sans moment : aucune erreur nette, aucun lien', () => {
    const c = conseil(CALME, []);
    expect(c).toMatchObject({ regle: 'aucune', cible: null });
    expect(c.texte).toMatch(/aucune erreur nette/i);
  });

  it('mat manqué, avant toute autre règle', () => {
    const coups = uci('e4 e5 Bc4 Nc6 Qh5 Nf6 Nf3 g6');
    const c = conseil(coups, [moment(coups, 6, 'h5f7', { sorte: 'mat-rate', valeur: 1 })]);
    expect(c).toMatchObject({ regle: 'mat', cible: { theme: 'mat' }, fleche: 'h5f7' });
    expect(c.texte).toContain('Au coup 4, Dxf7# donnait mat');
  });
  it('mat permis : la position était encore jouable', () => {
    const coups = uci('f3 e5 g4 Qh4');
    const c = conseil(coups, [moment(coups, 2, 'e2e4', { sorte: 'mat-permis', valeur: 1, rang: 1000 })]);
    expect(c).toMatchObject({ regle: 'mat', cible: { theme: 'mat' } });
    expect(c.texte).toContain('Au coup 2, g4 permettait un mat en 1');
  });
  it('mat permis dans une position déjà perdue : une erreur plus utile passe devant', () => {
    const coups = uci('e4 e5 Nf3 Nc6 Nxe5 Nxe5 f3 Qh4+ g3 Qf6');
    const m = [moment(coups, 4, 'f1b5'), moment(coups, 6, 'd2d4', { sorte: 'mat-permis', valeur: 3, rang: 300 })];
    expect(conseil(coups, m).regle).toBe('piece');
  });

  it('pièce perdue : ce que l’adversaire a vraiment pris', () => {
    const coups = uci('e4 e5 Nf3 Nc6 Nxe5 Nxe5 d4 Nc6');
    const c = conseil(coups, [moment(coups, 4, 'f1b5')]);
    expect(c).toMatchObject({ regle: 'piece', cible: { theme: 'gain' }, fleche: 'c6e5' });
    expect(c.texte).toMatch(/Après 3\.Cxe5/);
    expect(c.texte).toContain('ton cavalier en e5');
  });
  it('un échange équilibré n’est pas une pièce perdue', () => {
    const coups = uci('e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Nf6');
    expect(conseil(coups, [moment(coups, 6, 'b5a4')]).regle).not.toBe('piece');
  });
  it('la fin d’un échange commencé avant n’est pas une pièce perdue', () => {
    // 7.Fxc6 prend le cavalier, l'élève joue 8.h3 et l'adversaire reprend ensuite.
    const coups = uci('e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 h6 h3 dxc6 O-O Nf6');
    expect(conseil(coups, [moment(coups, 8, 'c6a4')]).regle).not.toBe('piece');
  });

  it('prise manquée : la pièce n’était pas défendue', () => {
    const coups = uci('e4 d5 exd5 Qxd5 Nc3 Qe5+ Be2 Bh3 a3 Nf6');
    const c = conseil(coups, [moment(coups, 8, 'g1h3')]);
    expect(c).toMatchObject({ regle: 'theme', cible: { theme: 'gain' }, fleche: 'g1h3' });
    expect(c.texte).toContain('Cxh3 prenait le fou');
  });
  it('fourchette : les pièces attaquées sont nommées', () => {
    // Partie publique : Fe6+ attaque le roi c8 et le cavalier g4.
    const m: Moment = { fen: '2kr1r2/ppp3pp/2nb4/8/3P2n1/1B2B3/PPP3PP/2KR2NR w - - 7 16', demiCoup: 0, joue: 'e3g5', acceptes: ['b3e6'], sorte: 'perte', valeur: 300, rang: 300 };
    const c = conseiller({ coups: '', camp: 'w', moments: [m] }, []);
    expect(c).toMatchObject({ regle: 'theme', cible: { theme: 'fourchette' }, fleche: 'b3e6' });
    expect(c.texte).toMatch(/Fe6\+ attaquait à la fois le (roi et le cavalier g4|cavalier g4 et le roi)/);
  });
  it('fourchette avec une pièce que l’adversaire peut prendre : ce n’est pas la leçon', () => {
    // Partie publique : Cg6+ attaque le roi et la tour, mais hxg6 est possible ; le coup vaut par autre chose.
    const m: Moment = { fen: 'rn3knr/pbpp2pp/1p2q3/2b1N3/4PB2/3P4/PPP3PP/RN1QKR2 w Q - 3 10', demiCoup: 0, joue: 'd1h5', acceptes: ['e5g6'], sorte: 'perte', valeur: 588 };
    expect(conseiller({ coups: '', camp: 'w', moments: [m] }, []).regle).toBe('menace');
  });
  // Parties publiques.
  const seul = (fen: string, joue: string, meilleur: string, camp: 'w' | 'b') =>
    conseiller({ coups: '', camp, moments: [{ fen, demiCoup: 0, joue, acceptes: [meilleur], sorte: 'perte', valeur: 300 }] }, []);
  it('clouage : la pièce protégée est nommée', () => {
    const c = seul('r1q2rk1/p2b1p2/3p2p1/2p4p/2B1NPn1/2PQ4/PP4PP/R4RK1 b - - 3 18', 'd7c6', 'd7f5', 'b');
    expect(c).toMatchObject({ regle: 'theme', cible: { theme: 'clouage' } });
    expect(c.texte).toContain('Ff5 clouait le cavalier e4 devant la dame d3');
  });
  it('devant une tour défendue, une tour ne cloue rien', () => {
    expect(seul('2kr3r/ppp1b1pp/2n1p2n/2q1p3/4P3/2NP1N1P/PPP3P1/R1B1QR1K b - - 2 12', 'g7g5', 'h8f8', 'b').regle).toBe('menace');
  });
  it('faute de mieux, un échec ou une prise ratés parlent des échecs et des prises, pas de la menace adverse', () => {
    expect(seul('6k1/1RQ2rp1/2p4p/1p5q/1P1P1p2/2P3BP/1P4P1/6K1 w - - 1 26', 'b7b8', 'c7f7', 'w').texte).toMatch(/échecs et les prises\.$/);
    expect(seul('r4rk1/ppqn1ppp/4pn2/1Q1pN1B1/3P4/2P5/P1P2PPP/R4RK1 w - - 3 13', 'a1b1', 'g5f4', 'w').texte).toMatch(/adversaire menace\.$/);
  });
  it('prendre, mais avec la mauvaise pièce', () => {
    const c = seul('r3k2r/3qBppp/b1n1p3/pp1nP3/8/5N2/PP1NBPPP/2RQ1RK1 b kq - 0 14', 'e8e7', 'c6e7', 'b');
    expect(c).toMatchObject({ regle: 'reprise', cible: { revision: true }, fleche: 'c6e7' });
    expect(c.texte).toContain('mieux valait prendre en e7 avec ton cavalier qu’avec ton roi');
  });
  it('une pièce tombée à cause d’un coup suivant n’est pas mise sur le compte de ce moment', () => {
    // La dame perdue vaut neuf points ; ce coup-ci n'en coûtait qu'un et demi.
    const coups = uci('e4 e5 Qh5 Nc6 a3 g6 a4 gxh5');
    expect(conseil(coups, [moment(coups, 4, 'g1f3', { valeur: 154 })]).regle).not.toBe('piece');
  });

  describe('la réplique que ton coup permettait', () => {
    const apres = (fen: string, joue: string, meilleur: string, replique: string, camp: 'w' | 'b', demiCoup = 0) =>
      conseiller({ coups: '', camp, moments: [{ fen, demiCoup, joue, acceptes: [meilleur], sorte: 'perte', valeur: 300, replique }] }, []);

    it('coup manqué : la pièce attaquée ne pouvait plus s’échapper', () => {
      const c = seul('r2q1rk1/ppp2ppp/2np1n2/8/2BPPB1b/2P2Q1P/PP4P1/RN3K1R w - - 1 12', 'b1d2', 'g2g3', 'w');
      expect(c).toMatchObject({ regle: 'theme', cible: { theme: 'gain' }, fleche: 'g2g3' });
      expect(c.texte).toContain('g3 attaquait le fou h4, et rien ne pouvait plus le sauver');
    });
    it('une pièce laissée en prise, même si l’adversaire ne l’a pas vue', () => {
      const c = apres('r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3', 'f3g5', 'f1b5', 'd8g5', 'w', 4);
      expect(c).toMatchObject({ regle: 'replique', cible: { theme: 'gain' }, fleche: 'd8g5' });
      expect(c.texte).toContain('Après 3.Cg5, ton adversaire pouvait prendre ton cavalier g5 par Dxg5');
    });
    it('un sacrifice qui ne rapporte pas assez', () => {
      const c = apres('rn1qk1nr/pbpp1ppp/1p6/2b5/2B1Pp2/3P1N2/PPP3PP/RNBQK2R w KQkq - 1 6', 'c4f7', 'b1c3', 'e8f7', 'w', 10);
      expect(c).toMatchObject({ regle: 'replique', cible: { theme: 'gain' } });
      expect(c.texte).toContain('Au coup 6, Fxf7+ donnait ton fou pour un pion');
      expect(c.texte).toMatch(/Avant de donner une pièce/);
    });
    it('une pièce que la réplique enfermait', () => {
      const c = apres('2rq1r2/1b1n1pkp/p2ppnp1/1pp3Q1/3PP3/2NB1P2/PPP1N1PP/4RRK1 w - - 0 15', 'g5g3', 'd4c5', 'c5c4', 'w', 28);
      expect(c).toMatchObject({ regle: 'replique', fleche: 'c5c4' });
      expect(c.texte).toContain('Après 15.Dg3, ton adversaire pouvait jouer c4 : ton fou d3 était attaqué, et rien ne pouvait plus le sauver');
    });
    it('un simple pion laissé en prise', () => {
      const c = apres('rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2', 'f2f4', 'g1f3', 'e5f4', 'w', 2);
      expect(c.regle).toBe('pion');
      expect(c.texte).toContain('ton adversaire pouvait prendre ton pion f4');
    });
    it('un échec adverse que le coup permettait', () => {
      const c = apres('r2qk1nr/pppn2b1/3pp2p/6p1/3PPp1P/2P5/PP4PN/RNBQ1RK1 b kq - 2 10', 'g8e7', 'd8f6', 'd1h5', 'b', 19);
      expect(c.regle).toBe('echec');
      expect(c.texte).toContain('Après 10…Ce7, ton adversaire pouvait donner échec par Dh5+');
    });
    it('une réplique qui attaquait une pièce plus forte', () => {
      const c = apres('r4rk1/ppp2ppp/1bn5/5q2/2BP1N2/2P2P2/PP1B3P/R4Q1K b - - 2 18', 'c6a5', 'c6e7', 'c4d3', 'b', 35);
      expect(c).toMatchObject({ regle: 'attaque', cible: { theme: 'menace' }, fleche: 'c4d3' });
      expect(c.texte).toContain('Après 18…Ca5, ton adversaire pouvait jouer Fd3, qui attaquait ta dame f5');
    });
    it('en finale, le conseil parle de finale', () => {
      const c = apres('5b2/8/1p1p4/p2P2P1/2k1K2P/8/P7/8 b - - 0 42', 'f8g7', 'b6b5', 'h4h5', 'b', 83);
      expect(c).toMatchObject({ regle: 'finale', cible: { theme: 'finale' }, fleche: 'b6b5' });
      expect(c.texte).toContain('Au coup 42, en finale, tu as joué Fg7');
    });
    it('une pièce reprise sur une autre case n’est pas une pièce perdue', () => {
      // 16…e6 attaquait la dame d5 : après Fxd8, les Noirs reprenaient par exd5.
      const c = apres('1r1q1rk1/4ppbp/p2p2p1/1p1QP1Bn/3P4/5N2/PP3PPP/4RRK1 b - - 0 16', 'e7e6', 'd6e5', 'g5d8', 'b', 31);
      expect(c.regle).not.toBe('replique');
      expect(c.texte).not.toContain('ta dame');
    });
    it('une perte annoncée bien plus grande que le coût du coup ne s’affiche pas', () => {
      const m: Moment = { fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3', demiCoup: 4, joue: 'f3g5', acceptes: ['f1b5'], sorte: 'perte', valeur: 149, replique: 'd8g5' };
      expect(repliqueGagnante(m)).toBeNull();
      expect(repliqueGagnante({ ...m, valeur: 150 })).not.toBeNull();
    });
    it('une réplique qui prend un pion et attaque deux pièces : la double attaque est nommée', () => {
      const c = apres('r2q1rk1/pp3ppp/2pp1b2/8/8/2P2B1P/P1P2PP1/R2QR1K1 w - - 1 16', 'f3e2', 'a1b1', 'f6c3', 'w', 30);
      expect(c).toMatchObject({ regle: 'replique', cible: { theme: 'fourchette' }, fleche: 'f6c3' });
      expect(c.texte).toContain('Après 16.Fe2, ton adversaire pouvait jouer Fxc3, qui attaquait à la fois ta tour a1 et ta tour e1');
    });
    it('réplique illisible : le conseil s’en passe', () => {
      expect(apres('r4rk1/ppqn1ppp/4pn2/1Q1pN1B1/3P4/2P5/P1P2PPP/R4RK1 w - - 3 13', 'a1b1', 'g5f4', 'a8a1', 'w').regle).toBe('menace');
    });
  });

  it('clouage déjà en place : ce n’est pas la leçon du coup', () => {
    // Le fou b5 cloue déjà le cavalier c6 ; reculer en a4 garde le clouage sans rien apprendre.
    const m: Moment = { fen: 'r1bqkbnr/1pp2ppp/p1np4/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 5', demiCoup: 0, joue: 'h2h3', acceptes: ['b5a4'], sorte: 'perte', valeur: 200, rang: 200 };
    expect(conseiller({ coups: '', camp: 'w', moments: [m] }, []).regle).not.toBe('theme');
  });

  it('roi au centre après le douzième coup', () => {
    const coups = uci('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 a3 a6 h3 h6 b4 Ba7 Nbd2 O-O Bb3 Re8 Nf1 Be6 Ng3 Bxb3 Qxb3 Qd7 Nh4 d5');
    const c = conseil(coups, [moment(coups, 26, 'e1g1')]);
    expect(c.regle).toBe('roi');
    expect(c.cible).toEqual({ modules: ['n2-roi-f7', 'n1-roi'] });
    expect(c.texte).toContain('Au coup 14, ton roi était encore au centre');
  });
  it('après le roque, la règle du roi se tait', () => {
    const coups = uci('e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 a3 a6 h3 h6 b4 Ba7 Nbd2 O-O Bb3 Re8 Re1 Be6 Nf1 Bxb3 cxb3 Qd7 Nh4 d5');
    expect(conseil(coups, [moment(coups, 26, 'f1g3')]).regle).not.toBe('roi');
  });

  const ouverture = {
    id: 'n2-italienne', titre: "L'Italienne", bonus: [],
    etapes: [{ id: 'theorie', titre: 'Théorie', blocs: [{
      type: 'ligne', fen: new Chess().fen(), orientation: 'white',
      coups: uci('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3').split(' ').map((u) => ({ uci: u })),
    }] }],
  } as unknown as Module;
  it('ouverture : l’élève quitte la ligne enseignée', () => {
    const coups = uci('e4 e5 Nf3 Nc6 Bc4 Bc5 a4 Nf6 h4 d6');
    const c = conseil(coups, [moment(coups, 8, 'd2d3')], { ouvertures: [ouverture] });
    expect(c).toMatchObject({ regle: 'ouverture', cible: { modules: ['n2-italienne'] }, fleche: 'c2c3' });
    expect(c.texte).toContain('Au coup 4, tu as quitté la ligne de la leçon « L’Italienne » : elle continue par c3');
  });
  it('ouverture : si l’adversaire sort le premier, elle se tait', () => {
    const coups = uci('e4 e5 Nf3 Nc6 Bc4 h6 a4 Nf6 h4 d6');
    expect(conseil(coups, [moment(coups, 8, 'd2d3')], { ouvertures: [ouverture] }).regle).toBe('menace');
  });

  it('sinon : la menace adverse, puis la Révision', () => {
    const c = conseil(CALME, [moment(CALME, 10, 'a2a4')]);
    expect(c).toMatchObject({ regle: 'menace', cible: { revision: true } });
    expect(c.texte).toContain('coup 6');
  });
});

describe('la partie perdue peu à peu', () => {
  const pire = moment(CALME, 10, 'a2a4', { valeur: 110, rang: undefined });
  const glisse = (o: Partial<Glissade> = {}, p: Partial<Moment> = {}) =>
    conseiller({ coups: CALME, camp: 'w', moments: [], glissade: { de: 6, a: 24, avant: 92, apres: -391, pire: { ...pire, ...p }, ...o } }, []);

  it('dit la période, le coup le plus coûteux et le meilleur', () => {
    const c = glisse();
    expect(c).toMatchObject({ regle: 'glissade', cible: null, fen: pire.fen, fleche: 'a2a4' });
    expect(c.texte).toContain('du coup 4 au coup 13, tu passes d’un avantage d’environ un pion à un retard d’environ 4 pions');
    expect(c.texte).toContain('Le plus coûteux de ces coups est c3, au coup 6 : environ un pion');
    expect(c.texte).toContain('Le meilleur était a4');
    expect(c.texte).not.toMatch(/Joues-en une autre/);
  });
  it('explique le coup quand un fait se vérifie sur l’échiquier', () => {
    const c = glisse({}, { fen: '2kr1r2/ppp3pp/2nb4/8/3P2n1/1B2B3/PPP3PP/2KR2NR w - - 7 16', demiCoup: 30, joue: 'e3g5', acceptes: ['b3e6'] });
    expect(c).toMatchObject({ regle: 'glissade', cible: { theme: 'fourchette' } });
    expect(c.texte).toMatch(/une fourchette/);
  });
  it('sans coup confirmé, la période seule ; l’égalité et la position perdue ont leurs mots', () => {
    const c = glisse({ avant: 20, apres: -1000, pire: undefined });
    expect(c).toMatchObject({ regle: 'glissade', cible: null });
    expect(c.texte).toContain('tu passes d’une position égale à une position perdue');
    expect(c.texte).not.toContain('Le plus coûteux');
  });
  it('un moment clé passe avant', () => {
    expect(conseiller({ coups: CALME, camp: 'w', moments: [moment(CALME, 10, 'a2a4')], glissade: { de: 0, a: 8, avant: 0, apres: -300 } }, []).regle).not.toBe('glissade');
  });
  it('la réponse de l’élève est comparée à la période', () => {
    const g = { de: 6, a: 24, avant: 92, apres: -391 };
    expect(comparerBascule(10, [], g)).toBe('Tu pensais au coup 6 : c’est bien dans cette période.');
    expect(comparerBascule(0, [], g)).toBe('Tu pensais au coup 1. La partie a plutôt glissé du coup 4 au coup 13.');
    expect(comparerBascule(-1, [], g)).toBe('La partie n’a pas basculé d’un coup : elle a glissé du coup 4 au coup 13.');
  });
});

describe('la bascule', () => {
  const m = [moment(CALME, 4, 'd2d4', { rang: 200 }), moment(CALME, 10, 'a2a4', { rang: 900 })];
  it('le plus coûteux', () => {
    expect(plusCouteux(m)!.demiCoup).toBe(10);
    expect(plusCouteux([])).toBeUndefined();
  });
  it('comparée à un coup près', () => {
    expect(comparerBascule(9, m)).toMatch(/^Tu pensais au coup 5 : c’est bien là/);
    expect(comparerBascule(0, m)).toMatch(/coup 1.*plutôt au coup 6/);
    expect(comparerBascule(-1, m)).toMatch(/^Ton erreur la plus coûteuse est au coup 6/);
    expect(comparerBascule(undefined, m)).toMatch(/^Ton erreur/);
    expect(comparerBascule(4, [])).toMatch(/aucune erreur nette/);
  });
});

describe('pièce perdue : le coup qui l’a vraiment coûtée', () => {
  // 3.a3 est une erreur, mais c'est 4.h3 qui laisse le fou en prise.
  const coups = uci('e4 e5 Bc4 a6 a3 b5 h3 bxc4 Nf3 Nf6');
  const m = [moment(coups, 4, 'g1f3', { valeur: 400 }), moment(coups, 6, 'c4b3', { valeur: 320 })];
  const lire = (moments: Moment[], evaluations?: number[]) => conseiller({ coups, camp: 'w', moments, evaluations }, []);

  it('la réplique adverse avait tout remis à égalité : l’erreur est plus loin', () => {
    const c = lire(m, [30, 20, 30, 30, -370, 20, -300, -310, -310, -300]);
    expect(c).toMatchObject({ regle: 'piece', demiCoup: 6 });
    expect(c.texte).toMatch(/^Après 4\.h3, ton adversaire a pris ton fou en c4/);
  });
  it('la position était restée perdue : la première erreur est la bonne', () => {
    expect(lire(m, [30, 20, 30, 30, -370, -360, -380, -380, -380, -380]).texte).toMatch(/^Après 3\.a3/);
  });
  it('une nouvelle erreur, juste avant la prise, efface la première', () => {
    expect(lire(m, [30, 20, 30, 30, -250, -240, -560, -560, -560, -560]).texte).toMatch(/^Après 4\.h3/);
  });
  it('sans évaluations : la première erreur ne compte que si l’adversaire a joué la meilleure réplique', () => {
    expect(lire([{ ...m[0], replique: 'd7d5' }, m[1]]).texte).toMatch(/^Après 4\.h3/);
    expect(lire([{ ...m[0], replique: 'b7b5' }, m[1]]).texte).toMatch(/^Après 3\.a3/);
  });
  it('aucune erreur ne l’explique : la règle se tait', () => {
    expect(lire([m[0]], [30, 20, 30, 30, -370, 20, -40, -310, -310, -300]).regle).not.toBe('piece');
  });
});

describe('les tournants de la partie', () => {
  const t = (evaluations: number[] | undefined, issue: 'victoire' | 'defaite' | 'nulle' = 'defaite') => tournants({ evaluations, issue });
  it('sans évaluations, ou sans avantage net : aucun', () => {
    expect(t(undefined)).toEqual([]);
    expect(t([20, 40, -100, -250, -120, 10])).toEqual([]);
  });
  it('l’avantage change de camp et y reste', () => {
    expect(t([20, 30, 10, 20, -400, -420, -410])).toEqual([{ de: 4, a: 4, pour: 'lui' }]);
  });
  it('une erreur que l’adversaire n’a pas punie n’est pas un tournant', () => {
    expect(t([20, 30, -400, 10, 0, 20])).toEqual([]);
  });
  it('… sauf si la suivante est punie aussitôt : les deux font le même tournant', () => {
    expect(t([20, 30, -400, 10, -410, -420, -430])).toEqual([{ de: 2, a: 4, pour: 'lui' }]);
  });
  it('une baisse progressive : du dernier équilibre à l’avantage net', () => {
    expect(t([20, 10, -80, -90, -180, -190, -320, -330])).toEqual([{ de: 2, a: 6, pour: 'lui' }]);
  });
  it('un avantage repris par l’élève', () => {
    expect(t([20, -400, -410, -390, 350, 360, 900], 'victoire')).toEqual([
      { de: 1, a: 1, pour: 'lui' },
      { de: 4, a: 4, pour: 'toi' },
    ]);
  });
  it('un avantage net rendu : retour à l’égalité, seulement si la partie n’est pas gagnée', () => {
    expect(t([20, 400, 420, 30, 20, 0], 'nulle')).toEqual([{ de: 1, a: 1, pour: 'toi' }, { de: 3, a: 3, pour: 'personne' }]);
    expect(t([20, 400, 420, 30, 20, 0], 'victoire')).toEqual([{ de: 1, a: 1, pour: 'toi' }]);
    expect(t([20, 400, 420, 280, 260, 250], 'nulle')).toEqual([{ de: 1, a: 1, pour: 'toi' }]);
  });
  it('le dernier coup de la partie peut être le tournant', () => {
    expect(t([20, 30, -9999])).toEqual([{ de: 2, a: 2, pour: 'lui' }]);
  });
});

describe('la bascule, avec les évaluations', () => {
  const cher = [moment(CALME, 10, 'a2a4', { valeur: 900 })];
  const deux = [{ de: 2, a: 4, pour: 'lui' as const }, { de: 9, a: 9, pour: 'toi' as const }];
  const dire = (bascule: number | undefined, l: Tournant[] = deux) => comparerBascule(bascule, cher, undefined, l);
  it('l’élève avait vu juste, même si une autre erreur coûte plus cher', () => {
    expect(dire(3)).toBe('Tu pensais au coup 2 : c’est bien là, entre les coups 2 et 3, que la partie a basculé en faveur de ton adversaire.');
    expect(dire(8)).toBe('Tu pensais au coup 5 : c’est bien là que la partie a basculé en ta faveur.');
  });
  it('il pensait à un autre coup', () => {
    expect(dire(20)).toBe('Tu pensais au coup 11. La partie a plutôt basculé entre les coups 2 et 3 en faveur de ton adversaire, puis au coup 5 en ta faveur.');
  });
  it('il n’a pas répondu', () => {
    expect(dire(-1, [{ de: 6, a: 6, pour: 'personne' as const }])).toBe('La partie a basculé au coup 4 : l’avantage a disparu.');
  });
  it('plus de deux tournants : seulement le dernier', () => {
    const trois = [...deux, { de: 40, a: 40, pour: 'lui' as const }];
    expect(dire(-1, trois)).toBe('La partie a basculé 3 fois, la dernière au coup 21 en faveur de ton adversaire.');
    expect(dire(30, trois)).toBe('Tu pensais au coup 16. La partie a basculé 3 fois, la dernière au coup 21 en faveur de ton adversaire.');
  });
});

describe('un seul message', () => {
  const coups = uci('e4 e5 Nf3 Nc6 Nxe5 Nxe5 d4 Nc6');
  it('le conseil part d’abord du tournant, pas de l’erreur la plus chère', () => {
    const m = [moment(CALME, 4, 'd2d4', { valeur: 350 }), moment(CALME, 10, 'a2a4', { valeur: 900, rang: 900 })];
    const evaluations = [20, 20, 20, 20, -350, -350, -340, -340, -340, -340, -900, -340];
    expect(conseiller({ coups: CALME, camp: 'w', moments: m, evaluations, issue: 'defaite' }, []).demiCoup).toBe(4);
    expect(conseiller({ coups: CALME, camp: 'w', moments: m }, []).demiCoup).toBe(10);
  });
  it('même coup : rien à relier', () => {
    const m = [moment(coups, 4, 'f1b5')];
    expect(relier(conseil(coups, m), bilanBascule(-1, m))).toBe('');
  });
  it('un autre coup : la phrase le dit', () => {
    const m = [moment(coups, 4, 'f1b5'), moment(coups, 6, 'd2d3', { valeur: 700, rang: 700 })];
    expect(relier(conseil(coups, m), bilanBascule(-1, m))).toBe('Ton conseil, lui, revient sur un autre moment, le coup 3.');
  });
  it('un conseil qui ne vise aucun coup : rien à relier', () => {
    expect(relier(conseil(CALME, []), bilanBascule(-1, []))).toBe('');
  });
});

describe('expliquer un moment clé', () => {
  const m = (fen: string, joue: string, meilleur: string, o: Partial<Moment> = {}): Moment => ({ fen, demiCoup: 30, joue, acceptes: [meilleur], sorte: 'perte', valeur: 300, ...o });
  it('ce que le meilleur coup faisait, sans la leçon de méthode', () => {
    const t = expliquer(m('2kr1r2/ppp3pp/2nb4/8/3P2n1/1B2B3/PPP3PP/2KR2NR w - - 7 16', 'e3g5', 'b3e6'));
    expect(t).toMatch(/^Au coup 16, Fe6\+ attaquait à la fois .* : une fourchette\.$/);
  });
  it('sinon, ce que l’erreur permettait', () => {
    const t = expliquer(m('r2q1rk1/pp3ppp/2pp1b2/8/8/2P2B1P/P1P2PP1/R2QR1K1 w - - 1 16', 'f3e2', 'a1b1', { replique: 'f6c3' }));
    expect(t).toBe('Après 16.Fe2, ton adversaire pouvait jouer Fxc3, qui attaquait à la fois ta tour a1 et ta tour e1.');
  });
  it('sinon, la meilleure réponse adverse, seul fait sûr', () => {
    const t = expliquer(m('1r1q1rk1/4ppbp/p2p2p1/1p1QP1Bn/3P4/5N2/PP3PPP/4RRK1 b - - 0 16', 'e7e6', 'd6e5', { replique: 'g5d8' }));
    expect(t).toBe('Après 16…e6, la meilleure réponse de ton adversaire était Fxd8.');
  });
  it('mat manqué : jusqu’où il menait ; mat permis : le coup qui le commençait', () => {
    const fen = 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4';
    expect(expliquer(m(fen, 'g1f3', 'h5f7', { sorte: 'mat-rate', valeur: 1, demiCoup: 6 }))).toBe('Dxf7# donnait mat.');
    expect(expliquer(m(fen, 'g1f3', 'h5f7', { sorte: 'mat-rate', valeur: 3, demiCoup: 6 }))).toBe('Dxf7# menait au mat en 3 coups.');
    const permis = m('rnbqkbnr/pppp1ppp/8/4p3/8/5P2/PPPPP1PP/RNBQKBNR w KQkq - 0 2', 'g2g4', 'd2d4', { sorte: 'mat-permis', valeur: 1, demiCoup: 2, replique: 'd8h4' });
    expect(expliquer(permis)).toBe('Après 2.g4, ton adversaire pouvait jouer Dh4#.');
  });
  it('rien de sûr : silence', () => {
    const fen = 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3';
    expect(expliquer(m(fen, 'h2h3', 'f1b5', { demiCoup: 4 }))).toBeNull();
    expect(expliquer(m(fen, 'h2h3', 'f1b5', { demiCoup: 4, replique: 'a1a8' }))).toBeNull();
  });
});
