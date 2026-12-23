import { describe, expect, it } from 'vitest';
import { delaiCoup, lireVitesse, VITESSES } from '../../src/lecon/vitesse';

describe('vitesse des coups animés', () => {
  it('lente par défaut, comme demandé ; sans animation si le système réduit le mouvement', () => {
    expect(lireVitesse(null, false)).toBe('lente');
    expect(lireVitesse(null, true)).toBe('aucune');
  });
  it('garde un choix connu, même avec le mouvement réduit ; ignore un choix inconnu', () => {
    expect(lireVitesse('rapide', true)).toBe('rapide');
    expect(lireVitesse('supersonique', false)).toBe('lente');
  });
  it('délais : lente 1,3 s, moyenne 0,85 s, rapide 0,45 s, aucune 0', () => {
    expect(delaiCoup('lente')).toBe(1300);
    expect(delaiCoup('moyenne')).toBe(850);
    expect(delaiCoup('rapide')).toBe(450);
    expect(delaiCoup('aucune')).toBe(0);
    expect(Object.keys(VITESSES)).toEqual(['lente', 'moyenne', 'rapide', 'aucune']);
  });
});
