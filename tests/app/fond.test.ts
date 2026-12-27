import { describe, expect, it, vi } from 'vitest';
import { surClicDuFond } from '../../src/app/fond';

/** Une fenêtre réduite à ses écouteurs : on choisit où commence l'appui et où tombe le clic. */
function fausseFenetre() {
  const ecouteurs: Record<string, (e: Event) => void> = {};
  const fond = { addEventListener: (type: string, f: (e: Event) => void) => void (ecouteurs[type] = f) } as unknown as HTMLElement;
  const envoyer = (type: string, target: unknown) => ecouteurs[type]({ target } as Event);
  return { fond, envoyer };
}

describe('surClicDuFond', () => {
  it('un vrai clic sur le fond ferme', () => {
    const { fond, envoyer } = fausseFenetre();
    const fermer = vi.fn();
    surClicDuFond(fond, fermer);
    envoyer('mousedown', fond);
    envoyer('click', fond);
    expect(fermer).toHaveBeenCalledOnce();
  });

  it('une pièce prise sur l’échiquier et lâchée sur le fond ne ferme rien', () => {
    const { fond, envoyer } = fausseFenetre();
    const fermer = vi.fn();
    surClicDuFond(fond, fermer);
    envoyer('mousedown', {});
    envoyer('click', fond); // le navigateur donne ce clic à l'ancêtre commun : le fond
    expect(fermer).not.toHaveBeenCalled();
  });

  it('un clic dans la fenêtre, puis rien : l’appui d’avant est oublié', () => {
    const { fond, envoyer } = fausseFenetre();
    const fermer = vi.fn();
    surClicDuFond(fond, fermer);
    envoyer('mousedown', fond);
    envoyer('click', {});
    envoyer('click', fond);
    expect(fermer).not.toHaveBeenCalled();
  });
});
