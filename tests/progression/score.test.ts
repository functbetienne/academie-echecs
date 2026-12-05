import { describe, expect, it } from 'vitest';
import { SEUIL_REUSSITE, calculerScore, estReussi } from '../../src/progression/score';

describe('score', () => {
  it('le seuil est de 80 %', () => expect(SEUIL_REUSSITE).toBe(0.8));
  it('4 sur 5 donne 0.8, réussi', () => {
    expect(calculerScore([true, true, true, true, false])).toBe(0.8);
    expect(estReussi(0.8)).toBe(true);
  });
  it('0.79 échoue', () => expect(estReussi(0.79)).toBe(false));
  it('sans exercice, score 1', () => expect(calculerScore([])).toBe(1));
});
