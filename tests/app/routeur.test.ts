import { describe, expect, it } from 'vitest';
import { analyserRoute, versHash } from '../../src/app/routeur';

describe('analyserRoute', () => {
  it('étape d\'un module', () => {
    expect(analyserRoute('#/module/n0-echiquier/theorie')).toEqual({ vue: 'etape', moduleId: 'n0-echiquier', etape: 'theorie' });
  });
  it('examen', () => expect(analyserRoute('#/examen/0')).toEqual({ vue: 'examen', niveau: 0 }));
  it('bonus', () => expect(analyserRoute('#/bonus/n0-echiquier')).toEqual({ vue: 'bonus', moduleId: 'n0-echiquier' }));
  it('carte par défaut', () => {
    expect(analyserRoute('')).toEqual({ vue: 'carte' });
    expect(analyserRoute('#/')).toEqual({ vue: 'carte' });
    expect(analyserRoute('#/n importe')).toEqual({ vue: 'carte' });
  });
  it('étape inconnue → carte', () => expect(analyserRoute('#/module/x/dessert')).toEqual({ vue: 'carte' }));
  it('examen non numérique → carte', () => expect(analyserRoute('#/examen/abc')).toEqual({ vue: 'carte' }));
  it('versHash fait l\'aller-retour', () => {
    for (const h of ['#/', '#/module/n0-echiquier/evaluation', '#/examen/2', '#/bonus/m']) expect(versHash(analyserRoute(h))).toBe(h);
  });
});
