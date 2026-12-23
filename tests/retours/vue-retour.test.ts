import { describe, expect, it } from 'vitest';
import { clicHorsDuCadre, envoiSurEntree } from '../../src/retours/vue-retour';

const cadre = { left: 100, top: 100, right: 500, bottom: 400 };

describe('clicHorsDuCadre', () => {
  it('un clic dans la marge intérieure de la fenêtre ne la ferme pas', () => expect(clicHorsDuCadre(cadre, 105, 110)).toBe(false));
  it('un clic au centre ne la ferme pas', () => expect(clicHorsDuCadre(cadre, 300, 250)).toBe(false));
  it('un clic sur le fond, à côté, la ferme', () => expect(clicHorsDuCadre(cadre, 50, 250)).toBe(true));
  it('un clic sur le fond, en dessous, la ferme', () => expect(clicHorsDuCadre(cadre, 300, 450)).toBe(true));
});

describe('envoiSurEntree', () => {
  const touche = (key: string, o: { shiftKey?: boolean; isComposing?: boolean; keyCode?: number } = {}) => ({ key, shiftKey: false, isComposing: false, keyCode: 13, ...o });
  it('Entrée envoie le retour', () => expect(envoiSurEntree(touche('Enter'))).toBe(true));
  it('Maj + Entrée revient à la ligne', () => expect(envoiSurEntree(touche('Enter', { shiftKey: true }))).toBe(false));
  it('pendant la saisie d’un accent composé, Entrée n’envoie rien', () => expect(envoiSurEntree(touche('Enter', { isComposing: true }))).toBe(false));
  it('Entrée qui valide un accent composé (Safari, keyCode 229) n’envoie rien', () => expect(envoiSurEntree(touche('Enter', { keyCode: 229 }))).toBe(false));
  it('les autres touches n’envoient rien', () => expect(envoiSurEntree(touche('a'))).toBe(false));
});
