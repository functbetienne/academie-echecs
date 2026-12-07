import { describe, expect, it } from 'vitest';
import { NIVEAUX, commandesCoup, lireCoupMoteur } from '../../src/jeu/adversaire';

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
