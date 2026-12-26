import { describe, expect, it } from 'vitest';
import type { ErreurPartie, Moment, PartieJouee, Progression, ResultatExercice } from '../../src/progression/types';
import { ERREURS_MAX, enregistrerPartie, partieEnCours, dansLaRevision, rangerErreurs, rangerParties, repondreMoment } from '../../src/progression/parties';
import { progressionVide } from '../../src/progression/verrou';

const date = (n: number) => new Date(Date.UTC(2026, 11, 1, 0, n)).toISOString();
const partie = (n: number, o: Partial<PartieJouee> = {}): PartieJouee => ({
  id: `p-${n}`, debut: date(n), maj: date(n), camp: 'w', niveau: 1, coups: 'e2e4', issue: 'defaite', ...o,
});
/** Positions toutes différentes : le numéro choisit la case du roi blanc et celle du roi noir. */
const fen = (n: number) => {
  const rang = (k: number) => `${k ? k : ''}K${7 - k ? 7 - k : ''}`;
  const noir = (k: number) => `${k ? k : ''}k${7 - k ? 7 - k : ''}`;
  return `${noir(Math.floor(n / 8) % 8)}/8/8/8/8/8/8/${rang(n % 8)} w - - 0 1`;
};
const erreur = (n: number): ErreurPartie => ({ id: `partie/p-${n}/0`, fen: fen(n), joue: 'a1a2', acceptes: ['a1b1'], cree: date(n) });
const moment = (o: Partial<Moment> = {}): Moment => ({ fen: fen(60), demiCoup: 0, joue: 'e1e2', acceptes: ['e1d1'], sorte: 'perte', valeur: 200, ...o });
const T = new Date('2026-12-25T10:00:00.000Z');

describe('rangerParties', () => {
  it('garde les 20 dernières terminées et une seule partie en cours, la plus récente d’abord', () => {
    const terminees = Array.from({ length: 25 }, (_, k) => partie(k));
    const cours = [partie(30, { issue: undefined, maj: date(90) }), partie(31, { issue: undefined, maj: date(40) })];
    const r = rangerParties([...terminees, ...cours]);
    expect(r.map((p) => p.id)).toEqual(['p-30', ...Array.from({ length: 20 }, (_, k) => `p-${24 - k}`)]);
  });
});

describe('rangerErreurs', () => {
  const acquis: ResultatExercice = { reussi: true, derniere: date(0), palier: 3 };
  it('60 au plus : rien ne part en dessous de la limite', () => {
    const e = Array.from({ length: ERREURS_MAX }, (_, k) => erreur(k));
    expect(rangerErreurs([...e].reverse(), {})).toEqual(e);
  });
  it('les acquises les plus anciennes partent d’abord', () => {
    const e = Array.from({ length: ERREURS_MAX + 2 }, (_, k) => erreur(k));
    const ex = { [e[4].id]: acquis, [e[9].id]: acquis, [e[20].id]: acquis };
    expect(rangerErreurs(e, ex)).toEqual(e.filter((_, k) => k !== 4 && k !== 9));
  });
  it('sans acquise, les plus récentes n’entrent pas', () => {
    const e = Array.from({ length: ERREURS_MAX + 2 }, (_, k) => erreur(k));
    expect(rangerErreurs(e, {})).toEqual(e.slice(0, ERREURS_MAX));
  });
});

describe('enregistrerPartie', () => {
  it('remplace la partie de même identifiant et la date', () => {
    let p = enregistrerPartie(progressionVide(), partie(1, { issue: undefined }), T);
    expect(partieEnCours(p)?.id).toBe('p-1');
    p = enregistrerPartie(p, partie(1, { coups: 'e2e4 e7e5' }), new Date('2026-12-25T11:00:00.000Z'));
    expect(p.parties).toHaveLength(1);
    expect(p.parties![0]).toMatchObject({ coups: 'e2e4 e7e5', maj: '2026-12-25T11:00:00.000Z' });
    expect(p.majLe).toBe('2026-12-25T11:00:00.000Z');
    expect(partieEnCours(p)).toBeUndefined();
  });
});

describe('repondreMoment', () => {
  const avec = (o: Partial<Progression> = {}, m = moment()): Progression => ({ ...progressionVide(), parties: [partie(99, { moments: [m] })], ...o });

  it('trouvé : revient dans 3 jours ; raté : à reprendre tout de suite', () => {
    const oui = repondreMoment(avec(), 'p-99', 0, true, T);
    expect(oui.parties![0].moments![0].trouve).toBe(true);
    expect(oui.erreurs).toEqual([{ id: 'partie/p-99/0', fen: fen(60), joue: 'e1e2', acceptes: ['e1d1'], cree: T.toISOString() }]);
    expect(oui.exercices!['partie/p-99/0']).toMatchObject({ reussi: true, palier: 1 });
    const non = repondreMoment(avec(), 'p-99', 0, false, T);
    expect(non.parties![0].moments![0].trouve).toBe(false);
    expect(non.exercices!['partie/p-99/0']).toMatchObject({ reussi: false, palier: 0 });
  });

  it('seule la première réponse compte', () => {
    const p = repondreMoment(avec(), 'p-99', 0, false, T);
    expect(repondreMoment(p, 'p-99', 0, true, T)).toBe(p);
    expect(repondreMoment(p, 'inconnue', 0, true, T)).toBe(p);
  });

  it('la même position dans une autre partie ne crée pas de doublon', () => {
    const ancienne = { ...erreur(60), id: 'partie/p-0/2', fen: fen(60).replace('0 1', '3 9') };
    const p = repondreMoment(
      avec({ erreurs: [ancienne], exercices: { [ancienne.id]: { reussi: true, derniere: date(0), palier: 2 } } }), 'p-99', 0, false, T);
    expect(p.erreurs).toEqual([ancienne]);
    expect(p.exercices).toEqual({ [ancienne.id]: { reussi: false, derniere: T.toISOString(), palier: 0 } });
  });

  it('Révision pleine : la réponse est notée, l’erreur n’entre pas', () => {
    const p = repondreMoment(avec({ erreurs: Array.from({ length: ERREURS_MAX }, (_, k) => erreur(k)) }), 'p-99', 0, false, T);
    expect(p.parties![0].moments![0].trouve).toBe(false);
    expect(p.erreurs).toHaveLength(ERREURS_MAX);
    expect(p.erreurs!.some((e) => e.id === 'partie/p-99/0')).toBe(false);
    expect(p.exercices ?? {}).toEqual({});
    expect(dansLaRevision(p, fen(60))).toBe(false);
    expect(dansLaRevision(p, fen(3).replace('0 1', '5 12'))).toBe(true);
  });
});
