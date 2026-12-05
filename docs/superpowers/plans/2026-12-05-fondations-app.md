# Académie d'échecs — Plan 1 : Fondations de l'app

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Une app web locale, lancée d'un double-clic, qui affiche le parcours guidé, lit des leçons en mode « livre interactif », fait faire des exercices sur l'échiquier, verrouille strictement la progression et la sauvegarde sur disque — démontrée avec un premier module réel du niveau 0.

**Architecture:** Le contenu est écrit en Markdown enrichi (`contenu/`) et compilé à la construction en un seul `catalogue.json`. L'app (TypeScript + Vite, sans framework) lit ce catalogue ; la logique pure (exercices, score, verrou) est isolée et testée ; l'interface (échiquier Chessground, vue leçon, carte) s'appuie dessus. Un petit serveur Python (bibliothèque standard) sert l'app et écrit la progression dans `sauvegarde/progression.json`.

**Tech Stack:** TypeScript 7, Vite 8, Vitest 5, chessground 9.2.1, chess.js 1.4.0, markdown-it 15, yaml 2, tsx 4 ; Python 3.9 (stdlib, `unittest`).

**Spec:** `docs/superpowers/specs/2026-12-05-academie-echecs-design.md`

**Découpage de la première livraison (§7 du spec) en plans successifs** — chacun produit un logiciel utilisable :
1. **Ce plan** — fondations (moteur de l'app, format de contenu, verrou, sauvegarde, un module réel).
2. Contenu niveau 0 complet + niveau 1 (six pièces).
3. Adversaires à caractère (Stockfish), partie d'application, chaturanga/shatranj (Fairy-Stockfish).
4. Bibliothèque complète (fiches, frise, liste de lecture, textes du domaine public), puzzles Lichess, échauffement à répétition espacée.

## Global Constraints

- **Hors ligne à l'exécution** : aucune requête réseau hors `127.0.0.1` ; toutes les dépendances sont empaquetées dans `dist/` (pas de CDN, pas de Google Fonts).
- Toute l'interface et tout le contenu sont **en français** ; identifiants de code en français.
- Serveur : Python **3.9** compatible (pas de `match`, pas d'annotations `X | Y`), bibliothèque standard uniquement, écoute sur **`127.0.0.1:8765`** (port fixe).
- **Seuil de réussite : 80 %** (`SEUIL_REUSSITE = 0.8`) pour les contrôles d'étape, les évaluations de module et les examens de niveau.
- Ordre des étapes d'un module : **Histoire → Théorie → Démonstration → Exercices → Pièges → Limites → Évaluation** (sous-ensemble autorisé, l'Évaluation est obligatoire et toujours la dernière ; une section « Bonus » facultative suit).
- Verrou strict à trois niveaux, toujours dans l'ordre (étape → module → niveau) ; validation directe possible via l'évaluation d'un module ouvert ou l'examen d'un niveau ouvert.
- Une étape ou un module validé reste **toujours accessible** ; l'élément sur lequel on bloque aussi, ainsi que ses exercices supplémentaires.
- Interface minimaliste : disposition « livre interactif » — texte qui défile à gauche, échiquier fixé à droite.
- Dépôt git initialisé à la tâche 1 ; `.superpowers/`, `node_modules/`, `dist/`, `sauvegarde/`, `public/contenu/` ignorés.

## Review Focus

1. **Le serveur est arrêté ou l'écriture échoue** : l'app ne perd rien — elle garde la progression en cache local, affiche « Sauvegarde hors ligne » et réessaie ; au retour du serveur, la version la plus récente gagne. → test dans la tâche 6.
2. **`progression.json` corrompu** (JSON invalide, fichier tronqué) : le serveur ne l'écrase pas, le renomme en `progression.corrompu-<horodatage>.json` et renvoie la copie quotidienne valide la plus récente. → test dans la tâche 2.
3. **Le contenu change après des mois de progression** (étape ajoutée, module ajouté) : un module dont l'évaluation est validée reste validé ; les identifiants inconnus sont ignorés sans erreur. → test dans la tâche 5.
4. **Promotion et sous-promotion dans un exercice** : le joueur choisit la pièce ; `e7e8n` n'est pas confondu avec `e7e8q`. → test dans la tâche 4 et sélecteur dans la tâche 7.
5. **Double lancement** (`Académie.command` cliqué deux fois, serveur déjà actif) : pas d'erreur, le navigateur s'ouvre simplement sur l'app. → test dans la tâche 2.

---

## Structure des fichiers

```
Académie.command                 lanceur double-clic
serveur.py                       serveur local + API de sauvegarde
tests_serveur/test_serveur.py    tests unittest du serveur
package.json, tsconfig.json, vite.config.ts, index.html
contenu/
  glossaire.md                   termes cliquables (## Terme)
  niveau-0/niveau.yaml           titre du niveau
  niveau-0/01-echiquier.md       module réel « L'échiquier »
  niveau-0/examen.md             examen de passage du niveau 0
scripts/contenu/analyser.ts      Markdown enrichi → objets typés
scripts/contenu/construire.ts    contenu/ → public/contenu/catalogue.json
src/contenu/types.ts             types partagés du catalogue
src/exercices/coup.ts            vérification d'un exercice de coups
src/exercices/qcm.ts             vérification d'un QCM
src/progression/types.ts         modèle Progression
src/progression/score.ts         score et seuil
src/progression/verrou.ts        règles d'ouverture/validation
src/progression/stockage.ts      chargement/enregistrement (serveur + cache)
src/progression/temps.ts         temps d'étude par jour, série
src/echiquier/echiquier.ts       Chessground + chess.js + promotion
src/lecon/vue-lecon.ts           livre interactif (étape, examen, bonus)
src/lecon/glossaire.ts           bulles de glossaire + panneau D
src/parcours/vue-carte.ts        carte du parcours + statistiques
src/app/routeur.ts               routes par hash
src/main.ts, src/style.css
tests/…                          tests Vitest miroir de src/ et scripts/
```

---

### Task 1: Dépôt et outillage

**Files:**
- Create: `.gitignore`, `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `src/main.ts`, `tests/outillage.test.ts`

**Interfaces:**
- Produces: scripts npm `contenu` (`tsx scripts/contenu/construire.ts`), `dev` (`npm run contenu && vite`), `build` (`npm run contenu && vite build`), `test` (`vitest run`). Vite `base: './'`, sortie `dist/`.

- [ ] **Step 1:** `git init`, créer `.gitignore` (`node_modules/`, `dist/`, `sauvegarde/`, `public/contenu/`, `.superpowers/`, `__pycache__/`).
- [ ] **Step 2:** `npm init -y` puis installer en versions exactes : `npm i chessground@9.2.1 chess.js@1.4.0 markdown-it@15.0.3` et `npm i -D typescript vite vitest tsx yaml@2.9.1 @types/markdown-it`. Ajouter les scripts ci-dessus ; `"type": "module"`.
- [ ] **Step 3:** Écrire `tests/outillage.test.ts` : `expect(new Chess().moves().length).toBe(20)` (import de `chess.js`).
- [ ] **Step 4:** Run `npx vitest run` → Expected: 1 test PASS.
- [ ] **Step 5:** `index.html` (`<html lang="fr">`, `<div id="app">`, script `src/main.ts`) ; `main.ts` affiche « Académie ». Run `npx vite build` → Expected: `dist/index.html` créé, aucune URL externe dans `dist/` (`grep -r "https://" dist/` vide).
- [ ] **Step 6:** Commit (inclure `docs/`) : `git commit -m "chore: initialise le dépôt et l'outillage"`.

---

### Task 2: Serveur local et sauvegarde sur disque

**Files:**
- Create: `serveur.py`, `tests_serveur/test_serveur.py`, `Académie.command`

**Interfaces:**
- Produces:
  - `GET /api/progression` → `200` + JSON ; `404` si aucune sauvegarde.
  - `PUT /api/progression` (corps JSON ≤ 5 Mo, doit contenir `"version"`) → `204` ; `400` si JSON invalide ou sans `version` ; `413` si trop gros.
  - Tout autre chemin : fichiers statiques de `dist/`.
  - Fonctions Python testables : `creer_serveur(racine_app: str, dossier_sauvegarde: str, port: int) -> ThreadingHTTPServer`, `port_occupe(port: int) -> bool`.

Comportement de la sauvegarde :
- Écriture atomique (`progression.json.tmp` puis `os.replace`).
- Avant chaque écriture, copie de la version existante vers `copies/progression-AAAA-MM-JJ.json` (une par jour, écrasée dans la journée) ; ne garder que les **30** plus récentes.
- `GET` sur un fichier illisible : renommer en `progression.corrompu-<AAAAMMJJ-HHMMSS>.json`, renvoyer la copie quotidienne valide la plus récente (ou `404` s'il n'y en a aucune).

- [ ] **Step 1: Tests qui échouent** dans `tests_serveur/test_serveur.py` (serveur lancé dans un thread sur un port libre, dossiers temporaires) :
  - `test_get_sans_sauvegarde_renvoie_404`
  - `test_put_puis_get_renvoie_le_meme_json`
  - `test_put_json_invalide_renvoie_400_et_ne_touche_pas_au_fichier`
  - `test_put_sans_version_renvoie_400`
  - `test_put_cree_une_copie_du_jour` (après deux PUT, `copies/progression-<aujourd'hui>.json` contient le premier contenu)
  - `test_rotation_garde_30_copies` (créer 35 fausses copies datées, un PUT → 30 restent, les plus récentes)
  - `test_fichier_corrompu_renomme_et_copie_renvoyee` (écrire `{"vers`, mettre une copie valide → GET renvoie la copie, un fichier `progression.corrompu-*.json` existe)
  - `test_sert_index_html_de_dist`
  - `test_port_occupe_detecte_un_serveur_actif`
- [ ] **Step 2:** Run `python3 -m unittest discover -s tests_serveur -v` → Expected: FAIL (module absent).
- [ ] **Step 3:** Implémenter `serveur.py` (`http.server.ThreadingHTTPServer`, `SimpleHTTPRequestHandler` avec `directory=dist`, écoute `127.0.0.1` uniquement). Point d'entrée `python3 serveur.py [--ouvrir]` : si `port_occupe(8765)`, ouvrir seulement le navigateur ; sinon démarrer puis ouvrir `http://127.0.0.1:8765/` avec `webbrowser` si `--ouvrir`. Dossier de sauvegarde par défaut : `sauvegarde/` à côté de `serveur.py`.
- [ ] **Step 4:** Run les tests → Expected: 9 PASS.
- [ ] **Step 5:** `Académie.command` (bash, exécutable `chmod +x`) : `cd "$(dirname "$0")"` ; si `dist/index.html` absent, afficher « Construisez d'abord l'app : npm run build » et attendre Entrée ; sinon `exec python3 serveur.py --ouvrir`.
- [ ] **Step 6:** Commit `feat: serveur local avec sauvegarde sur disque`.

---

### Task 3: Format de contenu et construction du catalogue

**Files:**
- Create: `src/contenu/types.ts`, `scripts/contenu/analyser.ts`, `scripts/contenu/construire.ts`, `contenu/glossaire.md`, `contenu/niveau-0/niveau.yaml`, `contenu/niveau-0/01-echiquier.md`, `contenu/niveau-0/examen.md`, `tests/contenu/analyser.test.ts`

**Interfaces:**
- Produces (`src/contenu/types.ts`) :

```ts
export type IdEtape = 'histoire'|'theorie'|'demonstration'|'exercices'|'pieges'|'limites'|'evaluation';
export interface Position { fen: string; fleches?: string[]; cases?: string[] }       // fleches "e2e4", cases "e4"
export type Bloc =
  | { type: 'texte'; html: string; position?: Position }
  | { type: 'exercice-coup'; id: string; fen: string; lignes: string[][]; consigneHtml: string; indiceHtml?: string }
  | { type: 'qcm'; id: string; questionHtml: string; choix: { id: string; html: string }[]; reponse: string; explicationHtml?: string; position?: Position };
export type BlocExercice = Extract<Bloc, { type: 'exercice-coup' | 'qcm' }>;
export interface Etape { id: IdEtape; titre: string; blocs: Bloc[] }
export interface Application { fen: string; objectif: string; adversaire: string; niveau: number }
export interface Module { id: string; niveau: number; ordre: number; titre: string; etapes: Etape[]; bonus: BlocExercice[]; application?: Application }
export interface Examen { niveau: number; titre: string; blocs: Bloc[] }
export interface Niveau { numero: number; titre: string; modules: Module[]; examen: Examen }
export interface Catalogue { niveaux: Niveau[]; glossaire: Record<string, { titre: string; html: string }> }
```

- `analyserModule(source: string, niveau: number, glossaire: Set<string>): Module` et `analyserExamen(source: string, niveau: number, glossaire: Set<string>): Examen` et `analyserGlossaire(source: string): Catalogue['glossaire']` dans `scripts/contenu/analyser.ts` ; lèvent `ErreurContenu` (message avec fichier/ligne) en cas de faute.
- `construire(dossierContenu: string): Catalogue` + écriture de `public/contenu/catalogue.json` dans `construire.ts`.

**Syntaxe du contenu** (à documenter en tête de `analyser.ts`) :
- Frontmatter YAML : `id`, `titre`, `ordre`, `application` (facultatif : `fen`, `objectif`, `adversaire`, `niveau`).
- `# <Titre d'étape>` ouvre une étape ; titres reconnus : Histoire, Théorie, Démonstration, Exercices, Pièges, Limites, Évaluation, Bonus (correspondance → `IdEtape`, sans accents). Ordre imposé ; Évaluation obligatoire et dernière avant Bonus.
- Texte libre → bloc `texte` (Markdown rendu par markdown-it).
- `::: position fen="…" fleches="e2e4,g1f3" cases="e4,d5"` … `:::` → bloc `texte` avec `position`.
- `::: coup fen="…" solution="e2e4 e7e5 g1f3|e2e4 c7c5 g1f3"` … `:::` → `exercice-coup` ; `|` sépare les lignes acceptées ; corps = consigne ; une ligne `> Indice : …` → `indiceHtml`.
- `::: qcm reponse="b" fen="…"` (fen facultatif) avec question, choix `- [a] …`, explication `> …`.
- `[[terme]]` ou `[[terme|texte affiché]]` → `<button class="glossaire" data-terme="slug">texte</button>` ; terme absent du glossaire → `ErreurContenu`.
- Identifiant d'exercice : `<moduleId>/<idEtape>/<index>` (`<moduleId>/bonus/<index>`, `examen-<niveau>/<index>`).
- FEN validée avec chess.js ; chaque coup de chaque ligne doit être légal depuis la position (sinon `ErreurContenu`).

- [ ] **Step 1: Tests qui échouent** (`tests/contenu/analyser.test.ts`) :
  - `analyse les étapes dans l'ordre et leurs titres` → `etapes.map(e=>e.id)` égal à `['histoire','theorie','evaluation']` pour une source minimale.
  - `rattache la position au bloc texte` → `blocs[0].position` égal à `{fen, fleches:['e2e4'], cases:['e4']}`.
  - `analyse un exercice à deux lignes` → `lignes` égal à `[['e2e4','e7e5','g1f3'],['e2e4','c7c5','g1f3']]`, `id` = `'m/exercices/0'`.
  - `analyse un qcm` → `choix.map(c=>c.id)` = `['a','b','c']`, `reponse` = `'b'`, `explicationHtml` contient le texte.
  - `rend un terme du glossaire cliquable` → html contient `data-terme="chaturanga"`.
  - `refuse un terme inconnu`, `refuse un coup illégal`, `refuse une FEN invalide`, `refuse un module sans évaluation`, `refuse des étapes dans le désordre` → `toThrow(ErreurContenu)`.
  - `range les exercices Bonus à part` → `module.bonus.length === 2`, aucune étape `bonus`.
  - `lit la partie d'application du frontmatter` → `module.application` égal à `{fen, objectif:'Installer le cavalier en d5', adversaire:'classique', niveau:3}`.
- [ ] **Step 2:** Run `npx vitest run tests/contenu` → Expected: FAIL.
- [ ] **Step 3:** Implémenter `analyser.ts` (découpage par lignes : frontmatter `yaml`, puis titres `# `, puis blocs `:::` ; markdown-it pour le texte).
- [ ] **Step 4:** Run → Expected: PASS.
- [ ] **Step 5:** Implémenter `construire.ts` : parcourt `contenu/niveau-*/` (tri numérique), lit `niveau.yaml` (`titre`), modules `*.md` sauf `examen.md` triés par `ordre`, `examen.md` obligatoire si le niveau a des modules ; écrit le catalogue.
- [ ] **Step 6:** Écrire le contenu réel :
  - `glossaire.md` : au moins Chaturanga, Colonne, Rangée, Diagonale, Notation algébrique.
  - `01-echiquier.md` « L'échiquier » : Histoire (origine indienne, [[chaturanga]], plateau ashtapada), Théorie (64 cases, case claire à droite, colonnes a–h, rangées 1–8, notation), Démonstration (3 positions avec cases surlignées), Exercices (3 QCM sur le nom des cases), Évaluation (5 QCM), Bonus (4 QCM).
  - `examen.md` niveau 0 : 5 QCM reprenant le module.
- [ ] **Step 7:** Run `npm run contenu` → Expected: `public/contenu/catalogue.json` créé ; `npx vitest run` → PASS.
- [ ] **Step 8:** Commit `feat: format de contenu, catalogue et premier module`.

---

### Task 4: Logique des exercices et du score

**Files:**
- Create: `src/exercices/coup.ts`, `src/exercices/qcm.ts`, `src/progression/score.ts`, `tests/exercices/coup.test.ts`, `tests/exercices/qcm.test.ts`, `tests/progression/score.test.ts`

**Interfaces:**
- Consumes: `Bloc` types (tâche 3).
- Produces:
  - `evaluerCoup(ex: Extract<Bloc,{type:'exercice-coup'}>, historique: string[], coup: string): { statut: 'faux' } | { statut: 'juste'; reponse?: string; fini: boolean }` — garde les lignes dont le préfixe est `historique + [coup]` ; aucune → `faux` ; une ligne qui s'achève sur ce coup → `fini: true` ; sinon `reponse` = coup suivant de la première ligne restante (joué par l'app) et `fini` vrai si cette réponse termine la ligne.
  - `evaluerQcm(ex: Extract<Bloc,{type:'qcm'}>, choix: string): boolean`.
  - `SEUIL_REUSSITE = 0.8` ; `calculerScore(reussites: boolean[]): number` (part des `true` ; tableau vide = étape sans exercice → 1) ; `estReussi(score: number): boolean` (`score >= SEUIL_REUSSITE`).
  - Règle : un exercice compte comme réussi seulement s'il est résolu **du premier coup, sans indice**.

- [ ] **Step 1: Tests qui échouent** :
  - `coup juste au milieu d'une ligne renvoie la réponse` → `{statut:'juste', reponse:'e7e5', fini:false}` après `e2e4` sur la ligne `e2e4 e7e5 g1f3`.
  - `dernier coup termine` → `fini: true`.
  - `deux lignes : la réponse suit la ligne choisie` (`e2e4` puis réponse `e7e5`, puis `g1f3` accepté).
  - `coup hors ligne est faux`.
  - `sous-promotion distinguée` : ligne `e7e8n` → `e7e8q` faux, `e7e8n` juste.
  - `qcm` : bonne et mauvaise réponse.
  - `score` : `calculerScore([true,true,true,true,false]) === 0.8` et `estReussi(0.8) === true` ; `estReussi(0.79) === false` ; `calculerScore([]) === 1`.
- [ ] **Step 2:** Run `npx vitest run tests/exercices tests/progression/score.test.ts` → FAIL.
- [ ] **Step 3:** Implémenter les trois fichiers.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: vérification des exercices et calcul du score`.

---

### Task 5: Modèle de progression et verrou

**Files:**
- Create: `src/progression/types.ts`, `src/progression/verrou.ts`, `tests/progression/verrou.test.ts`

**Interfaces:**
- Consumes: `Catalogue`, `Module`, `IdEtape` (tâche 3) ; `estReussi` (tâche 4).
- Produces :

```ts
export interface Resultat { validee: boolean; meilleurScore: number; tentatives: number; derniere: string /* ISO */ }
export interface Progression {
  version: 1;
  majLe: string;                                  // ISO, sert à départager serveur/cache
  etapes: Record<string, Resultat>;               // clé "<moduleId>/<idEtape>"
  examens: Record<string, Resultat>;              // clé "<numeroNiveau>"
  tempsParJour: Record<string, number>;           // "AAAA-MM-JJ" → secondes
}
export function progressionVide(): Progression;
export type Etat = 'verrouille' | 'ouvert' | 'valide';
export function etatNiveau(c: Catalogue, p: Progression, niveau: number): Etat;
export function etatModule(c: Catalogue, p: Progression, moduleId: string): Etat;
export function etatEtape(c: Catalogue, p: Progression, moduleId: string, etape: IdEtape): Etat;
export function etatExamen(c: Catalogue, p: Progression, niveau: number): Etat;
export function enregistrerTentative(p: Progression, cle: { moduleId: string; etape: IdEtape } | { niveau: number }, score: number, maintenant: Date): Progression; // immuable
export function prochaineEtape(c: Catalogue, p: Progression): { moduleId: string; etape: IdEtape } | { examen: number } | null;
```

Règles (à recopier en commentaire de `verrou.ts`) :
1. Niveau 0 ouvert ; niveau N+1 ouvert ssi examen N validé. Niveau validé ssi son examen est validé.
2. Module validé ssi son étape `evaluation` est validée, **ou** l'examen de son niveau est validé (validation directe d'un niveau).
3. Dans un niveau ouvert, le premier module (par `ordre`) est ouvert ; le module suivant est ouvert ssi le précédent est validé.
4. Dans un module ouvert, la première étape est ouverte ; une étape est ouverte ssi la précédente est validée. **Exception — validation directe** : l'étape `evaluation` d'un module ouvert est toujours ouverte.
5. L'examen d'un niveau ouvert est toujours ouvert (test d'entrée) ; il est validé une fois réussi.
6. Valide l'emporte sur tout : une étape/un module/un examen validé reste `valide` même si le contenu a changé ; les clés de progression inconnues du catalogue sont ignorées.
7. `enregistrerTentative` : incrémente `tentatives`, garde le meilleur score, `validee` devient vrai si `estReussi(score)` et ne redevient jamais faux ; met à jour `majLe`.

- [ ] **Step 1: Tests qui échouent** (catalogue de test : niveau 0 avec modules A, B ; niveau 1 avec module C ; étapes `theorie, exercices, evaluation`) :
  - `au départ seul A/theorie est ouvert` ; `B` et niveau 1 verrouillés ; examen 0 ouvert.
  - `valider A/theorie ouvre A/exercices`.
  - `l'évaluation d'un module ouvert est accessible directement`.
  - `réussir A/evaluation valide A et ouvre B` (avec score 0.8) ; `échouer (0.79) ne valide pas, l'étape reste ouverte`.
  - `réussir l'examen 0 valide A et B et ouvre le niveau 1`.
  - `une étape ajoutée au contenu ne dévalide pas un module validé` (progression avec A/evaluation validée, catalogue où A gagne une étape `pieges`) → `etatModule('A') === 'valide'`.
  - `une clé inconnue est ignorée` (pas d'exception).
  - `un échec après une réussite ne dévalide pas`.
  - `prochaineEtape` renvoie `A/theorie` au départ, puis `{examen: 0}` quand A et B sont validés.
- [ ] **Step 2:** Run `npx vitest run tests/progression/verrou.test.ts` → FAIL.
- [ ] **Step 3:** Implémenter.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: modèle de progression et verrou strict`.

---

### Task 6: Stockage et temps d'étude

**Files:**
- Create: `src/progression/stockage.ts`, `src/progression/temps.ts`, `tests/progression/stockage.test.ts`, `tests/progression/temps.test.ts`

**Interfaces:**
- Consumes: `Progression`, `progressionVide` (tâche 5) ; API du serveur (tâche 2).
- Produces :
  - `creerStockage(deps: { fetch: typeof fetch; cache: Pick<Storage,'getItem'|'setItem'>; delaiMs?: number }): { charger(): Promise<Progression>; enregistrer(p: Progression): void; etat(): 'synchronise' | 'en-attente' | 'hors-ligne'; surChangementEtat(f: (e) => void): void }`.
  - `charger` : lit serveur (`404` → vide) et cache (`localStorage` clé `academie.progression`) ; renvoie celle dont `majLe` est la plus récente ; si le serveur est injoignable, renvoie le cache et passe `hors-ligne`.
  - `enregistrer` : écrit le cache immédiatement, envoie `PUT` après `delaiMs` (défaut 1000 ms, regroupe les appels) ; en échec → `hors-ligne` et nouvel essai toutes les 10 s jusqu'au succès.
  - `ajouterTemps(p: Progression, secondes: number, jour: Date): Progression` ; `serieDeJours(p: Progression, aujourdhui: Date): number` (jours consécutifs avec ≥ 60 s jusqu'à aujourd'hui ou hier) ; `minuteurEtude(surTic: (secondes: number) => void): () => void` — compte une seconde par seconde seulement si l'onglet est visible et qu'il y a eu une interaction (clic, touche, défilement) dans les 60 s précédentes ; tic toutes les 15 s.

- [ ] **Step 1: Tests qui échouent** (faux `fetch`, faux cache, `vi.useFakeTimers()`) :
  - `charger sans sauvegarde renvoie une progression vide`.
  - `charger choisit la version la plus récente entre serveur et cache`.
  - `serveur injoignable : renvoie le cache et état hors-ligne`.
  - `enregistrer regroupe deux appels rapprochés en un seul PUT`.
  - `échec du PUT : cache écrit, état hors-ligne, nouvel essai réussi après 10 s → synchronise`.
  - `serieDeJours` : 3 jours consécutifs → 3 ; trou d'un jour → 1 ; jours sous 60 s ignorés.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implémenter. **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: sauvegarde résiliente et temps d'étude`.

---

### Task 7: Composant échiquier

**Files:**
- Create: `src/echiquier/echiquier.ts`, `src/echiquier/echiquier.css`, `tests/echiquier/coups-legaux.test.ts`

**Interfaces:**
- Consumes: `Position` (tâche 3).
- Produces :
  - `destinationsLegales(fen: string): Map<string, string[]>` (pur, testé) — format `dests` de Chessground.
  - `creerEchiquier(conteneur: HTMLElement): Echiquier` avec
    `afficher(pos: Position): void` (lecture seule, flèches et cases surlignées, animation),
    `attendreCoup(): Promise<string>` (active les coups légaux du camp au trait, résout en UCI ; sur promotion, affiche un sélecteur dame/tour/fou/cavalier et ajoute la lettre),
    `jouer(uci: string): void` (joue un coup de l'app avec animation),
    `signaler(type: 'juste'|'faux'): void` (bref surlignage vert/rouge, annule le coup faux),
    `detruire(): void`.
  - CSS Chessground empaquetée localement (`chessground.base.css`, `chessground.brown.css`, `chessground.cburnett.css` importés depuis `node_modules`).

- [ ] **Step 1:** Test qui échoue : `destinationsLegales(FEN_DEPART).get('g1')` égal à `['f3','h3']` (ordre trié) ; position de promotion `8/4P3/8/8/8/8/8/k6K w - - 0 1` → `get('e7')` contient `e8`.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implémenter. **Step 4:** Run → PASS.
- [ ] **Step 5:** Vérification visuelle : page de démonstration temporaire via `npm run dev` ; dans le navigateur, faire un coup légal, tenter un coup illégal (refusé), faire une promotion en cavalier (sélecteur, UCI `…n` affiché en console). Supprimer la page de démonstration.
- [ ] **Step 6:** Commit `feat: composant échiquier avec promotion`.

---

### Task 8: Vue leçon « livre interactif » et glossaire

**Files:**
- Create: `src/lecon/vue-lecon.ts`, `src/lecon/glossaire.ts`, `src/style.css`

**Interfaces:**
- Consumes: `Catalogue`, `Bloc`, `Etape` (tâche 3) ; `evaluerCoup`, `evaluerQcm`, `calculerScore`, `estReussi` (tâche 4) ; `Echiquier` (tâche 7).
- Produces :
  - `afficherSequence(racine: HTMLElement, opts: { titre: string; filAriane: string; blocs: Bloc[]; mode: 'etape'|'evaluation'|'examen'|'bonus'; glossaire: Catalogue['glossaire']; surTermine: (score: number) => void; surQuitter: () => void }): () => void` (renvoie le nettoyage).
  - `installerGlossaire(racine: HTMLElement, glossaire: Catalogue['glossaire']): () => void` — clic sur `button.glossaire` → bulle ancrée au mot (fermeture : clic ailleurs, Échap) ; touche **D** → panneau latéral listant tous les termes avec recherche ; Échap ferme.

Comportement :
- Mise en page : colonne de texte qui défile (≈ 60 % largeur, typographie de livre, serif) ; échiquier `position: sticky` à droite. Sous 800 px de large : échiquier collé en haut, texte en dessous.
- `IntersectionObserver` : le bloc qui croise la ligne de lecture (40 % de la hauteur) devient actif ; s'il a une `position`, l'échiquier l'affiche ; les blocs suivants un exercice non résolu restent masqués (on ne peut pas lire plus loin sans répondre).
- Exercice de coups actif : consigne en évidence, échiquier en attente de coup (`attendreCoup`), réponses de l'app jouées après 400 ms ; bouton « Indice » (rend l'exercice non réussi) ; après un faux coup, l'exercice est marqué non réussi mais reste à résoudre ; bouton « Voir la solution » après 2 erreurs.
- QCM : choix cliquables, retour immédiat + explication.
- Fin de séquence : bouton « Terminer » → `calculerScore` sur les exercices (réussite = premier essai, sans indice) → écran de résultat : réussi (≥ 80 %) ou « Pas encore : 80 % requis » avec boutons « Recommencer », « Revoir l'étape précédente » (si `mode === 'evaluation'`), « Exercices supplémentaires ». Appelle `surTermine(score)`.
- Modes `etape` sans exercice : bouton « J'ai terminé » → score 1.

- [ ] **Step 1:** Implémenter `glossaire.ts` puis `vue-lecon.ts` et `style.css` (variables CSS de couleur sur `:root`, thème clair et sombre via `prefers-color-scheme`).
- [ ] **Step 2:** Vérification dans le navigateur (`npm run dev`, monter temporairement l'étape Démonstration puis l'Évaluation du module `01-echiquier` depuis `main.ts`) : l'échiquier change en défilant ; clic sur « chaturanga » ouvre la bulle ; D ouvre le panneau ; réussir 4/5 → « réussi », 3/5 → « Pas encore » ; largeur 375 px lisible sans défilement horizontal.
- [ ] **Step 3:** Commit `feat: lecteur de leçons en livre interactif et glossaire`.

---

### Task 9: Carte du parcours, routes et assemblage

**Files:**
- Create: `src/parcours/vue-carte.ts`, `src/app/routeur.ts`, `tests/app/routeur.test.ts`
- Modify: `src/main.ts`

**Interfaces:**
- Consumes: tout ce qui précède.
- Produces :
  - `analyserRoute(hash: string): Route` avec `type Route = { vue: 'carte' } | { vue: 'etape'; moduleId: string; etape: IdEtape } | { vue: 'examen'; niveau: number } | { vue: 'bonus'; moduleId: string }` ; routes `#/`, `#/module/<id>/<etape>`, `#/examen/<n>`, `#/bonus/<id>` ; tout autre hash → carte.
  - `afficherCarte(racine, { catalogue, progression, etatSauvegarde, surOuvrir(route) })`.

Comportement :
- **Carte** : bouton principal « Continuer » vers `prochaineEtape` ; niveaux → modules → étapes avec état (🔒 verrouillé, ● ouvert, ✓ validé) ; examen de chaque niveau ouvert affiché comme « Examen de passage (valide tout le niveau) » ; bandeau : temps d'étude aujourd'hui, série de jours, étapes validées / total ; indicateur discret de sauvegarde (`synchronise` / `en-attente` / « Sauvegarde hors ligne »).
- **Accès refusé** : une route vers un élément `verrouille` redirige vers la carte avec le message « Termine d'abord : <prochaine étape> ».
- **Bonus** : `#/bonus/<id>` présente les exercices `bonus` du module dans un ordre aléatoire (mode `bonus`, score non enregistré).
- Fin de séquence : `enregistrerTentative` + `stockage.enregistrer` ; si réussi, proposer « Étape suivante ».
- `minuteurEtude` branché sur `ajouterTemps` + `enregistrer`.

- [ ] **Step 1:** Test qui échoue : `analyserRoute('#/module/n0-echiquier/theorie')` → `{vue:'etape', moduleId:'n0-echiquier', etape:'theorie'}` ; `'#/examen/0'` → `{vue:'examen', niveau:0}` ; `'#/n importe'` → `{vue:'carte'}` ; étape inconnue → carte.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implémenter `routeur.ts`. **Step 4:** Run → PASS.
- [ ] **Step 5:** Implémenter `vue-carte.ts` et l'assemblage dans `main.ts`.
- [ ] **Step 6: Vérification de bout en bout** : `npm run build`, double-clic sur `Académie.command` (ou `python3 serveur.py --ouvrir`) :
  - aucune requête réseau hors `127.0.0.1` (onglet Réseau) ;
  - parcours complet du module « L'échiquier » étape par étape ; une URL vers une étape verrouillée renvoie vers la carte ;
  - échec puis réussite de l'évaluation ; le module apparaît ✓ ;
  - `sauvegarde/progression.json` contient la progression ; arrêter le serveur, valider une étape → « Sauvegarde hors ligne » ; relancer → synchronisé et fichier à jour ;
  - recharger la page : progression conservée ;
  - réussir l'examen du niveau 0 depuis une progression vierge valide tout le niveau.
- [ ] **Step 7:** `npm test` et `python3 -m unittest discover -s tests_serveur` → tout PASS.
- [ ] **Step 8:** Commit `feat: carte du parcours et assemblage de l'app`.
