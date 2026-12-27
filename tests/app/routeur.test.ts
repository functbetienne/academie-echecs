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
  it('série ouverte depuis une partie, ou depuis le carnet', () => {
    for (const partie of ['1jin4p4rrtp', 'carnet']) {
      const r = { vue: 'retravail' as const, cible: { theme: 'gain' as const }, partie };
      expect(versHash(r)).toBe(`#/retravail/theme/gain/${partie}`);
      expect(analyserRoute(versHash(r))).toEqual(r);
    }
    expect(analyserRoute('#/retravail/theme/gain')).toEqual({ vue: 'retravail', cible: { theme: 'gain' } });
    expect(analyserRoute('#/retravail/theme/gain/A!')).toEqual({ vue: 'carte' });
  });
  it('adresse mal formée → carte', () => {
    for (const h of ['#/module/%E0%A4%A/theorie', '#/%', '#/parties/%zz']) expect(analyserRoute(h)).toEqual({ vue: 'carte' });
  });
  it('étape inconnue → carte', () => expect(analyserRoute('#/module/x/dessert')).toEqual({ vue: 'carte' }));
  it('page d’un niveau, aller-retour', () => {
    expect(versHash({ vue: 'niveau', niveau: 2 })).toBe('#/niveau/2');
    expect(analyserRoute('#/niveau/2')).toEqual({ vue: 'niveau', niveau: 2 });
    for (const h of ['#/niveau', '#/niveau/', '#/niveau/abc', '#/niveau/2/x']) expect(analyserRoute(h)).toEqual({ vue: 'carte' });
  });
  it('examen non numérique → carte', () => expect(analyserRoute('#/examen/abc')).toEqual({ vue: 'carte' }));
  it('versHash fait l\'aller-retour', () => {
    for (const h of ['#/', '#/module/n0-echiquier/evaluation', '#/examen/2', '#/bonus/m']) expect(versHash(analyserRoute(h))).toBe(h);
  });
  it('rappel', () => {
    for (const r of [
      { vue: 'rappel' as const, moduleId: 'n1-pion' },
      { vue: 'rappel' as const, moduleId: 'n1-pion', etape: 'theorie' as const },
    ])
      expect(analyserRoute(versHash(r))).toEqual(r);
  });
  it('rappel avec étape inconnue → rappel sans étape', () =>
    expect(analyserRoute('#/rappel/x/inconnue')).toEqual({ vue: 'rappel', moduleId: 'x' }));
  it('entraînement aux cases', () => {
    expect(analyserRoute('#/entrainement')).toEqual({ vue: 'entrainement' });
    expect(versHash({ vue: 'entrainement' })).toBe('#/entrainement');
  });
  it('portes du départ et réglage de Stockfish', () => {
    for (const vue of ['bienvenue', 'reglage'] as const) {
      expect(analyserRoute(`#/${vue}`)).toEqual({ vue });
      expect(versHash({ vue })).toBe(`#/${vue}`);
    }
  });
  it('révision', () => {
    expect(analyserRoute('#/revision')).toEqual({ vue: 'revision' });
    expect(versHash({ vue: 'revision' })).toBe('#/revision');
  });

  it('mes vraies parties', () => {
    for (const h of ['#/parties', '#/parties/0a1b2c3d4e5']) expect(versHash(analyserRoute(h))).toBe(h);
    expect(analyserRoute('#/parties/../x')).toEqual({ vue: 'carte' });
    expect(analyserRoute('#/parties/A%20B')).toEqual({ vue: 'carte' });
  });

  it('bilan et retravail', () => {
    expect(analyserRoute('#/bilan')).toEqual({ vue: 'bilan' });
    expect(analyserRoute('#/aveugle')).toEqual({ vue: 'aveugle' });
    expect(versHash({ vue: 'aveugle' })).toBe('#/aveugle');
    expect(analyserRoute('#/repertoire')).toEqual({ vue: 'repertoire' });
    expect(versHash({ vue: 'repertoire' })).toBe('#/repertoire');
    expect(analyserRoute('#/apparence')).toEqual({ vue: 'apparence' });
    expect(versHash({ vue: 'apparence' })).toBe('#/apparence');
    expect(analyserRoute('#/positionnement')).toEqual({ vue: 'positionnement' });
    expect(versHash({ vue: 'positionnement' })).toBe('#/positionnement');
    expect(analyserRoute('#/licences')).toEqual({ vue: 'licences' });
    expect(versHash({ vue: 'licences' })).toBe('#/licences');
    expect(analyserRoute('#/confidentialite')).toEqual({ vue: 'confidentialite' });
    expect(versHash({ vue: 'confidentialite' })).toBe('#/confidentialite');
    expect(analyserRoute('#/presentation')).toEqual({ vue: 'presentation' });
    expect(versHash({ vue: 'presentation' })).toBe('#/presentation');
    expect(analyserRoute('#/retravail/module/n1-fou')).toEqual({ vue: 'retravail', cible: { module: 'n1-fou' } });
    expect(analyserRoute('#/retravail/theme/clouage')).toEqual({ vue: 'retravail', cible: { theme: 'clouage' } });
    expect(analyserRoute('#/retravail/theme/inconnu')).toEqual({ vue: 'carte' });
    expect(versHash({ vue: 'retravail', cible: { theme: 'mat' } })).toBe('#/retravail/theme/mat');
    expect(versHash({ vue: 'retravail', cible: { module: 'n1-fou' } })).toBe('#/retravail/module/n1-fou');
  });
});

describe('page Jouer', () => {
  it('aller et retour, avec ou sans partie', () => {
    expect(analyserRoute('#/jouer')).toEqual({ vue: 'jouer' });
    expect(analyserRoute('#/jouer/mabc-12')).toEqual({ vue: 'jouer', partie: 'mabc-12' });
    expect(versHash({ vue: 'jouer' })).toBe('#/jouer');
    expect(versHash({ vue: 'jouer', partie: 'mabc-12' })).toBe('#/jouer/mabc-12');
    expect(analyserRoute('#/jouer/a%20b')).toEqual({ vue: 'carte' });
  });
});
