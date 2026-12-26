import { describe, expect, it } from 'vitest';
import { creerNavigation } from '../../src/app/navigation';

/** Un faux navigateur : l'historique, la page courante, et « hashchange » quand l'adresse change. */
function navigateur(depart: string) {
  const pages = [depart];
  let i = 0;
  const vues: string[] = [];
  const nav = creerNavigation({
    hash: () => pages[i],
    ajouter: (h) => {
      pages.splice(++i, Infinity, h);
      afficher();
    },
    remplacer: (h) => {
      pages[i] = h;
    },
    afficher: () => afficher(),
  });
  function afficher() {
    if (pages[i] === '#/niveau/99') return nav.rediriger({ vue: 'carte' });
    vues.push(pages[i]);
  }
  return { nav, vues, pages, precedent: () => (i--, afficher()) };
}

describe('creerNavigation', () => {
  it('aller ajoute une page ; Précédent y revient', () => {
    const n = navigateur('#/');
    n.nav.aller({ vue: 'niveau', niveau: 2 });
    n.precedent();
    expect(n.vues).toEqual(['#/niveau/2', '#/']);
  });

  it('une adresse fautive est remplacée : Précédent revient à la page d’avant', () => {
    const n = navigateur('#/niveau/2');
    n.nav.aller({ vue: 'niveau', niveau: 99 });
    expect(n.pages).toEqual(['#/niveau/2', '#/']);
    n.precedent();
    expect(n.vues).toEqual(['#/', '#/niveau/2']);
  });

  it('aller à la page courante la réaffiche', () => {
    const n = navigateur('#/');
    n.nav.aller({ vue: 'carte' });
    expect(n.vues).toEqual(['#/']);
    expect(n.pages).toEqual(['#/']);
  });
});
