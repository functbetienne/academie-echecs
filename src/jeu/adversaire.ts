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

/** `parmi` : limite la recherche à ces coups (UCI « searchmoves »), pour forcer un écart. */
export function commandesCoup(fen: string, n: Niveau, parmi?: string[]): string[] {
  const go = `go depth ${n.profondeur}${parmi?.length ? ` searchmoves ${parmi.join(' ')}` : ''}`;
  return [`setoption name Skill Level value ${n.habilete}`, `position fen ${fen}`, go];
}

/** Évaluation à pleine force (habileté 20), à la profondeur demandée. */
export function commandesEvaluation(fen: string, profondeur: number): string[] {
  return ['setoption name Skill Level value 20', `position fen ${fen}`, `go depth ${profondeur}`];
}

/** Score d'une ligne « info … score » en centipions, du point de vue du camp au trait ; un mat vaut ±10000. */
export function lireScore(ligne: string): number | undefined {
  const m = /\bscore (cp|mate) (-?\d+)/.exec(ligne);
  if (!m) return undefined;
  if (m[1] === 'cp') return Number(m[2]);
  return Number(m[2]) > 0 ? 10000 : -10000;
}

/** Coup UCI d'une ligne « bestmove » ; null s'il n'y en a pas ; undefined pour toute autre ligne. */
export function lireCoupMoteur(ligne: string): string | null | undefined {
  const m = /^bestmove (\S+)/.exec(ligne);
  if (!m) return undefined;
  return m[1] === '(none)' ? null : m[1];
}

export interface Adversaire {
  /** Coup choisi par le moteur (UCI), ou null s'il n'a aucun coup légal ; `parmi` limite les coups cherchés. */
  choisir(fen: string, n: Niveau, parmi?: string[]): Promise<string | null>;
  /** Évaluation de la position en centipions, du point de vue du camp au trait. */
  evaluer(fen: string, profondeur: number): Promise<number>;
  /** Arrête la recherche en cours (UCI « stop ») ; les demandes encore en file rendent null (coup) ou 0 (évaluation) sans chercher. */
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
  // « annuler » change d'époque : une demande encore en file d'une époque passée ne lance rien.
  let epoque = 0;
  return {
    choisir(fen, n, parmi) {
      const mienne = epoque;
      const tache = file.then(async () => {
        if (mienne !== epoque) return null;
        const reponse = attendre((l) => lireCoupMoteur(l) !== undefined);
        for (const c of commandesCoup(fen, n, parmi)) worker.postMessage(c);
        return lireCoupMoteur(await reponse) ?? null;
      });
      file = tache.catch(() => undefined);
      return tache;
    },
    evaluer(fen, profondeur) {
      const mienne = epoque;
      const tache = file.then(async () => {
        if (mienne !== epoque) return 0;
        let score = 0;
        const fin = attendre((l) => {
          score = lireScore(l) ?? score;
          return lireCoupMoteur(l) !== undefined;
        });
        for (const c of commandesEvaluation(fen, profondeur)) worker.postMessage(c);
        await fin;
        return score;
      });
      file = tache.catch(() => undefined);
      return tache;
    },
    annuler() {
      // Écourte la recherche en cours (son coup sera ignoré) et abandonne celles en file.
      epoque++;
      worker.postMessage('stop');
    },
    terminer() {
      ecouteur = null;
      worker.terminate();
    },
  };
}
