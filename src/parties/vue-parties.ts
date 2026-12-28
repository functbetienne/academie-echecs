/*
 * Page « Mes vraies parties » : le carnet, rapporter une partie jouée ailleurs, la revoir, repartir avec un conseil
 * (spec docs/superpowers/specs/2026-12-26-vraies-parties-design.md).
 */
import { dateFr } from '../app/dates';
import { Chess } from 'chess.js';
import { NOMS_THEMES } from '../contenu/themes';
import type { Module } from '../contenu/types';
import { creerEchiquier, type Echiquier } from '../echiquier/echiquier';
import { creerAdversaire, type Adversaire } from '../jeu/adversaire';
import { analyserPartie, rejouer } from '../jeu/analyse';
import { lisible, resumeMoments, titrePartie } from '../jeu/coups-partie';
import { notationPartie } from '../jeu/partie';
import { afficherMoments, bouton, el, listeCoups, titreEcran } from '../jeu/vue-moments';
import { dansLaRevision, ERREURS_MAX } from '../progression/parties';
import type { Glissade, Progression, VraiePartie } from '../progression/types';
import { enregistrerVraie, idVraie, partiront, repondreVraie, retirerVraie, visibles, VRAIES_MAX } from '../progression/vraies-parties';
import { textePrecision } from './precision';
import { bilanBascule, conseiller, plusCouteux, relier, tournants, type Cible } from './conseil';
import { habitudes } from './habitudes';
import { invitation } from './invitation';
import { DEMI_COUPS_MIN, issuePour, lirePartie, resultatCertain, type PartieLue, type Resultat } from './lecture';
import { dernieresParties, NOMS_SITES, type PartieTrouvee, type Site } from './sites';

const CLE_BROUILLON = 'academie.partie-brouillon';
const CLE_PSEUDO = 'academie.pseudo-parties';
/** Parties choisies à la fois dans la liste : de quoi remplir ses habitudes sans faire chauffer l'ordinateur. */
const LOT_MAX = 5;
const NOMS_CAMPS = { w: 'Blancs', b: 'Noirs' };

export interface OptionsParties {
  /** Toujours relue : le temps d'étude la change aussi pendant la visite. */
  progression: () => Progression;
  enregistrer: (p: Progression) => void;
  /** Partie à ouvrir ; sinon, le carnet. */
  partie?: string;
  surPartie: (id: string | undefined) => void;
  surQuitter: () => void;
  /** Modules d'ouverture déjà ouverts : le conseil ne parle que de ce que l'élève a pu voir. */
  ouvertures: () => Module[];
  /** Le travail où mène un conseil, s'il est ouvert à l'élève ; `depuis` : la partie où revenir, sinon le carnet. */
  travail: (c: Cible, depuis?: string) => { libelle: string; ouvrir: () => void } | null;
  surEchiquier: (f: (() => string) | null) => void;
}

const orientation = (camp: 'w' | 'b') => (camp === 'w' ? 'white' : 'black');
const jourLocal = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

function dateLisible(iso: string): string {
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return 'Sans date';
  const cetteAnnee = d.getFullYear() === new Date().getFullYear();
  return dateFr(d, { day: 'numeric', month: 'long', ...(!cetteAnnee && { year: 'numeric' }) });
}

/** Le dernier site et le dernier pseudo cherchés, gardés dans ce navigateur seulement. */
function pseudoGarde(): { site: Site; pseudo: string } {
  try {
    const { site, pseudo } = JSON.parse(localStorage.getItem(CLE_PSEUDO) ?? '');
    if (site in NOMS_SITES && typeof pseudo === 'string') return { site, pseudo };
  } catch {
    // Rien de gardé, ou illisible.
  }
  return { site: 'lichess', pseudo: '' };
}

type Rapportee = Pick<VraiePartie, 'coups' | 'camp' | 'issue' | 'date' | 'controle' | 'pendules'>;

/** L'élève a cherché la bascule, et Stockfish a fini. */
const revue = (p: VraiePartie): boolean => !!p.moments && p.bascule !== undefined;
/** La précision attend, elle aussi, que l'élève ait cherché. */
const resume = (p: VraiePartie): string => {
  if (p.moments && !revue(p)) return 'prête à revoir';
  const n = revue(p) ? textePrecision(p) : '';
  return `${resumeMoments(p)}${n && ` · précision ${n}`}`;
};

/** Rangée de boutons dont un seul est choisi ; `null` : aucun pour l'instant. */
function choix<T extends string>(titre: string, options: [T, string][], surChoix: (v: T) => void) {
  const groupe = el('fieldset', 'jouer-choix');
  const ligne = el('div');
  const boutons = options.map(([v, nom]) => [v, bouton(nom, () => surChoix(v))] as const);
  ligne.append(...boutons.map(([, b]) => b));
  groupe.append(el('legend', '', titre), ligne);
  return {
    groupe,
    montrer: (choisi: T | null, fige = false) =>
      boutons.forEach(([v, b]) => {
        b.setAttribute('aria-pressed', String(v === choisi));
        b.disabled = fige && v !== choisi;
      }),
  };
}

export function afficherParties(racine: HTMLElement, o: OptionsParties): () => void {
  racine.replaceChildren();
  document.title = 'Mes vraies parties';
  const entete = el('header', 'lecon-entete');
  const retour = bouton('← Accueil', () => (dansLeCarnet ? o.surQuitter() : carnet()), 'bouton bouton-discret');
  entete.append(retour, el('div', 'lecon-ariane', 'Mes vraies parties'));
  const corps = el('main');
  racine.append(entete, corps);

  let dansLeCarnet = true;
  let moteur: Adversaire | null = null;
  const adversaire = () => (moteur ??= creerAdversaire());
  const jeterAdversaire = () => {
    moteur?.terminer();
    moteur = null;
  };
  // Toute attente lancée avant un changement d'écran s'arrête d'elle-même.
  let generation = 0;
  let echiquiers: Echiquier[] = [];
  let fermerMoments: (() => void) | null = null;
  const changerDEcran = () => {
    generation++;
    fermerMoments?.();
    fermerMoments = null;
    return generation;
  };
  const vider = () => {
    changerDEcran();
    moteur?.annuler();
    o.surEchiquier(null);
    echiquiers.forEach((e) => e.detruire());
    echiquiers = [];
    corps.replaceChildren();
    window.scrollTo(0, 0);
  };

  /** Échiquier à gauche, panneau à droite, comme dans « Jouer ». */
  function deuxColonnes() {
    vider();
    dansLeCarnet = false;
    retour.textContent = '← Mon carnet';
    corps.className = 'jouer';
    const plateau = el('div', 'jouer-plateau');
    const zone = el('div');
    plateau.append(zone);
    const cote = el('section', 'jouer-cote');
    corps.append(plateau, cote);
    const echiquier = creerEchiquier(zone, { clavier: true });
    echiquiers = [echiquier];
    o.surEchiquier(() => echiquier.fen());
    return { echiquier, cote };
  }

  // ——— Le carnet ———
  function carnet(annonce = '') {
    vider();
    dansLeCarnet = true;
    o.surPartie(undefined);
    retour.textContent = '← Accueil';
    corps.className = 'carnet-page';
    const parties = visibles(o.progression()).filter(lisible);
    const tete = el('div', 'carnet-tete');
    const titres = el('div');
    titres.append(el('p', 'doux', 'Celles que tu joues loin d’ici.'));
    tete.append(titres);
    corps.append(tete);
    const dit = el('p', 'carnet-annonce', annonce);
    dit.setAttribute('role', 'status');
    corps.append(dit);
    const rapporterUne = bouton('Rapporter une partie', () => rapporter(), 'bouton bouton-principal');

    if (!parties.length) {
      corps.append(
        invitation('Va jouer'),
        el('p', '', 'Ton carnet est vide. Rapporte une partie terminée : tu y retrouveras tes moments clés et un conseil.'),
        rapporterUne,
      );
    } else {
      tete.append(rapporterUne);
      const colonnes = el('div', 'carnet');
      const section = el('section');
      const liste = el('ul', 'carnet-parties');
      const lignes = new Map<string, HTMLElement>();
      const etats = new Map<string, HTMLElement>();
      for (const p of parties) {
        const li = el('li');
        const mini = el('div', 'carnet-mini');
        mini.inert = true;
        const e = creerEchiquier(mini);
        // Tant que l'élève n'a pas cherché lui-même, rien ne montre où la partie a basculé.
        e.afficher({ fen: (revue(p) && plusCouteux(p.moments!)?.fen) || rejouer(p).fen() }, orientation(p.camp));
        echiquiers.push(e);
        const nom = titrePartie(p);
        const texte = el('div');
        const etat = el('div', 'doux', resume(p));
        etats.set(p.id, etat);
        texte.append(el('strong', '', nom), el('div', 'doux', `${dateLisible(p.date)} · ${NOMS_CAMPS[p.camp]}`), etat);
        const revoir = bouton('Revoir', () => ouvrir(p));
        revoir.setAttribute('aria-label', `Revoir la partie : ${nom}, ${dateLisible(p.date)}, ${NOMS_CAMPS[p.camp]}`);
        li.append(mini, texte, revoir);
        liste.append(li);
        lignes.set(p.id, li);
      }
      section.append(el('h2', '', 'Ton carnet'), liste);
      const cote = el('div');
      cote.append(mesHabitudes(parties.filter(revue), lignes), invitation('Prochain défi'));
      colonnes.append(section, cote);
      corps.append(colonnes);
      void analyserLesAutres(parties.filter((p) => !p.moments), etats, dit);
    }
    titreEcran(titres, 'Mes vraies parties');
  }

  /** Dans le carnet, Stockfish prépare les parties qui l'attendent, une à la fois ; quitter le carnet le met en pause. */
  async function analyserLesAutres(attente: VraiePartie[], etats: Map<string, HTMLElement>, dit: HTMLElement) {
    if (!attente.length) return;
    const moi = generation;
    const barre = el('progress', 'jouer-avancement');
    barre.max = attente.length;
    barre.value = 0;
    barre.setAttribute('aria-label', 'Avancement de l’analyse');
    const seule = attente.length === 1;
    const debut = dit.textContent ? `${dit.textContent} ` : '';
    dit.textContent = `${debut}Stockfish prépare ${seule ? 'une partie' : `${attente.length} parties`}.${etats.size > 1 ? ' Tu peux déjà ouvrir les autres.' : ''}`;
    dit.after(barre);
    try {
      for (const [i, p] of attente.entries()) {
        etats.get(p.id)!.textContent = 'analyse en cours…';
        const r = await analyserVraie(p, () => moi === generation, (part) => (barre.value = i + part));
        if (!r) return;
        garderDans(p, r);
        etats.get(p.id)!.textContent = resume({ ...p, ...r });
      }
      dit.textContent = seule ? 'Ta partie est prête.' : 'Tes parties sont prêtes.';
    } catch {
      if (moi !== generation) return;
      jeterAdversaire();
      dit.textContent = 'Stockfish s’est arrêté en route. Tes parties sont gardées : ouvre-les pour réessayer.';
      for (const p of attente) if (!actuelle(p).moments) etats.get(p.id)!.textContent = resume(p);
    }
    barre.remove();
  }

  /** Ce qui revient d'une partie à l'autre ; « Voir les parties » montre les preuves dans le carnet. */
  function mesHabitudes(parties: VraiePartie[], lignes: Map<string, HTMLElement>): HTMLElement {
    const section = el('section', 'habitudes');
    section.append(el('h2', '', 'Tes habitudes'));
    const { sur, manque, liste } = habitudes(parties);
    if (manque) {
      section.append(el('p', 'doux', `Il faut cinq parties revues pour voir ce qui revient chez toi. Encore ${manque}.`));
      return section;
    }
    if (!liste.length) {
      section.append(el('p', 'doux', `Rien ne revient nettement dans tes ${sur} dernières parties revues. Chacune garde son conseil.`));
      return section;
    }
    const comptees = parties.filter((p) => p.moments).slice(0, sur).reverse();
    const boutons: HTMLButtonElement[] = [];
    const dit = el('p', 'sr-only');
    dit.setAttribute('role', 'status');
    for (const h of liste) {
      const bloc = el('div', 'habitude');
      // Une barre par partie, la plus ancienne à gauche.
      const barres = el('div', 'habitude-parties');
      barres.setAttribute('aria-hidden', 'true');
      barres.append(...comptees.map((p) => el('i', h.parties.includes(p.id) ? 'oui' : '')));
      const actions = el('div', 'bloc-actions');
      const travail = o.travail(h.cible);
      if (travail) actions.append(bouton(travail.libelle, travail.ouvrir));
      const voir = bouton('Voir les parties', () => {
        const actif = voir.getAttribute('aria-pressed') !== 'true';
        boutons.forEach((b) => b.setAttribute('aria-pressed', String(b === voir && actif)));
        lignes.forEach((li, id) => li.classList.toggle('preuve', actif && h.parties.includes(id)));
        dit.textContent = actif ? `${h.parties.length} parties surlignées dans ton carnet.` : '';
        if (actif) lignes.get(h.parties[0])?.scrollIntoView({ block: 'nearest' });
      }, 'bouton bouton-discret');
      voir.setAttribute('aria-pressed', 'false');
      boutons.push(voir);
      actions.append(voir);
      bloc.append(el('p', '', h.texte), barres, actions);
      section.append(bloc);
    }
    section.append(dit);
    return section;
  }

  // ——— Rapporter ———
  /** Parties trouvées pendant cette visite : on y revient sans redemander. */
  let trouvees: PartieTrouvee[] = [];

  function rapporter(entree: 'pseudo' | 'coller' | 'rejouer' = 'pseudo', texteInitial = '') {
    const { echiquier, cote } = deuxColonnes();
    o.surPartie(undefined);
    const onglet = (v: typeof entree, nom: string) => {
      const b = bouton(nom, () => rapporter(v));
      b.setAttribute('aria-pressed', String(v === entree));
      return b;
    };
    const onglets = el('div', 'parties-onglets');
    onglets.append(onglet('pseudo', 'Ton pseudo'), onglet('coller', 'Coller le texte'), onglet('rejouer', 'Rejouer les coups'));
    if (entree === 'pseudo') avecPseudo(echiquier, cote, onglets);
    else if (entree === 'coller') coller(echiquier, cote, onglets, texteInitial);
    else rejouerLesCoups(echiquier, cote, onglets);
    titreEcran(cote, 'Rapporter une partie');
  }

  /** Enregistre la partie si elle est nouvelle. */
  function garderPartie({ coups, camp, issue, date, controle, pendules }: Rapportee): VraiePartie {
    const id = idVraie(coups, camp);
    const connue = visibles(o.progression()).find((p) => p.id === id);
    if (connue) return connue;
    const maintenant = new Date();
    const partie: VraiePartie = { id, date, cree: maintenant.toISOString(), maj: '', camp, coups, issue, ...(controle && { controle }), ...(pendules && { pendules }) };
    o.enregistrer(enregistrerVraie(o.progression(), partie, maintenant));
    return partie;
  }

  /** Prévient qu'un carnet plein laissera partir des parties ; '' s'il reste de la place. */
  function avertissement(ajouts: number): string {
    const l = partiront(o.progression(), ajouts);
    if (!l.length) return '';
    const plein = `Ton carnet garde ${VRAIES_MAX} parties.`;
    return l.length === 1
      ? `${plein} Celle-ci en sortira : ${titrePartie(l[0])}, ${dateLisible(l[0].date)}. Pour la garder, retires-en d’abord une autre.`
      : `${plein} Les ${l.length} que tu as rapportées il y a le plus longtemps en sortiront. Pour les garder, retires-en d’abord d’autres.`;
  }

  function avecPseudo(echiquier: Echiquier, cote: HTMLElement, onglets: HTMLElement) {
    const moi = generation;
    const plateauNeuf = () => echiquier.afficher({ fen: new Chess().fen() }, 'white');
    plateauNeuf();
    let { site, pseudo } = pseudoGarde();
    let demande: AbortController | null = null;

    const formulaire = el('form', 'parties-pseudo');
    const champ = el('input');
    champ.type = 'text';
    champ.value = pseudo;
    champ.maxLength = 30;
    champ.autocomplete = 'off';
    champ.autocapitalize = 'off';
    champ.spellcheck = false;
    const etiquette = el('label');
    const nomDuChamp = el('span');
    etiquette.append(nomDuChamp, champ);
    const chercher = bouton('Voir mes parties', () => {}, 'bouton bouton-principal');
    chercher.type = 'submit';
    const dit = el('p', 'doux');
    dit.setAttribute('role', 'status');
    const erreur = el('div', 'jouer-retour faux');
    erreur.id = 'erreur-pseudo';
    erreur.setAttribute('role', 'alert');
    champ.setAttribute('aria-describedby', erreur.id);
    const note = el('p', 'doux jouer-note');
    const liste = el('ul', 'parties-trouvees');
    /** Parties cochées, dans l'ordre où elles l'ont été. */
    const choisies = new Map<PartieTrouvee, HTMLInputElement>();
    const revoirLot = bouton('', () => {
      const n = choisies.size;
      // La dernière enregistrée est la plus récemment rapportée : on garde l'ordre de la liste.
      for (const t of trouvees.filter((x) => choisies.has(x)).reverse()) garderPartie(t);
      carnet(`${n > 1 ? `${n} parties ajoutées` : 'Une partie ajoutée'} à ton carnet.`);
    }, 'bouton bouton-principal');
    const plein = el('span', 'doux');
    plein.setAttribute('role', 'status');
    const depart = el('p', 'parties-depart');
    depart.setAttribute('role', 'status');
    const lot = el('div', 'parties-lot');
    lot.append(revoirLot, plein);
    const majLot = () => {
      const n = choisies.size;
      lot.hidden = !n;
      depart.textContent = trouvees.length ? avertissement(Math.max(1, n)) : '';
      revoirLot.textContent = n > 1 ? `Ajouter ces ${n} parties` : 'Ajouter cette partie';
      plein.textContent = n >= LOT_MAX ? `${LOT_MAX} parties au plus à la fois.` : '';
      liste.querySelectorAll<HTMLInputElement>('input:not([data-deja])').forEach((c) => (c.disabled = !c.checked && n >= LOT_MAX));
    };

    const oublier = () => {
      demande?.abort();
      demande = null;
      trouvees = [];
      chercher.disabled = false;
      dit.textContent = erreur.textContent = '';
      liste.replaceChildren();
      choisies.clear();
      majLot();
      plateauNeuf();
    };
    const sites = choix<Site>('Où joues-tu ?', [['lichess', NOMS_SITES.lichess], ['chesscom', NOMS_SITES.chesscom]], (v) => {
      if (v === site) return;
      site = v;
      oublier();
      maj();
    });
    const maj = () => {
      sites.montrer(site);
      nomDuChamp.textContent = `Ton pseudo ${NOMS_SITES[site]}`;
      note.textContent = `Ton navigateur demande la liste à ${NOMS_SITES[site]}, sans mot de passe. L’Académie garde les parties choisies, leur cadence et ta pendule, sans aucun pseudo.`;
    };

    const montrerListe = () => {
      choisies.clear();
      majLot();
      const connues = new Set(visibles(o.progression()).map((p) => p.id));
      liste.replaceChildren(
        ...trouvees.map((t) => {
          const li = el('li');
          const texte = el('div');
          const titre = titrePartie(t);
          const contre = t.adversaire ? `contre ${t.adversaire.slice(0, 30)}` : 'adversaire sans nom';
          texte.append(el('strong', '', titre), el('div', 'doux', contre), el('div', 'doux', [dateLisible(t.date), NOMS_CAMPS[t.camp], t.cadence].filter(Boolean).join(' · ')));
          const deja = connues.has(idVraie(t.coups, t.camp));
          const choisir = bouton(deja ? 'Dans ton carnet' : 'Choisir', () => ouvrir(garderPartie(t)));
          choisir.setAttribute('aria-label', `${deja ? 'Rouvrir' : 'Choisir'} : ${titre}, ${contre}, ${dateLisible(t.date)}`);
          // La position finale aide à reconnaître la partie.
          const montrer = () => {
            const fin = rejouer(t);
            const d = fin.history({ verbose: true }).at(-1)!;
            echiquier.afficher({ fen: fin.fen(), cases: [d.from, d.to] }, orientation(t.camp));
          };
          li.addEventListener('mouseenter', montrer);
          li.addEventListener('focusin', montrer);
          const coche = el('input');
          coche.type = 'checkbox';
          coche.disabled = deja;
          if (deja) coche.dataset.deja = '';
          coche.setAttribute('aria-label', `Ajouter au lot : ${titre}, ${contre}, ${dateLisible(t.date)}`);
          coche.addEventListener('change', () => {
            if (coche.checked) choisies.set(t, coche);
            else choisies.delete(t);
            majLot();
          });
          li.append(coche, texte, choisir);
          return li;
        }),
      );
      dit.textContent = trouvees.length > 1 ? `Tes ${trouvees.length} dernières parties. Ouvres-en une, ou coches-en jusqu’à ${LOT_MAX}.` : 'Une seule partie trouvée.';
    };

    formulaire.addEventListener('submit', async (e) => {
      e.preventDefault();
      oublier();
      const moiDemande = (demande = new AbortController());
      pseudo = champ.value.trim();
      chercher.disabled = true;
      dit.textContent = `${NOMS_SITES[site]} cherche tes parties…`;
      const r = await dernieresParties(site, pseudo, window.fetch.bind(window), moiDemande.signal);
      if (demande !== moiDemande || moi !== generation) return;
      chercher.disabled = false;
      dit.textContent = '';
      if ('erreur' in r) {
        erreur.textContent = r.erreur;
        champ.focus();
        return;
      }
      localStorage.setItem(CLE_PSEUDO, JSON.stringify({ site, pseudo }));
      trouvees = r.parties;
      montrerListe();
    });

    formulaire.append(etiquette, chercher);
    cote.replaceChildren(el('p', 'doux', 'Une partie terminée, jouée où tu veux.'), onglets, sites.groupe, formulaire, erreur, dit, depart, liste, lot, note);
    maj();
    majLot();
    if (trouvees.length) montrerListe();
  }

  function coller(echiquier: Echiquier, cote: HTMLElement, onglets: HTMLElement, texteInitial: string) {
    echiquier.afficher({ fen: new Chess().fen() }, 'white');
    const etiquette = el('label', 'sr-only', 'Texte de la partie');
    etiquette.htmlFor = 'texte-partie';
    const zone = el('textarea', 'parties-texte');
    zone.id = 'texte-partie';
    zone.spellcheck = false;
    zone.placeholder = '1. e4 e5 2. Cf3 Cc6…';
    zone.value = texteInitial;
    const erreur = el('div', 'jouer-retour faux');
    erreur.id = 'erreur-partie';
    erreur.setAttribute('role', 'alert');
    zone.setAttribute('aria-describedby', erreur.id);
    const actions = el('div', 'bloc-actions');
    actions.append(
      bouton('Lire la partie', () => {
        const r = lirePartie(zone.value);
        if (!('erreur' in r)) return verifier(r, () => rapporter('coller', zone.value));
        erreur.textContent = r.erreur;
        zone.focus();
      }, 'bouton bouton-principal'),
    );
    const aide = el('details', 'parties-aide');
    const ligne = (site: string, texte: string) => {
      const p = el('p');
      p.append(el('strong', '', `${site} : `), texte);
      return p;
    };
    aide.append(
      el('summary', '', 'Où trouver ce texte ?'),
      ligne('Lichess', 'ouvre ta partie, puis cherche « PGN » sous l’échiquier.'),
      ligne('Chess.com', 'ouvre ta partie, puis « Partager », puis « PGN ».'),
      el('p', 'doux', 'Partie notée sur papier ? Choisis « Rejouer les coups ».'),
    );
    cote.replaceChildren(el('p', 'doux', 'Une partie terminée, jouée où tu veux.'), onglets, etiquette, zone, actions, erreur, aide);
  }

  function rejouerLesCoups(echiquier: Echiquier, cote: HTMLElement, onglets: HTMLElement) {
    const jeu = (() => {
      const brouillon = { coups: localStorage.getItem(CLE_BROUILLON) ?? '' };
      return lisible(brouillon) ? rejouer(brouillon) : new Chess();
    })();
    const statut = el('p', 'partie-statut');
    statut.setAttribute('role', 'status');
    const notation = el('p', 'partie-coups jouer-notation');
    const uci = () => jeu.history({ verbose: true }).map((c) => c.from + c.to + (c.promotion ?? ''));
    const finie = bouton('La partie est finie', () => {
      verifier({ coups: uci().join(' '), resultat: resultatCertain(jeu), noms: {} }, () => rapporter('rejouer'));
    }, 'bouton bouton-principal');
    const annuler = bouton('Annuler le dernier coup', () => {
      jeu.undo();
      garder();
      void boucle();
    });
    const garder = () => {
      const coups = uci().join(' ');
      if (coups) localStorage.setItem(CLE_BROUILLON, coups);
      else localStorage.removeItem(CLE_BROUILLON);
    };
    const actions = el('div', 'bloc-actions');
    actions.append(finie, annuler);
    cote.replaceChildren(
      el('p', 'doux', 'Joue les coups des deux camps, dans l’ordre.'), onglets, statut, notation, actions,
      el('p', 'doux jouer-note', 'Tu peux quitter la page : ton brouillon t’attendra dans ce navigateur.'),
    );
    async function boucle() {
      const moi = ++generation;
      const dernier = jeu.history({ verbose: true }).at(-1);
      echiquier.afficher({ fen: jeu.fen(), cases: dernier ? [dernier.from, dernier.to] : [] }, 'white');
      while (moi === generation) {
        const n = jeu.history().length;
        const reste = Math.ceil((DEMI_COUPS_MIN - n) / 2);
        const bloquee = jeu.isCheckmate() || jeu.isStalemate();
        finie.disabled = n < DEMI_COUPS_MIN;
        annuler.disabled = !n;
        notation.textContent = notationPartie(jeu);
        notation.scrollTop = notation.scrollHeight;
        if (bloquee) {
          statut.textContent = `${jeu.isCheckmate() ? 'Échec et mat' : 'Pat'} : la partie est finie.${n < DEMI_COUPS_MIN ? ' Elle est trop courte pour être revue.' : ''}`;
          return;
        }
        statut.textContent = `Aux ${NOMS_CAMPS[jeu.turn()]}, coup ${jeu.moveNumber()}.${n && reste > 0 ? ` Encore ${reste} coup${reste > 1 ? 's' : ''} au moins.` : ''}`;
        const coup = await echiquier.attendreCoup();
        if (moi !== generation) return;
        jeu.move({ from: coup.slice(0, 2), to: coup.slice(2, 4), promotion: coup[4] });
        garder();
      }
    }
    void boucle();
  }

  // ——— Vérifier ———
  function verifier(lue: PartieLue, corriger: () => void) {
    const { echiquier, cote } = deuxColonnes();
    const jeu = rejouer(lue);
    const certain = resultatCertain(jeu);
    const dernier = jeu.history({ verbose: true }).at(-1)!;
    let camp: 'w' | 'b' | null = null;
    let resultat: Resultat | undefined = certain ?? lue.resultat;
    let issue: VraiePartie['issue'] | null = null;
    const montrer = () => echiquier.afficher({ fen: jeu.fen(), cases: [dernier.from, dernier.to] }, orientation(camp ?? 'w'));
    montrer();

    const nom = (c: 'w' | 'b') => `les ${NOMS_CAMPS[c]}${lue.noms[c] ? ` · ${lue.noms[c].slice(0, 30)}` : ''}`;
    const couleurs = choix<'w' | 'b'>('Tu avais', [['w', nom('w')], ['b', nom('b')]], (v) => {
      camp = v;
      if (resultat) issue = issuePour(resultat, v);
      montrer();
      maj();
    });
    const resultats = choix<VraiePartie['issue']>('Résultat pour toi', [['victoire', 'Gagnée'], ['nulle', 'Nulle'], ['defaite', 'Perdue']], (v) => {
      issue = v;
      // Le résultat donné par l'élève l'emporte sur celui du texte, même s'il change ensuite de couleur.
      if (!camp) resultat = certain;
      else resultat = v === 'nulle' ? '1/2-1/2' : (v === 'victoire') === (camp === 'w') ? '1-0' : '0-1';
      maj();
    });
    const etiquette = el('label', 'parties-date', 'Date de la partie');
    const date = el('input');
    date.type = 'date';
    date.max = jourLocal(new Date());
    date.value = lue.date && lue.date <= date.max ? lue.date : date.max;
    date.addEventListener('input', () => maj());
    etiquette.append(date);
    const suite = bouton('Revoir cette partie →', () => {
      if (!camp || !issue) return;
      localStorage.removeItem(CLE_BROUILLON);
      ouvrir(garderPartie({ coups: lue.coups, camp, issue, date: date.value, controle: lue.controle, pendules: lue.pendules?.[camp] }));
    }, 'bouton bouton-principal');
    const manque = el('p', 'doux jouer-note');
    manque.setAttribute('role', 'status');
    const depart = el('p', 'parties-depart');
    depart.setAttribute('role', 'status');
    const maj = () => {
      const connue = !!camp && visibles(o.progression()).some((p) => p.id === idVraie(lue.coups, camp!));
      depart.textContent = connue ? '' : avertissement(1);
      couleurs.montrer(camp);
      resultats.montrer(issue, !!certain && !!camp);
      const dateBonne = !!date.value && date.value <= date.max;
      suite.disabled = !camp || !issue || !dateBonne;
      manque.textContent = !camp ? 'Choisis ta couleur.' : !issue ? 'Choisis le résultat.' : !dateBonne ? 'Choisis une date passée.' : 'Le nom de ton adversaire ne sera pas gardé.';
    };
    const actions = el('div', 'bloc-actions');
    actions.append(suite, bouton('Corriger', corriger));
    const n = Math.ceil(jeu.history().length / 2);
    const fin = jeu.isCheckmate() ? `, terminée par un mat des ${NOMS_CAMPS[jeu.turn() === 'w' ? 'b' : 'w']}` : jeu.isStalemate() ? ', terminée par un pat' : '';
    cote.replaceChildren(el('p', 'doux', `${n} coups${fin}.`), couleurs.groupe, resultats.groupe, etiquette, depart, actions, manque);
    maj();
    titreEcran(cote, 'C’est bien celle-ci ?');
  }

  // ——— La partie : question, moments, conseil ———
  /** La version enregistrée, la seule à jour après une réponse ou une fusion. */
  const actuelle = (p: VraiePartie) => visibles(o.progression()).find((x) => x.id === p.id) ?? p;

  const garderDans = (p: VraiePartie, ajout: Partial<VraiePartie>) =>
    o.enregistrer(enregistrerVraie(o.progression(), { ...actuelle(p), ...ajout }, new Date()));

  /** Ce que Stockfish trouve dans une partie ; null si `continuer()` devient faux en route. */
  async function analyserVraie(p: VraiePartie, continuer: () => boolean, surAvancement: (part: number) => void, surVerification?: () => void) {
    let glissade: Glissade | undefined;
    let evaluations: number[] = [];
    const moments = await analyserPartie(p, {
      analyser: (...demande) => adversaire().analyser(...demande),
      continuer,
      surAvancement: (fait, total) => surAvancement(fait / total),
      surVerification,
      surGlissade: (g) => (glissade = g),
      surEvaluations: (e) => (evaluations = e),
    });
    return moments && continuer() ? { moments, evaluations, ...(glissade && { glissade }) } : null;
  }

  function ouvrir(choisie: VraiePartie) {
    // L'analyse a pu finir depuis que la page est affichée.
    const p = actuelle(choisie);
    const { echiquier, cote } = deuxColonnes();
    o.surPartie(p.id);
    if (!p.moments || p.bascule === undefined) question(p, echiquier, cote);
    else suivre(p, echiquier, cote);
  }

  function suivre(p: VraiePartie, echiquier: Echiquier, cote: HTMLElement) {
    const partie = actuelle(p);
    if (partie.moments!.some((m) => m.trouve === undefined)) moments(partie, echiquier, cote, false);
    else conseil(partie, echiquier, cote);
  }

  /** L'élève cherche où la partie a basculé pendant que Stockfish l'analyse. */
  function question(p: VraiePartie, echiquier: Echiquier, cote: HTMLElement) {
    const moi = changerDEcran();
    const historique = rejouer(p).history({ verbose: true });
    let bascule = p.bascule;
    let analysee = !!p.moments;
    const statut = el('p', 'doux');
    statut.setAttribute('role', 'status');
    const barre = el('progress', 'jouer-avancement');
    barre.max = 1;
    barre.setAttribute('aria-label', 'Avancement de l’analyse');
    const analyse = el('div');
    analyse.append(barre, statut);

    const continuer = () => {
      if (analysee && bascule !== undefined) suivre(p, echiquier, cote);
    };
    const analyser = async () => {
      statut.textContent = 'Stockfish cherche de son côté…';
      barre.hidden = false;
      barre.value = 0;
      try {
        const r = await analyserVraie(p, () => moi === generation, (part) => (barre.value = part), () => {
          statut.textContent = 'Stockfish vérifie ce qu’il a trouvé…';
          barre.removeAttribute('value'); // la barre bouge sans annoncer de durée
        });
        if (!r) return;
        garderDans(p, r);
        analysee = true;
        barre.hidden = true;
        statut.textContent = 'Stockfish a fini.';
        continuer();
      } catch {
        if (moi !== generation) return;
        jeterAdversaire();
        barre.hidden = true;
        statut.textContent = 'L’analyse n’a pas pu aller au bout. Ta partie est gardée.';
        const reessayer = bouton('Réessayer', () => {
          reessayer.remove();
          void analyser();
        });
        analyse.append(reessayer);
      }
    };

    const repondre = (demiCoup: number) => {
      bascule = demiCoup;
      garderDans(p, { bascule });
      if (analysee) return continuer();
      cote.replaceChildren(el('p', '', demiCoup < 0 ? 'Regardons ensemble.' : `Tu penses au coup ${Math.floor(demiCoup / 2) + 1}. On compare dans un instant.`), analyse);
      titreEcran(cote, 'Encore un instant');
    };

    if (bascule === undefined) {
      let choisi = historique.length - 1;
      const valider = bouton('C’est là', () => repondre(choisi), 'bouton bouton-principal');
      valider.disabled = true;
      const { liste, nav, aller } = listeCoups(historique, echiquier, orientation(p.camp), new Set(), (i) => {
        choisi = i;
        valider.disabled = i < 0;
        valider.textContent = i < 0 ? 'C’est là' : `C’est là : coup ${Math.floor(i / 2) + 1}`;
      });
      const actions = el('div', 'bloc-actions');
      actions.append(valider, bouton('Je ne sais pas', () => repondre(-1)));
      cote.replaceChildren(el('p', '', 'Clique sur le coup qui a tout changé, selon toi.'), liste, nav, actions, analyse);
      titreEcran(cote, 'Où la partie a-t-elle basculé ?');
      aller(historique.length - 1);
    } else {
      cote.replaceChildren(analyse);
      titreEcran(cote, 'Encore un instant');
      const d = historique.at(-1)!;
      echiquier.afficher({ fen: d.after, cases: [d.from, d.to] }, orientation(p.camp));
    }
    if (analysee) analyse.hidden = true;
    else void analyser();
  }

  function moments(p: VraiePartie, echiquier: Echiquier, cote: HTMLElement, revoir: boolean) {
    changerDEcran();
    fermerMoments = afficherMoments(cote, {
      partie: p,
      echiquier,
      adversaire,
      jeterAdversaire,
      surAnalyse: () => {},
      surReponse: (indice, trouve) => {
        o.enregistrer(repondreVraie(o.progression(), p.id, indice, trouve, new Date()));
        return dansLaRevision(o.progression(), p.moments![indice].fen);
      },
      surNouvelle: carnet,
      surTheme: () => {},
      revoir,
      fin: { libelle: 'Lire mon conseil →', montrer: () => conseil(actuelle(p), echiquier, cote) },
    });
  }

  function conseil(p: VraiePartie, echiquier: Echiquier, cote: HTMLElement) {
    changerDEcran();
    const trouves = p.moments!;
    const c = conseiller(p, o.ouvertures());
    const bilan = bilanBascule(p.bascule, trouves, p.glissade, tournants(p));
    const lien = relier(c, bilan);
    const carte = el('section', 'parties-conseil');
    carte.append(el('h2', '', 'Ton conseil'), el('p', '', c.texte));
    const travail = o.travail(c.cible, p.id);
    if (travail) carte.append(bouton(travail.libelle, travail.ouvrir, 'bouton bouton-principal'));
    const historique = rejouer(p).history({ verbose: true });
    const { liste, nav, aller } = listeCoups(historique, echiquier, orientation(p.camp), new Set([...trouves, ...(p.glissade?.pire ? [p.glissade.pire] : [])].map((m) => m.demiCoup)));
    // La liste et l'échiquier s'ouvrent sur la position dont parle le conseil.
    // Une réplique au dernier coup de la partie n'a pas de coup suivant : on reste à la fin.
    const suivant = c.fen ? historique.findIndex((x) => x.before === c.fen) : -1;
    aller(suivant < 0 ? Infinity : suivant - 1);
    if (c.fen) echiquier.afficher({ fen: c.fen, fleches: c.fleche ? [c.fleche] : [] }, orientation(p.camp));
    const chiffre = textePrecision(p);
    const precise = el('p');
    precise.append(el('strong', '', `Précision : ${chiffre}`), el('span', 'doux', ' — à 100\u00a0%, tu joues comme Stockfish. Chaque site a sa formule : compare surtout tes parties d’ici entre elles.'));
    const n = trouves.length;
    const dedans = trouves.filter((m) => dansLaRevision(o.progression(), m.fen)).length;
    const nom = `${n} moment${n > 1 ? 's' : ''} clé${n > 1 ? 's' : ''}`;
    const revision = el('p', 'doux', dedans === n ? `${nom}, à retrouver dans ta Révision.` : `${nom}, dont ${dedans || 'aucun'} dans ta Révision : elle garde ${ERREURS_MAX} erreurs au plus.`);

    const actions = el('div', 'bloc-actions');
    actions.append(bouton('Retour au carnet', () => carnet()));
    if (n) actions.append(bouton('Revoir les moments', () => moments(p, echiquier, cote, true)));
    const retirer = bouton('Retirer cette partie', () => {
      const avant = [...actions.children];
      const demande = el('span', 'jouer-question', 'Retirer cette partie et ses erreurs ?');
      demande.setAttribute('role', 'status');
      const non = bouton('Non, la garder', () => {
        actions.replaceChildren(...avant);
        retirer.focus();
      });
      const oui = bouton('Oui, retirer', () => {
        o.enregistrer(retirerVraie(o.progression(), p.id, new Date()));
        carnet('La partie est retirée de ton carnet.');
      });
      actions.replaceChildren(demande, oui, non);
      non.focus();
    }, 'bouton bouton-discret');
    actions.append(retirer);
    // Sans moment clé ni glissade, la phrase de comparaison répéterait le conseil.
    cote.replaceChildren(...(chiffre ? [precise] : []), ...(n || p.glissade ? [el('p', '', lien ? `${bilan.texte} ${lien}` : bilan.texte)] : []), carte, ...(n ? [revision] : []), liste, nav, actions);
    titreEcran(cote, 'Partie revue');
  }

  const demandee = visibles(o.progression()).find((p) => p.id === o.partie);
  if (demandee && lisible(demandee)) ouvrir(demandee);
  else carnet();

  return () => {
    vider();
    moteur?.terminer();
    racine.replaceChildren();
  };
}

/** « S’entraîner : fourchettes → » */
export const libelleTheme = (t: keyof typeof NOMS_THEMES) => `S’entraîner : ${NOMS_THEMES[t].toLowerCase()} →`;
