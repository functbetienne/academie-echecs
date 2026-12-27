import { expect, it } from 'vitest';
import { dateFr } from '../../src/app/dates';

it('le premier du mois s’écrit « 1er », les autres jours ne changent pas', () => {
  const long = { day: 'numeric', month: 'long' } as const;
  expect(dateFr(new Date(2026, 10, 1, 12), long)).toBe('1er novembre');
  expect(dateFr(new Date(2025, 0, 1, 12), { ...long, year: 'numeric' })).toBe('1er janvier 2025');
  expect(dateFr(new Date(2026, 10, 1, 12), { weekday: 'short', day: 'numeric', month: 'short' })).toBe('dim. 1er nov.');
  expect(dateFr(new Date(2026, 10, 11, 12), long)).toBe('11 novembre');
  expect(dateFr(new Date(2026, 10, 21, 12), long)).toBe('21 novembre');
});
