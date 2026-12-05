/**
 * Pilote UCI de Stockfish 19 (WebAssembly) pour Node, utilisé à la construction du contenu.
 * Une analyse à la fois ; table de hachage vidée avant chaque position (résultats reproductibles).
 */
import { createRequire } from 'node:module';
import { Worker } from 'node:worker_threads';
import type { Ligne, Score } from './regles';

const exiger = createRequire(import.meta.url);

/**
 * Le module npm « stockfish » partage son état entre instances d'un même processus :
 * chaque moteur tourne donc dans son propre thread, ce qui permet aussi de l'arrêter net.
 */
const CODE_THREAD = `
const { parentPort, workerData } = require('node:worker_threads');
const moteur = require(workerData.module)(workerData.saveur, (l) => parentPort.postMessage(l));
parentPort.on('message', (c) => moteur.processCommand(c));
`;

export interface OptionsAnalyse {
  profondeur: number;
  multipv: number;
  /** Restreint l'analyse à ces coups (UCI « searchmoves »). */
  coups?: string[];
}

export interface Moteur {
  /** MultiPV complet (au plus `multipv` lignes), à profondeur fixe ; [] si aucun coup légal. */
  analyser(fen: string, o: OptionsAnalyse): Promise<Ligne[]>;
  terminer(): void;
}

export async function creerMoteur(o: { delaiMs?: number; delaiDemarrageMs?: number; saveur?: string } = {}): Promise<Moteur> {
  const delai = o.delaiMs ?? 60_000;
  const delaiDemarrage = o.delaiDemarrageMs ?? 60_000;
  let ecouteur: ((ligne: string) => void) | null = null;
  const thread = new Worker(CODE_THREAD, {
    eval: true,
    workerData: { module: exiger.resolve('stockfish'), saveur: o.saveur ?? 'single' },
  });
  thread.on('message', (ligne: string) => ecouteur?.(ligne));
  /** Rejette l'attente en cours si le thread plante (fichier .wasm absent, etc.). */
  let echec: ((e: Error) => void) | null = null;
  thread.on('error', (e: Error) => echec?.(new Error(`Stockfish s'est arrêté : ${e.message}`)));
  thread.on('exit', (code) => echec?.(new Error(`Stockfish s'est arrêté (code ${code}).`)));
  const brut = { processCommand: (c: string) => thread.postMessage(c) };
  let termine = false;

  const attendre = (condition: (ligne: string) => boolean) =>
    new Promise<void>((resoudre, rejeter) => {
      echec = rejeter;
      ecouteur = (l) => {
        if (condition(l)) {
          ecouteur = null;
          resoudre();
        }
      };
    });

  const pret = attendre((l) => l === 'uciok');
  const minuteurDemarrage = setTimeout(
    () => echec?.(new Error(`Stockfish n'a pas répondu en ${delaiDemarrage / 1000} s au démarrage`)),
    delaiDemarrage,
  );
  brut.processCommand('uci');
  try {
    await pret;
  } catch (e) {
    void thread.terminate();
    throw e;
  } finally {
    clearTimeout(minuteurDemarrage);
  }

  function executer(fen: string, opts: OptionsAnalyse): Promise<Ligne[]> {
    if (termine) return Promise.reject(new Error('Stockfish a été arrêté.'));
    return new Promise<Ligne[]>((resoudre, rejeter) => {
      echec = (e) => {
        clearTimeout(minuteur);
        terminer();
        rejeter(e);
      };
      const minuteur = setTimeout(() => {
        terminer();
        rejeter(new Error(`Stockfish n'a pas répondu en ${delai / 1000} s pour la position ${fen}`));
      }, delai);

      const parRang = new Map<number, Ligne>();
      const surInfo = (l: string) => {
        if (l.startsWith('bestmove')) {
          clearTimeout(minuteur);
          ecouteur = null;
          if (/^bestmove \(none\)/.test(l)) return resoudre([]);
          return resoudre([...parRang.entries()].sort((a, b) => a[0] - b[0]).map(([, v]) => v));
        }
        if (!l.startsWith('info ') || / (upper|lower)bound/.test(l)) return;
        const profondeur = Number(/ depth (\d+)/.exec(l)?.[1]);
        if (profondeur !== opts.profondeur) return;
        const rang = Number(/ multipv (\d+)/.exec(l)?.[1] ?? 1);
        const score = / score (cp|mate) (-?\d+)/.exec(l);
        const pv = / pv (\S+)/.exec(l);
        if (!score || !pv) return;
        const s: Score = score[1] === 'cp' ? { cp: Number(score[2]) } : { mat: Number(score[2]) };
        parRang.set(rang, { coup: pv[1], score: s });
      };

      const lancer = () => {
        ecouteur = surInfo;
        brut.processCommand(`setoption name MultiPV value ${opts.multipv}`);
        brut.processCommand(`position fen ${fen}`);
        brut.processCommand(`go depth ${opts.profondeur}${opts.coups?.length ? ` searchmoves ${opts.coups.join(' ')}` : ''}`);
      };

      ecouteur = (l) => {
        if (l === 'readyok') lancer();
      };
      brut.processCommand('ucinewgame');
      brut.processCommand('isready');
    });
  }

  let file: Promise<unknown> = Promise.resolve();
  function analyser(fen: string, opts: OptionsAnalyse): Promise<Ligne[]> {
    const resultat = file.then(() => executer(fen, opts));
    file = resultat.catch(() => undefined);
    return resultat;
  }

  function terminer() {
    if (termine) return;
    termine = true;
    ecouteur = null;
    void thread.terminate();
  }

  return { analyser, terminer };
}
