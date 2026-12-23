import { describe, expect, it } from 'vitest';
import { cheminDuPassage, fenAu } from '../../src/lecon/pas-a-pas';

const C = (uci: string, libelle: string) => ({ uci, libelle, fenApres: `fen-${uci}` });

describe('pas à pas dans un passage', () => {
  it('le chemin enchaîne les coups « avant » puis la suite ; le repère est la position du passage', () => {
    const ch = cheminDuPassage({ fen: 'F', depart: 'D', avant: [C('a', '1.a'), C('b', '1…b')], suite: [C('c', '2.c')] });
    expect(ch.coups.map((c) => c.uci)).toEqual(['a', 'b', 'c']);
    expect(ch.repere).toBe(2);
    expect([0, 1, 2, 3].map((k) => fenAu(ch, k))).toEqual(['D', 'fen-a', 'F', 'fen-c']);
  });
  it('sans coups « avant », le chemin part de la position du passage', () => {
    const ch = cheminDuPassage({ fen: 'F', suite: [C('c', '1.c')] });
    expect(ch.repere).toBe(0);
    expect(fenAu(ch, 0)).toBe('F');
    expect(fenAu(ch, 1)).toBe('fen-c');
  });
});
