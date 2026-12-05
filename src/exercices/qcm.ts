import type { Qcm } from '../contenu/types';

export function evaluerQcm(ex: Qcm, choix: string): boolean {
  return ex.reponse === choix;
}
