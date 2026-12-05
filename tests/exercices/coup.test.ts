import { describe, expect, it } from 'vitest';
import { evaluerCoup } from '../../src/exercices/coup';
import type { ExerciceCoup } from '../../src/contenu/types';

const ex = (lignes: string[][]): ExerciceCoup => ({
  type: 'exercice-coup',
  id: 'm/exercices/0',
  fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
  lignes,
  consigneHtml: '',
});

describe('evaluerCoup', () => {
  it('coup juste au milieu d\'une ligne renvoie la réponse', () => {
    expect(evaluerCoup(ex([['e2e4', 'e7e5', 'g1f3']]), [], 'e2e4')).toEqual({ statut: 'juste', reponse: 'e7e5', fini: false });
  });

  it('dernier coup termine', () => {
    expect(evaluerCoup(ex([['e2e4', 'e7e5', 'g1f3']]), ['e2e4', 'e7e5'], 'g1f3')).toEqual({ statut: 'juste', fini: true });
  });

  it('une réponse qui termine la ligne termine l\'exercice', () => {
    expect(evaluerCoup(ex([['e2e4', 'e7e5']]), [], 'e2e4')).toEqual({ statut: 'juste', reponse: 'e7e5', fini: true });
  });

  it('deux lignes : la réponse suit la ligne choisie', () => {
    const e = ex([['e2e4', 'e7e5', 'g1f3'], ['d2d4', 'd7d5', 'c2c4']]);
    expect(evaluerCoup(e, [], 'd2d4')).toEqual({ statut: 'juste', reponse: 'd7d5', fini: false });
    expect(evaluerCoup(e, ['d2d4', 'd7d5'], 'c2c4')).toEqual({ statut: 'juste', fini: true });
    expect(evaluerCoup(e, ['d2d4', 'd7d5'], 'g1f3')).toEqual({ statut: 'faux' });
  });

  it('coup hors ligne est faux', () => {
    expect(evaluerCoup(ex([['e2e4']]), [], 'd2d4')).toEqual({ statut: 'faux' });
  });

  it('sous-promotion distinguée', () => {
    const e = ex([['e7e8n']]);
    expect(evaluerCoup(e, [], 'e7e8q')).toEqual({ statut: 'faux' });
    expect(evaluerCoup(e, [], 'e7e8n')).toEqual({ statut: 'juste', fini: true });
  });
});
