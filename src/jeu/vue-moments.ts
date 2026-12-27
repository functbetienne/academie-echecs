/*
 * Après une partie : l'analyse, les moments clés un par un, puis la partie entière à revoir.
 * L'élève cherche d'abord ; la réponse ne vient qu'ensuite.
 */
import type { Move } from 'chess.js';
import { NOMS_THEMES, type Theme } from '../contenu/themes';
import type { Echiquier, Orientation } from '../echiquier/echiquier';
import { ERREURS_MAX } from '../progression/parties';
import { expliquer } from '../parties/conseil';
import type { Moment } from '../progression/types';
import type { Adversaire } from './adversaire';
import { analyserPartie, rejouer, sanFrancais, texteCout, texteSuite, themesSurs, type PartieRevue } from './analyse';
import { issuePartie } from './partie';

export interface OptionsMoments {
  partie: PartieRevue;
  echiquier: Echiquier;
  adversaire: () => Adversaire;
  /** Le moteur est en panne : le prochain appel à `adversaire` en lancera un neuf. */
  jeterAdversaire: () => void;
  surAnalyse: (m: Moment[]) => void;
  /** Première réponse à un moment ; rend vrai si l'erreur est dans la Révision. */
  surReponse: (indice: number, trouve: boolean) => boolean;
  surNouvelle: () => void;
  surTheme: (t: Theme) => void;
  /** Remplace l'écran de fin (partie jouée ailleurs), avec le nom du bouton qui y mène. */
  fin?: { libelle: string; montrer: () => void };
  /** Revoir les moments déjà répondus, sans rien noter. */
  revoir?: boolean;
}

const PAUSE_ERREUR_MS = 400;
const attendre = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function el<K extends keyof HTMLElementTagNameMap>(tag: K, classe = '', texte = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texte) e.textContent = texte;
  return e;
}

export function bouton(texte: string, surClic: () => void, classe = 'bouton'): HTMLButtonElement {
  const b = el('button', classe, texte);
  b.type = 'button';
  b.addEventListener('click', surClic);
  return b;
}

/** Titre d'écran qui reçoit le focus : le changement est annoncé, et le clavier repart de là. */
export function titreEcran(zone: HTMLElement, texte: string): HTMLHeadingElement {
  const t = el('h1', 'jouer-titre', texte);
  t.tabIndex = -1;
  zone.prepend(t);
  t.focus({ preventScroll: true });
  return t;
}

/** Les coups d'une partie, cliquables, avec ◀ ▶ ; les moments clés (`cles`) sont soulignés. */
export function listeCoups(
  historique: Move[],
  echiquier: Echiquier,
  orientation: Orientation,
  cles: ReadonlySet<number> = new Set(),
  surChoix?: (demiCoup: number) => void,
) {
  const liste = el('div', 'jouer-coups');
  const boutons: HTMLButtonElement[] = [];
  let courant = historique.length - 1;
  const aller = (i: number) => {
    courant = Math.max(-1, Math.min(historique.length - 1, i));
    const c = historique[courant];
    echiquier.afficher(c ? { fen: c.after, cases: [c.from, c.to] } : { fen: rejouer({ coups: '' }).fen() }, orientation);
    boutons.forEach((b, j) => {
      b.classList.toggle('ici', j === courant);
      if (j === courant) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
    precedent.disabled = courant < 0;
    suivant.disabled = courant >= historique.length - 1;
    boutons[courant]?.scrollIntoView({ block: 'nearest' });
  };
  const choisir = (i: number) => {
    aller(i);
    surChoix?.(courant);
  };
  historique.forEach((c, i) => {
    const san = sanFrancais(c.before, c.from + c.to + (c.promotion ?? ''));
    const b = bouton(san, () => choisir(i), cles.has(i) ? 'cle' : '');
    if (cles.has(i)) b.setAttribute('aria-label', `${san}, moment clé`);
    boutons.push(b);
    if (i % 2) return liste.append(b, ' ');
    // Le numéro et le coup des Blancs restent sur la même ligne.
    const coup = el('span', 'jouer-numero');
    coup.append(el('span', 'doux', `${i / 2 + 1}.`), b);
    liste.append(coup, ' ');
  });
  const precedent = bouton('◀', () => choisir(courant - 1));
  precedent.setAttribute('aria-label', 'Coup précédent');
  const suivant = bouton('▶', () => choisir(courant + 1));
  suivant.setAttribute('aria-label', 'Coup suivant');
  const nav = el('div', 'bloc-actions');
  nav.append(precedent, suivant);
  return { liste, nav, aller };
}

export function afficherMoments(zone: HTMLElement, o: OptionsMoments): () => void {
  let generation = 0;
  const orientation = o.partie.camp === 'w' ? 'white' : 'black';
  const jeu = rejouer(o.partie);
  const historique = jeu.history({ verbose: true });
  const issue = o.partie.issue === 'abandon' ? 'Partie abandonnée.' : (issuePartie(jeu, o.partie.camp)?.texte ?? 'Partie terminée.');
  /** Réponses données pendant cette visite, et celles qui sont entrées dans la Révision. */
  let repondus = 0;
  let entres = 0;

  function montrerFinale() {
    const dernier = historique.at(-1);
    o.echiquier.afficher({ fen: jeu.fen(), cases: dernier ? [dernier.from, dernier.to] : [] }, orientation);
  }

  // ——— Analyse ———
  async function analyser() {
    const moi = ++generation;
    montrerFinale();
    const statut = el('p', 'doux', 'Stockfish cherche tes moments clés…');
    statut.setAttribute('role', 'status');
    const barre = el('progress', 'jouer-avancement');
    barre.max = 1;
    barre.value = 0;
    barre.setAttribute('aria-label', 'Avancement de l’analyse');
    zone.replaceChildren(statut, barre);
    titreEcran(zone, issue);
    try {
      const moments = await analyserPartie(o.partie, {
        analyser: (fen, profondeur, nombre) => o.adversaire().analyser(fen, profondeur, nombre),
        continuer: () => moi === generation,
        surAvancement: (fait, total) => (barre.value = fait / total),
        surVerification: () => {
          statut.textContent = 'Stockfish vérifie les moments trouvés…';
          barre.removeAttribute('value'); // la barre bouge sans annoncer de durée
        },
      });
      if (!moments || moi !== generation) return;
      o.partie = { ...o.partie, moments };
      o.surAnalyse(moments);
      barre.remove();
      if (!moments.length) return fin();
      statut.textContent = moments.length > 1 ? `${moments.length} moments clés à revoir, un par un.` : 'Un moment clé à revoir.';
      const commencer = bouton('Commencer →', () => montrer(0, true), 'bouton bouton-principal');
      const actions = el('div', 'bloc-actions');
      actions.append(commencer);
      zone.append(actions);
      commencer.focus({ preventScroll: true });
    } catch {
      if (moi !== generation) return;
      o.jeterAdversaire();
      barre.remove();
      statut.textContent = 'L’analyse n’a pas pu aller au bout. Ta partie est gardée.';
      const actions = el('div', 'bloc-actions');
      actions.append(bouton('Réessayer', () => void analyser(), 'bouton bouton-principal'));
      zone.append(actions);
    }
  }

  // ——— Un moment ———
  function montrer(k: number, noter: boolean) {
    const moi = ++generation;
    const moments = o.partie.moments!;
    const m = moments[k];
    const san = (uci: string) => sanFrancais(m.fen, uci);
    const meilleur = m.acceptes[0];

    const pas = el('div', 'jouer-pas');
    pas.setAttribute('aria-hidden', 'true');
    moments.forEach((_, i) => pas.append(el('i', i < k ? 'fait' : i === k ? 'ici' : '')));
    const rang = el('p', 'doux', `Moment ${k + 1} sur ${moments.length} · coup ${Math.floor(m.demiCoup / 2) + 1}`);
    const recit = el('p');
    recit.append('Tu as joué ', el('strong', '', san(m.joue)), `. ${texteCout(m)}`);
    const suite = m.repris ? 'Tu avais repris ce coup.' : texteSuite(o.partie, m);
    const contexte = el('p', 'doux', m.repris || !suite ? suite : `La suite de la partie : ${suite}`);
    contexte.hidden = !suite;
    const consigne = el('p');
    consigne.append(el('strong', '', 'Trouve mieux sur l’échiquier.'));
    const retour = el('div', 'jouer-retour');
    retour.setAttribute('role', 'status');
    const actions = el('div', 'bloc-actions');
    let propre = true; // du premier coup, sans indice ni réponse affichée
    let indice = false;
    const decorer = () => o.echiquier.decorer({ fleches: [m.joue], cases: indice ? [meilleur.slice(0, 2)] : [] });

    const dire = (texte: string, ton = '') => {
      retour.className = `jouer-retour ${ton}`;
      retour.textContent = texte;
    };
    const finir = (texte: string, trouve: boolean) => {
      generation++;
      const premiere = noter && m.trouve === undefined;
      if (premiere) {
        const dedans = o.surReponse(k, trouve && propre);
        o.partie = { ...o.partie, moments: o.partie.moments!.map((x, i) => (i === k ? { ...x, trouve: trouve && propre } : x)) };
        repondus++;
        if (dedans) entres++;
      }
      dire(texte, trouve ? 'juste' : '');
      const raison = expliquer(m);
      if (raison) retour.append(el('p', '', raison));
      consigne.hidden = true;
      const suivant = k + 1 < moments.length;
      const continuer = bouton(suivant ? 'Moment suivant →' : (o.fin?.libelle ?? 'Terminer →'), () => (suivant ? montrer(k + 1, noter) : fin()), 'bouton bouton-principal');
      actions.replaceChildren(continuer);
      continuer.focus({ preventScroll: true });
    };
    actions.append(
      bouton('Indice', () => {
        propre = false;
        indice = true;
        decorer();
        dire('Le meilleur coup part de la case en vert.');
      }),
      bouton('Voir la réponse', () => {
        propre = false;
        finir(`Le meilleur coup était ${san(meilleur)}.`, false);
        o.echiquier.afficher({ fen: m.fen, fleches: [meilleur] }, orientation);
      }),
    );
    zone.replaceChildren(pas, rang, recit, contexte, consigne, actions, retour);
    titreEcran(zone, 'Reviens juste avant ton coup');

    const chercher = async () => {
      o.echiquier.afficher({ fen: m.fen }, orientation);
      while (moi === generation) {
        const attente = o.echiquier.attendreCoup();
        // Après « attendreCoup », qui efface les flèches.
        decorer();
        const uci = await attente;
        if (moi !== generation) return;
        if (m.acceptes.includes(uci)) {
          o.echiquier.signaler('juste');
          o.echiquier.decorer({});
          const seul = m.acceptes.length === 1 ? ', et le seul bon ici' : '';
          return finir(uci === meilleur ? `Oui, ${san(uci)} : c’est le meilleur coup${seul}.` : `Oui, ${san(uci)} est un bon coup. Le meilleur était ${san(meilleur)}.`, true);
        }
        propre = false;
        o.echiquier.signaler('faux');
        const suite = indice ? 'Le meilleur coup part de la case en vert.' : 'Essaie encore, ou demande un indice.';
        dire(uci === m.joue ? 'C’est le coup de la partie. Cherche mieux.' : `Il y a mieux. ${suite}`, 'faux');
        // La pièce revient d'elle-même : rappeler l'échiquier plus tôt annulerait son retour.
        await attendre(PAUSE_ERREUR_MS);
      }
    };
    void chercher();
  }

  // ——— Fin ———
  function fin() {
    generation++;
    if (o.fin) return o.fin.montrer();
    const moments = o.partie.moments!;
    const n = moments.length;
    const nom = `${n} moment${n > 1 ? 's' : ''} clé${n > 1 ? 's' : ''}`;
    const bilan = el('p');
    if (!n) bilan.textContent = 'Aucune erreur nette dans cette partie.';
    else if (repondus && entres === repondus) bilan.textContent = `${nom}, à retrouver dans ta Révision.`;
    else if (repondus)
      bilan.textContent = `${nom}, dont ${entres || 'aucun'} dans ta Révision : elle a déjà ${ERREURS_MAX} erreurs à travailler.`;
    else bilan.textContent = `${nom}.`;

    const cles = new Set(moments.filter((m) => !m.repris).map((m) => m.demiCoup));
    const { liste, nav, aller } = listeCoups(historique, o.echiquier, orientation, cles);

    const actions = el('div', 'bloc-actions');
    actions.append(bouton('Nouvelle partie', o.surNouvelle, 'bouton bouton-principal'));
    if (n) actions.append(bouton('Revoir les moments', () => montrer(0, false)));
    const themes = el('div', 'bloc-actions');
    for (const t of themesSurs(moments)) themes.append(bouton(`S’entraîner : ${NOMS_THEMES[t].toLowerCase()} →`, () => o.surTheme(t)));
    zone.replaceChildren(bilan, el('p', 'doux', cles.size ? 'Tes moments clés sont soulignés. Clique sur un coup pour revoir la position.' : 'Clique sur un coup pour revoir la position.'), liste, nav, actions);
    if (themes.childElementCount) zone.append(themes);
    titreEcran(zone, issue);
    aller(historique.length - 1);
  }

  const moments = o.partie.moments;
  if (!moments) void analyser();
  else if (o.revoir && moments.length) montrer(0, false);
  else {
    const premier = moments.findIndex((m) => m.trouve === undefined);
    if (premier >= 0) montrer(premier, true);
    else fin();
  }
  return () => {
    generation++;
  };
}
