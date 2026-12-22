import { describe, expect, it } from 'vitest';
import { fusionner } from '../../src/progression/fusion';
import { progressionVide } from '../../src/progression/verrou';

const r = (validee: boolean, meilleurScore: number, tentatives: number, derniere: string) => ({ validee, meilleurScore, tentatives, derniere });

describe('fusionner', () => {
  it('ne perd jamais une validation ni un meilleur score', () => {
    const a = { ...progressionVide(), majLe: '2026-12-06', etapes: { 'a/evaluation': r(true, 1, 2, '2026-12-06') } };
    const b = { ...progressionVide(), majLe: '2026-12-05', etapes: { 'a/evaluation': r(false, 0.4, 1, '2026-12-05'), 'b/theorie': r(true, 1, 1, '2026-12-05') } };
    const f = fusionner(b, a);
    expect(f.etapes).toEqual({ 'a/evaluation': r(true, 1, 2, '2026-12-06'), 'b/theorie': r(true, 1, 1, '2026-12-05') });
    expect(f.majLe).toBe('2026-12-06');
  });

  it('garde le plus grand temps de chaque jour', () => {
    const a = { ...progressionVide(), tempsParJour: { '2026-12-05': 300, '2026-12-06': 30 } };
    const b = { ...progressionVide(), tempsParJour: { '2026-12-06': 600 } };
    expect(fusionner(a, b).tempsParJour).toEqual({ '2026-12-05': 300, '2026-12-06': 600 });
  });

  it('le positionnement le plus récent l’emporte', () => {
    const vieux = { date: '2026-12-01T00:00:00.000Z', niveauxValides: [0], niveauStockfish: 1 };
    const neuf = { date: '2026-12-20T00:00:00.000Z', niveauxValides: [0, 1], niveauStockfish: 2 };
    const a = { ...progressionVide(), positionnement: neuf };
    const b = { ...progressionVide(), positionnement: vieux };
    expect(fusionner(a, b).positionnement).toEqual(neuf);
    expect(fusionner(b, a).positionnement).toEqual(neuf);
    expect(fusionner(a, progressionVide()).positionnement).toEqual(neuf);
    expect(fusionner(progressionVide(), a).positionnement).toEqual(neuf);
    expect('positionnement' in fusionner(progressionVide(), progressionVide())).toBe(false);
  });

  it('fusionne aussi les examens', () => {
    const a = { ...progressionVide(), examens: { '0': r(true, 1, 1, 'x') } };
    expect(fusionner(a, progressionVide()).examens).toEqual({ '0': r(true, 1, 1, 'x') });
  });

  it('réunit les rappels vus', () => {
    const a = { ...progressionVide(), rappelsVus: ['a'] };
    const b = { ...progressionVide(), rappelsVus: ['b', 'a'] };
    expect(fusionner(a, b).rappelsVus).toEqual(['a', 'b']);
  });

  it("garde le résultat d'exercice le plus récent", () => {
    const a = { ...progressionVide(), exercices: { x: { reussi: true, derniere: '2026-12-06' }, y: { reussi: true, derniere: '2026-12-01' } } };
    const b = { ...progressionVide(), exercices: { x: { reussi: false, derniere: '2026-12-05' } } };
    expect(fusionner(b, a).exercices).toEqual(a.exercices);
    expect(fusionner(a, b).exercices).toEqual(a.exercices);
  });

  it('le répertoire vient de la copie modifiée le plus récemment : un retrait n’est pas annulé', () => {
    const recente = { ...progressionVide(), majLe: '2026-12-06', repertoireMajLe: '2026-12-06', repertoire: ['x'] };
    const ancienne = { ...progressionVide(), majLe: '2026-12-05', repertoireMajLe: '2026-12-05', repertoire: ['x', 'y'] };
    expect(fusionner(recente, ancienne).repertoire).toEqual(['x']);
    expect(fusionner(ancienne, recente).repertoire).toEqual(['x']);
    expect(fusionner(ancienne, recente).repertoireMajLe).toBe('2026-12-06');
  });

  it('un exercice fait ailleurs plus tard ne fait pas revenir un ancien répertoire', () => {
    // Onglet A : ajoute x à 10 h. Onglet B, chargé avant, valide un exercice à 11 h.
    const a = { ...progressionVide(), majLe: '2026-12-07T10:00', repertoireMajLe: '2026-12-07T10:00', repertoire: ['x'] };
    const b = { ...progressionVide(), majLe: '2026-12-07T11:00', repertoire: [] };
    expect(fusionner(a, b).repertoire).toEqual(['x']);
    expect(fusionner(b, a).repertoire).toEqual(['x']);
  });

  it('même date de modification : union, quel que soit l’ordre', () => {
    const a = { ...progressionVide(), repertoireMajLe: '2026-12-07', repertoire: ['y'] };
    const b = { ...progressionVide(), repertoireMajLe: '2026-12-07', repertoire: ['x'] };
    expect(fusionner(a, b).repertoire).toEqual(['x', 'y']);
    expect(fusionner(b, a).repertoire).toEqual(['x', 'y']);
  });

  it('fusionne une progression sans les nouveaux champs', () => {
    const ancienne = { version: 1 as const, majLe: '2026-12-01', etapes: {}, examens: {}, tempsParJour: {} };
    const neuve = { ...progressionVide(), rappelsVus: ['m'], exercices: { x: { reussi: true, derniere: '2026-12-06' } } };
    const f = fusionner(ancienne, neuve);
    expect(f.rappelsVus).toEqual(['m']);
    expect(f.exercices).toEqual(neuve.exercices);
  });
  it('la présentation reste vue si l’une des copies l’a vue', () => {
    const vue = { ...progressionVide(), presentationVue: '2026-12-20T10:00:00.000Z' };
    expect(fusionner(progressionVide(), vue).presentationVue).toBe('2026-12-20T10:00:00.000Z');
    expect(fusionner(vue, progressionVide()).presentationVue).toBe('2026-12-20T10:00:00.000Z');
    const plusTard = { ...progressionVide(), presentationVue: '2026-12-21T10:00:00.000Z' };
    expect(fusionner(plusTard, vue).presentationVue).toBe('2026-12-20T10:00:00.000Z');
    expect(fusionner(progressionVide(), progressionVide()).presentationVue).toBeUndefined();
  });
});
