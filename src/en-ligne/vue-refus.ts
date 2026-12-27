/*
 * Le serveur ne reconnaît pas le pseudo gardé par ce navigateur. Le refus peut être passager : rien n'est oublié
 * ni effacé sans que l'élève l'ait choisi.
 */
import { bouton, el } from '../jeu/vue-moments';

export function afficherRefus(
  racine: HTMLElement,
  o: {
    pseudo: string;
    /** Une progression est gardée sur ce navigateur. */
    progression: boolean;
    /** Redemande au serveur ; vrai si l'élève peut continuer (la page est alors fermée). */
    reessayer: () => Promise<boolean>;
    /** `reprendre` : la progression gardée ici suit l'élève sous son nouveau pseudo. */
    surAutrePseudo: (reprendre: boolean) => void;
  },
): () => void {
  document.title = 'Ton pseudo — L’Académie d’échecs';
  const page = el('main', 'carte accueil');
  const montrer = (titre: string, ...contenu: HTMLElement[]) => {
    const h = el('h1', '', titre);
    h.tabIndex = -1;
    page.replaceChildren(h, ...contenu);
    h.focus({ preventScroll: true });
  };

  function refus() {
    const statut = el('p', 'accueil-message');
    statut.setAttribute('role', 'status');
    const reessayer = bouton('Réessayer', async () => {
      reessayer.disabled = true;
      statut.textContent = '';
      if (await o.reessayer()) return;
      reessayer.disabled = false;
      statut.textContent = 'Pas encore reconnu. Attends une minute, puis réessaie.';
      reessayer.focus();
    }, 'bouton bouton-principal');
    const actions = el('div', 'bloc-actions');
    actions.append(reessayer, bouton('Choisir un autre pseudo', () => (o.progression ? choix() : o.surAutrePseudo(false))));
    montrer(
      'Ton pseudo n’est pas reconnu',
      el('p', 'accueil-texte', `Le serveur ne reconnaît pas « ${o.pseudo} » pour l’instant. C’est peut-être passager.${o.progression ? ' Ta progression reste gardée sur ce navigateur.' : ''}`),
      actions,
      statut,
      el('p', 'accueil-note', 'Si cela dure, demande à Etienne de te rendre ton pseudo.'),
    );
  }

  function choix() {
    const actions = el('div', 'bloc-actions');
    actions.append(
      bouton('La reprendre', () => o.surAutrePseudo(true), 'bouton bouton-principal'),
      bouton('Repartir de zéro', () => o.surAutrePseudo(false)),
      bouton('← Retour', refus, 'bouton bouton-discret'),
    );
    montrer(
      'Et ta progression ?',
      el('p', 'accueil-texte', `Celle de « ${o.pseudo} » est gardée sur ce navigateur. Tu peux la reprendre sous ton nouveau pseudo. Si tu repars de zéro, elle sera effacée d’ici.`),
      actions,
    );
  }

  racine.replaceChildren(page);
  refus();
  return () => page.remove();
}
