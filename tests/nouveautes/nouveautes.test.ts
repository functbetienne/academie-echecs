import { describe, expect, it } from 'vitest';
import { analyserRoute, versHash } from '../../src/app/routeur';
import { arrivee, nonVues, NOUVEAUTES, type Nouveaute } from '../../src/nouveautes/nouveautes';

const n = (id: string, date: string): Nouveaute => ({ id, date, titre: id, texte: id });
const liste = [n('c', '2026-12-27'), n('b', '2026-12-27'), n('a', '2026-12-20')];
const ids = (l: Nouveaute[]) => l.map((x) => x.id);

describe('nonVues', () => {
  it('un habitué qui n’a jamais ouvert la liste : tout est nouveau', () => expect(ids(nonVues(liste, null, undefined))).toEqual(['c', 'b', 'a']));
  it('seulement ce qui est arrivé depuis la dernière ouverture, même le même jour', () => {
    expect(ids(nonVues(liste, 'b', undefined))).toEqual(['c']);
    expect(nonVues(liste, 'c', undefined)).toEqual([]);
  });
  it('rien n’est nouveau pour qui vient d’arriver', () => {
    expect(nonVues(liste, null, '2026-12-27')).toEqual([]);
    expect(ids(nonVues(liste, null, '2026-12-22'))).toEqual(['c', 'b']);
  });
  it('avoir lu une annonce retirée, c’est avoir lu celle qui la remplace', () => {
    const l = [n('d', '2026-12-28'), { ...n('b', '2026-12-27'), remplace: ['c'] }, n('a', '2026-12-20')];
    expect(ids(nonVues(l, 'c', undefined))).toEqual(['d']);
    const publiees = ids(NOUVEAUTES);
    const apres = publiees.slice(0, publiees.indexOf('pseudo'));
    expect(apres).toContain('clavier');
    for (const lu of ['glissade', 'moments-expliques', 'pseudo']) expect(ids(nonVues(NOUVEAUTES, lu, undefined))).toEqual(apres);
  });
  it('une dernière lecture qui n’est plus dans la liste ne compte pas', () => expect(ids(nonVues(liste, 'zz', '2026-12-22'))).toEqual(['c', 'b']));
});

describe('arrivee', () => {
  const depart = { date: '2026-12-28T10:00:00.000Z', porte: 'accueil' as const };
  it('le premier jour de visite, même si la porte a été choisie bien plus tard', () => {
    expect(arrivee({ tempsParJour: { '2026-12-26': 40, '2026-12-24': 300 }, depart })).toBe('2026-12-24');
  });
  it('sinon, le jour du départ ; sinon, inconnu', () => {
    expect(arrivee({ tempsParJour: {}, depart })).toBe('2026-12-28');
    expect(arrivee({ tempsParJour: {} })).toBeUndefined();
  });
});

describe('la liste affichée', () => {
  it('la plus récente d’abord, chaque identifiant une seule fois', () => {
    const dates = NOUVEAUTES.map((x) => x.date);
    expect(dates).toEqual([...dates].sort().reverse());
    expect(new Set(ids(NOUVEAUTES)).size).toBe(NOUVEAUTES.length);
    for (const d of dates) expect(d).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
  it('des textes courts, dans le ton de l’Académie', () => {
    for (const { titre, texte } of NOUVEAUTES) {
      expect(titre.length, titre).toBeLessThanOrEqual(40);
      expect(texte.length, titre).toBeLessThanOrEqual(150);
      expect(titre + texte).not.toMatch(/reine|'/i);
    }
  });
  it('chaque lien mène à une vraie page', () => {
    for (const { lien } of NOUVEAUTES) if (lien) expect(versHash(analyserRoute(lien))).toBe(lien);
  });
});
