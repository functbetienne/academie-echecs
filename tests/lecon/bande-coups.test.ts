import { describe, expect, it } from 'vitest';
import { coupsVisibles } from '../../src/lecon/bande-coups';

describe('bande des coups joués', () => {
  it('fenêtre glissante : les 3 derniers coups, le plus récent en dernier', () => {
    const L = ['1.d4', '1…d5', '2.c4', '2…e6', '3.Cc3'];
    expect(coupsVisibles(L.slice(0, 2))).toEqual(['1.d4', '1…d5']);
    expect(coupsVisibles(L)).toEqual(['2.c4', '2…e6', '3.Cc3']);
  });
});
