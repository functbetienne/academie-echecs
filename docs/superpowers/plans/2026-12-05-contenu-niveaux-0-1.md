# Contenu des niveaux 0 et 1 — Plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Écrire le niveau 0 complet (5 modules + examen) et le niveau 1 complet (6 modules, un par pièce, + examen), chaque position et chaque coup vérifiés par Stockfish à la construction.

**Architecture:** Aucun code d'app nouveau : uniquement des fichiers `contenu/` (Markdown au format décrit en tête de `scripts/contenu/analyser.ts`), le glossaire, et un test de couverture qui lit le vrai catalogue et impose les règles de volume et de structure. La vérification moteur (`npm run contenu`, plan 2) est la porte de qualité des coups et des évaluations ; une relecture factuelle indépendante couvre ce que le moteur ne voit pas (histoire, règles, pédagogie).

**Tech Stack:** Markdown + YAML, chess.js (légalité), Stockfish 19 (vérification), Vitest (couverture).

**Spec:** `docs/superpowers/specs/2026-12-05-academie-echecs-design.md` (§5.1 niveaux 0–1, §5.2 anatomie d'un module, §5.3 verrou, §5.4 histoire/frise, §8 bis contenu vérifié).

**Hors de ce plan :** la partie d'application de fin de module (§5.2) a besoin des adversaires : le champ `application` des modules est rempli au plan 4. Le test d'entrée du niveau 0 (§5.1) existe déjà : c'est la validation directe par l'évaluation de chaque module (§5.3).

## Global Constraints

- Langue : français, tutoiement, phrases courtes ; on enseigne la **vision moderne** (§5.4), l'histoire sert de fil.
- Ordre des étapes : Histoire → Théorie → Démonstration → Exercices → Pièges → Limites → Évaluation, puis Bonus (§5.2).
- Niveau 1 : les **sept** étapes dans chaque module. Niveau 0 : Pièges et Limites facultatives (présentes là où elles ont un sens : erreurs fréquentes, cas particuliers).
- Chaque étape contient **au moins un exercice** (le « court contrôle » de §5.3) ; le dernier bloc de chaque étape est un exercice.
- Évaluation de module : ≥ 6 exercices (niveau 0), ≥ 8 dont ≥ 3 `coup` vérifiés par le moteur (niveau 1). Bonus : ≥ 12 exercices par module. Examen : ≥ 20 exercices (niveau 0), ≥ 24 (niveau 1), au moins 2 par module.
- Chaque QCM d'Évaluation, de Bonus et d'examen a une explication (`> …`). 3 ou 4 choix, une seule bonne réponse.
- `moteur="libre"` **uniquement** pour un exercice sans enjeu de calcul (notation, mécanique d'un déplacement). Tout exercice tactique ou de mat est vérifié par le moteur (§8 bis-4).
- Tout texte qui évalue une position (« gagnant », « égal », « les Blancs sont mieux ») porte `eval` (§8 bis-3).
- **Aucune suite de coups d'une partie historique écrite de mémoire** (§8 bis-5) : les pièges célèbres sont présentés comme des schémas (« on attribue ce piège à… »), sans prétendre reproduire une partie. Histoire : faits établis seulement, dates approximatives marquées « vers », aucune citation inventée.
- Aucun texte protégé reproduit (§8).
- Tout terme technique nouveau : entrée dans `contenu/glossaire.md` et lien `[[terme]]` à sa première apparition dans le module.
- Chaque position d'un bloc `coup` doit avoir un **seul bon coup** au sens du moteur (sinon lister les alternatives dans `solution`). Une position où le moteur refuse est corrigée ou remplacée, jamais forcée en `libre`.

## Review Focus

1. **Exercice à plusieurs bonnes réponses** (ex. deux mats en 1) : le moteur doit les voir toutes dans `solution`, sinon l'élève serait sanctionné pour un coup juste → appliqué par la vérification moteur à chaque tâche (`npm run contenu` = 0 problème).
2. **Fait historique faux ou daté au hasard** (dates du shatranj, de la « dame enragée », du double pas, de la prise en passant, du roque) : un débutant le retiendra comme vrai → tâche 14 (relecture factuelle indépendante).
3. **Règle énoncée de façon incomplète** (roque à travers une case attaquée, prise en passant seulement immédiatement, promotion pas seulement en dame, pat ≠ mat) : l'élève jouera illégalement plus tard → exercices dédiés dans les tâches 3 et 4, relus à la tâche 14.
4. **Étape sans contrôle ou contrôle trop facile** : l'étape s'ouvre sans rien prouver → test de couverture (tâche 1) sur chaque étape.
5. **Échiquier qui ne suit pas la lecture** (bloc texte sans position au milieu d'une explication sur une position) : l'échiquier affiche une position sans rapport → vérification visuelle dans l'app aux tâches 6 et 13.

---

### Task 1: Guide de rédaction et test de couverture

**Files:**
- Create: `contenu/GUIDE.md`, `tests/contenu/catalogue-reel.test.ts`
- Modify: `contenu/niveau-0/01-echiquier.md`

**Interfaces:**
- Consumes: `construire(dossier): Catalogue` (`scripts/contenu/construire.ts`), `estExercice` (`src/contenu/types.ts`).
- Produces: `ATTENDUS: Record<number, string[]>` en tête du test ; chaque tâche suivante y ajoute l'identifiant de son module **avant** d'écrire le contenu (RED → GREEN).

- [ ] **Step 1: Écrire `contenu/GUIDE.md`** : les Global Constraints ci-dessus, reformulées pour un rédacteur, plus trois conseils pratiques : (a) pour un exercice de mat, vérifier qu'aucun autre coup ne mate (sinon l'ajouter à `solution`) ; (b) préférer des positions dépouillées (peu de pièces) au niveau 0–1 ; (c) `npm run contenu:rapide` pour itérer sur le texte, `npm run contenu` avant chaque commit.
- [ ] **Step 2: Écrire le test** `tests/contenu/catalogue-reel.test.ts` sur `construire('contenu')` avec `ATTENDUS = { 0: ['n0-echiquier'], 1: [] }` :
  - `les modules attendus existent, dans l'ordre` : ids des modules du niveau N === `ATTENDUS[N]` (niveau 1 seulement s'il existe).
  - `chaque étape contient un contrôle final` : pour chaque étape, ≥ 1 exercice et dernier bloc `estExercice`.
  - `niveau 1 : les sept étapes` : `etapes.map(e => e.id)` === `ORDRE_ETAPES`.
  - `évaluation : volume minimal` : niveau 0 ≥ 6 exercices ; niveau 1 ≥ 8 dont ≥ 3 `exercice-coup` sans `moteur`.
  - `bonus : au moins 12 exercices`.
  - `examen : volume et couverture` : niveau 0 ≥ 20 exercices, niveau 1 ≥ 24 (ne s'applique qu'une fois tous les modules du niveau présents, c.-à-d. `ATTENDUS[N]` complet : 5 au niveau 0, 6 au niveau 1).
  - `les QCM notés ont une explication` : évaluations, bonus, examens.
- [ ] **Step 3:** Run `npx vitest run tests/contenu/catalogue-reel.test.ts` → Expected: FAIL (`01-echiquier` : étapes sans contrôle final ou bonus < 12).
- [ ] **Step 4: Compléter `01-echiquier.md`** : contrôle final dans chaque étape (Histoire et Démonstration en ont besoin), Évaluation ≥ 6 avec explications, Bonus ≥ 12 (cases à nommer, ailes, couleurs de cases, notation de coups simples). Ajouter une étape Pièges courte : « échiquier mal posé » (case foncée à droite) et confusion colonne/rangée.
- [ ] **Step 5:** Run `npm run contenu` → Expected: `0 problème(s)` ; puis le test → PASS ; `npm test` → PASS.
- [ ] **Step 6: Commit** `contenu: guide de rédaction, test de couverture, module échiquier complété`.

### Task 2: Module « Les déplacements » (n0-deplacements)

**Files:** Create `contenu/niveau-0/02-deplacements.md` ; Modify `contenu/glossaire.md`, `tests/contenu/catalogue-reel.test.ts` (ATTENDUS).

- [ ] **Step 1:** Ajouter `'n0-deplacements'` à `ATTENDUS[0]` → test FAIL (module absent).
- [ ] **Step 2: Rédiger** (ordre 2). Contenu à couvrir :
  - Histoire : de l'armée du chaturanga (char, éléphant, cheval, fantassin, conseiller) aux pièces actuelles ; la frise des pouvoirs (fers → dame, alfil → fou) annoncée, détaillée au niveau 1.
  - Théorie : déplacement et prise de chaque pièce (roi, dame, tour, fou, cavalier, pion), une position par pièce avec `cases` montrant les cases atteignables ; le cavalier saute ; le pion prend en diagonale et n'avance jamais en arrière ; on ne traverse pas une pièce (sauf cavalier) ; prise = remplacer la pièce adverse ; on ne prend jamais sa propre pièce.
  - Démonstration : une même pièce au centre vs au bord (nombre de cases contrôlées) ; notation d'un coup : `Cf3`, `Fxc4`, `exd5` (lettres R D T F C, pion sans lettre, « x » pour la prise).
  - Exercices : `coup` libre « amène le cavalier en f3 », « prends le pion avec le fou » (si un seul coup gagnant : moteur), QCM « combien de cases contrôle ce cavalier ».
  - Pièges : le pion qui ne prend pas tout droit ; le fou qui reste sur sa couleur.
  - Évaluation, Bonus selon les règles de volume.
- [ ] **Step 3:** `npm run contenu` → `0 problème(s)` ; test → PASS.
- [ ] **Step 4: Commit** `contenu: niveau 0, les déplacements`.

### Task 3: Module « Les règles spéciales » (n0-regles-speciales)

Même structure de fichiers et d'étapes que la tâche 2 (ordre 3, `03-regles-speciales.md`).

- [ ] **Step 1:** ATTENDUS += `'n0-regles-speciales'` → FAIL.
- [ ] **Step 2: Rédiger.** À couvrir, chaque règle avec ses **conditions complètes** :
  - Double pas du pion (premier coup seulement) ; histoire : ajouté en Europe pour accélérer le jeu (dater prudemment, « vers le XIIIᵉ siècle »).
  - Prise en passant : seulement juste après le double pas, sinon le droit est perdu ; notation `exd6` ; exercice `coup` où la prise en passant est le seul bon coup (moteur) et QCM « peut-on encore prendre en passant ? ».
  - Promotion : en dame, tour, fou ou cavalier au choix (exercice où la sous-promotion en cavalier donne échec et gagne, vérifié moteur) ; plusieurs dames possibles.
  - Roque : petit/grand, `O-O`/`O-O-O`, conditions (roi et tour jamais joués, cases entre eux vides, roi pas en échec, ne traverse ni n'arrive sur une case attaquée — la tour, elle, peut être attaquée) ; exercices QCM « ce roque est-il légal ? » sur 4 positions ; histoire : forme moderne fixée tardivement (vers le XVIᵉ–XVIIᵉ siècle, variantes locales).
  - Pièges : roquer à travers l'échec ; oublier la prise en passant de l'adversaire.
- [ ] **Step 3:** `npm run contenu` → 0 problème ; test → PASS.
- [ ] **Step 4: Commit** `contenu: niveau 0, règles spéciales`.

### Task 4: Module « Échec, mat et nulle » (n0-echec-mat)

`04-echec-mat.md`, ordre 4.

- [ ] **Step 1:** ATTENDUS += `'n0-echec-mat'` → FAIL.
- [ ] **Step 2: Rédiger.** À couvrir :
  - Échec ; les trois parades (fuir, prendre, interposer) avec une position chacune et un exercice `coup` « pare l'échec » dont la parade est unique (moteur) ; on ne peut jamais laisser son roi en échec.
  - Mat (but du jeu) ; « échec et mat » vient du persan *shāh māt* (« le roi est sans ressource » — formulation prudente, l'étymologie exacte est discutée : le dire).
  - Pat = nulle (position `eval="="`), le piège du pat quand on a une dame de plus ; QCM mat / pat / ni l'un ni l'autre sur 4 positions.
  - Autres nulles : accord, triple répétition, 50 coups, matériel insuffisant (R contre R, R+F contre R, R+C contre R).
  - Valeur des pièces (pion 1, cavalier 3, fou 3, tour 5, dame 9 ; le roi n'a pas de prix) et échange favorable : exercice `coup` « gagne du matériel » (moteur).
  - Mats en 1 : ≥ 6 exercices moteur variés (dame, tour, mat du couloir).
- [ ] **Step 3:** `npm run contenu` → 0 problème ; test → PASS.
- [ ] **Step 4: Commit** `contenu: niveau 0, échec, mat et nulle`.

### Task 5: Module « Les mats élémentaires » (n0-mats-elementaires)

`05-mats-elementaires.md`, ordre 5.

- [ ] **Step 1:** ATTENDUS += `'n0-mats-elementaires'` → FAIL.
- [ ] **Step 2: Rédiger.** À couvrir :
  - Mat avec deux tours (l'escalier), dame + roi (réduire la « boîte », rapprocher le roi, éviter le pat), tour + roi (opposition, boîte qui rétrécit) ; positions de démonstration avec `eval="+-"`.
  - Exercices : lignes élève–app–élève (`solution="… … …"`) de 2–3 coups de l'élève, chaque coup unique au sens du moteur ; si le moteur accepte plusieurs coups à un demi-coup, ajouter une ligne par alternative.
  - Pièges : pat accidentel avec la dame (position `eval="="` après le coup fautif, en exercice « trouve le coup qui ne pate pas »).
  - Limites : roi + fou, roi + cavalier, roi + deux cavaliers ne peuvent pas forcer le mat (`eval="="`).
- [ ] **Step 3:** `npm run contenu` → 0 problème ; test → PASS.
- [ ] **Step 4: Commit** `contenu: niveau 0, mats élémentaires`.

### Task 6: Examen du niveau 0 et parcours dans l'app

**Files:** Modify `contenu/niveau-0/examen.md`.

- [ ] **Step 1:** ATTENDUS[0] est complet (5 modules) : le test `examen : volume et couverture` → FAIL (examen actuel < 20).
- [ ] **Step 2: Rédiger l'examen** : ≥ 20 exercices, ≥ 2 par module, dont ≥ 6 `coup` moteur (mats en 1, parade, prise en passant, promotion, mat en 2 élémentaire). Explication sur chaque QCM.
- [ ] **Step 3:** `npm run contenu` → 0 problème ; `npm test` → PASS ; `npm run build` → PASS.
- [ ] **Step 4: Vérification dans l'app** : lancer le serveur (`python3 serveur.py`, port 8765) et le navigateur intégré ; parcourir un module de bout en bout (lecture, l'échiquier suit chaque paragraphe, un exercice moteur juste et un faux, l'étape suivante s'ouvre) et ouvrir l'examen. Expected : aucune erreur console, aucune position sans rapport avec le texte. Effacer ensuite `sauvegarde/` et le `localStorage` de test.
- [ ] **Step 5: Commit** `contenu: examen du niveau 0`.

### Task 7: Niveau 1 et module « Le pion » (n1-pion)

**Files:** Create `contenu/niveau-1/niveau.yaml` (`titre: Les pièces`), `contenu/niveau-1/01-pion.md`, `contenu/niveau-1/examen.md` (provisoire : 1 QCM, complété en tâche 13) ; Modify glossaire, ATTENDUS.

Modèle commun aux tâches 7 à 12 (spec §5.2 et demande de l'utilisateur : « explication théorique, démonstration, exercices, pièges et limites ») :
- **Histoire** : frise de la pièce (§5.4) en 2–4 jalons datés prudemment ; une anecdote établie.
- **Théorie** : forces de la pièce, cases idéales, valeur relative, ce que la pièce aime/craint.
- **Démonstration** : 3–5 positions commentées montrant l'idée maîtresse (`fleches`, `cases`, `eval` dès qu'on juge).
- **Exercices** : ≥ 6, dont ≥ 4 `coup` moteur sur le thème de la pièce.
- **Pièges** : les erreurs typiques avec cette pièce et les pièges tendus avec elle (≥ 1 exercice « évite le piège » ou « punis l'erreur », moteur).
- **Limites** : ce que la pièce ne sait pas faire (positions `eval`), avec un contrôle.
- **Évaluation / Bonus** : règles de volume.

- [ ] **Step 1:** ATTENDUS[1] = `['n1-pion']` → FAIL.
- [ ] **Step 2: Rédiger le pion** : frise (pion du chaturanga, double pas et prise en passant tardifs) ; Philidor et « les pions sont l'âme des échecs » (citation célèbre de 1749 — garder seulement la formule courte établie, attribuée et datée) ; chaîne, pion passé, pion isolé, doublé, arriéré (définitions simples), majorité ; démonstration : percée de pions (exercice moteur), règle du carré ; pièges : pion qui avance trop et s'affaiblit ; limites : un pion ne recule jamais, les cases qu'il ne contrôle plus.
- [ ] **Step 3:** `npm run contenu` → 0 problème ; test → PASS.
- [ ] **Step 4: Commit** `contenu: niveau 1, le pion`.

### Task 8: « Le cavalier » (n1-cavalier)

`contenu/niveau-1/02-cavalier.md`. Modèle de la tâche 7.

- [ ] **Step 1:** ATTENDUS[1] += `'n1-cavalier'` → FAIL.
- [ ] **Step 2: Rédiger** : seule pièce présente sans changement depuis le chaturanga ; « cavalier au bord, cavalier sans espoir » ; avant-poste (premier contact, approfondi au niveau 3) ; fourchette (≥ 3 exercices moteur, dont fourchette royale) ; le cavalier change de couleur à chaque coup (conséquence : il ne perd pas un temps) ; limites : lent sur l'autre aile, faible contre un pion passé de la tour (`eval`).
- [ ] **Step 3:** `npm run contenu` → 0 problème ; test → PASS.
- [ ] **Step 4: Commit** `contenu: niveau 1, le cavalier`.

### Task 9: « Le fou » (n1-fou)

`03-fou.md`.

- [ ] **Step 1:** ATTENDUS[1] += `'n1-fou'` → FAIL.
- [ ] **Step 2: Rédiger** : l'alfil du shatranj (saut de deux cases en diagonale) devenu fou à longue portée avec la réforme de la fin du XVᵉ siècle ; grande diagonale, fianchetto ; paire de fous ; clouage (≥ 3 exercices moteur, clouage absolu/relatif) ; enfilade ; bon et mauvais fou (premier contact) ; limites : une seule couleur, fous de couleurs opposées et nulle (`eval="="`).
- [ ] **Step 3:** `npm run contenu` → 0 problème ; test → PASS.
- [ ] **Step 4: Commit** `contenu: niveau 1, le fou`.

### Task 10: « La tour » (n1-tour)

`04-tour.md`.

- [ ] **Step 1:** ATTENDUS[1] += `'n1-tour'` → FAIL.
- [ ] **Step 2: Rédiger** : le roukh/char du shatranj déjà puissant ; colonnes ouvertes et semi-ouvertes ; 7ᵉ rangée ; tours connectées/doublées ; mat du couloir (exercices moteur) ; tour derrière le pion passé ; limites : enfermée en début de partie, tour contre pièce mineure.
- [ ] **Step 3:** `npm run contenu` → 0 problème ; test → PASS.
- [ ] **Step 4: Commit** `contenu: niveau 1, la tour`.

### Task 11: « La dame » (n1-dame)

`05-dame.md`.

- [ ] **Step 1:** ATTENDUS[1] += `'n1-dame'` → FAIL.
- [ ] **Step 2: Rédiger** : le fers/vizir, pièce la plus faible, devenu dame à la fin du XVᵉ siècle (« échecs de la dame enragée », dater « vers 1475–1500 ») ; puissance = tour + fou ; attaques doubles (exercices moteur) ; mat du berger comme schéma à reconnaître et à parer (sans prétendre citer une partie) ; pièges : sortie précoce et gain de temps adverse, dame capturée ; limites : ne pas l'exposer, échanger dame contre trois pièces (`eval`).
- [ ] **Step 3:** `npm run contenu` → 0 problème ; test → PASS.
- [ ] **Step 4: Commit** `contenu: niveau 1, la dame`.

### Task 12: « Le roi » (n1-roi)

`06-roi.md`.

- [ ] **Step 1:** ATTENDUS[1] += `'n1-roi'` → FAIL.
- [ ] **Step 2: Rédiger** : le shah, et le saut du roi médiéval ancêtre du roque ; sécurité du roi en milieu de partie (roque, abri de pions) ; roi actif en finale ; opposition (exercices moteur sur roi + pion contre roi) ; règle du carré (rappel) ; pièges : mat du couloir côté défense, roi resté au centre ; limites : le roi ne peut jamais s'approcher à côté du roi adverse.
- [ ] **Step 3:** `npm run contenu` → 0 problème ; test → PASS.
- [ ] **Step 4: Commit** `contenu: niveau 1, le roi`.

### Task 13: Examen du niveau 1 et parcours dans l'app

- [ ] **Step 1:** ATTENDUS[1] complet : test examen → FAIL (examen provisoire).
- [ ] **Step 2: Rédiger** `contenu/niveau-1/examen.md` : ≥ 24 exercices, ≥ 2 par pièce, ≥ 10 `coup` moteur (fourchette, clouage, enfilade, mat du couloir, opposition, percée).
- [ ] **Step 3:** `npm run contenu` → 0 problème ; `npm test`, `npm run build` → PASS.
- [ ] **Step 4: Vérification dans l'app** comme tâche 6, sur un module du niveau 1 (dont Pièges et Limites) et la carte du niveau 1 ; nettoyer les données de test.
- [ ] **Step 5: Commit** `contenu: examen du niveau 1`.

### Task 14: Relecture factuelle indépendante

- [ ] **Step 1:** Confier à un relecteur frais (sous-agent sur le modèle le plus capable) tous les fichiers `contenu/` avec la consigne : relever chaque affirmation historique ou de règle douteuse, datée trop précisément, ou fausse ; chaque explication pédagogique trompeuse ; chaque terme utilisé sans entrée de glossaire. Réponse : liste `fichier:ligne — problème — correction proposée`.
- [ ] **Step 2:** Appliquer chaque correction justifiée (les rejetées vont au ledger comme `Ruling:`).
- [ ] **Step 3:** `npm run contenu` → 0 problème ; `npm test` → PASS.
- [ ] **Step 4: Commit** `contenu: corrections de la relecture factuelle`.
