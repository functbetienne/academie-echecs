import { Chess } from 'chess.js';
import { creerEchiquier, type Orientation } from '../echiquier/echiquier';
import type { ObjectifTheme } from '../contenu/types';
import { atteint, bilanTheme, COUPS_PAR_THEME, themeFini } from '../plans/theme';
import { creerAdversaire, NIVEAUX, type Adversaire } from './adversaire';
import { issuePartie, notationPartie, type Issue } from './partie';

/** Évaluation du départ et de l'arrivée d'une partie à thème : environ une seconde. */
const PROFONDEUR_BILAN = 12;

export const CLE_NIVEAU = 'academie-niveau-adversaire';

export function lireNiveau(): number {
  const brut = localStorage.getItem(CLE_NIVEAU);
  if (brut === null) return 1;
  const n = Number(brut);
  return Number.isInteger(n) && n >= 0 && n < NIVEAUX.length ? n : 1;
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, classe = '', texte = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texte) e.textContent = texte;
  return e;
}

/**
 * Fenêtre « Continuer contre Stockfish » : l'élève reprend la position finale d'une ligne,
 * avec le camp de l'orientation, contre le moteur au niveau choisi (mémorisé d'une fois sur l'autre).
 * Avec un `theme` (« Joue ce plan »), la partie dure dix coups au plus, sans reprise, et finit par un bilan.
 */
export function ouvrirPartie(fenDepart: string, orientation: Orientation, theme?: ObjectifTheme): void {
  const camp = orientation === 'white' ? 'w' : 'b';
  const retourFocus = document.activeElement as HTMLElement | null;

  const voile = el('div', 'partie-voile');
  const boite = el('div', 'partie-boite');
  boite.setAttribute('role', 'dialog');
  boite.setAttribute('aria-modal', 'true');
  boite.setAttribute('aria-labelledby', 'partie-titre');
  const titre = el('h2', '', theme ? 'Joue ce plan' : 'Continuer contre Stockfish');
  titre.id = 'partie-titre';
  const fermer = el('button', 'bouton bouton-discret partie-fermer', '✕');
  fermer.type = 'button';
  fermer.setAttribute('aria-label', 'Fermer la partie');
  const entete = el('header', 'partie-entete');
  entete.append(titre, fermer);

  const plateau = el('div', 'partie-echiquier');
  const zoneEchiquier = el('div');
  plateau.append(zoneEchiquier);
  const cote = el('div', 'partie-cote');
  const choixNiveau = el('select');
  NIVEAUX.forEach((n, k) => {
    const o = el('option', '', n.nom);
    o.value = String(k);
    choixNiveau.appendChild(o);
  });
  choixNiveau.value = String(lireNiveau());
  const etiquette = el('label', 'partie-niveau', 'Niveau de Stockfish ');
  etiquette.appendChild(choixNiveau);
  const consigne = el(
    'p',
    'partie-aide',
    `Tu as les ${camp === 'w' ? 'Blancs' : 'Noirs'}. Joue la suite comme dans une vraie partie : le développement, le roque, le centre.`,
  );
  if (theme) {
    consigne.className = 'partie-objectif';
    consigne.innerHTML = `<strong>Objectif :</strong> ${theme.html}`;
  }
  const compteur = el('p', 'partie-aide');
  compteur.hidden = !theme;
  const statut = el('p', 'partie-statut');
  statut.setAttribute('aria-live', 'polite');
  const coups = el('p', 'partie-coups');
  const actions = el('div', 'bloc-actions');
  const reprendre = el('button', 'bouton', '↶ Reprendre mon coup');
  reprendre.type = 'button';
  const recommencer = el('button', 'bouton', 'Recommencer');
  recommencer.type = 'button';
  actions.append(...(theme ? [] : [reprendre]), recommencer);
  cote.append(etiquette, consigne, compteur, statut, coups, actions);

  const corps = el('div', 'partie-corps');
  corps.append(plateau, cote);
  boite.append(entete, corps);
  voile.appendChild(boite);
  document.body.appendChild(voile);

  const echiquier = creerEchiquier(zoneEchiquier, { clavier: true });
  let adversaire: Adversaire | null = null;
  let jeu = new Chess(fenDepart);
  // Toute boucle lancée avant un « reprendre », « recommencer » ou « fermer » s'arrête d'elle-même.
  let generation = 0;

  const coupsEleve = () => jeu.history({ verbose: true }).filter((c) => c.color === camp).length;
  const majAffichage = () => {
    coups.textContent = notationPartie(jeu);
    const miens = coupsEleve();
    reprendre.disabled = !miens;
    if (theme) compteur.textContent = `Tu as les ${camp === 'w' ? 'Blancs' : 'Noirs'}. Coup ${Math.min(miens + 1, COUPS_PAR_THEME)} sur ${COUPS_PAR_THEME}.`;
  };

  // Le départ n'est évalué qu'une fois par fenêtre ; une panne du moteur n'empêche pas de juger l'objectif.
  let depart: number | null = null;
  const evaluer = async (fen: string): Promise<number | null> => {
    try {
      adversaire ??= creerAdversaire();
      const v = await adversaire.evaluer(fen, PROFONDEUR_BILAN);
      return fen.split(' ')[1] === camp ? v : -v;
    } catch {
      adversaire?.terminer();
      adversaire = null;
      return null;
    }
  };
  async function conclureTheme(t: ObjectifTheme, moi: number, issue: Issue | null) {
    statut.textContent = 'Stockfish relit la partie…';
    const fen = jeu.fen();
    if (depart === null) {
      const v = await evaluer(fenDepart);
      if (moi !== generation) return;
      depart = v;
    }
    const finale = { victoire: 10_000, nulle: 0, defaite: -10_000 };
    const arrivee = issue ? finale[issue.type] : await evaluer(fen);
    if (moi !== generation) return;
    const b = bilanTheme({ atteint: atteint(fen, camp, t.but), coups: coupsEleve(), depart, arrivee });
    compteur.textContent = 'Partie terminée.';
    statut.replaceChildren(...[issue?.texte, b.objectif, b.position].filter((x) => x).map((x) => el('span', 'partie-bilan', x)), el('span', 'partie-conseil', b.conseil));
  }

  async function boucle(moi: number) {
    while (moi === generation) {
      majAffichage();
      const issue = issuePartie(jeu, camp);
      if (theme && (issue || (jeu.turn() === camp && themeFini(jeu.fen(), camp, theme.but, coupsEleve())))) return conclureTheme(theme, moi, issue);
      if (issue) {
        statut.textContent = issue.texte;
        statut.dataset.issue = issue.type;
        return;
      }
      delete statut.dataset.issue;
      if (jeu.turn() === camp) {
        statut.textContent = 'À toi de jouer.';
        const uci = await echiquier.attendreCoup();
        if (moi !== generation) return;
        jeu.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
      } else {
        statut.textContent = 'Stockfish réfléchit…';
        let uci: string | null;
        try {
          adversaire ??= creerAdversaire();
          uci = await adversaire.choisir(jeu.fen(), NIVEAUX[Number(choixNiveau.value)]);
        } catch {
          // Un moteur en panne n'est pas réutilisé : « Recommencer » en relancera un neuf.
          adversaire?.terminer();
          adversaire = null;
          if (moi === generation) statut.textContent = 'Le moteur n’a pas pu démarrer. Clique sur « Recommencer » pour réessayer.';
          return;
        }
        if (moi !== generation || !uci) return;
        echiquier.jouer(uci);
        jeu.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
      }
    }
  }

  const relancer = () => {
    generation++;
    adversaire?.annuler();
    echiquier.afficher({ fen: jeu.fen() }, orientation);
    void boucle(generation);
  };

  reprendre.addEventListener('click', () => {
    // Revient avant le dernier coup de l'élève (et la réponse du moteur, si elle est déjà jouée).
    if (jeu.turn() === camp) jeu.undo();
    jeu.undo();
    relancer();
  });
  recommencer.addEventListener('click', () => {
    jeu = new Chess(fenDepart);
    relancer();
  });
  choixNiveau.addEventListener('change', () => localStorage.setItem(CLE_NIVEAU, choixNiveau.value));

  // Fenêtre modale : le reste de la page devient inerte (ni Tab, ni clic, ni lecteur d'écran).
  const fond = [...document.body.children].filter((e): e is HTMLElement => e !== voile && e instanceof HTMLElement && !e.inert);
  for (const e of fond) e.inert = true;

  const fermerPartie = () => {
    generation++;
    echiquier.detruire();
    adversaire?.terminer();
    voile.remove();
    for (const e of fond) e.inert = false;
    document.removeEventListener('keydown', surTouche, true);
    window.removeEventListener('hashchange', fermerPartie);
    retourFocus?.focus();
  };
  // En phase de capture : les raccourcis de la page (glossaire « d »…) ne passent pas sous la fenêtre.
  const surTouche = (ev: KeyboardEvent) => {
    if (ev.key === 'Escape') {
      ev.stopPropagation();
      // Échap pendant le choix d'une promotion ne ferme que ce choix.
      const promotion = voile.querySelector('.echiquier-promotion');
      // Le coup en attente est abandonné : l'élève rejoue depuis la même position.
      if (promotion) relancer();
      else fermerPartie();
      return;
    }
    if (!(ev.target instanceof HTMLSelectElement)) ev.stopPropagation();
  };
  fermer.addEventListener('click', fermerPartie);
  voile.addEventListener('click', (ev) => {
    if (ev.target === voile) fermerPartie();
  });
  document.addEventListener('keydown', surTouche, true);
  // Changement de page (bouton Précédent…) : la partie se ferme avec la leçon.
  window.addEventListener('hashchange', fermerPartie);

  fermer.focus();
  relancer();
}
