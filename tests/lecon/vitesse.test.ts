import { describe, expect, it } from 'vitest';
import { delaiCoup, glissement, lireVitesse, VITESSES } from '../../src/lecon/vitesse';

describe('vitesse des coups animés', () => {
  it('lente par défaut, comme demandé ; sans animation si le système réduit le mouvement', () => {
    expect(lireVitesse(null, false)).toBe('lente');
    expect(lireVitesse(null, true)).toBe('aucune');
  });
  it('garde un choix connu, même avec le mouvement réduit ; ignore un choix inconnu', () => {
    expect(lireVitesse('rapide', true)).toBe('rapide');
    expect(lireVitesse('supersonique', false)).toBe('lente');
  });
  it('délais : lente 1,8 s, moyenne 1,2 s, rapide 0,65 s ; coup par coup et sans animation : rien d’automatique', () => {
    expect(delaiCoup('lente')).toBe(1800);
    expect(delaiCoup('moyenne')).toBe(1200);
    expect(delaiCoup('rapide')).toBe(650);
    expect(delaiCoup('pas')).toBe(0);
    expect(delaiCoup('aucune')).toBe(0);
    expect(Object.keys(VITESSES)).toEqual(['lente', 'moyenne', 'rapide', 'pas', 'aucune']);
  });
  it('glissement des pièces : lent et visible, sauf sans animation', () => {
    expect(glissement('lente')).toBe(650);
    expect(glissement('moyenne')).toBe(450);
    expect(glissement('rapide')).toBe(300);
    expect(glissement('pas')).toBe(500);
    expect(glissement('aucune')).toBe(0);
  });
});
