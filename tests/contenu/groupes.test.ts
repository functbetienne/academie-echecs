import { describe, expect, it } from 'vitest';
import { verifierGroupes } from '../../scripts/contenu/construire';

const IDS = ['a', 'b', 'c'];
const groupes = (...g: [unknown, unknown][]) => g.map(([titre, modules]) => ({ titre, modules }));

describe('verifierGroupes', () => {
  it('absents : rien ; corrects : rendus tels quels', () => {
    expect(verifierGroupes(undefined, IDS, 'niveau-9')).toBeUndefined();
    const bons = groupes(['Un', ['a', 'c']], ['Deux', ['b']]);
    expect(verifierGroupes(bons, IDS, 'niveau-9')).toEqual(bons);
  });
  it.each([
    ['module oublié', groupes(['Un', ['a', 'b']]), /niveau-9.*« c »/],
    ['module en double', groupes(['Un', ['a', 'b', 'c']], ['Deux', ['a']]), /« a »/],
    ['module inconnu', groupes(['Un', ['a', 'b', 'c', 'x']]), /« x »/],
    ['groupe sans titre', groupes(['', ['a', 'b', 'c']]), /titre/],
    ['groupe vide', groupes(['Un', ['a', 'b', 'c']], ['Vide', []]), /« Vide »/],
    ['pas une liste', 'Un', /liste/],
  ])('%s : erreur claire', (_, g, message) => expect(() => verifierGroupes(g, IDS, 'niveau-9')).toThrow(message));
});
