/**
 * Coups animés du niveau 3 : chaque passage qui raconte une suite de coups la joue sur l'échiquier.
 * Liste choisie passage par passage (docs/superpowers/specs/2026-12-26-coups-animes-niveau-3-design.md).
 */
import { describe, expect, it } from 'vitest';
import { construire } from '../../scripts/contenu/construire';

/** Module → ses passages animés, dans l'ordre : [coups joués tout seuls, coups de « Voir la suite »]. */
const ATTENDUS: Record<string, [avant: string, suite: string][]> = {
  'n3-elements': [
    ['h7h6 g5h4 g7g5 h4g3', ''],
  ],
  'n3-plan': [
    ['', 'c7c5 d4d5 c8e6 d5c6 e6d7 c6d5 c5c4'],
    ['c5c4', ''],
  ],
  'n3-bon-mauvais-fou': [
    ['e7e6', ''],
  ],
  'n3-avant-poste': [
    ['e7e5', ''],
    ['c3d5 f6d5', ''],
    ['', 'e6d5 e4d5'],
  ],
  'n3-colonne-ouverte': [
    ['', 'd2d8 c8d8 d1d8'],
  ],
  'n3-septieme-rangee': [
    ['d7b7 c8c1', ''],
    ['', 'c2b2'],
  ],
  'n3-dame': [
    ['', 'b1c3'],
    ['g7g6', ''],
  ],
  'n3-roi-milieu': [
    ['e2e4 e7e5 b1c3 b8c6 f2f4 e5f4 d2d4 d8h4 e1e2', ''],
    ['e2e4 e7e5 g1f3 f7f6', 'f3e5 f6e5 d1h5'],
    ['h7h6 g5h4 g7g5', ''],
  ],
  'n3-pions-pendants': [
    ['d5d4 e3d4 c5d4', ''],
  ],
  'n3-pions-doubles': [
    ['d2d4 g8f6 c2c4 e7e6 b1c3 f8b4 a2a3 b4c3 b2c3', ''],
    ['', 'd7c6'],
  ],
  'n3-pion-arriere': [
    ['', 'd6d5 e4d5'],
  ],
  'n3-chaine': [
    ['', 'c5d4 c3d4'],
    ['', 'c5d4 c3d4'],
    ['', 'c6d4 f3d4 b6d4'],
  ],
  'n3-majorite': [
    ['', 'd7c5 d4c5 d8d3'],
  ],
  'n3-roques-opposes': [
    ['e1c1 d6d5', ''],
    ['', 'h7h5'],
  ],
  'n3-roques-meme-cote': [
    ['d3h7 g8h7 f3g5', 'e7g5'],
  ],
  'n3-attaque-minorite': [
    ['b4b5 a6b5 a4b5', 'd6h2'],
    ['', 'b2b4 a5b4'],
  ],
  'n3-jeu-aile': [
    ['a2a3', 'a5b4 a3b4 a8a1'],
  ],
  'n3-prophylaxie': [
    ['e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 d7d6 c2c3 e8g8', ''],
    ['e7e5', 'f1b5'],
    ['b2b3', 'c5f2'],
    ['h7h6', 'g2g4'],
  ],
  'n3-echanges': [
    ['d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8 g1f3 h7h6 g5h4', ''],
    ['', 'g5f6 g7f6'],
    ['', 'e3h6'],
    ['g5f6 g7f6 c3d5', ''],
    ['g5f6', 'e5f3 g2f3 d8f6'],
    ['', 'd1d8 e7d8'],
  ],
  'n3-initiative': [
    ['e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 b2b4 c5b4 c2c3 b4a5 d2d4', ''],
    ['d7d6 d1b3', 'd8d7'],
    ['d2d4 g8f6 c2c4 c7c5 d4d5 b7b5 c4b5 a7a6 b5a6 c8a6 b1c3 d7d6 e2e4 a6f1 e1f1 g7g6 g2g3 f8g7 f1g2 e8g8 g1f3 b8d7', ''],
    ['', 'c4c3 d2c3 c7c3 b2c3'],
    ['', 'c4c3 d2c3'],
    ['e2e4 e7e5 f2f4 e5f4 g1f3 g7g5 f1c4 g5g4 e1g1 g4f3 d1f3', ''],
  ],
  'n3-convertir': [
    ['c1c3', 'd3d2 c3c1 d2c1q'],
  ],
};

const niveau = construire('contenu').niveaux.find((n) => n.numero === 3)!;
const uci = (coups?: { uci: string }[]) => (coups ?? []).map((c) => c.uci).join(' ');

describe('niveau 3 : coups animés', () => {
  it.each(niveau.modules.map((m) => m.id))('%s', (id) => {
    const blocs = niveau.modules.find((m) => m.id === id)!.etapes.flatMap((e) => e.blocs);
    const animes = blocs.flatMap((b) => (b.type === 'texte' && (b.position?.avant || b.position?.suite) ? [[uci(b.position.avant), uci(b.position.suite)]] : []));
    expect(animes).toEqual(ATTENDUS[id] ?? []);
  });
});
