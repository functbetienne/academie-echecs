import { describe, expect, it } from 'vitest';
import { NIVEAUX, commandesCoup, lireCoupMoteur, commandesEvaluation, lireScore } from '../../src/jeu/adversaire';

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
