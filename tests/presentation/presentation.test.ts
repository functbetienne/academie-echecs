import { describe, expect, it } from 'vitest';
import { doitAfficherPresentation, marquerPresentationVue, toucheIgnoree } from '../../src/presentation/presentation';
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

describe('clavier de la présentation', () => {
  const libre = { defaultPrevented: false, dansSaisie: false, bibliothequeOuverte: false };
  it('réagit aux touches libres', () => expect(toucheIgnoree(libre)).toBe(false));
  it('ignore Échap déjà utilisé pour fermer la bibliothèque', () => expect(toucheIgnoree({ ...libre, defaultPrevented: true })).toBe(true));
  it('ignore les flèches tapées dans un champ de saisie', () => expect(toucheIgnoree({ ...libre, dansSaisie: true })).toBe(true));
  it('ignore tout tant que la bibliothèque est ouverte', () => expect(toucheIgnoree({ ...libre, bibliothequeOuverte: true })).toBe(true));
});
