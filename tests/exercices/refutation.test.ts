import { describe, expect, it } from 'vitest';
import { expliquerCoupFaux } from '../../src/exercices/refutation';
import type { LigneMoteur } from '../../src/jeu/adversaire';

/** Faux moteur : `avant` pour la position de départ, `apres` pour celle qui suit le coup. */
const moteur = (depart: string, avant: LigneMoteur, apres?: LigneMoteur) => async (fen: string) => (fen === depart ? [avant] : apres ? [apres] : []);
const INITIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

describe('pourquoi ce coup est faux', () => {
  it('le mat qui suit', async () => {
    const fen = 'rnbqkbnr/pppp1ppp/8/4p3/8/5P2/PPPPP1PP/RNBQKBNR w KQkq - 0 2';
    expect(await expliquerCoupFaux(fen, 'g2g4', moteur(fen, { coup: 'e2e4', valeur: -20 }, { coup: 'd8h4', valeur: 9999 }))).toBe('Après g4, les Noirs jouent Dh4# : c’est mat.');
    expect(await expliquerCoupFaux(fen, 'g2g4', moteur(fen, { coup: 'e2e4', valeur: -20 }, { coup: 'd8h4', valeur: 9997 }))).toBe('Après g4, les Noirs jouent Dh4# et matent en 3 coups.');
  });
  it('la pièce perdue', async () => {
    const fen = '4k3/8/4p3/8/8/2N5/8/4K3 w - - 0 1';
    expect(await expliquerCoupFaux(fen, 'c3d5', moteur(fen, { coup: 'c3e4', valeur: 250 }, { coup: 'e6d5', valeur: 120 }))).toBe('Après Cd5, les Noirs jouent exd5 et prennent ton cavalier. Ce coup coûte environ 4 pions.');
  });
  it('une perte énorme ne se compte plus en pions', async () => {
    expect(await expliquerCoupFaux(INITIALE, 'a2a3', moteur(INITIALE, { coup: 'e2e4', valeur: 700 }, { coup: 'e7e5', valeur: 900 }))).toBe('Après a3, les Noirs jouent e5. Ce coup coûte très cher.');
  });
  it('l’occasion manquée, sans accuser la réplique', async () => {
    expect(await expliquerCoupFaux(INITIALE, 'a2a3', moteur(INITIALE, { coup: 'e2e4', valeur: 400 }, { coup: 'e7e5', valeur: 0 }))).toBe('Après a3, les Noirs jouent e5 et l’occasion est passée : il y a nettement mieux.');
  });
  it('la position qui se gâte', async () => {
    expect(await expliquerCoupFaux(INITIALE, 'a2a3', moteur(INITIALE, { coup: 'e2e4', valeur: 0 }, { coup: 'e7e5', valeur: 200 }))).toBe('Après a3, les Noirs jouent e5. Ce coup coûte environ 2 pions.');
  });
  it('un bon coup qui n’est pas celui de l’exercice', async () => {
    expect(await expliquerCoupFaux(INITIALE, 'd2d4', moteur(INITIALE, { coup: 'e2e4', valeur: 30 }, { coup: 'd7d5', valeur: -10 }))).toBe('d4 ne coûte presque rien, mais l’exercice cherche un autre coup.');
    // Mat plus lent : il gagne aussi.
    expect(await expliquerCoupFaux(INITIALE, 'd2d4', moteur(INITIALE, { coup: 'e2e4', valeur: 9999 }, { coup: 'd7d5', valeur: -9995 }))).toBe('d4 gagne aussi, mais il y a plus rapide.');
  });
  it('le pat', async () => {
    const fen = '7k/8/5K2/6Q1/8/8/8/8 w - - 0 1';
    expect(await expliquerCoupFaux(fen, 'g5g6', moteur(fen, { coup: 'g5g7', valeur: 9999 }))).toBe('Après Dg6, les Noirs n’ont plus aucun coup et leur roi n’est pas attaqué : c’est pat, donc nulle.');
  });
  it('rien quand le moteur se tait, tombe en panne, ou que tout est déjà perdu', async () => {
    expect(await expliquerCoupFaux(INITIALE, 'a2a3', async () => [])).toBeNull();
    expect(await expliquerCoupFaux(INITIALE, 'a2a3', async () => { throw new Error('panne'); })).toBeNull();
    expect(await expliquerCoupFaux(INITIALE, 'a2a3', moteur(INITIALE, { coup: 'e2e4', valeur: -9998 }, { coup: 'e7e5', valeur: 9999 }))).toBeNull();
  });
});
