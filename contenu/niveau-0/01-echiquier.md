---
id: n0-echiquier
titre: L'échiquier
ordre: 1
---
# Histoire

Avant les pièces, il y a le terrain. Le plateau de 8 × 8 cases est bien plus ancien que les échecs : en Inde, on jouait déjà des jeux de course sur l'[[ashtapada]], un plateau de soixante-quatre cases toutes de la même couleur.

Vers le VIᵉ siècle, des joueurs indiens y installent deux petites armées : c'est le [[chaturanga]]. Le jeu passe en Perse, puis dans le monde arabe sous le nom de [[shatranj]], et arrive en Europe vers l'an mil, par l'Espagne et l'Italie.

::: position fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="d4,e5,d5,e4"
Les cases claires et foncées ne viennent qu'ensuite : on les voit apparaître en Europe autour du XIIᵉ – XIIIᵉ siècle. Ce damier n'est pas qu'un décor : il rend visibles les [[diagonale|diagonales]], que les pièces européennes vont bientôt parcourir bien plus loin qu'en Inde.
:::

# Théorie

L'échiquier compte **64 cases**, 32 claires et 32 foncées. On le pose toujours de façon que chaque joueur ait **une case claire dans son coin droit**. Retiens la formule : *« blanche à droite »*.

::: position fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="h1,a8"
Vu du côté des Blancs, h1 est la case du coin droit : elle est claire. Côté Noirs, a8 est aussi à droite, et claire elle aussi.
:::

::: position fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="e1,e2,e3,e4,e5,e6,e7,e8"
Les lignes verticales s'appellent des [[colonne|colonnes]]. On les nomme avec les lettres **a à h**, de gauche à droite pour les Blancs. Ici, la colonne *e*.
:::

::: position fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="a4,b4,c4,d4,e4,f4,g4,h4"
Les lignes horizontales sont les [[rangee|rangées]], numérotées de **1 à 8** à partir du camp blanc. Ici, la rangée *4*.
:::

::: position fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="e4"
Chaque case a donc un nom unique : sa colonne, puis sa rangée. La case surlignée est **e4**. C'est la [[notation-algebrique|notation algébrique]], la langue officielle des échecs : avec elle, on peut écrire, lire et rejouer n'importe quelle partie de l'histoire.
:::

::: position fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="d4,e4,d5,e5"
Quatre cases jouent un rôle à part : d4, e4, d5 et e5 forment le [[centre]]. Une pièce placée là rayonne dans toutes les directions. Tu verras tout au long de l'académie que la lutte pour le centre commence dès le premier coup.
:::

::: position fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="e1,f1,g1,h1,e8,f8,g8,h8"
Enfin, on coupe l'échiquier en deux moitiés verticales : l'[[aile-roi|aile roi]] (colonnes e à h), où le roi se trouve au départ, et l'[[aile-dame|aile dame]] (colonnes a à d).
:::

# Démonstration

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" cases="a1,h1,a8,h8"
Voici l'échiquier au début d'une partie. Les tours occupent les quatre coins : a1 et h1 pour les Blancs, a8 et h8 pour les Noirs.
:::

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" cases="d1,e1,d8,e8"
Les dames sont en d1 et d8, les rois en e1 et e8. Chaque dame est sur une case de sa couleur : dame blanche sur case claire, dame noire sur case foncée.
:::

::: position fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" fleches="e2e4"
Le coup le plus célèbre de l'histoire s'écrit simplement **1.e4** : le pion part de e2 et arrive en e4, au [[centre]]. Grâce à la notation, ce coup joué par Morphy en 1858 ou par Fischer en 1972 se lit exactement de la même façon.
:::

# Exercices

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4" moteur="libre"
À toi de jouer **1.e4** : déplace le pion de e2 jusqu'à e4.
> Indice : la colonne *e* est la cinquième en partant de la gauche.
:::

::: qcm reponse="b" fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="d5"
Quelle est la case surlignée ?
- [a] e5
- [b] d5
- [c] d4
> La case est sur la colonne *d* (quatrième lettre) et la rangée *5*.
:::

::: qcm reponse="c"
Dans quel coin doit se trouver une case claire ?
- [a] À gauche de chaque joueur
- [b] En bas à gauche, vu des Blancs
- [c] À droite de chaque joueur
> « Blanche à droite » : h1 pour les Blancs, a8 pour les Noirs.
:::

::: qcm reponse="a"
Combien de cases compte une diagonale la plus longue ?
- [a] 8
- [b] 7
- [c] 64
> a1–h8 et a8–h1 traversent tout l'échiquier : 8 cases.
:::

# Évaluation

::: qcm reponse="b"
Combien de cases compte l'échiquier ?
- [a] 32
- [b] 64
- [c] 100
> Huit colonnes fois huit rangées.
:::

::: qcm reponse="a" fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="g7"
Quelle est la case surlignée ?
- [a] g7
- [b] b7
- [c] g2
> Colonne *g*, rangée *7*.
:::

::: qcm reponse="c"
Quelles cases forment le centre ?
- [a] a1, h1, a8, h8
- [b] c3, d3, e3, f3
- [c] d4, e4, d5, e5
> Les quatre cases au milieu de l'échiquier.
:::

::: qcm reponse="b"
De quel ancêtre indien viennent les échecs ?
- [a] Le shatranj
- [b] Le chaturanga
- [c] Le go
> Le chaturanga (Inde, VIᵉ siècle) ; le shatranj en est la version perse et arabe.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="d2d4" moteur="libre"
Joue le pion de **d2 en d4**.
:::

# Bonus

::: qcm reponse="a" fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="c6"
Quelle est la case surlignée ?
- [a] c6
- [b] f6
- [c] c3
:::

::: qcm reponse="c" fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="h3"
Quelle est la case surlignée ?
- [a] a3
- [b] h6
- [c] h3
:::

::: qcm reponse="b"
Sur quelle aile se trouve la case b2 ?
- [a] L'aile roi
- [b] L'aile dame
> Les colonnes a à d forment l'aile dame.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="c2c4" moteur="libre"
Joue le pion de **c2 en c4** (c'est l'ouverture anglaise).
:::
