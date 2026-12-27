import { describe, expect, it } from 'vitest';
import type { Bloc, BlocExercice, Catalogue, IdEtape, Module } from '../../src/contenu/types';
import { enregistrerExercice, enregistrerTentative, marquerRappelVu, progressionVide } from '../../src/progression/verrou';
import { choisirExercices, destinationApresRappel, exercicesDuRappel, modulePrecedent, rappelAutomatique } from '../../src/rappel/rappel';

const T = new Date('2026-12-06T10:00:00Z');
const qcm = (id: string): BlocExercice => ({ type: 'qcm', id, questionHtml: '', choix: [], reponse: 'a' });
const fiche: Bloc[] = [{ type: 'texte', html: '', position: { fen: '4k3/8/8/8/8/8/8/4K3 w - - 0 1' } }];

function mod(id: string, niveau: number, ordre: number, o: { aRetenir?: Bloc[]; bonus?: BlocExercice[] } = {}): Module {
  const etapes: IdEtape[] = ['theorie', 'exercices', 'evaluation'];
  return {
    id,
    niveau,
    ordre,
    titre: id,
    etapes: etapes.map((e) => ({ id: e, titre: e, blocs: [qcm(`${id}/${e}/0`)] })),
    bonus: o.bonus ?? [],
    aRetenir: o.aRetenir ?? fiche,
  };
}

function catalogue(modules0: Module[] = [mod('A', 0, 1), mod('B', 0, 2)], modules1: Module[] = [mod('C', 1, 1), mod('D', 1, 2)]): Catalogue {
  return {
    glossaire: {},
    niveaux: [
      { numero: 0, titre: '0', modules: modules0, examen: { niveau: 0, titre: 'E0', blocs: [qcm('e0')] } },
      { numero: 1, titre: '1', modules: modules1, examen: { niveau: 1, titre: 'E1', blocs: [qcm('e1')] } },
    ],
  };
}

const valider = (p = progressionVide(), moduleId: string) => enregistrerTentative(p, { moduleId, etape: 'evaluation' }, 1, T);

describe('modulePrecedent', () => {
  const c = catalogue();
  it('premier module du niveau 0 : aucun', () => expect(modulePrecedent(c, 'A')).toBeNull());
  it('module suivant dans le niveau', () => expect(modulePrecedent(c, 'B')?.id).toBe('A'));
  it('premier module du niveau 1 : dernier du niveau 0', () => expect(modulePrecedent(c, 'C')?.id).toBe('B'));
  it('id inconnu : aucun', () => expect(modulePrecedent(c, 'Z')).toBeNull());
});

describe('rappelAutomatique', () => {
  const c = catalogue();
  const pB = valider(progressionVide(), 'A'); // B ouvert
  it('vrai pour un module ouvert dont le rappel n’a pas été vu', () => expect(rappelAutomatique(c, pB, 'B')).toBe(true));
  it('faux si déjà vu', () => expect(rappelAutomatique(c, marquerRappelVu(pB, 'B', T), 'B')).toBe(false));
  it('faux si le module est validé', () => expect(rappelAutomatique(c, valider(pB, 'B'), 'B')).toBe(false));
  it('faux si le précédent n’a pas de fiche', () =>
    expect(rappelAutomatique(catalogue([mod('A', 0, 1, { aRetenir: [] }), mod('B', 0, 2)]), pB, 'B')).toBe(false));
  it('faux si le précédent n’a jamais été travaillé : on ne rappelle pas une leçon jamais lue', () => {
    expect(rappelAutomatique(c, progressionVide(), 'C')).toBe(false);
    expect(rappelAutomatique(c, enregistrerTentative(progressionVide(), { niveau: 0 }, 1, T), 'C')).toBe(false);
    expect(rappelAutomatique(c, enregistrerTentative(progressionVide(), { moduleId: 'B', etape: 'theorie' }, 1, T), 'C')).toBe(true);
  });
  it('faux sans précédent', () => expect(rappelAutomatique(c, progressionVide(), 'A')).toBe(false));
  it('marche sur une progression sans les nouveaux champs', () => {
    const p = { ...pB };
    delete p.rappelsVus;
    delete p.exercices;
    expect(rappelAutomatique(c, p, 'B')).toBe(true);
  });
});

describe('choisirExercices', () => {
  const m = mod('A', 0, 1, { bonus: [qcm('A/bonus/0'), qcm('A/bonus/1')] });
  // Candidats : A/exercices/0, A/evaluation/0, A/bonus/0, A/bonus/1
  const zero = () => 0;

  it('ratés, puis jamais faits, puis réussis', () => {
    let p = enregistrerExercice(progressionVide(), 'A/exercices/0', true, T);
    p = enregistrerExercice(p, 'A/bonus/1', false, T);
    p = enregistrerExercice(p, 'A/evaluation/0', true, T);
    const ids = choisirExercices(m, p, zero, 4).map((b) => b.id);
    expect(ids[0]).toBe('A/bonus/1');
    expect(ids[1]).toBe('A/bonus/0');
    expect(new Set(ids.slice(2))).toEqual(new Set(['A/exercices/0', 'A/evaluation/0']));
  });

  it('au plus n exercices, 3 par défaut', () => {
    expect(choisirExercices(m, progressionVide(), zero)).toHaveLength(3);
    expect(choisirExercices(m, progressionVide(), zero, 2)).toHaveLength(2);
  });

  it('tout ce qu’il y a quand il y en a moins de n', () => {
    expect(choisirExercices(mod('X', 0, 1), progressionVide(), zero, 5)).toHaveLength(2);
  });

  it('ignore les résultats d’exercices qui n’existent plus', () => {
    const p = enregistrerExercice(progressionVide(), 'A/evaluation/99', false, T);
    expect(choisirExercices(m, p, zero, 4).map((b) => b.id)).not.toContain('A/evaluation/99');
  });

  it('ne pioche jamais dans les étapes de leçon', () => {
    const ids = choisirExercices(m, progressionVide(), Math.random, 10).map((b) => b.id);
    expect(ids).not.toContain('A/theorie/0');
    expect(ids).toHaveLength(4);
  });
});

describe('destinationApresRappel', () => {
  const c = catalogue();
  const pB = valider(progressionVide(), 'A');
  it('étape demandée ouverte : elle', () =>
    expect(destinationApresRappel(c, pB, 'B', 'theorie')).toEqual({ vue: 'etape', moduleId: 'B', etape: 'theorie' }));
  it('étape demandée verrouillée : première étape ouverte', () =>
    expect(destinationApresRappel(c, pB, 'B', 'exercices')).toEqual({ vue: 'etape', moduleId: 'B', etape: 'theorie' }));
  it('sans étape demandée : première étape ouverte', () =>
    expect(destinationApresRappel(c, pB, 'B')).toEqual({ vue: 'etape', moduleId: 'B', etape: 'theorie' }));
  it('module validé, sans étape demandée : la page de son niveau (aucune étape ouverte)', () =>
    expect(destinationApresRappel(c, valider(pB, 'B'), 'B')).toEqual({ vue: 'niveau', niveau: c.niveaux.find((n) => n.modules.some((m) => m.id === 'B'))!.numero }));
  it('module validé, étape demandée : elle', () =>
    expect(destinationApresRappel(c, valider(pB, 'B'), 'B', 'exercices')).toEqual({ vue: 'etape', moduleId: 'B', etape: 'exercices' }));
  it('module verrouillé : la carte', () => expect(destinationApresRappel(c, progressionVide(), 'B')).toEqual({ vue: 'carte' }));
});

describe('exercicesDuRappel : le répertoire d’abord', () => {
  const coup = (id: string): BlocExercice => ({ type: 'exercice-coup', id, fen: '4k3/8/8/8/8/8/8/4K3 w - - 0 1', lignes: [['e1e2']], consigneHtml: '', moteur: 'ouverture' });
  const ouverture = mod('O', 0, 1, { bonus: [coup('O/bonus/0'), coup('O/bonus/1'), coup('O/bonus/2'), qcm('O/bonus/3')] });
  const c = catalogue([ouverture, mod('A', 0, 2), mod('B', 0, 3)]);
  const B = c.niveaux[0].modules[2];
  const hasard = () => 0.5;

  it('sans répertoire : seulement les exercices du module précédent', () => {
    expect(exercicesDuRappel(c, B, progressionVide(), hasard).map((b) => b.id)).toEqual(choisirExercices(B, progressionVide(), hasard).map((b) => b.id));
  });

  it('avec un répertoire : deux exercices sur l’échiquier de ces ouvertures, puis le module précédent', () => {
    const p = { ...progressionVide(), repertoire: ['O'] };
    const r = exercicesDuRappel(c, B, p, hasard);
    expect(r.slice(0, 2).every((b) => b.id.startsWith('O/') && b.type === 'exercice-coup')).toBe(true);
    expect(r.slice(2).every((b) => b.id.startsWith('B/'))).toBe(true);
  });

  it('d’abord les exercices ratés du répertoire', () => {
    const p = enregistrerExercice({ ...progressionVide(), repertoire: ['O'] }, 'O/bonus/2', false, T);
    expect(exercicesDuRappel(c, B, p, hasard)[0].id).toBe('O/bonus/2');
  });

  it('pas de doublon si le module précédent est lui-même au répertoire', () => {
    const p = { ...progressionVide(), repertoire: ['B'] };
    const ids = exercicesDuRappel(c, B, p, hasard).map((b) => b.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
