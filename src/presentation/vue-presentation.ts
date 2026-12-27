import { toucheIgnoree } from './presentation';
import type { Slide } from './slides';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, classe?: string, texte?: string): HTMLElementTagNameMap[K] {
  const n = document.createElement(tag);
  if (classe) n.className = classe;
  if (texte !== undefined) n.textContent = texte;
  return n;
}

function bouton(texte: string, classe: string, action: () => void): HTMLButtonElement {
  const b = el('button', classe, texte);
  b.type = 'button';
  b.addEventListener('click', action);
  return b;
}

/** Platon en gravure, à droite de la carte. */
export function installerPlaton(carte: HTMLElement): void {
  const platon = el('div', 'presentation-platon');
  platon.setAttribute('aria-hidden', 'true');
  // Adresse absolue : une url() relative dans une variable CSS se résoudrait depuis la feuille de style (assets/).
  const image = new URL(`${import.meta.env.BASE_URL}images/platon.webp`, document.baseURI).href;
  platon.style.setProperty('--masque', `url("${image}")`);
  carte.append(platon);
}

/** Présentation d'accueil : une slide à la fois, flèches du clavier, Échap pour passer. */
export function afficherPresentation(
  racine: HTMLElement,
  o: { slides: Slide[]; libelleFin: string; surFin: () => void },
): () => void {
  document.title = 'Bienvenue à l’Académie';
  const scene = el('main', 'presentation');
  const carte = el('section', 'presentation-carte');
  carte.setAttribute('role', 'region');
  carte.setAttribute('aria-label', 'Bienvenue');
  carte.setAttribute('aria-roledescription', 'diaporama');
  // Annonce de l'écran affiché, créée une seule fois (la carte, elle, est reconstruite à chaque écran).
  const annonce = el('p', 'sr-only');
  annonce.setAttribute('role', 'status');
  scene.append(carte, annonce);
  let n = 0;
  let fini = false;

  const finir = () => {
    if (fini) return;
    fini = true;
    o.surFin();
  };

  const montrer = (k: number) => {
    n = Math.max(0, Math.min(o.slides.length - 1, k));
    const s = o.slides[n];
    const derniere = n === o.slides.length - 1;
    carte.replaceChildren();
    carte.classList.toggle('avec-image', s.image);

    if (s.image) installerPlaton(carte);

    const contenu = el('div', 'presentation-contenu');
    const entete = el('div', 'presentation-entete');
    entete.append(el('p', 'presentation-etiquette', s.etiquette), el('h1', 'presentation-titre', s.titre));
    contenu.append(entete);

    s.paragraphes.forEach((texte, i) => {
      contenu.append(el('p', 'presentation-texte', texte));
      // La légende des couleurs suit le paragraphe qui l'annonce (le premier).
      if (s.legende && i === 0) {
        const legende = el('p', 'presentation-legende');
        for (const [symbole, mot] of [['🔒', 'fermé'], ['●', 'ouvert'], ['✓', 'validé']]) {
          const item = el('span');
          const signe = el('span', '', symbole);
          signe.setAttribute('aria-hidden', 'true');
          item.append(signe, ` ${mot}`);
          legende.append(item);
        }
        contenu.append(legende);
      }
    });

    if (s.points.length) {
      const liste = el('ul', 'presentation-points');
      for (const p of s.points) {
        const li = el('li');
        const icone = el('span', 'presentation-icone', p.icone);
        icone.setAttribute('aria-hidden', 'true');
        const corps = el('div');
        corps.append(el('strong', '', p.titre), el('span', '', p.texte));
        li.append(icone, corps);
        liste.append(li);
      }
      contenu.append(liste);
    }

    const bas = el('div', 'presentation-bas');
    const points = el('div', 'presentation-avancement');
    points.setAttribute('role', 'img');
    points.setAttribute('aria-label', `Écran ${n + 1} sur ${o.slides.length}`);
    o.slides.forEach((_, i) => points.append(el('i', i === n ? 'actif' : '')));
    bas.append(points);
    if (n > 0) bas.append(bouton('← Précédent', 'bouton bouton-discret', () => montrer(n - 1)));
    if (!derniere) bas.append(bouton('Passer', 'bouton bouton-discret', finir));
    const principal = bouton(derniere ? o.libelleFin : n === 0 ? 'Commencer →' : 'Suivant →', 'bouton bouton-principal', () =>
      derniere ? finir() : montrer(n + 1),
    );
    bas.append(principal);
    contenu.append(bas);

    carte.append(contenu);
    annonce.textContent = `Écran ${n + 1} sur ${o.slides.length} : ${s.titre}`;
    principal.focus();
  };

  const clavier = (e: KeyboardEvent) => {
    const cible = e.target instanceof Element ? e.target : null;
    const ignoree = toucheIgnoree({
      defaultPrevented: e.defaultPrevented,
      dansSaisie: !!cible?.closest('input, textarea, [contenteditable="true"]'),
      bibliothequeOuverte: !!document.querySelector('.bibliotheque.ouverte'),
    });
    if (ignoree) return;
    if (e.key === 'ArrowRight') montrer(n + 1);
    else if (e.key === 'ArrowLeft') montrer(n - 1);
    else if (e.key === 'Escape') finir();
    else return;
    e.preventDefault();
  };
  document.addEventListener('keydown', clavier);

  racine.replaceChildren(scene);
  montrer(0);
  return () => document.removeEventListener('keydown', clavier);
}
