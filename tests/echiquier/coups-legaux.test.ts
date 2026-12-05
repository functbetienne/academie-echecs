import { describe, expect, it } from 'vitest';
import { destinationsLegales } from '../../src/echiquier/coups-legaux';

const DEPART = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

describe('destinationsLegales', () => {
  it('le cavalier g1 peut aller en f3 et h3', () => {
    expect(destinationsLegales(DEPART).get('g1')).toEqual(['f3', 'h3']);
  });

  it('seul le camp au trait peut bouger', () => {
    expect(destinationsLegales(DEPART).has('g8')).toBe(false);
  });

  it('un pion en septième rangée peut aller à la promotion', () => {
    expect(destinationsLegales('8/4P3/8/8/8/8/8/k6K w - - 0 1').get('e7')).toContain('e8');
  });
});
