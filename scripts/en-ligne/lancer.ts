import { spawn } from 'node:child_process';

/** Lance un programme en basse priorité, sa sortie à l'écran ; échoue s'il échoue. */
export const lancer = (commande: string, args: string[], env: Record<string, string> = {}): Promise<void> =>
  new Promise((ok, ko) => {
    const p = spawn('nice', ['-n', '15', commande, ...args], { stdio: 'inherit', env: { ...process.env, ...env } });
    p.on('error', ko);
    p.on('exit', (code) => (code === 0 ? ok() : ko(new Error(`Échec : ${commande} ${args.join(' ')}`))));
  });
