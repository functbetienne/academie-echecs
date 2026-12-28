import { describe, expect, it } from 'vitest';
import { precision, textePrecision } from '../../src/parties/precision';

/** Une partie où rien ne bouge, sauf les demi-coups donnés. */
const plate = (n: number, o: Record<number, number> = {}) => {
  let v = 15;
  return Array.from({ length: n }, (_, k) => (v = o[k] ?? v));
};

describe('la précision', () => {
  it('sans évaluations, ou sans coup de l’élève : aucune', () => {
    expect(precision({ camp: 'w' })).toBeNull();
    expect(precision({ camp: 'w', evaluations: [] })).toBeNull();
    expect(precision({ camp: 'b', evaluations: [20] })).toBeNull();
  });
  it('chaque coup vaut le meilleur : 100', () => {
    expect(precision({ camp: 'w', evaluations: plate(40) })).toBe(100);
  });
  it('seuls les coups de l’élève comptent', () => {
    // Demi-coup 10 : les Blancs. Du point de vue de l'élève, la même baisse est sa faute, puis un cadeau adverse.
    expect(precision({ camp: 'w', evaluations: plate(40, { 10: -400 }) })).toBeLessThan(95);
    expect(precision({ camp: 'b', evaluations: plate(40, { 10: 400 }).map((v) => (v === 15 ? -15 : v)) })).toBe(100);
  });
  it('plus la faute est lourde, plus la précision baisse', () => {
    const avec = (v: number) => precision({ camp: 'w', evaluations: plate(40, { 10: v }) })!;
    expect(avec(-100)).toBeGreaterThan(avec(-300));
    expect(avec(-300)).toBeGreaterThan(avec(-900));
  });
  it('dans une position écrasante, perdre quelques pions ne change presque rien', () => {
    const base = { 5: 1500 };
    expect(precision({ camp: 'w', evaluations: plate(40, { ...base, 10: 1200 }) })).toBe(100);
  });
  it('toujours entre 0 et 100, mat compris', () => {
    const p = precision({ camp: 'w', evaluations: [9999, -9999, -9999, 9999, -9999] })!;
    expect(p).toBeGreaterThanOrEqual(0);
    expect(p).toBeLessThanOrEqual(100);
    expect(precision({ camp: 'w', evaluations: [-9999] })).toBeLessThan(30);
  });
  it('un nombre entier, avec une espace insécable', () => {
    expect(textePrecision({ camp: 'w', evaluations: plate(40) })).toBe('100\u00a0%');
    expect(textePrecision({ camp: 'w' })).toBe('');
  });
});
