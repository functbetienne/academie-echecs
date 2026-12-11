import { creerEchiquier, type Orientation } from '../echiquier/echiquier';
import { cleRecord, lireRecords, noterRecord } from './record';
import type { ModeReperage } from './reperage';
import { FEN_VIDE_REPERAGE, monterSerie } from './vue-reperage';

const CLE_RECORDS = 'academie-records-cases';
const CLE_REGLAGES = 'academie-reglages-cases';
const DUREE = 30;

interface Reglages {
  mode: ModeReperage;
  orientation: Orientation;
  coordonnees: boolean;
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, classe = '', texte = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texte) e.textContent = texte;
  return e;
}

function lireReglages(): Reglages {
  try {
    const r = JSON.parse(localStorage.getItem(CLE_REGLAGES) ?? '{}') as Partial<Reglages>;
    return {
      mode: r.mode === 'nommer' || r.mode === 'couleur' ? r.mode : 'cliquer',
      orientation: r.orientation === 'black' ? 'black' : 'white',
      coordonnees: r.coordonnees !== false,
    };
  } catch {
    return { mode: 'cliquer', orientation: 'white', coordonnees: true };
  }
}

/** Groupe de boutons exclusifs (aria-pressed), pour un réglage. */
export function groupe<T extends string>(titre: string, options: [T, string][], valeur: T, surChoix: (v: T) => void): HTMLElement {
  const g = el('div', 'entrainement-reglage');
  g.setAttribute('role', 'group');
  g.setAttribute('aria-label', titre);
  g.appendChild(el('span', 'entrainement-reglage-titre', titre));
  const boutons = el('div', 'entrainement-reglage-options');
  g.appendChild(boutons);
  for (const [v, libelle] of options) {
    const b = el('button', 'bouton', libelle);
    b.type = 'button';
    b.setAttribute('aria-pressed', String(v === valeur));
    b.addEventListener('click', () => {
      for (const autre of g.querySelectorAll('button')) autre.setAttribute('aria-pressed', 'false');
      b.setAttribute('aria-pressed', 'true');
      surChoix(v);
    });
    boutons.appendChild(b);
  }
  return g;
}

/** Page « Entraînement aux cases » : 30 secondes pour trouver, nommer ou colorer le plus de cases possible. */
export function afficherEntrainement(racine: HTMLElement, o: { surQuitter: () => void }): () => void {
  racine.replaceChildren();
  window.scrollTo(0, 0);
  const reglages = lireReglages();
  let records = lireRecords(localStorage.getItem(CLE_RECORDS));
  let serie: { arreter: () => void } | null = null;
  let minuteur: ReturnType<typeof setInterval> | null = null;

  const entete = el('header', 'lecon-entete');
  const retour = el('button', 'bouton bouton-discret', '← Parcours');
  retour.type = 'button';
  retour.addEventListener('click', o.surQuitter);
  entete.append(retour, el('div', 'lecon-ariane', 'Entraînement aux cases'));

  const corps = el('div', 'lecon-corps');
  const texte = el('article', 'lecon-texte');
  const plateau = el('aside', 'lecon-plateau');
  const collant = el('div', 'lecon-plateau-collant');
  const zoneEchiquier = el('div');
  collant.appendChild(zoneEchiquier);
  plateau.appendChild(collant);
  corps.append(texte, plateau);
  racine.append(entete, corps);

  texte.append(
    el('h1', '', 'Entraînement aux cases'),
    el('p', 'lecon-sous-titre', `${DUREE} secondes : le plus de cases justes possible`),
    el('p', '', 'Choisis l’exercice, puis lance le chrono. Une erreur ne coûte que du temps : on te montre la bonne case, et tu continues.'),
  );
  const reglagesZone = el('section', 'bloc entrainement-reglages');
  reglagesZone.append(
    groupe<ModeReperage>('Exercice', [['cliquer', 'Trouver la case'], ['nommer', 'Nommer la case'], ['couleur', 'Claire ou foncée']], reglages.mode, (v) => {
      reglages.mode = v;
      majRecord();
    }),
    groupe<Orientation>('Vu des', [['white', 'Blancs'], ['black', 'Noirs']], reglages.orientation, (v) => {
      reglages.orientation = v;
      majRecord();
      preparer();
    }),
    groupe<'oui' | 'non'>('Coordonnées', [['oui', 'Affichées'], ['non', 'Cachées']], reglages.coordonnees ? 'oui' : 'non', (v) => {
      reglages.coordonnees = v === 'oui';
      majRecord();
      preparer();
    }),
  );
  const record = el('p', 'entrainement-record');
  const lancer = el('button', 'bouton bouton-principal', `Lancer le chrono (${DUREE} s)`);
  lancer.type = 'button';
  const chrono = el('div', 'entrainement-chrono');
  chrono.setAttribute('aria-live', 'off');
  const score = el('div', 'entrainement-score');
  score.setAttribute('aria-live', 'polite');
  const zoneSerie = el('section', 'bloc bloc-exercice bloc-reperage entrainement-serie bloc-masque');
  texte.append(reglagesZone, record, lancer, chrono, score, zoneSerie);

  const echiquier = creerEchiquier(zoneEchiquier);

  function majRecord() {
    const r = records[cleRecord(reglages)];
    record.textContent = r ? `Ton record pour ce réglage : ${r} cases.` : 'Pas encore de record pour ce réglage.';
  }
  function preparer() {
    if (serie) return;
    echiquier.afficher({ fen: FEN_VIDE_REPERAGE }, reglages.orientation);
    echiquier.apparence({ coordonnees: reglages.coordonnees });
  }

  function arreter() {
    serie?.arreter();
    serie = null;
    if (minuteur) clearInterval(minuteur);
    minuteur = null;
  }

  lancer.addEventListener('click', () => {
    arreter();
    localStorage.setItem(CLE_REGLAGES, JSON.stringify(reglages));
    let justes = 0;
    let erreurs = 0;
    let reste = DUREE;
    reglagesZone.classList.add('bloc-masque');
    lancer.classList.add('bloc-masque');
    zoneSerie.classList.remove('bloc-masque');
    chrono.textContent = `${reste} s`;
    score.textContent = '';
    serie = monterSerie(zoneSerie, echiquier, {
      ...reglages,
      surReponse: (juste) => {
        if (juste) justes++;
        else erreurs++;
        chrono.dataset.justes = String(justes);
      },
    });
    minuteur = setInterval(() => {
      reste--;
      chrono.textContent = `${reste} s`;
      if (reste > 0) return;
      arreter();
      const cle = cleRecord(reglages);
      const n = noterRecord(records, cle, justes);
      records = n.records;
      localStorage.setItem(CLE_RECORDS, JSON.stringify(records));
      zoneSerie.classList.add('bloc-masque');
      chrono.textContent = '';
      score.textContent = `${justes} case${justes > 1 ? 's' : ''} juste${justes > 1 ? 's' : ''}, ${erreurs} erreur${erreurs > 1 ? 's' : ''}.${n.nouveau ? ' Nouveau record !' : ''}`;
      reglagesZone.classList.remove('bloc-masque');
      lancer.textContent = 'Rejouer';
      lancer.classList.remove('bloc-masque');
      majRecord();
      preparer();
      lancer.focus();
    }, 1000);
  });

  majRecord();
  preparer();
  document.title = 'Entraînement aux cases';
  return () => {
    arreter();
    echiquier.detruire();
  };
}
