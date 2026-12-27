/*
 * Une sauvegarde abîmée ne doit jamais empêcher l'application de s'ouvrir : au chargement, le départ, les parties, les moments
 * et les erreurs illisibles sont écartés, le reste est gardé.
 */
import { departBienForme } from '../depart/depart';
import { sanFrancais } from '../jeu/analyse';
import { lisible } from '../jeu/coups-partie';
import { erreursBienFormees, partiesBienFormees } from './parties';
import { vraiesBienFormees } from './vraies-parties';
import type { Glissade, Moment, Progression } from './types';

/** Ces coups sont-ils tous jouables dans cette position ? */
function jouables(fen: string, coups: string[]): boolean {
  try {
    coups.forEach((c) => sanFrancais(fen, c));
    return true;
  } catch {
    return false;
  }
}

function nettoyer<P extends { moments?: Moment[]; glissade?: Glissade }>(p: P): P {
  const r = { ...p };
  // Sans ses moments, la partie s'analyse de nouveau.
  if (r.moments && !r.moments.every((m) => jouables(m.fen, [m.joue, ...m.acceptes]))) delete r.moments;
  const pire = r.glissade?.pire;
  if (pire && !jouables(pire.fen, [pire.joue, ...pire.acceptes])) delete r.glissade;
  return r;
}

export function assainir(p: Progression): Progression {
  const r = { ...p };
  if ('depart' in p) {
    r.depart = departBienForme(p.depart);
    if (!r.depart) delete r.depart;
  }
  if (p.parties) r.parties = partiesBienFormees(p.parties).filter(lisible).map((x) => nettoyer(x.repris ? { ...x, repris: x.repris.filter((y) => jouables(y.fen, [y.coup])) } : x));
  if (p.vraiesParties) r.vraiesParties = vraiesBienFormees(p.vraiesParties).filter(lisible).map(nettoyer);
  if (p.erreurs) r.erreurs = erreursBienFormees(p.erreurs).filter((e) => jouables(e.fen, [e.joue, ...e.acceptes]));
  return r;
}
