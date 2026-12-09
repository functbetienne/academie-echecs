import { describe, expect, it } from 'vitest';
import { TOUTES_CASES, casesDeZone, choixPourNommer, couleurCase, reperageReussi, tirerCases } from '../../src/exercices/reperage';

/** Générateur déterministe pour les tests. */
const graine = (s: number) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;

describe('cases de l’échiquier', () => {
  it('64 cases, de a1 à h8', () => {
    expect(TOUTES_CASES).toHaveLength(64);
    expect(TOUTES_CASES[0]).toBe('a1');
    expect(TOUTES_CASES).toContain('h8');
  });
  it('couleur : a1 foncée, h1 claire, e4 claire, d4 foncée', () => {
    expect(couleurCase('a1')).toBe('foncee');
    expect(couleurCase('h1')).toBe('claire');
    expect(couleurCase('e4')).toBe('claire');
    expect(couleurCase('d4')).toBe('foncee');
    expect(TOUTES_CASES.filter((c) => couleurCase(c) === 'claire')).toHaveLength(32);
  });
  it('zones : centre, colonnes, rangées, ailes', () => {
    expect(casesDeZone('centre')).toEqual(['d4', 'd5', 'e4', 'e5']);
    expect(casesDeZone('colonne-e')).toEqual(['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8']);
    expect(casesDeZone('rangee-1')).toHaveLength(8);
    expect(casesDeZone('aile-roi').every((c) => 'efgh'.includes(c[0]))).toBe(true);
    expect(casesDeZone('aile-dame')).toHaveLength(32);
    expect(casesDeZone('tout')).toHaveLength(64);
    expect(() => casesDeZone('nulle-part')).toThrow();
  });
});

describe('tirage des cases', () => {
  it('sans répétition tant que la zone le permet', () => {
    const t = tirerCases(20, graine(7));
    expect(t).toHaveLength(20);
    expect(new Set(t).size).toBe(20);
  });
  it('zone plus petite que la série : jamais deux fois de suite la même case', () => {
    const t = tirerCases(12, graine(3), ['d4', 'd5', 'e4', 'e5']);
    expect(t).toHaveLength(12);
    for (let k = 1; k < t.length; k++) expect(t[k]).not.toBe(t[k - 1]);
    expect(t.every((c) => ['d4', 'd5', 'e4', 'e5'].includes(c))).toBe(true);
  });
});

describe('choix pour nommer une case', () => {
  it('quatre choix distincts, dont la bonne réponse et les erreurs typiques', () => {
    const c = choixPourNommer('c5', graine(11));
    expect(c).toHaveLength(4);
    expect(new Set(c).size).toBe(4);
    expect(c).toContain('c5');
    expect(c).toContain('f4'); // lue depuis le camp d'en face
    expect(c).toContain('e3'); // colonne et rangée inversées
  });
  it('case « symétrique » d’elle-même : complète avec des voisines', () => {
    for (const cible of ['a1', 'h8', 'd4', 'e5', 'h1']) {
      const c = choixPourNommer(cible, graine(5));
      expect(c).toHaveLength(4);
      expect(new Set(c).size).toBe(4);
      expect(c).toContain(cible);
      expect(c.every((x) => TOUTES_CASES.includes(x))).toBe(true);
    }
  });
});

describe('réussite d’une série', () => {
  it('au plus une erreur', () => {
    expect(reperageReussi(0)).toBe(true);
    expect(reperageReussi(1)).toBe(true);
    expect(reperageReussi(2)).toBe(false);
  });
});
