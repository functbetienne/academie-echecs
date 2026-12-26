import { describe, expect, it } from 'vitest';
import type { Catalogue, IdEtape, Module, Niveau } from '../../src/contenu/types';
import { groupesDe, libelleProchaine, niveauDe, prochaineDuNiveau, resumeNiveau, retourVers, suiteApres } from '../../src/parcours/parcours';
import type { Progression } from '../../src/progression/types';
import { enregistrerTentative, progressionVide } from '../../src/progression/verrou';

const T = new Date('2026-12-25T10:00:00Z');
const qcm = { type: 'qcm' as const, id: 'x', questionHtml: '', choix: [], reponse: 'a' };
const mod = (id: string, niveau: number, ordre: number): Module => ({
  id, niveau, ordre, titre: `Module ${id}`, bonus: [], aRetenir: [],
  etapes: (['theorie', 'exercices', 'evaluation'] as IdEtape[]).map((e) => ({ id: e, titre: `Étape ${e}`, blocs: [qcm] })),
});
const examen = (niveau: number) => ({ niveau, titre: `Examen ${niveau}`, blocs: [qcm] });
const c: Catalogue = {
  glossaire: {},
  niveaux: [
    { numero: 0, titre: 'Fondations', modules: [mod('a', 0, 1), mod('b', 0, 2)], examen: examen(0) },
    { numero: 2, titre: 'Les ouvertures', modules: [mod('c', 2, 1), mod('d', 2, 2)], examen: examen(2), ordreLibre: true },
    { numero: 7, titre: 'En chantier', modules: [mod('e', 7, 1)], enConstruction: true },
  ],
};
const etape = (p: Progression, moduleId: string, e: IdEtape) => enregistrerTentative(p, { moduleId, etape: e }, 1, T);
const passe = (p: Progression, niveau: number) => enregistrerTentative(p, { niveau }, 1, T);
const vide = progressionVide();

describe('resumeNiveau', () => {
  it('à découvrir', () =>
    expect(resumeNiveau(c, vide, 2)).toEqual({ modules: 2, modulesFaits: 0, etapes: 6, etapesFaites: 0, etat: 'a-decouvrir' }));
  it('en cours dès la première étape', () => {
    expect(resumeNiveau(c, etape(vide, 'd', 'theorie'), 2)).toEqual({ modules: 2, modulesFaits: 0, etapes: 6, etapesFaites: 1, etat: 'en-cours' });
    expect(resumeNiveau(c, etape(vide, 'd', 'evaluation'), 2)).toEqual({ modules: 2, modulesFaits: 1, etapes: 6, etapesFaites: 3, etat: 'en-cours' });
  });
  it('terminé par le seul examen : tout compte comme fait', () =>
    expect(resumeNiveau(c, passe(vide, 2), 2)).toEqual({ modules: 2, modulesFaits: 2, etapes: 6, etapesFaites: 6, etat: 'termine' }));
  it('tous les modules validés, pas l’examen : encore en cours', () =>
    expect(resumeNiveau(c, etape(etape(vide, 'c', 'evaluation'), 'd', 'evaluation'), 2).etat).toBe('en-cours'));
});

describe('prochaineDuNiveau', () => {
  it('la première étape à faire du niveau, sans regarder les autres niveaux', () => {
    expect(prochaineDuNiveau(c, vide, 2)).toEqual({ titre: 'Module c — Étape theorie', route: { vue: 'etape', moduleId: 'c', etape: 'theorie' } });
    const p = etape(etape(vide, 'c', 'evaluation'), 'd', 'theorie');
    expect(prochaineDuNiveau(c, p, 2)?.route).toEqual({ vue: 'etape', moduleId: 'd', etape: 'exercices' });
  });
  it('l’examen quand tous les modules sont validés, puis rien', () => {
    const p = etape(etape(vide, 'c', 'evaluation'), 'd', 'evaluation');
    expect(prochaineDuNiveau(c, p, 2)).toEqual({ titre: 'Examen de passage — Les ouvertures', route: { vue: 'examen', niveau: 2 } });
    expect(prochaineDuNiveau(c, passe(vide, 2), 2)).toBeNull();
  });
  it('niveau en construction fini, niveau inconnu : rien', () => {
    expect(prochaineDuNiveau(c, etape(vide, 'e', 'evaluation'), 7)).toBeNull();
    expect(prochaineDuNiveau(c, vide, 99)).toBeNull();
  });
});

it('libelleProchaine suit les niveaux dans l’ordre', () => {
  expect(libelleProchaine(c, vide)?.route).toEqual({ vue: 'etape', moduleId: 'a', etape: 'theorie' });
  expect(libelleProchaine(c, passe(vide, 0))?.route).toEqual({ vue: 'etape', moduleId: 'c', etape: 'theorie' });
});

it('niveauDe : le niveau d’où vient une page', () => {
  expect(niveauDe(c, { vue: 'etape', moduleId: 'd', etape: 'theorie' })).toBe(2);
  expect(niveauDe(c, { vue: 'bonus', moduleId: 'a' })).toBe(0);
  expect(niveauDe(c, { vue: 'rappel', moduleId: 'e' })).toBe(7);
  expect(niveauDe(c, { vue: 'examen', niveau: 2 })).toBe(2);
  expect(niveauDe(c, { vue: 'niveau', niveau: 0 })).toBe(0);
  expect(niveauDe(c, { vue: 'bonus', moduleId: 'inconnu' })).toBeUndefined();
  expect(niveauDe(c, { vue: 'revision' })).toBeUndefined();
});

describe('groupesDe', () => {
  const n = c.niveaux[1];
  const ids = (x: Niveau) => groupesDe(x).map((g) => [g.titre, g.modules.map((m) => m.id)]);
  it('sans groupes : une seule liste sans titre', () => expect(ids(n)).toEqual([[undefined, ['c', 'd']]]));
  it('avec groupes : leur ordre, pas celui du niveau', () =>
    expect(ids({ ...n, groupes: [{ titre: 'Un', modules: ['d'] }, { titre: 'Deux', modules: ['c'] }] })).toEqual([['Un', ['d']], ['Deux', ['c']]]));
});

it('retourVers : les mots du bouton de fin selon la page où il mène', () =>
  expect(['Accueil', 'Bilan', 'Niveau 2'].map(retourVers)).toEqual(['Retour à l’accueil', 'Retour au bilan', 'Retour au niveau 2']));

describe('suiteApres : « Continuer » en fin de leçon', () => {
  it('reste dans le niveau commencé, même si un niveau d’avant n’est pas fini', () =>
    expect(suiteApres(c, etape(vide, 'c', 'theorie'), 2)?.route).toEqual({ vue: 'etape', moduleId: 'c', etape: 'exercices' }));
  it('niveau terminé : la suite du parcours', () =>
    expect(suiteApres(c, passe(vide, 2), 2)?.route).toEqual({ vue: 'etape', moduleId: 'a', etape: 'theorie' }));
});
