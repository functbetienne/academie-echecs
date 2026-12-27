/*
 * Retours de l'élève (spec docs/superpowers/specs/2026-12-06-retours-design.md) :
 * identifiant, description de l'emplacement, envoi au serveur avec file d'attente hors ligne.
 */
import { versHash, type Route } from '../app/routeur';
import type { Catalogue } from '../contenu/types';

export interface Retour {
  id: string;
  texte: string;
  date: string;
  ou: string;
  route: string;
  bloc?: string;
  extrait?: string;
  fenBloc?: string;
  fenEchiquier?: string;
  exercice?: string;
  fenetre?: string;
}

const URL_API = '/api/retours';
const CLE_FILE = 'academie.retours-en-attente';
const ALPHABET = 'abcdefghijklmnopqrstuvwxyz0123456789';

/** « R-AAAAMMJJ-HHMMSS-xxxx », en heure locale. */
export function creerIdRetour(d: Date, hasard: () => number = Math.random): string {
  const deux = (n: number) => String(n).padStart(2, '0');
  const jour = `${d.getFullYear()}${deux(d.getMonth() + 1)}${deux(d.getDate())}`;
  const heure = `${deux(d.getHours())}${deux(d.getMinutes())}${deux(d.getSeconds())}`;
  const suffixe = Array.from({ length: 4 }, () => ALPHABET[Math.floor(hasard() * ALPHABET.length)]).join('');
  return `R-${jour}-${heure}-${suffixe}`;
}

/** « Niveau 1 › Le cavalier › Théorie » ; la route brute si le module est inconnu. */
export function decrireOu(c: Catalogue, r: Route): string {
  if (r.vue === 'carte') return 'Accueil';
  if (r.vue === 'niveau') return `Niveau ${r.niveau}`;
  if (r.vue === 'examen') return `Niveau ${r.niveau} › Examen`;
  if (r.vue === 'entrainement') return 'Entraînement aux cases';
  if (r.vue === 'revision') return 'Révision';
  if (r.vue === 'plans') return 'Que jouerais-tu ?';
  if (r.vue === 'bilan') return 'Bilan';
  if (r.vue === 'aveugle') return 'À l’aveugle';
  if (r.vue === 'jouer') return 'Jouer';
  if (r.vue === 'parties') return 'Mes vraies parties';
  if (r.vue === 'repertoire') return 'Mon répertoire';
  if (r.vue === 'apparence') return 'Apparence';
  if (r.vue === 'positionnement') return 'Test de positionnement';
  if (r.vue === 'bienvenue') return 'Choix du départ';
  if (r.vue === 'reglage') return 'Réglage de Stockfish';
  if (r.vue === 'licences') return 'Licences et code source';
  if (r.vue === 'confidentialite') return 'Mentions légales et confidentialité';
  if (r.vue === 'presentation') return 'Présentation';
  if (r.vue === 'retravail') return 'module' in r.cible ? `Bilan › Retravailler ${r.cible.module}` : `Bilan › Thème ${r.cible.theme}`;
  for (const n of c.niveaux) {
    const m = n.modules.find((x) => x.id === r.moduleId);
    if (!m) continue;
    const debut = `Niveau ${n.numero} › ${m.titre}`;
    if (r.vue === 'bonus') return `${debut} › Exercices +`;
    if (r.vue === 'rappel') return `${debut} › Rappel`;
    const etape = m.etapes.find((e) => e.id === r.etape);
    return etape ? `${debut} › ${etape.titre}` : debut;
  }
  return versHash(r);
}

export function creerEnvoiRetours(deps: { fetch: typeof fetch; cache: Pick<Storage, 'getItem' | 'setItem'> }) {
  const lire = (): Retour[] => {
    try {
      const v: unknown = JSON.parse(deps.cache.getItem(CLE_FILE) ?? '[]');
      return Array.isArray(v) ? (v as Retour[]) : [];
    } catch {
      return [];
    }
  };
  const ecrire = (file: Retour[]) => deps.cache.setItem(CLE_FILE, JSON.stringify(file));

  /** Envoie la file dans l'ordre ; s'arrête au premier échec réseau ou serveur. Vrai si la file est vide. */
  const vider = async (): Promise<boolean> => {
    for (;;) {
      const file = lire();
      if (!file.length) return true;
      let statut: number;
      try {
        const r = await deps.fetch(URL_API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(file[0]) });
        statut = r.status;
      } catch {
        return false;
      }
      // 5xx, 401 (pseudo à rétablir) et 429 (trop d'envois d'un coup) : on garde la file pour plus tard.
      if (statut >= 500 || statut === 401 || statut === 429) return false;
      // 2xx : écrit (ou déjà présent) ; autre 4xx : refusé pour de bon, on ne le garde pas pour ne rien bloquer.
      if (statut >= 400) console.warn(`Retour ${file[0].id} refusé par le serveur (${statut}).`);
      ecrire(lire().filter((x) => x.id !== file[0].id));
    }
  };

  // Les envois se suivent : jamais deux vidages de file en même temps.
  let chaine: Promise<unknown> = Promise.resolve();
  const enSerie = <T>(f: () => Promise<T>): Promise<T> => {
    const p = chaine.then(f, f);
    chaine = p.catch(() => undefined);
    return p;
  };

  return {
    envoyer(r: Retour): Promise<'envoye' | 'en-attente'> {
      const file = lire();
      if (!file.some((x) => x.id === r.id)) ecrire([...file, r]);
      return enSerie(async () => ((await vider()) ? 'envoye' : 'en-attente'));
    },
    renvoyerEnAttente(): Promise<void> {
      return enSerie(async () => void (await vider()));
    },
  };
}
