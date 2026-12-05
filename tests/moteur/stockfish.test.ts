import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { creerMoteur, type Moteur } from '../../scripts/moteur/stockfish';

const BERGER = 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4';
const MATE = 'r1bqkb1r/pppp1Qpp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 4';

describe('pilote Stockfish', () => {
  let moteur: Moteur;
  beforeAll(async () => {
    moteur = await creerMoteur();
  }, 60000);
  afterAll(() => moteur?.terminer());

  it('trouve le mat du berger', async () => {
    const lignes = await moteur.analyser(BERGER, { profondeur: 12, multipv: 3 });
    expect(lignes.length).toBe(3);
    expect(lignes[0]).toEqual({ coup: 'h5f7', score: { mat: 1 } });
  }, 60000);

  it('searchmoves restreint l\'analyse', async () => {
    const lignes = await moteur.analyser(BERGER, { profondeur: 12, multipv: 1, coups: ['h5d1'] });
    expect(lignes.length).toBe(1);
    expect(lignes[0].coup).toBe('h5d1');
    expect('cp' in lignes[0].score && lignes[0].score.cp < 0).toBe(true);
  }, 60000);

  it('position sans coup légal', async () => {
    expect(await moteur.analyser(MATE, { profondeur: 12, multipv: 5 })).toEqual([]);
  }, 60000);

  it('délai dépassé', async () => {
    const lent = await creerMoteur({ delaiMs: 1 });
    await expect(lent.analyser(BERGER, { profondeur: 30, multipv: 5 })).rejects.toThrow("n'a pas répondu");
  }, 60000);
});
