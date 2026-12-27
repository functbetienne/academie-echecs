/**
 * Appelle `agir` sur un vrai clic du fond d'une fenêtre : l'appui doit commencer et finir sur le fond.
 * Une pièce prise sur l'échiquier et lâchée hors de la fenêtre produit un clic dont la cible est le fond :
 * elle ne doit rien fermer.
 */
export function surClicDuFond(fond: HTMLElement, agir: () => void): void {
  let appuiSurLeFond = false;
  fond.addEventListener('mousedown', (e) => {
    appuiSurLeFond = e.target === fond;
  });
  fond.addEventListener('click', (e) => {
    const vrai = appuiSurLeFond && e.target === fond;
    appuiSurLeFond = false;
    if (vrai) agir();
  });
}
