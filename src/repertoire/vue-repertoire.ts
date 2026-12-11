/** Page « Mon répertoire » : réciter une ligne d'ouverture, ou la jouer jusqu'à la surprise. */
import { Chess } from 'chess.js';
import type { Catalogue } from '../contenu/types';
import { creerEchiquier } from '../echiquier/echiquier';
import { groupe } from '../exercices/vue-entrainement';
import { creerAdversaire, NIVEAUX, type Adversaire } from '../jeu/adversaire';
import { issuePartie, notationPartie } from '../jeu/partie';
import { CLE_NIVEAU, lireNiveau } from '../jeu/vue-partie';
import type { Progression } from '../progression/types';
import { idRepertoire, jugerEcart, ligneDe, ouverturesProposees, pireCoup, pointDeSortie, verdict, type Ligne } from './repertoire';

type Mode = 'reciter' | 'surprise';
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

  const entete = el('header', 'lecon-entete');
  const retour = bouton('← Parcours', 'bouton bouton-discret');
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
  const echiquier = creerEchiquier(zoneEchiquier);
  texte.append(el('h1', '', 'Mon répertoire'), el('p', 'lecon-sous-titre', 'Tes ouvertures, jouées de mémoire'));
  const zone = el('div');
  texte.appendChild(zone);

  // ——— Réglages ———
  function reglages() {
    generation++;
    zone.replaceChildren();
    const proposees = ouverturesProposees(c, progression(), new Date());
    if (!proposees.length) {
      zone.appendChild(el('p', '', 'Aucune ouverture ouverte pour l’instant : elles arrivent au niveau 2.'));
      echiquier.afficher({ fen: new Chess().fen() });
      return;
    }
    const choix = el('select');
    choix.id = 'repertoire-ouverture';
    for (const p of proposees) {
      const opt = el('option', '', `${p.marquee ? '★ ' : ''}${p.module.titre}${p.due ? ' · à revoir' : ''}`);
      opt.value = p.module.id;
      choix.appendChild(opt);
    }
    const ligneChoix = el('div', 'entrainement-reglage');
    const etiquette = el('label', 'entrainement-reglage-titre', 'Ouverture');
    etiquette.htmlFor = choix.id;
    ligneChoix.append(etiquette, choix);
    let mode: Mode = 'reciter';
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
    ligneNiveau.hidden = true;
    const aide = el('p', 'aveugle-aide');
    const majAide = () =>
      (aide.textContent =
        mode === 'reciter'
          ? 'L’adversaire joue les coups de la ligne du cours, toi les tiens. Une récitation sans faute fait revenir l’ouverture de plus en plus tard.'
          : 'L’adversaire suit ta ligne, puis la quitte à un moment imprévu. Tu continues contre Stockfish jusqu’au 15ᵉ coup, puis il juge ta position.');
    majAide();
    const z = el('section', 'bloc entrainement-reglages');
    z.append(
      ligneChoix,
      groupe<Mode>('Exercice', [['reciter', 'Réciter la ligne'], ['surprise', 'Surprise !']], mode, (v) => {
        mode = v;
        ligneNiveau.hidden = v !== 'surprise';
        majAide();
      }),
      ligneNiveau,
    );
    const lancer = bouton('Commencer', 'bouton bouton-principal');
    zone.append(z, aide, lancer);
    const apercu = () => {
      const l = ligneDe(proposees.find((p) => p.module.id === choix.value)!.module)!;
      echiquier.afficher({ fen: l.fen }, l.orientation);
    };
    choix.addEventListener('change', apercu);
    apercu();
    lancer.addEventListener('click', () => {
      const m = proposees.find((p) => p.module.id === choix.value)!.module;
      void jouer(m.id, m.titre, ligneDe(m)!, mode, Number(niveau.value));
    });
  }

  // ——— Exercice ———
  async function jouer(moduleId: string, titre: string, l: Ligne, mode: Mode, niveau: number) {
    const moi = ++generation;
    const vivant = () => moi === generation;
    zone.replaceChildren();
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
    recommencer.addEventListener('click', () => void jouer(moduleId, titre, l, mode, niveau));
    changer.addEventListener('click', reglages);

    const jeu = new Chess(l.fen);
    echiquier.afficher({ fen: jeu.fen() }, l.orientation);
    const majListe = () => (liste.textContent = notationPartie(jeu));
    let fautes = 0;
    let ecarts = 0;

    /** Le coup de répertoire attendu de l'élève ; vrai si une faute a été commise sur ce coup. */
    async function coupDeLEleve(attendu: string): Promise<boolean | null> {
      const fen = jeu.fen();
      const sanAttendu = fr(sanDe(fen, attendu));
      let essais = 0;
      for (;;) {
        statut.textContent = 'À toi : le coup de ton répertoire.';
        const uci = await echiquier.attendreCoup();
        if (!vivant()) return null;
        if (uci === attendu) {
          echiquier.signaler('juste');
          if (!essais) message.textContent = '';
          return essais > 0;
        }
        const sanEleve = fr(sanDe(fen, uci));
        statut.textContent = 'Stockfish regarde ton coup…';
        let jugement: 'jouable' | 'faible' | 'inconnu' = 'inconnu';
        try {
          const ligne = -(await moteur().evaluer(apres(fen, attendu), PROFONDEUR));
          const eleve = -(await moteur().evaluer(apres(fen, uci), PROFONDEUR));
          jugement = jugerEcart(ligne, eleve);
        } catch {
          adversaire?.terminer();
          adversaire = null;
        }
        if (!vivant()) return null;
        if (jugement === 'jouable') {
          ecarts++;
          message.textContent = `${sanEleve} est jouable, mais ton répertoire continue avec ${sanAttendu}.`;
          echiquier.afficher({ fen: apres(fen, attendu), fleches: [attendu] }, l.orientation);
          return false;
        }
        essais++;
        echiquier.signaler('faux');
        await pause(400);
        if (!vivant()) return null;
        const debut = jugement === 'faible' ? `${sanEleve} affaiblit ta position.` : `${sanEleve} n’est pas le coup de ton répertoire.`;
        if (essais >= 3) {
          message.textContent = `${debut} Le coup du répertoire était ${sanAttendu}.`;
          echiquier.afficher({ fen: apres(fen, attendu), fleches: [attendu] }, l.orientation);
          return true;
        }
        message.textContent = essais === 1 ? `${debut} Réessaie.` : `${debut} Indice : la pièce à jouer est surlignée.`;
        echiquier.afficher({ fen, cases: essais === 2 ? [attendu.slice(0, 2)] : [] }, l.orientation);
      }
    }

    const sortie = mode === 'surprise' ? pointDeSortie(l.coups.length, l.camp) : l.coups.length;
    for (let k = 0; k < sortie; k++) {
      majListe();
      const attendu = l.coups[k];
      if (jeu.turn() === l.camp) {
        const faute = await coupDeLEleve(attendu);
        if (faute === null) return;
        if (faute) fautes++;
      } else {
        statut.textContent = 'Ton adversaire joue…';
        await pause(450);
        if (!vivant()) return;
        echiquier.jouer(attendu);
      }
      jeu.move({ from: attendu.slice(0, 2), to: attendu.slice(2, 4), promotion: attendu[4] });
    }
    majListe();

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

  reglages();
  document.title = 'Mon répertoire';
  return () => {
    generation++;
    adversaire?.terminer();
    echiquier.detruire();
  };
}
