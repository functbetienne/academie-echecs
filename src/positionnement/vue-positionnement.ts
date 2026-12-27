/*
 * Le test court (niveau par niveau, repris où on l'a laissé) et le réglage de Stockfish.
 * Chaque réponse est enregistrée : quitter la page ne perd rien.
 */
import type { BlocExercice, Catalogue } from '../contenu/types';
import { NIVEAUX } from '../jeu/adversaire';
import { afficherSequence } from '../lecon/vue-lecon';
import { libelleProchaine } from '../parcours/parcours';
import type { Progression } from '../progression/types';
import type { Route } from '../app/routeur';
import { avancerTest, niveauStockfish, noterReponse, positionsDeJeu, questionsRestantes, verdict } from './positionnement';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, classe?: string, texte?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texte) e.textContent = texte;
  return e;
}

/** Écran de texte : un titre, des paragraphes, un bouton principal et, s'il le faut, un second. */
function ecran(racine: HTMLElement, titre: string, paragraphes: string[], principal: [string, () => void], second?: [string, () => void]) {
  document.title = titre;
  const page = el('main', 'carte positionnement');
  page.append(el('h1', '', titre), ...paragraphes.map((t) => el('p', 'accueil-texte', t)));
  const actions = el('div', 'bloc-actions');
  const bouton = ([texte, action]: [string, () => void], classe: string) => {
    const b = el('button', classe, texte);
    b.type = 'button';
    b.addEventListener('click', action);
    actions.append(b);
    return b;
  };
  const b = bouton(principal, 'bouton bouton-principal');
  if (second) bouton(second, 'bouton');
  page.append(actions);
  racine.replaceChildren(page);
  window.scrollTo(0, 0);
  b.focus();
}

export function afficherPositionnement(
  racine: HTMLElement,
  c: Catalogue,
  o: { progression: () => Progression; enregistrer: (p: Progression) => void; surOuvrir: (r: Route) => void },
): () => void {
  let nettoyer: (() => void) | null = null;
  const accueil = () => o.surOuvrir({ vue: 'carte' });

  function suite() {
    nettoyer?.();
    nettoyer = null;
    const avant = o.progression();
    const p = avancerTest(c, avant, new Date());
    if (p !== avant) o.enregistrer(p);
    const test = p.depart?.test;
    if (!test) return resultat(p);
    const n = c.niveaux.find((x) => x.numero === test.niveau)!;
    const faites = test.reponses.length;
    const intro = faites
      ? `Tu reprends à la question ${faites + 1}.`
      : test.niveau > 1
        ? `Niveau ${test.niveau - 1} réussi. On continue avec « ${n.titre} ».`
        : 'Réponds du premier coup, sans te presser. Le test s’arrête dès que ton niveau est trouvé, et tu peux le reprendre plus tard.';
    nettoyer = afficherSequence(racine, {
      titre: `Niveau ${test.niveau} · ${n.titre}`,
      filAriane: `Test court › Niveau ${test.niveau} · ${n.titre}`,
      sousTitre: `${test.questions.length} questions au plus : quatre bonnes réponses et le niveau est réussi`,
      blocs: [{ type: 'texte', html: `<p>${intro}</p>` }, ...questionsRestantes(c, p)],
      mode: 'positionnement',
      surExercice: (_, ok) => o.enregistrer(noterReponse(o.progression(), ok, new Date())),
      arreter: () => {
        const t = o.progression().depart?.test;
        return !t || verdict(t.reponses, t.questions.length) !== null;
      },
      surTermine: () => undefined,
      surSuivante: suite,
      surQuitter: accueil,
    });
    document.title = 'Test court';
  }

  function resultat(p: Progression) {
    const valides = p.positionnement?.niveauxValides ?? [];
    const prochaine = libelleProchaine(c, p);
    const depart = c.niveaux.find((n) => !valides.includes(n.numero) && n.numero >= 1);
    const textes = depart
      ? [
          `Tu commences au niveau ${depart.numero}, « ${depart.titre} ».`,
          valides.length ? 'Les niveaux d’avant sont validés ; ils restent ouverts si tu veux y revenir.' : 'Si les règles te semblent loin, le niveau 0 les reprend depuis le début.',
        ]
      : ['Tu as validé tous les niveaux disponibles. D’autres arrivent bientôt ; en attendant, Stockfish ne refuse jamais une partie.'];
    if (depart && prochaine) ecran(racine, 'Ton point de départ', textes, ['Commencer la première leçon →', () => o.surOuvrir(prochaine.route)], ['Aller à l’accueil', accueil]);
    else ecran(racine, 'Ton point de départ', textes, ['Jouer une partie →', () => o.surOuvrir({ vue: 'jouer' })], ['Aller à l’accueil', accueil]);
  }

  suite();
  return () => nettoyer?.();
}

/** Six positions à jouer, qui règlent la force de Stockfish. */
export function afficherReglage(racine: HTMLElement, c: Catalogue, o: { surFin: (niveau: number) => void; surQuitter: () => void }): () => void {
  const positions: BlocExercice[] = positionsDeJeu(c);
  let reussies = 0;
  let nettoyer: (() => void) | null = afficherSequence(racine, {
    titre: 'Régler Stockfish',
    filAriane: 'Jouer › Régler Stockfish',
    sousTitre: `${positions.length} positions, de plus en plus difficiles — du premier coup, sans indice`,
    blocs: [{ type: 'texte', html: '<p>Trouve le meilleur coup dans chaque position : ton résultat choisit la force de ton adversaire.</p>' }, ...positions],
    mode: 'positionnement',
    surExercice: (_, ok) => {
      if (ok) reussies++;
    },
    surTermine: () => undefined,
    surSuivante: () => {
      nettoyer?.();
      nettoyer = null;
      const niveau = niveauStockfish(reussies);
      ecran(
        racine,
        'Stockfish est réglé',
        [`${reussies} sur ${positions.length} du premier coup : il jouera au niveau « ${NIVEAUX[niveau].nom} ». Tu pourras le changer avant chaque partie.`],
        ['Jouer une partie →', () => o.surFin(niveau)],
      );
    },
    surQuitter: o.surQuitter,
    retour: 'Jouer',
  });
  document.title = 'Régler Stockfish';
  return () => nettoyer?.();
}
