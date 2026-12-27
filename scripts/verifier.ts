/*
 * npm run verifier : types, tests de l'application et tests du serveur. Deux programmes à la fois au plus.
 */
import { lancer } from './en-ligne/lancer';

export async function verifier(): Promise<void> {
  const application = async () => {
    await lancer('npx', ['tsc', '--noEmit']);
    await lancer('npx', ['tsc', '--noEmit', '-p', 'functions']);
    await lancer('npx', ['vitest', 'run', '--maxWorkers=1', '--reporter=dot']);
  };
  // Les deux vont au bout : on veut voir tous les échecs, pas seulement le premier.
  const r = await Promise.allSettled([application(), lancer('python3', ['-m', 'unittest', 'discover', '-s', 'tests_serveur'])]);
  const echecs = r.flatMap((x) => (x.status === 'rejected' ? [(x.reason as Error).message] : []));
  if (echecs.length) throw new Error(echecs.join('\n'));
}

if (process.argv[1] === import.meta.filename)
  verifier().then(
    () => console.log('\nTout est vérifié.'),
    (e: Error) => {
      console.error(`\n${e.message}`);
      process.exit(1);
    },
  );
