/*
 * Accueil de la version en ligne : présentation, choix d'un pseudo unique.
 */
import { enregistrerIdentite, reserverPseudo, type Identite } from './identite';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, classe?: string, texte?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texte) e.textContent = texte;
  return e;
}

const MESSAGES = {
  pris: 'Ce pseudo est déjà pris : choisis-en un autre.',
  invalide: '3 à 20 caractères : lettres, chiffres ou tiret.',
  trop: 'Trop de pseudos créés depuis cette connexion : réessaie dans une heure.',
  reseau: 'Connexion impossible : réessaie dans un instant.',
} as const;

export function afficherAccueil(
  racine: HTMLElement,
  o: { surIdentite: (i: Identite) => void; avertissement?: string },
): () => void {
  document.title = 'Bienvenue — L’Académie d’échecs';
  const page = el('main', 'carte accueil');
  page.append(
    el('h1', '', 'Bienvenue à l’Académie d’échecs'),
    el('p', 'accueil-texte', 'Des leçons courtes, des exercices vérifiés par Stockfish et des parties contre l’ordinateur, du premier coup jusqu’aux ouvertures.'),
    el('p', 'accueil-texte', 'Tu commences à ton niveau, que tu découvres les échecs ou que tu joues déjà. Tu peux signaler à tout moment ce qui te gêne ou te plaît : chaque retour est lu.'),
  );
  if (o.avertissement) page.append(el('p', 'accueil-message', o.avertissement));

  const formulaire = el('form', 'accueil-formulaire');
  const etiquette = el('label', '', 'Choisis ton pseudo');
  const champ = el('input');
  champ.name = 'pseudo';
  champ.autocomplete = 'off';
  champ.maxLength = 20;
  champ.required = true;
  champ.id = 'accueil-pseudo';
  etiquette.htmlFor = champ.id;
  const valider = el('button', 'bouton bouton-principal', 'Commencer');
  valider.type = 'submit';
  const message = el('p', 'accueil-message');
  message.setAttribute('role', 'alert');
  formulaire.append(etiquette, champ, valider, message);
  const note = el('p', 'accueil-note', 'Ta progression et tes retours sont enregistrés en ligne pour améliorer l’Académie. Garde ce navigateur : c’est lui qui retient ton pseudo. ');
  const lienDonnees = el('a', '', 'Tes données et tes droits');
  lienDonnees.href = '#/confidentialite';
  note.append(lienDonnees, '.');
  page.append(
    formulaire,
    note,
  );

  formulaire.addEventListener('submit', async (e) => {
    e.preventDefault();
    const pseudo = champ.value.trim();
    if (!/^[\p{L}\p{N}-]{3,20}$/u.test(pseudo)) {
      message.textContent = MESSAGES.invalide;
      return;
    }
    valider.disabled = true;
    message.textContent = '';
    const r = await reserverPseudo(window.fetch.bind(window), pseudo);
    valider.disabled = false;
    if (!r.ok) {
      message.textContent = MESSAGES[r.erreur];
      champ.focus();
      return;
    }
    enregistrerIdentite(window.localStorage, r.identite);
    o.surIdentite(r.identite);
  });

  racine.replaceChildren(page);
  champ.focus();
  return () => page.remove();
}
