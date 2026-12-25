import type { Route } from '../app/routeur';
import type { Catalogue } from '../contenu/types';
import type { EtatSauvegarde } from '../progression/stockage';
import { bilanTemps, derniersJours, serieDeJours, tempsDuJour } from '../progression/temps';
import type { Etat, Progression } from '../progression/types';
import { etatEtape, etatExamen, etatModule, etatNiveau, prochaineEtape } from '../progression/verrou';
import { modulePrecedent } from '../rappel/rappel';
import { avisEchiquier, MODULE_ECHIQUIER } from './avis-echiquier';
import { aReviser, prochaineRevision } from '../revision/revision';
import { partieAReprendre } from '../jeu/vue-jouer';
import { ouverturesProposees } from '../repertoire/repertoire';

export interface OptionsCarte {
  catalogue: Catalogue;
  progression: Progression;
  etatSauvegarde: EtatSauvegarde;
  message?: string;
  surOuvrir: (r: Route) => void;
  /** Ajoute une ouverture au répertoire de l'élève, ou l'en retire. */
  surRepertoire?: (moduleId: string) => void;
  /** Version en ligne seulement : bouton du test de positionnement tant qu'il n'est pas fait. */
  testPositionnement?: boolean;
}

const ICONES: Record<Etat, string> = { verrouille: '🔒', ouvert: '●', valide: '✓' };
const LIBELLES_SAUVEGARDE: Record<EtatSauvegarde, string> = {
  synchronise: 'Progression sauvegardée',
  'en-attente': 'Sauvegarde…',
  'hors-ligne': 'Sauvegarde hors ligne — conservée dans le navigateur',
};

/** Libellé lisible de la prochaine étape du parcours. */
export function libelleProchaine(c: Catalogue, p: Progression): { titre: string; route: Route } | null {
  const suivante = prochaineEtape(c, p);
  if (!suivante) return null;
  if ('examen' in suivante) {
    const n = c.niveaux.find((x) => x.numero === suivante.examen)!;
    return { titre: `Examen de passage — ${n.titre}`, route: { vue: 'examen', niveau: suivante.examen } };
  }
  for (const n of c.niveaux) {
    const m = n.modules.find((x) => x.id === suivante.moduleId);
    if (m) {
      const e = m.etapes.find((x) => x.id === suivante.etape)!;
      return {
        titre: `${m.titre} — ${e.titre}`,
        route: { vue: 'etape', moduleId: m.id, etape: e.id },
      };
    }
  }
  return null;
}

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
    const date = new Date(`${j.jour}T12:00:00`).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' });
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
    el('span', '', `7 derniers jours : ${formaterDuree(semaine)} · Depuis le début : ${formaterDuree(total)} · Record : ${formaterDuree(record)}`),
  );
  section.append(barres, legende);
  return section;
}

export function afficherCarte(racine: HTMLElement, o: OptionsCarte): void {
  const { catalogue: c, progression: p } = o;
  racine.replaceChildren();
  const carte = el('main', 'carte');

  // ——— En-tête ———
  const entete = el('header', 'carte-entete');
  const titres = el('div');
  titres.append(el('h1', '', 'Académie d’échecs'), el('p', 'devise', 'Comprendre la logique du jeu, une étape après l’autre.'));
  const sauvegarde = el('span', `sauvegarde ${o.etatSauvegarde}`, LIBELLES_SAUVEGARDE[o.etatSauvegarde]);
  sauvegarde.id = 'indicateur-sauvegarde';
  sauvegarde.setAttribute('role', 'status');
  entete.append(titres, sauvegarde);
  carte.appendChild(entete);

  if (o.message) carte.appendChild(el('p', 'message-flash', o.message));

  // ——— Statistiques ———
  let total = 0;
  let validees = 0;
  for (const n of c.niveaux)
    for (const m of n.modules)
      for (const e of m.etapes) {
        total++;
        if (etatEtape(c, p, m.id, e.id) === 'valide') validees++;
      }
  const maintenant = new Date();
  const stats = el('section', 'carte-stats');
  stats.setAttribute('aria-label', 'Progression');
  const stat = (valeur: string, libelle: string) => {
    const s = el('div', 'stat');
    s.append(el('div', 'stat-valeur', valeur), el('div', 'stat-libelle', libelle));
    stats.appendChild(s);
  };
  stat(formaterDuree(tempsDuJour(p, maintenant)), 'étudiées aujourd’hui');
  const serie = serieDeJours(p, maintenant);
  stat(`${serie} ${serie > 1 ? 'jours' : 'jour'}`, 'de suite');
  stat(`${validees} / ${total}`, 'étapes validées');
  carte.appendChild(stats);
  carte.appendChild(evolutionDuTemps(p, maintenant));

  // ——— Continuer ———
  const prochaine = libelleProchaine(c, p);
  const continuer = el('button', 'continuer');
  continuer.type = 'button';
  const texteContinuer = el('div');
  texteContinuer.append(
    el('div', 'continuer-libelle', prochaine ? 'Continuer' : 'Parcours disponible terminé'),
    el('div', 'continuer-titre', prochaine ? prochaine.titre : 'De nouveaux niveaux arrivent bientôt.'),
  );
  continuer.append(texteContinuer, el('span', 'continuer-fleche', prochaine ? '→' : '✓'));
  if (prochaine) continuer.addEventListener('click', () => o.surOuvrir(prochaine.route));
  else continuer.disabled = true;
  carte.appendChild(continuer);
  const partie = partieAReprendre(p);
  const jouer = el('button', 'bouton entrainement-lien', partie ? '♞ Reprendre la partie' : '♞ Jouer une partie');
  jouer.type = 'button';
  jouer.title = 'Une partie complète contre Stockfish, puis tes moments clés à revoir';
  jouer.addEventListener('click', () => o.surOuvrir({ vue: 'jouer', partie: partie?.id }));
  carte.appendChild(jouer);
  // Entraînement libre, ouvert à tout moment : le nom des cases doit devenir un réflexe.
  if (o.testPositionnement && !p.positionnement) {
    const test = el('button', 'bouton bouton-principal entrainement-lien', '🎯 Test de positionnement');
    test.type = 'button';
    test.title = 'Une quinzaine de minutes, un peu plus si tu vas loin, pour commencer à ton niveau';
    test.addEventListener('click', () => o.surOuvrir({ vue: 'positionnement' }));
    carte.appendChild(test);
  }
  const entrainement = el('button', 'bouton entrainement-lien', '♟ Entraînement aux cases');
  entrainement.type = 'button';
  entrainement.title = 'Trouver, nommer ou colorer les cases en 30 secondes';
  entrainement.addEventListener('click', () => o.surOuvrir({ vue: 'entrainement' }));
  carte.appendChild(entrainement);
  const nbOuvertures = ouverturesProposees(c, p, maintenant);
  if (nbOuvertures.length) {
    // Avec un répertoire ★, seules ses ouvertures comptent ; sinon, toutes celles déjà ouvertes.
    const suivies = nbOuvertures.some((x) => x.marquee) ? nbOuvertures.filter((x) => x.marquee) : nbOuvertures;
    const dues = suivies.filter((x) => x.due).length;
    const rep = el('button', 'bouton entrainement-lien', `★ Mon répertoire${dues ? ` (${dues} à revoir)` : ''}`);
    rep.type = 'button';
    rep.title = 'Réciter tes ouvertures de mémoire, ou les jouer jusqu’à ce que l’adversaire en sorte';
    rep.addEventListener('click', () => o.surOuvrir({ vue: 'repertoire' }));
    carte.appendChild(rep);
  }
  const apparence = el('button', 'bouton entrainement-lien', '🎨 Apparence');
  apparence.type = 'button';
  apparence.title = 'Choisir le damier et les pièces';
  apparence.addEventListener('click', () => o.surOuvrir({ vue: 'apparence' }));
  const aveugle = el('button', 'bouton entrainement-lien', '🙈 À l’aveugle');
  aveugle.type = 'button';
  aveugle.title = 'Questions de visualisation, puis partie sans échiquier contre Stockfish';
  aveugle.addEventListener('click', () => o.surOuvrir({ vue: 'aveugle' }));
  carte.appendChild(aveugle);
  if (Object.keys(p.exercices ?? {}).length) {
    const bilan = el('button', 'bouton entrainement-lien', '📊 Bilan');
    bilan.type = 'button';
    bilan.title = 'Tes points forts et tes points faibles, par thème tactique et par module';
    bilan.addEventListener('click', () => o.surOuvrir({ vue: 'bilan' }));
    carte.appendChild(bilan);
  }
  const nbARevoir = aReviser(c, p, maintenant);
  if (nbARevoir > 0) {
    const revision = el('button', 'bouton entrainement-lien', `↻ Révision (${nbARevoir} à reprendre)`);
    revision.type = 'button';
    revision.title = 'Les exercices ratés, puis ceux arrivés à échéance : plus tu les réussis, plus ils reviennent tard';
    revision.addEventListener('click', () => o.surOuvrir({ vue: 'revision' }));
    carte.appendChild(revision);
  } else {
    const prochaine = prochaineRevision(c, p, maintenant);
    if (prochaine) {
      // Écart en jours de calendrier, à l'heure locale.
      const minuit = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
      const jours = Math.round((minuit(prochaine) - minuit(maintenant)) / 86_400_000);
      const quand = jours <= 0 ? 'plus tard aujourd’hui' : jours === 1 ? 'demain' : `dans ${jours} jours`;
      const info = el('span', 'entrainement-info', `↻ Prochaine révision ${quand}`);
      carte.appendChild(info);
    }
  }

  carte.appendChild(apparence);

  // ——— Niveaux ———
  const avis = avisEchiquier(c, p);
  for (const n of c.niveaux) {
    if (avis && n.numero === 2) carte.appendChild(avisDebutant(c, o));
    const en = etatNiveau(c, p, n.numero);
    const section = el('section', `niveau ${en}`);
    const h = el('h2', 'niveau-titre');
    h.append(el('span', 'niveau-numero', `Niveau ${n.numero}`), document.createTextNode(n.titre), el('span', 'etat-icone', en === 'valide' ? '✓' : en === 'verrouille' ? '🔒' : ''));
    section.appendChild(h);

    for (const m of n.modules) {
      const em = etatModule(c, p, m.id);
      const bloc = el('div', `module ${em}`);
      const titre = el('h3', 'module-titre');
      titre.append(el('span', 'etat-icone', ICONES[em]), document.createTextNode(m.titre));
      const precedent = modulePrecedent(c, m.id);
      const avecRappel = em !== 'verrouille' && !!precedent?.aRetenir.length;
      const avecRepertoire = em !== 'verrouille' && !!m.repertoire && !!o.surRepertoire;
      if (em !== 'verrouille' && (m.bonus.length || avecRappel || avecRepertoire)) {
        const actions = el('span', 'module-actions');
        if (avecRepertoire) {
          const marque = (p.repertoire ?? []).includes(m.id);
          // Libellé fixe : seul l'état « enfoncé » change (la forme de l'étoile est cachée aux lecteurs d'écran).
          const etoile = el('button', marque ? 'bouton bouton-discret repertoire marque' : 'bouton bouton-discret repertoire');
          const symbole = el('span', '', marque ? '★ ' : '☆ ');
          symbole.setAttribute('aria-hidden', 'true');
          etoile.append(symbole, 'Répertoire');
          etoile.dataset.repertoire = m.id;
          etoile.type = 'button';
          etoile.setAttribute('aria-pressed', String(marque));
          etoile.title = marque
            ? 'Retirer cette ouverture de ton répertoire'
            : 'Ajouter cette ouverture à ton répertoire : le Rappel te la fera réviser en priorité';
          etoile.addEventListener('click', () => o.surRepertoire!(m.id));
          actions.appendChild(etoile);
        }
        if (avecRappel) {
          const rappel = el('button', 'bouton bouton-discret', 'Rappel');
          rappel.type = 'button';
          rappel.title = `Revoir le module précédent : ${precedent!.titre}`;
          rappel.addEventListener('click', () => o.surOuvrir({ vue: 'rappel', moduleId: m.id }));
          actions.appendChild(rappel);
        }
        if (m.bonus.length) {
          const bonus = el('button', 'bouton bouton-discret', 'Exercices +');
          bonus.type = 'button';
          bonus.title = 'Exercices supplémentaires';
          bonus.addEventListener('click', () => o.surOuvrir({ vue: 'bonus', moduleId: m.id }));
          actions.appendChild(bonus);
        }
        titre.appendChild(actions);
      }
      bloc.appendChild(titre);
      const etapes = el('ul', 'etapes');
      for (const e of m.etapes) {
        const ee = etatEtape(c, p, m.id, e.id);
        const li = el('li');
        const bouton = el('button', `etape ${ee}`);
        bouton.type = 'button';
        bouton.append(el('span', 'etat-icone', ICONES[ee]), document.createTextNode(e.titre));
        bouton.setAttribute('aria-label', `${m.titre} — ${e.titre} (${{ verrouille: 'verrouillée', ouvert: 'à faire', valide: 'validée' }[ee]})`);
        if (ee === 'verrouille') bouton.disabled = true;
        else bouton.addEventListener('click', () => o.surOuvrir({ vue: 'etape', moduleId: m.id, etape: e.id }));
        li.appendChild(bouton);
        etapes.appendChild(li);
      }
      bloc.appendChild(etapes);
      section.appendChild(bloc);
    }

    if (!n.examen) {
      section.appendChild(el('p', 'niveau-en-construction', 'Niveau en construction : la suite arrive.'));
      carte.appendChild(section);
      continue;
    }
    const ex = etatExamen(c, p, n.numero);
    const examen = el('button', `examen ${ex}`);
    examen.type = 'button';
    examen.append(
      el('span', 'etat-icone', ICONES[ex]),
      document.createTextNode(n.examen.titre),
      el('span', 'examen-aide', ex === 'valide' ? 'Niveau validé' : 'Valide tout le niveau d’un coup'),
    );
    if (ex === 'verrouille') examen.disabled = true;
    else examen.addEventListener('click', () => o.surOuvrir({ vue: 'examen', niveau: n.numero }));
    section.appendChild(examen);
    carte.appendChild(section);
  }

  const pied = el('p', 'pied-carte');
  pied.innerHTML = 'Appuie sur <kbd>D</kbd> pour ouvrir la bibliothèque à tout moment.';
  carte.appendChild(pied);
  const piedLicences = el('footer', 'carte-pied');
  const presentation = el('a', '', 'Présentation');
  presentation.href = '#/presentation';
  const licences = el('a', '', 'Licences et code source');
  licences.href = '#/licences';
  const confidentialite = el('a', '', 'Mentions légales et confidentialité');
  confidentialite.href = '#/confidentialite';
  piedLicences.append(presentation, ' · ', licences, ' · ', confidentialite);
  carte.appendChild(piedLicences);
  racine.appendChild(carte);
}

/** Invitation aux débutants, juste avant le niveau 2 : le nom des cases d'abord. */
function avisDebutant(c: Catalogue, o: OptionsCarte): HTMLElement {
  const avis = el('aside', 'avis-debutant');
  avis.setAttribute('aria-label', 'Conseil aux débutants');
  avis.appendChild(el('p', 'avis-debutant-titre', 'Tu débutes ?'));
  avis.appendChild(
    el('p', '', 'À partir du niveau 2, les explications nomment les cases : « le cavalier va en f3 », « le pion e4 ». Commence par les exercices sur l’échiquier pour lire ces noms sans effort.'),
  );
  const actions = el('div', 'avis-debutant-actions');
  const module = c.niveaux.flatMap((n) => n.modules).find((m) => m.id === MODULE_ECHIQUIER);
  if (module) {
    const b = el('button', 'bouton bouton-principal', `♟ ${module.titre}`);
    b.type = 'button';
    b.addEventListener('click', () => o.surOuvrir({ vue: 'etape', moduleId: module.id, etape: module.etapes[0].id }));
    actions.appendChild(b);
  }
  const cases = el('button', 'bouton', 'Entraînement aux cases');
  cases.type = 'button';
  cases.addEventListener('click', () => o.surOuvrir({ vue: 'entrainement' }));
  actions.appendChild(cases);
  avis.appendChild(actions);
  return avis;
}

export function majIndicateurSauvegarde(etat: EtatSauvegarde): void {
  const i = document.getElementById('indicateur-sauvegarde');
  if (!i) return;
  i.className = `sauvegarde ${etat}`;
  i.textContent = LIBELLES_SAUVEGARDE[etat];
}
