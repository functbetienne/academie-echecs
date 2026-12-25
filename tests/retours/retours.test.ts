import { describe, expect, it, vi } from 'vitest';
import type { Catalogue } from '../../src/contenu/types';
import { creerEnvoiRetours, creerIdRetour, decrireOu, type Retour } from '../../src/retours/retours';

const catalogue = {
  niveaux: [
    {
      numero: 1,
      titre: 'Les pièces',
      modules: [{ id: 'n1-cavalier', niveau: 1, ordre: 2, titre: 'Le cavalier', etapes: [{ id: 'theorie', titre: 'Théorie', blocs: [] }], bonus: [], aRetenir: [] }],
      examen: { blocs: [] },
    },
  ],
  glossaire: {},
} as unknown as Catalogue;

describe('creerIdRetour', () => {
  it('date locale et suffixe', () => expect(creerIdRetour(new Date(2026, 11, 6, 15, 30, 12), () => 0)).toBe('R-20261206-153012-aaaa'));
  it('format avec le hasard réel', () => expect(creerIdRetour(new Date())).toMatch(/^R-\d{8}-\d{6}-[a-z0-9]{4}$/));
});

describe('decrireOu', () => {
  it('accueil', () => expect(decrireOu(catalogue, { vue: 'carte' })).toBe('Accueil'));
  it('page d’un niveau', () => expect(decrireOu(catalogue, { vue: 'niveau', niveau: 2 })).toBe('Niveau 2'));
  it('jouer', () => expect(decrireOu(catalogue, { vue: 'jouer', partie: 'a-1' })).toBe('Jouer'));
  it('présentation', () => expect(decrireOu(catalogue, { vue: 'presentation' })).toBe('Présentation'));
  it('étape', () => expect(decrireOu(catalogue, { vue: 'etape', moduleId: 'n1-cavalier', etape: 'theorie' })).toBe('Niveau 1 › Le cavalier › Théorie'));
  it('examen', () => expect(decrireOu(catalogue, { vue: 'examen', niveau: 1 })).toBe('Niveau 1 › Examen'));
  it('bonus', () => expect(decrireOu(catalogue, { vue: 'bonus', moduleId: 'n1-cavalier' })).toBe('Niveau 1 › Le cavalier › Exercices +'));
  it('rappel', () => expect(decrireOu(catalogue, { vue: 'rappel', moduleId: 'n1-cavalier' })).toBe('Niveau 1 › Le cavalier › Rappel'));
  it('module inconnu : la route', () => expect(decrireOu(catalogue, { vue: 'bonus', moduleId: 'x' })).toBe('#/bonus/x'));
});

const CLE = 'academie.retours-en-attente';
function fauxCache(initial?: string) {
  const d = new Map<string, string>();
  if (initial !== undefined) d.set(CLE, initial);
  return { getItem: (k: string) => d.get(k) ?? null, setItem: (k: string, v: string) => void d.set(k, v), d };
}
type Rep = number | 'erreur';
function fauxFetch(reps: Rep[]) {
  const envoyes: string[] = [];
  const f = vi.fn(async (url: string, init?: RequestInit) => {
    const r = reps.length > 1 ? reps.shift()! : reps[0];
    if (r === 'erreur') throw new TypeError('réseau');
    expect(url).toBe('/api/retours');
    expect(init?.method).toBe('POST');
    envoyes.push((JSON.parse(init!.body as string) as Retour).id);
    return new Response(null, { status: r });
  });
  return { f: f as unknown as typeof fetch, envoyes };
}
const retour = (id: string): Retour => ({ id, texte: 'x', date: '2026-12-06T15:30:12Z', ou: 'Parcours', route: '#/' });
const enAttente = (c: ReturnType<typeof fauxCache>) => (JSON.parse(c.d.get(CLE) ?? '[]') as Retour[]).map((r) => r.id);

describe('creerEnvoiRetours', () => {
  it('204 : envoyé, file vide', async () => {
    const c = fauxCache(); const { f } = fauxFetch([204]);
    expect(await creerEnvoiRetours({ fetch: f, cache: c }).envoyer(retour('a'))).toBe('envoye');
    expect(enAttente(c)).toEqual([]);
  });
  it('erreur réseau : en attente dans le cache', async () => {
    const c = fauxCache(); const { f } = fauxFetch(['erreur']);
    expect(await creerEnvoiRetours({ fetch: f, cache: c }).envoyer(retour('a'))).toBe('en-attente');
    expect(enAttente(c)).toEqual(['a']);
  });
  it('500 : en attente', async () => {
    const c = fauxCache(); const { f } = fauxFetch([500]);
    expect(await creerEnvoiRetours({ fetch: f, cache: c }).envoyer(retour('a'))).toBe('en-attente');
    expect(enAttente(c)).toEqual(['a']);
  });
  it('400 : retiré de la file, pour ne rien bloquer', async () => {
    const c = fauxCache(); const { f } = fauxFetch([400]);
    await creerEnvoiRetours({ fetch: f, cache: c }).envoyer(retour('a'));
    expect(enAttente(c)).toEqual([]);
  });
  it('401, 429 et 503 : gardé en file pour plus tard', async () => {
    for (const code of [401, 429, 503]) {
      const c = fauxCache(); const { f } = fauxFetch([code]);
      expect(await creerEnvoiRetours({ fetch: f, cache: c }).envoyer(retour('a'))).toBe('en-attente');
      expect(enAttente(c)).toEqual(['a']);
    }
  });
  it('renvoyerEnAttente : dans l’ordre, puis file vide', async () => {
    const c = fauxCache(JSON.stringify([retour('a'), retour('b')])); const { f, envoyes } = fauxFetch([204]);
    await creerEnvoiRetours({ fetch: f, cache: c }).renvoyerEnAttente();
    expect(envoyes).toEqual(['a', 'b']);
    expect(enAttente(c)).toEqual([]);
  });
  it('un envoi réussi après un échec envoie aussi l’ancien', async () => {
    const c = fauxCache(); const { f, envoyes } = fauxFetch(['erreur', 204]);
    const e = creerEnvoiRetours({ fetch: f, cache: c });
    await e.envoyer(retour('a'));
    expect(await e.envoyer(retour('b'))).toBe('envoye');
    expect(envoyes).toEqual(['a', 'b']);
    expect(enAttente(c)).toEqual([]);
  });
  it('jamais deux fois le même identifiant dans la file', async () => {
    const c = fauxCache(); const { f } = fauxFetch(['erreur']);
    const e = creerEnvoiRetours({ fetch: f, cache: c });
    await e.envoyer(retour('a'));
    await e.envoyer(retour('a'));
    expect(enAttente(c)).toEqual(['a']);
  });
  it('cache illisible : traité comme vide', async () => {
    const c = fauxCache('{cassé'); const { f, envoyes } = fauxFetch([204]);
    expect(await creerEnvoiRetours({ fetch: f, cache: c }).envoyer(retour('a'))).toBe('envoye');
    expect(envoyes).toEqual(['a']);
  });
});
