/**
 * Couverture du vrai contenu (plan 3) : structure et volume minimal de chaque module.
 * Chaque nouveau module est d'abord ajouté à ATTENDUS (le test échoue), puis rédigé.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { appliquerCouts } from '../../scripts/moteur/plans';
import { construire } from '../../scripts/contenu/construire';
import { atteint } from '../../src/plans/theme';
import { estExercice, ORDRE_ETAPES, type Bloc } from '../../src/contenu/types';

const ATTENDUS: Record<number, string[]> = {
  0: ['n0-echiquier', 'n0-deplacements', 'n0-regles-speciales', 'n0-echec-mat', 'n0-mats-elementaires'],
  1: ['n1-pion', 'n1-cavalier', 'n1-fou', 'n1-tour', 'n1-dame', 'n1-roi'],
  // Livré par parties (spec 2026-12-07) : partie A, les principes ; partie B, les ouvertures ouvertes ; partie C, les semi-ouvertes.
  2: ['n2-centre', 'n2-developpement', 'n2-pions-ouverture', 'n2-pieces-mineures', 'n2-dame-tours', 'n2-roi-f7',
    'n2-italienne', 'n2-deux-cavaliers', 'n2-espagnole', 'n2-ecossaise', 'n2-gambit-roi', 'n2-viennoise', 'n2-petrov-philidor',
    'n2-sicilienne', 'n2-francaise', 'n2-caro-kann', 'n2-scandinave', 'n2-pirc-moderne', 'n2-alekhine',
    // Avancé de la partie G : choisir ses ouvertures et les marquer (révisées en priorité dans le Rappel).
    'n2-repertoire', 'n2-gambit-dame-refuse', 'n2-gambit-dame-accepte', 'n2-slave', 'n2-londres', 'n2-nimzo-indienne', 'n2-est-indienne', 'n2-grunfeld', 'n2-hollandaise', 'n2-benoni', 'n2-anglaise', 'n2-reti', 'n2-pieges-celebres'],
  3: ['n3-elements', 'n3-plan', 'n3-bon-mauvais-fou', 'n3-fou-cavalier', 'n3-paire-fous',
    'n3-avant-poste', 'n3-colonne-ouverte', 'n3-septieme-rangee', 'n3-dame', 'n3-roi-milieu',
    'n3-pion-isole', 'n3-pions-pendants', 'n3-pions-doubles', 'n3-pion-arriere',
    'n3-chaine', 'n3-majorite', 'n3-pion-passe', 'n3-structures-types',
    'n3-roques-opposes', 'n3-roques-meme-cote', 'n3-attaque-minorite', 'n3-jeu-aile',
    'n3-prophylaxie', 'n3-echanges', 'n3-initiative', 'n3-convertir'],
  4: ['n4-coups-forcants'],
};
const NB_MODULES: Record<number, number> = { 0: 5, 1: 6, 2: 32, 3: 26, 4: 12 };
const EXAMEN_MIN: Record<number, number> = { 0: 20, 1: 24, 2: 64, 3: 52 };

const catalogue = construire('contenu');
const niveau = (n: number) => catalogue.niveaux.find((x) => x.numero === n);
const modules = () => catalogue.niveaux.flatMap((n) => n.modules);
const exercices = (blocs: Bloc[]) => blocs.filter(estExercice);
const coupsMoteur = (blocs: Bloc[]) => blocs.filter((b) => b.type === 'exercice-coup' && !b.moteur);
const coups = (blocs: Bloc[]) => blocs.filter((b): b is Extract<Bloc, { type: 'exercice-coup' }> => b.type === 'exercice-coup' && !b.moteur);
/** Une position = placement des pièces + trait. */
const cle = (fen: string) => fen.split(' ').slice(0, 2).join(' ');
const fens = (blocs: Bloc[]) =>
  blocs.flatMap((b) =>
    b.type === 'exercice-coup' ? [b.fen] : b.type === 'ligne' ? [b.fen, ...b.coups.map((c) => c.fenApres)] : (b.type === 'texte' || b.type === 'qcm') && b.position ? [b.position.fen] : [],
  );
const qcmSansExplication = (blocs: Bloc[]) => blocs.filter((b) => b.type === 'qcm' && !b.explicationHtml);

/** Longueur visible d'un choix de QCM (sans balises ni entités). */
const longueur = (html: string) => html.replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, 'x').trim().length;
/** Les QCM dont la bonne réponse est, seule, le choix le plus long : un indice que l'élève apprend vite à exploiter. */
const reponsesLesPlusLongues = (blocs: Bloc[]) => {
  const q = blocs.filter((b): b is Extract<Bloc, { type: 'qcm' }> => b.type === 'qcm');
  const juste = (b: (typeof q)[number]) => longueur(b.choix.find((c) => c.id === b.reponse)!.html);
  const trahis = q.filter((b) => b.choix.every((c) => c.id === b.reponse || longueur(c.html) < juste(b)));
  // L'excès inverse (la bonne réponse toujours la plus courte) serait un indice tout aussi exploitable.
  const courtes = q.filter((b) => b.choix.every((c) => c.id === b.reponse || longueur(c.html) > juste(b)));
  return { total: q.length, trahis: trahis.length, courtes: courtes.length };
};
const tousLesBlocs = (m: { etapes: { blocs: Bloc[] }[]; bonus: Bloc[] }) => [...m.etapes.flatMap((e) => e.blocs), ...m.bonus];

describe('contenu réel', () => {
  it('les modules attendus existent, dans l\'ordre', () => {
    for (const [n, ids] of Object.entries(ATTENDUS)) {
      if (!ids.length) continue;
      expect(niveau(Number(n))?.modules.map((m) => m.id)).toEqual(ids);
    }
  });

  it('niveaux 2 à 4 en ordre libre (tous les modules ouverts avec le niveau), les autres non', () => {
    expect(catalogue.niveaux.map((n) => [n.numero, n.ordreLibre === true])).toEqual([[0, false], [1, false], [2, true], [3, true], [4, true]]);
  });

  it('niveaux 2 et 3 : modules réunis en groupes', () => {
    const tailles = (n: number) => niveau(n)!.groupes?.map((g) => [g.titre, g.modules.length]);
    expect([tailles(0), tailles(1)]).toEqual([undefined, undefined]);
    expect(tailles(2)).toEqual([
      ['Les principes', 6], ['Ouvertures ouvertes', 7], ['Semi-ouvertes', 6], ['Fermées', 4], ['Indiennes', 5], ['Flanc', 2], ['Répertoire et pièges', 2],
    ]);
    expect(tailles(3)).toEqual([['Évaluer et planifier', 2], ['Les pièces', 8], ['Les structures de pions', 8], ['Les plans', 8]]);
  });

  it('chaque étape contient un contrôle final', () => {
    for (const m of modules())
      for (const e of m.etapes) {
        expect(exercices(e.blocs).length, `${m.id} › ${e.id}`).toBeGreaterThan(0);
        expect(estExercice(e.blocs[e.blocs.length - 1]), `${m.id} › ${e.id} : dernier bloc`).toBe(true);
      }
  });

  it('niveaux 1 et suivants : les sept étapes', () => {
    for (const m of modules().filter((x) => x.niveau >= 1)) expect(m.etapes.map((e) => e.id), m.id).toEqual(ORDRE_ETAPES);
  });

  it('évaluation : volume minimal', () => {
    for (const m of modules()) {
      const ev = m.etapes.find((e) => e.id === 'evaluation')!;
      if (m.niveau === 0) expect(exercices(ev.blocs).length, m.id).toBeGreaterThanOrEqual(6);
      else {
        expect(exercices(ev.blocs).length, m.id).toBeGreaterThanOrEqual(8);
        expect(coupsMoteur(ev.blocs).length, `${m.id} : coups vérifiés`).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it('bonus : au moins 12 exercices', () => {
    for (const m of modules()) expect(m.bonus.length, m.id).toBeGreaterThanOrEqual(12);
  });

  it('bonus : au moins 6 vrais exercices sur l’échiquier (un coup à trouver ou une ligne à jouer), dès le niveau 1', () => {
    const fautifs = modules()
      .filter((m) => m.niveau >= 1)
      .map((m) => ({ id: m.id, coups: m.bonus.filter((b) => b.type === 'exercice-coup' && b.moteur !== 'libre').length }))
      .filter((x) => x.coups < 6)
      .map((x) => `${x.id} : ${x.coups}`);
    expect(fautifs).toEqual([]);
  });

  it('examen : volume', () => {
    for (const [n, ids] of Object.entries(ATTENDUS)) {
      const num = Number(n);
      if (ids.length < NB_MODULES[num]) continue;
      expect(exercices(niveau(num)!.examen?.blocs ?? []).length, `examen ${n}`).toBeGreaterThanOrEqual(EXAMEN_MIN[num]);
    }
  });

  it('les QCM notés ont une explication', () => {
    for (const m of modules()) {
      expect(qcmSansExplication(m.etapes.find((e) => e.id === 'evaluation')!.blocs).length, `${m.id} › evaluation`).toBe(0);
      expect(qcmSansExplication(m.bonus).length, `${m.id} › bonus`).toBe(0);
    }
    for (const n of catalogue.niveaux) expect(qcmSansExplication(n.examen?.blocs ?? []).length, `examen ${n.numero}`).toBe(0);
  });

  it('chaque QCM propose 3 ou 4 choix', () => {
    const tous = [...modules().flatMap((m) => [...m.etapes.flatMap((e) => e.blocs), ...m.bonus]), ...catalogue.niveaux.flatMap((n) => n.examen?.blocs ?? [])];
    const fautifs = tous.filter((b) => b.type === 'qcm' && (b.choix.length < 3 || b.choix.length > 4)).map((b) => (b as { id: string }).id);
    expect(fautifs).toEqual([]);
  });

  it('évaluation et examen : des positions jamais vues', () => {
    const fautifs: string[] = [];
    for (const m of modules()) {
      const vues = new Set<string>();
      for (const e of m.etapes) {
        const ici = coups(e.blocs);
        if (e.id === 'evaluation') for (const b of ici) if (vues.has(cle(b.fen))) fautifs.push(`${m.id} › evaluation : ${b.fen}`);
        const dansEtape = new Set<string>();
        for (const b of ici) {
          if (dansEtape.has(cle(b.fen))) fautifs.push(`${m.id} › ${e.id} : doublon ${b.fen}`);
          dansEtape.add(cle(b.fen));
        }
        for (const f of fens(e.blocs)) vues.add(cle(f));
      }
    }
    for (const n of catalogue.niveaux) {
      const vues = new Set(n.modules.flatMap((m) => [...m.etapes.flatMap((e) => fens(e.blocs)), ...fens(m.bonus)]).map(cle));
      for (const b of coups(n.examen?.blocs ?? [])) if (vues.has(cle(b.fen))) fautifs.push(`examen ${n.numero} : ${b.fen}`);
    }
    expect(fautifs).toEqual([]);
  });

  it('niveau 4 : dans l’Évaluation, chaque coup à trouver demande au moins deux coups, et la consigne ne nomme aucun thème', () => {
    const THEMES = /fourchette|clouage|enfilade|découverte|déviation|sacrifi|promotion|échec|menace/i;
    for (const m of niveau(4)!.modules)
      for (const b of coups(m.etapes.find((e) => e.id === 'evaluation')!.blocs)) {
        expect(Math.min(...b.lignes.map((l) => l.length)), b.id).toBeGreaterThanOrEqual(3);
        expect(b.consigneHtml, b.id).not.toMatch(THEMES);
      }
  });

  it('chaque module a une fiche À retenir de 3 à 5 positions, sans exercice', () => {
    const FICHES_NIVEAUX = [0, 1, 2, 3, 4];
    const fautifs: string[] = [];
    for (const n of catalogue.niveaux.filter((x) => FICHES_NIVEAUX.includes(x.numero))) {
      for (const m of n.modules) {
        const positions = m.aRetenir.filter((b) => b.type === 'texte' && b.position).length;
        if (positions < 3 || positions > 5) fautifs.push(`${m.id} : ${positions} position(s)`);
        if (exercices(m.aRetenir).length) fautifs.push(`${m.id} : exercice dans la fiche`);
      }
    }
    expect(fautifs).toEqual([]);
  });
  it('ouvertures nommées : la Démonstration contient une ligne commentée coup par coup', () => {
    // Les ouvertures nommées (celles que l'élève peut mettre dans son répertoire) font parcourir la ligne depuis le premier coup.
    const ouvertures = niveau(2)!.modules.filter((m) => m.repertoire);
    expect(ouvertures.length).toBeGreaterThanOrEqual(13);
    const sansLigne = ouvertures
      .filter((m) => !m.etapes.find((e) => e.id === 'demonstration')?.blocs.some((b) => b.type === 'ligne'))
      .map((m) => m.id);
    expect(sansLigne).toEqual([]);
  });

  it('défenses : la ligne commentée est vue des Noirs (l’élève les joue aussi contre Stockfish)', () => {
    const DEFENSES = ['n2-petrov-philidor', 'n2-sicilienne', 'n2-francaise', 'n2-caro-kann', 'n2-scandinave', 'n2-pirc-moderne', 'n2-alekhine', 'n2-gambit-dame-refuse', 'n2-gambit-dame-accepte', 'n2-slave', 'n2-nimzo-indienne', 'n2-est-indienne', 'n2-grunfeld', 'n2-hollandaise', 'n2-benoni', 'n2-pieges-celebres'];
    const orientations = niveau(2)!.modules.flatMap((m) =>
      m.etapes.flatMap((e) => e.blocs).filter((b) => b.type === 'ligne').map((b) => `${m.id} ${(b as { orientation: string }).orientation}`),
    );
    for (const id of DEFENSES) expect(orientations).toContain(`${id} black`);
    expect(orientations.filter((o) => o.endsWith('black')).length).toBe(DEFENSES.length);
  });

  it('niveaux 2 à 4 : chaque module renvoie au glossaire (au moins 5 termes)', () => {
    const termes = (blocs: Bloc[]) =>
      new Set(JSON.stringify(blocs).match(/data-terme=\\"[^\\"]+/g) ?? []).size;
    const fautifs = [2, 3, 4].flatMap((n) => niveau(n)?.modules ?? [])
      .map((m) => ({ id: m.id, n: termes([...m.etapes.flatMap((e) => e.blocs), ...m.bonus]) }))
      .filter((x) => x.n < 5)
      .map((x) => `${x.id} : ${x.n}`);
    expect(fautifs).toEqual([]);
  });

  it('niveau 2 : l’Histoire ne cite pas de coup que l’élève n’a pas encore vu (au-delà du 3ᵉ coup)', () => {
    const texte = (blocs: Bloc[]) => JSON.stringify(blocs).replace(/<[^>]+>/g, '');
    const coupProfond = /(?<![\d,])(?:[4-9]|\d{2,})(?:\.|…)\s?[RDTFC]?[a-h]?x?[a-h][1-8]/g;
    const fautifs = niveau(2)!.modules.flatMap((m) =>
      (texte(m.etapes.find((e) => e.id === 'histoire')!.blocs).match(coupProfond) ?? []).map((c) => `${m.id} : ${c}`),
    );
    expect(fautifs).toEqual([]);
  });

  it('QCM : la bonne réponse n’est pas trahie par sa longueur', () => {
    for (const n of catalogue.niveaux) {
      const blocs = [...n.modules.flatMap(tousLesBlocs), ...(n.examen?.blocs ?? [])];
      const { total, trahis } = reponsesLesPlusLongues(blocs);
      if (total === 0) continue; // niveau encore sans QCM
      const { courtes } = reponsesLesPlusLongues(blocs);
      expect(trahis / total, `niveau ${n.numero} : ${trahis}/${total} bonnes réponses sont le choix le plus long`).toBeLessThanOrEqual(0.4);
      expect(courtes / total, `niveau ${n.numero} : ${courtes}/${total} bonnes réponses sont le choix le plus court`).toBeLessThanOrEqual(0.4);
      for (const m of n.modules) {
        const r = reponsesLesPlusLongues(tousLesBlocs(m));
        if (r.total >= 6) expect(r.trahis / r.total, `${m.id} : ${r.trahis}/${r.total}`).toBeLessThanOrEqual(0.5);
      }
    }
  });

  describe('« Que jouerais-tu ? »', () => {
    const plans = catalogue.niveaux.flatMap((n) => n.plans ?? []);
    it('une position par module du niveau 3', () => {
      expect(plans.map((b) => b.moduleId).sort()).toEqual([...ATTENDUS[3]].sort());
    });
    it('« Joue ce plan » : vingt objectifs, jamais atteints au départ', () => {
      const avec = plans.filter((b) => b.objectif);
      expect(avec).toHaveLength(20);
      for (const b of avec) expect(atteint(b.fen, b.fen.split(' ')[1] as 'w' | 'b', b.objectif!.but), b.id).toBe(false);
    });
    it('des positions jamais montrées ailleurs', () => {
      const vues = new Set(
        catalogue.niveaux.flatMap((n) => [...n.modules.flatMap((m) => [...tousLesBlocs(m), ...m.aRetenir]), ...(n.examen?.blocs ?? [])]).flatMap((b) => fens([b])).map(cle),
      );
      expect(plans.filter((b) => vues.has(cle(b.fen))).map((b) => b.id)).toEqual([]);
    });
    it('le bon plan n’est pas trahi par sa longueur', () => {
      const seul = (plus: (a: number, b: number) => boolean) =>
        plans.filter((b) => {
          const bon = Math.max(...b.plans.filter((p) => p.valeur === 'bon').map((p) => longueur(p.html)));
          return b.plans.every((p) => p.valeur === 'bon' || plus(bon, longueur(p.html)));
        }).length / plans.length;
      expect(seul((a, b) => a > b)).toBeLessThanOrEqual(0.4);
      expect(seul((a, b) => a < b)).toBeLessThanOrEqual(0.4);
    });
    it('le coût de chaque coup est dans le cache des analyses', () => {
      expect(appliquerCouts(catalogue, JSON.parse(readFileSync('contenu/verifications.json', 'utf8')))).toEqual([]);
    });
  });
});
