import { describe, expect, it } from 'vitest';
import { blocALire, DELAI_AVANT_SUIVANT } from '../../src/lecon/lecture';

describe('blocALire', () => {
  it('en haut de page, le premier bloc reste actif même si la ligne de lecture croise le deuxième', () =>
    expect(blocALire(0, 2, 0)).toBe(0));
  it('après défilement, le bloc sous la ligne de lecture', () => expect(blocALire(300, 2, 0)).toBe(2));
});

describe('transition entre exercices', () => {
  it('le suivant arrive vite (moins d’une demi-seconde)', () => expect(DELAI_AVANT_SUIVANT).toBeLessThanOrEqual(500));
});
