import type { Progression } from './types';

const SEUIL_JOUR_S = 60;

function cleJour(d: Date): string {
  const z = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
}

export function ajouterTemps(p: Progression, secondes: number, jour: Date): Progression {
  const k = cleJour(jour);
  return { ...p, tempsParJour: { ...p.tempsParJour, [k]: (p.tempsParJour[k] ?? 0) + secondes } };
}

export function tempsDuJour(p: Progression, jour: Date): number {
  return p.tempsParJour[cleJour(jour)] ?? 0;
}

/** Nombre de jours consécutifs avec au moins 60 s d'étude, jusqu'à aujourd'hui ou hier. */
export function serieDeJours(p: Progression, aujourdhui: Date): number {
  const actif = (d: Date) => (p.tempsParJour[cleJour(d)] ?? 0) >= SEUIL_JOUR_S;
  const d = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth(), aujourdhui.getDate(), 12);
  if (!actif(d)) d.setDate(d.getDate() - 1);
  let n = 0;
  while (actif(d)) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

/**
 * Compte le temps d'étude réel : une seconde n'est comptée que si l'onglet est visible
 * et qu'il y a eu une interaction dans les 60 s précédentes. Appelle surTic toutes les 15 s.
 * Renvoie une fonction d'arrêt.
 */
export function minuteurEtude(surTic: (secondes: number) => void): () => void {
  let derniereActivite = Date.now();
  let cumul = 0;
  const activite = () => (derniereActivite = Date.now());
  const evenements = ['pointerdown', 'keydown', 'wheel', 'scroll', 'touchstart'];
  for (const e of evenements) window.addEventListener(e, activite, { passive: true, capture: true });
  const seconde = setInterval(() => {
    if (document.visibilityState === 'visible' && Date.now() - derniereActivite < 60_000) cumul++;
  }, 1000);
  const tic = setInterval(() => {
    if (cumul > 0) {
      surTic(cumul);
      cumul = 0;
    }
  }, 15_000);
  return () => {
    clearInterval(seconde);
    clearInterval(tic);
    for (const e of evenements) window.removeEventListener(e, activite, { capture: true });
    if (cumul > 0) surTic(cumul);
  };
}
