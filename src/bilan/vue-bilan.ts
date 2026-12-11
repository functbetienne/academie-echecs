import { NOMS_THEMES, type Theme } from '../contenu/themes';
import type { Catalogue } from '../contenu/types';
import type { Progression } from '../progression/types';
import { calculerBilan, NOMS_TYPES, type CibleRetravail, type Stat } from './bilan';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, classe = '', texte = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texte) e.textContent = texte;
  return e;
}

/** En dessous de ce taux de réussite, un thème est signalé comme point faible. */
const SEUIL_FAIBLE = 0.8;
const pourcent = (s: Stat) => Math.round((100 * s.reussis) / s.faits);

/** Ligne « libellé — barre — 7/9 » avec, au besoin, un bouton d'entraînement. */
function ligneStat(libelle: string, s: Stat, action?: { texte: string; surClic: () => void }): HTMLElement {
  const faible = s.reussis / s.faits < SEUIL_FAIBLE;
  const ligne = el('div', `bilan-ligne${faible ? ' faible' : ''}`);
  const barre = el('div', 'bilan-barre');
  const rempli = el('div', 'bilan-barre-rempli');
  rempli.style.width = `${pourcent(s)}%`;
  barre.appendChild(rempli);
  barre.setAttribute('role', 'img');
  barre.setAttribute('aria-label', `${pourcent(s)} % de réussite`);
  ligne.append(el('span', 'bilan-libelle', libelle), barre, el('span', 'bilan-chiffres', `${s.reussis}/${s.faits}`));
  if (action) {
    const b = el('button', 'bouton bouton-discret bilan-action', action.texte);
    b.type = 'button';
    b.addEventListener('click', action.surClic);
    ligne.appendChild(b);
  } else ligne.appendChild(el('span'));
  return ligne;
}

export function afficherBilan(
  racine: HTMLElement,
  c: Catalogue,
  p: Progression,
  o: { surQuitter: () => void; surRetravailler: (cible: CibleRetravail) => void },
): () => void {
  racine.replaceChildren();
  window.scrollTo(0, 0);
  const bilan = calculerBilan(c, p);

  const entete = el('header', 'lecon-entete');
  const retour = el('button', 'bouton bouton-discret', '← Parcours');
  retour.type = 'button';
  retour.addEventListener('click', o.surQuitter);
  entete.append(retour, el('div', 'lecon-ariane', 'Bilan'));
  const texte = el('article', 'lecon-texte bilan');
  racine.append(entete, texte);

  texte.append(el('h1', '', 'Bilan'), el('p', 'lecon-sous-titre', 'Où tu en es, et ce qui mérite d’être retravaillé'));
  if (bilan.global.faits === 0) {
    texte.appendChild(el('p', '', 'Pas encore d’exercice fait : le bilan se remplira au fil des leçons et des révisions.'));
    return () => {};
  }

  const g = bilan.global;
  const resume = el('section', 'bloc bilan-resume');
  for (const [nombre, libelle] of [
    [g.faits, g.faits > 1 ? 'exercices faits' : 'exercice fait'],
    [`${pourcent(g)} %`, 'réussis au dernier essai'],
    [g.acquis, g.acquis > 1 ? 'acquis (revus sans faute sur plusieurs semaines)' : 'acquis (revu sans faute sur plusieurs semaines)'],
  ] as const) {
    const case_ = el('div', 'bilan-chiffre');
    case_.append(el('strong', '', String(nombre)), el('span', '', libelle));
    resume.appendChild(case_);
  }
  texte.appendChild(resume);

  if (bilan.parTheme.length) {
    const s = el('section', 'bloc');
    s.append(
      el('h2', '', 'Thèmes tactiques'),
      el('p', 'bilan-aide', 'Les plus fragiles d’abord. « S’entraîner » propose des exercices de ce thème, pris dans tous les modules déjà ouverts.'),
    );
    for (const { theme, stat } of bilan.parTheme)
      s.appendChild(ligneStat(NOMS_THEMES[theme as Theme], stat, { texte: 'S’entraîner', surClic: () => o.surRetravailler({ theme }) }));
    texte.appendChild(s);
  }

  const fragiles = el('section', 'bloc');
  fragiles.appendChild(el('h2', '', 'Modules à retravailler'));
  if (bilan.modulesFragiles.length) {
    for (const { module, faits, rates } of bilan.modulesFragiles)
      fragiles.appendChild(
        ligneStat(module.titre, { faits, reussis: faits - rates }, { texte: 'Retravailler', surClic: () => o.surRetravailler({ module: module.id }) }),
      );
  } else fragiles.appendChild(el('p', '', 'Aucun exercice raté en ce moment : rien à reprendre.'));
  texte.appendChild(fragiles);

  const types = el('section', 'bloc');
  types.appendChild(el('h2', '', 'Par type d’exercice'));
  for (const { type, stat } of bilan.parType) types.appendChild(ligneStat(NOMS_TYPES[type], stat));
  texte.appendChild(types);

  return () => {};
}
