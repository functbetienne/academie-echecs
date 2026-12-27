import { describe, expect, it } from 'vitest';
import { assainir } from '../../src/progression/assainir';
import { fusionner } from '../../src/progression/fusion';
import { enregistrerPartie } from '../../src/progression/parties';
import type { Moment, Progression, VraiePartie } from '../../src/progression/types';
import { progressionVide } from '../../src/progression/verrou';
import { enregistrerVraie, idVraie, partiront, rangerVraies, repondreVraie, retirerVraie, visibles, VRAIES_MAX } from '../../src/progression/vraies-parties';

const DEPART = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const T = (n: number) => new Date(Date.UTC(2026, 11, 26, 10, n));
const moment: Moment = { fen: DEPART, demiCoup: 0, joue: 'f2f3', acceptes: ['e2e4'], sorte: 'perte', valeur: 200 };
const partie = (id: string, o: Partial<VraiePartie> = {}): VraiePartie => ({
  id, date: '2026-12-20', cree: T(0).toISOString(), maj: T(0).toISOString(), camp: 'w', coups: 'f2f3 e7e5', issue: 'defaite', ...o,
});
const avec = (...v: VraiePartie[]): Progression => ({ ...progressionVide(), vraiesParties: v });
const deuxSens = (a: Progression, b: Progression, f: (p: Progression) => void) => {
  f(fusionner(a, b));
  f(fusionner(b, a));
};

describe('identifiant', () => {
  it('même partie, même identifiant ; une autre couleur en change', () => {
    expect(idVraie('e2e4 e7e5', 'w')).toBe(idVraie('e2e4 e7e5', 'w'));
    expect(idVraie('e2e4 e7e5', 'w')).not.toBe(idVraie('e2e4 e7e5', 'b'));
    expect(idVraie('e2e4 e7e5', 'w')).toMatch(/^[a-z0-9]{8,}$/);
  });
});

describe('ranger', () => {
  it('50 au plus : les dernières rapportées ; montrées par date de partie', () => {
    const l = Array.from({ length: 55 }, (_, k) => partie(`p${String(k).padStart(2, '0')}`, { cree: T(k).toISOString(), date: `2026-10-${String(1 + (k % 28)).padStart(2, '0')}` }));
    const vieille = partie('vieille', { cree: T(59).toISOString(), date: '1999-01-01' });
    const r = rangerVraies([...l, vieille]);
    expect(r).toHaveLength(VRAIES_MAX);
    expect(r.at(-1)!.id).toBe('vieille');
    expect(r.some((p) => p.id === 'p05')).toBe(false);
  });
});

describe('carnet plein', () => {
  const pleines = Array.from({ length: VRAIES_MAX }, (_, k) => partie(`p${String(k).padStart(2, '0')}`, { cree: T(k).toISOString() }));
  const ids = (n: number, l = pleines) => partiront(avec(...l), n).map((p) => p.id);
  it('annonce exactement les parties qui sortiront', () => {
    expect(ids(1)).toEqual(['p00']);
    expect(ids(3).sort()).toEqual(['p00', 'p01', 'p02']);
    const neuves = [1, 2, 3].map((k) => partie(`n${k}`, { cree: T(59).toISOString() }));
    const apres = rangerVraies([...pleines, ...neuves]).map((p) => p.id);
    expect(pleines.map((p) => p.id).filter((id) => !apres.includes(id))).toEqual(ids(3).sort());
  });
  it('rien tant qu’il reste de la place ; une partie retirée n’en prend pas', () => {
    expect(ids(0)).toEqual([]);
    expect(ids(2, pleines.slice(2))).toEqual([]);
    expect(ids(1, [...pleines.slice(1), partie('r', { retiree: true, coups: '' })])).toEqual([]);
  });
});

describe('réponses et Révision', () => {
  it('un moment répondu entre dans la Révision, une seule fois', () => {
    let p = repondreVraie(avec(partie('a', { moments: [moment] })), 'a', 0, false, T(1));
    expect(p.erreurs).toMatchObject([{ id: 'vraie/a/0', fen: DEPART }]);
    expect(p.vraiesParties![0].moments![0].trouve).toBe(false);
    expect(p.exercices!['vraie/a/0'].reussi).toBe(false);
    expect(repondreVraie(p, 'a', 0, true, T(2))).toBe(p);
  });
});

describe('mesures gardées', () => {
  const mesures = { evaluations: [20, -35, 9999], controle: '600+5', pendules: [600, 580] };
  it('elles survivent à la fusion et au rechargement', () => {
    deuxSens(avec(partie('a', mesures)), avec(), (f) => expect(f.vraiesParties![0]).toEqual(partie('a', mesures)));
    expect(assainir(avec(partie('a', mesures))).vraiesParties![0]).toEqual(partie('a', mesures));
  });
  it('abîmées, elles partent seules', () => {
    for (const x of [null, 'x', [1, '2'], [null], {}, Array(1201).fill(0)]) {
      const p = avec(partie('a', { evaluations: x, pendules: x, controle: 'x'.repeat(40) } as unknown as Partial<VraiePartie>));
      deuxSens(p, avec(), (f) => expect(f.vraiesParties).toEqual([partie('a')]));
    }
  });
  it('retirer la partie les efface', () => {
    const marque = retirerVraie(avec(partie('a', mesures)), 'a', T(5)).vraiesParties![0];
    expect(Object.keys(marque)).not.toEqual(expect.arrayContaining(['evaluations']));
    expect(marque).not.toHaveProperty('controle');
    expect(marque).not.toHaveProperty('pendules');
  });
});

describe('retirer', () => {
  const pleine = repondreVraie(avec(partie('a', { moments: [moment], bascule: 3 }), partie('b')), 'a', 0, false, T(1));
  it('les coups et l’erreur partent, la marque reste', () => {
    const p = retirerVraie(pleine, 'a', T(5));
    expect(visibles(p).map((x) => x.id)).toEqual(['b']);
    const marque = p.vraiesParties!.find((x) => x.id === 'a')!;
    expect(marque).toMatchObject({ retiree: true, coups: '' });
    expect(marque.moments).toBeUndefined();
    expect(marque.bascule).toBeUndefined();
    expect(p.erreurs).toEqual([]);
  });
  it('une autre copie ne la ramène pas, ni son erreur', () => {
    deuxSens(retirerVraie(pleine, 'a', T(5)), pleine, (f) => {
      expect(visibles(f).map((x) => x.id)).toEqual(['b']);
      expect(f.erreurs).toEqual([]);
    });
  });
  it('l’erreur reste si la même position vient d’une autre partie', () => {
    const autre = { ...pleine, vraiesParties: [...pleine.vraiesParties!, partie('c', { moments: [moment] })] };
    expect(retirerVraie(autre, 'a', T(5)).erreurs).toHaveLength(1);
    const contreStockfish = enregistrerPartie(pleine, { id: 's', debut: '2026-12-01', maj: '', camp: 'w', niveau: 1, coups: 'f2f3', issue: 'nulle', moments: [moment] }, T(2));
    expect(retirerVraie(contreStockfish, 'a', T(5)).erreurs).toHaveLength(1);
  });
  it('la rapporter de nouveau annule le retrait', () => {
    const p = enregistrerVraie(retirerVraie(pleine, 'a', T(5)), partie('a'), T(6));
    deuxSens(p, retirerVraie(pleine, 'a', T(5)), (f) => expect(visibles(f).map((x) => x.id).sort()).toEqual(['a', 'b']));
  });
  it('les marques ne prennent la place d’aucune partie', () => {
    const l = Array.from({ length: 60 }, (_, k) => partie(`r${k}`, { retiree: true, coups: '' }));
    expect(rangerVraies([...l, partie('a')]).filter((p) => !p.retiree)).toHaveLength(1);
  });
});

describe('fusion et sauvegarde abîmée', () => {
  it('la version modifiée en dernier l’emporte ; rien n’apparaît sans raison', () => {
    const neuve = partie('a', { maj: T(9).toISOString(), moments: [moment] });
    deuxSens(avec(partie('a')), avec(neuve), (f) => expect(f.vraiesParties).toEqual([neuve]));
    expect(fusionner(progressionVide(), progressionVide())).not.toHaveProperty('vraiesParties');
  });
  it.each([
    ['null', null], ['sans date', { ...partie('x'), date: undefined }], ['camp inconnu', { ...partie('x'), camp: 'z' }],
    ['issue inconnue', { ...partie('x'), issue: 'abandon' }], ['coups illisibles', { ...partie('x'), coups: 'e2e5' }],
  ])('%s : écartée, les autres restent', (_, x) => {
    const p = { ...progressionVide(), vraiesParties: [x, partie('b')] } as Progression;
    expect(assainir(p).vraiesParties).toEqual([partie('b')]);
  });
  it('une glissade abîmée est écartée, la partie et ses moments restent', () => {
    const bonne = { de: 0, a: 4, avant: 90, apres: -300, pire: moment };
    const lire = (glissade: unknown) => assainir(avec(partie('a', { moments: [], glissade } as Partial<VraiePartie>))).vraiesParties![0];
    expect(lire(bonne).glissade).toEqual(bonne);
    expect(lire({ ...bonne, pire: undefined }).glissade).toBeDefined();
    for (const g of [null, 'x', { ...bonne, avant: '90' }, { ...bonne, pire: 'x' }, { ...bonne, pire: { ...moment, acceptes: ['e2e6'] } }]) {
      expect(lire(g)).not.toHaveProperty('glissade');
      expect(lire(g).moments).toEqual([]);
    }
  });
  it('des moments abîmés s’analysent de nouveau', () => {
    const p = avec(partie('a', { moments: [{ ...moment, acceptes: ['e2e6'] }] }));
    expect(assainir(p).vraiesParties![0].moments).toBeUndefined();
  });
});
