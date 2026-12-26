# Guide de rédaction du contenu

Ce guide fixe les règles de tout contenu de l'Académie. La syntaxe des fichiers est décrite en tête de `scripts/contenu/analyser.ts`. Le test `tests/contenu/catalogue-reel.test.ts` vérifie la structure et les volumes ; `npm run contenu` vérifie chaque coup et chaque évaluation avec Stockfish.

## Ton

- Français, tutoiement, phrases courtes. Un paragraphe = une idée = une position sur l'échiquier.
- On enseigne la **vision moderne**. L'histoire est un fil qui donne du sens, jamais une deuxième vérité.
- **Histoire** : une narration immersive, au souffle épique (des temps anciens, des révolutions du jeu, un jeu légendaire), qui fait entrer l'élève dans le monde des échecs. L'image reste une image : aucun fait inventé pour faire joli.
- **Théorie et Démonstration** : la clarté d'abord, dans une belle langue. Une phrase doit se comprendre à la première lecture ; si elle compare deux situations, montre les deux sur l'échiquier.
- **Public de tout âge** : aucun vocabulaire violent (« punis », « massacre »…) ni nom pouvant évoquer autre chose que les échecs. À la place, un **sarcasme subtil**, jamais blessant (« Félicite la dame gourmande pour son pion. », « Les Noirs ont eu l'excellente idée de… Remercie-les. »).

## Profondeur

Sobre ne veut pas dire léger : l'élève doit **comprendre**, pas seulement retenir un nom. Une notion n'est jamais nommée sans être expliquée. Chaque notion de Théorie ou de Démonstration répond, en phrases courtes et sur l'échiquier, à quatre questions :

1. **Quoi** : la définition, montrée sur une position.
2. **Pourquoi** : le mécanisme qui la rend vraie (pourquoi la base d'une chaîne est faible, pourquoi le roi rattrape le pion).
3. **Comment** : la méthode pour l'appliquer soi-même, pas à pas, avec une position par étape si besoin.
4. **Quand ça ne marche pas** : la condition ou l'exception (le double pas pour le carré, le roi trop proche pour la percée).

Une notion importante prend plusieurs positions plutôt qu'un long paragraphe. L'élève doit pouvoir résoudre les exercices **avec ce qui a été expliqué**, sans deviner.

## Structure d'un module

- Étapes, dans cet ordre : Histoire → Théorie → Démonstration → Exercices → Pièges → Limites → Évaluation, puis « À retenir », puis Bonus.
- **À retenir** (obligatoire) : la fiche de rappel montrée au début du module suivant. 3 à 5 blocs `::: position`, un par idée clé, aucun exercice. Chaque idée dit **quoi** et **pourquoi** en deux à quatre phrases, avec les mots de la leçon, et se comprend seule.
- Niveau 1 et suivants : les sept étapes. Niveau 0 : Pièges et Limites seulement là où elles ont un sens.
- **Chaque étape se termine par un exercice** (le contrôle qui ouvre l'étape suivante).
- Volumes minimaux : Évaluation ≥ 6 exercices (niveau 0) ou ≥ 8 dont ≥ 3 coups vérifiés (niveau 1+) ; Bonus ≥ 12 ; examen ≥ 20 (niveau 0) ou ≥ 24 (niveau 1), au moins 2 questions par module.
- QCM : 3 ou 4 choix, une seule bonne réponse, une explication (`> …`) partout où la réponse compte (Évaluation, Bonus, examen).

## Vérification

- `moteur="libre"` seulement pour un exercice sans enjeu de calcul (notation, mécanique d'un déplacement). Tout exercice tactique ou de mat passe par le moteur.
- `moteur="plan"` pour un exercice de stratégie : la consigne nomme l'idée du coup demandé (« place le cavalier sur l'avant-poste »), et le coup doit seulement être sain (≤ 0,60 pion du meilleur), sans exigence d'unicité. Si deux coups réalisent l'idée, les deux figurent dans `solution`.
- Le coup attendu doit être le meilleur (à 0,30 pion près) **et le seul bon** : tout autre coup à moins de 1,50 pion du meilleur doit figurer dans `solution`. Si une position a deux bonnes réponses, on les accepte toutes les deux ou on change la position — jamais `libre` pour contourner le moteur.
- Tout texte qui juge une position (« gagnant », « égal », « les Blancs sont mieux ») porte `eval` (`=`, `+=`, `=+`, `+-`, `-+`, `#`, du point de vue des Blancs).

## Vérité historique

- Aucune suite de coups d'une partie réelle écrite de mémoire. Un piège célèbre se présente comme un schéma (« on attribue ce piège à… »).
- Faits établis seulement. Une date incertaine s'écrit « vers… » ou par siècle. Aucune citation inventée ; une formule célèbre reste courte, attribuée et datée.
- Aucun texte protégé reproduit : on explique avec ses propres mots.

## Glossaire

- Tout terme technique nouveau a une entrée `## Terme` dans `contenu/glossaire.md` et un lien `[[terme]]` à sa première apparition dans le module.

## Conseils pratiques

1. Exercice de mat : vérifie qu'aucun autre coup ne mate aussi (sinon ajoute-le à `solution`).
2. Aux niveaux 0 et 1, préfère des positions dépouillées : peu de pièces, une seule idée.
3. Itère sur le texte avec `npm run contenu:rapide` ; lance `npm run contenu` (avec Stockfish) avant chaque commit.
4. **Coups animés.** Quand un passage `::: position` cite une suite de coups, donne-les à l'échiquier pour qu'il les joue lentement :
   - `avant` contient les coups UCI qui mènent à la position, joués depuis `depart` (la position initiale par défaut). L'analyseur refuse des coups qui n'aboutissent pas exactement à `fen`.
   - `suite` contient les coups cités après la position, joués quand l'élève clique « Voir la suite ». Les boutons ◀ ▶ permettent aussi de parcourir tout le chemin coup par coup.
   - Aux ouvertures, pars de la position initiale, pour que l'élève voie l'ouverture se construire.
   - Ailleurs, pars de la position juste avant les coups cités.
   - Ne mets que des coups que le texte cite, ou la ligne de l'ouverture qu'il nomme. Pour une suite, prends la ligne principale, jamais une variante citée « au lieu de ».

## « Que jouerais-tu ? » (`plans.md`)

Une position par module du niveau, jamais montrée ailleurs, et trois plans : l'élève choisit un plan, puis joue le coup qui le lance. La syntaxe est décrite en tête de `scripts/contenu/analyser.ts`.

- **Aucun indice** : l'énoncé dit ce qu'on veut faire, jamais le nom du thème (« attaque de minorité » est la réponse, pas l'énoncé). Le bon plan n'est ni toujours le plus long, ni toujours le plus court.
- **bon** : le plan que la position demande. **jouable** : un plan sain, moins naturel ici, accepté aussi. **non** : un plan tentant, dont chaque coup cité coûte plus de 0,60 pion.
- Cite tous les coups qui lancent vraiment le plan, le plus parlant en premier (« Voir la réponse » le montre). Un coup sain oublié est traité comme « une autre idée », sans pénalité.
- Chaque raison s'appuie sur la position : quelle case, quel pion, quelle suite. Pour un plan « non », vérifie avec Stockfish la suite que tu racontes.
- **« Joue ce plan »** (facultatif) : une ligne `= Objectif montré à l'élève. | but` ouvre une partie de dix coups contre Stockfish. Quatre buts : `sans-pion:gh` (une de ces colonnes n'a plus de pion à l'élève), `passe:abcd` (un pion passé sur une de ces colonnes), `tenir:d5` (une pièce, pas un pion, occupe la case après le dixième coup ; `tenir:T@d*` précise la pièce, ici une tour sur la colonne d, et `*7` désigne une rangée), `placer:D@f3,h5` (pareil, mais gagné dès que la pièce a survécu à la réponse). Évite un but qu'un plan « non » atteint en un coup. Le but ne doit pas être atteint au départ ; vérifie en jouant qu'il est réalisable contre une bonne défense.
