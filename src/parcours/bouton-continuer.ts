import type { Route } from '../app/routeur';

/** Le grand bouton vert de l'accueil et des pages de niveau ; sans route, il annonce que tout est fait. */
export function boutonContinuer(libelle: string, suite: { titre: string; route?: Route }, surOuvrir: (r: Route) => void): HTMLButtonElement {
  const { titre, route } = suite;
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'continuer';
  const span = (classe: string, texte: string) => {
    const s = document.createElement('span');
    s.className = classe;
    s.textContent = texte;
    return s;
  };
  const textes = document.createElement('span');
  textes.append(span('continuer-libelle', libelle), span('continuer-titre', titre));
  const fleche = span('continuer-fleche', route ? '→' : '✓');
  fleche.setAttribute('aria-hidden', 'true');
  b.append(textes, fleche);
  if (route) b.addEventListener('click', () => surOuvrir(route));
  else b.disabled = true;
  return b;
}
