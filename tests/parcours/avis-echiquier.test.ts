import { describe, expect, it } from 'vitest';
import type { Catalogue, IdEtape, Module } from '../../src/contenu/types';
import { avisEchiquier, MODULE_ECHIQUIER } from '../../src/parcours/avis-echiquier';
import { enregistrerTentative, progressionVide } from '../../src/progression/verrou';

const T = new Date('2026-12-24T10:00:00Z');
const qcm = { type: 'qcm' as const, id: 'x', questionHtml: '', choix: [], reponse: 'a' };
const mod = (id: string, niveau: number, ordre: number): Module => ({
  id, niveau, ordre, titre: id, bonus: [], aRetenir: [],
  etapes: (['theorie', 'evaluation'] as IdEtape[]).map((e) => ({ id: e, titre: e, blocs: [qcm] })),
});
const catalogue = (): Catalogue => ({
  glossaire: {},
  niveaux: [
    { numero: 0, titre: 'Fondations', modules: [mod(MODULE_ECHIQUIER, 0, 1), mod('n0-deplacements', 0, 2)], examen: { niveau: 0, titre: 'E0', blocs: [qcm] } },
    { numero: 1, titre: 'Les pièces', modules: [mod('n1-pion', 1, 1)] },
    { numero: 2, titre: 'Les ouvertures', modules: [mod('n2-centre', 2, 1)], ordreLibre: true },
  ],
});

describe('avis aux débutants : l’échiquier avant le niveau 2', () => {
  it('s’affiche tant que le module « L’échiquier » n’est pas validé', () => {
    expect(avisEchiquier(catalogue(), progressionVide())).toBe(true);
  });

  it('disparaît une fois l’évaluation du module validée', () => {
    const p = enregistrerTentative(progressionVide(), { moduleId: MODULE_ECHIQUIER, etape: 'evaluation' }, 1, T);
    expect(avisEchiquier(catalogue(), p)).toBe(false);
  });

  it('disparaît si l’examen du niveau 0 est validé (test de positionnement compris)', () => {
    const p = { ...progressionVide(), examens: { '0': { validee: true, meilleurScore: 1, tentatives: 1, derniere: T.toISOString() } } };
    expect(avisEchiquier(catalogue(), p)).toBe(false);
  });

  it('ne s’affiche pas sans module « L’échiquier » ni sans niveau 2', () => {
    const sansModule = catalogue();
    sansModule.niveaux[0] = { ...sansModule.niveaux[0], modules: [mod('n0-deplacements', 0, 1)] };
    expect(avisEchiquier(sansModule, progressionVide())).toBe(false);
    const sansNiveau2 = catalogue();
    sansNiveau2.niveaux = sansNiveau2.niveaux.slice(0, 2);
    expect(avisEchiquier(sansNiveau2, progressionVide())).toBe(false);
  });

  it('le catalogue réel a bien ce module en tête du niveau 0', async () => {
    const { readFileSync } = await import('node:fs');
    expect(readFileSync('contenu/niveau-0/01-echiquier.md', 'utf8')).toContain(`id: ${MODULE_ECHIQUIER}`);
  });
});
