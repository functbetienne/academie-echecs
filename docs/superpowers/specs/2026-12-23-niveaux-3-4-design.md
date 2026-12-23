# Niveaux 3 et 4 — La stratégie et les finales

Programme approuvé par l'utilisateur le 2026-12-23 (« Oui, ça me va »). Design à valider.

## Pourquoi

L'utilisateur vise un très bon niveau de club sur plusieurs années et veut des niveaux **longs et profonds**. Les niveaux 0 à 2 sont en ligne et testés ; le design initial (`2026-12-05-academie-echecs-design.md`, §5.1) prévoit ensuite la stratégie (« concepts par pièce et par structure, et comment les écoles les ont traités ») puis les finales (« pièce par pièce »). Tous les niveaux sont ouverts dès le départ : un élève qui connaît ses ouvertures peut commencer directement par le niveau 3 ou 4, chaque niveau gardant l'ordre de ses modules.

## Objectifs

- Niveau 3 : 26 modules et un examen. Niveau 4 : 25 modules et un examen.
- Même exigence que les niveaux 1 et 2 : sept étapes par module, fiche « À retenir », Bonus, tout vérifié par Stockfish puis relu par un relecteur indépendant.
- Même méthode de travail qu'au niveau 2 : un agent rédacteur par lot de 4 à 5 modules, vérification moteur, relecture factuelle indépendante, corrections, puis vérification dans l'app de test.

## Non-objectifs

- La partie d'application en fin de module et les grandes parties commentées (niveau 5).
- Les adversaires à caractère et les écoles comme niveau à part (niveau 6) : ici, les écoles servent de fil dans l'Histoire.
- Aucune base de parties ni table de finales embarquée dans l'app.

## Anti-objectifs (échecs même si « ça marche »)

- Un exercice qui refuse un coup juste : l'élève apprend que le bon coup est faux.
- Une Histoire qui invente une partie, une date ou une citation pour faire joli.
- Des leçons de stratégie qui ne disent que « c'est mieux » sans montrer **pourquoi** sur l'échiquier.

## Programme

### Niveau 3 — La stratégie (`contenu/niveau-3/`, ordre gardé)

- **A. Évaluer et planifier** : `n3-elements` (les éléments d'une position : matériel, activité, structure, sécurité du roi, espace) ; `n3-plan` (du jugement au plan).
- **B. Les pièces** : `n3-bon-mauvais-fou` ; `n3-fou-cavalier` ; `n3-paire-fous` ; `n3-avant-poste` ; `n3-colonne-ouverte` ; `n3-septieme-rangee` ; `n3-dame` (la dame au milieu de partie) ; `n3-roi-milieu` (le roi au milieu de partie).
- **C. Les structures de pions** : `n3-pion-isole` ; `n3-pions-pendants` ; `n3-pions-doubles` ; `n3-pion-arriere` (pion arriéré et cases faibles) ; `n3-chaine` ; `n3-majorite` ; `n3-pion-passe` (au milieu de partie) ; `n3-structures-types` (Carlsbad, Maroczy, hérisson).
- **D. Les plans** : `n3-roques-opposes` ; `n3-roques-meme-cote` ; `n3-attaque-minorite` ; `n3-jeu-aile` (l'espace et le jeu sur une aile) ; `n3-prophylaxie` ; `n3-echanges` ; `n3-initiative` (initiative et sacrifice positionnel) ; `n3-convertir` (convertir un avantage).
- Examen de passage quand les 26 modules sont là.
- Les écoles dans l'Histoire, là où le lien est établi (par exemple Steinitz et les éléments, Nimzowitsch et l'avant-poste ou la prophylaxie, Petrossian et la prophylaxie). Faits établis seulement.

### Niveau 4 — Les finales (`contenu/niveau-4/`, ordre gardé)

- **A. Les principes** : `n4-roi-actif` ; `n4-pion-passe` ; `n4-carre` (la règle du carré, revue et approfondie) ; `n4-passer-en-finale` (quand échanger pour y aller).
- **B. Finales de pions** : `n4-opposition` ; `n4-cases-critiques` ; `n4-triangulation` ; `n4-percee` ; `n4-passe-eloigne` ; `n4-majorite`.
- **C. Pièces mineures** : `n4-cavalier-pions` ; `n4-mauvais-fou` (le fou et le pion de la mauvaise couleur) ; `n4-fous-opposes` ; `n4-fou-contre-cavalier` ; `n4-mat-fou-cavalier`.
- **D. Les tours** : `n4-lucena` ; `n4-philidor` ; `n4-tour-active` ; `n4-tour-contre-pions` ; `n4-septieme`.
- **E. La dame** : `n4-dame-contre-pion` (dont les nulles du pion en septième) ; `n4-dame-contre-tour`.
- **F. La méthode** : `n4-zugzwang` ; `n4-forteresse` ; `n4-principes` (les principes généraux de la finale).
- Examen de passage quand les 25 modules sont là.

### Livraison

- Le niveau 3 d'abord, puis le niveau 4. Un seul rédacteur à la fois (le glossaire est partagé).
- Tant qu'un niveau n'est pas complet : `enConstruction: true` dans `niveau.yaml`, pas d'examen (comme au niveau 2).
- Chaque lot est fusionné et peut être publié dès qu'il est relu, sans attendre la fin du niveau.

## Contraintes

- `contenu/GUIDE.md` s'applique en entier : ton (Ovide, sarcasme subtil, aucun mot violent, « dame »), profondeur (quoi, pourquoi, comment, quand ça ne marche pas), sept étapes, volumes, vérification, vérité historique, glossaire.
- Les tests de couverture (`tests/contenu/catalogue-reel.test.ts`) s'étendent aux niveaux 3 et 4 : modules attendus dans l'ordre, fiches « À retenir », au moins 5 termes du glossaire par module.
- **Aucune suite de coups d'une partie réelle écrite de mémoire.** Une position théorique (Lucena, Philidor) se donne comme position, vérifiée par le moteur, pas comme une partie.

## Deux points techniques

### 1. Exercices de stratégie : le mode `moteur="plan"`

En stratégie, plusieurs coups sont souvent bons ; la règle actuelle (le coup attendu est le meilleur et le seul à moins de 1,50 pion) écarterait la plupart des positions intéressantes. On ajoute un mode, calqué sur `moteur="ouverture"` :

- La consigne demande un coup précis par son idée (« installe ton cavalier sur l'avant-poste », « double tes tours sur la colonne ouverte »).
- Vérification Stockfish : le coup attendu doit être **sain** (à 0,60 pion au plus du meilleur). Les autres coups ne sont pas exigés uniques.
- Dans l'app : un autre coup reçoit « Ce n'est pas le coup demandé. Réessaie. »
- Ces exercices ne comptent pas parmi les 3 « coups vérifiés » exigés dans chaque Évaluation : ceux-là restent des coups uniques (tactique dans la position stratégique, ou coup forcé).
- Les QCM restent le cœur de l'évaluation en stratégie (« quel plan ? », « quelle pièce est mauvaise ? »).

### 2. Finales : le moteur sans tables de finales

Stockfish (profondeur 18) n'a pas de tables de finales ; il connaît quelques finales de base mais peut se tromper sur une forteresse ou une nulle théorique. Règles :

- On préfère les positions où **un seul coup gagne** (ou un seul coup tient la nulle) : c'est le cœur de l'enseignement des finales, et la règle actuelle du coup unique s'y applique bien.
- Une position où le moteur contredit la théorie connue est **remplacée**, jamais forcée en `libre`. La relecture factuelle vérifie le résultat théorique annoncé.
- Si le premier lot du niveau 4 montre que trop de positions justes sont refusées, on en reparle (par exemple des tables de finales à 5 pièces pour la seule vérification, environ 1 Go à télécharger, avec ton accord).

## Approches

- **Retenue — un niveau après l'autre, par lots de 4 à 5 modules, un rédacteur à la fois** : même méthode que le niveau 2, qui a bien marché ; le glossaire et le test de couverture ne sont jamais modifiés par deux agents en même temps.
- Écartée — deux rédacteurs en parallèle (un par niveau) : plus rapide, mais conflits sur le glossaire et le test de couverture, et deux fois plus de relectures à suivre en même temps.
- Écartée — tout le contenu des deux niveaux en un seul plan géant puis une seule relecture : les erreurs d'un lot se répéteraient dans les suivants avant d'être vues.

## Laissé au rédacteur

- Le choix des positions et des exemples, l'Histoire de chaque module (dans le respect du guide), les titres exacts.
- Le découpage fin des étapes, tant que les volumes du guide sont respectés.

## Précisions (choix de Claude, après relecture du design)

- **Le mode `plan` est à coder**, en première tâche, avant tout module du niveau 3 : analyseur, vérification (même seuil de 0,60 pion que `ouverture`, sans exigence d'unicité), message de l'app « Ce n'est pas le coup demandé. Réessaie. », tests et guide.
- **Examens** : au moins 2 questions par module, comme aux niveaux 1 et 2, soit au moins 52 pour le niveau 3 et 50 pour le niveau 4 (`EXAMEN_MIN`).
- **Ordre libre** (décision du 23 décembre, après la première publication) : `ordreLibre: true` aux niveaux 3 et 4, comme au niveau 2. L’élève peut suivre le parcours conseillé (ordre des fichiers) ou ouvrir le module de son choix ; les étapes d’un module restent dans l’ordre.
- **Test de niveau en ligne** : aujourd'hui limité aux niveaux 0 à 2. Il s'étend à un niveau dès que son examen existe (tâche de l'examen).
- **Glossaire** : les « 5 termes par module » comptent tous les liens vers le glossaire, anciens ou nouveaux ; chaque terme nouveau a son entrée.
- **Finales refusées à tort** : au-delà de 5 positions justes refusées dans un même lot du niveau 4, on s'arrête et on en reparle avec l'utilisateur.
- **Fusion et publication** : comme jusqu'ici, Claude demande à l'utilisateur avant chaque fusion et chaque publication ; l'utilisateur fait lui-même le `git push`. Un niveau en construction est visible par les testeurs, avec la mention « Niveau en construction : la suite arrive. »
