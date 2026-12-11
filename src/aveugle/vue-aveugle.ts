/** Page « À l'aveugle » : échauffement de visualisation, puis partie sans échiquier contre Stockfish. */
import { Chess, type Move, type PieceSymbol, type Square } from 'chess.js';
import type { Catalogue } from '../contenu/types';
import { creerEchiquier } from '../echiquier/echiquier';
import { groupe } from '../exercices/vue-entrainement';
import { FEN_VIDE_REPERAGE } from '../exercices/vue-reperage';
import { creerAdversaire, NIVEAUX, type Adversaire } from '../jeu/adversaire';
import { issuePartie, notationPartie } from '../jeu/partie';
import { CLE_NIVEAU, lireNiveau } from '../jeu/vue-partie';
import { controlesVoix, lecteur } from '../voix/vue-voix';
import { lireSaisie } from './saisie';
import { genererSerie, suitesDuCatalogue, type Question } from './visualisation';

type Degre = 'cases' | 'texte' | 'voix';
const CLE_RECORD = 'academie-record-aveugle';
const CLE_REGLAGES = 'academie-reglages-aveugle';
const DEPART = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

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
const enFrancais = (san: string) => san.replace(/[KQRBN]/g, (l) => ({ K: 'R', Q: 'D', R: 'T', B: 'F', N: 'C' })[l]!);

/** « Roi en g1, dame en d1, tours en a1 et f1… » */
export function decrirePieces(jeu: Chess, couleur: 'w' | 'b'): string {
  const ordre: [PieceSymbol, string, string][] = [
    ['k', 'roi', 'rois'],
    ['q', 'dame', 'dames'],
    ['r', 'tour', 'tours'],
    ['b', 'fou', 'fous'],
    ['n', 'cavalier', 'cavaliers'],
    ['p', 'pion', 'pions'],
  ];
  const parType = new Map<PieceSymbol, string[]>();
  for (const p of jeu.board().flat()) if (p && p.color === couleur) parType.set(p.type, [...(parType.get(p.type) ?? []), p.square]);
  const morceaux = ordre
    .filter(([t]) => parType.has(t))
    .map(([t, un, plusieurs]) => {
      const cases = parType.get(t)!.sort();
      const liste = cases.length > 1 ? `${cases.slice(0, -1).join(', ')} et ${cases.at(-1)}` : cases[0];
      return `${cases.length > 1 ? plusieurs : un} en ${liste}`;
    });
  const texte = morceaux.join(' ; ');
  return texte.charAt(0).toUpperCase() + texte.slice(1) + '.';
}

function lireReglages(): { degre: Degre; camp: 'w' | 'b' } {
  try {
    const r = JSON.parse(localStorage.getItem(CLE_REGLAGES) ?? '{}') as { degre?: string; camp?: string };
    return { degre: r.degre === 'texte' || r.degre === 'voix' ? r.degre : 'cases', camp: r.camp === 'b' ? 'b' : 'w' };
  } catch {
    return { degre: 'cases', camp: 'w' };
  }
}

export function afficherAveugle(racine: HTMLElement, c: Catalogue, o: { surQuitter: () => void }): () => void {
  racine.replaceChildren();
  window.scrollTo(0, 0);
  const voix = lecteur();
  const dire = (t: string, aLaSuite = false) => {
    if (voix.reglages().active) voix.lire(t, aLaSuite);
  };
  let nettoyages: (() => void)[] = [];

  // ——— Cadre ———
  const entete = el('header', 'lecon-entete');
  const retour = bouton('← Parcours', 'bouton bouton-discret');
  retour.addEventListener('click', o.surQuitter);
  const controles = controlesVoix(() => {});
  entete.append(retour, el('div', 'lecon-ariane', 'À l’aveugle'), controles.element);
  const corps = el('div', 'lecon-corps');
  const texte = el('article', 'lecon-texte');
  const plateau = el('aside', 'lecon-plateau');
  const collant = el('div', 'lecon-plateau-collant');
  const zoneEchiquier = el('div');
  const cache = el('div', 'aveugle-cache', '🙈 L’échiquier est caché : tout se passe dans ta tête.');
  collant.append(zoneEchiquier, cache);
  plateau.appendChild(collant);
  corps.append(texte, plateau);
  racine.append(entete, corps);
  const echiquier = creerEchiquier(zoneEchiquier);
  const montrerEchiquier = (visible: boolean) => {
    zoneEchiquier.hidden = !visible;
    cache.hidden = visible;
  };
  montrerEchiquier(false);

  texte.append(el('h1', '', 'À l’aveugle'), el('p', 'lecon-sous-titre', 'Voir la position dans sa tête, pour calculer plus loin'));
  const onglets = el('div', 'entrainement-reglage-options aveugle-onglets');
  onglets.setAttribute('role', 'group');
  onglets.setAttribute('aria-label', 'Activité');
  const ongletEchauffement = bouton('Échauffement');
  const ongletPartie = bouton('Partie contre Stockfish');
  onglets.append(ongletEchauffement, ongletPartie);
  const zone = el('div', 'aveugle-zone');
  texte.append(onglets, zone);

  const arreterTout = () => {
    for (const f of nettoyages) f();
    nettoyages = [];
    voix.arreter();
  };
  const choisirOnglet = (quoi: 'echauffement' | 'partie') => {
    arreterTout();
    ongletEchauffement.setAttribute('aria-pressed', String(quoi === 'echauffement'));
    ongletPartie.setAttribute('aria-pressed', String(quoi === 'partie'));
    zone.replaceChildren();
    montrerEchiquier(false);
    if (quoi === 'echauffement') monterEchauffement();
    else monterReglagesPartie();
  };
  ongletEchauffement.addEventListener('click', () => choisirOnglet('echauffement'));
  ongletPartie.addEventListener('click', () => choisirOnglet('partie'));

  // ——— Échauffement ———
  function monterEchauffement() {
    const record = Number(localStorage.getItem(CLE_RECORD) ?? 0) || 0;
    zone.append(
      el('p', '', 'Dix questions, sans échiquier : suivre une ouverture de tête, compter les sauts du cavalier, repérer les diagonales.'),
      el('p', 'entrainement-record', record ? `Ton record : ${record}/10.` : 'Pas encore de record.'),
    );
    const lancer = bouton('Commencer une série', 'bouton bouton-principal');
    zone.appendChild(lancer);
    lancer.addEventListener('click', () => serie());
    lancer.focus();
  }

  function serie() {
    zone.replaceChildren();
    const questions = genererSerie(suitesDuCatalogue(c));
    let k = 0;
    let justes = 0;
    const avancement = el('p', 'reperage-avancement');
    const enonce = el('p', 'reperage-question');
    enonce.setAttribute('aria-live', 'polite');
    const choix = el('div', 'qcm-choix aveugle-choix');
    const retourMsg = el('p', 'aveugle-retour');
    retourMsg.setAttribute('aria-live', 'polite');
    const suivante = bouton('Question suivante →', 'bouton bouton-principal');
    zone.append(avancement, enonce, choix, retourMsg, suivante);

    const surTouche = (ev: KeyboardEvent) => {
      if (ev.target instanceof HTMLInputElement || ev.target instanceof HTMLSelectElement) return;
      const n = Number(ev.key);
      const b = choix.querySelectorAll('button')[n - 1];
      if (b && !b.disabled) b.click();
    };
    document.addEventListener('keydown', surTouche);
    nettoyages.push(() => document.removeEventListener('keydown', surTouche));

    const poser = (q: Question) => {
      avancement.textContent = `Question ${k + 1} sur ${questions.length} · ${justes} juste${justes > 1 ? 's' : ''}`;
      enonce.textContent = q.question;
      retourMsg.textContent = '';
      suivante.hidden = true;
      choix.replaceChildren();
      q.choix.forEach((texteChoix, i) => {
        const b = bouton(`${i + 1}. ${texteChoix}`, 'bouton qcm-option');
        b.addEventListener('click', () => {
          const bon = texteChoix === q.reponse;
          if (bon) justes++;
          for (const autre of choix.querySelectorAll('button')) {
            autre.disabled = true;
            if (autre.textContent === `${q.choix.indexOf(q.reponse) + 1}. ${q.reponse}`) autre.classList.add('juste');
          }
          if (!bon) b.classList.add('faux');
          retourMsg.textContent = bon ? 'Juste.' : `Non : ${q.reponse.charAt(0).toLowerCase() + q.reponse.slice(1)}.`;
          dire(retourMsg.textContent);
          avancement.textContent = `Question ${k + 1} sur ${questions.length} · ${justes} juste${justes > 1 ? 's' : ''}`;
          suivante.hidden = false;
          suivante.textContent = k + 1 < questions.length ? 'Question suivante →' : 'Voir le score';
          suivante.focus();
        });
        choix.appendChild(b);
      });
      dire(`${q.question} ${q.choix.map((x, i) => `Réponse ${i + 1} : ${x}.`).join(' ')}`);
    };
    suivante.addEventListener('click', () => {
      k++;
      if (k < questions.length) return poser(questions[k]);
      const ancien = Number(localStorage.getItem(CLE_RECORD) ?? 0) || 0;
      const nouveau = justes > ancien;
      if (nouveau) localStorage.setItem(CLE_RECORD, String(justes));
      zone.replaceChildren(el('p', 'entrainement-score', `${justes}/10.${nouveau ? ' Nouveau record !' : ''}`));
      dire(`${justes} sur 10.${nouveau ? ' Nouveau record !' : ''}`);
      const encore = bouton('Nouvelle série', 'bouton bouton-principal');
      encore.addEventListener('click', () => serie());
      zone.appendChild(encore);
      encore.focus();
    });
    poser(questions[0]);
  }

  // ——— Partie ———
  function monterReglagesPartie() {
    const reglages = lireReglages();
    const z = el('section', 'bloc entrainement-reglages');
    const choixNiveau = el('select');
    NIVEAUX.forEach((n, i) => {
      const opt = el('option', '', n.nom);
      opt.value = String(i);
      choixNiveau.appendChild(opt);
    });
    choixNiveau.value = String(lireNiveau());
    choixNiveau.addEventListener('change', () => localStorage.setItem(CLE_NIVEAU, choixNiveau.value));
    const ligneNiveau = el('div', 'entrainement-reglage');
    const etiquette = el('label', 'entrainement-reglage-titre', 'Stockfish');
    choixNiveau.id = 'aveugle-niveau';
    etiquette.htmlFor = choixNiveau.id;
    ligneNiveau.append(etiquette, choixNiveau);
    z.append(
      groupe<Degre>('Degré', [['cases', 'Pièces cachées'], ['texte', 'Texte seul'], ['voix', 'Voix seule']], reglages.degre, (v) => (reglages.degre = v)),
      groupe<'w' | 'b'>('Tu joues', [['w', 'les Blancs'], ['b', 'les Noirs']], reglages.camp, (v) => (reglages.camp = v)),
      ligneNiveau,
    );
    const aide = el(
      'ul',
      'aveugle-aide',
    );
    for (const t of [
      'Pièces cachées : l’échiquier est vide ; clique la case de départ, puis la case d’arrivée.',
      'Texte seul : tape tes coups (e4, Cf3, exd5, O-O, ou « cavalier f3 ») ; la liste des coups reste affichée.',
      'Voix seule : la liste est cachée et Stockfish annonce ses coups à voix haute.',
    ])
      aide.appendChild(el('li', '', t));
    const lancer = bouton('Commencer la partie', 'bouton bouton-principal');
    zone.append(z, aide, lancer);
    lancer.addEventListener('click', () => {
      localStorage.setItem(CLE_REGLAGES, JSON.stringify(reglages));
      partie(reglages.degre, reglages.camp, Number(choixNiveau.value));
    });
  }

  function partie(degre: Degre, camp: 'w' | 'b', niveau: number) {
    zone.replaceChildren();
    if (degre === 'voix' && voix.disponible && !voix.reglages().active) voix.regler({ active: true });
    const parVoix = degre === 'voix' && voix.disponible;
    const orientation = camp === 'w' ? 'white' : 'black';
    const jeu = new Chess(DEPART);
    let adversaire: Adversaire | null = null;
    let generation = 1;
    let aides = 0;
    let refus = 0;
    let dernierAnnonce = '';
    let minuteurVoir: ReturnType<typeof setTimeout> | null = null;

    const statut = el('p', 'partie-statut');
    statut.setAttribute('aria-live', 'polite');
    const annonce = el('p', 'aveugle-annonce');
    annonce.setAttribute('aria-live', 'polite');
    const liste = el('p', 'partie-coups');
    liste.hidden = parVoix;
    const formulaire = el('form', 'aveugle-saisie');
    const champ = el('input');
    champ.type = 'text';
    champ.autocomplete = 'off';
    champ.spellcheck = false;
    champ.setAttribute('aria-label', 'Ton coup');
    champ.placeholder = 'Ton coup : e4, Cf3, O-O…';
    const jouer = el('button', 'bouton bouton-principal', 'Jouer');
    jouer.type = 'submit';
    formulaire.append(champ, jouer);
    formulaire.hidden = degre === 'cases';
    const refusMsg = el('p', 'aveugle-refus');
    refusMsg.setAttribute('aria-live', 'assertive');
    const actions = el('div', 'bloc-actions');
    const repeter = bouton('↻ Répéter le dernier coup');
    repeter.hidden = !parVoix;
    const voir = bouton('Voir l’échiquier 5 s');
    const mesPieces = bouton('Où sont mes pièces ?');
    const abandonner = bouton('Abandonner');
    actions.append(repeter, voir, mesPieces, abandonner);
    const pieces = el('p', 'aveugle-pieces');
    pieces.setAttribute('aria-live', 'polite');
    zone.append(statut, annonce, liste, formulaire, refusMsg, actions, pieces);

    const preparerPlateau = () => {
      if (degre === 'cases') {
        echiquier.afficher({ fen: FEN_VIDE_REPERAGE }, orientation);
        echiquier.apparence({ coordonnees: true });
        montrerEchiquier(true);
      } else montrerEchiquier(false);
    };
    preparerPlateau();
    /** En mode « pièces cachées », relance l'attente des clics (après « Voir l'échiquier », qui l'interrompt). */
    let reprendreCases: (() => void) | null = null;

    const majListe = () => (liste.textContent = notationPartie(jeu));

    /** Coup de l'élève, tapé ou cliqué ; les coups refusés sont expliqués et comptés. */
    function attendreCoup(moi: number): Promise<Move | null> {
      return new Promise((resoudre) => {
        if (degre === 'cases') {
          const essai = async () => {
            while (moi === generation) {
              let de = await echiquier.attendreCase();
              if (moi !== generation) return resoudre(null);
              const aMoi = (c: string) => jeu.get(c as Square)?.color === camp;
              if (!aMoi(de)) {
                refus++;
                refusMsg.textContent = `Tu n’as pas de pièce en ${de}.`;
                continue;
              }
              refusMsg.textContent = '';
              echiquier.marquer({ [de]: 'cible' });
              let vers = await echiquier.attendreCase();
              if (moi !== generation) return resoudre(null);
              // Un clic sur une autre de ses pièces change simplement de pièce.
              while (aMoi(vers) && vers !== de) {
                de = vers;
                echiquier.marquer({ [de]: 'cible' });
                vers = await echiquier.attendreCase();
                if (moi !== generation) return resoudre(null);
              }
              echiquier.marquer({});
              if (de === vers) continue;
              const r = lireSaisie(jeu, `${de}${vers}`);
              if (r.ok) return resoudre(r.coup);
              refus++;
              refusMsg.textContent = r.raison;
            }
            resoudre(null);
          };
          // Une fois le coup trouvé, plus rien à reprendre.
          const fini = resoudre;
          resoudre = (m) => {
            reprendreCases = null;
            fini(m);
          };
          reprendreCases = () => void essai();
          void essai();
          return;
        }
        champ.disabled = false;
        jouer.disabled = false;
        champ.focus();
        formulaire.onsubmit = (ev) => {
          ev.preventDefault();
          if (moi !== generation) return resoudre(null);
          const r = lireSaisie(jeu, champ.value);
          if (!r.ok) {
            refus++;
            refusMsg.textContent = r.raison;
            dire(r.raison);
            champ.select();
            return;
          }
          champ.value = '';
          champ.disabled = true;
          jouer.disabled = true;
          formulaire.onsubmit = null;
          resoudre(r.coup);
        };
      });
    }

    function fin(texteFin: string) {
      generation++;
      adversaire?.terminer();
      adversaire = null;
      formulaire.hidden = true;
      actions.hidden = true;
      liste.hidden = false;
      majListe();
      echiquier.afficher({ fen: jeu.fen() }, orientation);
      echiquier.apparence({ coordonnees: true });
      montrerEchiquier(true);
      const nbCoups = jeu.history({ verbose: true }).filter((m) => m.color === camp).length;
      statut.textContent = texteFin;
      annonce.textContent = '';
      refusMsg.textContent = '';
      pieces.textContent = `${nbCoups} coup${nbCoups > 1 ? 's' : ''} joué${nbCoups > 1 ? 's' : ''} à l’aveugle, ${aides} aide${aides > 1 ? 's' : ''}, ${refus} coup${refus > 1 ? 's' : ''} refusé${refus > 1 ? 's' : ''}. Voici la position finale.`;
      dire(`${texteFin} ${pieces.textContent}`);
      const encore = bouton('Nouvelle partie', 'bouton bouton-principal');
      encore.addEventListener('click', () => choisirOnglet('partie'));
      zone.appendChild(encore);
    }

    async function boucle(moi: number) {
      while (moi === generation) {
        majListe();
        const issue = issuePartie(jeu, camp);
        if (issue) return fin(issue.texte);
        if (jeu.turn() === camp) {
          statut.textContent = jeu.inCheck() ? 'Échec ! À toi de jouer.' : 'À toi de jouer.';
          const coup = await attendreCoup(moi);
          if (!coup || moi !== generation) return;
          refusMsg.textContent = '';
          jeu.move(coup.san);
        } else {
          statut.textContent = 'Stockfish réfléchit…';
          let uci: string | null;
          try {
            adversaire ??= creerAdversaire();
            uci = await adversaire.choisir(jeu.fen(), NIVEAUX[niveau]);
          } catch {
            adversaire?.terminer();
            adversaire = null;
            if (moi === generation) statut.textContent = 'Le moteur n’a pas pu démarrer. Recommence la partie pour réessayer.';
            return;
          }
          if (moi !== generation || !uci) return;
          const m = jeu.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
          dernierAnnonce = `Stockfish joue ${enFrancais(m.san)}.`;
          annonce.textContent = parVoix ? 'Stockfish a joué (écoute, ou « Répéter »).' : dernierAnnonce;
          dire(dernierAnnonce);
        }
      }
    }

    repeter.addEventListener('click', () => {
      if (dernierAnnonce) voix.lire(dernierAnnonce);
    });
    voir.addEventListener('click', () => {
      aides++;
      if (minuteurVoir) clearTimeout(minuteurVoir);
      echiquier.afficher({ fen: jeu.fen() }, orientation);
      montrerEchiquier(true);
      voir.disabled = true;
      minuteurVoir = setTimeout(() => {
        minuteurVoir = null;
        voir.disabled = false;
        preparerPlateau();
        // Le choix des cases reprend depuis le début du coup.
        reprendreCases?.();
      }, 5000);
    });
    mesPieces.addEventListener('click', () => {
      aides++;
      pieces.textContent = decrirePieces(jeu, camp);
      voix.lire(pieces.textContent);
    });
    abandonner.addEventListener('click', () => fin('Tu as abandonné.'));

    const relancer = () => {
      generation++;
      void boucle(generation);
    };
    nettoyages.push(() => {
      generation++;
      adversaire?.terminer();
      if (minuteurVoir) clearTimeout(minuteurVoir);
    });
    relancer();
  }

  choisirOnglet('echauffement');
  document.title = 'À l’aveugle';
  return () => {
    arreterTout();
    controles.detruire();
    echiquier.detruire();
  };
}
