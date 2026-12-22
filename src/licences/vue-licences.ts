/*
 * Page « Licences et code source » : obligation de la GPL (Stockfish, chessground, pièces cburnett).
 */

/** Dépôt public de l'Académie ; rempli à la mise en ligne (vide : le lien n'est pas affiché). */
export const URL_CODE_SOURCE = 'https://github.com/functbetienne/academie-echecs';

interface Composant {
  nom: string;
  role: string;
  licence: string;
  url: string;
}

const COMPOSANTS: Composant[] = [
  { nom: 'Stockfish', role: 'le moteur d’échecs', licence: 'GPL-3.0', url: 'https://github.com/official-stockfish/Stockfish' },
  { nom: 'stockfish.js 19.0.1', role: 'Stockfish compilé pour le navigateur', licence: 'GPL-3.0', url: 'https://github.com/nmrugg/stockfish.js' },
  { nom: 'chessground 9.2.1', role: 'l’échiquier interactif', licence: 'GPL-3.0', url: 'https://github.com/lichess-org/chessground' },
  { nom: 'Pièces « cburnett »', role: 'dessinées par Colin M.L. Burnett', licence: 'GPL-2.0 ou ultérieure', url: 'https://github.com/lichess-org/lila/tree/master/public/piece/cburnett' },
  { nom: 'chess.js 1.4.0', role: 'les règles du jeu', licence: 'BSD-2-Clause', url: 'https://github.com/jhlywa/chess.js' },
  { nom: 'markdown-it 15.0.3', role: 'la mise en forme des leçons', licence: 'MIT', url: 'https://github.com/markdown-it/markdown-it' },
];

function el<K extends keyof HTMLElementTagNameMap>(tag: K, classe?: string, texte?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texte) e.textContent = texte;
  return e;
}

function lien(texte: string, url: string): HTMLAnchorElement {
  const a = el('a', '', texte);
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
}

export function afficherLicences(racine: HTMLElement, o: { surQuitter: () => void }): () => void {
  document.title = 'Licences et code source';
  const page = el('main', 'carte licences');
  const retour = el('button', 'bouton', '← Parcours');
  retour.type = 'button';
  retour.addEventListener('click', o.surQuitter);
  page.append(retour, el('h1', '', 'Licences et code source'));

  const intro = el('p', 'accueil-texte');
  intro.append('L’Académie est un logiciel libre, sous licence GPL version 3 ou ultérieure. ');
  if (URL_CODE_SOURCE) intro.append('Son code source est disponible ici : ', lien(URL_CODE_SOURCE, URL_CODE_SOURCE), '.');
  else intro.append('Son code source est disponible sur demande.');
  page.append(intro, el('h2', '', 'Composants utilisés'));

  const liste = el('ul', 'licences-liste');
  for (const c of COMPOSANTS) {
    const li = el('li');
    li.append(el('strong', '', c.nom), ` — ${c.role}. Licence ${c.licence}. `, lien('Code source', c.url));
    liste.append(li);
  }
  page.append(liste);
  page.append(el('h2', '', 'Image'));
  const image = el('p', 'accueil-texte');
  image.append(
    'Platon, d’après ',
    el('em', '', 'L’École d’Athènes'),
    ' de Raphaël (1509-1511), œuvre du domaine public. Relevé réalisé pour l’Académie à partir d’une reproduction de ',
    lien('Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg'),
    '.',
  );
  page.append(image);
  const texte = el('p', 'accueil-note');
  texte.append('Texte de la licence GPL fourni avec le moteur : ', lien('Copying.txt', './moteur/Copying.txt'), '.');
  page.append(texte);

  racine.replaceChildren(page);
  return () => page.remove();
}
