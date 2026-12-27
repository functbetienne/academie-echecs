import { afterEach, describe, expect, it, vi } from 'vitest';
import { NIVEAUX, commandesAnalyse, commandesCoup, coupsAvantMat, creerAdversaire, estMat, lireCoupMoteur, commandesEvaluation, lireLigne, lireScore } from '../../src/jeu/adversaire';

const FEN = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1';

describe('niveaux de Stockfish', () => {
  it('cinq niveaux, du plus faible au plus fort', () => {
    expect(NIVEAUX.map((n) => n.nom)).toEqual(['Débutant', 'Facile', 'Moyen', 'Fort', 'Maximum']);
    for (let k = 1; k < NIVEAUX.length; k++) {
      expect(NIVEAUX[k].habilete).toBeGreaterThan(NIVEAUX[k - 1].habilete);
      expect(NIVEAUX[k].profondeur).toBeGreaterThan(NIVEAUX[k - 1].profondeur);
    }
    expect(NIVEAUX[0].habilete).toBe(0);
    expect(NIVEAUX.at(-1)!.habilete).toBe(20);
  });

  it('commandes UCI : niveau d’habileté, position, profondeur', () => {
    expect(commandesCoup(FEN, NIVEAUX[2])).toEqual([
      `setoption name Skill Level value ${NIVEAUX[2].habilete}`,
      'setoption name MultiPV value 1',
      `position fen ${FEN}`,
      `go depth ${NIVEAUX[2].profondeur}`,
    ]);
  });
});

describe('lecture de la réponse du moteur', () => {
  it('extrait le coup de « bestmove »', () => {
    expect(lireCoupMoteur('bestmove e7e5 ponder g1f3')).toBe('e7e5');
    expect(lireCoupMoteur('bestmove e7e8q')).toBe('e7e8q');
  });
  it('null quand il n’y a aucun coup ; undefined pour les autres lignes', () => {
    expect(lireCoupMoteur('bestmove (none)')).toBeNull();
    expect(lireCoupMoteur('info depth 3 score cp 20 pv e7e5')).toBeUndefined();
  });
});

describe('évaluation', () => {
  it('commandesEvaluation : position, profondeur, sans limite d’habileté', () => {
    expect(commandesEvaluation('8/8/8/8/8/8/8/K6k w - - 0 1', 10)).toEqual([
      'setoption name Skill Level value 20',
      'setoption name MultiPV value 1',
      'position fen 8/8/8/8/8/8/8/K6k w - - 0 1',
      'go depth 10',
    ]);
  });

  it('commandesCoup peut exclure des coups (searchmoves)', () => {
    expect(commandesCoup('f', NIVEAUX[3], ['a2a3', 'b2b3']).at(-1)).toBe('go depth 10 searchmoves a2a3 b2b3');
  });

  it('lireScore : centipions, mats, et rien pour les autres lignes', () => {
    expect(lireScore('info depth 10 seldepth 14 multipv 1 score cp 34 nodes 1000 pv e2e4')).toBe(34);
    expect(lireScore('info depth 10 score cp -120 upperbound nodes 5')).toBe(-120);
    expect(lireScore('info depth 5 score mate 3 pv h5f7')).toBe(10000);
    expect(lireScore('info depth 5 score mate -2 pv a1a2')).toBe(-10000);
    expect(lireScore('info string NNUE evaluation')).toBeUndefined();
    expect(lireScore('bestmove e2e4')).toBeUndefined();
  });
});

describe('creerAdversaire : annuler', () => {
  /** Faux moteur : répond à « uci » et « isready », garde les « go » en attente. */
  class FauxWorker {
    static dernier: FauxWorker;
    recus: string[] = [];
    onmessage: ((ev: { data: string }) => void) | null = null;
    onerror: (() => void) | null = null;
    constructor() {
      FauxWorker.dernier = this;
    }
    postMessage(m: string) {
      this.recus.push(m);
      if (m === 'uci') queueMicrotask(() => this.repondre('uciok'));
      if (m === 'isready') queueMicrotask(() => this.repondre('readyok'));
    }
    repondre(l: string) {
      this.onmessage?.({ data: l });
    }
    terminate() {}
  }
  const attendre = () => new Promise((r) => setTimeout(r, 0));
  const gos = (w: FauxWorker) => w.recus.filter((m) => m.startsWith('go')).length;

  it('une évaluation en file avant « annuler » ne lance aucune recherche', async () => {
    const avant = (globalThis as { Worker?: unknown }).Worker;
    (globalThis as { Worker?: unknown }).Worker = FauxWorker;
    try {
      const { creerAdversaire } = await import('../../src/jeu/adversaire');
      const a = creerAdversaire();
      const w = FauxWorker.dernier;
      const premiere = a.evaluer(FEN, 10);
      const obsolete = a.evaluer(FEN, 10);
      await attendre();
      expect(gos(w)).toBe(1);
      a.annuler();
      expect(w.recus.at(-1)).toBe('stop');
      const suivante = a.evaluer(FEN, 10);
      w.repondre('info depth 3 score cp 30');
      w.repondre('bestmove e7e5');
      expect(await premiere).toBe(30);
      expect(await obsolete).toBe(0);
      await attendre();
      expect(gos(w)).toBe(2);
      w.repondre('info depth 3 score cp -12');
      w.repondre('bestmove e7e5');
      expect(await suivante).toBe(-12);
    } finally {
      (globalThis as { Worker?: unknown }).Worker = avant;
    }
  });
});

describe('analyse de plusieurs coups', () => {
  it('lit le rang, le coup et sa valeur ; un mat compte les coups qui restent', () => {
    expect(lireLigne('info depth 14 seldepth 20 multipv 2 score cp -49 nodes 1 pv c4f7 e8e7')).toEqual({ rang: 2, coup: 'c4f7', valeur: -49 });
    expect(lireLigne('info depth 14 multipv 1 score mate 3 pv d1h5')).toEqual({ rang: 1, coup: 'd1h5', valeur: 9997 });
    expect(lireLigne('info depth 14 multipv 1 score mate -1 pv c4e2')).toEqual({ rang: 1, coup: 'c4e2', valeur: -9999 });
    expect(lireLigne('info depth 14 multipv 1 score cp 12 upperbound pv e2e4')).toBeUndefined();
    expect(lireLigne('info depth 14 currmove e2e4 currmovenumber 1')).toBeUndefined();
    expect(lireLigne('bestmove e2e4')).toBeUndefined();
    expect(coupsAvantMat(-9999)).toBe(1);
    expect([9997, -9999, 8999, 0].map(estMat)).toEqual([true, true, false, false]);
  });

  it('commandes : pleine force et nombre de coups demandé ; les autres demandes reviennent à un seul coup', () => {
    expect(commandesAnalyse(FEN, 14, 60)).toEqual([
      'setoption name Skill Level value 20',
      'setoption name MultiPV value 60',
      `position fen ${FEN}`,
      'go depth 14 movetime 10000',
    ]);
    expect(commandesEvaluation(FEN, 10)).toContain('setoption name MultiPV value 1');
  });

  describe('avec un faux moteur', () => {
    afterEach(() => vi.unstubAllGlobals());
    const installer = (reponses: string[]) => {
      const recues: string[] = [];
      vi.stubGlobal('Worker', class {
        onmessage: ((e: { data: string }) => void) | null = null;
        onerror: (() => void) | null = null;
        postMessage(c: string) {
          recues.push(c);
          const dire = (l: string) => queueMicrotask(() => this.onmessage?.({ data: l }));
          if (c === 'uci') dire('uciok');
          else if (c === 'isready') dire('readyok');
          else if (c.startsWith('go')) reponses.forEach(dire);
        }
        terminate() {}
      });
      return recues;
    };

    it('garde la dernière ligne de chaque rang, le meilleur d’abord', async () => {
      installer([
        'info depth 1 multipv 1 score cp 5 pv a2a3',
        'info depth 2 multipv 1 score cp 30 pv e2e4',
        'info depth 2 multipv 2 score cp 20 pv d2d4',
        'bestmove e2e4',
      ]);
      expect(await creerAdversaire().analyser(FEN, 2, 2)).toEqual([{ coup: 'e2e4', valeur: 30 }, { coup: 'd2d4', valeur: 20 }]);
    });

    it('annulée avant de partir : liste vide, aucune recherche', async () => {
      const recues = installer(['bestmove e2e4']);
      const a = creerAdversaire();
      const r = a.analyser(FEN, 14);
      a.annuler();
      expect(await r).toEqual([]);
      expect(recues.some((c) => c.startsWith('go'))).toBe(false);
    });
  });
});
