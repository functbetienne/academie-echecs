/**
 * Analyse du contenu de l'Académie (Markdown enrichi → objets typés).
 *
 * SYNTAXE D'UN MODULE (contenu/niveau-N/XX-nom.md)
 *
 *   ---
 *   id: n0-echiquier          identifiant stable (sert de clé de progression)
 *   titre: L'échiquier
 *   ordre: 1                  position dans le niveau
 *   repertoire: true          facultatif : ouverture que l'élève peut mettre dans son répertoire
 *   application:              facultatif : partie d'application
 *     fen: "…"
 *     objectif: Gagner
 *     adversaire: classique
 *     niveau: 3
 *   ---
 *   # Histoire                ouvre une étape. Titres reconnus, dans cet ordre :
 *                             Histoire, Théorie, Démonstration, Exercices, Pièges,
 *                             Limites, Évaluation (obligatoire, dernière), puis
 *                             « À retenir » (fiche de rappel : 3 à 5 positions, aucun
 *                             exercice ; montrée au début du module suivant), puis
 *                             « Bonus » (exercices supplémentaires, facultatif).
 *   Texte Markdown libre.     → bloc texte
 *
 *   ::: position fen="…" fleches="e2e4,g1f3" cases="e4,d5" eval="+-"
 *   Texte associé : l'échiquier affiche cette position pendant sa lecture.
 *   eval (facultatif, obligatoire si le texte évalue la position) : = += =+ +- -+ #,
 *   du point de vue des Blancs, vérifié par Stockfish.
 *   avant="e2e4 e7e5" (facultatif) : coups UCI cités par le texte, joués lentement depuis
 *   depart="…" (facultatif, position initiale par défaut) ; ils doivent aboutir à fen.
 *   suite="g1f3 b8c6" (facultatif) : coups UCI cités après la position, joués sur demande.
 *   :::
 *
 *   ::: coup fen="…" solution="e2e4 e7e5 g1f3|e2e4 c7c5 g1f3"
 *   Consigne. Les coups impairs sont ceux de l'élève, les pairs ceux de l'app ;
 *   « | » sépare les lignes acceptées. Chaque coup de l'élève est vérifié par
 *   Stockfish (meilleur coup et seul bon coup), sauf avec moteur="libre"
 *   (exercice de notation, sans enjeu de calcul), et avec moteur="ouverture" :
 *   ligne d'ouverture, chaque coup de l'élève doit seulement être sain (≤ 0,60 pion
 *   du meilleur) ; les coups de l'app ne sont pas vérifiés. Avec moteur="plan" :
 *   exercice de stratégie, la consigne nomme l'idée du coup ; même règle de
 *   solidité (≤ 0,60 pion du meilleur), sans exigence d'unicité.
 *   > Indice : texte de l'indice
 *   > Pourquoi : explication affichée après la réponse (facultative)
 *   :::
 *
 *   ::: ligne fen="…" coups="e2e4 e7e5 g1f3" camp="noirs"   (camp facultatif : orientation)
 *   Introduction facultative.
 *   - Commentaire du premier coup (un tiret par coup, dans l'ordre).
 *   - Commentaire du deuxième coup.
 *   :::
 *   L'élève parcourt la ligne coup par coup ; la notation (1.e4, 1…e5, 2.Cf3) est calculée.
 *
 *   ::: qcm reponse="b" fen="…"      (fen facultatif)
 *   Question ?
 *   - [a] premier choix
 *   - [b] second choix
 *   > Explication affichée après la réponse.
 *   :::
 *
 *   [[terme]] ou [[terme|texte affiché]] : mot cliquable vers le glossaire.
 *
 * SYNTAXE D'UN EXAMEN (contenu/niveau-N/examen.md) : frontmatter « titre », puis
 * des blocs comme ci-dessus, sans titres d'étapes.
 *
 * SYNTAXE DES PLANS (contenu/niveau-N/plans.md, « Que jouerais-tu ? ») : des blocs, sans frontmatter.
 *
 *   ::: plan module="n3-avant-poste" fen="…"
 *   - [bon] Énoncé du plan. | c3d5 d1d5
 *   > Pourquoi, affiché après la réponse.
 *   - [jouable] Un autre plan valable, accepté aussi. | d1d3
 *   > Pourquoi.
 *   - [non] Un plan qui ne convient pas ici. | e3a7
 *   > Pourquoi.
 *   = Objectif de « Joue ce plan » (facultatif). | tenir:d5   (ou placer:D@f3,h5, tenir:T@d*, sans-pion:gh, passe:abcd)
 *   :::
 *   Trois plans ; après « | », les coups UCI qui lancent le plan (le premier est montré par « Voir la réponse »). Stockfish vérifie : bon et
 *   jouable à 0,60 pion au plus du meilleur coup (dont un coup de chaque bon plan à 0,30), non au-delà.
 *
 * SYNTAXE DU GLOSSAIRE (contenu/glossaire.md) : « ## Terme » puis sa définition.
 * La clé d'un terme est son titre sans accents, en minuscules, espaces → tirets.
 */
import { Chess } from 'chess.js';
import { detecterThemes } from '../../src/contenu/themes';
import MarkdownIt from 'markdown-it';
import { parse as parseYaml } from 'yaml';
import {
  ORDRE_ETAPES,
  TITRES_ETAPES,
  type Application,
  type ButTheme,
  type ObjectifTheme,
  type Bloc,
  type BlocExercice,
  type BlocPlan,
  type PlanPropose,
  type ValeurPlan,
  type Catalogue,
  type CoupNote,
  type Etape,
  type Eval,
  EVALS,
  type Examen,
  type IdEtape,
  type Module,
  type Position,
  estExercice,
} from '../../src/contenu/types';
import { casesDeZone } from '../../src/exercices/reperage';

export class ErreurContenu extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ErreurContenu';
  }
}

const md = new MarkdownIt({ html: false, linkify: false, typographer: true });

export function slug(texte: string): string {
  return texte
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function echapper(t: string): string {
  return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

interface Contexte {
  glossaire: Set<string>;
  source: string;
}

/** Rend du Markdown en HTML en transformant [[terme]] en boutons de glossaire. */
function rendre(texte: string, ctx: Contexte, enLigne = false): string {
  const termes: string[] = [];
  const prepare = texte.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, terme: string, affiche?: string) => {
    const cle = slug(terme);
    if (!ctx.glossaire.has(cle)) throw new ErreurContenu(`${ctx.source} : terme inconnu du glossaire « ${terme} »`);
    termes.push(`<button class="glossaire" data-terme="${cle}">${echapper((affiche ?? terme).trim())}</button>`);
    return `\uE000${termes.length - 1}\uE000`;
  });
  const html = enLigne ? md.renderInline(prepare) : md.render(prepare);
  return html.replace(/\uE000(\d+)\uE000/g, (_, i: string) => termes[Number(i)]);
}

function lireAttributs(ligne: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  for (const m of ligne.matchAll(/(\w+)="([^"]*)"/g)) attrs[m[1]] = m[2];
  return attrs;
}

function verifierFen(fen: string, ctx: Contexte): Chess {
  let jeu: Chess;
  try {
    jeu = new Chess(fen);
  } catch (e) {
    throw new ErreurContenu(`${ctx.source} : FEN invalide « ${fen} » (${(e as Error).message})`);
  }
  // chess.js accepte une position où le roi qui n'a pas le trait est en échec ; elle est impossible (et Stockfish la refuse).
  const trait = jeu.turn();
  const autre = trait === 'w' ? 'b' : 'w';
  const roi = jeu.findPiece({ type: 'k', color: autre })[0];
  if (roi && jeu.isAttacked(roi, trait))
    throw new ErreurContenu(`${ctx.source} : FEN impossible « ${fen} » (le roi qui n'a pas le trait est en échec)`);
  return jeu;
}

function lirePosition(attrs: Record<string, string>, ctx: Contexte): Position {
  verifierFen(attrs.fen, ctx);
  const position: Position = { fen: attrs.fen };
  const liste = (v?: string) => (v ? v.split(',').map((s) => s.trim()).filter(Boolean) : undefined);
  const fleches = liste(attrs.fleches);
  const cases = liste(attrs.cases);
  if (fleches) position.fleches = fleches;
  if (cases) position.cases = cases;
  if (attrs.eval !== undefined) {
    if (!(EVALS as string[]).includes(attrs.eval))
      throw new ErreurContenu(`${ctx.source} : évaluation inconnue « ${attrs.eval} » (attendu : ${EVALS.join(' ')})`);
    position.eval = attrs.eval as Eval;
  }
  if (attrs.depart !== undefined && !attrs.avant)
    throw new ErreurContenu(`${ctx.source} : depart sans coups « avant »`);
  if (attrs.avant) {
    const depart = attrs.depart ?? FEN_INITIALE;
    const uci = attrs.avant.trim().split(/\s+/);
    verifierLigne(depart, uci, ctx);
    const avant = noterCoups(depart, uci);
    // Placement, trait et roques : la prise en passant et les compteurs peuvent différer d'une FEN écrite à la main.
    const cle = (f: string) => f.split(' ').slice(0, 3).join(' ');
    if (cle(avant.at(-1)!.fenApres) !== cle(attrs.fen))
      throw new ErreurContenu(`${ctx.source} : les coups « ${attrs.avant} » n'aboutissent pas à la position « ${attrs.fen} »`);
    position.depart = depart;
    position.avant = avant;
  }
  if (attrs.suite) {
    const uci = attrs.suite.trim().split(/\s+/);
    verifierLigne(attrs.fen, uci, ctx);
    position.suite = noterCoups(attrs.fen, uci);
  }
  return position;
}

const FEN_INITIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

/** Joue des coups UCI déjà vérifiés et les note en français, numérotés comme dans une partie. */
function noterCoups(fen: string, uci: string[]): CoupNote[] {
  const jeu = new Chess(fen);
  return uci.map((u) => {
    const trait = jeu.turn();
    const numero = jeu.moveNumber();
    const joue = jeu.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
    return { uci: u, libelle: `${numero}${trait === 'w' ? '.' : '…'}${sanFrancais(joue.san)}`, fenApres: jeu.fen() };
  });
}

const LETTRES_FR: Record<string, string> = { K: 'R', Q: 'D', R: 'T', B: 'F', N: 'C' };
/** Notation algébrique anglaise → française (pièces et promotions). */
export function sanFrancais(san: string): string {
  return san.replace(/[KQRBN]/g, (l) => LETTRES_FR[l]);
}

function analyserLigne(attrs: Record<string, string>, corps: string[], ctx: Contexte): Bloc {
  if (!attrs.fen || !attrs.coups) throw new ErreurContenu(`${ctx.source} : bloc ligne sans fen ou coups`);
  const uci = attrs.coups.trim().split(/\s+/);
  verifierLigne(attrs.fen, uci, ctx);
  const intro: string[] = [];
  const commentaires: string[] = [];
  for (const l of corps) {
    const c = l.match(/^\s*-\s+(.*)$/);
    if (c) commentaires.push(c[1].trim());
    else if (commentaires.length && l.trim()) commentaires[commentaires.length - 1] += ' ' + l.trim();
    else intro.push(l);
  }
  if (commentaires.length !== uci.length)
    throw new ErreurContenu(`${ctx.source} : ligne « ${attrs.coups} » : ${uci.length} coups, ${commentaires.length} commentaire(s)`);
  if (attrs.camp !== undefined && attrs.camp !== 'blancs' && attrs.camp !== 'noirs')
    throw new ErreurContenu(`${ctx.source} : camp="${attrs.camp}" inconnu (valeurs : blancs, noirs)`);
  const coups = noterCoups(attrs.fen, uci).map((c, i) => ({ ...c, html: rendre(commentaires[i], ctx, true) }));
  return {
    type: 'ligne',
    fen: attrs.fen,
    orientation: attrs.camp === 'noirs' ? 'black' : 'white',
    introHtml: rendre(intro.join('\n').trim(), ctx),
    coups,
  };
}

function verifierLigne(fen: string, ligne: string[], ctx: Contexte): void {
  const jeu = verifierFen(fen, ctx);
  for (const uci of ligne) {
    let joue: { from: string; to: string; promotion?: string } | null = null;
    try {
      joue = jeu.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
    } catch {
      joue = null;
    }
    // chess.js ignore une lettre de promotion superflue : on compare le coup normalisé.
    if (!joue || joue.from + joue.to + (joue.promotion ?? '') !== uci)
      throw new ErreurContenu(`${ctx.source} : coup illégal « ${uci} » dans la ligne « ${ligne.join(' ')} »`);
  }
}

/** Sépare le corps d'un bloc en lignes ordinaires, choix « - [x] » et citations « > ». */
function separerCorps(lignes: string[]) {
  const texte: string[] = [];
  const choix: { id: string; texte: string }[] = [];
  const citations: string[] = [];
  for (const l of lignes) {
    const c = l.match(/^\s*-\s*\[(\w+)\]\s*(.*)$/);
    if (c) choix.push({ id: c[1], texte: c[2] });
    else if (/^\s*>/.test(l)) citations.push(l.replace(/^\s*>\s?/, ''));
    else texte.push(l);
  }
  return { texte: texte.join('\n').trim(), choix, citations: citations.join('\n').trim() };
}

/** ::: reperage mode="cliquer|nommer|couleur" nombre="10" camp="blancs|noirs" coordonnees="oui|non" zone="tout|centre|…" */
function analyserReperage(attrs: Record<string, string>, texte: string, id: string, ctx: Contexte): Bloc {
  const mode = attrs.mode ?? 'cliquer';
  if (mode !== 'cliquer' && mode !== 'nommer' && mode !== 'couleur')
    throw new ErreurContenu(`${ctx.source} : mode="${mode}" inconnu (valeurs : cliquer, nommer, couleur)`);
  const nombre = Number(attrs.nombre ?? 10);
  if (!Number.isInteger(nombre) || nombre < 1 || nombre > 64)
    throw new ErreurContenu(`${ctx.source} : nombre="${attrs.nombre}" invalide (entier de 1 à 64)`);
  if (attrs.camp !== undefined && attrs.camp !== 'blancs' && attrs.camp !== 'noirs')
    throw new ErreurContenu(`${ctx.source} : camp="${attrs.camp}" inconnu (valeurs : blancs, noirs)`);
  const coord = attrs.coordonnees ?? 'oui';
  if (coord !== 'oui' && coord !== 'non') throw new ErreurContenu(`${ctx.source} : coordonnees="${coord}" invalide (oui ou non)`);
  const b: Bloc = {
    type: 'reperage',
    id,
    mode,
    nombre,
    orientation: attrs.camp === 'noirs' ? 'black' : 'white',
    coordonnees: coord === 'oui',
    consigneHtml: rendre(texte, ctx),
  };
  if (attrs.zone !== undefined && attrs.zone !== 'tout') {
    try {
      b.cases = casesDeZone(attrs.zone);
    } catch {
      throw new ErreurContenu(`${ctx.source} : zone="${attrs.zone}" inconnue (tout, centre, aile-roi, aile-dame, colonne-a…h, rangee-1…8)`);
    }
  }
  return b;
}

/** Analyse une suite de lignes en blocs. `prefixeId` sert à numéroter les exercices. */
function analyserBlocs(lignes: string[], prefixeId: string, ctx: Contexte): Bloc[] {
  const blocs: Bloc[] = [];
  let tampon: string[] = [];
  let nbExercices = 0;

  const viderTexte = () => {
    const t = tampon.join('\n').trim();
    if (t) blocs.push({ type: 'texte', html: rendre(t, ctx) });
    tampon = [];
  };

  for (let i = 0; i < lignes.length; i++) {
    const ouverture = lignes[i].match(/^:::\s*(\w+)(.*)$/);
    if (!ouverture) {
      tampon.push(lignes[i]);
      continue;
    }
    viderTexte();
    const type = ouverture[1];
    const attrs = lireAttributs(ouverture[2]);
    const corps: string[] = [];
    i++;
    while (i < lignes.length && lignes[i].trim() !== ':::') corps.push(lignes[i++]);
    if (i >= lignes.length) throw new ErreurContenu(`${ctx.source} : bloc « ::: ${type} » non fermé`);
    const { texte, choix, citations } = separerCorps(corps);

    if (type === 'position') {
      if (!attrs.fen) throw new ErreurContenu(`${ctx.source} : bloc position sans fen`);
      blocs.push({ type: 'texte', html: rendre(corps.join('\n').trim(), ctx), position: lirePosition(attrs, ctx) });
    } else if (type === 'coup') {
      if (!attrs.fen || !attrs.solution) throw new ErreurContenu(`${ctx.source} : bloc coup sans fen ou solution`);
      const lignesSolution = attrs.solution.split('|').map((l) => l.trim().split(/\s+/));
      for (const l of lignesSolution) verifierLigne(attrs.fen, l, ctx);
      const ex: Bloc = {
        type: 'exercice-coup',
        id: `${prefixeId}/${nbExercices++}`,
        fen: attrs.fen,
        lignes: lignesSolution,
        consigneHtml: rendre(texte, ctx),
      };
      // « > Indice : … » s'affiche à la demande ; « > Pourquoi : … » après la réponse (réussie ou solution montrée).
      const morceaux = citations.split(/^Pourquoi\s*:\s*/im);
      if (morceaux.length > 2 || /^Indice\s*:/im.test(morceaux[1] ?? ''))
        throw new ErreurContenu(`${ctx.source} : bloc coup — une seule ligne « > Pourquoi : », placée après l'indice`);
      const [indice, pourquoi] = morceaux;
      if (indice.trim()) ex.indiceHtml = rendre(indice.trim().replace(/^Indice\s*:\s*/i, ''), ctx, true);
      if (pourquoi?.trim()) ex.explicationHtml = rendre(pourquoi.trim(), ctx, true);
      if (attrs.moteur !== undefined) {
        if (attrs.moteur !== 'libre' && attrs.moteur !== 'ouverture' && attrs.moteur !== 'plan')
          throw new ErreurContenu(`${ctx.source} : moteur="${attrs.moteur}" inconnu (valeurs : libre, ouverture, plan)`);
        ex.moteur = attrs.moteur;
      }
      ex.themes = detecterThemes(attrs.fen, lignesSolution[0], ex.moteur);
      blocs.push(ex);
    } else if (type === 'reperage') {
      blocs.push(analyserReperage(attrs, texte, `${prefixeId}/${nbExercices++}`, ctx));
    } else if (type === 'ligne') {
      blocs.push(analyserLigne(attrs, corps, ctx));
    } else if (type === 'qcm') {
      if (!attrs.reponse) throw new ErreurContenu(`${ctx.source} : qcm sans reponse`);
      if (choix.length < 2) throw new ErreurContenu(`${ctx.source} : qcm avec moins de deux choix`);
      if (choix.some((c) => /\[\[/.test(c.texte)))
        throw new ErreurContenu(`${ctx.source} : pas de lien de glossaire dans un choix de QCM (le choix est déjà un bouton)`);
      if (!choix.some((c) => c.id === attrs.reponse))
        throw new ErreurContenu(`${ctx.source} : la réponse « ${attrs.reponse} » n'est pas un choix`);
      const q: Bloc = {
        type: 'qcm',
        id: `${prefixeId}/${nbExercices++}`,
        questionHtml: rendre(texte, ctx),
        choix: choix.map((c) => ({ id: c.id, html: rendre(c.texte, ctx, true) })),
        reponse: attrs.reponse,
      };
      if (citations) q.explicationHtml = rendre(citations, ctx);
      if (attrs.fen) q.position = lirePosition(attrs, ctx);
      blocs.push(q);
    } else {
      throw new ErreurContenu(`${ctx.source} : type de bloc inconnu « ${type} »`);
    }
  }
  viderTexte();
  return blocs;
}

function separerFrontmatter(source: string, ctx: Contexte): { entete: Record<string, unknown>; lignes: string[] } {
  const m = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new ErreurContenu(`${ctx.source} : frontmatter (---) manquant`);
  const entete = (parseYaml(m[1]) ?? {}) as Record<string, unknown>;
  return { entete, lignes: m[2].split(/\r?\n/) };
}

const ETAPE_PAR_TITRE: Record<string, IdEtape | 'bonus' | 'a-retenir'> = { bonus: 'bonus', 'a-retenir': 'a-retenir' };
for (const id of ORDRE_ETAPES) ETAPE_PAR_TITRE[slug(TITRES_ETAPES[id])] = id;

export function analyserModule(source: string, niveau: number, glossaire: Set<string>, nomFichier = 'module'): Module {
  const ctx: Contexte = { glossaire, source: nomFichier };
  const { entete, lignes } = separerFrontmatter(source, ctx);
  const id = entete.id;
  const titre = entete.titre;
  const ordre = entete.ordre;
  if (typeof id !== 'string' || typeof titre !== 'string' || typeof ordre !== 'number')
    throw new ErreurContenu(`${nomFichier} : frontmatter incomplet (id, titre, ordre requis)`);
  ctx.source = `${nomFichier} [${id}]`;

  // Découpage par titres « # ».
  const sections: { id: IdEtape | 'bonus' | 'a-retenir'; lignes: string[] }[] = [];
  for (const ligne of lignes) {
    const t = ligne.match(/^#\s+(.+?)\s*$/);
    if (t) {
      const idEtape = ETAPE_PAR_TITRE[slug(t[1])];
      if (!idEtape) throw new ErreurContenu(`${ctx.source} : étape inconnue « ${t[1]} »`);
      sections.push({ id: idEtape, lignes: [] });
    } else if (sections.length) {
      sections[sections.length - 1].lignes.push(ligne);
    } else if (ligne.trim()) {
      throw new ErreurContenu(`${ctx.source} : texte avant la première étape`);
    }
  }

  const etapes: Etape[] = [];
  let bonus: BlocExercice[] = [];
  let aRetenir: Bloc[] = [];
  let vuBonus = false;
  let rangPrecedent = -1;
  for (const s of sections) {
    if (s.id === 'a-retenir') {
      if (!etapes.some((e) => e.id === 'evaluation') || vuBonus)
        throw new ErreurContenu(`${ctx.source} : « À retenir » doit suivre l'évaluation et précéder le Bonus`);
      aRetenir = analyserBlocs(s.lignes, `${id}/a-retenir`, ctx);
      if (aRetenir.some(estExercice)) throw new ErreurContenu(`${ctx.source} : « À retenir » ne contient pas d'exercice`);
      continue;
    }
    if (s.id === 'bonus') {
      vuBonus = true;
      if (!etapes.some((e) => e.id === 'evaluation'))
        throw new ErreurContenu(`${ctx.source} : « Bonus » doit suivre l'évaluation`);
      bonus = analyserBlocs(s.lignes, `${id}/bonus`, ctx).filter(estExercice);
      continue;
    }
    const rang = ORDRE_ETAPES.indexOf(s.id);
    if (rang <= rangPrecedent) throw new ErreurContenu(`${ctx.source} : étapes dans le désordre ou en double (${s.id})`);
    rangPrecedent = rang;
    etapes.push({ id: s.id, titre: TITRES_ETAPES[s.id], blocs: analyserBlocs(s.lignes, `${id}/${s.id}`, ctx) });
  }
  if (etapes[etapes.length - 1]?.id !== 'evaluation')
    throw new ErreurContenu(`${ctx.source} : le module doit se terminer par une évaluation`);
  if (!etapes[etapes.length - 1].blocs.some(estExercice))
    throw new ErreurContenu(`${ctx.source} : l'évaluation ne contient aucun exercice`);

  const module: Module = { id, niveau, ordre, titre, etapes, bonus, aRetenir };
  if (entete.repertoire === true) module.repertoire = true;
  if (entete.application) {
    const a = entete.application as Record<string, unknown>;
    if (typeof a.fen !== 'string' || typeof a.objectif !== 'string' || typeof a.adversaire !== 'string' || typeof a.niveau !== 'number')
      throw new ErreurContenu(`${ctx.source} : application incomplète (fen, objectif, adversaire, niveau)`);
    verifierFen(a.fen, ctx);
    module.application = { fen: a.fen, objectif: a.objectif, adversaire: a.adversaire, niveau: a.niveau } as Application;
  }
  return module;
}

export function analyserExamen(source: string, niveau: number, glossaire: Set<string>, nomFichier = 'examen'): Examen {
  const ctx: Contexte = { glossaire, source: nomFichier };
  const { entete, lignes } = separerFrontmatter(source, ctx);
  if (typeof entete.titre !== 'string') throw new ErreurContenu(`${nomFichier} : titre manquant`);
  const blocs = analyserBlocs(lignes, `examen-${niveau}`, ctx);
  if (!blocs.some(estExercice)) throw new ErreurContenu(`${nomFichier} : l'examen ne contient aucun exercice`);
  return { niveau, titre: entete.titre, blocs };
}

/** « sans-pion:gh », « passe:abc » ou « tenir:d5 ». */
function lireBut(texte: string, source: string): ButTheme {
  const colonnes = texte.match(/^(sans-pion|passe):([a-h]+)$/);
  if (colonnes) return { type: colonnes[1] as 'sans-pion' | 'passe', colonnes: colonnes[2] };
  const motif = '(?:[a-h][1-8]|[a-h]\\*|\\*[1-8])';
  const m = texte.match(new RegExp(`^(tenir|placer):(?:([PCFTDR]+)@)?(${motif}(?:,${motif})*)$`));
  if (!m) throw new ErreurContenu(`${source} : objectif illisible « ${texte} »`);
  const pieces = m[2]?.replace(/./g, (l) => 'pnbrqk'['PCFTDR'.indexOf(l)]);
  return { type: m[1] as 'tenir' | 'placer', cases: m[3].split(','), ...(pieces ? { pieces } : {}) };
}

export function analyserPlans(source: string, glossaire: Set<string>, modules: Set<string>, nomFichier = 'plans.md'): BlocPlan[] {
  const lignes = source.split(/\r?\n/);
  const blocs: BlocPlan[] = [];
  const parModule = new Map<string, number>();
  for (let i = 0; i < lignes.length; i++) {
    if (!lignes[i].trim()) continue;
    const ouverture = lignes[i].match(/^:::\s*plan\s(.*)$/);
    if (!ouverture) throw new ErreurContenu(`${nomFichier} : texte hors d'un bloc plan « ${lignes[i]} »`);
    const attrs = lireAttributs(ouverture[1]);
    if (!attrs.module || !attrs.fen) throw new ErreurContenu(`${nomFichier} : bloc plan sans module ou fen`);
    const ctx: Contexte = { glossaire, source: `${nomFichier} [${attrs.module}]` };
    if (!modules.has(attrs.module)) throw new ErreurContenu(`${ctx.source} : module inconnu`);
    const bruts: { valeur: ValeurPlan; texte: string; coups: string[]; raison: string[] }[] = [];
    let objectif: ObjectifTheme | undefined;
    for (i++; i < lignes.length && lignes[i].trim() !== ':::'; i++) {
      const l = lignes[i];
      if (!l.trim()) continue;
      const o = l.match(/^=\s*([^|]+)\|(.*)$/);
      if (o) {
        objectif = { html: rendre(o[1].trim(), ctx, true), but: lireBut(o[2].trim(), ctx.source) };
        continue;
      }
      const p = l.match(/^-\s*\[(bon|jouable|non)\]\s*([^|]+)(?:\|(.*))?$/);
      if (p) bruts.push({ valeur: p[1] as ValeurPlan, texte: p[2].trim(), coups: (p[3] ?? '').trim().split(/\s+/).filter(Boolean), raison: [] });
      else if (l.startsWith('>') && bruts.length) bruts.at(-1)!.raison.push(l.replace(/^>\s?/, ''));
      else throw new ErreurContenu(`${ctx.source} : ligne inattendue « ${l} »`);
    }
    if (i >= lignes.length) throw new ErreurContenu(`${ctx.source} : bloc plan non fermé`);
    if (bruts.length !== 3) throw new ErreurContenu(`${ctx.source} : il faut trois plans (${bruts.length} trouvé(s))`);
    for (const v of ['bon', 'non'] as const)
      if (!bruts.some((p) => p.valeur === v)) throw new ErreurContenu(`${ctx.source} : il faut au moins un « ${v} »`);
    const vus = new Set<string>();
    const plans = bruts.map((p, k): PlanPropose => {
      if (/\[\[/.test(p.texte)) throw new ErreurContenu(`${ctx.source} : pas de lien de glossaire dans l'énoncé d'un plan (c'est un bouton)`);
      if (!p.coups.length) throw new ErreurContenu(`${ctx.source} : plan sans coup « ${p.texte} »`);
      if (!p.raison.length) throw new ErreurContenu(`${ctx.source} : raison manquante pour « ${p.texte} »`);
      for (const uci of p.coups) {
        verifierLigne(attrs.fen, [uci], ctx);
        if (vus.has(uci)) throw new ErreurContenu(`${ctx.source} : ${uci} sert deux plans`);
        vus.add(uci);
      }
      return { id: 'abc'[k], html: rendre(p.texte, ctx, true), valeur: p.valeur, coups: p.coups, pourquoiHtml: rendre(p.raison.join('\n'), ctx, true) };
    });
    const rang = parModule.get(attrs.module) ?? 0;
    parModule.set(attrs.module, rang + 1);
    blocs.push({ type: 'plan', id: `plan/${attrs.module}/${rang}`, moduleId: attrs.module, fen: attrs.fen, plans, couts: {}, ...(objectif ? { objectif } : {}) });
  }
  return blocs;
}

export function analyserGlossaire(source: string): Catalogue['glossaire'] {
  const glossaire: Catalogue['glossaire'] = {};
  const ctx: Contexte = { glossaire: new Set(), source: 'glossaire' };
  const morceaux = source.split(/^##\s+/m).slice(1);
  // Premier passage : connaître toutes les clés, pour autoriser les renvois entre termes.
  for (const m of morceaux) ctx.glossaire.add(slug(m.split('\n')[0]));
  for (const m of morceaux) {
    const [titre, ...reste] = m.split('\n');
    glossaire[slug(titre)] = { titre: titre.trim(), html: rendre(reste.join('\n').trim(), ctx) };
  }
  return glossaire;
}
