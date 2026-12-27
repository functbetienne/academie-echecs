/*
 * Page « Mentions légales et confidentialité » : identification de l'éditeur et de l'hébergeur (LCEN, art. 1-1),
 * information sur les données (RGPD, art. 13) et bouton « Effacer mes données » (droit à l'effacement).
 */
import { EN_LIGNE, effacerMesDonnees, type Identite } from '../en-ligne/identite';

/** Adresse de contact publique ; vide : les demandes passent par « Signaler » et le bouton d'effacement. */
export const CONTACT = '';
/** Durée de conservation après la dernière visite. */
export const CONSERVATION = 'six mois';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, classe?: string, texte?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texte) e.textContent = texte;
  return e;
}

function lien(texte: string, url: string): HTMLAnchorElement {
  const a = el('a', '', texte);
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
}

function paragraphe(...morceaux: (string | Node)[]): HTMLParagraphElement {
  const p = el('p', 'accueil-texte');
  p.append(...morceaux);
  return p;
}

function liste(...items: (string | Node)[][]): HTMLUListElement {
  const ul = el('ul', 'licences-liste');
  for (const morceaux of items) {
    const li = el('li');
    li.append(...morceaux);
    ul.append(li);
  }
  return ul;
}

function moyenDeContact(): (string | Node)[] {
  if (CONTACT) {
    const a = el('a', '', CONTACT);
    a.href = `mailto:${CONTACT}`;
    return ['écris à ', a];
  }
  return ['utilise le bouton «\u00a0Signaler\u00a0», en bas à gauche de l’écran une fois ton pseudo choisi'];
}

export function afficherConfidentialite(
  racine: HTMLElement,
  o: { surQuitter: () => void; identite: Identite | null; libelleRetour?: string },
): () => void {
  document.title = 'Mentions légales et confidentialité';
  const page = el('main', 'carte licences');
  const retour = el('button', 'bouton', o.libelleRetour ?? '← Accueil');
  retour.type = 'button';
  retour.addEventListener('click', o.surQuitter);
  page.append(retour, el('h1', '', 'Mentions légales et confidentialité'));

  page.append(
    el('h2', '', 'Qui publie ce site'),
    paragraphe(
      'L’Académie est un site personnel et non commercial, publié par un particulier. ',
      'Comme la loi le permet (article 1-1 de la loi pour la confiance dans l’économie numérique), ',
      'son identité n’est pas affichée ici ; elle est connue de l’hébergeur. Pour toute question, ',
      ...moyenDeContact(),
      '.',
    ),
    el('h2', '', 'Hébergeur'),
    paragraphe('Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis. Téléphone\u00a0: +1\u00a0650\u00a0319\u00a08930. ', lien('cloudflare.com', 'https://www.cloudflare.com')),
  );

  page.append(el('h2', '', 'Tes données'));
  if (!EN_LIGNE) {
    page.append(paragraphe('Dans cette version, tout reste sur ton ordinateur : ta progression est enregistrée dans le dossier de l’Académie, et n’est pas envoyée sur internet.'));
  } else {
    page.append(
      paragraphe('L’Académie garde le moins possible :'),
      liste(
        [el('strong', '', 'ton pseudo'), ', pour te reconnaître ;'],
        [el('strong', '', 'ta progression'), ' (point de départ, réponses au test, leçons, exercices, ouvertures, parties jouées ou rapportées sans le nom de l’adversaire, avec leur cadence, le temps restant à ta pendule et leur analyse, temps passé), pour que tu la retrouves ;'],
        [el('strong', '', 'tes retours'), ' envoyés avec «\u00a0Signaler\u00a0», pour corriger et améliorer les leçons.'],
      ),
      paragraphe(
        'Ni nom, ni adresse e-mail, ni publicité, ni mesure d’audience. N’écris pas d’informations personnelles dans tes retours. ',
        'Ces données servent uniquement à faire fonctionner l’Académie et à l’améliorer (intérêt légitime). ',
        'L’éditeur du site les lit. Pour corriger l’Académie, il s’aide de Claude, l’assistant de la société Anthropic (États-Unis), ',
        'qui peut lire tes retours et ton pseudo. Elles ne sont ni vendues, ni transmises à d’autres.',
      ),
      paragraphe(
        `Ton pseudo et ta progression sont effacés automatiquement ${CONSERVATION} après ta dernière activité, tes retours ${CONSERVATION} après leur envoi. `,
        'L’éditeur garde aussi une copie de tes retours sur son ordinateur pour les traiter ; ce qui est effacé ici disparaît de cette copie la prochaine fois qu’il relève les retours. ',
        'Tes données en ligne sont stockées chez Cloudflare, aux États-Unis ; cette entreprise adhère au cadre de protection des données entre l’Union européenne et les États-Unis. ',
        'Pour faire fonctionner le site, Cloudflare voit aussi ton adresse IP. Lors de la création d’un pseudo, l’Académie en garde au plus une heure une empreinte chiffrée, pour limiter les abus.',
      ),
      paragraphe(
        'Ton navigateur retient ton pseudo, une clé secrète qui prouve que c’est toi, ta progression et tes réglages. ',
        'C’est indispensable au fonctionnement du site : aucun bandeau de cookies n’est donc nécessaire.',
      ),
    );
  }

  page.append(
    paragraphe(
      'Si tu cherches tes parties avec ton pseudo Lichess ou Chess.com, ton navigateur les demande directement à ce site, au moment où tu cliques : ',
      'il voit alors ce pseudo et ton adresse IP. ',
      EN_LIGNE ? 'Ce pseudo reste dans ton navigateur et n’est pas envoyé à l’Académie ; seules les parties choisies sont gardées, avec leur cadence et ta pendule, sans le nom des joueurs. ' : 'Seules les parties choisies sont gardées, avec leur cadence et ta pendule, sans le nom des joueurs. ',
      'Leurs règles : ', lien('Lichess', 'https://lichess.org/privacy'), ', ', lien('Chess.com', 'https://www.chess.com/legal/privacy'), '.',
    ),
  );

  page.append(
    el('h2', '', 'Tes droits'),
    paragraphe(
      'Tu peux demander à voir, corriger ou effacer tes données, ou t’opposer à leur usage : ',
      ...moyenDeContact(),
      '. Si tu n’obtiens pas de réponse, tu peux t’adresser à la ',
      lien('CNIL', 'https://www.cnil.fr/fr/plaintes'),
      '.',
    ),
  );

  if (EN_LIGNE && o.identite) page.append(blocEffacement(o.identite));

  racine.replaceChildren(page);
  return () => page.remove();
}

function blocEffacement(identite: Identite): HTMLElement {
  const bloc = el('section', 'confidentialite-effacer');
  bloc.setAttribute('aria-labelledby', 'confidentialite-effacer-titre');
  const titre = el('h2', '', 'Effacer mes données');
  titre.id = 'confidentialite-effacer-titre';
  const texte = paragraphe(
    `Efface tout de suite ton pseudo « ${identite.pseudo} », ta progression et tes retours, sur le serveur et dans ce navigateur. `,
    'La copie de tes retours que garde l’éditeur est effacée la prochaine fois qu’il les relève. ',
    'C’est définitif : ta progression ne pourra pas être retrouvée.',
  );
  const actions = el('div', 'confidentialite-actions');
  const demander = el('button', 'bouton', 'Effacer mes données…');
  demander.type = 'button';
  const message = el('p', 'accueil-message');
  message.setAttribute('role', 'status');
  actions.append(demander);
  bloc.append(titre, texte, actions, message);

  demander.addEventListener('click', () => {
    const confirmer = el('button', 'bouton bouton-danger', 'Oui, tout effacer');
    confirmer.type = 'button';
    const annuler = el('button', 'bouton bouton-discret', 'Annuler');
    annuler.type = 'button';
    actions.replaceChildren(confirmer, annuler);
    message.textContent = 'Es-tu sûr ? Cette action ne peut pas être annulée.';
    confirmer.focus();
    annuler.addEventListener('click', () => {
      actions.replaceChildren(demander);
      message.textContent = '';
      demander.focus();
    });
    confirmer.addEventListener('click', async () => {
      confirmer.disabled = true;
      annuler.disabled = true;
      message.textContent = 'Effacement…';
      const r = await effacerMesDonnees(window.fetch.bind(window), identite, window.localStorage);
      if (r === 'reseau') {
        message.textContent = 'Connexion impossible : rien n’a été effacé. Réessaie dans un instant.';
        confirmer.disabled = false;
        annuler.disabled = false;
        return;
      }
      message.textContent = 'Tes données sont effacées.';
      // Repartir de zéro : sans pseudo, l'accueil s'affiche.
      window.location.hash = '';
      window.location.reload();
    });
  });
  return bloc;
}
