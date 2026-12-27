import { dateFr } from '../app/dates';
import type { Route } from '../app/routeur';
import type { Catalogue } from '../contenu/types';
import { aReprendre } from '../jeu/coups-partie';
import { boutonNouveautes } from '../nouveautes/vue-nouveautes';
import { libelleTest } from '../positionnement/positionnement';
import type { EtatSauvegarde } from '../progression/stockage';
import { bilanTemps, derniersJours, serieDeJours, tempsDuJour } from '../progression/temps';
import type { Progression } from '../progression/types';
import { ouverturesARevoir, ouverturesProposees } from '../repertoire/repertoire';
import { annonceRevision, aReviser, prochaineRevision, revusAujourdhui } from '../revision/revision';
import { boutonContinuer } from './bouton-continuer';
import { libelleProchaine, niveauDe, nombre, resumeNiveau } from './parcours';

export interface OptionsCarte {
  catalogue: Catalogue;
  progression: Progression;
  etatSauvegarde: EtatSauvegarde;
  message?: string;
  surOuvrir: (r: Route) => void;
  /** Version en ligne seulement : bouton du test tant qu'il n'est pas fait. Un test commencé se reprend partout. */
  testPositionnement?: boolean;
}

const LIBELLES_SAUVEGARDE: Record<EtatSauvegarde, string> = {
  synchronise: 'Progression sauvegardée',
  'en-attente': 'Sauvegarde…',
  'hors-ligne': 'Sauvegarde hors ligne — conservée dans le navigateur',
};

function el<K extends keyof HTMLElementTagNameMap>(tag: K, classe?: string, texte?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texte !== undefined) e.textContent = texte;
  return e;
}

function formaterDuree(secondes: number): string {
  const min = Math.floor(secondes / 60);
  if (min < 60) return `${min} min`;
  return `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, '0')}`;
}

const OBJECTIF_JOUR_S = 3600;

/** Histogramme des 30 derniers jours, ligne d'objectif à 1 h, puis le bilan. */
function evolutionDuTemps(p: Progression, maintenant: Date): HTMLElement {
  const jours = derniersJours(p, maintenant, 30);
  const haut = Math.max(OBJECTIF_JOUR_S, ...jours.map((j) => j.secondes));
  const section = el('section', 'evolution-temps');
  section.setAttribute('aria-label', 'Temps d’étude des 30 derniers jours');
  const barres = el('div', 'barres-temps');
  barres.style.setProperty('--objectif', `${(OBJECTIF_JOUR_S / haut) * 100}%`);
  jours.forEach((j, i) => {
    const colonne = el('div', i === jours.length - 1 ? 'colonne-temps aujourdhui' : 'colonne-temps');
    const date = dateFr(new Date(`${j.jour}T12:00:00`), { weekday: 'short', day: 'numeric', month: 'short' });
    colonne.title = `${date} : ${formaterDuree(j.secondes)}`;
    const barre = el('div', 'barre-temps');
    barre.style.height = `${(j.secondes / haut) * 100}%`;
    colonne.appendChild(barre);
    barres.appendChild(colonne);
  });
  const { semaine, total, record } = bilanTemps(p, maintenant);
  const legende = el('p', 'legende-temps');
  legende.append(
    el('span', '', '30 derniers jours · pointillés : 1 h'),
    el('span', '', `7 derniers jours : ${formaterDuree(semaine)}`),
    el('span', '', `Depuis le début : ${formaterDuree(total)} · Record : ${formaterDuree(record)}`),
  );
  section.append(barres, legende);
  return section;
}

/** « Le parcours » : une carte par niveau, qui ouvre sa page. */
function cartesNiveaux(o: OptionsCarte, numeroSuivant: number | undefined): HTMLElement {
  const { catalogue: c, progression: p } = o;
  const liste = el('ul', 'niveaux');
  for (const n of c.niveaux) {
    const r = resumeNiveau(c, p, n.numero);
    const enCours = r.etat === 'en-cours';
    const bouton = el('button', n.numero === numeroSuivant ? 'niveau-carte suivant' : 'niveau-carte');
    bouton.type = 'button';
    if (n.numero === numeroSuivant) bouton.setAttribute('aria-current', 'step');
    const noms = el('span', 'niveau-carte-noms');
    noms.append(
      el('span', 'niveau-carte-detail', `Niveau ${n.numero}`),
      el('span', 'niveau-carte-titre', n.titre),
      el('span', 'niveau-carte-detail', enCours ? `${nombre(r.modulesFaits, 'module')} sur ${r.modules}` : nombre(r.modules, 'module')),
    );
    bouton.append(noms, el('span', `niveau-carte-etat ${r.etat}`, { termine: '✓ Terminé', 'en-cours': 'En cours', 'a-decouvrir': 'À découvrir' }[r.etat]));
    if (enCours) {
      const jauge = el('span', 'niveau-carte-jauge');
      const plein = el('span');
      plein.style.width = `${(100 * r.etapesFaites) / r.etapes}%`;
      jauge.appendChild(plein);
      bouton.appendChild(jauge);
    }
    bouton.addEventListener('click', () => o.surOuvrir({ vue: 'niveau', niveau: n.numero }));
    const li = el('li');
    li.appendChild(bouton);
    liste.appendChild(li);
  }
  return liste;
}

/** « Prochaine révision demain » : écart en jours de calendrier, à l'heure locale. */
function quandRevision(prochaine: Date, maintenant: Date): string {
  const minuit = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const jours = Math.round((minuit(prochaine) - minuit(maintenant)) / 86_400_000);
  return jours <= 0 ? 'plus tard aujourd’hui' : jours === 1 ? 'demain' : `dans ${jours} jours`;
}

function pratiquer(o: OptionsCarte, maintenant: Date): HTMLElement {
  const { catalogue: c, progression: p } = o;
  const section = el('section');
  section.appendChild(el('h2', '', 'Pratiquer'));
  const outil = (classe: string, icone: string, nom: string, detail: string, route: Route) => {
    const b = el('button', classe);
    b.type = 'button';
    const symbole = el('span', 'outil-icone', icone);
    symbole.setAttribute('aria-hidden', 'true');
    const textes = el('span');
    textes.append(el('span', 'outil-nom', nom), el('span', 'outil-detail', detail));
    b.append(symbole, textes);
    b.addEventListener('click', () => o.surOuvrir(route));
    return b;
  };

  const aRevoir = aReviser(c, p, maintenant);
  const prochaine = prochaineRevision(c, p, maintenant);
  if (aRevoir) {
    const annonce = annonceRevision(aRevoir, revusAujourdhui(p, maintenant));
    section.appendChild(outil(`outil revision-due${annonce.faite ? ' revision-faite' : ''}`, '↻', 'Révision', annonce.accueil, { vue: 'revision' }));
  }
  else if (prochaine) section.appendChild(el('p', 'revision-prevue', `↻ Prochaine révision ${quandRevision(prochaine, maintenant)}`));

  const liste = el('ul', 'outils');
  const ajouter = (...args: [string, string, string, Route]) => {
    const li = el('li');
    li.appendChild(outil('outil', ...args));
    liste.appendChild(li);
  };
  const partie = aReprendre(p);
  ajouter('♞', partie ? 'Reprendre la partie' : 'Jouer une partie', 'Contre Stockfish, puis tes moments clés', { vue: 'jouer', partie: partie?.id });
  ajouter('📖', 'Mes vraies parties', 'Rapporter une partie jouée ailleurs', { vue: 'parties' });
  if (c.niveaux.some((n) => n.plans?.length)) ajouter('🧭', 'Que jouerais-tu ?', 'Trouver un plan, puis le lancer', { vue: 'plans' });
  if (ouverturesProposees(c, p, maintenant).length) {
    const dues = ouverturesARevoir(c, p, maintenant);
    ajouter('★', 'Mon répertoire', dues ? `${nombre(dues, 'ouverture')} à revoir` : 'Réciter tes ouvertures de mémoire', { vue: 'repertoire' });
  }
  ajouter('♟', 'Entraînement aux cases', 'Trouver et nommer les cases', { vue: 'entrainement' });
  ajouter('🙈', 'À l’aveugle', 'Visualiser sans voir les pièces', { vue: 'aveugle' });
  section.appendChild(liste);
  return section;
}

/** Temps et étapes, puis le bilan ; `null` tant qu'il n'y a rien à montrer. */
function etude(o: OptionsCarte, maintenant: Date): HTMLElement | null {
  const { catalogue: c, progression: p } = o;
  const avecTemps = bilanTemps(p, maintenant).total >= 60;
  const avecBilan = Object.keys(p.exercices ?? {}).length > 0;
  if (!avecTemps && !avecBilan) return null;
  const section = el('section');
  section.appendChild(el('h2', '', 'Ton étude'));
  if (avecTemps) {
    const resumes = c.niveaux.map((n) => resumeNiveau(c, p, n.numero));
    const somme = (cle: 'etapes' | 'etapesFaites') => resumes.reduce((x, r) => x + r[cle], 0);
    const chiffres = el('p', 'etude-chiffres');
    const chiffre = (valeur: string, libelle: string) => {
      const s = el('span');
      s.append(el('strong', '', valeur), ` ${libelle}`);
      chiffres.appendChild(s);
    };
    chiffre(formaterDuree(tempsDuJour(p, maintenant)), 'aujourd’hui');
    chiffre(nombre(serieDeJours(p, maintenant), 'jour'), 'de suite');
    chiffre(`${somme('etapesFaites')} / ${somme('etapes')}`, 'étapes validées');
    section.append(chiffres, evolutionDuTemps(p, maintenant));
  }
  if (avecBilan) {
    const bilan = el('button', 'bouton', '📊 Bilan');
    bilan.type = 'button';
    bilan.title = 'Tes points forts et tes points faibles, par thème tactique et par module';
    bilan.addEventListener('click', () => o.surOuvrir({ vue: 'bilan' }));
    section.appendChild(bilan);
  }
  return section;
}

export function afficherCarte(racine: HTMLElement, o: OptionsCarte): void {
  const { catalogue: c, progression: p } = o;
  const maintenant = new Date();
  racine.replaceChildren();
  const carte = el('main', 'carte');

  const entete = el('header', 'carte-entete');
  const titres = el('div');
  titres.append(el('h1', '', 'Académie d’échecs'), el('p', 'devise', 'Comprendre la logique du jeu, une étape après l’autre.'));
  const sauvegarde = el('span', `sauvegarde ${o.etatSauvegarde}`, LIBELLES_SAUVEGARDE[o.etatSauvegarde]);
  sauvegarde.id = 'indicateur-sauvegarde';
  sauvegarde.setAttribute('role', 'status');
  const cote = el('div', 'carte-entete-cote');
  cote.append(boutonNouveautes(p), sauvegarde);
  entete.append(titres, cote);
  carte.appendChild(entete);
  if (o.message) carte.appendChild(el('p', 'message-flash', o.message));

  // ——— À gauche : continuer, puis les niveaux ———
  const suite = libelleProchaine(c, p);
  const commence = c.niveaux.some((n) => resumeNiveau(c, p, n.numero).etat !== 'a-decouvrir');
  const gauche = el('div', 'carte-parcours');
  gauche.appendChild(
    suite
      ? boutonContinuer(commence ? 'Continuer' : 'Commencer', suite, o.surOuvrir)
      : boutonContinuer('Parcours disponible terminé', { titre: 'De nouveaux niveaux arrivent bientôt.' }, o.surOuvrir),
  );
  const enCours = libelleTest(p);
  if (enCours || (o.testPositionnement && !p.positionnement && p.depart?.porte !== 'decouvre')) {
    const test = el('button', enCours ? 'bouton bouton-principal' : 'bouton', enCours ? `🎯 Reprendre le test · ${enCours}` : '🎯 Trouver mon niveau');
    test.type = 'button';
    test.title = 'Un test court, 15 questions au plus, que tu peux reprendre plus tard';
    test.addEventListener('click', () => o.surOuvrir({ vue: 'positionnement' }));
    gauche.appendChild(test);
  }
  const parcours = el('section');
  parcours.append(el('h2', '', 'Le parcours'), cartesNiveaux(o, suite ? niveauDe(c, suite.route) : undefined));
  gauche.appendChild(parcours);

  // ——— À droite : pratiquer, puis le temps d'étude ———
  const droite = el('div', 'carte-pratique');
  droite.appendChild(pratiquer(o, maintenant));
  const sectionEtude = etude(o, maintenant);
  if (sectionEtude) droite.appendChild(sectionEtude);

  const colonnes = el('div', 'carte-colonnes');
  colonnes.append(gauche, droite);
  carte.appendChild(colonnes);

  const pied = el('footer', 'carte-pied');
  const liens = el('p');
  [['apparence', 'Apparence'], ['presentation', 'Présentation'], ['licences', 'Licences et code source'], ['confidentialite', 'Mentions légales et confidentialité']].forEach(([page, nom], i) => {
    const a = el('a', '', nom);
    a.href = `#/${page}`;
    liens.append(i ? ' · ' : '', a);
  });
  const astuce = el('p');
  astuce.innerHTML = 'Appuie sur <kbd>D</kbd> pour ouvrir la bibliothèque à tout moment.';
  pied.append(liens, astuce);
  carte.appendChild(pied);
  racine.appendChild(carte);
}

export function majIndicateurSauvegarde(etat: EtatSauvegarde): void {
  const i = document.getElementById('indicateur-sauvegarde');
  if (!i) return;
  i.className = `sauvegarde ${etat}`;
  i.textContent = LIBELLES_SAUVEGARDE[etat];
}
