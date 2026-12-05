# Académie d'échecs — Document de conception

*Date : 2026-12-05 · Statut : en attente de validation*

## 1. Intention

Une académie d'échecs personnelle, **entièrement hors ligne**, pour un débutant qui veut **comprendre la logique du jeu** et atteindre **un très bon niveau de club sur plusieurs années** (pas devenir grand maître). Environ une heure par jour en moyenne, mais la durée varie : certains jours plus, d'autres moins. L'apprentissage doit être ludique, interactif, autonome, et donner envie de revenir.

L'utilisateur est francophone ; toute l'app est en français.

## 2. Objectifs, non-objectifs, anti-objectifs

**Objectifs**
- Un **circuit guidé** du niveau zéro au niveau avancé, avec des **évaluations qui verrouillent** le passage à l'étape suivante.
- Pour chaque sujet : théorie, démonstration, exercices, pièges, limites, évaluation.
- Une **documentation présente en permanence** à côté de la leçon.
- L'**histoire du jeu** partout : de l'Antiquité (chaturanga, shatranj) à l'ère des moteurs, anecdotes, grandes parties commentées.
- Les **écoles et styles de jeu** (romantique, classique, hypermoderne, soviétique…) étudiés comme philosophies stratégiques, intégrés au circuit.
- **Jouer en local** contre des adversaires aux styles différents.
- **Suivi de progression** visible.
- Interface **minimaliste, fluide, centrée sur l'apprentissage**.

**Non-objectifs**
- Pas de jeux cousins (xiangqi, shogi…) — on se concentre sur les échecs. Seuls le chaturanga et le shatranj sont présents, en tant qu'ancêtres directs.
- Pas de jeu en ligne, pas de compte, pas de synchronisation cloud.
- Pas de mémorisation encyclopédique d'ouvertures : on enseigne les idées.
- Pas de reproduction de livres protégés par le droit d'auteur (on s'inspire des idées, on cite brièvement, on renvoie à la liste de lecture).

**Anti-objectifs** (ce qui ferait échouer le projet même s'il « marche »)
- Une app qui demande Internet pour fonctionner.
- Un écran chargé, lent ou qui détourne de l'échiquier.
- Des évaluations triviales qui laissent passer sans compréhension réelle.
- Être bloqué sans recours : la leçon en cours et des exercices supplémentaires doivent toujours rester accessibles.
- Perdre sa progression.

## 3. Contraintes

- **Hors ligne à l'exécution.** Internet n'est utilisé qu'une fois, au moment de la construction (téléchargement des données et dépendances).
- **Mac** (macOS récent), navigateur moderne (Chrome ou Safari).
- **Droits d'auteur** : seules des sources libres sont intégrées (voir §8).
- Projet de **plusieurs années d'usage** : le contenu doit pouvoir être enrichi niveau par niveau sans retoucher le moteur de l'app.

## 4. Approches envisagées

| Approche | Description | Compromis |
|---|---|---|
| **A. App web locale** ✅ *retenue* | HTML/TypeScript, lancée d'un double-clic sur `Académie.command` qui démarre un mini-serveur local et ouvre le navigateur | Fluide, idéale pour le « livre interactif », rapide à faire évoluer ; tourne dans un onglet de navigateur |
| B. App Mac Tauri | Le même code emballé en application native | Plus « produit », mais outils Rust à installer et recompilation à chaque changement. Possible plus tard au-dessus de A |
| C. Python (PyQt + python-chess) | App de bureau Python | Interface nettement moins fluide, « livre interactif » difficile. Écartée |

**Choix de l'utilisateur : A.** Le code est organisé pour qu'un emballage Tauri (B) soit possible plus tard sans réécriture.

## 5. Décisions prises avec l'utilisateur

### 5.1 Structure du parcours — spirale par niveaux
Chaque niveau repasse sur toutes les pièces sous un angle nouveau :

| Niveau | Contenu |
|---|---|
| **0 — Fondations** | Échiquier, règles, déplacements, mats élémentaires. Test d'entrée permettant de valider directement ce qui est acquis. |
| **1 — Les pièces** | Pion, cavalier, fou, tour, dame, roi : un module par pièce. |
| **2 — Les ouvertures** | Rôle de chaque pièce dans l'ouverture, principes, premières ouvertures choisies selon le style. |
| **3 — La stratégie** | Concepts par pièce et par structure : bon/mauvais fou, tour sur colonne ouverte, cavalier à l'avant-poste, structures de pions… Chaque concept montre aussi comment les écoles l'ont traité. |
| **4 — Les finales** | Pièce par pièce. |
| **5 — Calcul et grandes parties** | Calcul, combinaisons, plans, étude des grandes parties. |
| **6 — Les écoles** | Une étape par école (voir §5.5), avec principes, parties modèles, exercices « que jouerait un romantique ici ? », évaluation. |

### 5.2 Anatomie d'un module
Ordre voulu par l'utilisateur : **Histoire → Théorie → Démonstration → Exercices → Pièges → Limites → Évaluation**, puis une **partie d'application** contre un adversaire réglé pour exploiter ce qui vient d'être appris.

*Concrètement (choix de Claude)* : la partie part d'une **position choisie pour le thème** du module (ex. un cavalier à installer sur un avant-poste), avec un **objectif explicite** (gagner, convertir l'avantage, tenir la nulle…), contre un adversaire existant à un niveau fixé. Chaque fichier de module définit donc : position(s) de départ, objectif, adversaire et niveau.

### 5.3 Évaluations — verrou strict
- On ne peut pas passer à l'étape suivante sans réussir l'évaluation, quel que soit le temps nécessaire.
- **Toujours accessibles** : l'étape sur laquelle on bloque et toutes les étapes déjà validées (pour y revenir), plus des **exercices supplémentaires illimités** sur le thème bloquant.

**Granularité du verrou** *(choix de Claude)* — trois niveaux emboîtés, tous dans l'ordre :
1. **Étape** : chaque étape d'un module (théorie, démonstration, exercices…) se termine par un court contrôle qui ouvre l'étape suivante.
2. **Module** : l'évaluation de fin de module ouvre le module suivant. Les modules d'un niveau se suivent dans l'ordre (ex. pion → cavalier → fou → tour → dame → roi).
3. **Niveau** : un **examen de passage** (synthèse de tous les modules) ouvre le niveau suivant.

**Partie d'application — hors verrou** *(choix de Claude)* : un résultat de partie est trop aléatoire pour servir de verrou. Elle est proposée à la fin de chaque module et compte dans les statistiques, mais ne bloque pas.

**Validation directe** *(choix de Claude)* : n'importe quel module peut être validé en réussissant directement son évaluation sans suivre les étapes (test d'entrée généralisé). Le seuil reste le même ; on ne saute rien sans prouver qu'on le maîtrise. Le test d'entrée du niveau 0 est simplement l'enchaînement de ces évaluations.

### 5.4 Histoire — un fil dans chaque leçon + une section « Époques »
- Chaque leçon enseigne la **vision moderne** (une seule vérité de référence pour que les évaluations aient un sens).
- Une **frise** dans la leçon montre comment chaque époque a vu la pièce ou le concept (ex. le fou du shatranj sautait de deux cases ; la dame faible avant ~1475).
- Une section **Époques** : récits, anecdotes, grandes parties commentées, choix de la période étudiée.
- **Chaturanga et shatranj jouables**, avec leurs règles d'origine.

### 5.5 Écoles de jeu — intégrées au circuit (niveau 6)
Romantique (1820–1880), Classique (Steinitz, Tarrasch), Hypermoderne (Nimzowitsch, Réti), Soviétique (Botvinnik, Bronstein, Kasparov), Prophylactique (Petrossian, Karpov), Tactique intuitive (Tal), Clarté concrète (Capablanca, Fischer), Universelle / ère des moteurs (Carlsen, Anand). Pour chacune : philosophie stratégique, en réaction à quelle école elle est née, figures, ouvertures fétiches, 2–3 parties emblématiques, exercices, évaluation.

### 5.6 Interface — « livre interactif » (maquette C)
- La leçon se lit comme un livre qu'on fait défiler ; l'**échiquier reste fixé à côté** et se met à jour selon le paragraphe lu.
- Les **mots-clés soulignés** ouvrent la documentation dans une bulle.
- Exercices et évaluations s'insèrent dans le fil du livre.
- *(Proposition de Claude, non contestée)* : touche **D** pour ouvrir la bibliothèque complète en panneau latéral.

### 5.7 Adversaires
Caractères : romantique, classique positionnel, hypermoderne, soviétique, Tal (chaos tactique), Petrossian (prophylaxie), ordinateur froid. Chacun réglable en niveau.

Mise en œuvre (expliquée et acceptée) : Stockfish ne sait pas « jouer comme » une école. On combine (1) un **répertoire d'ouvertures** tiré des vraies parties de l'école et (2) un **choix parmi les meilleurs coups de Stockfish** pondéré par le caractère (le romantique préfère échecs, sacrifices, ouverture de lignes ; Petrossian préfère coups préventifs et structures fermées). Objectif : un caractère nettement perceptible, pas une imitation parfaite.

### 5.8 Bibliothèque / documentation
- Fiches par pièce, concept, école, époque, joueur ; glossaire.
- Textes du domaine public intégrés (§8).
- **Liste de lecture** des livres protégés intégrée comme page « Pour aller plus loin », avec niveau conseillé (★ débutant, ★★ intermédiaire, ★★★ avancé) et lien vers le module correspondant. Liste validée :

  - *Parcours complets* : Brunia & van Wijgerden, *La Méthode par étapes* (6 étapes) ★→★★ · Artur Yusupov, *Build Up / Boost / Evolution Your Chess* (9 tomes) ★→★★★ · Yasser Seirawan, série *Winning Chess* ★→★★ · Giffard & Biénabé, *Le Guide des échecs* (Bouquins, référence).
  - *Tactique* : Susan Polgar, *Chess Tactics for Champions* ★ · Masetti & Messa, *1001 Chess Exercises for Beginners* ★ · László Polgár, *Chess: 5334 Problems, Combinations and Games* ★→★★ · Smith & Tikkanen, *The Woodpecker Method* ★★→★★★.
  - *Ouvertures* : John Emms, *Discovering Chess Openings* ★ · Reuben Fine, *The Ideas Behind the Chess Openings* ★★ · John Watson, *Mastering the Chess Openings* (4 tomes) ★★→★★★.
  - *Stratégie / milieu de partie* : Irving Chernev, *Logical Chess: Move by Move* ★ · Jeremy Silman, *How to Reassess Your Chess* ★★ · Hans Kmoch, *Pawn Power in Chess* ★★ · Euwe & Kramer, *The Middlegame* ★★ · Alexandre Kotov, *Penser comme un grand maître* ★★ · John Watson, *Secrets of Modern Chess Strategy* ★★★ · Jonathan Rowson, *The Seven Deadly Chess Sins* ★★★.
  - *Finales* : Jeremy Silman, *Complete Endgame Course* ★→★★★ · Jesús de la Villa, *100 finales qu'il faut connaître* ★★ · Mark Shereshevsky, *Endgame Strategy* ★★★ · Mark Dvoretsky, *Dvoretsky's Endgame Manual* ★★★.
  - *Grandes parties & histoire* : Garry Kasparov, *Mes grands prédécesseurs* (5 tomes) ★★→★★★ · Irving Chernev, *The Most Instructive Games of Chess Ever Played* ★★ · Bobby Fischer, *Mes 60 meilleures parties* ★★★ · David Bronstein, *Zurich 1953* ★★★ · Mikhail Tal, *The Life and Games of Mikhail Tal* ★★ · David Shenk, *The Immortal Game* · Marilyn Yalom, *Birth of the Chess Queen* · Richard Eales, *Chess: The History of a Game*.

### 5.9 Échauffement quotidien
À chaque ouverture de l'app : quelques puzzles, avec **répétition espacée** — les exercices ratés (dont ceux des évaluations) reviennent jusqu'à être acquis.

### 5.10 Progression
Suivi visible (carte du parcours, étapes validées, scores, temps passé, régularité).

**Sauvegarde automatique sur disque** *(choix de Claude)* : le stockage du navigateur dépend du navigateur et du port, et Safari peut l'effacer — risque de perdre des mois de progression. La progression est donc écrite automatiquement dans un fichier `sauvegarde/progression.json` du dossier de l'app (avec copies tournantes datées), via le petit serveur local (§6). Export / import manuel en plus.

## 6. Architecture technique (choix de Claude, à corriger si besoin)

- **Langage / outillage** : TypeScript + Vite ; build statique servi en local.
- **Échiquier** : Chessground (celui de Lichess). **Règles** : chess.js.
- **Moteur** : Stockfish (build WebAssembly) dans un Web Worker. **Fairy-Stockfish** (WASM) pour jouer au chaturanga et au shatranj.
- **Lancement** : `Académie.command` (double-clic) → démarre un petit serveur local écrit en Python (bibliothèque standard uniquement, `python3` présent sur macOS), sur un port fixe, et ouvre le navigateur. Nécessaire car les Web Workers/WASM ne fonctionnent pas depuis `file://`. Le serveur sert les fichiers statiques **et** expose un point d'enregistrement pour la sauvegarde.
- **Stockage** : fichier `sauvegarde/progression.json` sur disque (source de vérité : progression, file de répétition espacée), avec cache dans le navigateur ; export / import JSON.
- **Contenu séparé du code** : leçons en fichiers texte structurés (Markdown + positions FEN/PGN + définitions d'exercices), un dossier par niveau/module, pour pouvoir ajouter des niveaux sans toucher au moteur.

## 7. Première livraison

1. Le moteur de l'app (lecteur de leçons « livre interactif », échiquier, exercices, évaluations à verrou, progression, sauvegarde).
2. Niveau 0 complet + test d'entrée.
3. Niveau 1 complet (les six pièces, chaque module selon §5.2).
4. Jeu contre les adversaires (tous les caractères de §5.7) et le mode chaturanga/shatranj.
5. Bibliothèque de base (fiches des pièces, frise historique, liste de lecture, premiers textes du domaine public).
6. Échauffement quotidien avec répétition espacée.

Les niveaux 2 à 6 et la section Époques complète arrivent ensuite, un niveau à la fois.

## 8. Sources de données (libres)

- **Puzzles** : base Lichess (CC0), sélection d'environ 100 000 puzzles, classés par thème et difficulté.
- **Ouvertures** : base Lichess `chess-openings` (CC0).
- **Parties historiques** : PGN de parties célèbres (les coups ne sont pas protégés).
- **Textes du domaine public** : Greco, Philidor, Steinitz (*Modern Chess Instructor*), Tarrasch, Capablanca (*Chess Fundamentals*), Lasker (*Manuel*), Murray (*A History of Chess*, 1913). Traduits / résumés en français.
- **Leçons** : rédigées pour l'app par Claude, en s'inspirant des meilleures méthodes (Méthode par étapes, Yusupov, Silman…) sans reproduire de texte protégé.

## 8 bis. Contenu rédigé par Claude, vérifié par Stockfish (ajout du 2026-12-05)

**Décision de l'utilisateur** : les connaissances des livres protégés sont remplacées par un contenu rédigé par Claude (idées, principes, pédagogie, histoire), à condition que **rien n'entre dans l'app sans vérification automatique** : Claude ne calcule pas comme un moteur et peut se tromper sur une variante. Les livres de la liste de lecture deviennent un complément facultatif.

**Ce qui est vérifié à chaque construction du contenu** (la construction échoue en cas d'erreur, avec la position et la raison) :
1. **Légalité** des positions et des coups (déjà en place).
2. **Exercices de coups** : à chaque coup de l'élève dans chaque ligne, Stockfish analyse la position. Le coup attendu doit être le meilleur ou à moins de **30 centipions** du meilleur (un mat reste un mat, éventuellement plus long d'un ou deux coups). Il doit aussi être **le seul bon coup** : tout autre coup à moins de **150 centipions** du meilleur doit figurer dans les lignes acceptées, sinon l'élève serait sanctionné pour un coup juste.
3. **Évaluations annoncées** : un bloc de position peut porter `eval="…"` (`=`, `+=`, `=+`, `+-`, `-+`, `#`). Si le texte affirme qu'une position est gagnante, égale, etc., la balise est obligatoire et le moteur doit confirmer la fourchette correspondante.
4. **Exercices sans enjeu de calcul** (ex. « joue e2-e4 » pour apprendre la notation) : marqués `moteur="libre"` ; seuls la légalité et le coup demandé sont vérifiés.
5. **Parties historiques** : coups repris de bases de parties publiques (PGN), jamais de mémoire.

**Choix de Claude** :
- Stockfish 19 en WebAssembly (paquet npm `stockfish`), le même qui servira aux adversaires dans l'app.
- Analyse à profondeur fixe (18) en mode multi-lignes, pour que les résultats soient reproductibles.
- Les résultats sont mis en cache dans un fichier versionné (`contenu/verifications.json`), indexé par position et ligne : seules les positions nouvelles ou modifiées sont réanalysées.
- **Volume d'exercices** : la base de puzzles Lichess (CC0, déjà vérifiée par moteur) est intégrée au plan suivant pour fournir les exercices supplémentaires illimités.

**Conséquence sur l'ordre des plans** : Stockfish arrive au plan 2 (avant le contenu), et non plus au plan 3.

## 9. Laissé au constructeur

- Seuil exact de réussite des évaluations (proposition : 80 %) et format des questions.
- Algorithme de répétition espacée.
- Calibrage des niveaux des adversaires et des pondérations de style.
- Détails visuels (typographie, couleurs, animations) dans l'esprit minimaliste et la maquette C.
- Découpage interne du code.
