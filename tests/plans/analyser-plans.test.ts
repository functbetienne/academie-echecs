import { describe, expect, it } from 'vitest';
import { analyserPlans } from '../../scripts/contenu/analyser';
import { appliquerCouts, clePlan, verifierPlans } from '../../scripts/moteur/plans';
import type { Ligne } from '../../scripts/moteur/regles';
import type { BlocPlan, Catalogue } from '../../src/contenu/types';

const DEPART = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const source = (o: { module?: string; corps?: string } = {}) => `::: plan module="${o.module ?? 'm1'}" fen="${DEPART}"
${o.corps ?? `- [bon] Occuper le [[centre]]. | e2e4 d2d4
> Première raison.
- [jouable] Jouer sur le flanc. | c2c4
> Deuxième
> raison.
- [non] Avancer le pion g. | g2g4
> Troisième raison.`}
:::
`;
const lire = (s: string) => analyserPlans(s, new Set(['centre']), new Set(['m1']), 'plans.md');

describe('analyse de plans.md', () => {
  it('lit les trois plans, leur valeur, leurs coups et leur raison', () => {
    const [b] = lire(source({ corps: source().split('\n').slice(1, -2).join('\n').replace('[[centre]]', 'centre') }));
    expect(b.id).toBe('plan/m1/0');
    expect(b.moduleId).toBe('m1');
    expect(b.plans.map((p) => [p.id, p.valeur, p.coups, p.html])).toEqual([
      ['a', 'bon', ['e2e4', 'd2d4'], 'Occuper le centre.'],
      ['b', 'jouable', ['c2c4'], 'Jouer sur le flanc.'],
      ['c', 'non', ['g2g4'], 'Avancer le pion g.'],
    ]);
    expect(b.plans[1].pourquoiHtml).toBe('Deuxième\nraison.');
  });
  const corps = (l: string[]) => source({ corps: l.join('\n') });
  const ok = ['- [bon] A. | e2e4', '> r', '- [jouable] B. | c2c4', '> r', '- [non] C. | g2g4', '> r'];
  const avec = (i: number, l: string) => corps(ok.map((x, k) => (k === i ? l : x)));
  it('lit un objectif de partie, facultatif', () => {
    expect(lire(corps(ok))[0].objectif).toBeUndefined();
    const objectif = (l: string) => lire(corps([...ok, l]))[0].objectif;
    expect(objectif('= Ouvrir la colonne g ou h. | sans-pion:gh')).toEqual({ html: 'Ouvrir la colonne g ou h.', but: { type: 'sans-pion', colonnes: 'gh' } });
    expect(objectif('= Créer un pion passé. | passe:abc')!.but).toEqual({ type: 'passe', colonnes: 'abc' });
    expect(objectif('= Tenir d5. | tenir:d5')!.but).toEqual({ type: 'tenir', cases: ['d5'] });
    expect(objectif('= Tenir la colonne. | tenir:T@d*')!.but).toEqual({ type: 'tenir', cases: ['d*'], pieces: 'r' });
    expect(objectif('= Viser le roi. | placer:DC@f3,h5')!.but).toEqual({ type: 'placer', cases: ['f3', 'h5'], pieces: 'qn' });
    for (const faux of ['tenir:z9', 'tenir:**', 'placer:X@d5', 'placer:d5,', 'passe:', 'danser:d5', '']) expect(() => objectif(`= Texte. | ${faux}`)).toThrow(/objectif/);
  });
  it.each([
    ['module inconnu', source({ module: 'm9' }), /module inconnu/],
    ['glossaire dans un choix', source(), /glossaire/],
    ['deux plans seulement', corps(ok.slice(2)), /trois plans/],
    ['aucun bon plan', avec(0, '- [jouable] A. | e2e4'), /au moins un « bon »/],
    ['aucun plan à écarter', avec(4, '- [jouable] C. | g2g4'), /au moins un « non »/],
    ['coup illégal', avec(0, '- [bon] A. | e2e5'), /illégal/],
    ['plan sans coup', avec(0, '- [bon] A.'), /sans coup/],
    ['raison manquante', corps(ok.slice(0, 5)), /raison/],
    ['coup partagé', avec(2, '- [jouable] B. | e2e4'), /deux plans/],
    ['texte hors bloc', `Bonjour\n${source()}`, /hors d'un bloc/],
  ])('refuse : %s', (_, s, message) => expect(() => lire(s)).toThrow(message));
});

describe('vérification des plans', () => {
  const bloc = (): BlocPlan => lire(corps3())[0];
  const corps3 = () => source({ corps: '- [bon] A. | e2e4 d2d4\n> r\n- [jouable] B. | c2c4\n> r\n- [non] C. | g2g4\n> r' });
  const coups = ['e2e4', 'd2d4', 'c2c4', 'g2g4', 'g1f3', 'b1c3', 'a2a3', 'a2a4', 'b2b3', 'b2b4', 'c2c3', 'd2d3', 'e2e3', 'f2f3', 'f2f4', 'g2g3', 'h2h3', 'h2h4', 'b1a3', 'g1h3'];
  const lignes = (o: Record<string, number> = {}): Ligne[] =>
    coups.map((coup) => ({ coup, score: { cp: ({ e2e4: 40, d2d4: 35, c2c4: 0, g2g4: -100, ...o } as Record<string, number>)[coup] ?? 10 } })).sort((a, b) => b.score.cp - a.score.cp);

  it('accepte une position cohérente', () => expect(verifierPlans(bloc(), lignes())).toEqual([]));
  it.each([
    ['bon plan trop faible', { d2d4: -30 }, /d2d4.*0,70/],
    ['aucun coup du bon plan parmi les meilleurs', { e2e4: 40, d2d4: 40, g1f3: 80 }, /0,30/],
    ['plan écarté mais valable', { g2g4: -20 }, /g2g4.*valable/],
  ])('refuse : %s', (_, o, message) => expect(verifierPlans(bloc(), lignes(o)).join(' ')).toMatch(message));
  it('refuse une analyse où des coups légaux manquent', () => {
    expect(verifierPlans(bloc(), lignes().slice(0, 5)).join(' ')).toMatch(/incomplète/);
  });

  it('les coûts viennent du cache ; un mat permis est plafonné', () => {
    const b = bloc();
    const c: Catalogue = { niveaux: [{ numero: 3, titre: '', modules: [], plans: [b] }], glossaire: {} };
    const l = lignes();
    l[l.length - 1] = { coup: 'g2g4', score: { mat: -2 } };
    appliquerCouts(c, { [clePlan(b.fen)]: l });
    expect(b.couts).toMatchObject({ e2e4: 0, d2d4: 5, c2c4: 40, g2g4: 9999 });
    expect(Object.keys(b.couts)).toHaveLength(20);
  });
});
