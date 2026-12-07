import { describe, expect, it } from 'vitest';
import { enCentipions, pointDeVueBlancs, verifierCoupsAttendus, verifierCoupsOuverture, verifierEval, type Ligne, type Score } from '../../scripts/moteur/regles';

const cp = (n: number): Score => ({ cp: n });
const mat = (n: number): Score => ({ mat: n });
const L = (coup: string, score: Score): Ligne => ({ coup, score });
const attendus = (...e: [string, Score][]) => new Map(e);

describe('scores', () => {
  it('enCentipions', () => {
    expect(enCentipions(cp(35))).toBe(35);
    expect(enCentipions(mat(1))).toBe(99900);
    expect(enCentipions(mat(-2))).toBe(-99800);
  });
  it('pointDeVueBlancs', () => {
    expect(pointDeVueBlancs(cp(80), 'b')).toEqual(cp(-80));
    expect(pointDeVueBlancs(mat(3), 'b')).toEqual(mat(-3));
    expect(pointDeVueBlancs(cp(80), 'w')).toEqual(cp(80));
  });
});

describe('verifierCoupsAttendus', () => {
  const lignes = [L('d2d4', cp(40)), L('e2e4', cp(10)), L('g1f3', cp(-120)), L('a2a3', cp(-300))];

  it('coup attendu meilleur : aucun problème', () => {
    expect(verifierCoupsAttendus([L('d2d4', cp(40)), L('a2a3', cp(-300))], attendus(['d2d4', cp(40)]))).toEqual([]);
  });

  it('coup attendu à 30 cp : accepté ; à 31 cp : refusé', () => {
    const base = [L('d2d4', cp(40)), L('a2a3', cp(-300))];
    expect(verifierCoupsAttendus(base, attendus(['d2d4', cp(40)], ['e2e4', cp(10)]))).toEqual([]);
    const p = verifierCoupsAttendus([L('d2d4', cp(41)), L('e2e4', cp(10)), L('a2a3', cp(-300))], attendus(['e2e4', cp(10)]));
    expect(p.some((m) => m.includes('perd 0,31 pion') && m.includes('d2d4'))).toBe(true);
  });

  it('alternative à 149 cp non listée : problème ; à 150 cp : aucun', () => {
    const p = verifierCoupsAttendus([L('d2d4', cp(40)), L('g1f3', cp(-109))], attendus(['d2d4', cp(40)]));
    expect(p.length).toBe(1);
    expect(p[0]).toContain('g1f3');
    expect(p[0]).toContain('presque aussi bon');
    expect(verifierCoupsAttendus([L('d2d4', cp(40)), L('g1f3', cp(-110))], attendus(['d2d4', cp(40)]))).toEqual([]);
  });

  it('alternative listée parmi les attendus : aucun problème', () => {
    expect(verifierCoupsAttendus(lignes.slice(0, 2), attendus(['d2d4', cp(40)], ['e2e4', cp(10)]))).toEqual([]);
  });

  it('mats', () => {
    // mat en 2 attendu quand le meilleur mate en 1 : accepté (mais h5f7, plus rapide, doit être listé)
    expect(verifierCoupsAttendus([L('h5f7', mat(1)), L('h5d1', cp(-250))], attendus(['h5f7', mat(1)], ['c4f7', mat(2)]))).toEqual([]);
    // mat en 4 quand le meilleur mate en 1 : refusé
    expect(verifierCoupsAttendus([L('h5f7', mat(1))], attendus(['h5f7', mat(1)], ['c4f7', mat(4)])).length).toBe(1);
    // coup non matant quand un mat existe : refusé
    expect(verifierCoupsAttendus([L('h5f7', mat(1)), L('h5d1', cp(-250))], attendus(['h5d1', cp(-250)])).length).toBeGreaterThan(0);
  });

  it('mat en 1 attendu : un autre mat en 2 non listé est accepté, un autre mat en 1 non listé est un problème', () => {
    expect(verifierCoupsAttendus([L('h5f7', mat(1)), L('c4f7', mat(2))], attendus(['h5f7', mat(1)]))).toEqual([]);
    const p = verifierCoupsAttendus([L('h5f7', mat(1)), L('d1h5', mat(1))], attendus(['h5f7', mat(1)]));
    expect(p.length).toBe(1);
    expect(p[0]).toContain('d1h5');
  });
});

describe('verifierCoupsOuverture', () => {
  const m = [{ coup: 'e2e4', score: { cp: 40 } }, { coup: 'd2d4', score: { cp: 35 } }, { coup: 'g1f3', score: { cp: 30 } }];
  it('coup sain à 60 cp : accepté ; à 61 cp : refusé', () => {
    expect(verifierCoupsOuverture(m, new Map([['f2f4', { cp: -20 }]]))).toEqual([]);
    expect(verifierCoupsOuverture(m, new Map([['f2f4', { cp: -21 }]]))).toHaveLength(1);
  });
  it('les autres bons coups ne sont pas exigés', () => {
    expect(verifierCoupsOuverture(m, new Map([['g1f3', { cp: 30 }]]))).toEqual([]);
  });
});

describe('verifierEval', () => {
  it('fourchettes et perspective', () => {
    expect(verifierEval('+-', cp(250), 'w', 'normal')).toBeNull();
    expect(verifierEval('+-', cp(250), 'b', 'normal')).not.toBeNull();
    expect(verifierEval('-+', cp(250), 'b', 'normal')).toBeNull();
    expect(verifierEval('=', cp(-50), 'w', 'normal')).toBeNull();
    expect(verifierEval('+=', cp(50), 'w', 'normal')).not.toBeNull();
    expect(verifierEval('+=', cp(200), 'w', 'normal')).toBeNull();
    expect(verifierEval('=+', cp(-51), 'w', 'normal')).toBeNull();
    expect(verifierEval('+-', mat(4), 'w', 'normal')).toBeNull();
    expect(verifierEval('#', mat(-3), 'w', 'normal')).toBeNull();
    expect(verifierEval('#', cp(900), 'w', 'normal')).not.toBeNull();
  });
  it('positions terminées', () => {
    expect(verifierEval('#', null, 'b', 'mat')).toBeNull();
    expect(verifierEval('=', null, 'w', 'pat')).toBeNull();
    expect(verifierEval('+-', null, 'w', 'mat')).not.toBeNull();
  });
});
