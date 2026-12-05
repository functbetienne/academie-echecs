# Académie d'échecs — Plan 2 : Vérification du contenu par Stockfish

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Chaque construction du contenu (`npm run contenu`) fait vérifier par Stockfish tous les exercices de coups et toutes les évaluations annoncées, et échoue avec un message précis au moindre problème.

**Architecture:** Trois couches. (1) `scripts/moteur/stockfish.ts` pilote Stockfish 19 (WASM, version complète mono-thread) en UCI depuis Node et renvoie des analyses brutes. (2) `scripts/moteur/regles.ts` contient les règles pures du spec §8 bis (seuils, unicité, fourchettes d'évaluation), testées sans moteur. (3) `scripts/moteur/verifier.ts` parcourt le catalogue, demande les analyses (via un cache versionné `contenu/verifications.json`) et applique les règles. Le cache stocke des analyses, pas des verdicts : changer une règle ne demande pas de tout réanalyser.

**Tech Stack:** stockfish 19.0.1 (npm, moteur `single`), TypeScript, tsx, Vitest.

**Spec:** `docs/superpowers/specs/2026-12-05-academie-echecs-design.md` (§8 bis)

**Plans suivants :** Plan 3 — contenu niveau 0 complet et niveau 1 (six pièces), écrit sous cette vérification. Plan 4 — adversaires et partie d'application. Plan 5 — bibliothèque, puzzles Lichess, échauffement.

## Global Constraints

- Moteur de vérification : `require('stockfish')('single')` (Stockfish 19 complet, mono-thread), **profondeur 18**, **MultiPV 5**, table de hachage vidée (`ucinewgame`) avant chaque position pour des résultats reproductibles.
- Seuils (spec §8 bis) : coup attendu à **≤ 30 centipions** du meilleur ; tout autre coup à **< 150 centipions** du meilleur doit figurer parmi les coups acceptés ; un mat en *n* accepte un coup attendu qui mate en **≤ n + 2**.
- Équivalence mat → centipions : mat en *k* pour le camp au trait = `100000 − 100·k` ; mat subi en *k* = `−(100000 − 100·k)`.
- Fourchettes d'évaluation, du point de vue des Blancs, en centipions : `=` ∈ [−50, 50] ; `+=` ∈ ]50, 200] ; `=+` ∈ [−200, −50[ ; `+-` > 200 ; `-+` < −200 ; `#` : un mat est annoncé (pour l'un ou l'autre camp).
- `moteur="libre"` sur un exercice : légalité seulement (déjà vérifiée), aucune analyse.
- Le moteur n'est jamais empaqueté dans l'app par ce plan (dépendance de développement).
- Le cache `contenu/verifications.json` est versionné (commité) ; clés triées pour des diffs lisibles.
- Messages d'erreur en français, avec fichier/module, identifiant d'exercice, FEN et raison.

## Review Focus

1. **Exercice côté Noirs** : la perspective du score (camp au trait) est convertie correctement pour `eval` (point de vue des Blancs) et ne l'est pas pour la comparaison des coups (camp au trait). → tests dans la tâche 2.
2. **Position sans coup légal** (mat ou pat dans un bloc `position` avec `eval`) : pas de plantage ; `eval="#"` accepté pour un mat déjà sur l'échiquier, `=` pour un pat. → test dans la tâche 2 et gestion dans la tâche 3.
3. **Le coup attendu n'est pas dans les 5 meilleurs** : son score est obtenu par une analyse dédiée (`searchmoves`), sans quoi l'exercice serait déclaré faux à tort ou juste à tort. → test dans la tâche 4.
4. **Le moteur se bloque ou plante** : délai maximal par analyse (60 s), message clair, processus terminé, construction en échec plutôt que suspendue. → test dans la tâche 3.
5. **Cache périmé** : une FEN ou une ligne modifiée produit une nouvelle clé ; une entrée inutilisée est retirée du cache à la fin d'une construction réussie. → test dans la tâche 4.

---

## Structure des fichiers

```
scripts/moteur/stockfish.ts     pilote UCI (Node) : analyser(fen, options)
scripts/moteur/regles.ts        règles pures : scores, coup attendu, évaluation
scripts/moteur/verifier.ts      parcours du catalogue + cache
scripts/contenu/construire.ts   (modifié) appelle la vérification
scripts/contenu/analyser.ts     (modifié) attributs moteur="libre" et eval
src/contenu/types.ts            (modifié) Position.eval, ExerciceCoup.moteur
contenu/verifications.json      cache des analyses (généré, commité)
contenu/niveau-0/*.md           (modifié) moteur="libre" sur les exercices de notation
tests/moteur/regles.test.ts
tests/moteur/stockfish.test.ts  (intégration, lent)
tests/moteur/verifier.test.ts
```

---

### Task 1: Attributs `moteur` et `eval` dans le format de contenu

**Files:**
- Modify: `src/contenu/types.ts`, `scripts/contenu/analyser.ts`, `contenu/niveau-0/01-echiquier.md`, `contenu/niveau-0/examen.md`
- Test: `tests/contenu/analyser.test.ts`

**Interfaces:**
- Produces :
  - `export type Eval = '=' | '+=' | '=+' | '+-' | '-+' | '#';` et `export const EVALS: Eval[]` dans `types.ts`.
  - `Position` gagne `eval?: Eval` ; le bloc `exercice-coup` gagne `moteur?: 'libre'`.
  - Syntaxe : `::: position fen="…" eval="+-"` ; `::: coup fen="…" solution="…" moteur="libre"`.
  - En-tête de documentation de `analyser.ts` mis à jour (deux attributs).

- [ ] **Step 1: Tests qui échouent** :
  - `lit l'évaluation annoncée d'une position` → `position.eval === '+-'`.
  - `refuse une évaluation inconnue` (`eval="++"`) → `ErreurContenu`.
  - `lit moteur="libre" sur un exercice` → `ex.moteur === 'libre'` ; sans l'attribut → `ex.moteur` indéfini.
  - `refuse une valeur de moteur inconnue` (`moteur="off"`) → `ErreurContenu`.
- [ ] **Step 2:** Run `npx vitest run tests/contenu` → FAIL.
- [ ] **Step 3:** Implémenter dans `lirePosition` et dans la branche `coup` de `analyserBlocs`.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Ajouter `moteur="libre"` aux exercices de coups du module « L'échiquier » et de l'examen du niveau 0 (ce sont des exercices de notation). `npm run contenu` → catalogue construit.
- [ ] **Step 6:** Commit `feat(contenu): attributs moteur et eval`.

---

### Task 2: Règles de vérification (pures)

**Files:**
- Create: `scripts/moteur/regles.ts`, `tests/moteur/regles.test.ts`

**Interfaces:**
- Consumes: `Eval` (tâche 1).
- Produces :

```ts
/** Score UCI, du point de vue du camp au trait. */
export type Score = { cp: number } | { mat: number };   // mat > 0 : le camp au trait mate ; < 0 : il est maté
export interface Ligne { coup: string; score: Score }      // coup UCI, MultiPV trié du meilleur au moins bon
export function enCentipions(s: Score): number;            // mat k → ±(100000 − 100·|k|)
export function pointDeVueBlancs(s: Score, trait: 'w' | 'b'): Score;
export function verifierCoupsAttendus(
  meilleures: Ligne[],                       // MultiPV 5, non vide
  attendus: Map<string, Score>,              // coups acceptés à ce demi-coup → leur score (camp au trait)
): string[];                                 // liste de problèmes (vide = OK), en français
export function verifierEval(annoncee: Eval, s: Score | null, trait: 'w' | 'b', etat: 'mat' | 'pat' | 'normal'): string | null;
```

Règles de `verifierCoupsAttendus` :
- `meilleur = enCentipions(meilleures[0].score)`.
- Pour chaque coup attendu : si le meilleur est un mat en *n* > 0, le coup attendu doit être un mat en *k* avec `0 < k ≤ n + 2` ; sinon `meilleur − enCentipions(score) ≤ 30`. Problème : « Le coup attendu e2e4 perd 0,45 pion par rapport au meilleur coup d2d4. »
- Pour chaque ligne de `meilleures` dont le coup n'est pas attendu :
  - si le meilleur est un mat : problème seulement si ce coup mate **au moins aussi vite** que le plus rapide des coups attendus (un mat plus lent peut être refusé, comme sur Lichess) ;
  - sinon : problème si `meilleur − enCentipions(score) < 150`.
  - Message : « Le coup g1f3 est presque aussi bon (−0,20) mais n'est pas accepté : ajoute-le aux solutions ou change la position. »

Règles de `verifierEval` : `etat === 'mat'` → seul `#` est accepté ; `etat === 'pat'` → seul `=` ; sinon convertir au point de vue des Blancs et appliquer les fourchettes des Global Constraints (`#` exige un score `mat`).

- [ ] **Step 1: Tests qui échouent** :
  - `enCentipions` : `{cp: 35}` → 35 ; `{mat: 1}` → 99900 ; `{mat: -2}` → −99800.
  - `pointDeVueBlancs({cp: 80}, 'b')` → `{cp: -80}` ; `({mat: 3}, 'b')` → `{mat: -3}`.
  - `coup attendu meilleur : aucun problème`.
  - `coup attendu à 30 cp : accepté ; à 31 cp : refusé` (message contient « perd 0,31 pion »).
  - `alternative à 149 cp non listée : problème` (message contient le coup alternatif) ; `à 150 cp : aucun problème`.
  - `alternative listée parmi les attendus : aucun problème`.
  - `mat en 2 attendu quand le meilleur mate en 1 : accepté` ; `mat en 4 quand le meilleur mate en 1 : refusé` ; `coup non matant quand un mat existe : refusé`.
  - `mat en 1 attendu, autre coup matant en 2 non listé : aucun problème` ; `autre coup matant aussi en 1 non listé : problème`.
  - `verifierEval` : `('+-', {cp: 250}, 'w', 'normal')` → null ; `('+-', {cp: 250}, 'b', 'normal')` → problème (les Noirs au trait sont à +2,5 donc les Blancs à −2,5) ; `('=', {cp: -50}, 'w', 'normal')` → null ; `('+=', {cp: 50}, 'w', 'normal')` → problème ; `('#', {mat: -3}, 'w', 'normal')` → null ; `('#', null, 'b', 'mat')` → null ; `('=', null, 'w', 'pat')` → null ; `('+-', null, 'w', 'mat')` → problème.
- [ ] **Step 2:** Run `npx vitest run tests/moteur/regles.test.ts` → FAIL.
- [ ] **Step 3:** Implémenter. Format des pions dans les messages : virgule française, deux décimales (`0,31`).
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat(moteur): règles de vérification`.

---

### Task 3: Pilote Stockfish

**Files:**
- Create: `scripts/moteur/stockfish.ts`, `tests/moteur/stockfish.test.ts`
- Modify: `package.json` (`npm i -D -E stockfish@19.0.1`)

**Interfaces:**
- Consumes: `Score`, `Ligne` (tâche 2).
- Produces :

```ts
export interface Moteur {
  /** MultiPV complet (au plus `multipv` lignes), à profondeur fixe ; [] si aucun coup légal. */
  analyser(fen: string, o: { profondeur: number; multipv: number; coups?: string[] }): Promise<Ligne[]>;
  terminer(): void;
}
export function creerMoteur(o?: { delaiMs?: number; saveur?: string }): Promise<Moteur>; // saveur défaut 'single', délai 60000
```

Comportement :
- Chargement via `createRequire(import.meta.url)('stockfish')(saveur, surLigne)` ; attendre `uciok` puis `readyok`.
- Une seule analyse à la fois (file de promesses).
- Avant chaque analyse : `ucinewgame`, `isready`/`readyok`, `setoption name MultiPV value N`, `position fen …`, `go depth D [searchmoves …]`.
- Conserver, pour chaque `multipv`, la dernière ligne `info` de profondeur `D` ; résoudre sur `bestmove`. `bestmove (none)` → `[]`.
- Délai dépassé : `terminer()` puis rejet avec « Stockfish n'a pas répondu en 60 s pour la position <fen> ».

- [ ] **Step 1: Tests qui échouent** (intégration, `{ timeout: 60000 }`) :
  - `trouve le mat du berger` : FEN `r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4`, profondeur 12, MultiPV 3 → `lignes[0]` égal à `{coup: 'h5f7', score: {mat: 1}}`, `lignes.length === 3`.
  - `searchmoves restreint l'analyse` : même FEN, `coups: ['h5d1']` → une seule ligne de coup `h5d1` au score `cp` négatif.
  - `position sans coup légal` (mat déjà joué : `r1bqkb1r/pppp1Qpp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 4`) → `[]`.
  - `délai dépassé` : `creerMoteur({delaiMs: 1})` puis `analyser(…, {profondeur: 30, multipv: 5})` → rejet dont le message contient « n'a pas répondu ».
- [ ] **Step 2:** Run `npx vitest run tests/moteur/stockfish.test.ts` → FAIL.
- [ ] **Step 3:** Installer `stockfish`, implémenter.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat(moteur): pilote Stockfish pour Node`.

---

### Task 4: Vérification du catalogue et cache

**Files:**
- Create: `scripts/moteur/verifier.ts`, `tests/moteur/verifier.test.ts`

**Interfaces:**
- Consumes: `Catalogue`, `Bloc` (types), `Moteur` (tâche 3), règles (tâche 2).
- Produces :

```ts
export type Analyseur = (fen: string, o: { profondeur: number; multipv: number; coups?: string[] }) => Promise<Ligne[]>;
export interface Cache { [cle: string]: Ligne[] }       // clé : `${fen}|p${profondeur}|m${multipv}|${coups.join(',') || '*'}`
export interface Probleme { ou: string; id?: string; fen: string; raison: string }
export async function verifierCatalogue(c: Catalogue, analyser: Analyseur, cache: Cache): Promise<{ problemes: Probleme[]; cache: Cache; analyses: number }>;
```

Comportement :
- Blocs parcourus : toutes les étapes de tous les modules, les bonus, les examens. `ou` = `"<moduleId> › <idEtape>"`, `"<moduleId> › bonus"` ou `"examen <niveau>"`.
- **Exercice de coups** (sauf `moteur: 'libre'`) : pour chaque préfixe de demi-coups de l'élève (indices pairs) commun à au moins une ligne, calculer la position (chess.js), l'ensemble des coups acceptés à ce demi-coup (toutes les lignes partageant le préfixe), analyser en MultiPV 5 ; pour chaque coup accepté absent du MultiPV, analyser avec `coups: [ce coup]` (MultiPV 1). Appliquer `verifierCoupsAttendus`. Chaque position n'est analysée qu'une fois par préfixe.
- **Position avec `eval`** (bloc texte ou QCM) : état `mat`/`pat`/`normal` d'après chess.js ; si `normal`, analyser en MultiPV 1 ; appliquer `verifierEval`.
- Le cache sert d'abord ; `analyses` compte les appels réels à `analyser`. Le cache renvoyé ne contient **que** les clés utilisées par ce catalogue (les entrées périmées disparaissent).

- [ ] **Step 1: Tests qui échouent** (faux `analyser` déterministe qui enregistre ses appels ; catalogue construit en mémoire) :
  - `exercice moteur libre : aucune analyse`.
  - `exercice juste : aucun problème` et une seule analyse MultiPV 5 pour une ligne d'un seul coup.
  - `ligne élève–app–élève : deux positions analysées` (préfixes `[]` et `[c1, r1]`).
  - `deux lignes au même préfixe : coups acceptés réunis` (pas de problème « alternative » pour le coup de l'autre ligne).
  - `coup attendu absent du MultiPV : analyse dédiée avec searchmoves` (le faux analyseur reçoit `coups: ['a2a3']`).
  - `problème renvoyé avec ou, id, fen et raison`.
  - `eval vérifiée sur un bloc texte` ; `eval="#" sur une position déjà matée : aucune analyse, aucun problème`.
  - `le cache évite les analyses` (second appel avec le cache renvoyé → `analyses === 0`).
  - `le cache ne garde que les clés utiles` (une clé étrangère passée en entrée est absente en sortie).
- [ ] **Step 2:** Run `npx vitest run tests/moteur/verifier.test.ts` → FAIL.
- [ ] **Step 3:** Implémenter.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat(moteur): vérification du catalogue avec cache`.

---

### Task 5: Brancher la vérification sur la construction

**Files:**
- Modify: `scripts/contenu/construire.ts`, `package.json`
- Create: `contenu/verifications.json` (généré)

**Interfaces:**
- Consumes: `construire` (existant), `verifierCatalogue`, `creerMoteur`.
- Produces : `npm run contenu` = construire + vérifier + écrire le catalogue. Option `--sans-moteur` (script `contenu:rapide`) pour itérer sur le texte ; `build` utilise toujours la vérification complète.

Comportement du point d'entrée :
1. `construire(contenu)` (erreurs de contenu → sortie 1 comme aujourd'hui).
2. Lire `contenu/verifications.json` (absent → `{}`).
3. Démarrer le moteur **seulement** si des clés manquent au cache (sinon aucune analyse : construction rapide).
4. `verifierCatalogue` ; afficher « Vérification moteur : N analyse(s), M problème(s). »
5. Problèmes → les afficher un par un (`✗ <ou> [<id>] <fen>\n  <raison>`), **ne pas** écrire le catalogue, sortie 1. Le cache est tout de même enregistré (les analyses faites ne sont pas perdues).
6. Sinon écrire le cache (clés triées, une entrée par ligne) et le catalogue.

- [ ] **Step 1:** Implémenter ; `"contenu": "tsx scripts/contenu/construire.ts"`, `"contenu:rapide": "tsx scripts/contenu/construire.ts --sans-moteur"`.
- [ ] **Step 2: Vérification d'échec** : ajouter temporairement à `01-echiquier.md` (étape Exercices) l'exercice `::: coup fen="r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4" solution="h5d1"` → Run `npm run contenu` → Expected : sortie 1, message contenant `n0-echiquier › exercices` et « perd ». Retirer l'exercice.
- [ ] **Step 3: Vérification d'unicité** : exercice temporaire au départ `solution="e2e4"` sans `moteur="libre"` → Expected : sortie 1, message « presque aussi bon » citant un autre premier coup. Retirer.
- [ ] **Step 4: Vérification nominale** : `npm run contenu` → Expected : « Vérification moteur : … 0 problème(s) », catalogue écrit ; relancé une seconde fois → « 0 analyse(s) » en moins de 5 s.
- [ ] **Step 5:** `npm test`, `npm run build` → PASS.
- [ ] **Step 6:** Commit `feat(contenu): la construction vérifie le contenu avec Stockfish` (inclure `contenu/verifications.json`).
