/**
 * Prépare un texte de leçon pour la synthèse vocale : la notation des échecs devient des mots
 * (« 3.Cf3 » → « trois, cavalier f3 »), les symboles décoratifs disparaissent.
 */

const PIECES: Record<string, string> = { R: 'roi', D: 'dame', T: 'tour', F: 'fou', C: 'cavalier' };

const UNITES = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix',
  'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
const DIZAINES = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante'];

/** Écrit un nombre de 0 à 99 en lettres (assez pour des numéros de coup). */
export function enLettres(n: number): string {
  if (n <= 16) return UNITES[n];
  if (n < 20) return `dix-${UNITES[n - 10]}`;
  if (n >= 70) {
    if (n < 80) return n === 71 ? 'soixante et onze' : `soixante-${enLettres(n - 60)}`;
    if (n === 80) return 'quatre-vingts';
    return `quatre-vingt-${enLettres(n - 80)}`;
  }
  const d = Math.floor(n / 10);
  const u = n % 10;
  if (u === 0) return DIZAINES[d];
  return u === 1 ? `${DIZAINES[d]} et un` : `${DIZAINES[d]}-${UNITES[u]}`;
}

const ROMAINS: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100 };
function romainVersArabe(r: string): number {
  let total = 0;
  for (let i = 0; i < r.length; i++) {
    const v = ROMAINS[r[i]];
    total += v < (ROMAINS[r[i + 1]] ?? 0) ? -v : v;
  }
  return total;
}

const CASE = '[a-h][1-8]';
// Un coup, sans son numéro : pièce, roque ou pion.
const COUP = `(?:[RDTFC][a-h]?[1-8]?x?${CASE}|[a-h](?:[1-8]?x${CASE}|[1-8])|O-O)`;
const SYMBOLES = /[★☆↻♟♞♜♛♚♝▶◀⏮⏭✓○⚑→←⚙🔊]/gu;
const FIN = String.raw`(?=$|[\s.,;:)»!?])`;

export function prononcer(texte: string): string {
  let t = texte.replace(SYMBOLES, ' ');

  // Siècles : « XVIIIᵉ » → « 18ᵉ ».
  t = t.replace(/\b([IVXLC]+)ᵉ/g, (_, r: string) => `${romainVersArabe(r)}ᵉ`);

  // Roques.
  t = t.replace(/O-O-O([+#])?/g, (_, s?: string) => `grand roque${suffixe(s)}`);
  t = t.replace(/O-O([+#])?/g, (_, s?: string) => `petit roque${suffixe(s)}`);

  // Numéros de coup : « 3.Cf3 », « 8…Cbd7 ».
  t = t.replace(new RegExp(String.raw`\b(\d{1,2})(?:\.|…)(?=${COUP}|petit roque|grand roque)`, 'g'), (_, n: string) => `${enLettres(Number(n))}, `);
  // Points de suspension devant un coup noir : « …Dh4 ».
  t = t.replace(new RegExp(`…(?=${COUP})`, 'g'), '');

  // Coups de pièce, avec trajet éventuel : « Cbd7 », « Cgxe5+ », « Cd2-c4 ».
  t = t.replace(
    new RegExp(String.raw`(^|[\s(«"'’/,;:])([RDTFC])([a-h]?[1-8]?)(x?)(${CASE})((?:-${CASE})*)([+#])?[!?]*${FIN}`, 'g'),
    (_, avant: string, piece: string, depart: string, prise: string, arrivee: string, trajet: string, echec?: string) => {
      let mots = PIECES[piece];
      if (depart) mots += prise ? ` ${depart}` : ` ${depart},`;
      if (prise) mots += ' prend';
      mots += ` ${arrivee}`;
      if (trajet) mots += trajet.replace(/-/g, ', ');
      return `${avant}${mots}${suffixe(echec)}`;
    },
  );

  // Prises de pion : « a3xb4 », « exd4 ».
  t = t.replace(new RegExp(`(${CASE})x(${CASE})`, 'g'), '$1 prend $2');
  t = t.replace(new RegExp(String.raw`\b([a-h])x(${CASE})`, 'g'), '$1 prend $2');
  // Échec, mat et annotations collés à une case.
  t = t.replace(new RegExp(`(${CASE})([+#])?[!?]*${FIN}`, 'g'), (_, c: string, s?: string) => `${c}${suffixe(s)}`);
  // Trajets et diagonales : « h5-e8 ».
  t = t.replace(new RegExp(`(${CASE})-(?=${CASE})`, 'g'), '$1, ');

  return t.replace(/\s+/g, ' ').replace(/\s+([,.])/g, '$1').trim();
}

function suffixe(s?: string): string {
  return s === '+' ? ', échec' : s === '#' ? ', mat' : '';
}
