import { describe, expect, it } from 'vitest';
import { toucheIgnoree } from '../../src/presentation/presentation';

describe('clavier de la présentation', () => {
  const libre = { defaultPrevented: false, dansSaisie: false, bibliothequeOuverte: false };
  it('réagit aux touches libres', () => expect(toucheIgnoree(libre)).toBe(false));
  it('ignore Échap déjà utilisé pour fermer la bibliothèque', () => expect(toucheIgnoree({ ...libre, defaultPrevented: true })).toBe(true));
  it('ignore les flèches tapées dans un champ de saisie', () => expect(toucheIgnoree({ ...libre, dansSaisie: true })).toBe(true));
  it('ignore tout tant que la bibliothèque est ouverte', () => expect(toucheIgnoree({ ...libre, bibliothequeOuverte: true })).toBe(true));
});
