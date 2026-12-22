/*
 * Page du test de positionnement : introduction, questions niveau par niveau (arrêt au premier
 * niveau raté), positions à jouer, résultat. Rien n'est enregistré avant la fin.
 */
import type { BlocExercice, Catalogue } from '../contenu/types';
import { NIVEAUX } from '../jeu/adversaire';
import { afficherSequence } from '../lecon/vue-lecon';
import { niveauReussi, niveauStockfish, positionsDeJeu, questionsDuNiveau } from './positionnement';

export interface ResultatPositionnement {
  niveauxValides: number[];
  niveauStockfish: number;
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, classe?: string, texte?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texte) e.textContent = texte;
  return e;
}

export function afficherPositionnement(
  racine: HTMLElement,
  c: Catalogue,
  o: { surFin: (r: ResultatPositionnement) => void; surQuitter: () => void },
): () => void {
  let nettoyer: (() => void) | null = null;
  const niveauxValides: number[] = [];
  const niveauxAvecExamen = c.niveaux.filter((n) => n.examen && n.numero <= 2).map((n) => n.numero);

  const vider = () => {
    nettoyer?.();
    nettoyer = null;
    racine.replaceChildren();
  };

  function ecran(titre: string, paragraphes: string[], libelle: string, suite: () => void, quitter = true) {
    vider();
    document.title = 'Test de positionnement';
    const page = el('main', 'carte positionnement');
    page.append(el('h1', '', titre), ...paragraphes.map((t) => el('p', 'accueil-texte', t)));
    const actions = el('div', 'bloc-actions');
    const b = el('button', 'bouton bouton-principal', libelle);
    b.type = 'button';
    b.addEventListener('click', suite);
    actions.append(b);
    if (quitter) {
      const q = el('button', 'bouton', 'Plus tard');
      q.type = 'button';
      q.addEventListener('click', o.surQuitter);
      actions.append(q);
    }
    page.append(actions);
    racine.append(page);
    b.focus();
  }

  function serie(titre: string, filAriane: string, intro: string, blocs: BlocExercice[], apres: (reussis: number) => void) {
    vider();
    const reussis = new Set<string>();
    nettoyer = afficherSequence(racine, {
      titre,
      filAriane,
      blocs: [{ type: 'texte', html: `<p>${intro}</p>` }, ...blocs],
      mode: 'positionnement',
      surExercice: (id, ok) => {
        if (ok) reussis.add(id);
      },
      surTermine: () => undefined,
      surSuivante: () => apres(reussis.size),
      surQuitter: o.surQuitter,
    });
  }

  function connaissances(rang: number) {
    const niveau = niveauxAvecExamen[rang];
    if (niveau === undefined) return jeu();
    const n = c.niveaux.find((x) => x.numero === niveau)!;
    const questions = questionsDuNiveau(c, niveau);
    serie(
      `Connaissances — niveau ${niveau}`,
      `Test de positionnement › Niveau ${niveau} · ${n.titre}`,
      `Quelques questions tirées de l’examen du niveau ${niveau}, « ${n.titre} ». Réponds du premier coup : il en faut ${Math.ceil(questions.length * 0.8)} sur ${questions.length} pour passer au niveau suivant.`,
      questions,
      (reussis) => {
        if (niveauReussi(reussis, questions.length)) {
          niveauxValides.push(niveau);
          connaissances(rang + 1);
        } else jeu();
      },
    );
  }

  function jeu() {
    const positions = positionsDeJeu(c);
    ecran(
      'Deuxième partie : le jeu',
      [
        `${positions.length} positions à jouer, de plus en plus difficiles : trouve le meilleur coup, Stockfish répond.`,
        'Ton résultat règle la force de l’ordinateur dans tes parties.',
      ],
      'Commencer',
      () =>
        serie('Le jeu', 'Test de positionnement › Le jeu', 'Trouve le meilleur coup dans chaque position.', positions, (reussies) =>
          resultat(niveauStockfish(reussies)),
        ),
    );
  }

  function resultat(stockfish: number) {
    const depart = c.niveaux.find((n) => !niveauxValides.includes(n.numero));
    const texteNiveau = depart
      ? `Tu commences au niveau ${depart.numero}, « ${depart.titre} ».${niveauxValides.length ? ' Les niveaux d’avant restent ouverts si tu veux y revenir.' : ''}`
      : 'Tu as validé tous les niveaux disponibles : les suivants arrivent bientôt.';
    ecran(
      'Ton point de départ',
      [texteNiveau, `Stockfish te sera proposé au niveau « ${NIVEAUX[stockfish].nom} ». Tu pourras le changer avant chaque partie.`],
      'Voir mon parcours',
      () => o.surFin({ niveauxValides: [...niveauxValides], niveauStockfish: stockfish }),
      false,
    );
  }

  ecran(
    'Test de positionnement',
    [
      'Une quinzaine de minutes pour commencer à ton niveau : d’abord des questions, niveau par niveau, puis quelques positions à jouer.',
      'Tu peux t’arrêter quand tu veux : rien n’est validé tant que tu n’as pas fini.',
    ],
    'Commencer',
    () => connaissances(0),
  );

  return vider;
}
