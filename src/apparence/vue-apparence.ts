/** Application de l'apparence choisie, et page « Apparence » avec aperçu en direct. */
import cburnett from 'chessground/assets/chessground.cburnett.css?raw';
import { creerEchiquier } from '../echiquier/echiquier';
import { animerCoups, attendreMs } from '../lecon/animation';
import { CLE_VITESSE, delaiCoup, glissement, vitesseCourante, VITESSES, type IdVitesse } from '../lecon/vitesse';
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
const DEPART = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
/** 1.e4 e5 2.Cf3 Cc6 : le début de partie joué pour essayer une vitesse. */
const DEMO = [
  { uci: 'e2e4', libelle: '1.e4', fenApres: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1' },
  { uci: 'e7e5', libelle: '1…e5', fenApres: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2' },
  { uci: 'g1f3', libelle: '2.Cf3', fenApres: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2' },
  { uci: 'b8c6', libelle: '2…Cc6', fenApres: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3' },
];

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

  // Vitesse des coups animés : chaque choix se montre aussitôt sur l'aperçu, avec le début d'une partie.
  const sectionVitesse = el('section', 'bloc');
  sectionVitesse.appendChild(el('h2', '', 'Vitesse des coups animés'));
  sectionVitesse.appendChild(
    el('p', 'aveugle-aide', 'Dans les leçons, l’échiquier joue les coups cités par le texte, un par un. Choisis le rythme qui te laisse suivre, ou « Coup par coup » pour avancer toi-même avec ◀ et ▶.'),
  );
  const vitesses = el('div', 'apparence-choix');
  vitesses.setAttribute('role', 'group');
  vitesses.setAttribute('aria-label', 'Vitesse des coups animés');
  let demo = 0;
  const montrer = async (v: IdVitesse) => {
    const moi = ++demo;
    const perime = () => moi !== demo;
    // Coup par coup : l'aperçu joue au rythme moyen, comme « Revoir les coups » dans les leçons.
    const delai = v === 'pas' ? delaiCoup('moyenne') : delaiCoup(v);
    if (await animerCoups(echiquier, DEPART, 'white', DEMO, delai, { perime, glisse: glissement(v) })) {
      await attendreMs(Math.max(delai, 800));
      if (!perime()) echiquier.afficher(APERCU, 'white');
    }
  };
  for (const [id, v] of Object.entries(VITESSES) as [IdVitesse, (typeof VITESSES)[IdVitesse]][]) {
    const b = el('button', 'bouton apparence-option', v.nom);
    b.type = 'button';
    b.setAttribute('aria-pressed', String(id === vitesseCourante()));
    b.addEventListener('click', () => {
      localStorage.setItem(CLE_VITESSE, id);
      choisir(vitesses, b);
      void montrer(id);
    });
    vitesses.appendChild(b);
  }
  sectionVitesse.appendChild(vitesses);

  texte.append(
    sectionDamier,
    sectionPieces,
    sectionVitesse,
    el('p', 'aveugle-aide', 'Ton choix s’applique tout de suite à tous les échiquiers : leçons, exercices, parties et répertoire. Il est gardé dans ce navigateur.'),
  );

  document.title = 'Apparence';
  return () => {
    demo++;
    echiquier.detruire();
  };
}
