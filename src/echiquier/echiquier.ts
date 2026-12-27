import { Chessground } from 'chessground';
import type { Api } from 'chessground/api';
import type { Key } from 'chessground/types';
import { Chess } from 'chess.js';
import 'chessground/assets/chessground.base.css';
import 'chessground/assets/chessground.brown.css';
import 'chessground/assets/chessground.cburnett.css';
import './echiquier.css';
import type { Position } from '../contenu/types';
import { lireSaisie } from '../aveugle/saisie';
import { destinationsLegales, estPromotion } from './coups-legaux';

export type Orientation = 'white' | 'black';

export interface Echiquier {
  /** Affiche une position en lecture seule, avec flèches et cases surlignées. */
  afficher(pos: Position, orientation?: Orientation): void;
  /** Laisse l'élève jouer un coup légal du camp au trait ; résout en UCI (« e7e8n »). */
  attendreCoup(): Promise<string>;
  /** Joue un coup de l'app ; la pièce glisse pendant `duree` ms (220 par défaut, 0 = sans glissement). */
  jouer(uci: string, duree?: number): void;
  /** Ajoute les flèches et les cases d'une position à l'échiquier affiché, sans le redessiner. */
  decorer(pos: Pick<Position, 'fleches' | 'cases'>): void;
  /** Retour visuel ; « faux » annule le dernier coup de l'élève. */
  signaler(type: 'juste' | 'faux'): void;
  /** Attend un clic sur une case (exercices de repérage) ; résout son nom (« e4 »). */
  attendreCase(): Promise<string>;
  /** Colore des cases : « cible » (à trouver), « juste » ou « faux ». */
  marquer(cases: Partial<Record<string, 'cible' | 'juste' | 'faux'>>): void;
  /** Coordonnées (a–h, 1–8) sur les bords, et cases claires/foncées ; « uni » cache les couleurs des cases. */
  apparence(o: { coordonnees: boolean; uni?: boolean }): void;
  /** FEN de la position affichée. */
  fen(): string;
  detruire(): void;
}

const PIECES_PROMOTION: { lettre: string; role: string }[] = [
  { lettre: 'q', role: 'queen' },
  { lettre: 'r', role: 'rook' },
  { lettre: 'b', role: 'bishop' },
  { lettre: 'n', role: 'knight' },
];

const couleurAuTrait = (fen: string): Orientation => (fen.split(' ')[1] === 'b' ? 'black' : 'white');

/**
 * Sous l'échiquier, un champ pour écrire son coup. Il apparaît au premier coup demandé et garde ensuite sa place,
 * pour que la page ne saute pas. L'échiquier doit être posé dans une colonne.
 */
function creerSaisie(conteneur: HTMLElement) {
  const formulaire = document.createElement('form');
  formulaire.className = 'echiquier-saisie';
  const champ = document.createElement('input');
  champ.type = 'text';
  champ.autocomplete = 'off';
  champ.autocapitalize = 'off';
  champ.spellcheck = false;
  champ.maxLength = 30;
  champ.placeholder = 'Ou écris ton coup : e4, Cf3, O-O…';
  champ.setAttribute('aria-label', 'Écrire ton coup');
  const refus = document.createElement('p');
  refus.className = 'echiquier-refus';
  refus.setAttribute('role', 'alert');
  const jouer = document.createElement('button');
  jouer.type = 'submit';
  jouer.className = 'bouton';
  jouer.textContent = 'Jouer';
  formulaire.append(champ, jouer, refus);
  let surTexte: ((texte: string) => string | null) | null = null;
  // Qui vient d'écrire un coup écrira sans doute le suivant : le champ reprend la main, sauf si l'élève est ailleurs.
  let parEcrit = false;
  champ.addEventListener('input', () => (refus.textContent = ''));
  formulaire.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!surTexte || !champ.value.trim()) return;
    parEcrit = true;
    refus.textContent = surTexte(champ.value) ?? '';
    if (refus.textContent) champ.select();
  });
  return {
    /** `lire` joue le coup écrit, ou rend la raison de son refus. */
    ouvrir(lire: (texte: string) => string | null) {
      if (!formulaire.isConnected) conteneur.after(formulaire);
      surTexte = lire;
      champ.value = refus.textContent = '';
      champ.readOnly = false;
      formulaire.classList.remove('echiquier-saisie-cachee');
      if (parEcrit && (!document.activeElement || document.activeElement === document.body)) champ.focus({ preventScroll: true });
    },
    /** Le coup est joué : le champ attend le suivant. */
    fermer() {
      surTexte = null;
      champ.value = refus.textContent = '';
      champ.readOnly = true;
    },
    cacher: () => formulaire.classList.add('echiquier-saisie-cachee'),
    clic: () => (parEcrit = false),
    retirer: () => formulaire.remove(),
  };
}

export function creerEchiquier(conteneur: HTMLElement, { clavier = false } = {}): Echiquier {
  const saisie = clavier ? creerSaisie(conteneur) : null;
  conteneur.classList.add('echiquier');
  const plateau = document.createElement('div');
  plateau.className = 'echiquier-plateau';
  conteneur.appendChild(plateau);

  let jeu = new Chess();
  let fenAvantCoup: string | null = null;
  let annulerAttente: (() => void) | null = null;
  // Génération : toute interaction (promotion en attente, retour en arrière différé)
  // lancée avant un nouvel afficher/attendreCoup/detruire est ignorée.
  let generation = 0;
  const fermerPromotion = () => conteneur.querySelector('.echiquier-promotion')?.remove();
  const nouvelleGeneration = () => {
    generation++;
    fermerPromotion();
    annulerAttente?.();
    saisie?.fermer();
  };

  const cg: Api = Chessground(plateau, {
    fen: jeu.fen(),
    coordinates: true,
    movable: { free: false, color: undefined, showDests: true },
    premovable: { enabled: false },
    draggable: { showGhost: true },
    animation: { enabled: true, duration: 220 },
    highlight: { lastMove: true, check: true },
    drawable: { enabled: false, visible: true },
  });

  function synchroniser(dernierCoup?: [string, string]) {
    cg.set({
      fen: jeu.fen(),
      turnColor: couleurAuTrait(jeu.fen()),
      check: jeu.inCheck(),
      lastMove: dernierCoup as Key[] | undefined,
    });
  }

  function choisirPromotion(vers: string, couleur: Orientation): Promise<string> {
    return new Promise((resoudre) => {
      const voile = document.createElement('div');
      voile.className = 'echiquier-promotion';
      voile.setAttribute('role', 'dialog');
      voile.setAttribute('aria-label', 'Choisir la pièce de promotion');
      const boite = document.createElement('div');
      boite.className = 'echiquier-promotion-choix';
      for (const p of PIECES_PROMOTION) {
        const bouton = document.createElement('button');
        bouton.type = 'button';
        bouton.className = 'echiquier-promotion-piece cg-wrap';
        bouton.setAttribute('aria-label', { q: 'Dame', r: 'Tour', b: 'Fou', n: 'Cavalier' }[p.lettre]!);
        const piece = document.createElement('piece');
        piece.className = `${p.role} ${couleur}`;
        bouton.appendChild(piece);
        bouton.addEventListener('click', () => {
          voile.remove();
          resoudre(p.lettre);
        });
        boite.appendChild(bouton);
      }
      voile.appendChild(boite);
      voile.dataset.case = vers;
      conteneur.appendChild(voile);
      (boite.firstElementChild as HTMLElement).focus();
    });
  }

  return {
    afficher(pos, orientation) {
      nouvelleGeneration();
      saisie?.cacher();
      // Les positions sans roi (échiquier vide des exercices de repérage) sont permises.
      jeu = new Chess(pos.fen, { skipValidation: true });
      fenAvantCoup = null;
      cg.set({
        fen: pos.fen,
        orientation: orientation ?? 'white',
        turnColor: couleurAuTrait(pos.fen),
        check: jeu.inCheck(),
        lastMove: undefined,
        movable: { color: undefined, dests: new Map() },
        highlight: { custom: new Map((pos.cases ?? []).map((c) => [c as Key, 'surligne'])) },
      });
      cg.setAutoShapes(
        (pos.fleches ?? []).map((f) => ({ orig: f.slice(0, 2) as Key, dest: f.slice(2, 4) as Key, brush: 'green' })),
      );
    },

    attendreCoup() {
      nouvelleGeneration();
      const moi = generation;
      return new Promise<string>((resoudre) => {
        const fen = jeu.fen();
        const couleur = couleurAuTrait(fen);
        cg.setAutoShapes([]);
        const finir = (uci: string) => {
          fenAvantCoup = fen;
          jeu.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
          synchroniser([uci.slice(0, 2), uci.slice(2, 4)]);
          if (jeu.isGameOver()) saisie?.cacher();
          resoudre(uci);
        };
        saisie?.ouvrir((texte) => {
          const lu = lireSaisie(jeu, texte, { pieceExigee: true });
          if (!lu.ok) return lu.raison;
          annulerAttente?.();
          saisie.fermer();
          cg.cancelMove();
          finir(lu.coup.from + lu.coup.to + (lu.coup.promotion ?? ''));
          return null;
        });
        cg.set({
          turnColor: couleur,
          movable: {
            color: couleur,
            dests: destinationsLegales(fen) as Map<Key, Key[]>,
            events: {
              after: async (de: Key, vers: Key) => {
                cg.set({ movable: { color: undefined, dests: new Map() } });
                annulerAttente = null;
                saisie?.fermer();
                saisie?.clic();
                let uci = de + vers;
                if (estPromotion(fen, de, vers)) uci += await choisirPromotion(vers, couleur);
                if (moi !== generation) return; // la position a changé pendant le choix
                finir(uci);
              },
            },
          },
        });
        annulerAttente = () => {
          cg.set({ movable: { color: undefined, dests: new Map() } });
          annulerAttente = null;
        };
      });
    },

    jouer(uci, duree = 220) {
      const de = uci.slice(0, 2);
      const vers = uci.slice(2, 4);
      jeu.move({ from: de, to: vers, promotion: uci[4] });
      cg.set({ animation: { enabled: duree > 0, duration: duree } });
      cg.move(de as Key, vers as Key);
      synchroniser([de, vers]);
      fenAvantCoup = null;
      if (jeu.isGameOver()) saisie?.cacher();
    },

    decorer(pos) {
      cg.set({ highlight: { custom: new Map((pos.cases ?? []).map((c) => [c as Key, 'surligne'])) } });
      cg.setAutoShapes(
        (pos.fleches ?? []).map((f) => ({ orig: f.slice(0, 2) as Key, dest: f.slice(2, 4) as Key, brush: 'green' })),
      );
    },

    signaler(type) {
      if (type === 'juste') saisie?.cacher();
      conteneur.classList.remove('echiquier-juste', 'echiquier-faux');
      void conteneur.offsetWidth; // relance l'animation
      conteneur.classList.add(type === 'juste' ? 'echiquier-juste' : 'echiquier-faux');
      if (type === 'faux' && fenAvantCoup) {
        const fen = fenAvantCoup;
        const moi = generation;
        setTimeout(() => {
          if (moi !== generation) return;
          jeu = new Chess(fen);
          synchroniser();
        }, 350);
        fenAvantCoup = null;
      }
    },

    attendreCase() {
      nouvelleGeneration();
      const moi = generation;
      return new Promise<string>((resoudre) => {
        cg.set({
          movable: { color: undefined, dests: new Map() },
          events: {
            select: (k: Key) => {
              if (moi !== generation) return;
              cg.set({ events: { select: undefined } });
              cg.selectSquare(null);
              annulerAttente = null;
              resoudre(k);
            },
          },
        });
        annulerAttente = () => {
          cg.set({ events: { select: undefined } });
          annulerAttente = null;
        };
      });
    },

    marquer(cases) {
      cg.set({ highlight: { custom: new Map(Object.entries(cases).map(([c, t]) => [c as Key, `reperage-${t}`])) } });
    },

    apparence({ coordonnees, uni = false }) {
      conteneur.classList.toggle('sans-coordonnees', !coordonnees);
      conteneur.classList.toggle('echiquier-uni', uni);
    },

    fen: () => jeu.fen(),

    detruire() {
      nouvelleGeneration();
      saisie?.retirer();
      cg.destroy();
      conteneur.replaceChildren();
      conteneur.classList.remove('echiquier');
    },
  };
}
