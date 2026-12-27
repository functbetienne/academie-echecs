/* Erreurs des parties de l'élève, sous la forme d'exercices « trouve le coup » ordinaires. */
import { dateFr } from '../app/dates';
import { Chess } from 'chess.js';
import type { ExerciceCoup } from '../contenu/types';
import { sanFrancais } from '../jeu/analyse';
import type { Progression } from '../progression/types';

/** Une erreur abîmée (position ou coup illisible) est ignorée : la Révision doit toujours s'ouvrir. */
export function exercicesDesErreurs(p: Progression): Map<string, ExerciceCoup> {
  const r = new Map<string, ExerciceCoup>();
  if (!Array.isArray(p.erreurs)) return r;
  for (const e of p.erreurs) {
    try {
      if (!e.acceptes.length) continue;
      const bons = e.acceptes.map((c) => sanFrancais(e.fen, c));
      const jour = dateFr(new Date(e.cree), { day: 'numeric', month: 'long' });
      const camp = new Chess(e.fen).turn() === 'w' ? 'les Blancs' : 'les Noirs';
      r.set(e.id, {
        type: 'exercice-coup',
        id: e.id,
        fen: e.fen,
        lignes: e.acceptes.map((c) => [c]),
        consigneHtml: `<p>Ta partie du ${jour}, avec ${camp}. Tu avais joué <strong>${sanFrancais(e.fen, e.joue)}</strong>. Trouve mieux.</p>`,
        explicationHtml: `<p>Le meilleur coup était <strong>${bons[0]}</strong>.</p>`,
      });
    } catch {
      /* erreur illisible : ignorée */
    }
  }
  return r;
}
