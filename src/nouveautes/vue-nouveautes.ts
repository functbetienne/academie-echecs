/* Le bouton « Nouveautés » de l'accueil et son petit panneau : rien ne s'ouvre sans un clic. */
import { dateFr } from '../app/dates';
import { bouton, el } from '../jeu/vue-moments';
import type { Progression } from '../progression/types';
import { arrivee, nonVues, NOUVEAUTES } from './nouveautes';

const CLE_VUES = 'academie.nouveautes-vues';
const MONTREES = 5;

const jour = (iso: string) => dateFr(new Date(`${iso}T12:00:00`), { day: 'numeric', month: 'long' });

export function boutonNouveautes(p: Progression): HTMLElement {
  const boite = el('div', 'nouveautes');
  const nouvelles = nonVues(NOUVEAUTES, localStorage.getItem(CLE_VUES), arrivee(p));
  const ouvrir = bouton('Nouveautés', () => {}, 'nouveautes-bouton');
  const compte = el('span', 'nouveautes-compte', String(nouvelles.length));
  compte.setAttribute('aria-label', `${nouvelles.length} à découvrir`);
  if (nouvelles.length) ouvrir.append(' ', compte);

  // Le navigateur ferme lui-même ce panneau : clic ailleurs, Échap, et le focus revient au bouton.
  const panneau = el('div', 'nouveautes-panneau');
  panneau.id = 'nouveautes';
  panneau.popover = 'auto';
  panneau.setAttribute('role', 'region');
  panneau.setAttribute('aria-label', 'Nouveautés');
  ouvrir.popoverTargetElement = panneau;
  const liste = el('ul');
  for (const n of NOUVEAUTES.slice(0, MONTREES)) {
    const li = el('li', nouvelles.includes(n) ? 'nouvelle' : '');
    li.append(el('span', 'nouveautes-date', jour(n.date)), el('strong', '', n.titre), el('p', '', n.texte));
    if (n.lien) {
      const a = el('a', '', 'Essayer →');
      a.href = n.lien;
      a.setAttribute('aria-label', `Essayer : ${n.titre}`);
      li.append(a);
    }
    liste.append(li);
  }
  panneau.append(liste);
  panneau.addEventListener('beforetoggle', (e) => {
    if (e.newState !== 'open') return;
    const r = ouvrir.getBoundingClientRect();
    panneau.style.top = `${r.bottom + window.scrollY + 8}px`;
    panneau.style.right = `${document.documentElement.clientWidth - r.right}px`;
    localStorage.setItem(CLE_VUES, NOUVEAUTES[0].id);
    compte.remove();
  });
  boite.append(ouvrir, panneau);
  return boite;
}
