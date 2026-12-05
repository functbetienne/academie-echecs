import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { creerMoteur, type Moteur } from '../../scripts/moteur/stockfish';

const BERGER = 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4';
const MATE = 'r1bqkb1r/pppp1Qpp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 4';

describe('pilote Stockfish', () => {
  let moteur: Moteur;
  beforeAll(async () => {
    moteur = await creerMoteur();
  }, 60000);
  afterAll(() => moteur?.terminer());

  it('trouve le mat du berger', async () => {
    const lignes = await moteur.analyser(BERGER, { profondeur: 12, multipv: 3 });
    expect(lignes.length).toBe(3);
    expect(lignes[0]).toEqual({ coup: 'h5f7', score: { mat: 1 } });
  }, 60000);

  it('searchmoves restreint l\'analyse', async () => {
    const lignes = await moteur.analyser(BERGER, { profondeur: 12, multipv: 1, coups: ['h5d1'] });
    expect(lignes.length).toBe(1);
    expect(lignes[0].coup).toBe('h5d1');
    expect('cp' in lignes[0].score && lignes[0].score.cp < 0).toBe(true);
  }, 60000);

  it('position sans coup légal', async () => {
    expect(await moteur.analyser(MATE, { profondeur: 12, multipv: 5 })).toEqual([]);
  }, 60000);

  it('délai dépassé', async () => {
    const lent = await creerMoteur({ delaiMs: 1 });
    await expect(lent.analyser(BERGER, { profondeur: 30, multipv: 5 })).rejects.toThrow("n'a pas répondu");
  }, 60000);

  it('le processus attend la fin de l\'analyse (hors Vitest)', () => {
    const fichier = join(mkdtempSync(join(tmpdir(), 'pilote-')), 'essai.mts');
    writeFileSync(fichier, `import { creerMoteur } from '${resolve('scripts/moteur/stockfish.ts')}';
const m = await creerMoteur();
const l = await m.analyser('${BERGER}', { profondeur: 8, multipv: 1 });
m.terminer();
console.log(JSON.stringify(l));`);
    const r = spawnSync('npx', ['tsx', fichier], { encoding: 'utf8', timeout: 60000 });
    expect(r.stderr).toBe('');
    expect(r.status).toBe(0);
    expect(JSON.parse(r.stdout.trim())).toEqual([{ coup: 'h5f7', score: { mat: 1 } }]);
  }, 60000);

  it('moteur qui quitte au démarrage : rejet', async () => {
    const f = join(mkdtempSync(join(tmpdir(), 'pilote-')), 'quitte.cjs');
    writeFileSync(f, 'module.exports = () => { process.exit(0); };');
    await expect(creerMoteur({ saveur: f })).rejects.toThrow('Stockfish');
  }, 10000);

  it('moteur muet au démarrage : délai dépassé', async () => {
    const f = join(mkdtempSync(join(tmpdir(), 'pilote-')), 'muet.cjs');
    writeFileSync(f, 'module.exports = () => ({ processCommand() {} });');
    await expect(creerMoteur({ saveur: f, delaiDemarrageMs: 300 })).rejects.toThrow("n'a pas répondu");
  }, 10000);
});
