import type { Echiquier, Orientation } from '../echiquier/echiquier';
import { choixPourNommer, couleurCase, tirerCases, type ModeReperage } from './reperage';

export const FEN_VIDE_REPERAGE = '8/8/8/8/8/8/8/8 w - - 0 1';

export interface OptionsSerie {
  mode: ModeReperage;
  orientation: Orientation;
  coordonnees: boolean;
  /** Cases possibles ; absent = les 64. */
  cases?: string[];
  /** Longueur de la série ; absent = sans fin (entraînement chronométré). */
  nombre?: number;
  hasard?: () => number;
  surReponse?: (juste: boolean) => void;
  surFin?: (erreurs: number) => void;
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, classe = '', texte = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texte) e.textContent = texte;
  return e;
}

const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Série de repérage dans `zone` (consigne, choix, retour), sur `echiquier`.
 * « cliquer » : trouver la case nommée ; « nommer » : nommer la case marquée ; « couleur » : dire sa couleur, de tête.
 */
export function monterSerie(zone: HTMLElement, echiquier: Echiquier, o: OptionsSerie): { arreter: () => void } {
  const hasard = o.hasard ?? Math.random;
  let actif = true;
  let erreurs = 0;
  let faites = 0;

  const avancement = el('div', 'reperage-avancement');
  const question = el('div', 'reperage-question');
  question.setAttribute('aria-live', 'polite');
  const choix = el('div', 'reperage-choix');
  const retour = el('div', 'reperage-retour');
  retour.setAttribute('aria-live', 'polite');
  zone.replaceChildren(avancement, question, choix, retour);

  const majAvancement = () => {
    const total = o.nombre ? ` / ${o.nombre}` : '';
    avancement.textContent = `Case ${Math.min(faites + 1, o.nombre ?? Infinity)}${total} · ${erreurs} erreur${erreurs > 1 ? 's' : ''}`;
  };

  const afficherVide = (uni: boolean) => {
    echiquier.afficher({ fen: FEN_VIDE_REPERAGE }, o.orientation);
    echiquier.apparence({ coordonnees: o.coordonnees && !uni, uni });
  };

  /** Boutons de réponse ; résout le choix cliqué. */
  const proposer = (options: { valeur: string; libelle: string }[]) =>
    new Promise<{ valeur: string; bouton: HTMLButtonElement }>((resoudre) => {
      choix.replaceChildren();
      for (const op of options) {
        const b = el('button', 'bouton reperage-bouton', op.libelle);
        b.type = 'button';
        b.dataset.valeur = op.valeur;
        b.addEventListener('click', () => {
          for (const autre of choix.querySelectorAll('button')) autre.disabled = true;
          resoudre({ valeur: op.valeur, bouton: b });
        });
        choix.appendChild(b);
      }
    });

  async function poser(cible: string): Promise<boolean> {
    choix.replaceChildren();
    if (o.mode === 'cliquer') {
      afficherVide(false);
      question.replaceChildren('Clique sur la case ', el('strong', '', cible), '.');
      const clic = await echiquier.attendreCase();
      if (!actif) return false;
      const juste = clic === cible;
      echiquier.marquer(juste ? { [cible]: 'juste' } : { [clic]: 'faux', [cible]: 'juste' });
      retour.textContent = juste ? 'Juste.' : `Non : tu as cliqué ${clic}. La case ${cible} est en vert.`;
      return juste;
    }
    if (o.mode === 'nommer') {
      afficherVide(false);
      echiquier.marquer({ [cible]: 'cible' });
      question.textContent = 'Quelle est la case marquée ?';
      const { valeur, bouton } = await proposer(choixPourNommer(cible, hasard).map((c) => ({ valeur: c, libelle: c })));
      if (!actif) return false;
      const juste = valeur === cible;
      bouton.classList.add(juste ? 'choix-juste' : 'choix-faux');
      choix.querySelector(`[data-valeur="${cible}"]`)?.classList.add('choix-juste');
      echiquier.marquer({ [cible]: juste ? 'juste' : 'faux' });
      retour.textContent = juste ? 'Juste.' : `Non : c'était ${cible}.`;
      return juste;
    }
    // Couleur : l'échiquier est uni, il faut voir la case de tête.
    afficherVide(true);
    question.replaceChildren('De quelle couleur est la case ', el('strong', '', cible), ' ?');
    const { valeur, bouton } = await proposer([
      { valeur: 'claire', libelle: 'Claire' },
      { valeur: 'foncee', libelle: 'Foncée' },
    ]);
    if (!actif) return false;
    const attendu = couleurCase(cible);
    const juste = valeur === attendu;
    bouton.classList.add(juste ? 'choix-juste' : 'choix-faux');
    choix.querySelector(`[data-valeur="${attendu}"]`)?.classList.add('choix-juste');
    // On montre la case sur le vrai damier, pour corriger l'image mentale.
    afficherVide(false);
    echiquier.marquer({ [cible]: juste ? 'juste' : 'faux' });
    retour.textContent = juste ? 'Juste.' : `Non : ${cible} est une case ${attendu === 'claire' ? 'claire' : 'foncée'}.`;
    return juste;
  }

  void (async () => {
    let file: string[] = [];
    while (actif && (o.nombre === undefined || faites < o.nombre)) {
      if (!file.length) file = tirerCases(o.nombre ?? 64, hasard, o.cases);
      majAvancement();
      retour.textContent = '';
      const juste = await poser(file.shift()!);
      if (!actif) return;
      if (!juste) erreurs++;
      faites++;
      o.surReponse?.(juste);
      await pause(juste ? 450 : 1300);
    }
    if (!actif) return;
    choix.replaceChildren();
    question.textContent = '';
    avancement.textContent = `${o.nombre! - erreurs} / ${o.nombre} justes`;
    o.surFin?.(erreurs);
  })();

  return {
    arreter() {
      actif = false;
      choix.replaceChildren();
    },
  };
}
