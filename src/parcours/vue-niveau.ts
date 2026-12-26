import type { Route } from '../app/routeur';
import type { Catalogue, Module } from '../contenu/types';
import type { Etat, Progression } from '../progression/types';
import { etatEtape, etatExamen, etatModule } from '../progression/verrou';
import { modulePrecedent } from '../rappel/rappel';
import { avisEchiquier, MODULE_ECHIQUIER } from './avis-echiquier';
import { boutonContinuer } from './bouton-continuer';
import { groupesDe, nombre, prochaineDuNiveau, resumeNiveau } from './parcours';

export interface OptionsNiveau {
  catalogue: Catalogue;
  progression: Progression;
  niveau: number;
  /** Le module qu'on vient de quitter : ouvert et amené à l'écran. */
  moduleOuvert?: string;
  surOuvrir: (r: Route) => void;
  /** Ajoute une ouverture au répertoire de l'élève, ou l'en retire ; rend le nouvel état. */
  surRepertoire: (moduleId: string) => boolean;
  surQuitter: () => void;
}

const ICONES: Record<Etat, string> = { verrouille: '🔒', ouvert: '●', valide: '✓' };

function el<K extends keyof HTMLElementTagNameMap>(tag: K, classe?: string, texte?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texte !== undefined) e.textContent = texte;
  return e;
}

function bouton(classe: string, texte: string, surClic: () => void): HTMLButtonElement {
  const b = el('button', classe, texte);
  b.type = 'button';
  b.addEventListener('click', surClic);
  return b;
}

/** Un signe à l'écran, un mot pour les lecteurs d'écran. */
function signe(classe: string, symbole: string, mot: string): HTMLElement {
  const s = el('span', classe, symbole);
  s.setAttribute('role', 'img');
  s.setAttribute('aria-label', mot);
  return s;
}

/** Page d'un niveau : ses modules, une ligne chacun, qui s'ouvre sur ses étapes. */
export function afficherNiveau(racine: HTMLElement, o: OptionsNiveau): void {
  const { catalogue: c, progression: p } = o;
  const n = c.niveaux.find((x) => x.numero === o.niveau)!;
  const resume = resumeNiveau(c, p, n.numero);
  const suite = prochaineDuNiveau(c, p, n.numero);
  racine.replaceChildren();

  const entete = el('header', 'lecon-entete');
  entete.append(bouton('bouton bouton-discret', '← Accueil', o.surQuitter), el('div', 'lecon-ariane', `Niveau ${n.numero}`));
  const page = el('main', 'page-niveau');
  const titre = el('h1', '', n.titre);
  titre.tabIndex = -1;
  const avancement =
    resume.etat === 'a-decouvrir'
      ? nombre(resume.modules, 'module')
      : resume.modulesFaits === resume.modules
        ? `${nombre(resume.modules, 'module')}, tous validés`
        : `${nombre(resume.modulesFaits, 'module')} sur ${resume.modules}`;
  page.append(titre, el('p', 'page-niveau-resume', n.ordreLibre && resume.modulesFaits < resume.modules ? `${avancement} · dans l’ordre que tu veux` : avancement));

  if (n.numero >= 2 && avisEchiquier(c, p)) page.appendChild(avisDebutant(c, o));
  if (suite) page.appendChild(boutonContinuer(resume.etat === 'a-decouvrir' ? 'Commencer ce niveau' : 'Continuer ce niveau', suite, o.surOuvrir));

  const quitte = n.modules.some((m) => m.id === o.moduleOuvert) ? o.moduleOuvert : undefined;
  const aOuvrir = quitte ?? (suite && 'moduleId' in suite.route ? suite.route.moduleId : undefined);
  let ligneQuittee: HTMLElement | undefined;
  for (const g of groupesDe(n)) {
    const section = el('section', 'page-niveau-groupe');
    if (g.titre) section.appendChild(el('h2', '', g.titre));
    for (const m of g.modules) {
      const ligne = ligneModule(o, m, m.id === aOuvrir, g.titre ? 'h3' : 'h2');
      if (m.id === quitte) ligneQuittee = ligne;
      section.appendChild(ligne);
    }
    page.appendChild(section);
  }

  if (n.examen) {
    const ex = etatExamen(c, p, n.numero);
    const examen = bouton(`examen ${ex}`, '', () => o.surOuvrir({ vue: 'examen', niveau: n.numero }));
    examen.append(
      el('span', 'etat-icone', ICONES[ex]),
      n.examen.titre,
      el('span', 'examen-aide', ex === 'valide' ? 'Niveau validé' : 'Valide tout le niveau d’un coup'),
    );
    examen.disabled = ex === 'verrouille';
    page.appendChild(examen);
  } else page.appendChild(el('p', 'niveau-en-construction', 'Niveau en construction : la suite arrive.'));

  racine.append(entete, page);
  window.scrollTo(0, 0);
  if (ligneQuittee) {
    ligneQuittee.scrollIntoView({ block: 'center' });
    ligneQuittee.querySelector('summary')!.focus({ preventScroll: true });
  } else titre.focus({ preventScroll: true });
}

function ligneModule(o: OptionsNiveau, m: Module, ouvert: boolean, rang: 'h2' | 'h3'): HTMLDetailsElement {
  const { catalogue: c, progression: p } = o;
  const em = etatModule(c, p, m.id);
  const etats = m.etapes.map((e) => etatEtape(c, p, m.id, e.id));
  const faites = etats.filter((e) => e === 'valide').length;

  const ligne = el('details', `module ${em}`);
  ligne.open = ouvert;
  const resume = el('summary');
  const icone = em === 'valide' ? signe('module-etat', '✓', 'Validé :') : em === 'verrouille' ? signe('module-etat', '🔒', 'Verrouillé :') : el('span', 'module-etat');
  const etoile = signe('module-etoile', '★', 'dans ton répertoire');
  etoile.hidden = !(p.repertoire ?? []).includes(m.id);
  resume.append(icone, el(rang, 'module-nom', m.titre), etoile);
  if (em === 'ouvert' && faites) {
    const avancement = el('span', 'module-avancement');
    const points = el('span', 'module-points');
    points.setAttribute('aria-hidden', 'true');
    points.append(...etats.map((e) => el('span', e === 'valide' ? 'fait' : '')));
    avancement.append(points, `${faites} sur ${m.etapes.length}`);
    resume.appendChild(avancement);
  }
  ligne.appendChild(resume);

  const contenu = el('div', 'module-contenu');
  const etapes = el('ul', 'etapes');
  m.etapes.forEach((e, i) => {
    const etat = etats[i];
    const b = bouton(`etape ${etat}`, '', () => o.surOuvrir({ vue: 'etape', moduleId: m.id, etape: e.id }));
    b.append(el('span', 'etat-icone', ICONES[etat]), e.titre);
    b.setAttribute('aria-label', `${m.titre} — ${e.titre} (${{ verrouille: 'verrouillée', ouvert: 'à faire', valide: 'validée' }[etat]})`);
    b.disabled = etat === 'verrouille';
    const li = el('li');
    li.appendChild(b);
    etapes.appendChild(li);
  });
  contenu.appendChild(etapes);
  const actions = em === 'verrouille' ? [] : actionsModule(o, m, etoile);
  if (actions.length) {
    const zone = el('div', 'module-actions');
    zone.append(...actions);
    contenu.appendChild(zone);
  }
  ligne.appendChild(contenu);
  return ligne;
}

function actionsModule(o: OptionsNiveau, m: Module, etoile: HTMLElement): HTMLElement[] {
  const actions: HTMLElement[] = [];
  if (m.repertoire) {
    // Libellé fixe : seul l'état « enfoncé » change (la forme de l'étoile est cachée aux lecteurs d'écran).
    const symbole = el('span');
    symbole.setAttribute('aria-hidden', 'true');
    const montrer = (marque: boolean) => {
      symbole.textContent = marque ? '★ ' : '☆ ';
      b.classList.toggle('marque', marque);
      b.setAttribute('aria-pressed', String(marque));
      b.title = marque ? 'Retirer cette ouverture de ton répertoire' : 'Ajouter cette ouverture à ton répertoire : le Rappel te la fera réviser en priorité';
      etoile.hidden = !marque;
    };
    const b = bouton('bouton bouton-discret repertoire', '', () => montrer(o.surRepertoire(m.id)));
    b.append(symbole, 'Répertoire');
    montrer(!etoile.hidden);
    actions.push(b);
  }
  const precedent = modulePrecedent(o.catalogue, m.id);
  if (precedent?.aRetenir.length) {
    const b = bouton('bouton bouton-discret', 'Rappel', () => o.surOuvrir({ vue: 'rappel', moduleId: m.id }));
    b.title = `Revoir le module précédent : ${precedent.titre}`;
    actions.push(b);
  }
  if (m.bonus.length) {
    const b = bouton('bouton bouton-discret', 'Exercices +', () => o.surOuvrir({ vue: 'bonus', moduleId: m.id }));
    b.title = 'Exercices supplémentaires';
    actions.push(b);
  }
  return actions;
}

/** Invitation aux débutants, à partir du niveau 2 : le nom des cases d'abord. */
function avisDebutant(c: Catalogue, o: OptionsNiveau): HTMLElement {
  const avis = el('aside', 'avis-debutant');
  avis.setAttribute('aria-label', 'Conseil aux débutants');
  avis.append(
    el('p', 'avis-debutant-titre', 'Tu débutes ?'),
    el('p', '', 'À partir du niveau 2, les explications nomment les cases : « le cavalier va en f3 », « le pion e4 ». Commence par les exercices sur l’échiquier pour lire ces noms sans effort.'),
  );
  const actions = el('div', 'avis-debutant-actions');
  const module = c.niveaux.flatMap((n) => n.modules).find((m) => m.id === MODULE_ECHIQUIER)!;
  actions.append(
    bouton('bouton bouton-principal', `♟ ${module.titre}`, () => o.surOuvrir({ vue: 'etape', moduleId: module.id, etape: module.etapes[0].id })),
    bouton('bouton', 'Entraînement aux cases', () => o.surOuvrir({ vue: 'entrainement' })),
  );
  avis.appendChild(actions);
  return avis;
}
