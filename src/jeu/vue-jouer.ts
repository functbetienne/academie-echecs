/* Page « Jouer » : choisir une partie, la jouer contre Stockfish, puis la revoir (vue-moments.ts). */
import { dateFr } from '../app/dates';
import type { Theme } from '../contenu/themes';
import { creerEchiquier } from '../echiquier/echiquier';
import { dansLaRevision, enregistrerPartie, repondreMoment } from '../progression/parties';
import type { PartieJouee, Progression } from '../progression/types';
import { creerAdversaire, NIVEAUX, type Adversaire } from './adversaire';
import { rejouer } from './analyse';
import { aJoue, aReprendre, avecCoup, lisible, nouvellePartie, peutReprendre, reprendreCoup, resumePartie, terminee } from './coups-partie';
import { notationPartie } from './partie';
import { afficherMoments, bouton, el, titreEcran } from './vue-moments';
import { CLE_NIVEAU, lireNiveau } from './vue-partie';

const DEPART = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const NOMS_CAMPS = { w: 'Blancs', b: 'Noirs' };

export interface OptionsJouer {
  /** Toujours relue : le temps d'étude la change aussi pendant la partie. */
  progression: () => Progression;
  enregistrer: (p: Progression) => void;
  /** Partie à ouvrir ; sinon, l'écran de choix. */
  partie?: string;
  /** L'adresse suit la partie affichée : recharger la page y revient. */
  surPartie: (id: string | undefined) => void;
  surQuitter: () => void;
  surTheme: (t: Theme) => void;
  /** Six positions pour régler Stockfish. */
  surReglage: () => void;
  surEchiquier: (f: (() => string) | null) => void;
}

function choix<T extends string>(titre: string, options: [T, string][], choisi: T, surChoix: (v: T) => void): HTMLElement {
  const groupe = el('fieldset', 'jouer-choix');
  groupe.append(el('legend', '', titre));
  const boutons = options.map(([v, nom]) => {
    const b = bouton(nom, () => {
      boutons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      surChoix(v);
    });
    b.setAttribute('aria-pressed', String(v === choisi));
    return b;
  });
  const ligne = el('div');
  ligne.append(...boutons);
  groupe.append(ligne);
  return groupe;
}

export function afficherJouer(racine: HTMLElement, o: OptionsJouer): () => void {
  racine.replaceChildren();
  window.scrollTo(0, 0);
  document.title = 'Jouer';
  const entete = el('header', 'lecon-entete');
  entete.append(bouton('← Accueil', o.surQuitter, 'bouton bouton-discret'), el('div', 'lecon-ariane', 'Jouer'));
  const corps = el('main', 'jouer');
  const plateau = el('div', 'jouer-plateau');
  const zoneEchiquier = el('div');
  plateau.append(zoneEchiquier);
  const cote = el('section', 'jouer-cote');
  corps.append(plateau, cote);
  racine.append(entete, corps);

  const echiquier = creerEchiquier(zoneEchiquier, { clavier: true });
  o.surEchiquier(() => echiquier.fen());

  let moteur: Adversaire | null = null;
  const adversaire = () => (moteur ??= creerAdversaire());
  const jeterAdversaire = () => {
    moteur?.terminer();
    moteur = null;
  };
  // Toute boucle lancée avant un changement d'écran s'arrête d'elle-même.
  let generation = 0;
  let fermerMoments: (() => void) | null = null;
  const changerDEcran = () => {
    generation++;
    fermerMoments?.();
    fermerMoments = null;
    moteur?.annuler();
    return generation;
  };

  // ——— Avant ———
  function avant() {
    changerDEcran();
    o.surPartie(undefined);
    const p = o.progression();
    const parties = (p.parties ?? []).filter(lisible);
    const enCours = aReprendre(p);
    echiquier.afficher({ fen: enCours ? rejouer(enCours).fen() : DEPART }, enCours?.camp === 'b' ? 'black' : 'white');

    const contenu: HTMLElement[] = [el('p', 'doux', 'Une partie complète contre Stockfish. Ensuite, tu revois tes moments clés.')];
    const actions = el('div', 'bloc-actions');
    if (enCours) {
      contenu.push(el('p', '', `Une partie t’attend : tu as les ${NOMS_CAMPS[enCours.camp]}, contre Stockfish ${NIVEAUX[enCours.niveau]?.nom ?? ''}.`));
      actions.append(bouton('Reprendre la partie →', () => pendant(enCours), 'bouton bouton-principal'));
    } else {
      let camp: 'w' | 'b' | 'x' = 'w';
      let niveau = lireNiveau();
      contenu.push(
        choix('Tes pièces', [['w', 'Blancs'], ['b', 'Noirs'], ['x', 'Au hasard']], camp, (v) => {
          camp = v;
          echiquier.afficher({ fen: DEPART }, v === 'b' ? 'black' : 'white');
        }),
        choix('Force de Stockfish', NIVEAUX.map((n, k) => [String(k), n.nom] as [string, string]), String(niveau), (v) => {
          niveau = Number(v);
          localStorage.setItem(CLE_NIVEAU, v);
        }),
      );
      actions.append(
        bouton('Commencer la partie', () => pendant(nouvellePartie(camp === 'x' ? (Math.random() < 0.5 ? 'w' : 'b') : camp, niveau, new Date())), 'bouton bouton-principal'),
      );
    }
    contenu.push(actions);
    // Une aide pour la toute première partie : elle disparaît dès qu'une force est choisie ou une partie jouée.
    if (!parties.length && localStorage.getItem(CLE_NIVEAU) === null) {
      const aide = el('div', 'jouer-reglage');
      aide.append(el('p', 'doux', 'Tu ne sais pas quelle force choisir ? Six positions suffisent pour la régler.'), bouton('Régler Stockfish', o.surReglage));
      contenu.push(aide);
    }

    const finies = parties.filter((x) => x.issue);
    if (finies.length) {
      const liste = el('ul', 'jouer-parties');
      for (const x of finies) {
        const li = el('li');
        const jour = dateFr(new Date(x.debut), { day: 'numeric', month: 'long' });
        const nom = `${jour} · ${NOMS_CAMPS[x.camp]} · ${NIVEAUX[x.niveau]?.nom ?? ''}`;
        const texte = el('div');
        texte.append(el('div', '', nom), el('div', 'doux', resumePartie(x)));
        const revoir = bouton('Revoir', () => apres(x));
        revoir.setAttribute('aria-label', `Revoir la partie : ${nom}`);
        li.append(texte, revoir);
        liste.append(li);
      }
      contenu.push(el('h2', 'jouer-sous-titre', 'Dernières parties'), liste);
    }
    cote.replaceChildren(...contenu);
    titreEcran(cote, 'Jouer une partie');
  }

  // ——— Pendant ———
  function pendant(depart: PartieJouee) {
    changerDEcran();
    let partie = depart;
    const orientation = partie.camp === 'w' ? 'white' : 'black';
    const statut = el('p', 'partie-statut');
    statut.setAttribute('role', 'status');
    const coups = el('p', 'partie-coups jouer-notation');
    const actions = el('div', 'bloc-actions');
    const reprendre = bouton('Reprendre mon coup', () => {
      partie = reprendreCoup(partie);
      enregistrer();
      relancer();
    });
    let reessayer: HTMLButtonElement | undefined;
    const abandonner = bouton('Abandonner', () => {
      const boutons = [...actions.children];
      const oui = bouton('Oui, abandonner', () => {
        partie = { ...partie, issue: 'abandon' };
        enregistrer();
        apres(partie);
      });
      const non = bouton('Non, continuer', () => {
        actions.replaceChildren(...boutons);
        abandonner.focus();
      });
      const question = el('span', 'jouer-question', 'Abandonner la partie ?');
      question.setAttribute('role', 'status');
      actions.replaceChildren(question, oui, non);
      non.focus();
    });
    actions.append(reprendre, abandonner);
    cote.replaceChildren(
      el('p', 'doux', `Contre Stockfish ${NIVEAUX[partie.niveau]?.nom ?? ''}`),
      statut,
      coups,
      actions,
      el('p', 'doux jouer-note', 'Tu peux quitter la page : la partie t’attendra.'),
    );
    titreEcran(cote, `Tu as les ${NOMS_CAMPS[partie.camp]}`);

    // Rien à garder tant que l'élève n'a pas joué ; après une reprise, la partie déjà enregistrée suit.
    const enregistrer = () => {
      const connue = o.progression().parties?.some((x) => x.id === partie.id);
      if (!connue && !aJoue(partie)) return;
      o.enregistrer(enregistrerPartie(o.progression(), partie, new Date()));
      if (!connue) o.surPartie(partie.id);
    };
    const jouer = (uci: string) => {
      partie = terminee(avecCoup(partie, uci));
      enregistrer();
    };
    const maj = () => {
      coups.textContent = notationPartie(rejouer(partie));
      coups.scrollTop = coups.scrollHeight;
      reprendre.disabled = !peutReprendre(partie);
      abandonner.disabled = !aJoue(partie);
    };

    async function boucle(moi: number) {
      while (moi === generation) {
        maj();
        if (partie.issue) return apres(partie);
        const jeu = rejouer(partie);
        if (jeu.turn() === partie.camp) {
          statut.textContent = jeu.inCheck() ? 'Échec : à toi de jouer.' : 'À toi de jouer.';
          const uci = await echiquier.attendreCoup();
          if (moi !== generation) return;
          jouer(uci);
        } else {
          statut.textContent = 'Stockfish réfléchit…';
          let uci: string | null = null;
          try {
            uci = await adversaire().choisir(jeu.fen(), NIVEAUX[partie.niveau] ?? NIVEAUX[1]);
          } catch {
            /* moteur en panne : traité comme une absence de réponse */
          }
          if (moi !== generation) return;
          if (!uci) {
            jeterAdversaire();
            statut.textContent = 'Stockfish n’a pas répondu. Ta partie est gardée.';
            reessayer = bouton('Réessayer', relancer, 'bouton bouton-principal');
            actions.prepend(reessayer);
            return;
          }
          echiquier.jouer(uci);
          jouer(uci);
        }
      }
    }
    function relancer() {
      reessayer?.remove();
      generation++;
      moteur?.annuler();
      const jeu = rejouer(partie);
      const dernier = jeu.history({ verbose: true }).at(-1);
      echiquier.afficher({ fen: jeu.fen(), cases: dernier ? [dernier.from, dernier.to] : [] }, orientation);
      void boucle(generation);
    }
    relancer();
    if (partie.coups) o.surPartie(partie.id);
  }

  // ——— Après ———
  function apres(partie: PartieJouee) {
    changerDEcran();
    o.surPartie(partie.id);
    fermerMoments = afficherMoments(cote, {
      partie,
      echiquier,
      adversaire,
      jeterAdversaire,
      surAnalyse: (moments) => {
        const actuelle = o.progression().parties?.find((x) => x.id === partie.id) ?? partie;
        o.enregistrer(enregistrerPartie(o.progression(), { ...actuelle, moments }, new Date()));
      },
      surReponse: (indice, trouve) => {
        o.enregistrer(repondreMoment(o.progression(), partie.id, indice, trouve, new Date()));
        const m = o.progression().parties?.find((x) => x.id === partie.id)?.moments?.[indice];
        return !!m && dansLaRevision(o.progression(), m.fen);
      },
      surNouvelle: avant,
      surTheme: o.surTheme,
    });
  }

  const demandee = o.progression().parties?.find((x) => x.id === o.partie);
  if (demandee && lisible(demandee)) demandee.issue ? apres(demandee) : pendant(demandee);
  else avant();

  return () => {
    changerDEcran();
    moteur?.terminer();
    o.surEchiquier(null);
    echiquier.detruire();
    racine.replaceChildren();
  };
}
