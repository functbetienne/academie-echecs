# Rappel du module précédent — design

## Intention

Au début de chaque nouveau module, l'élève revoit ce qu'il a appris dans le module précédent : une fiche « À retenir » et 2 ou 3 exercices express. Le but : que chaque leçon s'appuie sur la précédente au lieu de la remplacer. C'est un échauffement, pas un contrôle.

## Objectifs

- Une **fiche « À retenir »** par module : 3 à 5 idées clés, chacune montrée sur l'échiquier, dans le style des leçons (sobre mais expliqué, cf. `contenu/GUIDE.md` § Profondeur).
- Une **vue Rappel** qui affiche la fiche du module précédent puis 2 ou 3 exercices tirés de ce module, en priorité ceux que l'élève a ratés.
- La vue s'ouvre **automatiquement la première fois** que l'élève entre dans un nouveau module ; un **bouton « Rappel »** sur la carte du module la rouvre quand il veut.
- L'app note désormais, **exercice par exercice**, si l'élève l'a réussi du premier coup, pour cibler les rappels.

## Non-objectifs

- Pas de répétition espacée (J+1, J+3…), pas de notification : chantier séparé, plus tard.
- Pas de score, pas d'effet sur le verrou, sur « Continuer » ni sur le compteur d'étapes validées.

## Anti-objectifs (échec même si « ça marche »)

- Un rappel qui bloque ou ralentit la progression : il doit toujours pouvoir être passé d'un clic.
- Un rappel long : il doit tenir en 2 à 3 minutes.
- Un rappel qui réapparaît à chaque ouverture du module.

## Approches considérées

- **A. Vue « Rappel » à part (choisie par l'utilisateur).** Une vue comme « Exercices + », hors du verrou. Coût : une vue et un marqueur « rappel vu » dans la progression.
- B. Une vraie étape « Rappel » dans le module : il faudrait l'exclure du verrou, du comptage et de « Continuer » à de nombreux endroits ; risque de casser le verrou strict. Écartée.
- C. Le rappel collé en tête de l'Histoire : il réapparaîtrait à chaque ouverture et ses exercices compteraient dans le score de l'Histoire. Écartée.

## Décisions de l'utilisateur

- Approche A.
- Le rappel apparaît automatiquement **seulement la première fois** qu'on ouvre un nouveau module, puis reste accessible par un bouton.
- Pas de verrou ; on peut passer d'un clic.
- Les fiches sont **écrites à la main** (pas générées) : c'est Claude qui les rédige, comme le reste du contenu, avec la vérification Stockfish et une relecture factuelle indépendante avant de les considérer comme terminées.
- Exercices en priorité **ceux ratés** ; tant que l'app n'a pas cette information (progression existante), tirage au hasard.

## Le comment

### Contenu : section `# À retenir`

- Chaque fichier de module reçoit une section `# À retenir`, placée **après `# Évaluation` et avant `# Bonus`**. Elle n'est pas une étape : l'analyseur la range dans un nouveau champ `Module.aRetenir: Bloc[]`.
- Elle ne contient **que des blocs texte et `::: position`** (aucun exercice) : **3 à 5 blocs `position`**, un par idée. Les liens de glossaire `[[…]]` y fonctionnent comme ailleurs ; les `eval` y sont vérifiés par Stockfish comme ailleurs.
- Obligatoire pour tous les modules (test de couverture). `contenu/GUIDE.md` et l'en-tête de `scripts/contenu/analyser.ts` documentent la section.
- Les 11 modules existants (niveaux 0 et 1) reçoivent leur fiche dans ce chantier.

### Quel module précédent

- Module précédent = le module d'`ordre` juste inférieur dans le même niveau.
- Premier module d'un niveau N > 0 : le **dernier module du niveau N − 1** *(choix de Claude : plus simple qu'une fiche d'examen, et c'est la leçon la plus récente)*.
- Premier module du niveau 0 (`n0-echiquier`) : pas de rappel, pas de bouton.

### Suivi par exercice (progression)

- Nouveau champ facultatif `Progression.exercices: Record<idExercice, { reussi: boolean; derniere: string }>` : pour chaque exercice résolu, dans **n'importe quel mode** (étape, évaluation, examen, bonus, rappel), `reussi` = réussi du premier coup sans indice (même définition que le score actuel), `derniere` = date ISO. Une nouvelle tentative remplace l'ancienne.
- Nouveau champ facultatif `Progression.rappelsVus: string[]` (identifiants des modules dont le rappel a été vu ou passé).
- Les champs sont facultatifs : une progression existante (sans eux) reste valide, `version` reste 1.
- Fusion copie serveur / copie navigateur, **des deux côtés** : `src/progression/fusion.ts` **et** `serveur.py` (sa fonction `fusionner`, avec ses tests dans `tests_serveur/`), qui aujourd'hui ne garde que l'envoi le plus récent pour les champs qu'elle ne connaît pas. Règle : `rappelsVus` = union ; `exercices` = pour chaque clé, l'entrée la plus récente selon `derniere`. *(Choix de Claude : sans cela, une sauvegarde venue d'un onglet ancien effacerait les rappels vus.)*
- Les identifiants d'exercice sont ceux existants (`<module>/<étape>/<index>`). Si le contenu change et qu'un identifiant n'existe plus, l'entrée est simplement ignorée.

### Choix des exercices

Fonction pure (testée) : à partir du module précédent et de la progression, choisir **3 exercices** (moins s'il y en a moins) parmi ses exercices de coup et QCM des étapes **Exercices, Évaluation et Bonus** :
1. d'abord ceux dont le dernier résultat est **raté** ;
2. puis ceux **jamais faits** ;
3. puis les autres ;
au hasard à l'intérieur de chaque groupe. Le hasard est injectable pour les tests.

### La vue Rappel

- Route `#/rappel/<moduleId>` (le module **qu'on ouvre** ; la vue affiche la fiche de son module précédent).
- Titre : « Rappel — <titre du module précédent> ». Contenu : la fiche (blocs `aRetenir`), puis les exercices choisis, rendus par le lecteur « livre interactif » existant (`vue-lecon.ts`), dans un nouveau mode `rappel` : pas de seuil, pas de message « il faut 80 % », écran de fin simple.
- Un bouton **« Passer »** toujours visible ; l'écran de fin propose **« Continuer »**. Les deux mènent à l'étape que l'élève voulait ouvrir (par défaut la prochaine étape ouverte du module ; si aucune, la carte).
- Les exercices du rappel alimentent le suivi par exercice, mais aucun score d'étape.

### Déclenchement automatique

- Quand l'élève ouvre une étape d'un module (depuis la carte ou « Continuer ») et que ce module a un module précédent, **n'est pas encore validé** et n'est pas dans `rappelsVus`, l'app affiche d'abord le rappel, puis l'étape demandée. Un module déjà validé (relecture d'une ancienne leçon) ne déclenche jamais le rappel automatique : seul le bouton le montre.
- Le rappel est marqué comme vu **dès qu'il s'affiche** *(choix de Claude : quelle que soit la façon de le quitter — Passer, Continuer, « ← Parcours », fermeture de l'onglet — il ne reviendra pas tout seul)*.
- Le rappel est montré même si l'élève a validé le module précédent sans en suivre les étapes (validation directe, test d'entrée) *(choix de Claude : il a prouvé qu'il connaissait ces notions ; la fiche reste un échauffement utile et se passe d'un clic)*.
- Valable aussi pour un module déjà commencé avant ce chantier (progression existante) : le rappel apparaîtra une fois à la prochaine ouverture. *(Choix de Claude : simple et sans risque ; un seul rappel de trop au pire.)*
- La validation directe d'un module (passer son Évaluation sans les étapes) déclenche aussi le rappel au premier accès.

### Bouton « Rappel »

Sur la carte du parcours, chaque module **non verrouillé** qui a un module précédent porte un bouton « Rappel », à côté de « Exercices + ».

## Laissé au constructeur

- Le style visuel de la vue (reprendre celui des leçons et du bonus).
- Le texte exact des boutons et de l'écran de fin, dans le ton du reste de l'app.
- La forme exacte du test de couverture des fiches.
