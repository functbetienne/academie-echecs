import { describe, expect, it } from 'vitest';
import { distanceCavalier, genererSerie, memeDiagonale, questionContenu, suitesDuCatalogue } from '../../src/aveugle/visualisation';
import type { Catalogue } from '../../src/contenu/types';

const DEPART = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
// Hasard reproductible.
const graine = (s: number) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;

describe('géométrie', () => {
  it('distance du cavalier', () => {
    expect(distanceCavalier('b1', 'c3')).toBe(1);
    expect(distanceCavalier('b1', 'e5')).toBe(3);
    expect(distanceCavalier('a1', 'h8')).toBe(6);
    expect(distanceCavalier('a1', 'b2')).toBe(4);
  });
  it('même diagonale', () => {
    expect(memeDiagonale('c1', 'h6')).toBe(true);
    expect(memeDiagonale('a8', 'h1')).toBe(true);
    expect(memeDiagonale('c1', 'h7')).toBe(false);
  });
});

describe('questionContenu', () => {
  it('pose la question sur une case et donne la bonne réponse parmi 4 choix', () => {
    const q = questionContenu(['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1b5'], graine(3));
    expect(q.question).toMatch(/^Après 1\.e4 e5 2\.Cf3 Cc6 3\.Fb5, qu’y a-t-il en [a-h][1-8] \?$/);
    expect(q.choix).toHaveLength(4);
    expect(new Set(q.choix).size).toBe(4);
    expect(q.choix).toContain(q.reponse);
    const c = /en ([a-h][1-8])/.exec(q.question)![1];
    const attendu: Record<string, string> = { b5: 'Un fou blanc', c6: 'Un cavalier noir', f3: 'Un cavalier blanc', e4: 'Un pion blanc', e5: 'Un pion noir' };
    expect(q.reponse).toBe(attendu[c] ?? 'Rien');
  });
});

describe('suitesDuCatalogue et genererSerie', () => {
  const catalogue = {
    niveaux: [
      {
        numero: 0,
        titre: 'N',
        modules: [
          {
            id: 'm',
            niveau: 0,
            ordre: 1,
            titre: 'm',
            etapes: [
              {
                id: 'theorie',
                titre: 'T',
                blocs: [
                  { type: 'ligne', fen: DEPART, orientation: 'white', introHtml: '', coups: ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5'].map((uci) => ({ uci, libelle: '', html: '', fenApres: '' })) },
                  { type: 'ligne', fen: '8/8/8/8/8/8/8/K6k w - - 0 1', orientation: 'white', introHtml: '', coups: [] },
                ],
              },
            ],
            bonus: [],
            aRetenir: [],
          },
        ],
      },
    ],
    glossaire: {},
  } as unknown as Catalogue;

  it('ne garde que les lignes qui partent de la position initiale', () => {
    expect(suitesDuCatalogue(catalogue)).toEqual([['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5']]);
  });

  it('une série de 10 questions, des trois sortes', () => {
    const s = genererSerie(suitesDuCatalogue(catalogue), graine(7));
    expect(s).toHaveLength(10);
    expect(new Set(s.map((q) => q.sorte))).toEqual(new Set(['contenu', 'cavalier', 'diagonale']));
    for (const q of s) expect(q.choix).toContain(q.reponse);
  });
});
