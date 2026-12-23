import { describe, expect, it } from 'vitest';
import {
  SANS_FAUTE_REQUIS,
  annonceLigne,
  avancement,
  bilan,
  demarrerSerie,
  enregistrerPassage,
  prochaine,
} from '../../src/repertoire/repetitions';

const a = { id: 'a', marquee: true };
const b = { id: 'b', marquee: false };
const c = { id: 'c', marquee: false };

describe('demarrerSerie', () => {
  it('toutes : garde l’ordre proposé', () => {
    const e = demarrerSerie('toutes', [a, b, c], 'b')!;
    expect(e.file).toEqual(['a', 'b', 'c']);
    expect(e.total).toBe(3);
  });
  it('etoiles : ne garde que les ★, ou null s’il n’y en a pas', () => {
    const e = demarrerSerie('etoiles', [a, b, { id: 'c', marquee: true }], 'b')!;
    expect(e.file).toEqual(['a', 'c']);
    expect(demarrerSerie('etoiles', [b, c], 'b')).toBeNull();
  });
  it('une : seulement l’ouverture choisie', () => {
    const e = demarrerSerie('une', [a, b], 'b')!;
    expect(e.file).toEqual(['b']);
    expect(e.total).toBe(1);
  });
});

describe('série toutes', () => {
  it('une faute remet la ligne en fin de file, comptée une seule fois pour l’espacement', () => {
    const e0 = demarrerSerie('toutes', [a, b, c], 'a')!;
    const r1 = enregistrerPassage(e0, 'a', false);
    expect(r1.compteEspacement).toBe(true);
    expect(r1.etat.file).toEqual(['b', 'c', 'a']);
    const r2 = enregistrerPassage(r1.etat, 'b', true);
    const r3 = enregistrerPassage(r2.etat, 'c', true);
    const r4 = enregistrerPassage(r3.etat, 'a', true);
    expect(r4.compteEspacement).toBe(false);
    expect(r4.etat.file).toEqual([]);
    const bi = bilan(r4.etat);
    expect(bi.plusieurs).toEqual([{ id: 'a', passages: 2 }]);
    expect(bi.duPremierCoup).toEqual(['b', 'c']);
  });
  it('avancement et fin', () => {
    let e = demarrerSerie('toutes', [a, b, c], 'a')!;
    expect(avancement(e)).toBe('0 sur 3');
    e = enregistrerPassage(e, 'a', true).etat;
    expect(avancement(e)).toBe('1 sur 3');
    e = enregistrerPassage(e, 'b', true).etat;
    e = enregistrerPassage(e, 'c', true).etat;
    expect(prochaine(e)).toBeNull();
    expect(avancement(e)).toBe('3 sur 3');
  });
});

describe('série une', () => {
  it('trois passages sans faute terminent la série', () => {
    expect(SANS_FAUTE_REQUIS).toBe(3);
    let e = demarrerSerie('une', [a, b], 'b')!;
    expect(avancement(e)).toBe('○○○');
    const premiere = enregistrerPassage(e, 'b', true);
    expect(premiere.compteEspacement).toBe(true);
    e = premiere.etat;
    expect(avancement(e)).toBe('✓○○');
    const deuxieme = enregistrerPassage(e, 'b', true);
    expect(deuxieme.compteEspacement).toBe(false);
    e = enregistrerPassage(deuxieme.etat, 'b', true).etat;
    expect(prochaine(e)).toBeNull();
    expect(avancement(e)).toBe('✓✓✓');
  });
  it('une faute remet la série d’enchaînés à zéro et continue', () => {
    let e = demarrerSerie('une', [a, b], 'b')!;
    e = enregistrerPassage(e, 'b', true).etat;
    e = enregistrerPassage(e, 'b', false).etat;
    expect(e.enchaines).toBe(0);
    expect(avancement(e)).toBe('○○○');
    expect(prochaine(e)).toBe('b');
  });
});

describe('série une : faute tardive', () => {
  it('une faute au 3e passage remet tout à zéro sans compter pour l’espacement', () => {
    let e = demarrerSerie('une', [a, b], 'b')!;
    e = enregistrerPassage(e, 'b', true).etat;
    e = enregistrerPassage(e, 'b', true).etat;
    const troisieme = enregistrerPassage(e, 'b', false);
    expect(troisieme.etat.enchaines).toBe(0);
    expect(avancement(troisieme.etat)).toBe('○○○');
    expect(prochaine(troisieme.etat)).toBe('b');
    expect(troisieme.compteEspacement).toBe(false);
  });
});

describe('série toutes : deux fautes puis réussite', () => {
  it('trois passages, seul le premier compte pour l’espacement', () => {
    let e = demarrerSerie('toutes', [a], 'a')!;
    const comptes: boolean[] = [];
    for (const reussi of [false, false, true]) {
      const r = enregistrerPassage(e, 'a', reussi);
      comptes.push(r.compteEspacement);
      e = r.etat;
    }
    expect(comptes).toEqual([true, false, false]);
    expect(e.passages.a).toBe(3);
    expect(prochaine(e)).toBeNull();
    expect(bilan(e)).toEqual({ duPremierCoup: [], plusieurs: [{ id: 'a', passages: 3 }] });
  });
});

describe('pureté', () => {
  it('enregistrerPassage ne modifie pas un état « une »', () => {
    const e = enregistrerPassage(demarrerSerie('une', [a, b], 'b')!, 'b', true).etat;
    const copie = structuredClone(e);
    enregistrerPassage(e, 'b', false);
    enregistrerPassage(e, 'b', true);
    expect(e).toEqual(copie);
  });

  it('enregistrerPassage ne modifie pas son argument', () => {
    const e = demarrerSerie('toutes', [a, b, c], 'a')!;
    const copie = structuredClone(e);
    enregistrerPassage(e, 'a', false);
    enregistrerPassage(e, 'a', true);
    expect(e).toEqual(copie);
  });
});

describe('annonceLigne', () => {
  const titre = (id: string) => id.toUpperCase();
  it('toutes : numérote les ouvertures commencées, « Reprise » pour un nouveau passage', () => {
    let e = demarrerSerie('toutes', [a, b, c], 'a')!;
    expect(annonceLigne(e, 'a', titre)).toBe('Ligne 1 sur 3 : A');
    e = enregistrerPassage(e, 'a', false).etat;
    expect(annonceLigne(e, 'b', titre)).toBe('Ligne 2 sur 3 : B');
    e = enregistrerPassage(e, 'b', true).etat;
    e = enregistrerPassage(e, 'c', true).etat;
    expect(annonceLigne(e, 'a', titre)).toBe('Reprise : A');
  });
  it('une : numérote les récitations', () => {
    let e = demarrerSerie('une', [a, b], 'b')!;
    expect(annonceLigne(e, 'b', titre)).toBe('Récitation 1 : B');
    e = enregistrerPassage(e, 'b', true).etat;
    expect(annonceLigne(e, 'b', titre)).toBe('Récitation 2 : B');
  });
});
