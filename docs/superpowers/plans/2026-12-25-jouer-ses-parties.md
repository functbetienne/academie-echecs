# Jouer ses parties — plan de réalisation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Jouer une partie complète contre Stockfish, revoir ses trois moments clés au plus, et les retrouver dans la Révision.

**Architecture:** Les règles sont des fonctions pures (`progression/parties.ts`, `jeu/analyse.ts`), testées sans navigateur ni moteur. Deux vues les utilisent : `vue-jouer.ts` (avant, pendant) et `vue-moments.ts` (analyse, moments, fin). Les parties et les erreurs vivent dans `Progression` ; la Révision transforme chaque erreur en `ExerciceCoup` ordinaire.

**Tech Stack:** TypeScript, Vite, Vitest, chess.js, chessground, Stockfish lite (Web Worker), Python (bibliothèque standard).

**Spec:** `docs/superpowers/specs/2026-12-25-jouer-ses-parties-design.md`

## Global Constraints

- 2 cœurs au total, `nice -n 15`, un seul Stockfish à la fois. Tests : `npx vitest run --maxWorkers=2`.
- Aucune nouvelle dépendance. Ordinateur seulement.
- Textes en français, tutoiement, « dame » et jamais « reine », aucun mot violent, apostrophe typographique « ’ ».
- Ne rien écrire dans `sauvegarde/`. Les essais passent par `.superpowers/verif-app` (port 8766, sa propre sauvegarde).
- Ne jamais commiter `.claude/launch.json`, `x.txt` ni le `.jpg` à la racine : toujours `git add` avec des chemins précis.
- Pas de fusion, de push ni de publication sans l'accord de l'utilisateur.
- Valeurs : 20 parties, 30 erreurs, 20 coups repris, 3 moments, profondeur 14, perte ≥ 150, mat court ≤ 3, seuils ±300, plafond ±1000, tolérance 50 (centipions).
- Fin de chaque message de commit : `Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>`

## Review Focus

1. **Sauvegarde abîmée** (FEN ou coup illisible) : l'élément est ignoré ; l'accueil et la Révision s'affichent. → tâche 5
2. **Quitter pendant que Stockfish réfléchit ou analyse** : rien ne bouge ensuite, aucun moment faux n'est enregistré, l'analyse reprend à « Revoir ». → tâche 4
3. **Partie gagnante qui finit en pat ou en répétition** : le dernier coup est bien un moment clé. → tâche 4
4. **Même partie avancée dans deux onglets** : la version modifiée en dernier l'emporte, jamais deux parties en cours. → tâche 1
5. **Reprendre un coup avec les Noirs, juste après le premier coup de Stockfish** : le bouton est inactif. → tâche 6

---

### Task 1: Modèle, limites et fusion

**Files:**
- Modify: `src/progression/types.ts`, `src/progression/fusion.ts`, `serveur.py` (`fusionner`)
- Create: `src/progression/parties.ts`
- Test: `tests/progression/parties.test.ts`, `tests/progression/fusion.test.ts`, `tests_serveur/test_serveur.py`

**Interfaces — Produces:**

```ts
// types.ts
export interface CoupRepris { fen: string; coup: string }
export interface Moment {
  /** Position avant le coup. */
  fen: string;
  /** Numéro du demi-coup dans la partie (0 = premier). */
  demiCoup: number;
  joue: string;               // UCI
  acceptes: string[];         // UCI, le meilleur d'abord
  sorte: 'mat-permis' | 'mat-rate' | 'perte';
  /** Centipions pour « perte » ; nombre de coups du mat pour les deux autres. */
  valeur: number;
  repris?: boolean;
  /** Première réponse de l'élève ; absent tant qu'il n'a pas répondu. */
  trouve?: boolean;
}
export interface PartieJouee {
  id: string;                 // /^[a-z0-9-]+$/
  debut: string;              // ISO
  maj: string;                // ISO, arbitre la fusion
  camp: 'w' | 'b';
  niveau: number;             // indice dans NIVEAUX
  coups: string;              // UCI séparés par des espaces
  repris?: CoupRepris[];
  issue?: 'victoire' | 'defaite' | 'nulle' | 'abandon'; // absent = en cours
  moments?: Moment[];         // absent = pas encore analysée ; [] = aucune erreur nette
}
export interface ErreurPartie { id: string; fen: string; joue: string; acceptes: string[]; cree: string }
// Progression gagne : parties?: PartieJouee[]; erreurs?: ErreurPartie[];

// parties.ts
export const PARTIES_MAX = 20, ERREURS_MAX = 30, REPRIS_MAX = 20;
export function rangerParties(p: PartieJouee[]): PartieJouee[];
export function rangerErreurs(e: ErreurPartie[], exercices: Record<string, ResultatExercice>): ErreurPartie[];
export function partieEnCours(p: Progression): PartieJouee | undefined;
export function enregistrerPartie(p: Progression, partie: PartieJouee, maintenant: Date): Progression;
export function repondreMoment(p: Progression, partieId: string, indice: number, trouve: boolean, maintenant: Date): Progression;
```

- [ ] **Step 1: Écrire les tests de `parties.ts`**
  - `rangerParties` : 25 terminées + 2 en cours → 21 parties ; les 20 terminées au `debut` le plus récent, et l'en-cours au `maj` le plus récent ; triées par `debut` décroissant.
  - `rangerErreurs` : 30 → inchangé (même ordre, par `cree` croissant). 32 dont 3 au palier 3 → les 2 acquises les plus anciennes partent. 32 sans acquise → les 2 `cree` les plus récentes partent. Une erreur sans résultat n'est pas acquise.
  - `enregistrerPartie` remplace la partie de même `id`, met `maj` et `majLe` à `maintenant`.
  - `repondreMoment` : pose `trouve` ; ajoute l'erreur d'id `partie/<partieId>/<indice>` ; `exercices[id]` vaut `{ reussi: true, palier: 1 }` si trouvé, `{ reussi: false, palier: 0 }` sinon.
  - `repondreMoment` deux fois sur le même moment : la seconde renvoie `p` inchangé (`toBe(p)`).
  - Même position (4 premiers champs du FEN) déjà dans `erreurs` : pas de doublon, et l'exercice **existant** reçoit le résultat.
  - 30 erreurs non acquises : la 31e n'est ni dans `erreurs` ni dans `exercices`, mais `trouve` est posé.

- [ ] **Step 2: Ajouter à `fusion.test.ts` et `test_serveur.py` les mêmes cas** (chacun dans les deux sens)
  - Même `id`, `maj` différents → la plus récente ; une partie terminée plus tard remplace sa version en cours.
  - Deux parties en cours différentes → une seule, au `maj` le plus récent.
  - `erreurs` : union par `id`, puis limite de 30 calculée avec les `exercices` **fusionnés**.
  - Une copie sans `parties` ni `erreurs` n'efface pas celles de l'autre ; deux copies sans → les champs restent absents.

- [ ] **Step 3: Vérifier l'échec** — `npx vitest run --maxWorkers=2 tests/progression && python3 -m unittest discover -s tests_serveur`. Attendu : échecs sur les nouveaux cas seulement.

- [ ] **Step 4: Écrire `types.ts` et `parties.ts`**, puis utiliser `rangerParties` et `rangerErreurs` dans `fusionner` (TypeScript). `PALIER_ACQUIS` est aujourd'hui dans `bilan/bilan.ts` : le déplacer dans `progression/paliers.ts` et le réexporter depuis `bilan.ts`. Dans `repondreMoment`, passer par `enregistrerExercice` (`verrou.ts`).

- [ ] **Step 5: Écrire la même règle dans `serveur.py`** : `_ranger_parties(parties)` et `_ranger_erreurs(erreurs, exercices)`, constantes de même nom. Un élément qui n'est pas un dictionnaire avec un `id` texte est ignoré.

- [ ] **Step 6: Vérifier** — même commande, plus `npx tsc --noEmit -p .`. Attendu : tout passe.

- [ ] **Step 7: Commit** — « Parties : modèle, limites et fusion des sauvegardes »

---

### Task 2: Taille de la sauvegarde

**Files:**
- Modify: `src/en-ligne/api.ts` (`PROGRESSION_MAX`), `src/progression/stockage.ts` (`envoyer`)
- Test: `tests/en-ligne/api.test.ts`, `tests/progression/stockage.test.ts`

**Interfaces — Produces:** `export const KEEPALIVE_MAX = 60_000` (octets) dans `stockage.ts`.

- [ ] **Step 1: Tests**
  - `api.test.ts` : remplacer le cas « 256 Ko » par « 1 Mo » : bourrage de `300 * 1024` → 204 ; de `1100 * 1024` → 413, puis une progression normale → 204.
  - `stockage.test.ts` : `envoyerMaintenant` avec une progression de plus de 60 000 octets → un PUT sans `keepalive` ; juste en dessous → `keepalive: true`. Ajouter un cas en caractères accentués : c'est la taille en octets qui compte.
- [ ] **Step 2: Vérifier l'échec** — `npx vitest run --maxWorkers=2 tests/en-ligne tests/progression/stockage.test.ts`
- [ ] **Step 3: Coder** — `PROGRESSION_MAX = 1024 * 1024` ; dans `envoyer`, mesurer le corps avec `TextEncoder`.
- [ ] **Step 4: Vérifier** — même commande, attendu : tout passe.
- [ ] **Step 5: Commit** — « Sauvegarde en ligne : 1 Mo par élève, envoi à la fermeture au-delà de 60 Ko »

---

### Task 3: Interroger Stockfish avec plusieurs coups

**Files:**
- Modify: `src/jeu/adversaire.ts`
- Test: `tests/jeu/adversaire.test.ts`

**Interfaces — Produces:**

```ts
/** Point de vue du camp au trait. Mat en n : 10000 − n s'il le donne, −10000 + n s'il le subit. */
export interface LigneMoteur { coup: string; valeur: number }
export const estMat = (v: number): boolean => Math.abs(v) >= 9000;
export const coupsAvantMat = (v: number): number => 10000 - Math.abs(v);
export function lireLigne(ligne: string): (LigneMoteur & { rang: number }) | undefined;
export function commandesAnalyse(fen: string, profondeur: number, nombre: number): string[];
// Adversaire gagne :
analyser(fen: string, profondeur: number, nombre?: number): Promise<LigneMoteur[]>; // nombre = 1 par défaut ; meilleur d'abord
```

- [ ] **Step 1: Tests**

```ts
expect(lireLigne('info depth 14 seldepth 20 multipv 2 score cp -49 nodes 1 pv c4f7 e8e7')).toEqual({ rang: 2, coup: 'c4f7', valeur: -49 });
expect(lireLigne('info depth 14 multipv 1 score mate 3 pv d1h5')).toEqual({ rang: 1, coup: 'd1h5', valeur: 9997 });
expect(lireLigne('info depth 14 multipv 1 score mate -1 pv c4e2')).toEqual({ rang: 1, coup: 'c4e2', valeur: -9999 });
expect(lireLigne('info depth 14 multipv 1 score cp 12 upperbound pv e2e4')).toBeUndefined();
expect(lireLigne('bestmove e2e4')).toBeUndefined();
expect(coupsAvantMat(-9999)).toBe(1);
expect(commandesAnalyse(FEN, 14, 60)).toEqual([
  'setoption name Skill Level value 20', 'setoption name MultiPV value 60', `position fen ${FEN}`, 'go depth 14',
]);
expect(commandesCoup(FEN, NIVEAUX[2])).toContain('setoption name MultiPV value 1');
expect(commandesEvaluation(FEN, 10)).toContain('setoption name MultiPV value 1');
```

  Le test existant qui fixe la liste exacte de `commandesCoup` est mis à jour avec la commande `MultiPV` en deuxième position.
- [ ] **Step 2: Vérifier l'échec** — `npx vitest run --maxWorkers=2 tests/jeu`
- [ ] **Step 3: Coder.** `analyser` suit le modèle d'`evaluer` (file, `epoque`) ; il garde la dernière ligne lue pour chaque rang ; annulé, il rend `[]`. `lireScore` et `evaluer` ne changent pas : le répertoire en dépend.
- [ ] **Step 4: Vérifier** — `npx vitest run --maxWorkers=2 && npx tsc --noEmit -p .`
- [ ] **Step 5: Commit** — « Moteur : analyse de plusieurs coups à la fois »

---

### Task 4: Trouver les moments clés

**Files:**
- Create: `src/jeu/analyse.ts`
- Test: `tests/jeu/analyse.test.ts`

**Interfaces:**
- Consumes: `LigneMoteur`, `estMat`, `coupsAvantMat` (tâche 3) ; `PartieJouee`, `Moment` (tâche 1).
- Produces:

```ts
export const PROFONDEUR_ANALYSE = 14, MOMENTS_MAX = 3;
export function classer(avant: number, apres: number): { sorte: Moment['sorte']; valeur: number; rang: number } | null;
export function coupsAcceptes(lignes: LigneMoteur[]): string[];
export function rejouer(p: PartieJouee): Chess;
/** null si `continuer()` devient faux en route. */
export function analyserPartie(p: PartieJouee, o: {
  analyser: (fen: string, profondeur: number, nombre?: number) => Promise<LigneMoteur[]>;
  continuer: () => boolean;
  surAvancement?: (fait: number, total: number) => void;
}): Promise<Moment[] | null>;
export function texteCout(m: Moment): string;
/** Trois demi-coups au plus : « 5…Dxg2 6.Tf1 Dxe4+ » ; « » s'il n'y a pas de suite. */
export function texteSuite(p: PartieJouee, m: Moment): string;
export function sanFrancais(fen: string, uci: string): string;
```

- [ ] **Step 1: Tests de `classer`** (point de vue de l'élève)

| avant | après | attendu |
|---|---|---|
| −49 | −490 | perte 441 |
| 57 | −92 | null (149) |
| 57 | −93 | perte 150 |
| 900 | 310 | null (encore gagnant) |
| 900 | 250 | perte 650 |
| −300 | −800 | null (déjà perdu) |
| −704 | −9999 | mat-permis, valeur 1 |
| −704 | −9994 | null (mat en 6, déjà perdu) |
| 100 | −9994 | perte 1100 (plafond) |
| 9998 | 700 | mat-rate, valeur 2 |
| 9998 | 9995 | null (garde un mat) |
| −9998 | −9999 | null (mat déjà forcé) |

  `rang` = perte plafonnée, et au moins 300 pour les deux sortes de mat.

- [ ] **Step 2: Tests de `coupsAcceptes`** — `[100, 50, 49]` → les deux premiers ; `[9997, 9990, 800]` → les deux premiers ; `[]` → `[]`.

- [ ] **Step 3: Tests d'`analyserPartie`** avec un faux moteur (table FEN → lignes, égalité par défaut)
  - Partie d'exemple `e2e4 e7e5 g1f3 b8c6 f1c4 c6d4 f3e5 d8g5 e5f7 g5g2 h1f1 g2e4 c4e2 d4f3` (Blancs), valeurs mesurées : 5.Cxf7 −49 → −490, 7.Fe2 −704 → mat. Deux moments, dans l'ordre 5 puis 7 ; `acceptes` du premier = `['c4f7']`.
  - Cinq erreurs → les trois plus coûteuses, dans l'ordre de la partie.
  - Un candidat non confirmé par l'analyse complète est écarté, et le quatrième prend sa place.
  - Un coup repris fautif donne un moment `repris: true` ; un coup repris et le coup joué depuis la même position → un seul moment, le plus coûteux.
  - Dernier coup qui donne pat depuis +900 → moment « perte » ; le moteur n'est jamais interrogé sur une position finale. Même chose pour une triple répétition.
  - Dernier coup qui donne mat → jamais un moment.
  - `continuer` faux après la troisième demande → `null`, et aucune demande de plus.
  - Moteur qui rend `[]` sur une position où il reste des coups → rejet, pas de moment.
  - Moteur interrogé avec `nombre` = nombre de coups légaux pour la confirmation.

- [ ] **Step 4: Tests des textes** — « Ce coup coûte environ 4 pions. » (441) ; « Ce coup coûte environ 2 pions. » (150) ; « Ce coup permet le mat. » ; « Tu avais un mat en 2. » ; suite de 5.Cxf7 : `5…Dxg2 6.Tf1 Dxe4+` ; suite de 7.Fe2 : `7…Cf3#` ; `sanFrancais` d'une promotion : `e8=D`.

- [ ] **Step 5: Vérifier l'échec, coder, vérifier.** Une évaluation par FEN (mémoire locale) ; positions finales décidées par chess.js : mat −9999 pour le camp maté, nulle 0. `npx vitest run --maxWorkers=2 tests/jeu` → tout passe.

- [ ] **Step 6: Commit** — « Parties : recherche des moments clés »

---

### Task 5: Les erreurs dans la Révision

**Files:**
- Create: `src/revision/erreurs.ts`
- Modify: `src/revision/revision.ts` (`faits`)
- Test: `tests/revision/erreurs.test.ts`, `tests/revision/revision.test.ts`

**Interfaces — Produces:** `export function exercicesDesErreurs(p: Progression): Map<string, ExerciceCoup>;`

- [ ] **Step 1: Tests**
  - Une erreur donne un `ExerciceCoup` : même `id`, même `fen`, `lignes: acceptes.map((c) => [c])`, consigne contenant « Cxf7 » et « Trouve mieux », explication contenant « Fxf7+ », sans champ `moteur`.
  - FEN illisible, coup illégal, `acceptes` vide ou `erreurs` qui n'est pas un tableau → ignoré, sans exception.
  - `aReviser`, `exercicesARevoir` et `prochaineRevision` comptent une erreur au palier 0 tout de suite, au palier 1 après 3 jours.
  - `calculerBilan` donne le même résultat avec et sans erreurs de partie.
- [ ] **Step 2: Vérifier l'échec, coder, vérifier.** `faits` réunit `revisables(c)` et `exercicesDesErreurs(p)` ; `revisables` ne change pas (le Bilan l'utilise). Consigne : « Dans ta partie du 25 décembre, tu avais joué Cxf7. Trouve mieux. »
- [ ] **Step 3: Commit** — « Révision : les erreurs de tes parties reviennent »

---

### Task 6: La page « Jouer » : avant et pendant

**Files:**
- Create: `src/jeu/vue-jouer.ts`, `src/jeu/coups-partie.ts`
- Modify: `src/app/routeur.ts`, `src/main.ts`, `src/parcours/vue-carte.ts`, `src/retours/retours.ts` (`decrireOu`), `src/style.css`
- Test: `tests/app/routeur.test.ts`, `tests/jeu/coups-partie.test.ts`, `tests/retours/retours.test.ts`

**Interfaces — Produces:**

```ts
// routeur : | { vue: 'jouer'; partie?: string }   →  #/jouer  et  #/jouer/<id>
// coups-partie.ts (pur)
export function nouvellePartie(camp: 'w' | 'b', niveau: number, maintenant: Date, hasard?: () => number): PartieJouee;
export function avecCoup(p: PartieJouee, uci: string): PartieJouee;
export function peutReprendre(p: PartieJouee): boolean;
export function reprendreCoup(p: PartieJouee): PartieJouee;
export function terminee(p: PartieJouee): PartieJouee; // pose `issue` si la position est finale (issuePartie)
// vue-jouer.ts
export function afficherJouer(racine: HTMLElement, o: {
  progression: () => Progression;
  enregistrer: (p: Progression) => void;
  partie?: string;
  surQuitter: () => void;
  surTheme: (t: Theme) => void;
  surEchiquier: (f: (() => string) | null) => void;
}): () => void;
```

- [ ] **Step 1: Tests**
  - Route : `#/jouer` et `#/jouer/p-abc-12` aller et retour ; `#/jouer/a b` → carte. `decrireOu` → « Jouer ».
  - `reprendreCoup` avec les Blancs après la réponse de Stockfish : enlève 2 demi-coups ; avant la réponse : 1. Le coup de l'élève est ajouté à `repris` avec son FEN ; au-delà de 20, le plus ancien part.
  - `peutReprendre` : faux au départ, faux avec les Noirs après le seul premier coup de Stockfish, faux partie terminée.
  - `terminee` : mat, pat et triple répétition, dans les deux camps. La répétition se calcule en rejouant tous les coups.
- [ ] **Step 2: Vérifier l'échec, coder les fonctions pures et la route, vérifier.**
- [ ] **Step 3: Coder la vue** d'après `.superpowers/maquettes/jouer/`, sur le modèle de boucle à `generation` de `vue-partie.ts`. Chaque coup de l'élève et de Stockfish est enregistré ; rien n'est enregistré avant le premier coup de l'élève. Au retour sur une partie en cours, Stockfish joue si c'est à lui. « Abandonner » demande « Abandonner la partie ? » avec « Oui » et « Non ». Moteur en panne : message et « Réessayer », la partie reste. La fonction de nettoyage termine le moteur et l'échiquier.
- [ ] **Step 4: Bouton d'accueil** juste sous « Continuer » : « ♞ Jouer une partie » ou « ♞ Reprendre la partie ».
- [ ] **Step 5: Vérifier** — tests, types, puis à l'œil : `npx vite build --outDir .superpowers/verif-app/dist --emptyOutDir`, `python3 .superpowers/verif-app/lancer.py`, http://localhost:8766/#/jouer. Contrôler : Blancs, Noirs, au hasard ; reprise d'un coup ; recharger la page en pleine partie ; quitter pendant que Stockfish réfléchit ; promotion ; abandon ; console sans erreur.
- [ ] **Step 6: Commit** — « Jouer : une partie complète contre Stockfish »

---

### Task 7: L'analyse guidée et la fin

**Files:**
- Create: `src/jeu/vue-moments.ts`
- Modify: `src/jeu/vue-jouer.ts`, `src/style.css`
- Test: `tests/jeu/analyse.test.ts` (`themesSurs`)

**Interfaces:**
- Consumes: `analyserPartie`, `texteCout`, `texteSuite`, `sanFrancais`, `repondreMoment`, `enregistrerPartie`, `detecterThemes`.
- Produces:

```ts
// analyse.ts — parmi : mat, fourchette, clouage, decouverte, promotion ; sans doublon
export function themesSurs(moments: Moment[]): Theme[];
// vue-moments.ts
export function afficherMoments(zone: HTMLElement, o: {
  partie: PartieJouee; echiquier: Echiquier; adversaire: () => Adversaire;
  surAnalyse: (m: Moment[]) => void;
  surReponse: (indice: number, trouve: boolean) => void;
  surNouvelle: () => void; surTheme: (t: Theme) => void;
}): () => void;
```

- [ ] **Step 1: Test de `themesSurs`** : un mat en 1 → `['mat']` ; tout moment « mat-rate » → `mat`, même si le mat demande plusieurs coups ; un simple gain de matériel → `[]` ; deux moments de même thème → un seul. Échec, code, succès.
- [ ] **Step 2: Coder la vue.** Points fixés :
  - La flèche du coup joué se pose avec `decorer` **après** l'appel à `attendreCoup`, qui efface les flèches.
  - Après un mauvais coup, attendre 400 ms avant de rappeler `attendreCoup`, sinon la pièce ne revient pas.
  - Accepté si le coup est dans `acceptes`. Sinon « C’est le coup de la partie. Cherche mieux. » ou « Il y a mieux. Essaie encore, ou demande un indice. »
  - `trouve` = accepté au premier essai, sans indice ni réponse affichée.
  - Indice : `decorer` avec la case de départ du meilleur coup, et « Le bon coup part de la case entourée. »
  - « Revoir les moments » rejoue tout sans rappeler `surReponse`.
  - Une partie déjà analysée ne relance pas l'analyse ; on reprend au premier moment sans réponse, ou à l'écran de fin s'il n'y en a plus.
  - Fin : « 2 moments clés, à retrouver dans ta Révision. », ou « Aucune erreur nette dans cette partie. » Si une erreur n'est pas entrée (Révision pleine), le dire.
  - Le focus va sur le titre de chaque nouvel écran ; retours en `aria-live="polite"`.
- [ ] **Step 3: Vérifier** — tests, types, puis à l'œil sur le port 8766 : la partie d'exemple (deux moments) ; bon coup, mauvais coup, indice, réponse ; quitter pendant l'analyse puis « Revoir » ; partie sans erreur ; partie avec les Noirs ; l'erreur apparaît dans la Révision et s'y résout ; thème sombre ; fenêtre de 1024 × 768.
- [ ] **Step 4: Mesurer** dans le navigateur la durée d'analyse d'une partie de 40 coups, et vérifier qu'un seul Worker existe. Attendu : moins de 30 s ; au-delà, en parler à l'utilisateur avant de changer la profondeur.
- [ ] **Step 5: Commit** — « Jouer : les moments clés, un par un »

---

### Task 8: Confidentialité et contrôle final

**Files:**
- Modify: `src/licences/vue-confidentialite.ts`

- [ ] **Step 1:** Dans la liste des données : « (leçons, exercices, ouvertures, parties jouées, temps passé) ».
- [ ] **Step 2:** `npx vitest run --maxWorkers=2`, `python3 -m unittest discover -s tests_serveur`, `npx tsc --noEmit -p .`, `npx tsc --noEmit -p functions`. Attendu : tout passe.
- [ ] **Step 3:** Version en ligne en essai local (configuration « en-ligne » du `launch.json`, port 8788, pseudo d'essai local) : une partie commencée se retrouve après rechargement et après avoir vidé la copie du navigateur.
- [ ] **Step 4: Commit** — « Confidentialité : les parties jouées sont mentionnées »
- [ ] **Step 5:** Relecture de toute la branche, corrections, puis demander à l'utilisateur avant de fusionner. Après la fusion : `npm run contenu && npx vite build`, et il teste en local. Publication seulement après « oui, publie ».
