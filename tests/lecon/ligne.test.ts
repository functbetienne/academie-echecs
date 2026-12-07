import { describe, expect, it } from 'vitest';
import { naviguer } from '../../src/lecon/ligne';

// Demi-coup affiché : 0 = position de départ, n = après le n-ième coup.
describe('naviguer dans une ligne commentée', () => {
  it('avance et recule d’un coup, sans sortir de la ligne', () => {
    expect(naviguer(0, 'suivant', 3)).toBe(1);
    expect(naviguer(3, 'suivant', 3)).toBe(3);
    expect(naviguer(2, 'precedent', 3)).toBe(1);
    expect(naviguer(0, 'precedent', 3)).toBe(0);
  });

  it('va au début ou à la fin', () => {
    expect(naviguer(2, 'debut', 5)).toBe(0);
    expect(naviguer(2, 'fin', 5)).toBe(5);
  });
});
