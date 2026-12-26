/*
 * Changer de page : `aller` ajoute une page à l'historique, `rediriger` remplace l'adresse courante.
 */
import { versHash, type Route } from './routeur';

interface Navigateur {
  hash: () => string;
  /** Change l'adresse ; le navigateur ajoute une page et prévient (« hashchange »). */
  ajouter: (hash: string) => void;
  /** Change l'adresse sans ajouter de page ni prévenir. */
  remplacer: (hash: string) => void;
  afficher: () => void;
}

export function creerNavigation(n: Navigateur) {
  const aller = (r: Route) => {
    const h = versHash(r);
    if (n.hash() === h) n.afficher();
    else n.ajouter(h);
  };
  /** Page inexistante, verrouillée ou vide : sans trace dans l'historique, sinon « Précédent » y retomberait. */
  const rediriger = (r: Route) => {
    n.remplacer(versHash(r));
    n.afficher();
  };
  return { aller, rediriger };
}
