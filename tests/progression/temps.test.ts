import { describe, expect, it } from 'vitest';
import { ajouterTemps, serieDeJours } from '../../src/progression/temps';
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
