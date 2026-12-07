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

/** Les `n` derniers jours jusqu'à `aujourdhui` inclus, du plus ancien au plus récent (0 s les jours vides). */
export function derniersJours(p: Progression, aujourdhui: Date, n: number): { jour: string; secondes: number }[] {
  const jours: { jour: string; secondes: number }[] = [];
  const d = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth(), aujourdhui.getDate() - (n - 1), 12);
  for (let i = 0; i < n; i++) {
    const k = cleJour(d);
    jours.push({ jour: k, secondes: p.tempsParJour[k] ?? 0 });
    d.setDate(d.getDate() + 1);
  }
  return jours;
}

/** Temps des 7 derniers jours (aujourd'hui compris), total et meilleure journée, en secondes. */
export function bilanTemps(p: Progression, aujourdhui: Date): { semaine: number; total: number; record: number } {
  const valeurs = Object.values(p.tempsParJour);
  return {
    semaine: derniersJours(p, aujourdhui, 7).reduce((s, j) => s + j.secondes, 0),
    total: valeurs.reduce((s, v) => s + v, 0),
    record: Math.max(0, ...valeurs),
  };
}
