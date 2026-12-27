/*
 * npm run publier            → vérifie tout, construit, publie, puis contrôle le site
 * npm run publier -- --essai → la même chose, sans rien publier
 * La version en ligne a son propre dossier : dist, la version locale, n'est pas touché.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { verifier } from '../verifier';
import { controlerSite, fichiersDuProgramme, obstacles, type Reponse } from './controle';
import { lancer } from './lancer';

const SITE = 'https://academie-echecs.pages.dev';
const DOSSIER = 'dist-en-ligne';
const ESSAIS = 12;
const PAUSE_MS = 10_000;

const git = (...args: string[]) => execFileSync('git', ['-c', 'core.quotePath=false', ...args], { encoding: 'utf8' });

const lire = async (chemin: string): Promise<Reponse> => {
  const r = await fetch(SITE + chemin, { cache: 'no-store', signal: AbortSignal.timeout(20_000) });
  return { statut: r.status, type: r.headers.get('content-type') ?? '', corps: await r.text() };
};

async function main() {
  const essai = process.argv.includes('--essai');
  const raisons = obstacles(git('branch', '--show-current').trim(), git('status', '--porcelain'));
  if (raisons.length) {
    const texte = raisons.map((r) => `- ${r}`).join('\n');
    if (!essai) throw new Error(`Rien n’est publié :\n${texte}`);
    console.log(`Une vraie publication serait refusée :\n${texte}\n`);
  }

  await lancer('npm', ['run', 'contenu']);
  await verifier();
  await lancer('npx', ['vite', 'build', '--outDir', DOSSIER, '--emptyOutDir'], { VITE_EN_LIGNE: '1' });

  const page = readFileSync(join(DOSSIER, 'index.html'), 'utf8');
  const chemins = [...fichiersDuProgramme(page), '/contenu/catalogue.json'];
  if (chemins.length < 3) throw new Error('La page construite n’appelle pas son programme et ses styles : rien n’est publié.');
  const attendu = { '/': page, ...Object.fromEntries(chemins.map((c) => [c, readFileSync(join(DOSSIER, c), 'utf8')])) };

  if (essai) {
    console.log(`\nEssai terminé : tout est prêt dans ${DOSSIER}, rien n’est publié.`);
    return;
  }

  await lancer('npx', ['wrangler', 'pages', 'deploy', DOSSIER, '--project-name', 'academie-echecs']);

  // Le site met parfois un moment à servir les nouveaux fichiers : on lui laisse deux minutes.
  let defauts: string[] = [];
  for (let i = 1; i <= ESSAIS; i++) {
    defauts = await controlerSite(lire, attendu);
    if (!defauts.length) {
      console.log(`\nPublié et contrôlé : ${SITE}`);
      if (git('rev-list', 'origin/main..main').trim()) console.log('Il reste à envoyer le code sur GitHub : git push origin main');
      return;
    }
    console.log(`Contrôle ${i} sur ${ESSAIS} : ${defauts.join(' ; ')}`);
    if (i < ESSAIS) await new Promise((r) => setTimeout(r, PAUSE_MS));
  }
  throw new Error(`Publié, mais le site ne répond pas comme prévu :\n${defauts.map((d) => `- ${d}`).join('\n')}`);
}

main().catch((e) => {
  console.error(`\n${e instanceof Error ? e.message : e}`);
  process.exit(1);
});
