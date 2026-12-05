import { describe, expect, it } from 'vitest';
import { evaluerQcm } from '../../src/exercices/qcm';
import type { Qcm } from '../../src/contenu/types';

const q: Qcm = { type: 'qcm', id: 'm/x/0', questionHtml: '', choix: [{ id: 'a', html: '' }, { id: 'b', html: '' }], reponse: 'b' };

describe('evaluerQcm', () => {
  it('bonne réponse', () => expect(evaluerQcm(q, 'b')).toBe(true));
  it('mauvaise réponse', () => expect(evaluerQcm(q, 'a')).toBe(false));
});
