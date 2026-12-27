/** Page « Mon répertoire » : réciter une ligne d'ouverture, la jouer jusqu'à la surprise, ou enchaîner des récitations. */
import { Chess } from 'chess.js';
import type { Catalogue } from '../contenu/types';
import { creerEchiquier } from '../echiquier/echiquier';
import { groupe } from '../exercices/vue-entrainement';
import { creerAdversaire, NIVEAUX, type Adversaire } from '../jeu/adversaire';
import { issuePartie, notationPartie } from '../jeu/partie';
import { CLE_NIVEAU, lireNiveau } from '../jeu/vue-partie';
import type { Progression } from '../progression/types';
import { annonceLigne, avancement, bilan, demarrerSerie, enregistrerPassage, prochaine, SANS_FAUTE_REQUIS, type EtatSerie, type Serie } from './repetitions';
import { coupsAJouer, coupsDeLEleve, idRepertoire, jugerEcart, ligneDe, ouverturesProposees, pireCoup, pointDeSortie, verdict, type Ligne, type Proposee } from './repertoire';

type Mode = 'reciter' | 'surprise' | 'repetitions';
const PROFONDEUR = 10;
/** La partie « Surprise ! » s'arrête une fois ce coup de l'élève joué. */
const FIN_SURPRISE = 15;

function el<K extends keyof HTMLElementTagNameMap>(tag: K, classe = '', texte = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texte) e.textContent = texte;
  return e;
}
function bouton(texte: string, classe = 'bouton'): HTMLButtonElement {
  const b = el('button', classe, texte);
  b.type = 'button';
  return b;
}
const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));
const fr = (san: string) => san.replace(/[KQRBN]/g, (l) => ({ K: 'R', Q: 'D', R: 'T', B: 'F', N: 'C' })[l]!);
const pions = (cp: number) => `${cp > 0 ? '+' : cp < 0 ? '−' : ''}${(Math.abs(cp) / 100).toFixed(1).replace('.', ',')}`;
const sanDe = (fen: string, uci: string) => new Chess(fen).move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] }).san;
const EN_LETTRES: Record<number, string> = { 2: 'deux', 3: 'trois', 4: 'quatre', 5: 'cinq' };
const enLettres = (n: number) => EN_LETTRES[n] ?? String(n);
const apres = (fen: string, uci: string) => {
  const j = new Chess(fen);
  j.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
  return j.fen();
};

export function afficherRepertoire(
  racine: HTMLElement,
  c: Catalogue,
  progression: () => Progression,
  o: { surQuitter: () => void; surExercice: (id: string, reussi: boolean) => void },
): () => void {
  racine.replaceChildren();
  window.scrollTo(0, 0);
  let generation = 0;
  let adversaire: Adversaire | null = null;
  const moteur = () => (adversaire ??= creerAdversaire());
  /** Derniers choix des réglages, repris en revenant d'un exercice (pas de localStorage). */
  const memoire: { choisie: string | null; mode: Mode; serie: Serie } = { choisie: null, mode: 'reciter', serie: 'toutes' };

  const entete = el('header', 'lecon-entete');
  const retour = bouton('← Accueil', 'bouton bouton-discret');
  retour.addEventListener('click', o.surQuitter);
  entete.append(retour, el('div', 'lecon-ariane', 'Mon répertoire'));
  const corps = el('div', 'lecon-corps');
  const texte = el('article', 'lecon-texte');
  const plateau = el('aside', 'lecon-plateau');
  const collant = el('div', 'lecon-plateau-collant');
  const zoneEchiquier = el('div');
  collant.appendChild(zoneEchiquier);
  plateau.appendChild(collant);
  corps.append(texte, plateau);
  racine.append(entete, corps);
  const echiquier = creerEchiquier(zoneEchiquier, { clavier: true });
  texte.append(el('h1', '', 'Mon répertoire'), el('p', 'lecon-sous-titre', 'Tes ouvertures, jouées de mémoire'));
  const zone = el('div');
  // Annonces pour les lecteurs d'écran (nombre d'ouvertures filtrées, ligne de la série), créée une seule fois.
  const annonce = el('p', 'sr-only');
  annonce.setAttribute('role', 'status');
  texte.append(zone, annonce);
  /** Après un changement de vue, place le focus sur `cible` (jamais au tout premier affichage). */
  const focaliser = (cible: HTMLElement) => {
    if (!cible.hasAttribute('tabindex')) cible.tabIndex = -1;
    cible.focus();
  };
  let premierAffichage = true;

  // ——— Réglages ———
  function reglages() {
    generation++;
    adversaire?.annuler();
    zone.replaceChildren();
    annonce.textContent = '';
    const revenu = !premierAffichage;
    premierAffichage = false;
    const proposees = ouverturesProposees(c, progression(), new Date());
    if (!proposees.length) {
      zone.appendChild(el('p', '', 'Aucune ouverture ouverte pour l’instant : elles arrivent au niveau 2.'));
      echiquier.afficher({ fen: new Chess().fen() });
      return;
    }
    // ——— Choix de l'ouverture : liste rangée par couleur, filtrable ———
    let choisie = proposees.some((p) => p.module.id === memoire.choisie) ? memoire.choisie! : proposees[0].module.id;
    type Filtre = 'toutes' | 'etoiles' | 'dues';
    let filtre: Filtre = 'toutes';
    const visible = (p: Proposee) => filtre === 'toutes' || (filtre === 'etoiles' ? p.marquee : p.due);
    const liste = el('ul', 'repertoire-liste');
    liste.setAttribute('role', 'listbox');
    liste.setAttribute('aria-label', 'Ouverture');
    liste.tabIndex = 0;
    const options = new Map<string, HTMLLIElement>();
    const camps: HTMLLIElement[] = [];
    for (const [camp, libelle] of [['white', 'Avec les Blancs'], ['black', 'Avec les Noirs']] as const) {
      const duCamp = proposees.filter((p) => ligneDe(p.module)!.orientation === camp);
      if (!duCamp.length) continue;
      // Une couleur = un groupe d'options nommé par son titre (structure valide d'un listbox).
      const blocCamp = el('li', 'repertoire-camp');
      blocCamp.setAttribute('role', 'presentation');
      const titreGroupe = el('span', 'repertoire-groupe');
      titreGroupe.id = `repertoire-groupe-${camp}`;
      const pion = el('span', `repertoire-pion repertoire-pion-${camp}`);
      pion.setAttribute('aria-hidden', 'true');
      titreGroupe.append(pion, libelle);
      const sousListe = el('ul', 'repertoire-sous-liste');
      sousListe.setAttribute('role', 'group');
      sousListe.setAttribute('aria-labelledby', titreGroupe.id);
      blocCamp.append(titreGroupe, sousListe);
      liste.appendChild(blocCamp);
      camps.push(blocCamp);
      for (const p of duCamp) {
        const li = el('li', 'repertoire-option');
        li.setAttribute('role', 'option');
        li.id = `repertoire-${p.module.id}`;
        li.dataset.camp = camp;
        li.append(el('span', 'repertoire-option-titre', p.module.titre));
        const marques = el('span', 'repertoire-option-marques');
        if (p.due) marques.appendChild(el('span', 'repertoire-due', 'à revoir'));
        if (p.marquee) {
          const etoile = el('span', 'repertoire-etoile', '★');
          etoile.setAttribute('aria-hidden', 'true');
          marques.append(etoile, el('span', 'sr-only', ', dans ton répertoire'));
        }
        li.appendChild(marques);
        li.addEventListener('click', () => {
          choisir(p.module.id);
          fermer(true);
        });
        options.set(p.module.id, li);
        sousListe.appendChild(li);
      }
    }
    // Ordre d'affichage (Blancs puis Noirs) : la Map est remplie dans cet ordre, `proposees` non.
    const visibles = () => [...options].filter(([, li]) => !li.hidden).map(([id]) => id);
    function appliquerFiltre(annoncer = false) {
      for (const p of proposees) options.get(p.module.id)!.hidden = !visible(p);
      for (const bloc of camps) bloc.hidden = ![...bloc.querySelectorAll<HTMLElement>('[role="option"]')].some((li) => !li.hidden);
      const ids = visibles();
      if (!ids.includes(choisie)) choisir(ids[0]);
      if (annoncer) annonce.textContent = `${ids.length} ouverture${ids.length > 1 ? 's' : ''} affichée${ids.length > 1 ? 's' : ''}`;
    }
    /** Fait défiler la liste seule (jamais la page) pour montrer l'option, sous l'en-tête collant de sa couleur. */
    function defilerVers(li: HTMLElement) {
      const cadre = liste.getBoundingClientRect();
      const r = li.getBoundingClientRect();
      const enTete = li.closest('.repertoire-camp')?.querySelector<HTMLElement>('.repertoire-groupe')?.offsetHeight ?? 0;
      if (r.top < cadre.top + enTete) liste.scrollTop -= cadre.top + enTete - r.top;
      else if (r.bottom > cadre.bottom) liste.scrollTop += r.bottom - cadre.bottom;
    }
    const resume = el('span', 'repertoire-resume');
    function choisir(id: string | undefined) {
      if (!id) return;
      choisie = id;
      memoire.choisie = id;
      for (const [cle, li] of options) li.setAttribute('aria-selected', String(cle === id));
      liste.setAttribute('aria-activedescendant', `repertoire-${id}`);
      defilerVers(options.get(id)!);
      const choix = options.get(id)!;
      valeur.replaceChildren(
        el('span', 'repertoire-option-titre', choix.querySelector('.repertoire-option-titre')!.textContent!),
        choix.querySelector('.repertoire-option-marques')!.cloneNode(true),
      );
      const l = ligneDe(proposees.find((p) => p.module.id === id)!.module)!;
      echiquier.afficher({ fen: l.fen }, l.orientation);
      resume.textContent = `${coupsAJouer(coupsDeLEleve(l))} · tu as les ${l.orientation === 'white' ? 'Blancs' : 'Noirs'}`;
    }
    liste.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        fermer(true);
        return;
      }
      if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      const ids = visibles();
      const i =
        e.key === 'Home' ? 0 : e.key === 'End' ? ids.length - 1 : ids.indexOf(choisie) + (e.key === 'ArrowDown' ? 1 : -1);
      if (i >= 0 && i < ids.length) choisir(ids[i]);
    });
    const filtres = el('div', 'repertoire-filtres');
    filtres.setAttribute('role', 'group');
    filtres.setAttribute('aria-label', 'Filtrer les ouvertures');
    for (const [f, libelle, vide] of [
      ['toutes', 'Toutes', false],
      ['etoiles', 'Mes ★', !proposees.some((p) => p.marquee)],
      ['dues', 'À revoir', !proposees.some((p) => p.due)],
    ] as const) {
      const b = bouton(libelle, 'repertoire-filtre');
      b.setAttribute('aria-pressed', String(f === filtre));
      b.disabled = vide;
      if (vide) b.title = 'Aucune ouverture dans ce filtre';
      b.addEventListener('click', () => {
        filtre = f;
        for (const autre of filtres.querySelectorAll('button')) autre.setAttribute('aria-pressed', String(autre === b));
        appliquerFiltre(true);
      });
      filtres.appendChild(b);
    }
    const enteteChoix = el('div', 'repertoire-choix-entete');
    const titreChoix = el('span', 'repertoire-choix-titre', 'Ouverture');
    titreChoix.id = 'repertoire-choix-titre';
    enteteChoix.append(titreChoix);

    // ——— Menu déroulant : le champ montre l'ouverture choisie, la liste s'ouvre au clic ———
    const declencheur = el('button', 'repertoire-declencheur');
    declencheur.type = 'button';
    declencheur.setAttribute('aria-haspopup', 'listbox');
    declencheur.setAttribute('aria-expanded', 'false');
    declencheur.setAttribute('aria-labelledby', `${titreChoix.id} repertoire-declencheur-valeur`);
    const valeur = el('span', 'repertoire-declencheur-valeur');
    valeur.id = 'repertoire-declencheur-valeur';
    const chevron = el('span', 'repertoire-chevron');
    chevron.setAttribute('aria-hidden', 'true');
    declencheur.append(valeur, chevron);
    const panneau = el('div', 'repertoire-panneau');
    panneau.id = 'repertoire-panneau';
    panneau.hidden = true;
    declencheur.setAttribute('aria-controls', panneau.id);
    panneau.append(filtres, liste);
    const selecteur = el('div', 'repertoire-selecteur');
    selecteur.append(declencheur, panneau);
    function ouvrir() {
      panneau.hidden = false;
      declencheur.setAttribute('aria-expanded', 'true');
      liste.focus({ preventScroll: true });
      defilerVers(options.get(choisie)!);
    }
    function fermer(rendreFocus: boolean) {
      if (panneau.hidden) return;
      panneau.hidden = true;
      declencheur.setAttribute('aria-expanded', 'false');
      if (rendreFocus) declencheur.focus();
    }
    declencheur.addEventListener('click', () => (panneau.hidden ? ouvrir() : fermer(true)));
    declencheur.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        ouvrir();
      }
    });
    panneau.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        fermer(true);
      } else if (e.key === 'Tab') fermer(false);
    });
    const horsDuMenu = (e: PointerEvent) => {
      if (!selecteur.isConnected) return document.removeEventListener('pointerdown', horsDuMenu);
      if (!selecteur.contains(e.target as Node)) fermer(false);
    };
    document.addEventListener('pointerdown', horsDuMenu);

    // ——— Exercice : trois fiches ———
    const aucuneEtoile = !proposees.some((p) => p.marquee);
    let mode: Mode = memoire.mode;
    let serieChoisie: Serie = memoire.serie === 'etoiles' && aucuneEtoile ? 'toutes' : memoire.serie;
    const niveau = el('select');
    niveau.id = 'repertoire-niveau';
    NIVEAUX.forEach((n, i) => {
      const opt = el('option', '', n.nom);
      opt.value = String(i);
      niveau.appendChild(opt);
    });
    niveau.value = String(lireNiveau());
    niveau.addEventListener('change', () => localStorage.setItem(CLE_NIVEAU, niveau.value));
    const ligneNiveau = el('div', 'entrainement-reglage');
    const etiquetteNiveau = el('label', 'entrainement-reglage-titre', 'Stockfish');
    etiquetteNiveau.htmlFor = niveau.id;
    ligneNiveau.append(etiquetteNiveau, niveau);
    ligneNiveau.hidden = mode !== 'surprise';
    const aide = el('p', 'aveugle-aide');
    const aideSerie = el('p', 'aveugle-aide', 'Marque une ouverture d’une ★ pour la réviser ici.');
    const majAide = () => {
      aide.textContent =
        mode === 'reciter'
          ? 'L’adversaire joue les coups de la ligne du cours, toi les tiens. Une récitation sans faute fait revenir l’ouverture de plus en plus tard.'
          : mode === 'surprise'
            ? 'L’adversaire suit ta ligne, puis la quitte à un moment imprévu. Tu continues contre Stockfish jusqu’au 15ᵉ coup, puis il juge ta position.'
            : serieChoisie === 'une'
              ? `La même ligne jusqu’à ${enLettres(SANS_FAUTE_REQUIS)} récitations sans faute d’affilée. Seule la première compte pour ses révisions.`
              : 'Les lignes s’enchaînent ; une ligne ratée revient en fin de série. Seule la première récitation de chaque ouverture compte pour ses révisions.';
    };
    const groupeSerie = groupe<Serie>('Série', [['toutes', 'Toutes'], ['etoiles', 'Mes ★'], ['une', 'Une seule']], serieChoisie, (v) => {
      serieChoisie = v;
      memoire.serie = v;
      majAide();
    });
    groupeSerie.hidden = mode !== 'repetitions';
    groupeSerie.appendChild(aideSerie);
    aideSerie.hidden = !aucuneEtoile;
    if (aucuneEtoile) groupeSerie.querySelectorAll('button')[1].disabled = true;
    majAide();
    const exos = el('div', 'repertoire-exos');
    exos.setAttribute('role', 'group');
    exos.setAttribute('aria-label', 'Exercice');
    for (const [m, titre, texte] of [
      ['reciter', 'Réciter', 'La ligne du cours, coup par coup.'],
      ['surprise', 'Surprise !', 'L’adversaire quitte la ligne quand tu ne t’y attends pas.'],
      ['repetitions', 'Répétitions', 'Les lignes s’enchaînent en série.'],
    ] as const) {
      const b = bouton('', 'repertoire-exo');
      b.append(el('strong', '', titre), el('span', '', texte));
      b.setAttribute('aria-pressed', String(m === mode));
      b.addEventListener('click', () => {
        mode = m;
        memoire.mode = m;
        for (const autre of exos.querySelectorAll('button')) autre.setAttribute('aria-pressed', String(autre === b));
        ligneNiveau.hidden = m !== 'surprise';
        groupeSerie.hidden = m !== 'repetitions';
        majAide();
      });
      exos.appendChild(b);
    }

    const lancer = bouton('Commencer', 'bouton bouton-principal');
    const pied = el('div', 'repertoire-lancer');
    pied.append(lancer, resume);
    const carte = el('section', 'repertoire-choix');
    carte.setAttribute('aria-labelledby', titreChoix.id);
    carte.append(enteteChoix, selecteur, exos, groupeSerie, ligneNiveau, aide, pied);
    zone.append(carte);
    choisir(choisie);
    appliquerFiltre();
    if (revenu) focaliser(declencheur);
    lancer.addEventListener('click', () => {
      const m = proposees.find((p) => p.module.id === choisie)!.module;
      if (mode === 'repetitions') {
        // « Toutes » suit le filtre de la liste : seules les ouvertures affichées entrent dans la série.
        const pool = serieChoisie === 'toutes' ? proposees.filter(visible) : proposees;
        const etat = demarrerSerie(serieChoisie, pool.map((p) => ({ id: p.module.id, marquee: p.marquee })), m.id);
        if (etat) void serie(etat, proposees);
        return;
      }
      void jouer(m.id, m.titre, ligneDe(m)!, mode, Number(niveau.value));
    });
  }

  /** Récite la ligne jusqu'au coup `sortie` (exclu) ; `null` si interrompu (generation changée). */
  async function reciterLigne(
    l: Ligne,
    vivant: () => boolean,
    zones: { statut: HTMLElement; message: HTMLElement; liste: HTMLElement },
    sortie: number,
  ): Promise<{ fautes: number; ecarts: number; jeu: Chess } | null> {
    const jeu = new Chess(l.fen);
    echiquier.afficher({ fen: jeu.fen() }, l.orientation);
    const majListe = () => (zones.liste.textContent = notationPartie(jeu));
    let fautes = 0;
    let ecarts = 0;

    /** Le coup de répertoire attendu de l'élève ; vrai si une faute a été commise sur ce coup. */
    async function coupDeLEleve(attendu: string): Promise<boolean | null> {
      const fen = jeu.fen();
      const sanAttendu = fr(sanDe(fen, attendu));
      let essais = 0;
      for (;;) {
        zones.statut.textContent = 'À toi : le coup de ton répertoire.';
        const uci = await echiquier.attendreCoup();
        if (!vivant()) return null;
        if (uci === attendu) {
          echiquier.signaler('juste');
          if (!essais) zones.message.textContent = '';
          return essais > 0;
        }
        const sanEleve = fr(sanDe(fen, uci));
        zones.statut.textContent = 'Stockfish regarde ton coup…';
        let jugement: 'jouable' | 'faible' | 'inconnu' = 'inconnu';
        try {
          const ligne = -(await moteur().evaluer(apres(fen, attendu), PROFONDEUR));
          if (!vivant()) return null;
          const eleve = -(await moteur().evaluer(apres(fen, uci), PROFONDEUR));
          jugement = jugerEcart(ligne, eleve);
        } catch {
          adversaire?.terminer();
          adversaire = null;
        }
        if (!vivant()) return null;
        if (jugement === 'jouable') {
          ecarts++;
          zones.message.textContent = `${sanEleve} est jouable, mais ton répertoire continue avec ${sanAttendu}.`;
          echiquier.afficher({ fen: apres(fen, attendu), fleches: [attendu] }, l.orientation);
          return false;
        }
        essais++;
        echiquier.signaler('faux');
        await pause(400);
        if (!vivant()) return null;
        const debut = jugement === 'faible' ? `${sanEleve} affaiblit ta position.` : `${sanEleve} n’est pas le coup de ton répertoire.`;
        if (essais >= 3) {
          zones.message.textContent = `${debut} Le coup du répertoire était ${sanAttendu}.`;
          echiquier.afficher({ fen: apres(fen, attendu), fleches: [attendu] }, l.orientation);
          return true;
        }
        zones.message.textContent = essais === 1 ? `${debut} Réessaie.` : `${debut} Indice : la pièce à jouer est surlignée.`;
        echiquier.afficher({ fen, cases: essais === 2 ? [attendu.slice(0, 2)] : [] }, l.orientation);
      }
    }

    for (let k = 0; k < sortie; k++) {
      majListe();
      const attendu = l.coups[k];
      if (jeu.turn() === l.camp) {
        const faute = await coupDeLEleve(attendu);
        if (faute === null) return null;
        if (faute) fautes++;
      } else {
        zones.statut.textContent = 'Ton adversaire joue…';
        await pause(450);
        if (!vivant()) return null;
        echiquier.jouer(attendu);
      }
      jeu.move({ from: attendu.slice(0, 2), to: attendu.slice(2, 4), promotion: attendu[4] });
    }
    majListe();
    return { fautes, ecarts, jeu };
  }

  // ——— Exercice ———
  async function jouer(moduleId: string, titre: string, l: Ligne, mode: Exclude<Mode, 'repetitions'>, niveau: number) {
    const moi = ++generation;
    adversaire?.annuler();
    const vivant = () => moi === generation;
    zone.replaceChildren();
    annonce.textContent = '';
    const titreEl = el('h2', '', mode === 'reciter' ? `Réciter : ${titre}` : `Surprise ! ${titre}`);
    const statut = el('p', 'partie-statut');
    statut.setAttribute('aria-live', 'polite');
    const message = el('p', 'repertoire-message');
    message.setAttribute('aria-live', 'polite');
    const liste = el('p', 'partie-coups');
    const actions = el('div', 'bloc-actions');
    const recommencer = bouton('Recommencer');
    const changer = bouton('Changer d’ouverture');
    actions.append(recommencer, changer);
    zone.append(titreEl, statut, message, liste, actions);
    focaliser(titreEl);
    recommencer.addEventListener('click', () => void jouer(moduleId, titre, l, mode, niveau));
    changer.addEventListener('click', reglages);

    const sortie = mode === 'surprise' ? pointDeSortie(l.coups.length, l.camp) : l.coups.length;
    const r = await reciterLigne(l, vivant, { statut, message, liste }, sortie);
    if (!r) return;
    const { fautes, ecarts, jeu } = r;
    const majListe = () => (liste.textContent = notationPartie(jeu));

    if (mode === 'reciter') {
      const reussi = fautes === 0;
      o.surExercice(idRepertoire(moduleId), reussi);
      statut.textContent = reussi
        ? `Ligne récitée sans faute${ecarts ? ` (${ecarts} écart${ecarts > 1 ? 's' : ''} jouable${ecarts > 1 ? 's' : ''})` : ''} : elle reviendra de plus en plus tard.`
        : `Ligne récitée avec ${fautes} faute${fautes > 1 ? 's' : ''} : elle reviendra à ta prochaine séance.`;
      recommencer.textContent = 'Réciter encore';
      return;
    }

    // ——— Surprise ! ———
    const livre = l.coups[sortie];
    statut.textContent = 'Ton adversaire réfléchit…';
    let surprise: string | null = null;
    try {
      const autres = jeu.moves({ verbose: true }).map((m) => m.lan).filter((u) => u !== livre);
      surprise = await moteur().choisir(jeu.fen(), NIVEAUX[3], autres);
    } catch {
      adversaire?.terminer();
      adversaire = null;
    }
    if (!vivant()) return;
    if (!surprise) {
      statut.textContent = 'Le moteur n’a pas pu démarrer. Clique sur « Recommencer » pour réessayer.';
      return;
    }
    const sanLivre = fr(sanDe(jeu.fen(), livre));
    echiquier.jouer(surprise);
    const sanSurprise = fr(jeu.move({ from: surprise.slice(0, 2), to: surprise.slice(2, 4), promotion: surprise[4] }).san);
    message.textContent = `Surprise ! Ton adversaire quitte ta ligne avec ${sanSurprise} (le cours continuait par ${sanLivre}).`;
    const joues: { san: string; fenAvant: string; fenApres: string }[] = [];
    for (;;) {
      majListe();
      const issue = issuePartie(jeu, l.camp);
      if (issue) {
        statut.textContent = issue.texte;
        break;
      }
      if (jeu.turn() === l.camp) {
        if (jeu.moveNumber() > FIN_SURPRISE) break;
        statut.textContent = 'À toi de jouer.';
        const fenAvant = jeu.fen();
        const uci = await echiquier.attendreCoup();
        if (!vivant()) return;
        const m = jeu.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
        joues.push({ san: fr(m.san), fenAvant, fenApres: jeu.fen() });
      } else {
        statut.textContent = 'Stockfish réfléchit…';
        let uci: string | null = null;
        try {
          uci = await moteur().choisir(jeu.fen(), NIVEAUX[niveau]);
        } catch {
          adversaire?.terminer();
          adversaire = null;
        }
        if (!vivant()) return;
        if (!uci) {
          statut.textContent = 'Le moteur n’a pas pu répondre. Clique sur « Recommencer » pour réessayer.';
          return;
        }
        echiquier.jouer(uci);
        jeu.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
      }
    }
    majListe();
    if (!joues.length) return;
    statut.textContent = 'Stockfish analyse ta partie…';
    try {
      const evals: { san: string; avant: number; apres: number }[] = [];
      for (const j of joues) {
        const avant = await moteur().evaluer(j.fenAvant, PROFONDEUR);
        if (!vivant()) return;
        const apresCoup = -(await moteur().evaluer(j.fenApres, PROFONDEUR));
        if (!vivant()) return;
        evals.push({ san: j.san, avant, apres: apresCoup });
      }
      const final = evals.at(-1)!.apres;
      const pire = pireCoup(evals);
      statut.textContent = `${verdict(final)} (${pions(final)})`;
      message.textContent = pire
        ? `Le moment délicat : ${pire.san}, qui t’a coûté ${pions(pire.perte).replace('+', '')} pion${pire.perte >= 200 ? 's' : ''}.`
        : 'Aucun coup ne t’a coûté plus d’un demi-pion : bien joué.';
    } catch {
      adversaire?.terminer();
      adversaire = null;
      if (vivant()) statut.textContent = 'Le moteur n’a pas pu analyser la partie.';
    }
  }

  // ——— Répétitions ———
  async function serie(depart: EtatSerie, proposees: ReturnType<typeof ouverturesProposees>) {
    const moi = ++generation;
    adversaire?.annuler();
    const vivant = () => moi === generation;
    const titreDe = (id: string) => proposees.find((p) => p.module.id === id)?.module.titre ?? id;
    let etat = depart;
    let courante: Ligne | null = null;
    zone.replaceChildren();
    // L'avancement et le titre sont annoncés ensemble par `annonce` : leur affichage reste muet.
    const progres = el('p', 'repertoire-message');
    progres.setAttribute('aria-hidden', 'true');
    const ouverture = el('p', 'partie-statut');
    ouverture.setAttribute('aria-hidden', 'true');
    const statut = el('p', 'partie-statut');
    statut.setAttribute('aria-live', 'polite');
    const message = el('p', 'repertoire-message');
    message.setAttribute('aria-live', 'polite');
    const liste = el('p', 'partie-coups');
    const actions = el('div', 'bloc-actions');
    const arreter = bouton('Arrêter');
    actions.append(arreter);
    const titreSerie = el('h2', '', 'Répétitions');
    zone.append(titreSerie, progres, ouverture, statut, message, liste, actions);
    focaliser(titreSerie);
    arreter.addEventListener('click', () => {
      generation++;
      adversaire?.annuler();
      if (courante) echiquier.afficher({ fen: courante.fen }, courante.orientation);
      afficherBilan(etat, titreDe, true, () => void serie(depart, proposees));
    });

    for (;;) {
      const id = prochaine(etat);
      if (id === null) break;
      const l = ligneDe(proposees.find((p) => p.module.id === id)!.module)!;
      courante = l;
      progres.textContent = avancement(etat);
      ouverture.textContent = titreDe(id);
      annonce.textContent = '';
      annonce.textContent = annonceLigne(etat, id, titreDe);
      message.textContent = '';
      const r = await reciterLigne(l, vivant, { statut, message, liste }, l.coups.length);
      if (!r) return;
      const { fautes } = r;
      const suite = enregistrerPassage(etat, id, fautes === 0);
      etat = suite.etat;
      if (suite.compteEspacement) o.surExercice(idRepertoire(id), fautes === 0);
      progres.textContent = avancement(etat);
      statut.textContent = fautes === 0
        ? 'Sans faute.'
        : `${fautes} faute${fautes > 1 ? 's' : ''} : ${etat.serie === 'une' ? 'on repart de zéro.' : 'elle reviendra en fin de série.'}`;
      await pause(1500);
      if (!vivant()) return;
    }
    afficherBilan(etat, titreDe, false, () => void serie(depart, proposees));
  }

  function afficherBilan(etat: EtatSerie, titreDe: (id: string) => string, arretee: boolean, relancer: () => void) {
    zone.replaceChildren();
    annonce.textContent = '';
    const b = bilan(etat);
    const terminee = !arretee || prochaine(etat) === null;
    const titreBilan = el('h2', '', terminee ? 'Série terminée' : 'Série arrêtée');
    zone.appendChild(titreBilan);
    if (etat.serie === 'une') {
      const id = Object.keys(etat.passages)[0];
      const n = id ? etat.passages[id] : 0;
      zone.appendChild(
        el(
          'p',
          '',
          terminee
            ? `${n} récitation${n > 1 ? 's' : ''} pour ${enLettres(SANS_FAUTE_REQUIS)} sans faute d’affilée.`
            : n === 0
              ? 'Aucune récitation.'
              : `${n} récitation${n > 1 ? 's' : ''}, dont ${etat.enchaines} sans faute d’affilée.`,
        ),
      );
    } else if (!Object.keys(etat.passages).length) {
      zone.appendChild(el('p', '', 'Aucune récitation.'));
    } else {
      zone.appendChild(el('p', '', `Du premier coup : ${b.duPremierCoup.length ? b.duPremierCoup.map(titreDe).join(', ') : 'aucune'}.`));
      if (b.plusieurs.length)
        zone.appendChild(el('p', '', `Plusieurs passages : ${b.plusieurs.map((x) => `${titreDe(x.id)} (×${x.passages})`).join(', ')}.`));
    }
    const actions = el('div', 'bloc-actions');
    const encore = bouton('Recommencer la série');
    const changer = bouton('Changer d’exercice');
    actions.append(encore, changer);
    zone.appendChild(actions);
    encore.addEventListener('click', relancer);
    changer.addEventListener('click', reglages);
    focaliser(titreBilan);
  }

  reglages();
  document.title = 'Mon répertoire';
  return () => {
    generation++;
    adversaire?.terminer();
    echiquier.detruire();
  };
}
