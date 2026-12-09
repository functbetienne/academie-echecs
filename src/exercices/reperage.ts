/** Exercices de repérage : apprendre par cœur le nom et la couleur des 64 cases. */

const COLONNES = 'abcdefgh';

export const TOUTES_CASES: string[] = [...COLONNES].flatMap((c) => [1, 2, 3, 4, 5, 6, 7, 8].map((r) => `${c}${r}`));

export type ModeReperage = 'cliquer' | 'nommer' | 'couleur';

/** a1 est foncée, h1 claire : « blanche à droite ». */
export function couleurCase(c: string): 'claire' | 'foncee' {
  return (COLONNES.indexOf(c[0]) + Number(c[1])) % 2 === 1 ? 'foncee' : 'claire';
}

/** Zones nommées des blocs « ::: reperage zone=… » : tout, centre, aile-roi, aile-dame, colonne-x, rangee-n. */
export function casesDeZone(zone: string): string[] {
  if (zone === 'tout') return [...TOUTES_CASES];
  if (zone === 'centre') return ['d4', 'd5', 'e4', 'e5'];
  if (zone === 'aile-roi') return TOUTES_CASES.filter((c) => 'efgh'.includes(c[0]));
  if (zone === 'aile-dame') return TOUTES_CASES.filter((c) => 'abcd'.includes(c[0]));
  const colonne = /^colonne-([a-h])$/.exec(zone);
  if (colonne) return TOUTES_CASES.filter((c) => c[0] === colonne[1]);
  const rangee = /^rangee-([1-8])$/.exec(zone);
  if (rangee) return TOUTES_CASES.filter((c) => c[1] === rangee[1]);
  throw new Error(`zone de repérage inconnue : ${zone}`);
}

/** n cases tirées dans `parmi` : sans répétition tant que possible, jamais deux fois de suite la même. */
export function tirerCases(n: number, hasard: () => number, parmi: string[] = TOUTES_CASES): string[] {
  const resultat: string[] = [];
  let sac: string[] = [];
  while (resultat.length < n) {
    if (!sac.length) sac = [...parmi];
    let k = Math.floor(hasard() * sac.length);
    if (sac.length > 1 && sac[k] === resultat.at(-1)) k = (k + 1) % sac.length;
    resultat.push(sac.splice(k, 1)[0]);
  }
  return resultat;
}

const existe = (c: string | undefined): c is string => !!c && TOUTES_CASES.includes(c);

/**
 * Quatre noms de case pour « Quelle est la case surlignée ? » : la bonne réponse, la case lue depuis
 * le camp d'en face, la colonne et la rangée inversées, puis des voisines pour compléter. Ordre mélangé.
 */
export function choixPourNommer(cible: string, hasard: () => number): string[] {
  const f = COLONNES.indexOf(cible[0]);
  const r = Number(cible[1]);
  const miroir = `${COLONNES[7 - f]}${9 - r}`;
  const inversee = `${COLONNES[r - 1]}${f + 1}`;
  const voisines = [
    `${cible[0]}${r + 1}`,
    `${cible[0]}${r - 1}`,
    `${COLONNES[f + 1] ?? ''}${r}`,
    `${COLONNES[f - 1] ?? ''}${r}`,
    `${COLONNES[f + 1] ?? ''}${r + 1}`,
    `${COLONNES[f - 1] ?? ''}${r - 1}`,
  ];
  const choix: string[] = [cible];
  for (const c of [miroir, inversee, ...voisines]) if (existe(c) && !choix.includes(c) && choix.length < 4) choix.push(c);
  // Mélange de Fisher-Yates.
  for (let k = choix.length - 1; k > 0; k--) {
    const j = Math.floor(hasard() * (k + 1));
    [choix[k], choix[j]] = [choix[j], choix[k]];
  }
  return choix;
}

/** Une série est réussie avec au plus une erreur. */
export function reperageReussi(erreurs: number): boolean {
  return erreurs <= 1;
}
