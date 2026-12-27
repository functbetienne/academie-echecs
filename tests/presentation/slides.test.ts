import { describe, expect, it } from 'vitest';
import { libelleFin, slides } from '../../src/presentation/slides';

describe('slides de présentation', () => {
  it('en ligne : cinq slides, le pseudo en tête, le test annoncé', () => {
    const s = slides({ enLigne: true, pseudo: 'Ada', departAFaire: true });
    expect(s).toHaveLength(5);
    expect(s[0].etiquette).toBe('Bienvenue, Ada');
    expect(s[0].image).toBe(true);
    expect(s[2].paragraphes.some((p) => p.includes('test court'))).toBe(true);
  });

  it('le dernier bouton mène aux portes tant que le départ n’est pas choisi', () => {
    expect(libelleFin({ enLigne: true, departAFaire: true })).toBe('Choisir mon départ →');
    expect(libelleFin({ enLigne: true, departAFaire: false })).toBe('Commencer →');
  });

  it('départ déjà choisi : ni test ni testeur', () => {
    const s = slides({ enLigne: false, departAFaire: false });
    expect(s).toHaveLength(5);
    expect(s[0].etiquette).toBe('Bienvenue');
    const texte = JSON.stringify(s).toLowerCase();
    expect(texte).not.toContain('test court');
    expect(texte).not.toContain('testeur');
  });

  it('invite les débutants à commencer par L’échiquier', () => {
    for (const o of [{ enLigne: true, pseudo: 'Ada', departAFaire: true }, { enLigne: false, departAFaire: false }]) {
      expect(slides(o)[2].paragraphes.some((p) => p.includes('L’échiquier') && p.includes('niveau 2'))).toBe(true);
    }
  });

  it('présente un outil pour le long terme, sans première personne, et invite à signaler', () => {
    for (const o of [{ enLigne: true, pseudo: 'Ada', departAFaire: true }, { enLigne: false, departAFaire: false }]) {
      const s = slides(o);
      expect(s[0].paragraphes[0]).toContain('sur le long terme');
      expect(s[4].paragraphes[0]).toContain('fausse, peu claire ou incomplète');
      expect(s[4].paragraphes[0]).toContain('Signaler');
      expect(JSON.stringify(s)).not.toMatch(/(^|[^\p{L}])(je|j’|nous|notre|mes)(?=[^\p{L}]|$)/iu);
    }
  });

  it('le test est annoncé comme facultatif', () => {
    expect(slides({ enLigne: true, pseudo: 'Ada', departAFaire: true })[2].paragraphes.some((p) => p.includes('test court, facultatif'))).toBe(true);
  });

  it('on écrit « dame », jamais « reine »', () => {
    for (const o of [{ enLigne: true, pseudo: 'Ada', departAFaire: true }, { enLigne: false, departAFaire: false }]) {
      expect(JSON.stringify(slides(o)).toLowerCase()).not.toContain('reine');
    }
  });

  it('« l’Académie » prend une majuscule, comme dans le titre', () => {
    for (const o of [{ enLigne: true, pseudo: 'Ada', departAFaire: true }, { enLigne: false, departAFaire: false }]) {
      expect(JSON.stringify(slides(o))).not.toMatch(/académie/);
    }
  });

  it('la slide 4 mentionne Répétitions dans Mon répertoire', () => {
    const point = slides({ enLigne: false, departAFaire: false })[3].points?.find((p) => p.titre === 'Mon répertoire');
    expect(point?.texte).toContain('Répétitions');
  });
});
