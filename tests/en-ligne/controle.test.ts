import { describe, expect, it } from 'vitest';
import { controlerSite, fichiersDuProgramme, obstacles, type Reponse } from '../../scripts/en-ligne/controle';

const PAGE = '<script type="module" src="./assets/index-AAA.js"></script><link rel="stylesheet" href="./assets/index-BBB.css">';
const js = (corps = 'programme'): Reponse => ({ statut: 200, type: 'application/javascript', corps });
const site = (autres: Record<string, Reponse> = {}) => {
  const pages: Record<string, Reponse> = {
    '/': { statut: 200, type: 'text/html; charset=utf-8', corps: PAGE },
    '/assets/index-AAA.js': js(),
    '/assets/index-BBB.css': { statut: 200, type: 'text/css; charset=utf-8', corps: 'style' },
    '/contenu/catalogue.json': { statut: 200, type: 'application/json', corps: '{}' },
    '/api/progression': { statut: 401, type: 'application/json', corps: '{}' },
    ...autres,
  };
  return async (chemin: string) => pages[chemin] ?? { statut: 404, type: '', corps: '' };
};
const ATTENDU = { '/': PAGE, '/assets/index-AAA.js': 'programme', '/assets/index-BBB.css': 'style', '/contenu/catalogue.json': '{}' };

describe('contrôle du site après publication', () => {
  it('lit dans la page les fichiers du programme', () => {
    expect(fichiersDuProgramme(PAGE)).toEqual(['/assets/index-AAA.js', '/assets/index-BBB.css']);
  });
  it('ne trouve rien à redire à un site complet', async () => {
    expect(await controlerSite(site(), ATTENDU)).toEqual([]);
  });
  it('voit une page HTML servie à la place du programme', async () => {
    const r = await controlerSite(site({ '/assets/index-AAA.js': { statut: 200, type: 'text/html; charset=utf-8', corps: PAGE } }), ATTENDU);
    expect(r).toHaveLength(1);
    expect(r[0]).toContain('/assets/index-AAA.js');
  });
  it('voit une ancienne version, une API muette et une panne de réseau', async () => {
    expect(await controlerSite(site({ '/': { statut: 200, type: 'text/html', corps: 'ancienne' } }), ATTENDU)).toHaveLength(1);
    expect(await controlerSite(site({ '/api/progression': { statut: 200, type: 'text/html', corps: PAGE } }), ATTENDU)).toHaveLength(1);
    const panne = async () => { throw new Error('réseau'); };
    expect(await controlerSite(panne, ATTENDU)).toHaveLength(5);
  });
});

describe('ce qui empêche de publier', () => {
  it('laisse passer main sans modification, malgré les fichiers personnels', () => {
    expect(obstacles('main', ' M .claude/launch.json\n?? x.txt\n?? "Raphael_(1483).jpg"\n')).toEqual([]);
  });
  it('refuse une autre branche et tout fichier du site modifié ou jamais enregistré', () => {
    expect(obstacles('essai', '')).toHaveLength(1);
    expect(obstacles('main', ' M src/main.ts\n')[0]).toContain('src/main.ts');
    expect(obstacles('main', '?? public/images/a.png\n')).toHaveLength(1);
    expect(obstacles('main', 'M  package.json\n')).toHaveLength(1);
    expect(obstacles('main', 'R  src/a.ts -> docs/a.ts\n')).toHaveLength(1);
  });
});
