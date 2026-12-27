import { describe, expect, it } from 'vitest';
import type { Catalogue, IdEtape, Module } from '../../src/contenu/types';
import {
  enregistrerExercice,
  enregistrerTentative,
  marquerRappelVu,
  etatEtape,
  etatExamen,
  etatModule,
  etatNiveau,
  prochaineEtape,
  progressionVide,
} from '../../src/progression/verrou';
import { basculerRepertoire } from '../../src/progression/verrou';

const T = new Date('2026-12-05T10:00:00Z');
const qcm = { type: 'qcm' as const, id: 'x', questionHtml: '', choix: [], reponse: 'a' };

function mod(id: string, niveau: number, ordre: number, etapes: IdEtape[] = ['theorie', 'exercices', 'evaluation']): Module {
  return { id, niveau, ordre, titre: id, bonus: [], aRetenir: [], etapes: etapes.map((e) => ({ id: e, titre: e, blocs: [qcm] })) };
}

function catalogue(modA = mod('A', 0, 1)): Catalogue {
  return {
    glossaire: {},
    niveaux: [
      { numero: 0, titre: 'N0', modules: [modA, mod('B', 0, 2)], examen: { niveau: 0, titre: 'E0', blocs: [qcm] } },
      { numero: 1, titre: 'N1', modules: [mod('C', 1, 1)], examen: { niveau: 1, titre: 'E1', blocs: [qcm] } },
    ],
  };
}

const valider = (p: ReturnType<typeof progressionVide>, moduleId: string, etape: IdEtape) =>
  enregistrerTentative(p, { moduleId, etape }, 1, T);

describe('verrou', () => {
  it('niveau en ordre libre : tous ses modules s’ouvrent avec le niveau, chacun garde son état', () => {
    const c = catalogue();
    c.niveaux[1] = { ...c.niveaux[1], ordreLibre: true, modules: [mod('C', 1, 1), mod('D', 1, 2), mod('E', 1, 3)] };
    let p = progressionVide();
    expect(['C', 'D', 'E'].map((m) => etatModule(c, p, m))).toEqual(['ouvert', 'ouvert', 'ouvert']);
    expect(etatEtape(c, p, 'E', 'theorie')).toBe('ouvert');
    expect(etatEtape(c, p, 'E', 'exercices')).toBe('verrouille');
    p = valider(p, 'D', 'evaluation');
    expect(['C', 'D', 'E'].map((m) => etatModule(c, p, m))).toEqual(['ouvert', 'valide', 'ouvert']);
    // Le niveau 0, sans ordre libre, garde l'ouverture un par un.
    expect(etatModule(c, progressionVide(), 'B')).toBe('verrouille');
  });

  it('au départ seul A/theorie est ouvert', () => {
    const c = catalogue();
    const p = progressionVide();
    expect(etatEtape(c, p, 'A', 'theorie')).toBe('ouvert');
    expect(etatEtape(c, p, 'A', 'exercices')).toBe('verrouille');
    expect(etatModule(c, p, 'B')).toBe('verrouille');
    expect(etatNiveau(c, p, 0)).toBe('ouvert');
    expect(etatExamen(c, p, 0)).toBe('ouvert');
  });

  it('tous les niveaux sont ouverts dès le départ, chacun garde l’ordre de ses modules', () => {
    const c = catalogue();
    c.niveaux[1] = { ...c.niveaux[1], modules: [mod('C', 1, 1), mod('D', 1, 2)] };
    const p = progressionVide();
    expect(etatNiveau(c, p, 1)).toBe('ouvert');
    expect(etatExamen(c, p, 1)).toBe('ouvert');
    expect(etatModule(c, p, 'C')).toBe('ouvert');
    expect(etatEtape(c, p, 'C', 'theorie')).toBe('ouvert');
    expect(etatModule(c, p, 'D')).toBe('verrouille');
    // Le parcours conseillé commence toujours au niveau 0.
    expect(prochaineEtape(c, p)).toEqual({ moduleId: 'A', etape: 'theorie' });
  });

  it('valider A/theorie ouvre A/exercices', () => {
    const p = valider(progressionVide(), 'A', 'theorie');
    expect(etatEtape(catalogue(), p, 'A', 'theorie')).toBe('valide');
    expect(etatEtape(catalogue(), p, 'A', 'exercices')).toBe('ouvert');
  });

  it('l\'évaluation d\'un module ouvert est accessible directement', () => {
    expect(etatEtape(catalogue(), progressionVide(), 'A', 'evaluation')).toBe('ouvert');
    expect(etatEtape(catalogue(), progressionVide(), 'B', 'evaluation')).toBe('verrouille');
  });

  it('réussir A/evaluation valide A et ouvre B', () => {
    const p = enregistrerTentative(progressionVide(), { moduleId: 'A', etape: 'evaluation' }, 0.8, T);
    expect(etatModule(catalogue(), p, 'A')).toBe('valide');
    expect(etatModule(catalogue(), p, 'B')).toBe('ouvert');
    expect(etatEtape(catalogue(), p, 'B', 'theorie')).toBe('ouvert');
  });

  it('échouer (0.79) ne valide pas, l\'étape reste ouverte', () => {
    const p = enregistrerTentative(progressionVide(), { moduleId: 'A', etape: 'evaluation' }, 0.79, T);
    expect(etatEtape(catalogue(), p, 'A', 'evaluation')).toBe('ouvert');
    expect(etatModule(catalogue(), p, 'A')).toBe('ouvert');
    expect(p.etapes['A/evaluation']).toEqual({ validee: false, meilleurScore: 0.79, tentatives: 1, derniere: T.toISOString() });
  });

  it('réussir l\'examen 0 valide A et B', () => {
    const p = enregistrerTentative(progressionVide(), { niveau: 0 }, 1, T);
    expect(etatModule(catalogue(), p, 'A')).toBe('valide');
    expect(etatModule(catalogue(), p, 'B')).toBe('valide');
    expect(etatNiveau(catalogue(), p, 0)).toBe('valide');
    expect(etatNiveau(catalogue(), p, 1)).toBe('ouvert');
    expect(etatModule(catalogue(), p, 'C')).toBe('ouvert');
    expect(etatExamen(catalogue(), p, 1)).toBe('ouvert');
  });

  it('les étapes d\'un module validé par l\'examen sont toutes accessibles', () => {
    const p = enregistrerTentative(progressionVide(), { niveau: 0 }, 1, T);
    expect(etatEtape(catalogue(), p, 'B', 'exercices')).toBe('valide');
  });

  it('une étape ajoutée au contenu ne dévalide pas un module validé', () => {
    const p = valider(progressionVide(), 'A', 'evaluation');
    const c = catalogue(mod('A', 0, 1, ['theorie', 'exercices', 'pieges', 'evaluation']));
    expect(etatModule(c, p, 'A')).toBe('valide');
    expect(etatModule(c, p, 'B')).toBe('ouvert');
  });

  it('une clé inconnue est ignorée', () => {
    const p = valider(progressionVide(), 'Z', 'theorie');
    expect(() => prochaineEtape(catalogue(), p)).not.toThrow();
    expect(etatEtape(catalogue(), p, 'A', 'theorie')).toBe('ouvert');
  });

  it('un échec après une réussite ne dévalide pas', () => {
    let p = valider(progressionVide(), 'A', 'theorie');
    p = enregistrerTentative(p, { moduleId: 'A', etape: 'theorie' }, 0.2, T);
    expect(p.etapes['A/theorie']).toMatchObject({ validee: true, meilleurScore: 1, tentatives: 2 });
  });

  it('une étape de leçon est validée dès qu’elle est finie ; l’Évaluation et l’examen gardent leur seuil', () => {
    let p = enregistrerTentative(progressionVide(), { moduleId: 'A', etape: 'theorie' }, 0, T);
    expect(p.etapes['A/theorie']).toMatchObject({ validee: true, meilleurScore: 0 });
    p = enregistrerTentative(p, { moduleId: 'A', etape: 'evaluation' }, 0.5, T);
    expect(p.etapes['A/evaluation'].validee).toBe(false);
    p = enregistrerTentative(p, { niveau: 0 }, 0.5, T);
    expect(p.examens['0'].validee).toBe(false);
  });

  it('enregistrerTentative est immuable et met à jour majLe', () => {
    const p0 = progressionVide();
    const p1 = valider(p0, 'A', 'theorie');
    expect(p0.etapes).toEqual({});
    expect(p1.majLe).toBe(T.toISOString());
  });

  it('prochaineEtape suit le parcours puis propose l\'examen', () => {
    const c = catalogue();
    let p = progressionVide();
    expect(prochaineEtape(c, p)).toEqual({ moduleId: 'A', etape: 'theorie' });
    p = valider(p, 'A', 'theorie');
    expect(prochaineEtape(c, p)).toEqual({ moduleId: 'A', etape: 'exercices' });
    p = valider(p, 'A', 'evaluation');
    p = valider(p, 'B', 'evaluation');
    expect(prochaineEtape(c, p)).toEqual({ examen: 0 });
    p = enregistrerTentative(p, { niveau: 0 }, 1, T);
    expect(prochaineEtape(c, p)).toEqual({ moduleId: 'C', etape: 'theorie' });
    p = valider(p, 'C', 'evaluation');
    p = enregistrerTentative(p, { niveau: 1 }, 1, T);
    expect(prochaineEtape(c, p)).toBeNull();
  });

  it('prochaineEtape part du niveau de départ, puis revient aux niveaux d’avant', () => {
    const c = catalogue();
    let p: ReturnType<typeof progressionVide> = { ...progressionVide(), depart: { date: 'd', porte: 'regles' } };
    expect(prochaineEtape(c, p)).toEqual({ moduleId: 'C', etape: 'theorie' });
    p = enregistrerTentative(p, { niveau: 1 }, 1, T);
    expect(prochaineEtape(c, p)).toEqual({ moduleId: 'A', etape: 'theorie' });
  });

  it('niveau en construction (sans examen) : le parcours s\'arrête après son dernier module', () => {
    const c = catalogue();
    delete c.niveaux[1].examen;
    c.niveaux[1].enConstruction = true;
    let p = valider(progressionVide(), 'A', 'evaluation');
    p = valider(p, 'B', 'evaluation');
    p = enregistrerTentative(p, { niveau: 0 }, 1, T);
    expect(prochaineEtape(c, p)).toEqual({ moduleId: 'C', etape: 'theorie' });
    p = valider(p, 'C', 'evaluation');
    expect(prochaineEtape(c, p)).toBeNull();
    expect(etatNiveau(c, p, 1)).toBe('ouvert');
    expect(etatExamen(c, p, 1)).toBe('verrouille');
  });
});

describe('résultats par exercice et rappels vus', () => {
  const T2 = new Date('2026-12-06T10:00:00Z');
  const ancienne = () => {
    const p = progressionVide() as Partial<ReturnType<typeof progressionVide>>;
    delete p.exercices;
    delete p.rappelsVus;
    return p as ReturnType<typeof progressionVide>;
  };

  it('enregistrerExercice remplace le résultat précédent', () => {
    let p = enregistrerExercice(progressionVide(), 'm/evaluation/0', true, T);
    p = enregistrerExercice(p, 'm/evaluation/0', false, T2);
    expect(p.exercices).toEqual({ 'm/evaluation/0': { reussi: false, derniere: T2.toISOString(), palier: 0 } });
    expect(p.majLe).toBe(T2.toISOString());
  });

  it("marquerRappelVu n'ajoute pas de doublon", () => {
    let p = marquerRappelVu(progressionVide(), 'n1-pion', T);
    p = marquerRappelVu(p, 'n1-pion', T2);
    expect(p.rappelsVus).toEqual(['n1-pion']);
    expect(p.majLe).toBe(T2.toISOString());
  });

  it('les deux fonctions acceptent une progression sans ces champs', () => {
    expect(enregistrerExercice(ancienne(), 'x', true, T).exercices).toEqual({ x: { reussi: true, derniere: T.toISOString(), palier: 1 } });
    expect(marquerRappelVu(ancienne(), 'm', T).rappelsVus).toEqual(['m']);
  });
});

describe('basculerRepertoire', () => {
  const T = new Date('2026-12-07T10:00:00Z');
  it('ajoute puis retire une ouverture, et date la modification', () => {
    const avec = basculerRepertoire(progressionVide(), 'n2-italienne', T);
    expect(avec.repertoire).toEqual(['n2-italienne']);
    expect(avec.majLe).toBe(T.toISOString());
    expect(avec.repertoireMajLe).toBe(T.toISOString());
    expect(basculerRepertoire(avec, 'n2-italienne', T).repertoire).toEqual([]);
  });
});

describe('répétition espacée', () => {
  const J = (j: number) => new Date(T.getTime() + j * 86_400_000);
  const palier = (p: ReturnType<typeof progressionVide>) => p.exercices!.x.palier;

  it('une réussite arrivée à échéance fait monter d’un palier', () => {
    let p = enregistrerExercice(progressionVide(), 'x', true, T);
    expect(palier(p)).toBe(1);
    p = enregistrerExercice(p, 'x', true, J(3)); // palier 1 : 3 jours
    expect(palier(p)).toBe(2);
    p = enregistrerExercice(p, 'x', true, J(10)); // palier 2 : 7 jours
    expect(palier(p)).toBe(3);
  });

  it('une réussite avant l’échéance ne change rien', () => {
    const p = enregistrerExercice(progressionVide(), 'x', true, T);
    const q = enregistrerExercice(p, 'x', true, J(1));
    expect(q.exercices).toEqual(p.exercices);
  });

  it('un échec ramène au palier 0, puis une réussite au palier 1', () => {
    let p = enregistrerExercice(progressionVide(), 'x', true, T);
    p = enregistrerExercice(p, 'x', false, J(1));
    expect(palier(p)).toBe(0);
    p = enregistrerExercice(p, 'x', true, J(1));
    expect(palier(p)).toBe(1);
  });

  it('un ancien résultat sans palier compte comme palier 1 (réussi) ou 0 (raté)', () => {
    const p = { ...progressionVide(), exercices: { x: { reussi: true, derniere: T.toISOString() } } };
    expect(palier(enregistrerExercice(p, 'x', true, J(4)))).toBe(2);
  });

  it('une réussite tardive compte pour tout le temps écoulé', () => {
    const p = enregistrerExercice(progressionVide(), 'x', true, T);
    expect(palier(enregistrerExercice(p, 'x', true, J(20)))).toBe(3); // 20 jours de mémoire : prochain retour dans 21
    expect(palier(enregistrerExercice(p, 'x', true, J(33)))).toBe(4); // dans 60
    const rate = enregistrerExercice(p, 'x', false, J(1));
    expect(palier(enregistrerExercice(rate, 'x', true, J(90)))).toBe(1); // raté : le temps passé ne prouve rien
  });

  it('un exercice raté un jour garde sa marque ; réussi d’emblée, il n’en a pas', () => {
    let p = enregistrerExercice(progressionVide(), 'x', true, T);
    expect(p.exercices!.x.rate).toBeUndefined();
    p = enregistrerExercice(p, 'x', false, J(1));
    p = enregistrerExercice(p, 'x', true, J(1));
    p = enregistrerExercice(p, 'x', true, J(5));
    expect(p.exercices!.x).toMatchObject({ palier: 2, rate: true });
  });

  it('marque les exercices faits dans la Révision, et eux seuls', () => {
    const p = enregistrerExercice(progressionVide(), 'x', true, T);
    expect(enregistrerExercice(p, 'x', true, J(4), true).exercices!.x.revu).toBe(true);
    expect(enregistrerExercice(p, 'x', false, J(4), true).exercices!.x.revu).toBe(true);
    expect(enregistrerExercice(p, 'x', false, J(4)).exercices!.x.revu).toBeUndefined();
  });

  it('le palier plafonne à 5', () => {
    const p = { ...progressionVide(), exercices: { x: { reussi: true, derniere: T.toISOString(), palier: 5 } } };
    expect(palier(enregistrerExercice(p, 'x', true, J(200)))).toBe(5);
  });
});
