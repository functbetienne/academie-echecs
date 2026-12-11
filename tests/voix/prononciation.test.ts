import { describe, expect, it } from 'vitest';
import { prononcer } from '../../src/voix/prononciation';

describe('prononcer', () => {
  it('lit les coups de pièce', () => {
    expect(prononcer('Le cavalier joue Cf3.')).toBe('Le cavalier joue cavalier f3.');
    expect(prononcer('Puis Tb1 et Re2.')).toBe('Puis tour b1 et roi e2.');
  });

  it('lit les numéros de coup', () => {
    expect(prononcer('Après 3.Cf3, tout va bien.')).toBe('Après trois, cavalier f3, tout va bien.');
    expect(prononcer('1.d4 f5')).toBe('un, d4 f5');
    expect(prononcer('8…Cbd7')).toBe('huit, cavalier b, d7');
  });

  it('lit les prises, échecs et mats', () => {
    expect(prononcer('…Dxd5+ gagne.')).toBe('dame prend d5, échec gagne.');
    expect(prononcer('Dh4# !')).toBe('dame h4, mat !');
    expect(prononcer('4.exd4')).toBe('quatre, e prend d4');
    expect(prononcer('a3xb4 suit')).toBe('a3 prend b4 suit');
    expect(prononcer('Cgxe5')).toBe('cavalier g prend e5');
  });

  it('lit les roques', () => {
    expect(prononcer('Les Blancs jouent O-O.')).toBe('Les Blancs jouent petit roque.');
    expect(prononcer('Puis O-O-O.')).toBe('Puis grand roque.');
  });

  it('retire les annotations collées aux coups, mais pas la ponctuation des phrases', () => {
    expect(prononcer('4.Cxe5? Dg5!')).toBe('quatre, cavalier prend e5 dame g5');
    expect(prononcer('Que fais-tu ?')).toBe('Que fais-tu ?');
  });

  it('lit les trajets de pièces et les diagonales', () => {
    expect(prononcer('Cd2-c4')).toBe('cavalier d2, c4');
    expect(prononcer('la diagonale h5-e8')).toBe('la diagonale h5, e8');
  });

  it('lit les siècles en chiffres romains', () => {
    expect(prononcer('Au XVIIIᵉ siècle')).toBe('Au 18ᵉ siècle');
    expect(prononcer('au XXᵉ')).toBe('au 20ᵉ');
  });

  it('retire les symboles', () => {
    expect(prononcer('★ Répertoire ↻ ▶ ✓ ⚑')).toBe('Répertoire');
  });

  it('ne touche pas aux mots ordinaires', () => {
    const phrase = 'De mémoire, Fischer et Capablanca. Ce coup, Dans ce cas.';
    expect(prononcer(phrase)).toBe(phrase);
  });
});
