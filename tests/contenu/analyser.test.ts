import { describe, expect, it } from 'vitest';
import {
  analyserExamen,
  analyserGlossaire,
  analyserModule,
  ErreurContenu,
} from '../../scripts/contenu/analyser';

const DEPART = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const GLOSSAIRE = new Set(['chaturanga']);

function module(corps: string, entete = 'id: m\ntitre: Test\nordre: 1') {
  return `---\n${entete}\n---\n${corps}`;
}

const EVAL = `# Évaluation\n::: qcm reponse="a"\nQuestion ?\n- [a] Oui\n- [b] Non\n:::\n`;

describe('analyserModule', () => {
  it('analyse les étapes dans l\'ordre et leurs titres', () => {
    const m = analyserModule(module(`# Histoire\nIl était une fois.\n# Théorie\nRègles.\n${EVAL}`), 0, GLOSSAIRE);
    expect(m.etapes.map((e) => e.id)).toEqual(['histoire', 'theorie', 'evaluation']);
    expect(m.etapes[1].titre).toBe('Théorie');
    expect(m).toMatchObject({ id: 'm', titre: 'Test', ordre: 1, niveau: 0 });
  });

  it('rattache la position au bloc texte', () => {
    const m = analyserModule(
      module(`# Théorie\n::: position fen="${DEPART}" fleches="e2e4" cases="e4"\nLe pion avance.\n:::\n${EVAL}`),
      0,
      GLOSSAIRE,
    );
    const bloc = m.etapes[0].blocs[0];
    expect(bloc.type).toBe('texte');
    if (bloc.type !== 'texte') throw new Error();
    expect(bloc.position).toEqual({ fen: DEPART, fleches: ['e2e4'], cases: ['e4'] });
    expect(bloc.html).toContain('Le pion avance.');
  });

  it('analyse un exercice à deux lignes', () => {
    const m = analyserModule(
      module(
        `# Exercices\n::: coup fen="${DEPART}" solution="e2e4 e7e5 g1f3|e2e4 c7c5 g1f3"\nJoue au centre.\n> Indice : le pion du roi.\n:::\n${EVAL}`,
      ),
      0,
      GLOSSAIRE,
    );
    const ex = m.etapes[0].blocs[0];
    if (ex.type !== 'exercice-coup') throw new Error('type ' + ex.type);
    expect(ex.lignes).toEqual([
      ['e2e4', 'e7e5', 'g1f3'],
      ['e2e4', 'c7c5', 'g1f3'],
    ]);
    expect(ex.id).toBe('m/exercices/0');
    expect(ex.consigneHtml).toContain('Joue au centre.');
    expect(ex.indiceHtml).toContain('le pion du roi');
  });

  it('un exercice de coup peut porter un « Pourquoi », séparé de l’indice', () => {
    const m = analyserModule(
      module(
        `# Exercices\n::: coup fen="${DEPART}" solution="e2e4"\nJoue au centre.\n> Indice : le pion du roi.\n> Pourquoi : il libère la dame et le fou.\n:::\n${EVAL}`,
      ),
      0,
      GLOSSAIRE,
    );
    const ex = m.etapes[0].blocs[0];
    if (ex.type !== 'exercice-coup') throw new Error('type ' + ex.type);
    expect(ex.indiceHtml).toContain('le pion du roi');
    expect(ex.indiceHtml).not.toContain('libère');
    expect(ex.explicationHtml).toContain('il libère la dame et le fou');
    expect(ex.explicationHtml).not.toContain('Pourquoi');
  });

  it('« Pourquoi » avant « Indice », ou en double, est refusé', () => {
    const avec = (c: string) => () =>
      analyserModule(module(`# Exercices\n::: coup fen="${DEPART}" solution="e2e4"\nJoue.\n${c}\n:::\n${EVAL}`), 0, GLOSSAIRE);
    expect(avec('> Pourquoi : a.\n> Indice : b.')).toThrow(/Pourquoi/);
    expect(avec('> Pourquoi : a.\n> Pourquoi : b.')).toThrow(/Pourquoi/);
  });

  it('analyse un qcm', () => {
    const m = analyserModule(
      module(`# Évaluation\n::: qcm reponse="b"\nCombien de cases ?\n- [a] 32\n- [b] 64\n- [c] 81\n> Huit fois huit.\n:::\n`),
      0,
      GLOSSAIRE,
    );
    const q = m.etapes[0].blocs[0];
    if (q.type !== 'qcm') throw new Error();
    expect(q.choix.map((c) => c.id)).toEqual(['a', 'b', 'c']);
    expect(q.reponse).toBe('b');
    expect(q.questionHtml).toContain('Combien de cases ?');
    expect(q.explicationHtml).toContain('Huit fois huit.');
    expect(q.id).toBe('m/evaluation/0');
  });

  it('position : les coups « avant » mènent du départ à la FEN, la « suite » se joue après', () => {
    const APRES_E4_E5 = 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 2';
    const m = analyserModule(
      module(`# Théorie\n::: position fen="${APRES_E4_E5}" avant="e2e4 e7e5" suite="g1f3 b8c6"\n1.e4 e5, puis 2.Cf3 Cc6.\n:::\n${EVAL}`),
      0,
      GLOSSAIRE,
    );
    const b = m.etapes[0].blocs[0];
    if (b.type !== 'texte' || !b.position) throw new Error();
    expect(b.position.depart).toBe(DEPART);
    expect(b.position.avant?.map((c) => c.libelle)).toEqual(['1.e4', '1…e5']);
    expect(b.position.avant?.at(-1)?.fenApres.split(' ')[0]).toBe(APRES_E4_E5.split(' ')[0]);
    expect(b.position.suite?.map((c) => [c.uci, c.libelle])).toEqual([['g1f3', '2.Cf3'], ['b8c6', '2…Cc6']]);
  });

  it('position : un départ explicite est accepté', () => {
    const DEP = 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2';
    const FIN = 'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2';
    const m = analyserModule(module(`# Théorie\n::: position fen="${FIN}" depart="${DEP}" avant="g1f3"\nTexte.\n:::\n${EVAL}`), 0, GLOSSAIRE);
    const b = m.etapes[0].blocs[0];
    if (b.type !== 'texte' || !b.position) throw new Error();
    expect(b.position.depart).toBe(DEP);
    expect(b.position.avant?.map((c) => c.libelle)).toEqual(['2.Cf3']);
  });

  it('position : refuse des coups « avant » qui n\'aboutissent pas à la FEN', () => {
    const APRES_E4 = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1';
    expect(() =>
      analyserModule(module(`# Théorie\n::: position fen="${APRES_E4}" avant="d2d4"\nTexte.\n:::\n${EVAL}`), 0, GLOSSAIRE),
    ).toThrow(/n'aboutissent pas/);
  });

  it('position : refuse un coup illégal dans la suite', () => {
    expect(() =>
      analyserModule(module(`# Théorie\n::: position fen="${DEPART}" suite="e2e4 e2e4"\nTexte.\n:::\n${EVAL}`), 0, GLOSSAIRE),
    ).toThrow(ErreurContenu);
  });

  it('analyse une ligne commentée : un commentaire par coup, notation française', () => {
    const m = analyserModule(
      module(
        `# Démonstration\n::: ligne fen="${DEPART}" coups="e2e4 e7e5 g1f3" camp="noirs"\nLa ligne principale.\n- Le pion prend le centre.\n- Les Noirs répondent au [[chaturanga]].\n- Le cavalier attaque e5.\n:::\n${EVAL}`,
      ),
      0,
      GLOSSAIRE,
    );
    const b = m.etapes[0].blocs[0];
    if (b.type !== 'ligne') throw new Error('type ' + b.type);
    expect(b.fen).toBe(DEPART);
    expect(b.orientation).toBe('black');
    expect(b.introHtml).toContain('La ligne principale.');
    expect(b.coups.map((c) => c.libelle)).toEqual(['1.e4', '1…e5', '2.Cf3']);
    expect(b.coups.map((c) => c.uci)).toEqual(['e2e4', 'e7e5', 'g1f3']);
    expect(b.coups[1].html).toContain('data-terme="chaturanga"');
    expect(b.coups[2].fenApres.split(' ')[0]).toBe('rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R');
  });

  it('analyse un exercice de repérage : mode, nombre, camp, coordonnées, zone', () => {
    const m = analyserModule(
      module(`# Exercices\n::: reperage mode="nommer" nombre="12" camp="noirs" coordonnees="non" zone="centre"\nNomme chaque case.\n:::\n${EVAL}`),
      0,
      GLOSSAIRE,
    );
    const b = m.etapes[0].blocs[0];
    if (b.type !== 'reperage') throw new Error('type ' + b.type);
    expect(b).toMatchObject({ id: 'm/exercices/0', mode: 'nommer', nombre: 12, orientation: 'black', coordonnees: false, cases: ['d4', 'd5', 'e4', 'e5'] });
    expect(b.consigneHtml).toContain('Nomme chaque case.');
  });

  it('repérage : valeurs par défaut (cliquer, 10 cases, Blancs, coordonnées visibles, tout l’échiquier)', () => {
    const m = analyserModule(module(`# Exercices\n::: reperage\nTrouve les cases.\n:::\n${EVAL}`), 0, GLOSSAIRE);
    const b = m.etapes[0].blocs[0];
    if (b.type !== 'reperage') throw new Error('type ' + b.type);
    expect(b).toMatchObject({ mode: 'cliquer', nombre: 10, orientation: 'white', coordonnees: true });
    expect(b.cases).toBeUndefined();
  });

  it('refuse un repérage au mode, au nombre ou à la zone inconnus', () => {
    const essai = (attrs: string) => () => analyserModule(module(`# Exercices\n::: reperage ${attrs}\nX\n:::\n${EVAL}`), 0, GLOSSAIRE);
    expect(essai('mode="deviner"')).toThrow(/mode="deviner"/);
    expect(essai('nombre="0"')).toThrow(/nombre/);
    expect(essai('zone="lune"')).toThrow(/zone/);
    expect(essai('coordonnees="peut-etre"')).toThrow(/coordonnees/);
  });

  it('refuse une ligne dont le nombre de commentaires ne correspond pas aux coups', () => {
    expect(() =>
      analyserModule(module(`# Démonstration\n::: ligne fen="${DEPART}" coups="e2e4 e7e5"\n- Un seul.\n:::\n${EVAL}`), 0, GLOSSAIRE),
    ).toThrow(/2 coups, 1 commentaire/);
  });

  it('refuse une ligne avec un coup illégal', () => {
    expect(() =>
      analyserModule(module(`# Démonstration\n::: ligne fen="${DEPART}" coups="e2e5"\n- Faux.\n:::\n${EVAL}`), 0, GLOSSAIRE),
    ).toThrow(ErreurContenu);
  });

  it('refuse un lien de glossaire dans un choix de QCM (un bouton dans un bouton)', () => {
    expect(() =>
      analyserModule(module(`# Évaluation\n::: qcm reponse="a"\nQuestion ?\n- [a] Le [[chaturanga]]\n- [b] Non\n:::\n`), 0, GLOSSAIRE),
    ).toThrow(/choix de QCM/);
  });

  it('lit le drapeau « repertoire » de l’en-tête (ouverture que l’élève peut marquer)', () => {
    expect(analyserModule(module(EVAL, 'id: m\ntitre: Test\nordre: 1\nrepertoire: true'), 2, GLOSSAIRE).repertoire).toBe(true);
    expect(analyserModule(module(EVAL), 2, GLOSSAIRE).repertoire).toBeUndefined();
  });

  it('rend un terme du glossaire cliquable', () => {
    const m = analyserModule(module(`# Histoire\nLe [[chaturanga]] puis [[chaturanga|le jeu indien]].\n${EVAL}`), 0, GLOSSAIRE);
    const b = m.etapes[0].blocs[0];
    if (b.type !== 'texte') throw new Error();
    expect(b.html).toContain('<button class="glossaire" data-terme="chaturanga">chaturanga</button>');
    expect(b.html).toContain('data-terme="chaturanga">le jeu indien</button>');
  });

  it('refuse un terme inconnu', () => {
    expect(() => analyserModule(module(`# Histoire\n[[inconnu]]\n${EVAL}`), 0, GLOSSAIRE)).toThrow(ErreurContenu);
  });

  it('refuse un coup illégal', () => {
    expect(() =>
      analyserModule(module(`# Exercices\n::: coup fen="${DEPART}" solution="e2e5"\nX\n:::\n${EVAL}`), 0, GLOSSAIRE),
    ).toThrow(ErreurContenu);
  });

  it('refuse une lettre de promotion sur un coup ordinaire', () => {
    expect(() =>
      analyserModule(module(`# Exercices\n::: coup fen="${DEPART}" solution="e2e4q"\nX\n:::\n${EVAL}`), 0, GLOSSAIRE),
    ).toThrow(ErreurContenu);
  });

  it('refuse une promotion sans pièce', () => {
    expect(() =>
      analyserModule(module(`# Exercices\n::: coup fen="8/4P3/8/8/8/8/8/k6K w - - 0 1" solution="e7e8"\nX\n:::\n${EVAL}`), 0, GLOSSAIRE),
    ).toThrow(ErreurContenu);
  });

  it('refuse une FEN invalide', () => {
    expect(() =>
      analyserModule(module(`# Théorie\n::: position fen="nimporte quoi"\nX\n:::\n${EVAL}`), 0, GLOSSAIRE),
    ).toThrow(ErreurContenu);
  });

  it('refuse une position où le camp qui n\'a pas le trait est en échec', () => {
    expect(() =>
      analyserModule(module(`# Théorie\n::: position fen="k7/8/1K6/8/8/8/8/7Q w - - 0 1"\nX\n:::\n${EVAL}`), 0, GLOSSAIRE),
    ).toThrow(/roi qui n'a pas le trait/);
  });

  it('refuse un module sans évaluation', () => {
    expect(() => analyserModule(module(`# Théorie\nRègles.\n`), 0, GLOSSAIRE)).toThrow(ErreurContenu);
  });

  it('refuse des étapes dans le désordre', () => {
    expect(() => analyserModule(module(`# Théorie\nA\n# Histoire\nB\n${EVAL}`), 0, GLOSSAIRE)).toThrow(ErreurContenu);
  });

  it('range la section À retenir dans aRetenir', () => {
    const m = analyserModule(
      module(`# Théorie\nTexte.\n${EVAL}# À retenir\n::: position fen="${DEPART}"\nIdée.\n:::\n# Bonus\n::: qcm reponse="a"\nQ\n- [a] x\n- [b] y\n:::\n`),
      0,
      GLOSSAIRE,
    );
    expect(m.aRetenir).toHaveLength(1);
    const b = m.aRetenir[0];
    expect(b.type === 'texte' && b.position?.fen).toBe(DEPART);
    expect(m.etapes.map((e) => e.id)).toEqual(['theorie', 'evaluation']);
    expect(m.bonus).toHaveLength(1);
  });

  it('aRetenir vaut [] sans la section', () => {
    expect(analyserModule(module(EVAL), 0, GLOSSAIRE).aRetenir).toEqual([]);
  });

  it('refuse un exercice dans À retenir', () => {
    expect(() => analyserModule(module(`${EVAL}# À retenir\n::: qcm reponse="a"\nQ\n- [a] x\n- [b] y\n:::\n`), 0, GLOSSAIRE)).toThrow(/À retenir/);
  });

  it("refuse À retenir avant l'évaluation", () => {
    expect(() => analyserModule(module(`# À retenir\nIdée.\n${EVAL}`), 0, GLOSSAIRE)).toThrow(/À retenir/);
  });

  it('refuse À retenir après le Bonus', () => {
    expect(() =>
      analyserModule(module(`${EVAL}# Bonus\n::: qcm reponse="a"\nQ\n- [a] x\n- [b] y\n:::\n# À retenir\nIdée.\n`), 0, GLOSSAIRE),
    ).toThrow(/À retenir/);
  });

  it('range les exercices Bonus à part', () => {
    const m = analyserModule(
      module(`${EVAL}# Bonus\n::: qcm reponse="a"\nQ1\n- [a] x\n- [b] y\n:::\n::: qcm reponse="b"\nQ2\n- [a] x\n- [b] y\n:::\n`),
      0,
      GLOSSAIRE,
    );
    expect(m.bonus.length).toBe(2);
    expect(m.bonus[1].id).toBe('m/bonus/1');
    expect(m.etapes.map((e) => e.id)).toEqual(['evaluation']);
  });

  it('lit la partie d\'application du frontmatter', () => {
    const m = analyserModule(
      module(
        EVAL,
        `id: m\ntitre: Test\nordre: 1\napplication:\n  fen: "${DEPART}"\n  objectif: Installer le cavalier en d5\n  adversaire: classique\n  niveau: 3`,
      ),
      0,
      GLOSSAIRE,
    );
    expect(m.application).toEqual({
      fen: DEPART,
      objectif: 'Installer le cavalier en d5',
      adversaire: 'classique',
      niveau: 3,
    });
  });
});

describe('attributs moteur et eval', () => {
  it('lit l\'évaluation annoncée d\'une position', () => {
    const m = analyserModule(module(`# Théorie\n::: position fen="${DEPART}" eval="+-"\nX\n:::\n${EVAL}`), 0, GLOSSAIRE);
    const b = m.etapes[0].blocs[0];
    if (b.type !== 'texte') throw new Error();
    expect(b.position?.eval).toBe('+-');
  });

  it('refuse une évaluation inconnue', () => {
    expect(() => analyserModule(module(`# Théorie\n::: position fen="${DEPART}" eval="++"\nX\n:::\n${EVAL}`), 0, GLOSSAIRE)).toThrow(
      ErreurContenu,
    );
  });

  it('lit moteur="libre" sur un exercice', () => {
    const m = analyserModule(
      module(`# Exercices\n::: coup fen="${DEPART}" solution="e2e4" moteur="libre"\nX\n:::\n::: coup fen="${DEPART}" solution="d2d4"\nY\n:::\n${EVAL}`),
      0,
      GLOSSAIRE,
    );
    const [a, b] = m.etapes[0].blocs;
    if (a.type !== 'exercice-coup' || b.type !== 'exercice-coup') throw new Error();
    expect(a.moteur).toBe('libre');
    expect(b.moteur).toBeUndefined();
  });

  it('lit moteur="ouverture" sur un exercice', () => {
    const m = analyserModule(module(`# Exercices\n::: coup fen="${DEPART}" solution="e2e4 e7e5 g1f3" moteur="ouverture"\nX\n:::\n${EVAL}`), 0, GLOSSAIRE);
    const [a] = m.etapes[0].blocs;
    if (a.type !== 'exercice-coup') throw new Error();
    expect(a.moteur).toBe('ouverture');
  });

  it('lit moteur="plan" sur un exercice', () => {
    const m = analyserModule(module(`# Exercices\n::: coup fen="${DEPART}" solution="e2e4" moteur="plan"\nX\n:::\n${EVAL}`), 0, GLOSSAIRE);
    const [a] = m.etapes[0].blocs;
    if (a.type !== 'exercice-coup') throw new Error();
    expect(a.moteur).toBe('plan');
  });

  it('refuse une valeur de moteur inconnue', () => {
    expect(() =>
      analyserModule(module(`# Exercices\n::: coup fen="${DEPART}" solution="e2e4" moteur="off"\nX\n:::\n${EVAL}`), 0, GLOSSAIRE),
    ).toThrow(ErreurContenu);
  });
});

describe('analyserExamen', () => {
  it('numérote les exercices de l\'examen', () => {
    const e = analyserExamen(`---\ntitre: Examen\n---\n::: qcm reponse="a"\nQ\n- [a] x\n- [b] y\n:::\n`, 0, GLOSSAIRE);
    expect(e.titre).toBe('Examen');
    const q = e.blocs[0];
    if (q.type !== 'qcm') throw new Error();
    expect(q.id).toBe('examen-0/0');
  });
});

describe('analyserGlossaire', () => {
  it('découpe les termes par titre', () => {
    const g = analyserGlossaire(`## Chaturanga\nAncêtre indien.\n\n## Notation algébrique\nNomme les cases.\n`);
    expect(Object.keys(g)).toEqual(['chaturanga', 'notation-algebrique']);
    expect(g['notation-algebrique'].titre).toBe('Notation algébrique');
    expect(g.chaturanga.html).toContain('Ancêtre indien.');
  });
});
