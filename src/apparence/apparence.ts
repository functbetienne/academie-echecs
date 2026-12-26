/*
 * Apparence de l'échiquier : damiers (couleurs unies ou matières) et finitions des pièces.
 * Tout est dessiné par l'application : aucune image à télécharger.
 */

export interface Damier {
  nom: string;
  clair: string;
  fonce: string;
  /** Texture générée (grain du bois, veines du marbre) ; absente pour une couleur unie. */
  matiere?: 'bois' | 'marbre';
}

export const DAMIERS = {
  brun: { nom: 'Brun classique', clair: '#f0d9b5', fonce: '#b58863' },
  vert: { nom: 'Vert tournoi', clair: '#eeeed2', fonce: '#769656' },
  bleu: { nom: 'Bleu', clair: '#dee3e6', fonce: '#8ca2ad' },
  ardoise: { nom: 'Gris ardoise', clair: '#e4e4df', fonce: '#7d838c' },
  sable: { nom: 'Sable', clair: '#f4e8cb', fonce: '#c8a46b' },
  boisClair: { nom: 'Bois clair', clair: '#ecd0a2', fonce: '#b98250', matiere: 'bois' },
  noyer: { nom: 'Noyer', clair: '#d3a875', fonce: '#7a4b2a', matiere: 'bois' },
  marbre: { nom: 'Marbre', clair: '#efeee9', fonce: '#8e9599', matiere: 'marbre' },
} satisfies Record<string, Damier>;
export type IdDamier = keyof typeof DAMIERS;

interface Teinte {
  /** Remplissage de la pièce. */
  corps: string;
  /** Dégradé facultatif du remplissage (bois). */
  corps2?: string;
  /** Contour. */
  contour: string;
  /** Détails intérieurs (sur les pièces noires). */
  details: string;
}
export interface Finition {
  nom: string;
  blanc: Teinte;
  noir: Teinte;
}

export const FINITIONS = {
  classique: {
    nom: 'Classique',
    blanc: { corps: '#fff', contour: '#000', details: '#000' },
    noir: { corps: '#000', contour: '#000', details: '#ececec' },
  },
  ivoire: {
    nom: 'Ivoire et ébène',
    blanc: { corps: '#f7ecd4', contour: '#3b2c1c', details: '#3b2c1c' },
    noir: { corps: '#2a1f19', contour: '#120c08', details: '#e6d6b8' },
  },
  bois: {
    nom: 'Bois (buis et palissandre)',
    blanc: { corps: '#f3d9a4', corps2: '#d2a463', contour: '#5a3a17', details: '#5a3a17' },
    noir: { corps: '#7a4222', corps2: '#3e1f0e', contour: '#1f0f06', details: '#e8c48c' },
  },
} satisfies Record<string, Finition>;
export type IdFinition = keyof typeof FINITIONS;

export interface Apparence {
  damier: IdDamier;
  pieces: IdFinition;
}
export const APPARENCE_DEFAUT: Apparence = { damier: 'brun', pieces: 'classique' };
export const CLE_APPARENCE = 'academie-apparence';

export function lireApparence(brut: string | null): Apparence {
  try {
    const r = JSON.parse(brut ?? '{}') as Record<string, unknown>;
    return {
      damier: typeof r.damier === 'string' && r.damier in DAMIERS ? (r.damier as IdDamier) : APPARENCE_DEFAUT.damier,
      pieces: typeof r.pieces === 'string' && r.pieces in FINITIONS ? (r.pieces as IdFinition) : APPARENCE_DEFAUT.pieces,
    };
  } catch {
    return { ...APPARENCE_DEFAUT };
  }
}

/** Damier 8×8 en SVG (unité : une case), avec une texture pour les matières. */
export function svgDamier(d: Damier): string {
  const cases: string[] = [];
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if ((x + y) % 2 === 1) cases.push(`<rect x="${x}" y="${y}" width="1" height="1"/>`);
  let texture = '';
  if (d.matiere === 'bois') {
    // Grain : un bruit étiré dans le sens des fibres, assombri par endroits.
    texture =
      '<filter id="t" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.06 1.6" numOctaves="3" seed="7"/>' +
      '<feColorMatrix values="0 0 0 0 0.22  0 0 0 0 0.11  0 0 0 0 0.03  0 0 0 1.6 -0.55"/></filter>' +
      '<rect width="8" height="8" filter="url(#t)" opacity="0.8"/>';
  } else if (d.matiere === 'marbre') {
    // Veines : un bruit turbulent dont on ne garde que les crêtes, en gris.
    texture =
      '<filter id="t" x="0" y="0" width="1" height="1"><feTurbulence type="turbulence" baseFrequency="0.18" numOctaves="5" seed="3"/>' +
      '<feColorMatrix values="0 0 0 0 0.28  0 0 0 0 0.3  0 0 0 0 0.33  -3 0 0 0 1.05"/></filter>' +
      '<rect width="8" height="8" filter="url(#t)" opacity="0.7"/>';
  }
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" shape-rendering="crispEdges">` +
    `<rect width="8" height="8" fill="${d.clair}"/><g fill="${d.fonce}">${cases.join('')}</g>${texture}</svg>`
  );
}

const B64 = /(piece\.\w+\.(white|black) \{\s*background-image: url\('data:image\/svg\+xml;base64,)([^']+)('\))/g;

/** Feuille de style des pièces recolorées (à partir de chessground.cburnett.css) ; vide pour « classique ». */
export function recolorerPieces(cburnett: string, f: Finition): string {
  if (f === FINITIONS.classique) return '';
  const regles: string[] = [];
  for (const m of cburnett.matchAll(B64)) {
    const blanc = m[2] === 'white';
    const t = blanc ? f.blanc : f.noir;
    const remplissage = t.corps2 ? 'url(#g)' : t.corps;
    let svg = atob(m[3]);
    svg = blanc
      ? svg.replaceAll('"#fff"', `"${remplissage}"`).replaceAll('"#000"', `"${t.contour}"`)
      : svg.replaceAll('"#ececec"', `"${t.details}"`).replace(/fill="#000"/g, `fill="${remplissage}"`).replaceAll('"#000"', `"${t.contour}"`);
    // Les éléments sans « fill » prennent le noir par défaut : on le remplace aussi, à la racine.
    svg = svg.replace(/<svg /, `<svg fill="${blanc ? t.contour : remplissage}" `);
    if (t.corps2) {
      const degrade = `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.corps}"/><stop offset="1" stop-color="${t.corps2}"/></linearGradient></defs>`;
      svg = svg.replace(/(<svg[^>]*>)/, `$1${degrade}`);
    }
    regles.push(`.cg-wrap ${m[1].slice(0, m[1].indexOf(' {'))} { background-image: url('data:image/svg+xml;base64,${btoa(svg)}'); }`);
  }
  return regles.join('\n');
}

/** Toute la feuille de style d'une apparence : fond du damier, coordonnées, pièces. */
export function cssApparence(a: Apparence, cburnett: string): string {
  const d = DAMIERS[a.damier];
  const fond = `url("data:image/svg+xml;base64,${btoa(svgDamier(d))}")`;
  return [
    `.echiquier cg-board { background-color: ${d.clair}; background-image: ${fond}; }`,
    // Coordonnées : la couleur opposée à celle de leur case. Les chiffres sont sur la colonne de gauche, les lettres en bas.
    `.echiquier .orientation-white .ranks :nth-child(even), .echiquier .orientation-white .files :nth-child(even), .echiquier .orientation-black .ranks :nth-child(odd), .echiquier .orientation-black .files :nth-child(odd) { color: ${d.fonce}; }`,
    `.echiquier .orientation-white .ranks :nth-child(odd), .echiquier .orientation-white .files :nth-child(odd), .echiquier .orientation-black .ranks :nth-child(even), .echiquier .orientation-black .files :nth-child(even) { color: ${d.clair}; }`,
    recolorerPieces(cburnett, FINITIONS[a.pieces]),
  ].join('\n');
}
