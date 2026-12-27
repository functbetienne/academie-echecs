/*
 * Contrôles de `npm run publier` : ce qui empêche de publier, et ce que le site doit servir ensuite.
 */
export interface Reponse {
  statut: number;
  type: string;
  corps: string;
}

/** Ce qui part en ligne ou le vérifie : modifié sans être enregistré, il bloque la publication. */
const DU_SITE = /^(src|functions|public|contenu|scripts|tests|tests_serveur)\/|^(package(-lock)?\.json|index\.html|serveur\.py|wrangler\.toml|(vite\.config|tsconfig)[^/]*)$/;

/** Raisons de ne pas publier. etat : sortie de `git status --porcelain`. */
export function obstacles(branche: string, etat: string): string[] {
  const raisons: string[] = [];
  if (branche !== 'main') raisons.push(`tu es sur la branche « ${branche} », pas sur main`);
  const fichiers = etat
    .split('\n')
    .filter(Boolean)
    .flatMap((l) => l.slice(3).split(' -> '))
    .map((f) => f.replace(/^"|"$/g, ''))
    .filter((f) => DU_SITE.test(f));
  if (fichiers.length) raisons.push(`des fichiers du site ne sont pas enregistrés dans git : ${fichiers.join(', ')}`);
  return raisons;
}

/** Programme et styles demandés par la page d'accueil. */
export const fichiersDuProgramme = (page: string): string[] =>
  [...page.matchAll(/(?:src|href)="\.?(\/assets\/[^"]+\.(?:js|css))"/g)].map((m) => m[1]);

const TYPES: [RegExp, RegExp][] = [
  [/\.js$/, /javascript/],
  [/\.css$/, /css/],
  [/\.json$/, /json/],
  [/^\/$/, /html/],
];

/** Compare le site à ce qui vient d'être construit ; renvoie les défauts, aucun si tout va bien. */
export async function controlerSite(lire: (chemin: string) => Promise<Reponse>, attendu: Record<string, string>): Promise<string[]> {
  const defaut = async (chemin: string, juger: (r: Reponse) => string | null) => {
    try {
      const d = juger(await lire(chemin));
      return d && `${chemin} : ${d}`;
    } catch (e) {
      return `${chemin} : pas de réponse (${e instanceof Error ? e.message : e})`;
    }
  };
  const resultats = await Promise.all([
    ...Object.entries(attendu).map(([chemin, corps]) =>
      defaut(chemin, (r) => {
        if (r.statut !== 200) return `réponse ${r.statut}`;
        if (!TYPES.find(([c]) => c.test(chemin))?.[1].test(r.type)) return `mauvais type de fichier (${r.type})`;
        const pareil = chemin === '/' ? `${fichiersDuProgramme(r.corps)}` === `${fichiersDuProgramme(corps)}` : r.corps === corps;
        return pareil ? null : 'ce n’est pas la version publiée';
      }),
    ),
    // Sans pseudo, l'API doit refuser : c'est la preuve qu'elle répond.
    defaut('/api/progression', (r) => (r.statut === 401 ? null : `réponse ${r.statut} au lieu de 401`)),
  ]);
  return resultats.filter((d): d is string => !!d);
}
