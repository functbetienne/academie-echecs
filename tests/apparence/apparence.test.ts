import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { cssApparence, DAMIERS, FINITIONS, lireApparence, recolorerPieces, svgDamier } from '../../src/apparence/apparence';

const CBURNETT = readFileSync('node_modules/chessground/assets/chessground.cburnett.css', 'utf8');
const svgs = (css: string) => [...css.matchAll(/piece\.(\w+)\.(white|black) \{\s*background-image: url\('data:image\/svg\+xml;base64,([^']+)'/g)].map((m) => ({ piece: m[1], couleur: m[2], svg: atob(m[3]) }));

describe('damiers', () => {
  it('chaque damier dessine ses deux couleurs de cases', () => {
    for (const d of Object.values(DAMIERS)) {
      const s = svgDamier(d);
      expect(s).toContain(d.clair);
      expect(s).toContain(d.fonce);
      expect(s.startsWith('<svg')).toBe(true);
    }
  });
  it('les matières ajoutent une texture, pas les couleurs unies', () => {
    expect(svgDamier(DAMIERS.noyer)).toContain('feTurbulence');
    expect(svgDamier(DAMIERS.marbre)).toContain('feTurbulence');
    expect(svgDamier(DAMIERS.vert)).not.toContain('feTurbulence');
  });
});

describe('pièces', () => {
  it('classique : rien à changer', () => {
    expect(recolorerPieces(CBURNETT, FINITIONS.classique)).toBe('');
  });
  it('les 12 pièces sont recolorées, sans le blanc ni le noir d’origine', () => {
    const r = svgs(recolorerPieces(CBURNETT, FINITIONS.ivoire));
    expect(r).toHaveLength(12);
    for (const p of r) {
      expect(p.svg).not.toMatch(/"#fff"|"#000"|"#ececec"/);
      expect(p.svg).toContain(p.couleur === 'white' ? FINITIONS.ivoire.blanc.corps : FINITIONS.ivoire.noir.corps);
    }
  });
  it('bois : un dégradé dans chaque pièce', () => {
    for (const p of svgs(recolorerPieces(CBURNETT, FINITIONS.bois))) expect(p.svg).toContain('<linearGradient');
  });
});

describe('cssApparence et réglages', () => {
  it('fond du damier, coordonnées et pièces', () => {
    const css = cssApparence({ damier: 'vert', pieces: 'ivoire' }, CBURNETT);
    expect(css).toContain('.echiquier cg-board');
    expect(css).toContain(DAMIERS.vert.fonce);
    expect(css).toContain('piece.pawn.white');
  });
  it('lireApparence : valeurs par défaut pour tout réglage inconnu ou abîmé', () => {
    expect(lireApparence(null)).toEqual({ damier: 'brun', pieces: 'classique' });
    expect(lireApparence('{"damier":"noyer","pieces":"bois"}')).toEqual({ damier: 'noyer', pieces: 'bois' });
    expect(lireApparence('{"damier":"licorne","pieces":3}')).toEqual({ damier: 'brun', pieces: 'classique' });
    expect(lireApparence('pas du json')).toEqual({ damier: 'brun', pieces: 'classique' });
  });
});
