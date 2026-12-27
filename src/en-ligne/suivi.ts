/*
 * Suivi des testeurs (npm run testeurs) : où en est chacun, quels exercices bloquent le plus.
 */
import { niveauDeDepart } from '../depart/depart';
import { libelleTest } from '../positionnement/positionnement';
import type { Progression } from '../progression/types';

export interface Testeur {
  pseudo: string;
  creeLe: string;
  progression: Progression | null;
}

export interface LigneTesteur {
  pseudo: string;
  inscrit: string;
  depart: string;
  etapes: number;
  dernier: string;
}

const jour = (iso: string) => iso.slice(0, 10);

const PORTES = { decouvre: 'découvre', regles: 'connaît les règles', joue: 'test pas commencé', accueil: 'sans porte' };

/** Niveau trouvé par le test (« tout validé » s'il n'en reste aucun), sinon la question atteinte, sinon la porte choisie. */
function depart(p: Progression | null, nbNiveaux: number): string {
  if (!p) return '—';
  if (p.positionnement) {
    const niveau = niveauDeDepart(p);
    return niveau >= nbNiveaux ? 'tout validé' : `niveau ${niveau}`;
  }
  const test = libelleTest(p);
  if (test) return `test : ${test}`;
  return p.depart ? PORTES[p.depart.porte] : 'pas fait';
}

/** Une ligne par testeur, les inscrits les plus récents d'abord. nbNiveaux : niveaux qui ont un examen. */
export function lignesTesteurs(t: Testeur[], nbNiveaux: number): LigneTesteur[] {
  return [...t]
    .sort((a, b) => b.creeLe.localeCompare(a.creeLe))
    .map(({ pseudo, creeLe, progression: p }) => {
      return {
        pseudo,
        inscrit: jour(creeLe),
        depart: depart(p, nbNiveaux),
        etapes: p ? Object.values(p.etapes).filter((r) => r.validee).length : 0,
        // Une progression jamais modifiée garde la date de départ (1970) : rien à montrer.
        dernier: p && !p.majLe.startsWith('1970') ? jour(p.majLe) : '—',
      };
    });
}

/** Les n exercices les plus ratés : le plus de testeurs en échec, puis la plus forte part d'échecs. */
export function plusRates(t: Testeur[], n = 5): { id: string; rates: number; faits: number }[] {
  const stats = new Map<string, { rates: number; faits: number }>();
  for (const { progression: p } of t)
    for (const [id, r] of Object.entries(p?.exercices ?? {})) {
      const s = stats.get(id) ?? { rates: 0, faits: 0 };
      s.faits++;
      if (!r.reussi) s.rates++;
      stats.set(id, s);
    }
  return [...stats]
    .map(([id, s]) => ({ id, ...s }))
    .filter((s) => s.rates > 0)
    .sort((a, b) => b.rates - a.rates || b.rates / b.faits - a.rates / a.faits || a.id.localeCompare(b.id))
    .slice(0, n);
}
