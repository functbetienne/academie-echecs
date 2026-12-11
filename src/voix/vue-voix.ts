/** Contrôles de la lecture à voix haute : bouton 🔊 et petit panneau de réglages. */
import { creerLecteur, VITESSES, type Lecteur } from './voix';

let partage: Lecteur | undefined;
/** Un seul lecteur pour toute l'application : les réglages suivent l'élève de leçon en leçon. */
export function lecteur(): Lecteur {
  return (partage ??= creerLecteur());
}

/** Texte lisible d'un élément affiché, sans les parties à taire (sélecteurs CSS). */
export function texteParle(source: HTMLElement, aTaire: string): string {
  const copie = source.cloneNode(true) as HTMLElement;
  for (const n of copie.querySelectorAll(aTaire)) n.remove();
  // textContent colle les paragraphes et les éléments de liste : on rajoute des pauses.
  for (const n of copie.querySelectorAll('p, li, h1, h2, h3, div, .bloc-etiquette')) {
    const t = n.textContent?.trim() ?? '';
    n.append(/[.!?;:…]$/.test(t) || !t ? ' ' : '. ');
  }
  return (copie.textContent ?? '').replace(/\s+/g, ' ').trim();
}

/**
 * Crée le bouton 🔊 et le bouton ⚙ des réglages. `surActivation` est appelé quand l'élève
 * active la voix (pour lire aussitôt le passage courant).
 */
export function controlesVoix(surActivation: () => void): { element: HTMLElement; detruire: () => void } {
  const l = lecteur();
  const zone = document.createElement('div');
  zone.className = 'voix-controles';
  if (!l.disponible) return { element: zone, detruire: () => {} };

  const bouton = document.createElement('button');
  bouton.type = 'button';
  bouton.className = 'bouton bouton-discret voix-bouton';
  const majBouton = () => {
    const actif = l.reglages().active;
    bouton.textContent = actif ? '🔊 Voix' : '🔈 Voix';
    bouton.setAttribute('aria-pressed', String(actif));
    bouton.title = actif ? 'Couper la lecture à voix haute (L : lire ou arrêter)' : 'Activer la lecture à voix haute (L)';
  };
  bouton.addEventListener('click', () => {
    const active = !l.reglages().active;
    l.regler({ active });
    majBouton();
    if (active) surActivation();
  });

  const reglerBouton = document.createElement('button');
  reglerBouton.type = 'button';
  reglerBouton.className = 'bouton bouton-discret';
  reglerBouton.textContent = '⚙';
  reglerBouton.title = 'Choisir la voix et la vitesse';
  reglerBouton.setAttribute('aria-label', 'Réglages de la voix');
  reglerBouton.setAttribute('aria-expanded', 'false');

  const panneau = document.createElement('div');
  panneau.className = 'voix-panneau';
  panneau.hidden = true;

  const choixVoix = document.createElement('select');
  choixVoix.setAttribute('aria-label', 'Voix');
  const remplirVoix = () => {
    const voix = l.voix();
    const choisie = l.reglages().voix ?? voix[0]?.name;
    choixVoix.replaceChildren(
      ...voix.map((v) => {
        const o = document.createElement('option');
        o.value = v.name;
        o.textContent = v.lang === 'fr-FR' ? v.name : `${v.name} (${v.lang})`;
        o.selected = v.name === choisie;
        return o;
      }),
    );
    if (!voix.length) {
      const o = document.createElement('option');
      o.textContent = 'Aucune voix française installée';
      choixVoix.appendChild(o);
    }
  };
  choixVoix.addEventListener('change', () => l.regler({ voix: choixVoix.value }));

  const choixVitesse = document.createElement('select');
  choixVitesse.setAttribute('aria-label', 'Vitesse');
  for (const [valeur, nom] of VITESSES) {
    const o = document.createElement('option');
    o.value = String(valeur);
    o.textContent = nom;
    o.selected = valeur === l.reglages().vitesse;
    choixVitesse.appendChild(o);
  }
  choixVitesse.addEventListener('change', () => l.regler({ vitesse: Number(choixVitesse.value) }));

  const essai = document.createElement('button');
  essai.type = 'button';
  essai.className = 'bouton';
  essai.textContent = 'Écouter un essai';
  essai.addEventListener('click', () => l.lire('Bonjour ! Après 1.e4 e5 2.Cf3, le cavalier attaque le pion e5.'));

  const libelle = (texte: string, champ: HTMLElement) => {
    const lab = document.createElement('label');
    lab.append(texte, champ);
    return lab;
  };
  const astuce = document.createElement('p');
  astuce.className = 'voix-astuce';
  astuce.textContent = 'Plus de voix : Réglages Système › Accessibilité › Lire et énoncer › Gérer les voix. Touche L : lire ou arrêter.';
  panneau.append(libelle('Voix', choixVoix), libelle('Vitesse', choixVitesse), essai, astuce);

  const fermer = () => {
    panneau.hidden = true;
    reglerBouton.setAttribute('aria-expanded', 'false');
  };
  reglerBouton.addEventListener('click', () => {
    panneau.hidden = !panneau.hidden;
    reglerBouton.setAttribute('aria-expanded', String(!panneau.hidden));
    if (!panneau.hidden) remplirVoix();
  });
  const clicDehors = (e: Event) => {
    if (!zone.contains(e.target as Node)) fermer();
  };
  document.addEventListener('click', clicDehors);
  const desabonner = l.surChangement(remplirVoix);

  majBouton();
  remplirVoix();
  zone.append(bouton, reglerBouton, panneau);
  return {
    element: zone,
    detruire: () => {
      document.removeEventListener('click', clicDehors);
      desabonner();
    },
  };
}
