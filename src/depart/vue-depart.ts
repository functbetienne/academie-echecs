/* Les trois portes : premier écran d'un nouveau venu, à la place de la présentation. */
import type { Porte } from '../progression/types';
import { installerPlaton } from '../presentation/vue-presentation';

const PORTES: { porte: Porte; titre: string; detail: string }[] = [
  { porte: 'decouvre', titre: 'Je découvre les échecs', detail: 'La première leçon, tout de suite : l’échiquier.' },
  { porte: 'regles', titre: 'Je connais les règles', detail: 'Droit au niveau 1 : ce que vaut chaque pièce, et comment s’en servir.' },
  { porte: 'joue', titre: 'Je joue déjà', detail: 'Un test court, 15 questions au plus, pour trouver ton niveau.' },
];

function el<K extends keyof HTMLElementTagNameMap>(tag: K, classe?: string, texte?: string): HTMLElementTagNameMap[K] {
  const n = document.createElement(tag);
  if (classe) n.className = classe;
  if (texte !== undefined) n.textContent = texte;
  return n;
}

export function afficherDepart(racine: HTMLElement, o: { pseudo?: string; surPorte: (p: Porte) => void; surPresentation: () => void }): void {
  document.title = 'Bienvenue à l’Académie';
  const scene = el('main', 'presentation');
  const carte = el('section', 'presentation-carte avec-image');
  installerPlaton(carte);
  const contenu = el('div', 'presentation-contenu');
  contenu.append(
    el('p', 'presentation-etiquette', o.pseudo ? `Bienvenue, ${o.pseudo}` : 'Bienvenue à l’Académie'),
    el('h1', 'presentation-titre', 'Où en es-tu ?'),
  );
  const portes = el('div', 'depart-portes');
  for (const { porte, titre, detail } of PORTES) {
    const b = el('button', 'depart-porte');
    b.type = 'button';
    b.append(el('span', 'depart-porte-titre', titre), el('span', 'depart-porte-detail', detail));
    b.addEventListener('click', () => o.surPorte(porte));
    portes.append(b);
  }
  const bas = el('div', 'presentation-bas');
  const discret = (texte: string, action: () => void) => {
    const b = el('button', 'bouton bouton-discret', texte);
    b.type = 'button';
    b.addEventListener('click', action);
    return b;
  };
  bas.append(discret('Voir la présentation', o.surPresentation), discret('Aller à l’accueil', () => o.surPorte('accueil')));
  contenu.append(portes, el('p', 'depart-note', 'Rien n’est définitif : tous les niveaux restent ouverts.'), bas);
  carte.append(contenu);
  scene.append(carte);
  racine.replaceChildren(scene);
  window.scrollTo(0, 0);
  portes.querySelector('button')!.focus();
}
