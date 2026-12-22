import type { Catalogue } from '../contenu/types';

/**
 * Bulles de glossaire (clic sur un mot souligné) et bibliothèque latérale (touche D).
 * Renvoie une fonction de nettoyage.
 */
export function installerGlossaire(racine: HTMLElement, glossaire: Catalogue['glossaire']): () => void {
  let bulle: HTMLElement | null = null;
  let declencheur: HTMLElement | null = null;

  const fermerBulle = () => {
    bulle?.remove();
    bulle = null;
    declencheur?.setAttribute('aria-expanded', 'false');
    declencheur = null;
  };

  const ouvrirBulle = (bouton: HTMLElement) => {
    const terme = glossaire[bouton.dataset.terme ?? ''];
    if (!terme) return;
    fermerBulle();
    bulle = document.createElement('div');
    bulle.className = 'bulle-glossaire';
    bulle.setAttribute('role', 'tooltip');
    bulle.innerHTML = `<h3></h3>${terme.html}`;
    bulle.querySelector('h3')!.textContent = terme.titre;
    document.body.appendChild(bulle);
    const r = bouton.getBoundingClientRect();
    const largeur = bulle.offsetWidth;
    const gauche = Math.max(16, Math.min(r.left + window.scrollX, window.scrollX + document.documentElement.clientWidth - largeur - 16));
    let haut = r.bottom + window.scrollY + 8;
    if (r.bottom + bulle.offsetHeight + 16 > window.innerHeight) haut = r.top + window.scrollY - bulle.offsetHeight - 8;
    bulle.style.left = `${gauche}px`;
    bulle.style.top = `${haut}px`;
    declencheur = bouton;
    bouton.setAttribute('aria-expanded', 'true');
  };

  // ——— Bibliothèque latérale ———
  const panneau = document.createElement('aside');
  panneau.className = 'bibliotheque';
  panneau.setAttribute('aria-label', 'Bibliothèque');
  panneau.setAttribute('aria-hidden', 'true');
  panneau.innerHTML = `
    <div class="bibliotheque-entete">
      <h2>Bibliothèque</h2>
      <button type="button" class="bouton bouton-discret" data-fermer aria-label="Fermer la bibliothèque">✕</button>
    </div>
    <input class="bibliotheque-recherche" type="search" placeholder="Chercher un terme…" aria-label="Chercher un terme" />
    <div class="bibliotheque-liste"></div>
    <div class="bibliotheque-astuce"><kbd>D</kbd> ouvre ou ferme la bibliothèque · <kbd>Échap</kbd> la ferme</div>`;
  const liste = panneau.querySelector<HTMLElement>('.bibliotheque-liste')!;
  const recherche = panneau.querySelector<HTMLInputElement>('.bibliotheque-recherche')!;
  const termes = Object.entries(glossaire).sort((a, b) => a[1].titre.localeCompare(b[1].titre, 'fr'));
  for (const [cle, t] of termes) {
    const article = document.createElement('article');
    article.className = 'bibliotheque-terme';
    article.dataset.terme = cle;
    article.innerHTML = `<h3></h3>${t.html}`;
    article.querySelector('h3')!.textContent = t.titre;
    liste.appendChild(article);
  }
  document.body.appendChild(panneau);

  const sansAccents = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  recherche.addEventListener('input', () => {
    const q = sansAccents(recherche.value.trim());
    for (const a of liste.children as HTMLCollectionOf<HTMLElement>) {
      a.hidden = q !== '' && !sansAccents(a.textContent ?? '').includes(q);
    }
  });

  const ouvrirPanneau = (cle?: string) => {
    panneau.classList.add('ouverte');
    panneau.setAttribute('aria-hidden', 'false');
    if (cle) panneau.querySelector(`[data-terme="${CSS.escape(cle)}"]`)?.scrollIntoView({ block: 'start' });
    else recherche.focus();
  };
  const fermerPanneau = () => {
    panneau.classList.remove('ouverte');
    panneau.setAttribute('aria-hidden', 'true');
  };

  const surClic = (e: MouseEvent) => {
    const cible = e.target as HTMLElement;
    const bouton = cible.closest<HTMLElement>('button.glossaire');
    if (bouton) {
      e.preventDefault();
      e.stopPropagation();
      if (declencheur === bouton) fermerBulle();
      else ouvrirBulle(bouton);
      return;
    }
    if (cible.closest('[data-fermer]')) fermerPanneau();
    if (bulle && !bulle.contains(cible)) fermerBulle();
  };

  const surTouche = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      // Signale aux autres écouteurs (la présentation) qu'Échap a servi à fermer quelque chose.
      if (bulle || panneau.classList.contains('ouverte')) e.preventDefault();
      fermerBulle();
      fermerPanneau();
      return;
    }
    const cible = e.target as HTMLElement;
    const saisie = cible.closest('input, textarea, [contenteditable="true"]');
    if (!saisie && !e.metaKey && !e.ctrlKey && !e.altKey && (e.key === 'd' || e.key === 'D')) {
      e.preventDefault();
      if (panneau.classList.contains('ouverte')) fermerPanneau();
      else ouvrirPanneau();
    }
  };

  document.addEventListener('click', surClic, true);
  document.addEventListener('keydown', surTouche);
  window.addEventListener('resize', fermerBulle);
  void racine;

  return () => {
    fermerBulle();
    panneau.remove();
    document.removeEventListener('click', surClic, true);
    document.removeEventListener('keydown', surTouche);
    window.removeEventListener('resize', fermerBulle);
  };
}
