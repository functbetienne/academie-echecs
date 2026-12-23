/*
 * Bande des coups joués, sous l'échiquier : chaque coup animé s'y inscrit en notation (« 6.Cxd5 »),
 * pour associer le déplacement au nom des cases. Les plus anciens pâlissent, puis sortent en fondu.
 */

const TAILLE = 3;

/** Fenêtre glissante : les 3 derniers coups joués, le plus récent en dernier. */
export function coupsVisibles(joues: string[]): string[] {
  return joues.slice(-TAILLE);
}

export interface Bande {
  ajouter(libelle: string): void;
  /** Efface la bande en fondu. */
  vider(): void;
  /** Montre aussitôt ces coups (après un saut dans la ligne), sans fondu. */
  remplacer(libelles: string[]): void;
}

/** Bande dans `conteneur` ; `duree` (ms) règle les fondus, 0 = sans fondu. */
export function creerBande(conteneur: HTMLElement, duree: () => number): Bande {
  conteneur.classList.add('bande-coups');
  conteneur.setAttribute('aria-live', 'polite');
  let joues: string[] = [];
  const sortir = (e: Element) => {
    if (duree() === 0) return e.remove();
    e.classList.add('coup-sortant');
    setTimeout(() => e.remove(), duree());
  };
  const vivants = () => [...conteneur.querySelectorAll('.coup:not(.coup-sortant)')];
  return {
    ajouter(libelle) {
      conteneur.style.setProperty('--duree-fondu', `${duree()}ms`);
      joues.push(libelle);
      const garder = coupsVisibles(joues).length - 1; // coups déjà affichés qui restent
      const presents = vivants();
      presents.slice(0, presents.length - garder).forEach(sortir);
      const restants = presents.slice(presents.length - garder);
      restants.forEach((e, k) => e.setAttribute('data-age', String(restants.length - k)));
      const s = document.createElement('span');
      s.className = 'coup';
      s.dataset.age = '0';
      s.textContent = libelle;
      conteneur.appendChild(s);
    },
    vider() {
      joues = [];
      vivants().forEach(sortir);
    },
    remplacer(libelles) {
      joues = [...libelles];
      conteneur.replaceChildren(
        ...coupsVisibles(joues).map((l, k, t) => {
          const s = document.createElement('span');
          s.className = 'coup coup-immobile';
          s.dataset.age = String(t.length - 1 - k);
          s.textContent = l;
          return s;
        }),
      );
    },
  };
}
