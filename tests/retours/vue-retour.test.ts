import { describe, expect, it } from 'vitest';
import { clicHorsDuCadre } from '../../src/retours/vue-retour';

const cadre = { left: 100, top: 100, right: 500, bottom: 400 };

describe('clicHorsDuCadre', () => {
  it('un clic dans la marge intérieure de la fenêtre ne la ferme pas', () => expect(clicHorsDuCadre(cadre, 105, 110)).toBe(false));
  it('un clic au centre ne la ferme pas', () => expect(clicHorsDuCadre(cadre, 300, 250)).toBe(false));
  it('un clic sur le fond, à côté, la ferme', () => expect(clicHorsDuCadre(cadre, 50, 250)).toBe(true));
  it('un clic sur le fond, en dessous, la ferme', () => expect(clicHorsDuCadre(cadre, 300, 450)).toBe(true));
});
