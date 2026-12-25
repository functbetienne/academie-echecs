import { describe, expect, it } from 'vitest';
import { libelleFin, slides } from '../../src/presentation/slides';

describe('slides de présentation', () => {
  it('en ligne : cinq slides, le pseudo en tête, le test de niveau annoncé', () => {
    const s = slides({ enLigne: true, pseudo: 'Ada', testAFaire: true });
    expect(s).toHaveLength(5);
    expect(s[0].etiquette).toBe('Bienvenue, Ada');
    expect(s[0].image).toBe(true);
    expect(s[2].paragraphes.some((p) => p.includes('test de niveau'))).toBe(true);
  });

  it('le dernier bouton mène au test de niveau seulement s’il reste à faire', () => {
    expect(libelleFin({ enLigne: true, testAFaire: true })).toBe('Passer au test de niveau →');
    expect(libelleFin({ enLigne: true, testAFaire: false })).toBe('Commencer →');
  });

  it('en local : ni test de niveau ni testeur', () => {
    const s = slides({ enLigne: false, testAFaire: false });
    expect(s).toHaveLength(5);
    expect(s[0].etiquette).toBe('Bienvenue');
    const texte = JSON.stringify(s).toLowerCase();
    expect(texte).not.toContain('test de niveau');
    expect(texte).not.toContain('testeur');
  });

  it('invite les débutants à commencer par L’échiquier', () => {
    for (const o of [{ enLigne: true, pseudo: 'Ada', testAFaire: true }, { enLigne: false, testAFaire: false }]) {
      expect(slides(o)[2].paragraphes.some((p) => p.includes('L’échiquier') && p.includes('niveau 2'))).toBe(true);
    }
  });

  it('présente un outil pour le long terme, sans première personne, et invite à signaler', () => {
    for (const o of [{ enLigne: true, pseudo: 'Ada', testAFaire: true }, { enLigne: false, testAFaire: false }]) {
      const s = slides(o);
      expect(s[0].paragraphes[0]).toContain('sur le long terme');
      expect(s[4].paragraphes[0]).toContain('fausse, peu claire ou incomplète');
      expect(s[4].paragraphes[0]).toContain('Signaler');
      expect(JSON.stringify(s)).not.toMatch(/(^|[^\p{L}])(je|j’|nous|notre|mes)(?=[^\p{L}]|$)/iu);
    }
  });

  it('le test de niveau est annoncé comme facultatif', () => {
    expect(slides({ enLigne: true, pseudo: 'Ada', testAFaire: true })[2].paragraphes.some((p) => p.includes('test de niveau, facultatif'))).toBe(true);
  });

  it('on écrit « dame », jamais « reine »', () => {
    for (const o of [{ enLigne: true, pseudo: 'Ada', testAFaire: true }, { enLigne: false, testAFaire: false }]) {
      expect(JSON.stringify(slides(o)).toLowerCase()).not.toContain('reine');
    }
  });

  it('« l’Académie » prend une majuscule, comme dans le titre', () => {
    for (const o of [{ enLigne: true, pseudo: 'Ada', testAFaire: true }, { enLigne: false, testAFaire: false }]) {
      expect(JSON.stringify(slides(o))).not.toMatch(/académie/);
    }
  });

  it('la slide 4 mentionne Répétitions dans Mon répertoire', () => {
    const point = slides({ enLigne: false, testAFaire: false })[3].points?.find((p) => p.titre === 'Mon répertoire');
    expect(point?.texte).toContain('Répétitions');
  });
});
