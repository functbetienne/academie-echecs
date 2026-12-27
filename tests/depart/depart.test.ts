import { describe, expect, it } from 'vitest';
import { aCommence, choisirPorte, departBienForme, niveauDeDepart } from '../../src/depart/depart';
import { enregistrerExercice, enregistrerTentative, marquerRappelVu, progressionVide } from '../../src/progression/verrou';

const T = new Date('2026-12-27T10:00:00Z');
const vide = progressionVide();

describe('a déjà commencé', () => {
  it('non : progression vide, présentation vue, rappel ouvert, simple passage', () => {
    expect(aCommence(vide)).toBe(false);
    expect(aCommence({ ...marquerRappelVu(vide, 'a', T), presentationVue: T.toISOString(), tempsParJour: { '2026-12-27': 300 } })).toBe(false);
  });

  it('oui : porte choisie, test fini, étape, examen, exercice ou partie', () => {
    expect(aCommence(choisirPorte(vide, 'accueil', T))).toBe(true);
    expect(aCommence({ ...vide, positionnement: { date: 'd', niveauxValides: [] } })).toBe(true);
    expect(aCommence(enregistrerTentative(vide, { moduleId: 'a', etape: 'histoire' }, 1, T))).toBe(true);
    expect(aCommence(enregistrerTentative(vide, { niveau: 0 }, 0.5, T))).toBe(true);
    expect(aCommence(enregistrerExercice(vide, 'x', false, T))).toBe(true);
    expect(aCommence({ ...vide, parties: [{ id: 'a', debut: 'd', maj: 'd', camp: 'w', niveau: 1, coups: '' }] })).toBe(true);
    expect(aCommence({ ...vide, vraiesParties: [{ id: 'a', date: 'd', cree: 'd', maj: 'd', camp: 'w', coups: '', issue: 'nulle' }] })).toBe(true);
  });
});

describe('porte et niveau de départ', () => {
  it('choisir une porte date la progression sans modifier l’ancienne', () => {
    const p = choisirPorte(vide, 'regles', T);
    expect(p.depart).toEqual({ date: T.toISOString(), porte: 'regles' });
    expect(p.majLe).toBe(T.toISOString());
    expect(vide.depart).toBeUndefined();
  });

  it('un test en cours survit à un retour par la même porte, pas à une autre', () => {
    const test = { niveau: 1, questions: ['a'], reponses: [] };
    const p = { ...vide, depart: { date: 'd', porte: 'joue' as const, test } };
    expect(choisirPorte(p, 'joue', T).depart?.test).toEqual(test);
    expect(choisirPorte(p, 'decouvre', T).depart?.test).toBeUndefined();
  });

  it('niveau de départ : la porte, puis le résultat du test', () => {
    expect(niveauDeDepart(vide)).toBe(0);
    expect(niveauDeDepart(choisirPorte(vide, 'decouvre', T))).toBe(0);
    expect(niveauDeDepart(choisirPorte(vide, 'accueil', T))).toBe(0);
    expect(niveauDeDepart(choisirPorte(vide, 'regles', T))).toBe(1);
    const joue = choisirPorte(vide, 'joue', T);
    expect(niveauDeDepart({ ...joue, positionnement: { date: 'd', niveauxValides: [] } })).toBe(1);
    expect(niveauDeDepart({ ...joue, positionnement: { date: 'd', niveauxValides: [0, 1, 2] } })).toBe(3);
  });
});

describe('départ abîmé', () => {
  it('garde un départ sain, écarte le reste, et le test seul s’il est abîmé', () => {
    const test = { niveau: 1, questions: ['a', 'b'], reponses: [true] };
    const sain = { date: 'd', porte: 'joue', test };
    expect(departBienForme(sain)).toEqual(sain);
    for (const x of [null, 'x', {}, { date: 1, porte: 'joue' }, { date: 'd', porte: 'autre' }]) expect(departBienForme(x)).toBeUndefined();
    for (const t of [null, { ...test, niveau: '1' }, { ...test, questions: 'a' }, { ...test, questions: [1] }, { ...test, reponses: ['oui'] }])
      expect(departBienForme({ ...sain, test: t })).toEqual({ date: 'd', porte: 'joue' });
  });
});
