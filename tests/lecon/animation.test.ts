import { describe, expect, it } from 'vitest';
import { animerCoups, reprise, clicRevoir } from '../../src/lecon/animation';
import type { CoupNote } from '../../src/contenu/types';

const C = (uci: string, libelle: string): CoupNote => ({ uci, libelle, fenApres: `fen-${uci}` });
const COUPS = [C('e2e4', '1.e4'), C('e7e5', '1…e5'), C('g1f3', '2.Cf3')];

function faux() {
  const journal: string[] = [];
  return {
    journal,
    echiquier: { afficher: (p: { fen: string }) => journal.push(`afficher ${p.fen}`), jouer: (u: string) => journal.push(`jouer ${u}`) },
  };
}

describe('animerCoups', () => {
  it('montre le départ, puis joue chaque coup après une pause, en annonçant le coup', async () => {
    const { journal, echiquier } = faux();
    const attentes: number[] = [];
    const fini = await animerCoups(echiquier, 'depart', 'white', COUPS, 800, {
      perime: () => false,
      attendre: async (ms) => void attentes.push(ms),
      surCoup: (c) => journal.push(`coup ${c?.libelle ?? '—'}`),
    });
    expect(fini).toBe(true);
    expect(journal).toEqual(['afficher depart', 'coup 1.e4', 'jouer e2e4', 'coup 1…e5', 'jouer e7e5', 'coup 2.Cf3', 'jouer g1f3']);
    expect(attentes).toEqual([800, 800, 800]);
  });

  it('attend la fin du glissement de la dernière pièce, transmis à l’échiquier', async () => {
    const glisses: (number | undefined)[] = [];
    const attentes: number[] = [];
    const echiquier = { afficher: () => {}, jouer: (_u: string, d?: number) => void glisses.push(d) };
    await animerCoups(echiquier, 'depart', 'white', COUPS, 800, { perime: () => false, glisse: 500, attendre: async (ms) => void attentes.push(ms) });
    expect(glisses).toEqual([500, 500, 500]);
    expect(attentes).toEqual([800, 800, 800, 500]);
  });

  it('s’arrête dès que l’animation est périmée (autre bloc activé)', async () => {
    const { journal, echiquier } = faux();
    let n = 0;
    const fini = await animerCoups(echiquier, 'depart', 'white', COUPS, 800, { perime: () => n >= 2, attendre: async () => void n++ });
    expect(fini).toBe(false);
    expect(journal).toEqual(['afficher depart', 'jouer e2e4']);
  });

  it('sans animation (délai 0) : affiche directement la dernière position', async () => {
    const { journal, echiquier } = faux();
    const fini = await animerCoups(echiquier, 'depart', 'black', COUPS, 0, { perime: () => false, attendre: async () => {} });
    expect(fini).toBe(true);
    expect(journal).toEqual(['afficher fen-g1f3']);
  });
});

describe('reprise', () => {
  const D = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const L = [
    { uci: 'e2e4', libelle: '1.e4', fenApres: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1' },
    { uci: 'e7e5', libelle: '1…e5', fenApres: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2' },
  ];
  it('repart de la position déjà affichée si elle est sur le chemin (compteurs ignorés)', () => {
    expect(reprise('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1', L)).toBe(1);
    expect(reprise(D, L)).toBe(0);
    expect(reprise(L[1].fenApres, L)).toBe(2);
  });
  it('sinon, repart du début', () => {
    expect(reprise('8/8/8/8/8/8/8/K6k w - - 0 1', L)).toBe(0);
  });
});

describe('clicRevoir', () => {
  /** Comme la leçon : activer un passage lance aussitôt la lecture de ses coups. */
  const passage = (o: { actif: boolean; enLecture: boolean }) => {
    const joue: string[] = [];
    clicRevoir({
      enLecture: () => o.enLecture,
      activer: () => {
        if (!o.actif) o.enLecture = true;
        o.actif = true;
      },
      jouer: (quoi) => joue.push(quoi),
    });
    return joue;
  };

  it('dans un passage pas encore lu, revoit les coups au lieu de sauter à la fin', () => {
    expect(passage({ actif: false, enLecture: false })).toEqual(['revoir']);
  });

  it('dans le passage lu, revoit les coups, ou passe si la lecture est en cours', () => {
    expect(passage({ actif: true, enLecture: false })).toEqual(['revoir']);
    expect(passage({ actif: true, enLecture: true })).toEqual(['passer']);
  });
});
