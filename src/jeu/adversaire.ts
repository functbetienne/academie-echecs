/**
 * Stockfish dans le navigateur (version « lite », un seul thread : ni en-têtes spéciaux ni réseau).
 * Le fichier du moteur est copié dans public/moteur/ par `npm run contenu`.
 */

export interface Niveau {
  nom: string;
  /** Option UCI « Skill Level » (0 à 20) : plus elle est basse, plus le moteur choisit des coups imparfaits. */
  habilete: number;
  profondeur: number;
}

export const NIVEAUX: Niveau[] = [
  { nom: 'Débutant', habilete: 0, profondeur: 1 },
  { nom: 'Facile', habilete: 4, profondeur: 3 },
  { nom: 'Moyen', habilete: 9, profondeur: 6 },
  { nom: 'Fort', habilete: 15, profondeur: 10 },
  { nom: 'Maximum', habilete: 20, profondeur: 16 },
];

export function commandesCoup(fen: string, n: Niveau): string[] {
  return [`setoption name Skill Level value ${n.habilete}`, `position fen ${fen}`, `go depth ${n.profondeur}`];
}

/** Coup UCI d'une ligne « bestmove » ; null s'il n'y en a pas ; undefined pour toute autre ligne. */
export function lireCoupMoteur(ligne: string): string | null | undefined {
  const m = /^bestmove (\S+)/.exec(ligne);
  if (!m) return undefined;
  return m[1] === '(none)' ? null : m[1];
}

export interface Adversaire {
  /** Coup choisi par le moteur (UCI), ou null s'il n'a aucun coup légal. */
  choisir(fen: string, n: Niveau): Promise<string | null>;
  /** Arrête la recherche en cours (UCI « stop »). */
  annuler(): void;
  terminer(): void;
}

const CHEMIN_MOTEUR = './moteur/stockfish.js';

export function creerAdversaire(): Adversaire {
  const worker = new Worker(CHEMIN_MOTEUR);
  let ecouteur: ((ligne: string) => void) | null = null;
  let echec: ((e: Error) => void) | null = null;
  worker.onmessage = (ev: MessageEvent) => ecouteur?.(String(ev.data));
  worker.onerror = () => echec?.(new Error('Le moteur n’a pas pu démarrer.'));
  const attendre = (condition: (l: string) => boolean) =>
    new Promise<string>((resoudre, rejeter) => {
      echec = rejeter;
      ecouteur = (l) => {
        if (condition(l)) {
          ecouteur = null;
          resoudre(l);
        }
      };
    });
  const pret = attendre((l) => l === 'uciok').then(() => {
    const p = attendre((l) => l === 'readyok');
    worker.postMessage('isready');
    return p;
  });
  worker.postMessage('uci');
  // Une seule recherche à la fois : chaque demande attend la précédente.
  let file: Promise<unknown> = pret;
  return {
    choisir(fen, n) {
      const tache = file.then(async () => {
        const reponse = attendre((l) => lireCoupMoteur(l) !== undefined);
        for (const c of commandesCoup(fen, n)) worker.postMessage(c);
        return lireCoupMoteur(await reponse) ?? null;
      });
      file = tache.catch(() => undefined);
      return tache;
    },
    annuler() {
      // Écourte la recherche en cours : son coup sera ignoré, et la suivante n'attend plus.
      worker.postMessage('stop');
    },
    terminer() {
      ecouteur = null;
      worker.terminate();
    },
  };
}
