/*
 * Une sauvegarde abîmée ne doit jamais empêcher l'application de s'ouvrir : au chargement, les parties, les moments
 * et les erreurs illisibles sont écartés, le reste est gardé.
 */
import { sanFrancais } from '../jeu/analyse';
import { lisible } from '../jeu/coups-partie';
import { erreursBienFormees, partiesBienFormees } from './parties';
import type { PartieJouee, Progression } from './types';

/** Ces coups sont-ils tous jouables dans cette position ? */
function jouables(fen: string, coups: string[]): boolean {
  try {
    coups.forEach((c) => sanFrancais(fen, c));
    return true;
  } catch {
    return false;
  }
}

function nettoyer(p: PartieJouee): PartieJouee {
  const r = { ...p };
  if (r.repris) r.repris = r.repris.filter((x) => jouables(x.fen, [x.coup]));
  // Sans ses moments, la partie s'analyse de nouveau.
  if (r.moments && !r.moments.every((m) => jouables(m.fen, [m.joue, ...m.acceptes]))) delete r.moments;
  return r;
}

export function assainir(p: Progression): Progression {
  const r = { ...p };
  if (p.parties) r.parties = partiesBienFormees(p.parties).filter(lisible).map(nettoyer);
  if (p.erreurs) r.erreurs = erreursBienFormees(p.erreurs).filter((e) => jouables(e.fen, [e.joue, ...e.acceptes]));
  return r;
}
