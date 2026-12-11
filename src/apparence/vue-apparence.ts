/** Application de l'apparence choisie, et page « Apparence » avec aperçu en direct. */
import cburnett from 'chessground/assets/chessground.cburnett.css?raw';
import { creerEchiquier } from '../echiquier/echiquier';
import { CLE_APPARENCE, cssApparence, DAMIERS, FINITIONS, lireApparence, svgDamier, type Apparence, type IdDamier, type IdFinition } from './apparence';

/** Applique l'apparence à tous les échiquiers de l'application (feuille de style partagée). */
export function appliquerApparence(a: Apparence = lireApparence(localStorage.getItem(CLE_APPARENCE))): void {
  let style = document.getElementById('apparence-echiquier');
  if (!style) {
    style = document.createElement('style');
    style.id = 'apparence-echiquier';
    document.head.appendChild(style);
  }
  style.textContent = cssApparence(a, cburnett);
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, classe = '', texte = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texte) e.textContent = texte;
  return e;
}

/** Position d'aperçu : une Italienne, avec une flèche et une case surlignée pour juger la lisibilité. */
const APERCU = {
  fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
  fleches: ['f3g5'],
  cases: ['f7'],
};

export function afficherApparence(racine: HTMLElement, o: { surQuitter: () => void }): () => void {
  racine.replaceChildren();
  window.scrollTo(0, 0);
  const reglage = lireApparence(localStorage.getItem(CLE_APPARENCE));

  const entete = el('header', 'lecon-entete');
  const retour = el('button', 'bouton bouton-discret', '← Parcours');
  retour.type = 'button';
  retour.addEventListener('click', o.surQuitter);
  entete.append(retour, el('div', 'lecon-ariane', 'Apparence'));
  const corps = el('div', 'lecon-corps');
  const texte = el('article', 'lecon-texte');
  const plateau = el('aside', 'lecon-plateau');
  const collant = el('div', 'lecon-plateau-collant');
  const zoneEchiquier = el('div');
  collant.appendChild(zoneEchiquier);
  plateau.appendChild(collant);
  corps.append(texte, plateau);
  racine.append(entete, corps);
  const echiquier = creerEchiquier(zoneEchiquier);
  echiquier.afficher(APERCU, 'white');

  texte.append(el('h1', '', 'Apparence'), el('p', 'lecon-sous-titre', 'Le damier et les pièces de tous tes échiquiers'));

  const choisir = (groupe: HTMLElement, bouton: HTMLButtonElement) => {
    for (const b of groupe.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b === bouton));
  };
  const enregistrer = () => {
    localStorage.setItem(CLE_APPARENCE, JSON.stringify(reglage));
    appliquerApparence(reglage);
  };

  const sectionDamier = el('section', 'bloc');
  sectionDamier.appendChild(el('h2', '', 'Damier'));
  const damiers = el('div', 'apparence-choix');
  damiers.setAttribute('role', 'group');
  damiers.setAttribute('aria-label', 'Damier');
  for (const [id, d] of Object.entries(DAMIERS) as [IdDamier, (typeof DAMIERS)[IdDamier]][]) {
    const b = el('button', 'bouton apparence-option');
    b.type = 'button';
    const vignette = el('span', 'apparence-vignette');
    vignette.setAttribute('aria-hidden', 'true');
    vignette.style.backgroundImage = `url("data:image/svg+xml;base64,${btoa(svgDamier(d))}")`;
    b.append(vignette, el('span', '', d.nom));
    b.setAttribute('aria-pressed', String(id === reglage.damier));
    b.addEventListener('click', () => {
      reglage.damier = id;
      choisir(damiers, b);
      enregistrer();
    });
    damiers.appendChild(b);
  }
  sectionDamier.appendChild(damiers);

  const sectionPieces = el('section', 'bloc');
  sectionPieces.appendChild(el('h2', '', 'Pièces'));
  const pieces = el('div', 'apparence-choix');
  pieces.setAttribute('role', 'group');
  pieces.setAttribute('aria-label', 'Pièces');
  for (const [id, f] of Object.entries(FINITIONS) as [IdFinition, (typeof FINITIONS)[IdFinition]][]) {
    const b = el('button', 'bouton apparence-option', f.nom);
    b.type = 'button';
    b.setAttribute('aria-pressed', String(id === reglage.pieces));
    b.addEventListener('click', () => {
      reglage.pieces = id;
      choisir(pieces, b);
      enregistrer();
    });
    pieces.appendChild(b);
  }
  sectionPieces.appendChild(pieces);
  texte.append(
    sectionDamier,
    sectionPieces,
    el('p', 'aveugle-aide', 'Ton choix s’applique tout de suite à tous les échiquiers : leçons, exercices, parties et répertoire. Il est gardé dans ce navigateur.'),
  );

  document.title = 'Apparence';
  return () => echiquier.detruire();
}
