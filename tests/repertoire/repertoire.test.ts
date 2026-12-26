import { describe, expect, it } from 'vitest';
import type { Catalogue, Module } from '../../src/contenu/types';
import { progressionVide } from '../../src/progression/verrou';
import {
  PERTE_JOUABLE,
  coupsAJouer,
  coupsDeLEleve,
  idRepertoire,
  jugerEcart,
  ligneDe,
  ouverturesARevoir,
  ouverturesProposees,
  pireCoup,
  pointDeSortie,
  verdict,
} from '../../src/repertoire/repertoire';

const DEPART = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const ligne = (orientation: 'white' | 'black', ucis: string[]) => ({
  type: 'ligne' as const,
  fen: DEPART,
  orientation,
  introHtml: '',
  coups: ucis.map((uci) => ({ uci, libelle: '', html: '', fenApres: '' })),
});
const module = (id: string, ordre: number, repertoire = true): Module => ({
  id,
  niveau: 0,
  ordre,
  titre: `Titre ${id}`,
  repertoire,
  etapes: [{ id: 'theorie', titre: 'T', blocs: [ligne('white', ['e2e4', 'e7e5', 'g1f3', 'b8c6'])] }],
  bonus: [],
  aRetenir: [],
});
const catalogue: Catalogue = {
  niveaux: [{ numero: 0, titre: 'N', modules: [module('a', 1), module('b', 2), module('c', 3, false), module('d', 4)] }],
  glossaire: {},
};
const MAINTENANT = new Date('2026-12-11T12:00:00Z');
const jour = (j: number) => new Date(MAINTENANT.getTime() - j * 86_400_000).toISOString();

describe('ouverturesARevoir', () => {
  const ok = { validee: true, meilleurScore: 1, tentatives: 1, derniere: MAINTENANT.toISOString() };
  const ouvert = { ...progressionVide(), etapes: { 'a/evaluation': ok, 'b/evaluation': ok, 'c/evaluation': ok } };
  const recitee = (id: string) => ({ [idRepertoire(id)]: { reussi: false, derniere: jour(9), palier: 0 } });

  it('jamais récitées et sans ★ : rien à revoir', () => expect(ouverturesARevoir(catalogue, ouvert, MAINTENANT)).toBe(0));
  it('déjà récitée et arrivée à échéance : comptée', () =>
    expect(ouverturesARevoir(catalogue, { ...ouvert, exercices: recitee('b') }, MAINTENANT)).toBe(1));
  it('avec un répertoire ★ : ses ouvertures seulement', () => {
    const exercices = { ...recitee('b'), ...recitee('d') };
    expect(ouverturesARevoir(catalogue, { ...ouvert, repertoire: ['d'], exercices }, MAINTENANT)).toBe(1);
  });
  it('une ★ jamais récitée n’est pas à revoir', () =>
    expect(ouverturesARevoir(catalogue, { ...ouvert, repertoire: ['d'], exercices: recitee('b') }, MAINTENANT)).toBe(0));
});

describe('ouverturesProposees', () => {
  // a, b et c validés : d est ouvert aussi ; c n'est pas une ouverture de répertoire.
  const ok = { validee: true, meilleurScore: 1, tentatives: 1, derniere: jour(9) };
  const ouvert = { ...progressionVide(), etapes: { 'a/evaluation': ok, 'b/evaluation': ok, 'c/evaluation': ok } };

  it('seulement les ouvertures de répertoire ouvertes', () => {
    // Rien de validé : seul a est ouvert.
    expect(ouverturesProposees(catalogue, progressionVide(), MAINTENANT).map((o) => o.module.id)).toEqual(['a']);
  });

  it('les ★ d’abord', () => {
    const p = { ...ouvert, repertoire: ['d'] };
    expect(ouverturesProposees(catalogue, p, MAINTENANT).map((o) => [o.module.id, o.marquee])).toEqual([
      ['d', true],
      ['a', false],
      ['b', false],
    ]);
  });

  it('à marque égale : jamais récitée, puis due la plus ancienne, puis les autres', () => {
    const p = {
      ...ouvert,
      repertoire: ['a', 'b', 'd'],
      exercices: {
        [idRepertoire('a')]: { reussi: true, derniere: jour(1), palier: 1 }, // pas encore due
        [idRepertoire('b')]: { reussi: false, derniere: jour(2), palier: 0 }, // due
      },
    };
    expect(ouverturesProposees(catalogue, p, MAINTENANT).map((o) => [o.module.id, o.due])).toEqual([
      ['d', false], // en tête, mais pas « à revoir » : elle n'a jamais été récitée
      ['b', true],
      ['a', false],
    ]);
  });
});

describe('ligneDe', () => {
  it('la ligne de référence : camp, coups', () => {
    expect(ligneDe(module('a', 1))).toEqual({ fen: DEPART, camp: 'w', orientation: 'white', coups: ['e2e4', 'e7e5', 'g1f3', 'b8c6'] });
  });
});

describe('écarts et verdicts', () => {
  it('un écart est jouable s’il ne perd pas plus de PERTE_JOUABLE centipions', () => {
    expect(jugerEcart(30, 30 - PERTE_JOUABLE)).toBe('jouable');
    expect(jugerEcart(30, 30 - PERTE_JOUABLE - 1)).toBe('faible');
    expect(jugerEcart(30, 80)).toBe('jouable');
  });

  it('verdict de sortie d’ouverture, du point de vue de l’élève', () => {
    expect(verdict(220)).toMatch(/net avantage/);
    expect(verdict(90)).toMatch(/léger avantage/);
    expect(verdict(0)).toMatch(/équilibrée/);
    expect(verdict(-90)).toMatch(/un peu moins bien/);
    expect(verdict(-300)).toMatch(/en difficulté/);
  });

  it('pointDeSortie : un coup de l’adversaire, jamais le premier, avant la fin de la ligne', () => {
    // Blancs : l'adversaire joue les demi-coups impairs (1, 3, 5…).
    const coups = ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5', 'c2c3', 'g8f6'];
    for (const h of [0, 0.3, 0.6, 0.999]) {
      const k = pointDeSortie(coups.length, 'w', () => h);
      expect(k % 2).toBe(1);
      expect(k).toBeGreaterThanOrEqual(3);
      expect(k).toBeLessThan(coups.length);
    }
    // Noirs : l'adversaire joue les demi-coups pairs (0, 2, 4…), jamais le tout premier.
    for (const h of [0, 0.999]) {
      const k = pointDeSortie(coups.length, 'b', () => h);
      expect(k % 2).toBe(0);
      expect(k).toBeGreaterThanOrEqual(2);
    }
  });

  it('pireCoup : le coup de l’élève qui a le plus fait baisser l’évaluation', () => {
    // Évaluations (point de vue de l'élève) avant et après chacun de ses coups.
    expect(pireCoup([{ san: 'Cf3', avant: 30, apres: 25 }, { san: 'Dh5', avant: 20, apres: -150 }, { san: 'O-O', avant: -140, apres: -130 }])).toEqual({ san: 'Dh5', perte: 170 });
    expect(pireCoup([{ san: 'Cf3', avant: 30, apres: 25 }])).toBeNull();
  });
});

describe('coupsDeLEleve', () => {
  const l = (camp: 'w' | 'b', n: number, fen = DEPART) => ({ fen, camp, orientation: camp === 'w' ? ('white' as const) : ('black' as const), coups: Array(n).fill('e2e4') });
  it('compte les demi-coups joués par le camp de l’élève', () => {
    expect(coupsDeLEleve(l('w', 5))).toBe(3);
    expect(coupsDeLEleve(l('b', 5))).toBe(2);
    expect(coupsDeLEleve(l('w', 6))).toBe(3);
    expect(coupsDeLEleve(l('b', 6))).toBe(3);
  });
  it('tient compte du camp au trait dans la position de départ', () => {
    const fenNoirs = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1';
    expect(coupsDeLEleve(l('b', 3, fenNoirs))).toBe(2);
    expect(coupsDeLEleve(l('w', 3, fenNoirs))).toBe(1);
  });
});

describe('coupsAJouer', () => {
  it('accorde « coup » au nombre', () => {
    expect(coupsAJouer(1)).toBe('1 coup à jouer');
    expect(coupsAJouer(4)).toBe('4 coups à jouer');
  });
});
