import { describe, expect, it } from 'vitest';
import { ajouterTemps, bilanTemps, derniersJours, serieDeJours } from '../../src/progression/temps';
import { progressionVide } from '../../src/progression/verrou';

const jour = (s: string) => new Date(`${s}T12:00:00`);

describe('temps', () => {
  it('ajouterTemps cumule par jour local', () => {
    let p = ajouterTemps(progressionVide(), 30, jour('2026-12-05'));
    p = ajouterTemps(p, 45, jour('2026-12-05'));
    expect(p.tempsParJour).toEqual({ '2026-12-05': 75 });
  });

  it('trois jours consécutifs donnent une série de 3', () => {
    const p = { ...progressionVide(), tempsParJour: { '2026-12-03': 600, '2026-12-04': 600, '2026-12-05': 600 } };
    expect(serieDeJours(p, jour('2026-12-05'))).toBe(3);
  });

  it('la série compte jusqu\'à hier si rien aujourd\'hui', () => {
    const p = { ...progressionVide(), tempsParJour: { '2026-12-03': 600, '2026-12-04': 600 } };
    expect(serieDeJours(p, jour('2026-12-05'))).toBe(2);
  });

  it('un trou d\'un jour coupe la série', () => {
    const p = { ...progressionVide(), tempsParJour: { '2026-12-03': 600, '2026-12-05': 600 } };
    expect(serieDeJours(p, jour('2026-12-05'))).toBe(1);
  });

  it('les jours sous 60 s sont ignorés', () => {
    const p = { ...progressionVide(), tempsParJour: { '2026-12-04': 59, '2026-12-05': 600 } };
    expect(serieDeJours(p, jour('2026-12-05'))).toBe(1);
  });
});

describe('historique du temps', () => {
  it('derniersJours : n jours, du plus ancien à aujourd’hui, zéro les jours vides', () => {
    const p = { ...progressionVide(), tempsParJour: { '2026-12-04': 600, '2026-12-06': 90 } };
    expect(derniersJours(p, jour('2026-12-06'), 3)).toEqual([
      { jour: '2026-12-04', secondes: 600 },
      { jour: '2026-12-05', secondes: 0 },
      { jour: '2026-12-06', secondes: 90 },
    ]);
  });

  it('derniersJours traverse les mois', () => {
    const p = progressionVide();
    expect(derniersJours(p, jour('2026-03-01'), 2).map((j) => j.jour)).toEqual(['2026-02-28', '2026-03-01']);
  });

  it('bilanTemps : 7 derniers jours, total et record', () => {
    const p = { ...progressionVide(), tempsParJour: { '2026-11-20': 4000, '2026-11-29': 50, '2026-11-30': 100, '2026-12-01': 200, '2026-12-06': 300 } };
    expect(bilanTemps(p, jour('2026-12-06'))).toEqual({ semaine: 600, total: 4650, record: 4000 });
  });

  it('bilanTemps sans données : zéros', () => {
    expect(bilanTemps(progressionVide(), jour('2026-12-06'))).toEqual({ semaine: 0, total: 0, record: 0 });
  });
});
