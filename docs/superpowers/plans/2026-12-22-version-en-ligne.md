# Version en ligne pour les testeurs — plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** mettre l'académie en ligne pour des testeurs sur ordinateur : pseudo unique, test de positionnement, progression et retours enregistrés en ligne, récupérés sur le Mac d'Etienne.

**Architecture:** le même build Vite, publié sur Cloudflare Pages ; les routes `/api/*` sont servies par une Pages Function (même origine, pas de CORS) qui stocke tout dans un espace clé-valeur (KV). La logique serveur est un module pur testé sous Vitest avec un magasin en mémoire ; l'adaptateur Cloudflare est une fine couche. Côté client, un mode « en ligne » (variable de build `VITE_EN_LIGNE=1`) ajoute l'accueil, le pseudo et l'en-tête d'identification ; le mode local (`serveur.py`) ne change pas.

**Tech Stack:** TypeScript, Vite, Vitest, chess.js, Cloudflare Pages + Pages Functions + KV (`wrangler`), Python 3 (récupération des retours, en réutilisant `serveur.py`).

**Spec:** `docs/superpowers/specs/2026-12-22-version-en-ligne-design.md`

## Global Constraints

- Ordinateur seulement : aucun travail spécifique au mobile.
- Identification par **pseudo seul** : 3 à 20 caractères (lettres, chiffres, tiret) ; un pseudo pris ne peut plus être choisi par quelqu'un d'autre.
- Le mode local (`serveur.py`, `Académie.command`) doit continuer de fonctionner exactement comme aujourd'hui ; `tests_serveur` reste vert.
- `sauvegarde/` n'est jamais publié ni mis en ligne ; la clé d'administration vit dans `sauvegarde/en-ligne.json` (dossier déjà ignoré par git).
- Le flux « compte rendu disponible » ne change pas : les retours en ligne finissent dans `sauvegarde/retours.md`, au même format, avec en plus une ligne « Testeur ».
- Textes de l'interface en français, sans mot violent, « dame » et jamais « reine ».
- Licence de l'application : GPL-3.0-or-later.
- Commits terminés par `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

- Deux pseudos qui ne diffèrent que par la casse ou les accents (« Paul », « paul », « Pàul ») : le second est refusé comme déjà pris. → test dans la tâche 1.
- Une progression envoyée par un navigateur en retard (plus ancienne) ne doit rien effacer en ligne : le serveur fusionne avec la copie stockée. → test dans la tâche 1.
- Une requête sans jeton, ou avec le jeton d'un autre pseudo, n'obtient jamais la progression de quelqu'un d'autre (401). → test dans la tâche 1.
- Un testeur qui envoie des dizaines de retours en une minute : refus (429) au-delà de la limite, sans bloquer les autres testeurs. → test dans la tâche 1.
- Un test de positionnement abandonné en cours de route ne valide rien et peut être repris. → test dans la tâche 4.

---

### Task 1: Logique serveur (pseudos, progression, retours, administration)

**Files:**
- Create: `src/en-ligne/api.ts`
- Test: `tests/en-ligne/api.test.ts`

**Interfaces:**
- Consumes: `fusionner(a, b)` de `src/progression/fusion.ts` ; type `Retour` de `src/retours/retours.ts`.
- Produces:
  - `interface Magasin { get(cle: string): Promise<string | null>; put(cle: string, valeur: string): Promise<void>; delete(cle: string): Promise<void>; list(prefixe: string): Promise<string[]> }`
  - `function magasinMemoire(): Magasin` (pour les tests)
  - `function cleDePseudo(pseudo: string): string` — minuscules, accents retirés (NFD), pour l'unicité
  - `function pseudoValide(pseudo: string): boolean` — `/^[\p{L}\p{N}-]{3,20}$/u` après `trim()`
  - `async function traiter(req: Request, env: { magasin: Magasin; cleAdmin: string; maintenant?: () => Date }): Promise<Response>`

Routes de `traiter` (corps et réponses en JSON) :

| Méthode et chemin | Auth | Réponses |
|---|---|---|
| `POST /api/pseudo` `{pseudo}` | — | 201 `{pseudo, jeton}` ; 400 `{erreur:"invalide"}` ; 409 `{erreur:"pris"}` |
| `GET /api/progression` | testeur | 200 progression ; 404 si aucune |
| `PUT /api/progression` | testeur | 204 ; 400 si `version !== 1` ou corps > 5 Mo ; stocke `fusionner(stockée, reçue)` |
| `POST /api/retours` | testeur | 201 ; 200 si l'id existe déjà ; 400 si invalide ; 429 au-delà de 10 envois par minute et par pseudo |
| `GET /api/admin/retours` | admin | 200 `Retour & {pseudo, recuLe}`[] triés par `recuLe` |
| `GET /api/admin/testeurs` | admin | 200 `{pseudo, creeLe, progression}`[] |
| `POST /api/admin/liberer` `{pseudo}` | admin | 204 ; 404 si inconnu — supprime le jeton (pas la progression) |

- Auth testeur : en-tête `Authorization: Pseudo <pseudo>:<jeton>` ; le jeton (32 caractères hexadécimaux, `crypto.getRandomValues`) est stocké haché (SHA-256, `crypto.subtle`). Toute autre valeur → 401.
- Auth admin : `Authorization: Bearer <cleAdmin>` ; sinon 401.
- Clés du magasin : `pseudo:<cle>` → `{pseudo, jetonHache, creeLe}` ; `progression:<cle>` ; `retour:<recuLe ISO>:<id>` ; `limite:<cle>:<AAAAMMJJHHmm>` → compteur.
- Après `liberer`, `POST /api/pseudo` avec ce même pseudo réussit de nouveau et retrouve la progression existante.
- Validation d'un retour : mêmes règles que `retour_valide` de `serveur.py` (id `R-AAAAMMJJ-HHMMSS-xxxx`, texte non vide ≤ 5000 caractères, champs de contexte en chaînes).

- [ ] **Step 1: Write the failing tests** (`tests/en-ligne/api.test.ts`), une requête construite avec `new Request('https://x/api/…', …)` :
  - `réserve un pseudo et renvoie un jeton de 32 caractères hexadécimaux` (201)
  - `refuse un pseudo déjà pris, à la casse et aux accents près` : « Paul » puis « paul » puis « Pàul » → 201, 409, 409
  - `refuse un pseudo invalide` : « ab », un pseudo de 21 caractères, « a b c » → 400
  - `progression : 404, puis enregistrée et relue avec le bon jeton`
  - `progression : 401 sans jeton, avec un faux jeton, ou avec le jeton d'un autre pseudo`
  - `une progression plus ancienne ne fait rien perdre` : PUT d'une progression avec l'étape `a/theorie` validée, puis PUT d'une progression sans elle → GET contient toujours `a/theorie` validée
  - `retours : enregistrés avec le pseudo ; un id en double ne crée pas de doublon`
  - `retours : 429 au 11e envoi dans la même minute, sans gêner un autre testeur` (horloge injectée par `maintenant`)
  - `administration : 401 sans la clé ; liste des retours et des testeurs avec la clé`
  - `liberer : le pseudo peut être repris et retrouve sa progression`

- [ ] **Step 2: Run** `npx vitest run tests/en-ligne/api.test.ts` — Expected: FAIL (module absent).

- [ ] **Step 3: Implement** `src/en-ligne/api.ts` selon le tableau ci-dessus.

- [ ] **Step 4: Run** `npx vitest run && npx tsc --noEmit -p .` — Expected: tout vert.

- [ ] **Step 5: Commit** — « En ligne : logique du serveur (pseudos, progression, retours) ».

### Task 2: Adaptateur Cloudflare et publication

**Files:**
- Create: `functions/api/[[route]].ts`, `wrangler.toml`
- Modify: `package.json` (devDependency `wrangler`, scripts), `.gitignore` (`.wrangler/`)

**Interfaces:**
- Consumes: `traiter`, `Magasin` (tâche 1).
- Produces: script `npm run publier` = `npm run contenu && VITE_EN_LIGNE=1 vite build && wrangler pages deploy dist --project-name academie-echecs`.

- [ ] **Step 1:** `functions/api/[[route]].ts` exporte `onRequest(ctx)` qui enveloppe `ctx.env.ACADEMIE` (KVNamespace) dans un `Magasin` (`list` via `ctx.env.ACADEMIE.list({prefix})` en suivant le curseur) et appelle `traiter(ctx.request, { magasin, cleAdmin: ctx.env.CLE_ADMIN })`.
- [ ] **Step 2:** `wrangler.toml` : `name = "academie-echecs"`, `pages_build_output_dir = "dist"`, liaison KV `ACADEMIE` (l'identifiant est rempli à la tâche 8).
- [ ] **Step 3: Verify locally:** `VITE_EN_LIGNE=1 npx vite build && npx wrangler pages dev dist --kv ACADEMIE --binding CLE_ADMIN=essai`, puis `curl -X POST localhost:8788/api/pseudo -d '{"pseudo":"essai"}'` — Expected: 201 avec un jeton ; un second appel → 409.
- [ ] **Step 4: Commit** — « En ligne : adaptateur Cloudflare Pages ».

### Task 3: Accueil, pseudo et identification côté client

**Files:**
- Create: `src/en-ligne/identite.ts`, `src/en-ligne/vue-accueil.ts`
- Modify: `src/main.ts`, `src/style.css`
- Test: `tests/en-ligne/identite.test.ts`

**Interfaces:**
- Consumes: routes `/api/pseudo` (tâche 1) ; `creerStockage({fetch, cache})` et `creerEnvoiRetours({fetch, cache})` existants.
- Produces:
  - `const EN_LIGNE: boolean` = `import.meta.env.VITE_EN_LIGNE === '1'`
  - `interface Identite { pseudo: string; jeton: string }` ; `lireIdentite(cache): Identite | null` ; `enregistrerIdentite(cache, i)` (clé `academie.identite`)
  - `fetchIdentifie(f: typeof fetch, i: Identite): typeof fetch` — ajoute `Authorization: Pseudo <pseudo>:<jeton>` aux seules URL commençant par `/api/`
  - `reserverPseudo(f: typeof fetch, pseudo: string): Promise<{ ok: true; identite: Identite } | { ok: false; erreur: 'invalide' | 'pris' | 'reseau' }>`
  - `afficherAccueil(racine, { surIdentite: (i: Identite) => void }): () => void`

- [ ] **Step 1: Write the failing tests:** `fetchIdentifie ajoute l'en-tête aux appels /api/ seulement` ; `reserverPseudo traduit 201, 400, 409 et une panne réseau` ; `lireIdentite ignore une valeur abîmée`.
- [ ] **Step 2: Run** `npx vitest run tests/en-ligne/identite.test.ts` — Expected: FAIL.
- [ ] **Step 3: Implement** `identite.ts`, puis `vue-accueil.ts` : titre, deux phrases de présentation, la phrase « Ta progression et tes retours sont enregistrés en ligne pour améliorer l'académie. », un champ pseudo, un message d'erreur clair (« Ce pseudo est déjà pris : choisis-en un autre. », « 3 à 20 caractères : lettres, chiffres ou tiret. », « Connexion impossible : réessaie dans un instant. »).
- [ ] **Step 4:** `main.ts` : si `EN_LIGNE` et aucune identité, afficher l'accueil avant `demarrer()` ; dans `demarrer`, passer `fetchIdentifie(window.fetch, identite)` à `creerStockage` et à `creerEnvoiRetours` quand `EN_LIGNE`. Sans `EN_LIGNE`, rien ne change.
- [ ] **Step 5: Run** `npx vitest run && npx tsc --noEmit -p . && python3 -m unittest discover tests_serveur` — Expected: vert.
- [ ] **Step 6: Commit** — « En ligne : accueil et pseudo ».

### Task 4: Logique du test de positionnement

**Files:**
- Create: `src/positionnement/positionnement.ts`
- Modify: `src/progression/types.ts`, `src/progression/fusion.ts`, `serveur.py` (`fusionner`)
- Test: `tests/positionnement/positionnement.test.ts`, `tests/progression/fusion.test.ts`, `tests_serveur/` (cas de fusion)

**Interfaces:**
- Consumes: `Catalogue`, `estExercice`, `SEUIL_REUSSITE` (0,8) de `src/progression/score.ts`.
- Produces:
  - `Progression.positionnement?: { date: string; niveauxValides: number[]; niveauStockfish: number }` — la fusion (TS et Python) garde celui dont `date` est la plus récente
  - `QUESTIONS_PAR_NIVEAU = 8`
  - `questionsDuNiveau(c: Catalogue, niveau: number, hasard?: () => number): BlocExercice[]` — 8 exercices tirés de l'examen du niveau, sans répétition
  - `niveauReussi(nbReussis: number, nbQuestions: number): boolean` — `nbReussis / nbQuestions >= SEUIL_REUSSITE`
  - `positionsDeJeu(c: Catalogue): ExerciceCoup[]` — 6 exercices « trouve le coup » sans `moteur`, dont les thèmes contiennent `mat`, `fourchette`, `clouage` ou `gain` : 2 du niveau 0, 2 du niveau 1, 2 du niveau 2, choisis de façon déterministe (les premiers dans l'ordre du catalogue, bonus compris)
  - `niveauStockfish(nbReussies: number): number` — 0–1 → 0 (Débutant), 2–3 → 1 (Facile), 4 → 2 (Moyen), 5–6 → 3 (Fort)
  - `appliquerPositionnement(p: Progression, r: { niveauxValides: number[]; niveauStockfish: number }, maintenant: Date): Progression` — chaque niveau validé reçoit `examens[n] = {validee: true, meilleurScore: 1, tentatives: 0, derniere}` (sans baisser un résultat existant) et `positionnement` est renseigné

- [ ] **Step 1: Write the failing tests:** `8 questions distinctes tirées de l'examen` ; `niveauReussi au seuil de 80 %` (6/8 → faux, 7/8 → vrai) ; `positionsDeJeu : 6 positions, deux par niveau` ; `niveauStockfish par tranches` ; `appliquerPositionnement valide les examens et ouvre le niveau suivant` (via `etatNiveau`) ; `sans niveau validé, rien n'est validé (test abandonné ou raté)` ; fusion TS et Python : `le positionnement le plus récent l'emporte`.
- [ ] **Step 2: Run** `npx vitest run tests/positionnement tests/progression` — Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** `npx vitest run && npx tsc --noEmit -p . && python3 -m unittest discover tests_serveur` — Expected: vert.
- [ ] **Step 5: Commit** — « Test de positionnement : logique ».

### Task 5: Page du test de positionnement

**Files:**
- Create: `src/positionnement/vue-positionnement.ts`
- Modify: `src/app/routeur.ts` (route `{ vue: 'positionnement' }`, `#/positionnement`), `src/retours/retours.ts` (`decrireOu` → « Test de positionnement »), `src/main.ts`, `src/parcours/vue-carte.ts`, `tests/app/routeur.test.ts`

**Interfaces:**
- Consumes: tâche 4 ; `afficherSequence` (mode `'examen'`, `surExercice` pour compter les réussites, `surTermine` pour passer à l'étape suivante) ; `CLE_NIVEAU` de `src/jeu/vue-partie.ts`.
- Produces: `afficherPositionnement(racine, c: Catalogue, o: { surFin: (r: { niveauxValides: number[]; niveauStockfish: number }) => void; surQuitter: () => void }): () => void`.

- [ ] **Step 1:** test de routeur `analyserRoute('#/positionnement')` et `versHash` ; Run → FAIL ; ajouter la route → PASS.
- [ ] **Step 2: Implement** la page : écran d'introduction (« Une quinzaine de minutes. Tu peux t'arrêter quand tu veux : rien n'est validé tant que tu n'as pas fini. ») ; partie *Connaissances* niveau par niveau (0, 1, 2), arrêt au premier niveau raté ; partie *Jeu* avec les 6 positions ; écran de résultat (« Tu commences au niveau N. Stockfish te sera proposé au niveau « Facile ». »). À la fin : `surFin`, qui appelle `appliquerPositionnement`, enregistre, écrit `CLE_NIVEAU` et revient au parcours.
- [ ] **Step 3:** en mode en ligne, après l'accueil d'un nouveau pseudo, ouvrir `#/positionnement` ; sur le parcours, bouton « 🎯 Test de positionnement » tant que `progression.positionnement` est absent (dans les deux modes).
- [ ] **Step 4: Verify** dans l'app de test (`.superpowers/verif-app`, port 8766) : faire le test en ratant le niveau 1 → le parcours ouvre le niveau 1 et pas le 2 ; `shasum -c .superpowers/verif-app/avant.sha` OK.
- [ ] **Step 5: Run** `npx vitest run && npx tsc --noEmit -p .` ; **Commit** — « Test de positionnement : page ».

### Task 6: Commandes d'administration sur le Mac

**Files:**
- Create: `scripts/en-ligne/recuperer_retours.py`, `scripts/en-ligne/testeurs.ts`
- Modify: `serveur.py` (`CHAMPS_RETOUR` : ajouter `("pseudo", "Testeur", False)` en premier), `package.json` (scripts `retours`, `testeurs`)
- Test: `tests_serveur/test_recuperer_retours.py`

**Interfaces:**
- Consumes: `GET /api/admin/retours`, `GET /api/admin/testeurs`, `POST /api/admin/liberer` (tâche 1) ; `serveur.CompteRendu`, `serveur.retour_valide`.
- Produces: `sauvegarde/en-ligne.json` = `{ "url": "https://…", "cleAdmin": "…" }` (créé à la tâche 8) ; `npm run retours` ; `npm run testeurs` et `npm run testeurs -- liberer <pseudo>`.

- [ ] **Step 1: Write the failing test:** `recuperer(retours, dossier)` ajoute chaque retour valide à `retours.md` avec la ligne « - Testeur : … », ignore les doublons, et renvoie le nombre de nouveaux retours.
- [ ] **Step 2: Run** `python3 -m unittest tests_serveur.test_recuperer_retours` — Expected: FAIL.
- [ ] **Step 3: Implement** `recuperer_retours.py` (lit la configuration, `urllib.request` avec `Authorization: Bearer`, puis `CompteRendu.ajouter`) ; affiche « N nouveaux retours ajoutés à sauvegarde/retours.md ».
- [ ] **Step 4: Implement** `testeurs.ts` : tableau `pseudo · inscrit le · niveau de départ · étapes validées · dernier passage`, puis les 5 exercices les plus ratés tous testeurs confondus ; sous-commande `liberer`.
- [ ] **Step 5: Run** `python3 -m unittest discover tests_serveur && npx vitest run` ; **Commit** — « En ligne : récupération des retours et suivi des testeurs ».

### Task 7: Licence et page « Licences et code source »

**Files:**
- Create: `LICENSE` (texte de la GPL-3.0, copié de `node_modules/chessground/LICENSE`), `src/licences/vue-licences.ts`
- Modify: `package.json` (`"license": "GPL-3.0-or-later"`), `src/app/routeur.ts` (`#/licences`), `src/retours/retours.ts`, `src/main.ts`, `src/parcours/vue-carte.ts` (lien discret en bas du parcours), `tests/app/routeur.test.ts`

- [ ] **Step 1:** test de routeur pour `#/licences` → FAIL → route → PASS.
- [ ] **Step 2:** la page liste, avec licence et lien vers le code : l'Académie (GPL-3.0-or-later, lien vers le dépôt public — constante `URL_CODE_SOURCE`, remplie à la tâche 8) ; Stockfish et stockfish.js 19.0.1 (GPL-3.0) ; chessground 9.2.1 (GPL-3.0) ; pièces cburnett de Colin M.L. Burnett (GPL-2.0-or-later) ; chess.js 1.4.0 (BSD-2-Clause) ; markdown-it 15.0.3 (MIT). Elle renvoie aussi vers `moteur/Copying.txt`.
- [ ] **Step 3: Run** `npx vitest run && npx tsc --noEmit -p .` ; **Commit** — « Licence GPL et page des licences ».

### Task 8: Mise en ligne (avec Etienne)

Étapes qu'Etienne fait lui-même : créer un compte GitHub et un compte Cloudflare ; `npx wrangler login`.

- [ ] **Step 1:** `npx wrangler kv namespace create ACADEMIE` → reporter l'identifiant dans `wrangler.toml`.
- [ ] **Step 2:** générer une clé d'administration aléatoire, l'écrire dans `sauvegarde/en-ligne.json` et la déclarer : `npx wrangler pages secret put CLE_ADMIN --project-name academie-echecs`.
- [ ] **Step 3:** Etienne crée le dépôt public ; pousser `main` (avec son accord) ; reporter l'URL dans `URL_CODE_SOURCE`.
- [ ] **Step 4:** `npm run publier` ; reporter l'URL du site dans `sauvegarde/en-ligne.json`.
- [ ] **Step 5: Smoke test** sur l'URL publique : choisir un pseudo, faire le test de positionnement, signaler un passage ; puis `npm run retours` → le retour apparaît dans `sauvegarde/retours.md` avec « Testeur » ; `npm run testeurs` → le pseudo apparaît.
- [ ] **Step 6: Commit** — « Mise en ligne : configuration ».
