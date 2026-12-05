import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';

describe('outillage', () => {
  it('chess.js connaît les 20 coups de départ', () => {
    expect(new Chess().moves().length).toBe(20);
  });
});
