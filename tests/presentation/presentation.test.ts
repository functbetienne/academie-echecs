import { describe, expect, it } from 'vitest';
import { doitAfficherPresentation, marquerPresentationVue } from '../../src/presentation/presentation';
import { progressionVide } from '../../src/progression/verrou';

describe('présentation déjà vue', () => {
  it('s’affiche tant qu’elle n’a pas été vue', () => {
    expect(doitAfficherPresentation(progressionVide())).toBe(true);
    expect(doitAfficherPresentation({ ...progressionVide(), presentationVue: '2026-12-22T10:00:00.000Z' })).toBe(false);
  });

  it('marquer la présentation vue date la progression sans la modifier', () => {
    const p = progressionVide();
    const q = marquerPresentationVue(p, new Date('2026-12-22T10:00:00Z'));
    expect(q.presentationVue).toBe('2026-12-22T10:00:00.000Z');
    expect(q.majLe).toBe('2026-12-22T10:00:00.000Z');
    expect(p.presentationVue).toBeUndefined();
  });
});
