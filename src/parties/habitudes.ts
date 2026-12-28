/*
 * Ce qui revient d'une partie rapportée à l'autre (spec 2026-12-26-vraies-parties-design.md).
 * Un compte de faits vérifiés sur l'échiquier, avec les parties en preuve ; jamais une étiquette ni une cause supposée.
 */
import { rejouer } from '../jeu/analyse';
import type { VraiePartie } from '../progression/types';
import { enFinale, idee, matCourt, piecePerdue, plusCouteux, repliqueGagnante, roiExpose, type Cible } from './conseil';

export type Trait = 'mat' | 'piece' | 'gain' | 'fourchette' | 'clouage' | 'promotion' | 'ouverture' | 'finale' | 'roi';

export interface Habitude {
  trait: Trait | 'couleur';
  texte: string;
  cible: Cible;
  /** Identifiants des parties qui la prouvent. */
  parties: string[];
}

export interface Habitudes {
  /** Parties revues prises en compte : les dix plus récentes au plus. */
  sur: number;
  /** Parties revues qu'il manque encore pour chercher des habitudes. */
  manque: number;
  liste: Habitude[];
}

const PARTIES_MIN = 5;
const PARTIES_MAX = 10;
const PREUVES_MIN = 3;
const PART_MIN = 0.4;
const HABITUDES_MAX = 3;
/** Résultats par couleur : il en faut assez de chaque côté, et un écart d'au moins un demi-point par partie. */
const PAR_COULEUR_MIN = 4;
const ECART_COULEUR = 0.5;
/** Les dix premiers coups. */
const FIN_OUVERTURE = 20;
const DOUZE_COUPS = 24;

/** À nombre de parties égal, la première de cette liste passe devant : du plus utile au plus vague. */
const TRAITS: Record<Trait, { fait: string; cible: Cible }> = {
  mat: { fait: 'tu as manqué ou permis un mat en quelques coups', cible: { theme: 'mat' } },
  piece: { fait: 'une de tes erreurs laissait une pièce à la portée de ton adversaire', cible: { theme: 'gain' } },
  gain: { fait: 'tu es passé à côté d’une pièce à gagner', cible: { theme: 'gain' } },
  fourchette: { fait: 'tu es passé à côté d’une fourchette', cible: { theme: 'fourchette' } },
  clouage: { fait: 'tu es passé à côté d’un clouage', cible: { theme: 'clouage' } },
  promotion: { fait: 'tu pouvais transformer un pion, et tu as joué autre chose', cible: { theme: 'promotion' } },
  finale: { fait: 'ton erreur la plus coûteuse arrive en finale', cible: { theme: 'finale' } },
  ouverture: { fait: 'ton erreur la plus coûteuse arrive dans les dix premiers coups', cible: { theme: 'ouverture' } },
  roi: { fait: 'ton roi était encore au centre au 12ᵉ coup, avec les dames sur l’échiquier', cible: { modules: ['n2-roi-f7', 'n1-roi'] } },
};

type PartieLue = Pick<VraiePartie, 'coups' | 'camp' | 'moments' | 'evaluations'>;
/** Une vingtaine de millisecondes par partie : on ne les cherche qu'une fois par visite. */
const dejaVus = new WeakMap<PartieLue, Set<Trait>>();

/** Ce qu'une partie analysée montre, compté une fois au plus par partie. */
export function traits(p: PartieLue): Set<Trait> {
  const r = dejaVus.get(p) ?? chercher(p);
  dejaVus.set(p, r);
  return r;
}

function chercher(p: PartieLue): Set<Trait> {
  const r = new Set<Trait>();
  const moments = p.moments ?? [];
  if (matCourt(moments)) r.add('mat');
  if (piecePerdue(p, moments) || moments.some(repliqueGagnante)) r.add('piece');
  for (const m of moments) {
    const theme = m.sorte === 'perte' ? idee(m)?.theme : undefined;
    if (theme && theme in TRAITS) r.add(theme as Trait);
  }
  const pire = plusCouteux(moments);
  if (pire && pire.demiCoup < FIN_OUVERTURE) r.add('ouverture');
  // Le milieu de partie n'est pas noté : c'est là que tombent la plupart des erreurs de tout le monde.
  else if (pire && enFinale(pire.fen)) r.add('finale');
  const coups = p.coups.split(' ');
  if (coups.length >= DOUZE_COUPS && roiExpose(rejouer({ coups: coups.slice(0, DOUZE_COUPS).join(' ') }).fen(), p.camp)) r.add('roi');
  return r;
}

const points = (l: VraiePartie[]) => l.reduce((s, p) => s + { victoire: 1, nulle: 0.5, defaite: 0 }[p.issue], 0);
const enDemis = (n: number) => (n % 1 ? `${Math.floor(n) || ''}½` : String(n));

function parCouleur(l: VraiePartie[]): Habitude | null {
  const blancs = l.filter((p) => p.camp === 'w');
  const noirs = l.filter((p) => p.camp === 'b');
  if (Math.min(blancs.length, noirs.length) < PAR_COULEUR_MIN) return null;
  const ecart = points(blancs) / blancs.length - points(noirs) / noirs.length;
  if (Math.abs(ecart) < ECART_COULEUR) return null;
  const [b, n] = [points(blancs), points(noirs)];
  return {
    trait: 'couleur',
    cible: null,
    parties: (ecart > 0 ? noirs : blancs).map((p) => p.id),
    texte: `Tu marques ${enDemis(b)} point${b >= 2 ? 's' : ''} sur ${blancs.length} avec les Blancs, et ${enDemis(n)} sur ${noirs.length} avec les Noirs.`,
  };
}

/** `parties` : le carnet, la plus récente d'abord. Les parties pas encore analysées ne comptent pas. */
export function habitudes(parties: VraiePartie[]): Habitudes {
  const l = parties.filter((p) => p.moments).slice(0, PARTIES_MAX);
  const sur = l.length;
  if (sur < PARTIES_MIN) return { sur, manque: PARTIES_MIN - sur, liste: [] };
  const vus = l.map((p) => ({ id: p.id, traits: traits(p) }));
  const liste: Habitude[] = [];
  for (const trait of Object.keys(TRAITS) as Trait[]) {
    const preuves = vus.filter((v) => v.traits.has(trait)).map((v) => v.id);
    if (preuves.length < PREUVES_MIN || preuves.length / sur < PART_MIN) continue;
    const { fait, cible } = TRAITS[trait];
    const debut = preuves.length === sur ? `Dans chacune de tes ${sur}` : `Dans ${preuves.length} de tes ${sur}`;
    liste.push({ trait, cible, parties: preuves, texte: `${debut} dernières parties revues, ${fait}.` });
  }
  liste.sort((a, b) => b.parties.length - a.parties.length);
  const couleur = parCouleur(l);
  return { sur, manque: 0, liste: [...liste, ...(couleur ? [couleur] : [])].slice(0, HABITUDES_MAX) };
}
