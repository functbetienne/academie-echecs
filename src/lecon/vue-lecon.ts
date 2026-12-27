import { retourVers } from '../parcours/parcours';
import type { Bloc, BlocExercice, BlocPlan, ExerciceCoup, Position, Qcm, Reperage } from '../contenu/types';
import { estExercice } from '../contenu/types';
import { creerEchiquier, type Echiquier, type Orientation } from '../echiquier/echiquier';
import { evaluerCoup } from '../exercices/coup';
import { expliquerCoupFaux } from '../exercices/refutation';
import { creerAdversaire, type Adversaire } from '../jeu/adversaire';
import { deUci } from '../jeu/analyse';
import { Chess } from 'chess.js';
import { ligneFrancaise } from '../exercices/notation';
import { evaluerQcm, ordreDesChoix } from '../exercices/qcm';
import { calculerScore, estReussi, SEUIL_REUSSITE } from '../progression/score';
import type { ContexteBloc } from '../retours/vue-retour';
import { blocALire, DELAI_AVANT_SUIVANT } from './lecture';
import { naviguer, type ActionLigne } from './ligne';
import { reperageReussi } from '../exercices/reperage';
import { monterSerie } from '../exercices/vue-reperage';
import { ouvrirPartie } from '../jeu/vue-partie';
import { attendreMs, clicRevoir, reprise } from './animation';
import { cheminDuPassage, fenAu } from './pas-a-pas';
import { delaiCoup, glissement, vitesseCourante } from './vitesse';
import { creerBande } from './bande-coups';
import { creerVuePlan, type VuePlan } from '../plans/vue-plan';

type Ligne = Extract<Bloc, { type: 'ligne' }>;
type Texte = Extract<Bloc, { type: 'texte' }>;

export type ModeSequence = 'etape' | 'evaluation' | 'examen' | 'bonus' | 'rappel' | 'revision' | 'positionnement' | 'plans';

export interface OptionsSequence {
  titre: string;
  filAriane: string;
  /** Remplace le sous-titre habituel du mode. */
  sousTitre?: string;
  blocs: Bloc[];
  mode: ModeSequence;
  /** Appelé quand l'élève termine ; le score est la part d'exercices réussis du premier coup, sans indice. */
  surTermine: (score: number) => void;
  surQuitter: () => void;
  /** Nom de la page où mène `surQuitter` (« Niveau 2 ») ; « Accueil » par défaut. */
  retour?: string;
  /** Boutons de l'écran de fin (facultatifs). */
  surSuivante?: () => void;
  surRevoir?: () => void;
  surBonus?: () => void;
  /** Ajouté sous l'écran de fin d'une épreuve réussie (invitation à jouer après un examen). */
  apresReussite?: () => HTMLElement;
  /** Appelé une fois par exercice résolu : réussi du premier coup, sans indice ? */
  surExercice?: (idExercice: string, reussi: boolean) => void;
  /** Demandé après chaque exercice (et `surExercice`) : vrai si la suite ne sert plus à rien. La série s'arrête là. */
  arreter?: () => boolean;
  /** Révision : ce qu'il reste à faire, dit à la fin de la série. */
  finDeSerie?: () => { texte: string; suite: 'aujourdhui' | 'en-plus' | null };
  /** Étape : les exercices ratés reviendront dans la Révision. */
  erreursRevues?: boolean;
  /** Leçon liée à une position de plan, ou à un exercice raté en Révision, montrée après la réponse. */
  leconDuPlan?: (moduleId: string) => { titre: string; hash: string } | null;
  /** Si fourni, un bouton « Passer » dans l'en-tête (rappel). */
  surPasser?: () => void;
  /** Si fourni, un petit bouton « Signaler ce passage » sur chaque bloc. */
  surSignaler?: (ctx: ContexteBloc) => void;
  /** Donne (puis retire, avec null) l'accès à la position affichée, pour le bouton « Signaler » général. */
  surEchiquier?: (fen: (() => string) | null) => void;
}

interface EtatExercice {
  resolu: boolean;
  reussi: boolean;
  erreurs: number;
}

const LIGNE_DE_LECTURE_LARGE = 0.4; // part de la hauteur d'écran (écran large)
const attendre = (ms: number) => new Promise((r) => setTimeout(r, ms));
const couleur = (fen: string): Orientation => (fen.split(' ')[1] === 'b' ? 'black' : 'white');
const FEN_VIDE: Position = { fen: '4k3/8/8/8/8/8/8/4K3 w - - 0 1' };

function el<K extends keyof HTMLElementTagNameMap>(tag: K, classe?: string, html?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (html !== undefined) e.innerHTML = html;
  return e;
}

/** Affiche une séquence de blocs en « livre interactif ». Renvoie la fonction de nettoyage. */
export function afficherSequence(racine: HTMLElement, opts: OptionsSequence): () => void {
  let nettoyer = monterSequence(racine, opts, recommencer);
  function recommencer() {
    nettoyer();
    nettoyer = monterSequence(racine, opts, recommencer);
  }
  return () => nettoyer();
}

function monterSequence(racine: HTMLElement, opts: OptionsSequence, recommencer: () => void): () => void {
  racine.replaceChildren();
  window.scrollTo(0, 0);

  // ——— Squelette ———
  const entete = el('header', 'lecon-entete');
  const retour = el('button', 'bouton bouton-discret', `← ${opts.retour ?? 'Accueil'}`);
  retour.type = 'button';
  retour.addEventListener('click', () => opts.surQuitter());
  const ariane = el('div', 'lecon-ariane');
  ariane.textContent = opts.filAriane;
  const avancement = el('div', 'lecon-avancement', '<div style="width:0%"></div>');
  avancement.setAttribute('role', 'progressbar');
  avancement.setAttribute('aria-label', 'Exercices résolus');
  entete.append(retour, ariane);
  if (opts.surPasser) {
    const passer = el('button', 'bouton bouton-discret', 'Passer →');
    passer.type = 'button';
    passer.addEventListener('click', () => opts.surPasser!());
    entete.appendChild(passer);
  }
  entete.appendChild(avancement);

  const corps = el('div', 'lecon-corps');
  const texte = el('article', 'lecon-texte');
  const plateau = el('aside', 'lecon-plateau');
  const collant = el('div', 'lecon-plateau-collant');
  const zoneEchiquier = el('div');
  const legende = el('div', 'lecon-legende');
  legende.setAttribute('aria-live', 'polite');
  const zoneBande = el('div');
  collant.append(zoneEchiquier, zoneBande, legende);
  // Coups joués sous l'échiquier ; les fondus suivent la vitesse choisie (aucun sans animation).
  const bande = creerBande(zoneBande, () => glissement(vitesseCourante()));
  plateau.appendChild(collant);
  corps.append(texte, plateau);
  racine.append(entete, corps);

  const titre = el('h1');
  titre.textContent = opts.titre;
  const sousTitre = el('p', 'lecon-sous-titre');
  sousTitre.textContent = opts.sousTitre ?? {
    etape: 'Leçon',
    evaluation: `Évaluation — ${Math.round(SEUIL_REUSSITE * 100)} % requis`,
    examen: `Examen de passage — ${Math.round(SEUIL_REUSSITE * 100)} % requis`,
    bonus: 'Exercices supplémentaires',
    rappel: 'Rappel du module précédent',
    revision: 'Les exercices à reprendre, tous modules confondus',
    positionnement: 'Test de positionnement — du premier coup, sans indice',
    plans: 'Trouve un plan, puis le coup qui le lance. Aucun indice.',
  }[opts.mode];
  texte.append(titre, sousTitre);

  const echiquier: Echiquier = creerEchiquier(zoneEchiquier, { clavier: true });
  // Sur écran étroit, l'échiquier est collé en haut : la ligne de lecture passe juste en dessous.
  racine.style.setProperty('--hauteur-entete', `${entete.offsetHeight}px`);
  const etroit = window.matchMedia('(max-width: 800px)').matches;
  const LIGNE_DE_LECTURE = etroit
    ? Math.min(0.85, (plateau.getBoundingClientRect().bottom + 90) / window.innerHeight)
    : LIGNE_DE_LECTURE_LARGE;

  echiquier.afficher(FEN_VIDE);
  opts.surEchiquier?.(() => echiquier.fen());

  // ——— Blocs ———
  const etats = new Map<string, EtatExercice>();
  const elements: HTMLElement[] = [];
  let jeton = 0; // invalide les interactions d'échiquier devenues obsolètes
  let detruite = false;
  let actif = -1;
  let dernier = Infinity; // la série s'arrête après ce bloc

  const exercices = opts.blocs.filter(estExercice);
  for (const ex of exercices) etats.set(ex.id, { resolu: false, reussi: true, erreurs: 0 });

  const majAvancement = () => {
    const total = exercices.length;
    const faits = [...etats.values()].filter((e) => e.resolu).length;
    (avancement.firstElementChild as HTMLElement).style.width = `${total && dernier === Infinity ? (100 * faits) / total : 100}%`;
    avancement.setAttribute('aria-valuenow', String(faits));
    avancement.setAttribute('aria-valuemax', String(total));
  };

  const majStatut = (i: number) => {
    const b = opts.blocs[i];
    if (!estExercice(b)) return;
    const etat = etats.get(b.id)!;
    const statut = elements[i].querySelector<HTMLElement>('.statut-exercice')!;
    statut.className = 'statut-exercice';
    if (etat.resolu) {
      statut.classList.add(etat.reussi ? 'reussi' : 'rate');
      statut.textContent = etat.reussi ? '✓ Réussi' : '○ À retravailler';
    } else statut.textContent = '';
  };

  /** Masque tout ce qui suit le premier exercice non résolu. */
  const majVisibilite = () => {
    let bloque = false;
    opts.blocs.forEach((b, i) => {
      elements[i].classList.toggle('bloc-masque', bloque || i > dernier);
      if (i <= dernier && estExercice(b) && !etats.get(b.id)!.resolu) bloque = true;
    });
    fin.classList.toggle('bloc-masque', bloque);
    majAvancement();
  };

  const resoudre = (i: number) => {
    const b = opts.blocs[i] as BlocExercice;
    const etatResolu = etats.get(b.id)!;
    if (!etatResolu.resolu) opts.surExercice?.(b.id, etatResolu.reussi);
    etatResolu.resolu = true;
    if (opts.arreter?.()) dernier = i;
    majStatut(i);
    majVisibilite();
    if (opts.mode === 'revision' && !etatResolu.reussi && b.type !== 'plan') proposerLecon(b.id, elements[i]);
    // Petit signe que la réponse est acceptée.
    if (etatResolu.reussi) {
      elements[i].classList.remove('bloc-accepte');
      void elements[i].offsetWidth; // relance l'animation
      elements[i].classList.add('bloc-accepte');
    }
    // Après un plan, l'élève lit les explications : c'est lui qui continue.
    if (b.type !== 'plan') avancer(i);
  };

  /** En Révision, un exercice raté renvoie à la leçon d'où il vient. */
  const proposerLecon = (id: string, s: HTMLElement) => {
    const lecon = opts.leconDuPlan?.(id.split('/')[0]);
    if (!lecon || s.querySelector('.lien-lecon')) return;
    const a = el('a', 'lien-lecon');
    a.href = lecon.hash;
    a.textContent = `Relire : ${lecon.titre.replace(/'/g, '’')} →`;
    s.append(a);
  };

  /** Avance la lecture jusqu'au bloc suivant qui porte une position ou un exercice. */
  const avancer = (i: number) => {
    const suivant = opts.blocs.findIndex((_, j) => j > i && j <= dernier && activable(j));
    const moi = jeton;
    setTimeout(() => {
      if (detruite || (moi !== jeton && opts.blocs[i].type === 'exercice-coup')) return;
      const cible = suivant >= 0 ? elements[suivant] : fin;
      // Place le haut du bloc juste au-dessus de la ligne de lecture.
      const haut = cible.getBoundingClientRect().top + window.scrollY - window.innerHeight * (LIGNE_DE_LECTURE - 0.08);
      window.scrollTo({ top: Math.max(0, haut), behavior: 'smooth' });
      if (suivant >= 0) activer(suivant);
    }, DELAI_AVANT_SUIVANT);
  };

  // Texte affiché du bloc, sans étiquette, statut, boutons d'action ni icône de signalement.
  const extraitDe = (s: HTMLElement) =>
    [...s.children]
      .filter((c) => !c.matches('.bloc-etiquette, .statut-exercice, .bloc-actions, .bouton-signaler, .bloc-masque'))
      .map((c) => (c as HTMLElement).innerText)
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 120);

  const ajouterSignalement = (s: HTMLElement, b: Bloc, i: number) => {
    const bouton = el('button', 'bouton-signaler', '⚑');
    bouton.type = 'button';
    bouton.title = 'Signaler ce passage';
    bouton.setAttribute('aria-label', 'Signaler ce passage');
    bouton.addEventListener('click', (ev) => {
      ev.stopPropagation();
      const fenBloc = b.type === 'exercice-coup' || b.type === 'ligne' || b.type === 'plan' ? b.fen : b.type === 'texte' || b.type === 'qcm' ? b.position?.fen : undefined;
      let exercice: string | undefined;
      if (estExercice(b)) {
        const etat = etats.get(b.id)!;
        exercice = !etat.resolu ? 'non résolu' : etat.reussi ? 'réussi' : 'raté';
      }
      const extrait = extraitDe(s);
      opts.surSignaler!({
        bloc: estExercice(b) ? b.id : `passage n° ${i + 1}`,
        extrait: extrait || undefined,
        fenBloc,
        fenEchiquier: echiquier.fen(),
        exercice,
      });
    });
    s.appendChild(bouton);
  };

  const rendreTexte = (b: Texte, i: number) => {
    const s = el('section', 'bloc bloc-texte', b.html);
    if (b.position) s.classList.add('bloc-avec-position');
    const p = b.position;
    if (p?.avant || p?.suite) {
      const barre = el('div', 'coups-animes');
      const bouton = (classe: string, texte: string, aria: string | null, f: () => void) => {
        const x = el('button', `bouton bouton-discret ${classe}`, texte);
        x.type = 'button';
        if (aria) x.setAttribute('aria-label', aria);
        x.addEventListener('click', f);
        barre.appendChild(x);
      };
      if (p.avant) bouton('coups-revoir', '↻ Revoir les coups', null, () => clicRevoir({ enLecture: () => enCours === i, activer: () => activer(i), jouer: (quoi) => void jouerPassage(b, i, quoi) }));
      const apresActivation = (f: () => void) => () => {
        activer(i);
        f();
      };
      bouton('coups-precedent', '◀', 'Coup précédent', apresActivation(() => pasManuel(b, i, -1)));
      bouton('coups-suivant', '▶', 'Coup suivant', apresActivation(() => pasManuel(b, i, +1)));
      if (p.suite) bouton('coups-suite', '▶ Voir la suite', null, apresActivation(() => void jouerPassage(b, i, suiteMontree(b, i) ? 'retour' : 'suite')));
      s.appendChild(barre);
    }
    return s;
  };

  // ——— Coups animés d'un passage ———
  // Chaque passage a un chemin (départ → coups « avant » → sa position → suite) et un nombre de coups joués.
  const pas = new Map<number, number>();
  const suiteMontree = (b: Texte, i: number) => (pas.get(i) ?? 0) > cheminDuPassage(b.position!).repere;
  let enCours = -1; // passage dont les coups se jouent automatiquement (son bouton « Revoir » devient « Passer »)
  const marquerEnCours = (i: number) => {
    const ancien = elements[enCours]?.querySelector('.coups-revoir');
    if (ancien) ancien.textContent = '↻ Revoir les coups';
    enCours = i;
    const bouton = elements[i]?.querySelector('.coups-revoir');
    if (bouton) bouton.textContent = '⏭ Passer';
  };
  const majBoutons = (b: Texte, i: number) => {
    const ch = cheminDuPassage(b.position!);
    const k = pas.get(i) ?? ch.repere;
    const s = elements[i];
    if (!s) return;
    const prec = s.querySelector<HTMLButtonElement>('.coups-precedent');
    const suiv = s.querySelector<HTMLButtonElement>('.coups-suivant');
    if (prec) prec.disabled = k <= 0;
    if (suiv) suiv.disabled = k >= ch.coups.length;
    const suite = s.querySelector('.coups-suite');
    if (suite) suite.textContent = k > ch.repere ? '↺ Revenir à la position' : '▶ Voir la suite';
  };
  /**
   * Amène l'échiquier au k-ième coup du chemin : un pas en avant glisse (et s'inscrit dans la bande),
   * un saut réaffiche. Sur la position du passage, ses flèches et cases reviennent après le glissement.
   */
  const allerA = (b: Texte, i: number, k: number, anime: boolean) => {
    const p = b.position!;
    const ch = cheminDuPassage(p);
    const avant = pas.get(i);
    pas.set(i, k);
    const glisse = glissement(vitesseCourante());
    const pasEnAvant = anime && avant !== undefined && k === avant + 1 && echiquier.fen().split(' ')[0] === fenAu(ch, avant).split(' ')[0];
    if (pasEnAvant) {
      echiquier.jouer(ch.coups[k - 1].uci, glisse);
      bande.ajouter(ch.coups[k - 1].libelle);
    } else {
      echiquier.afficher(k === ch.repere ? p : { fen: fenAu(ch, k) }, 'white');
      bande.remplacer(ch.coups.slice(Math.max(0, k - 3), k).map((c) => c.libelle));
    }
    if (pasEnAvant && k === ch.repere && (p.fleches || p.cases)) {
      const moi = jeton;
      setTimeout(() => {
        if (!detruite && moi === jeton && pas.get(i) === k) echiquier.decorer(p);
      }, glisse);
    }
    majBoutons(b, i);
  };
  /** Coup précédent ou suivant, à la main : arrête toute lecture automatique. */
  const pasManuel = (b: Texte, i: number, sens: number) => {
    jeton++;
    marquerEnCours(-1);
    legende.textContent = '';
    const ch = cheminDuPassage(b.position!);
    const k = Math.min(ch.coups.length, Math.max(0, (pas.get(i) ?? ch.repere) + sens));
    allerA(b, i, k, sens > 0);
  };
  /**
   * « avant » (à l'activation) : joue les coups qui mènent à la position, en reprenant la position affichée
   * si elle est sur le chemin ; « revoir » : depuis le départ ; « suite » : la suite ; « retour » et « passer » :
   * la position du passage. En coup par coup, rien ne se joue seul : l'échiquier attend « ▶ ».
   */
  const jouerPassage = async (b: Texte, i: number, quoi: 'avant' | 'revoir' | 'suite' | 'retour' | 'passer') => {
    const p = b.position!;
    const ch = cheminDuPassage(p);
    const moi = ++jeton;
    const perime = () => detruite || moi !== jeton;
    const v = vitesseCourante();
    marquerEnCours(-1);
    legende.textContent = '';
    if (quoi === 'retour' || quoi === 'passer' || v === 'aucune' || !(p.avant || p.suite)) {
      allerA(b, i, ch.repere, false);
      return;
    }
    if (v === 'pas' && (quoi === 'avant' || quoi === 'revoir')) {
      allerA(b, i, 0, false);
      if (ch.coups.length) legende.textContent = '▶ joue le coup suivant, ◀ revient en arrière.';
      return;
    }
    // Lecture automatique ; « Revoir » et « Voir la suite » jouent aussi en coup par coup, au rythme moyen.
    const delai = delaiCoup(v) || delaiCoup('moyenne');
    let debut: number;
    let fin: number;
    if (quoi === 'suite') {
      debut = ch.repere;
      fin = ch.coups.length;
    } else {
      debut = quoi === 'avant' && p.avant ? reprise(echiquier.fen(), p.avant) : 0;
      fin = ch.repere;
    }
    allerA(b, i, debut, false);
    if (debut < fin && quoi !== 'suite') marquerEnCours(i);
    for (let k = debut + 1; k <= fin; k++) {
      await attendreMs(delai);
      if (perime()) return;
      allerA(b, i, k, true);
    }
    if (quoi !== 'suite') marquerEnCours(-1);
  };

  // ——— Ligne commentée ———
  const demiCoups = new Map<number, number>(); // bloc → demi-coup affiché

  const montrerDemiCoup = (b: Ligne, i: number, cible: number) => {
    const avant = demiCoups.get(i) ?? 0;
    demiCoups.set(i, cible);
    // Un pas en avant s'anime ; un saut réaffiche la position.
    if (actif === i && cible === avant + 1 && cible > 0) {
      echiquier.jouer(b.coups[cible - 1].uci, glissement(vitesseCourante()) || 220);
      bande.ajouter(b.coups[cible - 1].libelle);
    } else {
      bande.vider();
      const fen = cible === 0 ? b.fen : b.coups[cible - 1].fenApres;
      echiquier.afficher({ fen }, b.orientation);
    }
    const s = elements[i];
    if (!s) return;
    for (const [k, bouton] of s.querySelectorAll<HTMLButtonElement>('.ligne-coups button').entries()) {
      bouton.classList.toggle('coup-courant', k === cible - 1);
      bouton.setAttribute('aria-current', k === cible - 1 ? 'step' : 'false');
    }
    const commentaire = s.querySelector<HTMLElement>('.ligne-commentaire')!;
    if (cible === 0) commentaire.innerHTML = '<span class="ligne-aide">Avance coup par coup avec ▶.</span>';
    else commentaire.innerHTML = `<strong>${b.coups[cible - 1].libelle}</strong> ${b.coups[cible - 1].html}`;
    const focusAvant = document.activeElement;
    s.querySelector<HTMLButtonElement>('[data-nav="precedent"]')!.disabled = cible === 0;
    s.querySelector<HTMLButtonElement>('[data-nav="debut"]')!.disabled = cible === 0;
    s.querySelector<HTMLButtonElement>('[data-nav="suivant"]')!.disabled = cible === b.coups.length;
    s.querySelector<HTMLButtonElement>('[data-nav="fin"]')!.disabled = cible === b.coups.length;
    // Un bouton désactivé perd le focus : on le passe au bouton actif le plus proche, pour garder les flèches du clavier.
    if (focusAvant instanceof HTMLButtonElement && focusAvant.disabled && s.contains(focusAvant)) {
      const repli = cible === 0 ? '[data-nav="suivant"]' : '[data-nav="precedent"]';
      s.querySelector<HTMLButtonElement>(repli)?.focus();
    }
    legende.textContent = cible === 0 ? '' : b.coups[cible - 1].libelle;
  };

  const rendreLigne = (b: Ligne, i: number) => {
    const s = el('section', 'bloc bloc-ligne');
    s.append(el('div', 'bloc-etiquette', 'Ligne commentée'));
    if (b.introHtml) s.append(el('div', '', b.introHtml));
    const liste = el('div', 'ligne-coups');
    b.coups.forEach((c, k) => {
      const bouton = el('button', '', c.libelle);
      bouton.type = 'button';
      bouton.addEventListener('click', () => {
        activer(i);
        montrerDemiCoup(b, i, k + 1);
      });
      liste.appendChild(bouton);
    });
    const commentaire = el('div', 'ligne-commentaire');
    commentaire.setAttribute('aria-live', 'polite');
    const nav = el('div', 'bloc-actions ligne-nav');
    const boutons: [ActionLigne, string, string][] = [
      ['debut', '⏮', 'Début de la ligne'],
      ['precedent', '◀', 'Coup précédent'],
      ['suivant', '▶', 'Coup suivant'],
      ['fin', '⏭', 'Fin de la ligne'],
    ];
    for (const [action, symbole, aide] of boutons) {
      const bouton = el('button', action === 'suivant' ? 'bouton bouton-principal' : 'bouton', symbole);
      bouton.type = 'button';
      bouton.dataset.nav = action;
      bouton.title = aide;
      bouton.setAttribute('aria-label', aide);
      bouton.addEventListener('click', () => {
        activer(i);
        montrerDemiCoup(b, i, naviguer(demiCoups.get(i) ?? 0, action, b.coups.length));
      });
      nav.appendChild(bouton);
    }
    // Flèches du clavier quand le focus est dans le bloc.
    s.addEventListener('keydown', (ev) => {
      const action = ({ ArrowLeft: 'precedent', ArrowRight: 'suivant', Home: 'debut', End: 'fin' } as Record<string, ActionLigne>)[ev.key];
      // Alt+←, Cmd+← … restent aux raccourcis du navigateur.
      if (!action || ev.altKey || ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
      ev.preventDefault();
      activer(i);
      montrerDemiCoup(b, i, naviguer(demiCoups.get(i) ?? 0, action, b.coups.length));
    });
    // Après la ligne, l'élève reprend la position finale contre Stockfish.
    const jouer = el('button', 'bouton ligne-jouer', '♞ Jouer la suite contre Stockfish');
    jouer.type = 'button';
    jouer.addEventListener('click', () => ouvrirPartie(b.coups.at(-1)?.fenApres ?? b.fen, b.orientation));
    s.append(nav, commentaire, liste, jouer);
    return s;
  };

  const rendreQcm = (b: Qcm, i: number) => {
    const s = el('section', 'bloc bloc-qcm');
    s.append(el('div', 'bloc-etiquette', 'Question'), el('span', 'statut-exercice'), el('div', '', b.questionHtml));
    const choix = el('div', 'qcm-choix');
    const explication = el('div', 'explication bloc-masque', b.explicationHtml ?? '');
    for (const c of ordreDesChoix(b.choix)) {
      const bouton = el('button', '', c.html);
      bouton.type = 'button';
      bouton.dataset.choix = c.id;
      bouton.addEventListener('click', () => {
        const etat = etats.get(b.id)!;
        if (etat.resolu) return;
        const juste = evaluerQcm(b, c.id);
        etat.reussi = juste;
        for (const autre of choix.querySelectorAll<HTMLButtonElement>('button')) {
          autre.disabled = true;
          if (autre.dataset.choix === b.reponse) autre.classList.add('choix-juste');
        }
        if (!juste) bouton.classList.add('choix-faux');
        explication.classList.remove('bloc-masque');
        legende.textContent = juste ? 'Bonne réponse.' : 'Ce n’est pas ça — la bonne réponse est en vert.';
        resoudre(i);
      });
      choix.appendChild(bouton);
    }
    s.append(choix, explication);
    return s;
  };

  const rendreCoup = (b: ExerciceCoup, i: number) => {
    const s = el('section', 'bloc bloc-exercice');
    s.append(el('div', 'bloc-etiquette', 'À toi de jouer'), el('span', 'statut-exercice'), el('div', '', b.consigneHtml));
    const retourEx = el('div', 'bloc-retour');
    retourEx.setAttribute('aria-live', 'polite');
    const actions = el('div', 'bloc-actions');
    if (b.indiceHtml) {
      const indice = el('button', 'bouton', 'Indice');
      indice.type = 'button';
      indice.addEventListener('click', () => {
        const etat = etats.get(b.id)!;
        if (!etat.resolu) etat.reussi = false;
        indice.replaceWith(el('div', 'indice', b.indiceHtml));
      });
      actions.appendChild(indice);
    }
    const solution = el('button', 'bouton bloc-masque', 'Voir la solution');
    solution.type = 'button';
    solution.dataset.role = 'solution';
    solution.addEventListener('click', () => montrerSolution(b, i));
    actions.appendChild(solution);
    s.append(actions, retourEx);
    if (b.explicationHtml) {
      const pourquoi = el('div', 'explication bloc-masque', b.explicationHtml);
      pourquoi.dataset.role = 'pourquoi';
      s.append(pourquoi);
    }
    return s;
  };

  async function lancerCoup(b: ExerciceCoup, i: number) {
    const moi = ++jeton;
    const etat = etats.get(b.id)!;
    const s = elements[i];
    const retourEx = s.querySelector<HTMLElement>('.bloc-retour')!;
    const solution = s.querySelector<HTMLElement>('[data-role="solution"]');
    echiquier.afficher({ fen: b.fen }, couleur(b.fen));
    if (etat.resolu) {
      s.querySelector('[data-role="pourquoi"]')?.classList.remove('bloc-masque');
      // Rejoue la ligne pour montrer la position finale.
      for (const c of b.lignes[0]) echiquier.jouer(c);
      return;
    }
    legende.textContent = couleur(b.fen) === 'white' ? 'Les Blancs jouent.' : 'Les Noirs jouent.';
    const historique: string[] = [];
    for (;;) {
      const uci = await echiquier.attendreCoup();
      if (moi !== jeton) return;
      const verdict = evaluerCoup(b, historique, uci);
      if (verdict.statut === 'faux') {
        echiquier.signaler('faux');
        etat.reussi = false;
        etat.erreurs++;
        retourEx.className = 'bloc-retour retour-faux';
        retourEx.textContent = b.moteur === 'ouverture' ? 'Ce n’est pas la ligne étudiée. Réessaie.' : b.moteur === 'plan' ? 'Ce n’est pas le coup demandé. Réessaie.' : 'Ce n’est pas le coup attendu. Réessaie.';
        if (etat.erreurs >= 2) solution?.classList.remove('bloc-masque');
        void expliquerErreur(b, historique, uci, retourEx, () => moi === jeton && !etat.resolu);
        await attendre(400);
        if (moi !== jeton) return;
        continue;
      }
      historique.push(uci);
      echiquier.signaler('juste');
      retourEx.className = 'bloc-retour retour-juste';
      retourEx.textContent = verdict.fini ? 'Bravo !' : 'Bien joué. Continue…';
      if (verdict.reponse) {
        await attendre(450);
        if (moi !== jeton) return;
        echiquier.jouer(verdict.reponse);
        historique.push(verdict.reponse);
      }
      if (verdict.fini) {
        legende.textContent = '';
        solution?.classList.add('bloc-masque');
        s.querySelector('[data-role="pourquoi"]')?.classList.remove('bloc-masque');
        resoudre(i);
        return;
      }
    }
  }

  // ——— Pourquoi un coup est faux ———
  let moteur: Adversaire | null = null;
  let derniereErreur = 0;
  /** Ajoute la réplique de Stockfish au message, si l'élève est toujours sur cette erreur. Rien pendant un examen ou le test. */
  async function expliquerErreur(b: ExerciceCoup, historique: string[], uci: string, retourEx: HTMLElement, actuel: () => boolean) {
    const erreur = ++derniereErreur;
    if (b.moteur === 'libre' || opts.mode === 'examen' || opts.mode === 'positionnement') return;
    const jeu = new Chess(b.fen);
    for (const c of historique) jeu.move(deUci(c));
    const base = retourEx.textContent;
    const texte = await expliquerCoupFaux(jeu.fen(), uci, (fen, profondeur) => {
      moteur ??= creerAdversaire();
      return moteur.analyser(fen, profondeur);
    });
    if (texte && !detruite && erreur === derniereErreur && actuel() && retourEx.textContent === base) retourEx.append(el('div', 'retour-pourquoi', texte));
  }

  async function montrerSolution(b: ExerciceCoup, i: number) {
    const moi = ++jeton;
    const etat = etats.get(b.id)!;
    etat.reussi = false;
    echiquier.afficher({ fen: b.fen }, couleur(b.fen));
    const retourEx = elements[i].querySelector<HTMLElement>('.bloc-retour')!;
    retourEx.className = 'bloc-retour';
    retourEx.textContent = `Solution : ${ligneFrancaise(b.fen, b.lignes[0])}`;
    for (const c of b.lignes[0]) {
      await attendre(650);
      if (moi !== jeton) return;
      echiquier.jouer(c);
    }
    elements[i].querySelector('[data-role="solution"]')?.classList.add('bloc-masque');
    elements[i].querySelector('[data-role="pourquoi"]')?.classList.remove('bloc-masque');
    resoudre(i);
  }

  // ——— Plans ———
  const vuesPlan = new Map<number, VuePlan>();
  const lancerPlan = (i: number) => {
    const moi = ++jeton;
    void vuesPlan.get(i)!.lancer(() => detruite || moi !== jeton);
  };
  const rendrePlan = (b: BlocPlan, i: number) => {
    const vue = creerVuePlan(b, {
      echiquier,
      legende,
      reprendre: () => (actif === i ? lancerPlan(i) : activer(i)),
      surFaute: () => (etats.get(b.id)!.reussi = false),
      surResolu: () => resoudre(i),
      surSuivant: () => avancer(i),
      lecon: opts.leconDuPlan?.(b.moduleId) ?? null,
    });
    vuesPlan.set(i, vue);
    return vue.element;
  };

  // ——— Repérage ———
  let serie: { arreter: () => void } | null = null;
  let indexSerie = -1;
  /** Arrête la série en cours et remet son bouton de départ. */
  const arreterSerie = () => {
    serie?.arreter();
    serie = null;
    const b = opts.blocs[indexSerie];
    const zone = elements[indexSerie]?.querySelector<HTMLElement>('.reperage-zone');
    if (!zone || b?.type !== 'reperage') return;
    const reprendre = el('button', 'bouton bouton-principal', `Recommencer (${b.nombre} cases)`);
    reprendre.type = 'button';
    const i = indexSerie;
    reprendre.addEventListener('click', () => {
      activer(i);
      lancerReperage(b, i);
    });
    zone.replaceChildren(reprendre);
  };
  const rendreReperage = (b: Reperage, i: number) => {
    const s = el('section', 'bloc bloc-exercice bloc-reperage');
    s.append(el('div', 'bloc-etiquette', 'Repérage'), el('span', 'statut-exercice'), el('div', '', b.consigneHtml));
    const zone = el('div', 'reperage-zone');
    const commencer = el('button', 'bouton bouton-principal', `Commencer (${b.nombre} cases)`);
    commencer.type = 'button';
    commencer.dataset.role = 'commencer';
    commencer.addEventListener('click', () => {
      activer(i);
      lancerReperage(b, i);
    });
    zone.appendChild(commencer);
    s.appendChild(zone);
    return s;
  };

  function lancerReperage(b: Reperage, i: number) {
    jeton++;
    serie?.arreter();
    indexSerie = i;
    const etat = etats.get(b.id)!;
    const zone = elements[i].querySelector<HTMLElement>('.reperage-zone')!;
    legende.textContent = b.orientation === 'white' ? 'Vu des Blancs.' : 'Vu des Noirs.';
    serie = monterSerie(zone, echiquier, {
      mode: b.mode,
      orientation: b.orientation,
      coordonnees: b.coordonnees,
      cases: b.cases,
      nombre: b.nombre,
      surFin: (erreurs) => {
        serie = null;
        echiquier.apparence({ coordonnees: true });
        const reussi = reperageReussi(erreurs);
        const recommencer = el('button', 'bouton', reussi ? 'Refaire une série' : 'Réessayer');
        recommencer.type = 'button';
        recommencer.addEventListener('click', () => lancerReperage(b, i));
        zone.appendChild(recommencer);
        if (etat.resolu) return; // une nouvelle série pour s'entraîner ne change pas le résultat
        etat.reussi = reussi;
        etat.erreurs = erreurs;
        resoudre(i);
      },
    });
  }

  const activer = (i: number) => {
    if (i === actif) return;
    elements[actif]?.classList.remove('bloc-actif');
    actif = i;
    elements[i].classList.add('bloc-actif');
    marquerEnCours(-1);
    bande.vider();
    const b = opts.blocs[i];
    // Une série de repérage en cours s'arrête dès qu'on passe à un autre bloc.
    if (serie) arreterSerie();
    echiquier.apparence({ coordonnees: true });
    if (b.type === 'reperage') {
      jeton++;
      echiquier.afficher({ fen: '8/8/8/8/8/8/8/8 w - - 0 1' }, b.orientation);
      legende.textContent = '';
      return;
    }
    if (b.type === 'exercice-coup') {
      void lancerCoup(b, i);
      return;
    }
    if (b.type === 'plan') {
      lancerPlan(i);
      return;
    }
    jeton++;
    if (b.type === 'ligne') {
      montrerDemiCoup(b, i, demiCoups.get(i) ?? 0);
      return;
    }
    if (b.type === 'texte' && b.position) {
      void jouerPassage(b, i, 'avant');
    } else if (b.type === 'qcm') {
      echiquier.afficher(b.position ?? FEN_VIDE);
      legende.textContent = '';
    }
  };

  opts.blocs.forEach((b, i) => {
    const e =
      b.type === 'texte'
        ? rendreTexte(b, i)
        : b.type === 'qcm'
          ? rendreQcm(b, i)
          : b.type === 'ligne'
            ? rendreLigne(b, i)
            : b.type === 'reperage'
              ? rendreReperage(b, i)
              : b.type === 'plan'
                ? rendrePlan(b, i)
                : rendreCoup(b, i);
    e.dataset.index = String(i);
    if (opts.surSignaler) ajouterSignalement(e, b, i);
    elements.push(e);
    texte.appendChild(e);
  });

  // Les blocs sans position ne changent pas l'échiquier : seuls ceux qui en portent un, et les exercices, sont « activables ».
  const activable = (i: number) => {
    const b = opts.blocs[i];
    return b.type !== 'texte' || !!b.position;
  };
  for (const [i, e] of elements.entries()) {
    if (activable(i)) e.addEventListener('click', (ev) => {
      if ((ev.target as HTMLElement).closest('button')) return;
      activer(i);
    });
  }

  // ——— Fin de séquence ———
  const fin = el('section', 'lecon-fin');
  const rendreFinInitiale = () => {
    fin.replaceChildren();
    // Le test n'affiche pas de note : la page suivante dit ce qu'il a trouvé.
    const test = opts.mode === 'positionnement';
    const terminer = el('button', 'bouton bouton-principal', test ? 'Continuer →' : exercices.length ? 'Terminer' : 'J’ai terminé');
    terminer.type = 'button';
    terminer.addEventListener('click', test ? () => opts.surSuivante?.() : terminerSequence);
    fin.append(
      el('p', '', test ? 'C’est noté.' : exercices.length ? 'Tous les exercices sont faits.' : 'Fin de la leçon.'),
      terminer,
    );
  };
  rendreFinInitiale();
  texte.appendChild(fin);

  function terminerSequence() {
    const score = calculerScore(exercices.map((ex) => etats.get(ex.id)!.reussi));
    const reussi = estReussi(score);
    opts.surTermine(score);
    fin.replaceChildren();
    const actions = el('div', 'bloc-actions');
    const bouton = (libelle: string, f: () => void, principal = false) => {
      const b = el('button', principal ? 'bouton bouton-principal' : 'bouton');
      b.type = 'button';
      b.textContent = libelle;
      b.addEventListener('click', f);
      actions.appendChild(b);
    };
    if (opts.mode === 'bonus') {
      fin.append(el('h2', '', 'Série terminée'), el('p', 'score', `${Math.round(score * 100)} %`));
      bouton('Nouvelle série', recommencer, true);
    } else if (opts.mode === 'revision') {
      const suite = opts.finDeSerie?.();
      fin.append(el('h2', '', 'Série terminée'), el('p', 'score', `${Math.round(score * 100)} %`));
      if (suite) fin.append(el('p', '', suite.texte));
      if (opts.surSuivante && suite?.suite) bouton(suite.suite === 'en-plus' ? 'Encore une série' : 'Continuer →', opts.surSuivante, suite.suite === 'aujourdhui');
    } else if (opts.mode === 'plans') {
      fin.append(el('h2', '', 'Série terminée'), el('p', 'score', `${Math.round(score * 100)} %`));
      if (opts.surSuivante) bouton('Nouvelle série', opts.surSuivante, true);
    } else if (opts.mode === 'rappel') {
      fin.append(el('h2', '', 'Rappel terminé'), el('p', '', 'Place à la nouvelle leçon.'));
      if (opts.surSuivante) bouton('Continuer →', opts.surSuivante, true);
    } else if (opts.mode === 'etape' && !reussi) {
      // Tout est résolu : la leçon est lue. Ce qui a été raté se travaille plus tard, pas en répétant des réponses déjà vues.
      fin.append(
        el('h2', '', 'Étape validée'),
        el('p', 'score', `${Math.round(score * 100)} % du premier coup`),
        ...(opts.erreursRevues ? [el('p', '', 'Ce que tu as raté reviendra dans la Révision.')] : []),
      );
      if (opts.surSuivante) bouton('Continuer →', opts.surSuivante, true);
      bouton('Recommencer', recommencer);
    } else if (reussi) {
      fin.append(
        el('h2', '', opts.mode === 'examen' ? 'Examen réussi !' : 'Étape validée'),
        el('p', 'score reussi', exercices.length ? `${Math.round(score * 100)} %` : '✓'),
      );
      if (opts.surSuivante) bouton('Continuer →', opts.surSuivante, true);
    } else {
      fin.append(
        el('h2', '', 'Pas encore'),
        el('p', 'score rate', `${Math.round(score * 100)} %`),
        el('p', '', `Il faut ${Math.round(SEUIL_REUSSITE * 100)} % de réponses justes du premier coup, sans indice.`),
      );
      bouton('Recommencer', recommencer, true);
      if (opts.surRevoir) bouton('Revoir la leçon', opts.surRevoir);
      if (opts.surBonus) bouton('Exercices supplémentaires', opts.surBonus);
    }
    bouton(retourVers(opts.retour ?? 'Accueil'), opts.surQuitter);
    fin.appendChild(actions);
    if (opts.mode === 'examen' && reussi && opts.apresReussite) fin.appendChild(opts.apresReussite());
    fin.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  // ——— Ligne de lecture ———
  const premier = opts.blocs.findIndex((_, i) => activable(i));
  const observateur = new IntersectionObserver(
    (entrees) => {
      for (const entree of entrees) {
        // Une série de repérage en cours ne s'interrompt pas parce qu'on fait défiler la page.
        if (!entree.isIntersecting || serie) continue;
        const i = Number((entree.target as HTMLElement).dataset.index);
        if (activable(i)) activer(blocALire(window.scrollY, i, premier));
      }
    },
    { rootMargin: `-${LIGNE_DE_LECTURE * 100}% 0px -${(1 - LIGNE_DE_LECTURE) * 100 - 1}% 0px` },
  );
  for (const e of elements) observateur.observe(e);

  majVisibilite();
  if (premier >= 0) activer(premier);

  return () => {
    detruite = true;
    jeton++;
    moteur?.terminer();
    opts.surEchiquier?.(null);
    observateur.disconnect();
    echiquier.detruire();
    racine.replaceChildren();
  };
}
