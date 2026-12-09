import { describe, expect, it } from 'vitest';
import { cleRecord, lireRecords, noterRecord } from '../../src/exercices/record';

describe('records de l’entraînement aux cases', () => {
  it('une clé par réglage', () => {
    expect(cleRecord({ mode: 'cliquer', orientation: 'white', coordonnees: true })).toBe('cliquer-white-avec');
    expect(cleRecord({ mode: 'couleur', orientation: 'black', coordonnees: false })).toBe('couleur-black-sans');
  });
  it('garde le meilleur score et dit s’il est battu', () => {
    let r = lireRecords(null);
    expect(r).toEqual({});
    let n = noterRecord(r, 'cliquer-white-avec', 12);
    expect(n).toEqual({ records: { 'cliquer-white-avec': 12 }, nouveau: true });
    n = noterRecord(n.records, 'cliquer-white-avec', 9);
    expect(n).toEqual({ records: { 'cliquer-white-avec': 12 }, nouveau: false });
    r = noterRecord(n.records, 'cliquer-white-avec', 15).records;
    expect(r['cliquer-white-avec']).toBe(15);
  });
  it('lit prudemment une valeur abîmée', () => {
    expect(lireRecords('pas du json')).toEqual({});
    expect(lireRecords('{"a": 3, "b": "x", "c": -1}')).toEqual({ a: 3 });
  });
});
