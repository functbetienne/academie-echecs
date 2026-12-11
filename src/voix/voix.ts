/** Lecture à voix haute avec les voix du système (Web Speech API), hors ligne. */
import { prononcer } from './prononciation';

export interface ReglagesVoix {
  active: boolean;
  /** Nom de la voix choisie ; null : la meilleure voix française disponible. */
  voix: string | null;
  vitesse: number;
}

export const VITESSES: [number, string][] = [
  [0.85, 'Posée'],
  [1, 'Normale'],
  [1.15, 'Rapide'],
];

const CLE = 'academie-voix';
const DEFAUT: ReglagesVoix = { active: false, voix: null, vitesse: 1 };

// Voix « amusantes » du Mac, peu adaptées à une leçon.
const FANTAISIE = /^(Grandma|Grandpa|Rocko|Sandy|Shelley|Eddy|Flo|Reed)\b/;

const rang = (nom: string) => (/premium/i.test(nom) ? 0 : /amélior|enhanced/i.test(nom) ? 1 : 2);

/** Les voix françaises, les meilleures en tête (Premium, puis Améliorée), France avant Canada. */
export function voixFrancaises(toutes: readonly SpeechSynthesisVoice[]): SpeechSynthesisVoice[] {
  return toutes
    .filter((v) => v.lang.toLowerCase().startsWith('fr') && !FANTAISIE.test(v.name))
    .map((v, i) => ({ v, i }))
    .sort((a, b) => rang(a.v.name) - rang(b.v.name) || Number(b.v.lang === 'fr-FR') - Number(a.v.lang === 'fr-FR') || a.i - b.i)
    .map(({ v }) => v);
}

/** La voix enregistrée si elle existe encore, sinon la meilleure voix française. */
export function choisirVoix(toutes: readonly SpeechSynthesisVoice[], nom: string | null): SpeechSynthesisVoice | null {
  const fr = voixFrancaises(toutes);
  return fr.find((v) => v.name === nom) ?? fr[0] ?? null;
}

/** Découpe en phrases courtes : certains navigateurs coupent les énoncés trop longs. */
export function decouperPhrases(texte: string, max = 220): string[] {
  const phrases = texte.match(/[^.!?…]+(?:[.!?…]+|$)/g) ?? [];
  const morceaux: string[] = [];
  for (const brute of phrases) {
    const phrase = brute.trim();
    if (!phrase) continue;
    if (phrase.length <= max) {
      morceaux.push(phrase);
      continue;
    }
    let courant = '';
    for (const partie of phrase.split(/(?<=[,;:])\s+/)) {
      if (courant && courant.length + 1 + partie.length > max) {
        morceaux.push(courant);
        courant = partie;
      } else courant = courant ? `${courant} ${partie}` : partie;
    }
    if (courant) morceaux.push(courant);
  }
  return morceaux;
}

export interface Lecteur {
  disponible: boolean;
  reglages(): ReglagesVoix;
  regler(partiel: Partial<ReglagesVoix>): void;
  /** Les voix françaises proposées ; `surChangement` prévient quand la liste arrive. */
  voix(): SpeechSynthesisVoice[];
  surChangement(f: () => void): () => void;
  /** Lit le texte, en remplaçant la lecture en cours, ou à sa suite si `aLaSuite`. */
  lire(texte: string, aLaSuite?: boolean): void;
  arreter(): void;
  parle(): boolean;
}

export function creerLecteur(
  synthese: SpeechSynthesis | undefined = globalThis.speechSynthesis,
  stockage: Storage | undefined = globalThis.localStorage,
): Lecteur {
  let reglages: ReglagesVoix = { ...DEFAUT };
  try {
    const lu = JSON.parse(stockage?.getItem(CLE) ?? 'null');
    if (lu && typeof lu === 'object') reglages = { ...DEFAUT, ...lu };
  } catch {
    // réglages abîmés : on garde les valeurs par défaut
  }
  const abonnes = new Set<() => void>();
  synthese?.addEventListener?.('voiceschanged', () => abonnes.forEach((f) => f()));
  let generation = 0;

  return {
    disponible: !!synthese,
    reglages: () => ({ ...reglages }),
    regler(partiel) {
      reglages = { ...reglages, ...partiel };
      try {
        stockage?.setItem(CLE, JSON.stringify(reglages));
      } catch {
        // stockage plein ou interdit : les réglages valent pour la session
      }
      if (!reglages.active) this.arreter();
    },
    voix: () => voixFrancaises(synthese?.getVoices() ?? []),
    surChangement(f) {
      abonnes.add(f);
      return () => abonnes.delete(f);
    },
    lire(texte, aLaSuite = false) {
      if (!synthese) return;
      if (!aLaSuite) {
        synthese.cancel();
        generation++;
      }
      const moi = generation;
      const voix = choisirVoix(synthese.getVoices(), reglages.voix);
      for (const phrase of decouperPhrases(prononcer(texte))) {
        const e = new SpeechSynthesisUtterance(phrase);
        e.lang = voix?.lang ?? 'fr-FR';
        if (voix) e.voice = voix;
        e.rate = reglages.vitesse;
        e.onstart = () => {
          if (moi !== generation) synthese.cancel();
        };
        synthese.speak(e);
      }
    },
    arreter() {
      generation++;
      synthese?.cancel();
    },
    parle: () => !!synthese?.speaking,
  };
}
