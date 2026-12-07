import { describe, expect, it } from 'vitest';
import { evaluerQcm, ordreDesChoix } from '../../src/exercices/qcm';
import type { Qcm } from '../../src/contenu/types';

const q: Qcm = { type: 'qcm', id: 'm/x/0', questionHtml: '', choix: [{ id: 'a', html: '' }, { id: 'b', html: '' }], reponse: 'b' };

describe('evaluerQcm', () => {
  it('bonne réponse', () => expect(evaluerQcm(q, 'b')).toBe(true));
  it('mauvaise réponse', () => expect(evaluerQcm(q, 'a')).toBe(false));
});

describe('ordreDesChoix', () => {
  const choix = ['a', 'b', 'c', 'd'].map((id) => ({ id, html: id }));
  it('garde tous les choix, sans en perdre ni en dupliquer', () => {
    const r = ordreDesChoix(choix, () => 0.5);
    expect(r.map((c) => c.id).sort()).toEqual(['a', 'b', 'c', 'd']);
  });
  it('ne modifie pas le tableau d’origine', () => {
    ordreDesChoix(choix, () => 0);
    expect(choix.map((c) => c.id)).toEqual(['a', 'b', 'c', 'd']);
  });
  it('change l’ordre selon le hasard : la bonne réponse n’est pas toujours au même rang', () => {
    const rangs = new Set<number>();
    let graine = 1;
    const hasard = () => ((graine = (graine * 16807) % 2147483647) / 2147483647);
    for (let k = 0; k < 50; k++) rangs.add(ordreDesChoix(choix, hasard).findIndex((c) => c.id === 'b'));
    expect(rangs.size).toBe(4);
  });
});
