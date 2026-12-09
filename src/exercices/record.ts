import type { ModeReperage } from './reperage';

/** Meilleur nombre de cases justes en 30 secondes, par réglage (mode, camp, coordonnées). */
export type Records = Record<string, number>;

export function cleRecord(o: { mode: ModeReperage; orientation: 'white' | 'black'; coordonnees: boolean }): string {
  return `${o.mode}-${o.orientation}-${o.coordonnees ? 'avec' : 'sans'}`;
}

/** Lit les records enregistrés (localStorage) ; ignore toute valeur abîmée. */
export function lireRecords(brut: string | null): Records {
  try {
    const d = JSON.parse(brut ?? '{}') as unknown;
    if (!d || typeof d !== 'object') return {};
    return Object.fromEntries(
      Object.entries(d as Record<string, unknown>).filter(
        (e): e is [string, number] => typeof e[1] === 'number' && Number.isInteger(e[1]) && e[1] >= 0,
      ),
    );
  } catch {
    return {};
  }
}

export function noterRecord(r: Records, cle: string, score: number): { records: Records; nouveau: boolean } {
  if (score > (r[cle] ?? -1) && score > 0) return { records: { ...r, [cle]: score }, nouveau: true };
  return { records: r, nouveau: false };
}
