# Présentation d'accueil : plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Cinq slides de présentation, montrées une fois après le pseudo (en ligne) ou au premier lancement (en local), avec Platon en gravure découpée, puis le test de niveau ou le parcours.

**Architecture:**
- Contenu des slides en données pures (`slides.ts`), logique pure de « déjà vue » (`presentation.ts`) et vue DOM (`vue-presentation.ts`), branchés sur une nouvelle route `presentation` dans `main.ts`.
- Un champ `presentationVue` dans la progression, fusionné côté navigateur (`fusion.ts`) et côté serveur local (`serveur.py`).
- L'image est une PNG ne contenant que de la transparence, colorée par un masque CSS.

**Tech Stack:** TypeScript, Vite (`base: './'`), Vitest (environnement node), Python unittest.

**Spec:** `docs/superpowers/specs/2026-12-22-presentation-accueil-design.md`

## Global Constraints

- Français partout. « dame », jamais « reine ». Aucun mot violent. Tutoiement.
- Ne jamais écrire dans le vrai `sauvegarde/` : vérifier sur la copie `.superpowers/verif-app` (port 8766).
- Ne pas commiter la reproduction de la fresque (`.superpowers/maquettes/presentation/athenes.jpg`, 2,4 Mo) ni la photo MeisterDrucke.
- Ne pas pousser ni publier sans l'accord d'Étienne.
- Terminer chaque message de commit par `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Vérifications obligatoires :
  - `npx vitest run` ;
  - `npx tsc --noEmit -p .` ;
  - `npx tsc --noEmit -p functions` ;
  - `python3 -m unittest discover tests_serveur`.

## Review Focus

1. **Un pseudo nouveau dont la progression contient déjà `presentationVue`** (copie fusionnée depuis le serveur) : la présentation ne doit pas réapparaître, et le test de niveau doit s'ouvrir directement s'il est à faire. Testé dans la tâche 1 (`doitAfficherPresentation`) ; câblage vérifié dans la tâche 4.
2. **La fusion serveur ou navigateur avec une seule copie marquée** : la marque ne doit jamais se perdre, quel que soit l'ordre ancien/nouveau. Testé dans la tâche 1, en TypeScript et en Python.
3. **Échap ou « Passer » sur la première slide** : la présentation compte comme vue, et l'on n'y revient pas au rechargement. Testé dans la tâche 4 (vérification à l'œil) ; la logique de marquage est testée dans la tâche 1.
4. **Revoir la présentation depuis le pied du parcours, une fois le test fait** : le bouton final mène au parcours, pas au test de niveau. Testé dans la tâche 2 (`testAFaire: false`).
5. **Le thème sombre** : l'image doit rester visible et prendre la couleur `--texte-2`. Vérifié à l'œil dans la tâche 4.

---

### Task 1: Mémoire de la présentation (progression, fusion, serveur)

**Files:**
- Modify: `src/progression/types.ts` (ajouter `presentationVue?: string` à `Progression`, avec un commentaire de documentation)
- Create: `src/presentation/presentation.ts`
- Modify: `src/progression/fusion.ts`, `serveur.py` (fonction `fusionner`)
- Test: `tests/presentation/presentation.test.ts`, `tests/progression/fusion.test.ts`, `tests_serveur/test_serveur.py`

**Interfaces:**
- Produces:
  - `doitAfficherPresentation(p: Progression): boolean` ;
  - `marquerPresentationVue(p: Progression, quand: Date): Progression`, qui renvoie une copie avec `presentationVue` et `majLe` égaux à `quand.toISOString()`, sans muter `p`.

- [ ] **Step 1: Écrire les tests qui échouent**

Dans `tests/presentation/presentation.test.ts` :
- `doitAfficherPresentation` est vraie pour une progression sans `presentationVue`, et fausse avec `presentationVue: '2026-12-22T10:00:00.000Z'`.
- `marquerPresentationVue(p, new Date('2026-12-22T10:00:00Z'))` renvoie `presentationVue === '2026-12-22T10:00:00.000Z'` et `majLe` identique, et laisse `p` sans `presentationVue`.

Dans `fusion.test.ts`, test « la présentation reste vue si l'une des copies l'a vue » :
- `fusionner(a, b)` et `fusionner(b, a)` donnent `presentationVue === '2026-12-20T…'`, quand seule `b` la porte.
- Quand les deux la portent, avec les dates `2026-12-20…` et `2026-12-21…`, le résultat garde la plus ancienne, `2026-12-20…`.

Dans `test_serveur.py`, test `test_la_presentation_vue_n_est_jamais_perdue` : les mêmes trois cas avec `serveur.fusionner`.

- [ ] **Step 2: Vérifier l'échec**

Run: `npx vitest run tests/presentation tests/progression/fusion.test.ts && python3 -m unittest tests_serveur.test_serveur -k presentation`
Expected: FAIL (module `presentation` introuvable ; `presentationVue` absente).

- [ ] **Step 3: Implémenter**

- `presentation.ts` contient les deux fonctions.
- Dans `fusion.ts`, juste avant `return r`, la règle : si l'une ou les deux copies ont `presentationVue`, garder la plus petite chaîne présente.
- Dans `serveur.py`, la même règle avant le calcul de `majLe`, avec un commentaire « Même règle que fusion.ts ». Si aucune des deux copies n'a le champ, `resultat.pop("presentationVue", None)`.

- [ ] **Step 4: Vérifier le succès**

Run: même commande que l'étape 2.
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/progression/types.ts src/presentation/presentation.ts src/progression/fusion.ts serveur.py tests/presentation tests/progression/fusion.test.ts tests_serveur/test_serveur.py
git commit -m "Présentation : mémoire « déjà vue » dans la progression, fusion navigateur et serveur"
```

### Task 2: Contenu des slides

**Files:**
- Create: `src/presentation/slides.ts`
- Test: `tests/presentation/slides.test.ts`

**Interfaces:**
- Produces:
```ts
export interface PointSlide { icone: string; titre: string; texte: string }
export interface Slide {
  etiquette: string;          // petite ligne dorée au-dessus du titre
  titre: string;
  paragraphes: string[];      // peut être vide
  points: PointSlide[];       // peut être vide
  legende: boolean;           // affiche « 🔒 fermé · ● ouvert · ✓ validé »
  citation?: string;          // en italique, slide 1
  image: boolean;             // Platon à droite (slide 1 seulement)
}
export interface OptionsSlides { enLigne: boolean; pseudo?: string; testAFaire: boolean }
export function slides(o: OptionsSlides): Slide[];        // toujours 5 slides
export function libelleFin(o: OptionsSlides): string;     // 'Passer au test de niveau →' si o.testAFaire, sinon 'Commencer →'
```

- [ ] **Step 1: Écrire les tests qui échouent**

Dans `slides.test.ts` :
- `slides({ enLigne: true, pseudo: 'Ada', testAFaire: true })` :
  - contient 5 slides ;
  - `[0].etiquette === 'Bienvenue, Ada'` ;
  - `[0].image === true` ;
  - l'un des `paragraphes` de `[2]` contient `test de niveau`.
- `libelleFin({ enLigne: true, testAFaire: true }) === 'Passer au test de niveau →'`, et `libelleFin({ enLigne: true, testAFaire: false }) === 'Commencer →'`.
- En local (`{ enLigne: false, testAFaire: false }`) :
  - `[0].etiquette === 'Bienvenue'` ;
  - aucun texte des slides (`JSON.stringify`) ne contient `test de niveau` ni `testeur` (insensible à la casse).
- Pour les deux modes, `JSON.stringify(slides(o))` ne contient pas `reine` (insensible à la casse).

- [ ] **Step 2: Vérifier l'échec**

Run: `npx vitest run tests/presentation/slides.test.ts`
Expected: FAIL (module introuvable).

- [ ] **Step 3: Implémenter `slides` et `libelleFin` avec ce texte exact**

**1. Accueil**
- etiquette : `Bienvenue, {pseudo}` en ligne, `Bienvenue` en local ;
- titre : « La meilleure académie du monde pour apprendre les échecs » ;
- paragraphe : « Ou du moins, celle qui compte le devenir. En quelques écrans : ce que nous cherchons à faire, et comment tu vas t'y prendre. » ;
- citation : « Platon montre le ciel des idées. Ici, on les fait descendre sur l'échiquier. » ;
- `image: true`.

**2. Méthode**
- etiquette : « Notre manière d'enseigner » ;
- titre : « Comprendre d'abord, retenir ensuite » ;
- points :
  - 💡 « Une idée à la fois » : « Chaque leçon explique un seul principe, avec son histoire, avant de te le faire jouer. »
  - ♟ « Tout de suite sur l'échiquier » : « Tu ne lis pas les échecs : tu les joues, exercice après exercice. »
  - ↻ « Revenir au bon moment » : « Ce que tu rates revient vite ; ce que tu maîtrises revient de plus en plus tard. C'est la répétition espacée. »
  - ✓ « Vérifié par le moteur » : « Chaque position est contrôlée par Stockfish : pas de solution fausse, pas de piège involontaire. »

**3. Parcours**
- etiquette : « Le parcours » ;
- titre : « Des niveaux, des modules, des étapes » ;
- paragraphe 1 : « Chaque niveau regroupe des modules ; un examen le valide et ouvre le suivant. Les couleurs te disent où tu en es : » ;
- `legende: true` ;
- paragraphe 2, **seulement si `o.enLigne && o.testAFaire`** : « Juste après cette présentation, un test de niveau mesure ce que tu sais déjà et ouvre directement les niveaux correspondants. Inutile de réapprendre la marche du cavalier si tu la connais. »

**4. Outils**
- etiquette : « Tes outils » ;
- titre : « Autour du parcours » ;
- points :
  - ↻ « Révision » : « Les exercices à reprendre, ratés en premier. »
  - 📊 « Bilan » : « Tes forces et tes faiblesses, par thème, avec un entraînement ciblé. »
  - ★ « Mon répertoire » : « Tes ouvertures, récitées de mémoire, et l'adversaire qui sort de la théorie. »
  - ♞ « Entraînement aux cases, À l'aveugle, Apparence » : « Pour voir l'échiquier sans le regarder, et le voir à ton goût. »

**5. Retours**
- titre : « Ton avis construit l'académie » ;
- en ligne :
  - etiquette : « Tu es testeur » ;
  - paragraphes :
    - « Une explication obscure, un exercice douteux, une idée : le bouton « Signaler », toujours présent, nous l'envoie directement, avec l'endroit où tu te trouves. »
    - « Chaque retour est lu. Les plus utiles changent l'application dans les jours qui suivent. »
- en local :
  - etiquette : « Tes retours » ;
  - paragraphe unique : « Une explication obscure, un exercice douteux, une idée : le bouton « Signaler », toujours présent, la garde avec l'endroit où tu te trouves. »

- [ ] **Step 4: Vérifier le succès**

Run: `npx vitest run tests/presentation/slides.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/presentation/slides.ts tests/presentation/slides.test.ts
git commit -m "Présentation : contenu des cinq slides, en ligne et en local"
```

### Task 3: L'image de Platon et sa licence

**Files:**
- Create: `public/images/platon.png` (exportée depuis la maquette locale)
- Modify: `src/licences/vue-licences.ts`

**Interfaces:**
- Produces: `public/images/platon.png`, de 800 × 1745 pixels, entièrement blanche, l'information étant portée par la transparence. La tâche 4 l'utilise comme masque CSS.

- [ ] **Step 1: Ajouter une fonction d'export dans la maquette**

La maquette est `.superpowers/maquettes/presentation/index.html`, qui n'est pas suivie par git. La fonction rend l'essai G :
- `melanges()` avec `MW = 800` ;
- couleur 255,255,255, opacité 1 ;
- canvas converti avec `toBlob('image/png')`, puis envoyé en POST à un récepteur local temporaire.

- [ ] **Step 2: Lancer le récepteur et exporter**

Le récepteur est un script Python temporaire, lancé en arrière-plan sur le port 8791. Il écrit le corps de la requête POST dans `public/images/platon.png`, puis s'arrête. Il autorise CORS pour `http://localhost:8790`.

Run: `file public/images/platon.png && ls -l public/images/platon.png`
Expected: `PNG image data, 800 x 1745, 8-bit/color RGBA`, et une taille inférieure à 400 Ko.

- [ ] **Step 3: Ajouter la ligne de licence**

Dans `afficherLicences`, ajouter une section `h2` « Image », placée après la liste des composants, avec ce paragraphe :

> « Platon, d'après *L'École d'Athènes* de Raphaël (1509-1511), œuvre du domaine public. Relevé réalisé pour l'Académie à partir d'une reproduction de Wikimedia Commons. »

La mention « Wikimedia Commons » est un lien vers `https://commons.wikimedia.org/wiki/File:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg`.

- [ ] **Step 4: Vérifier**

Run: `npx tsc --noEmit -p . && npx vitest run`
Expected: aucune erreur ; tous les tests passent.

- [ ] **Step 5: Commit**

```bash
git add public/images/platon.png src/licences/vue-licences.ts
git commit -m "Présentation : Platon en gravure découpée, et sa mention dans les licences"
```

### Task 4: La vue, la route et le branchement au démarrage

**Files:**
- Create: `src/presentation/vue-presentation.ts`
- Modify:
  - `src/app/routeur.ts` (`{ vue: 'presentation' }` ↔ `#/presentation`) ;
  - `src/main.ts` ;
  - `src/parcours/vue-carte.ts` (lien de pied de page) ;
  - `src/style.css`.
- Test: `tests/app/routeur.test.ts`

**Interfaces:**
- Consumes:
  - de la tâche 1 : `doitAfficherPresentation`, `marquerPresentationVue` ;
  - de la tâche 2 : `slides`, `libelleFin`, `Slide` ;
  - de la tâche 3 : `public/images/platon.png`.
- Produces: `afficherPresentation(racine: HTMLElement, o: { slides: Slide[]; libelleFin: string; surFin: () => void }): () => void`. La valeur renvoyée est la fonction de nettoyage, qui retire l'écouteur clavier.

- [ ] **Step 1: Test de route qui échoue**

Dans `routeur.test.ts`, vérifier que `analyserRoute('#/presentation')` renvoie `{ vue: 'presentation' }` et que `versHash({ vue: 'presentation' })` renvoie `'#/presentation'`.

Run: `npx vitest run tests/app/routeur.test.ts`
Expected: FAIL.

- [ ] **Step 2: Ajouter la route dans `routeur.ts`, puis relancer**

Expected: PASS.

- [ ] **Step 3: Écrire `vue-presentation.ts` et son CSS**

Structure, reprise de la maquette :
- une scène centrée sur `var(--fond)` ;
- une carte `var(--surface)` d'environ 880 × 520 px, avec une bordure `var(--bord)` et l'ombre `var(--ombre)` ;
- l'étiquette en petites capitales `var(--or)`, le titre en `var(--serif)` ;
- les points en grille icône + texte, puis la légende et la citation en italique ;
- en bas, les points d'avancement, « Précédent » (absent sur la première slide), « Passer » en bouton discret, et le bouton principal : « Suivant → », ou `libelleFin` sur la dernière slide.

Platon :
- sur la slide où `image` est vrai, un `div.presentation-platon` à droite, sur environ 30 % de la largeur ;
- le texte de cette slide est limité à environ 62 % de la largeur, pour ne jamais toucher l'image ;
- le style est posé depuis le TS, avec `--masque: url(${import.meta.env.BASE_URL}images/platon.png)`. En CSS : `mask: var(--masque) center / contain no-repeat` (avec la variante `-webkit-mask`), `background: var(--texte-2)` et `opacity: .55`.

Clavier :
- → va à la slide suivante, ← à la précédente ;
- Échap appelle `surFin`.

Accessibilité :
- focus sur le bouton principal à chaque changement de slide ;
- `aria-live="polite"` sur le conteneur du titre.

« Passer » et le bouton de la dernière slide appellent tous deux `surFin`.

- [ ] **Step 4: Brancher dans `main.ts` et `vue-carte.ts`**

Route `presentation` dans `afficher()` :
- `nettoyer = afficherPresentation(racine, { slides: slides(o), libelleFin: libelleFin(o), surFin })` ;
- avec `o = { enLigne: EN_LIGNE, pseudo: identite?.pseudo, testAFaire: EN_LIGNE && !progression.positionnement }`.

`surFin` fait deux choses :
- `enregistrer(marquerPresentationVue(progression, new Date()))` ;
- puis `aller({ vue: 'positionnement' })` si `o.testAFaire`, sinon `aller({ vue: 'carte' })`.

Démarrage, en remplacement de la ligne actuelle :
```ts
if (doitAfficherPresentation(progression)) aller({ vue: 'presentation' });
else if (pseudoNouveau && !progression.positionnement) aller({ vue: 'positionnement' });
else afficher();
```

Dans `vue-carte.ts`, ajouter au pied (`carte-pied`) un lien « Présentation » vers `#/presentation`, avant « Licences et code source », séparé par « · ».

- [ ] **Step 5: Vérifier l'ensemble**

Run: `npx vitest run && npx tsc --noEmit -p . && npx tsc --noEmit -p functions && python3 -m unittest discover tests_serveur`
Expected: tout passe.

Vérifier ensuite à l'œil sur l'application de test (copie `.superpowers/verif-app`, port 8766), après `npx vite build`.

En local :
- au premier chargement, la présentation s'affiche ;
- « Passer » mène au parcours ;
- après un rechargement, elle ne revient pas ;
- le lien « Présentation » la rouvre ;
- dans les deux thèmes, Platon est visible et ne touche pas le texte ;
- les flèches et Échap fonctionnent.

En ligne, avec `npm run build:en-ligne` et la configuration de prévisualisation « en-ligne », sur le port 8788 :
- un pseudo nouveau voit la présentation ;
- le dernier bouton affiche « Passer au test de niveau → » et mène au test.

Après la vérification en ligne, reconstruire `dist` en mode local avec `npx vite build`, pour que `Académie.command` reste en mode local.

- [ ] **Step 6: Commit**

```bash
git add src/presentation/vue-presentation.ts src/app/routeur.ts src/main.ts src/parcours/vue-carte.ts src/style.css tests/app/routeur.test.ts
git commit -m "Présentation d'accueil : cinq slides après le pseudo, Platon en gravure, à revoir depuis le parcours"
```
