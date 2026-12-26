/* « Va jouer » : l'invitation à jouer de vraies parties, après un examen et dans le carnet. */
import { bouton, el } from '../jeu/vue-moments';

function lienExterne(texte: string, url: string): HTMLAnchorElement {
  const a = el('a', '', texte);
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
}

export function invitation(titre: string, surCarnet?: () => void): HTMLElement {
  const bloc = el('section', 'invitation');
  const ou = el('p', 'doux', 'Pour jouer en ligne : ');
  ou.append(lienExterne('Lichess', 'https://lichess.org/'), ' ou ', lienExterne('Chess.com', 'https://www.chess.com/'), '. Rien ne presse, ton parcours reste ouvert.');
  bloc.append(
    el('h2', '', titre),
    el('p', '', 'Joue trois parties d’au moins dix minutes : en ligne, avec un proche ou dans un club. Rapporte celle qui t’a le plus appris. Une défaite convient très bien.'),
    ou,
  );
  if (surCarnet) bloc.append(bouton('Ouvrir mon carnet', surCarnet));
  return bloc;
}
