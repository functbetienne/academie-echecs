import { describe, expect, it } from 'vitest';
import { ligneFrancaise } from '../../src/exercices/notation';

describe('ligneFrancaise', () => {
  it('écrit les coups comme dans les leçons', () => {
    expect(ligneFrancaise('r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1', ['b5c7', 'e8d7', 'c7a8'])).toBe('Cc7+ Rd7 Cxa8');
    expect(ligneFrancaise('4k3/P7/8/8/8/8/8/4K2R w K - 0 1', ['a7a8q'])).toBe('a8=D+');
    expect(ligneFrancaise('4k3/8/8/8/8/8/8/4K2R w K - 0 1', ['e1g1'])).toBe('O-O');
  });

  it('un coup illisible garde ses cases', () => {
    expect(ligneFrancaise('4k3/8/8/8/8/8/8/4K3 w - - 0 1', ['e1e2', 'a1a5'])).toBe('Re2 a1-a5');
  });
});
