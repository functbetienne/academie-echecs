---
id: n0-echiquier
titre: L'échiquier
ordre: 1
---
# Histoire

Tout commence par un terrain. Bien avant la première partie d'échecs, en Inde, on traçait déjà un plateau de soixante-quatre cases, toutes de la même couleur : l'[[ashtapada]], où l'on jouait à des jeux de course.

Vers le VIᵉ siècle, des joueurs indiens y font entrer deux petites armées, face à face : le [[chaturanga]] est né. Commence alors un long voyage. Le jeu traverse la Perse, gagne le monde arabe sous le nom de [[shatranj]], puis atteint l'Europe vers l'an mil, par l'Espagne et l'Italie. Des siècles de route, de joueur en joueur.

::: position fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="a1,b2,c3,d4,e5,f6,g7,h8"
C'est seulement en Europe, au Moyen Âge, que le plateau se couvre de cases claires et foncées. Ce damier n'est pas un ornement : il dessine les [[diagonale|diagonales]], ces routes obliques que les pièces européennes vont bientôt parcourir bien plus loin qu'en Inde. Le champ de bataille que tu as sous les yeux porte plus de mille ans d'histoire.
:::

::: qcm reponse="b"
Sur quel plateau le chaturanga s'est-il installé ?
- [a] Un plateau de 100 cases
- [b] L'ashtapada, un plateau de 8 × 8 cases d'une seule couleur
- [c] Un damier noir et blanc venu d'Europe
> Le plateau de 64 cases existait déjà en Inde ; le damier bicolore est une invention européenne plus tardive.
:::

# Théorie

L'échiquier est un petit pays carré : **64 cases**, 32 claires et 32 foncées. On le pose toujours de façon que chaque joueur ait **une case claire dans son coin droit**. Retiens la formule : *« blanche à droite »*.

::: position fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="h1,a8"
Vu du côté des Blancs, h1 est la case du coin droit : elle est claire. Côté Noirs, a8 est aussi à droite, et claire elle aussi.
:::

::: position fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="e1,e2,e3,e4,e5,e6,e7,e8"
Les lignes verticales s'appellent des [[colonne|colonnes]]. On les nomme avec les lettres **a à h**, de gauche à droite pour les Blancs. Ici, la colonne *e*.
:::

::: position fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="a4,b4,c4,d4,e4,f4,g4,h4"
Les lignes horizontales sont les [[rangee|rangées]], numérotées de **1 à 8** à partir du camp blanc. Ici, la rangée *4*.
:::

::: position fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="a1,b2,c3,d4,e5,f6,g7,h8"
Les lignes obliques sont les [[diagonale|diagonales]], fidèles à leur couleur : une diagonale ne traverse que des cases d'une même couleur. Les deux plus longues, a1–h8 et a8–h1, traversent tout l'échiquier : 8 cases chacune.
:::

::: position fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="e4"
Chaque case a donc un nom unique : sa colonne, puis sa rangée. La case surlignée est **e4**. C'est la [[notation-algebrique|notation algébrique]], la langue officielle des échecs : avec elle, on peut écrire, lire et rejouer n'importe quelle partie de l'histoire.
:::

**Apprendre les cases par cœur.** Un joueur ne compte pas les cases du doigt : il les *voit*. Ce n'est pas un don, c'est une habitude, et quelques repères suffisent pour la prendre.

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" cases="a1,b1,c1,d1,e1,f1,g1,h1"
**Premier repère : les colonnes portent leurs pièces.** Sur la première rangée, de *a* à *h* : tour, cavalier, fou, dame, roi, fou, cavalier, tour. La colonne *e* est celle du roi, la *d* celle de la dame, la *c* et la *f* celles des fous. Pense « colonne du roi » plutôt que « cinquième lettre ».
:::

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" cases="a4,b4,c4,d4,e4,f4,g4,h4,a5,b5,c5,d5,e5,f5,g5,h5"
**Deuxième repère : les rangées racontent le camp.** Les rangées 1 et 2 sont celles des Blancs, 7 et 8 celles des Noirs. Les rangées 4 et 5 coupent l'échiquier en deux : la 4 est encore dans la moitié blanche, la 5 déjà dans la moitié noire.
:::

::: position fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="a1,b2,c3,d4,e5,f6,g7,h8"
**Troisième repère : la couleur d'une case se calcule.** Numérote les colonnes (a = 1, b = 2… h = 8) et ajoute le chiffre de la rangée. Total pair : la case est **foncée**. Total impair : elle est **claire**. a1 donne 1 + 1 = 2 : foncée. e4 donne 5 + 4 = 9 : claire. Pas besoin de regarder l'échiquier.
:::

::: position fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="d4,e4,d5,e5"
Quatre cases jouent un rôle à part : d4, e4, d5 et e5 forment le [[centre]], le cœur du pays, que les deux camps se disputent. Une pièce placée là rayonne dans toutes les directions. Tu verras tout au long de l'académie que la lutte pour le centre commence dès le premier coup.
:::

::: position fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="e1,f1,g1,h1,e8,f8,g8,h8"
Enfin, on coupe l'échiquier en deux moitiés verticales : l'[[aile-roi|aile roi]] (colonnes e à h), où le roi se trouve au départ, et l'[[aile-dame|aile dame]] (colonnes a à d).
:::

::: qcm reponse="c" fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="b6"
Quelle est la case surlignée ?
- [a] g6
- [b] b3
- [c] b6
> Colonne *b* (deuxième lettre), rangée *6*.
:::

::: reperage mode="cliquer" nombre="4" zone="centre"
Un premier essai : clique sur les quatre cases du centre, dans l'ordre demandé.
:::

# Démonstration

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" cases="a1,h1,a8,h8"
Voici l'échiquier au début d'une partie. Les tours occupent les quatre coins : a1 et h1 pour les Blancs, a8 et h8 pour les Noirs.
:::

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" cases="d1,e1,d8,e8"
Les dames sont en d1 et d8, les rois en e1 et e8. Chaque dame est sur une case de sa couleur : dame blanche sur case claire, dame noire sur case foncée.
:::

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" cases="a2,b2,c2,d2,e2,f2,g2,h2,a7,b7,c7,d7,e7,f7,g7,h7"
Les pions, humbles fantassins, forment un mur sur la 2ᵉ rangée pour les Blancs et sur la 7ᵉ pour les Noirs. Les Blancs jouent toujours le premier coup.
:::

::: position fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" fleches="e2e4"
Le coup le plus joué de l'histoire s'écrit simplement **1.e4** : le pion part de e2 et arrive en e4, au [[centre]]. Transcrites en notation algébrique, les parties de Morphy au XIXᵉ siècle ou de Fischer au XXᵉ se lisent comme les tiennes.
:::

::: position fen="rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2" fleches="e7e5"
La réponse **1…e5** s'écrit avec trois points : ils signalent un coup des Noirs. Une partie se note ainsi, coup après coup : *1.e4 e5 2.…*
:::

::: qcm reponse="a" fen="rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2"
Comment note-t-on le coup noir qui vient d'être joué ?
- [a] 1…e5
- [b] 1.e5
- [c] 1…e7
> Les trois points indiquent un coup noir, et on écrit la case d'arrivée : e5.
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

::: coup fen="rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2" solution="g1f3" moteur="libre"
Joue **2.Cf3** : le cavalier de g1 va en f3.
> Indice : f3 est sur la colonne *f*, deux cases devant le fou f1.
:::

::: reperage mode="cliquer" nombre="8" zone="rangee-1"
Les colonnes, par leurs pièces de départ : clique sur chaque case de la première rangée qu'on te demande.
:::

::: reperage mode="cliquer" nombre="10"
Partout sur l'échiquier, avec les lettres et les chiffres sur les bords pour t'aider.
:::

::: reperage mode="nommer" nombre="10"
À l'envers : une case est marquée, donne son nom.
:::

::: reperage mode="couleur" nombre="10"
De tête : l'échiquier est uni, dis si la case est claire ou foncée. Pense au calcul : lettre + chiffre, pair ou impair.
:::

::: reperage mode="cliquer" nombre="10" camp="noirs"
Tu joues les Noirs : l'échiquier est retourné, mais les noms des cases ne changent pas.
:::

::: reperage mode="cliquer" nombre="10" coordonnees="non"
Sans les lettres ni les chiffres sur les bords. Appuie-toi sur tes repères : la colonne du roi, la rangée du milieu.
:::

# Pièges

::: position fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="a1,h8"
Première erreur classique : poser l'échiquier à l'envers. Si la case du coin droit est foncée, toute la notation est faussée : la dame n'est plus sur sa couleur et les noms des cases ne correspondent plus.
:::

::: position fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="c5,e3"
Deuxième erreur : inverser colonne et rangée. On écrit **toujours la lettre d'abord** : c5 n'est pas e3. Le nom « 5c » n'existe pas.
:::

::: position fen="4k3/8/8/8/8/8/8/4K3 b - - 0 1" cases="h8,a1"
Troisième erreur : lire les cases depuis le camp noir. Les noms ne changent jamais : a1 reste a1, même quand tu joues les Noirs et que cette case est en haut à droite de ton point de vue.
:::

::: qcm reponse="b"
Tu joues les Noirs. Comment s'appelle la case du coin en bas à gauche de ton point de vue ?
- [a] a1
- [b] h8
- [c] a8
> Vu des Noirs, l'échiquier est retourné : en bas à gauche se trouve h8. Les noms des cases ne dépendent jamais du camp.
:::

::: reperage mode="nommer" nombre="8" camp="noirs"
Vu des Noirs, nomme la case marquée. Attention au piège : ne la lis pas « depuis ton côté ».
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
> Le chaturanga (Inde, vers le VIᵉ siècle) ; le shatranj en est la version perse et arabe.
:::

::: qcm reponse="c"
Sur quelle aile se trouve la case c7 ?
- [a] L'aile roi
- [b] Au centre
- [c] L'aile dame
> Les colonnes a à d forment l'aile dame ; c7 est sur la colonne *c*.
:::

::: qcm reponse="a"
Comment note-t-on un coup des Noirs ?
- [a] Avec trois points : 1…e5
- [b] Avec une étoile : 1*e5
- [c] Comme un coup blanc : 1.e5
> Les trois points distinguent le coup noir du coup blanc du même numéro.
:::

::: reperage mode="cliquer" nombre="12" coordonnees="non"
Sans les coordonnées : trouve chaque case. Une erreur est permise.
:::

::: reperage mode="nommer" nombre="10" coordonnees="non"
Sans les coordonnées : nomme chaque case marquée.
:::

::: reperage mode="couleur" nombre="10"
De tête : claire ou foncée ?
:::

::: reperage mode="cliquer" nombre="10" camp="noirs"
Vu des Noirs : trouve chaque case.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="d2d4" moteur="libre"
Joue le pion de **d2 en d4**.
:::

# À retenir

::: position fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="h1,a8"
**Blanche à droite.** On pose l'échiquier pour que chaque joueur ait une case claire dans son coin droit : h1 pour les Blancs, a8 pour les Noirs. Sinon, la dame n'est plus sur sa couleur et les noms des cases ne correspondent plus.
:::

::: position fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="e4"
**Chaque case a un nom : sa [[colonne]], puis sa [[rangee|rangée]].** Les colonnes vont de *a* à *h*, les rangées de 1 à 8 depuis le camp blanc. La case surlignée est donc **e4**. C'est la [[notation-algebrique|notation algébrique]] : elle permet d'écrire et de rejouer n'importe quelle partie. Pour voir les cases sans compter : les colonnes portent leurs pièces de départ (*d* la dame, *e* le roi), et une case est foncée quand lettre + chiffre fait un nombre pair (a = 1… h = 8).
:::

::: position fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="a1,b2,c3,d4,e5,f6,g7,h8"
**Une [[diagonale]] garde toujours la même couleur.** Ses cases se touchent par un coin, et deux cases qui se touchent par un coin sont de même couleur. Les deux grandes diagonales, a1–h8 et a8–h1, comptent 8 cases.
:::

::: position fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="d4,e4,d5,e5"
**Le [[centre]] : d4, e4, d5, e5.** Une pièce placée là rayonne dans toutes les directions, alors qu'au bord, une partie de ses routes sort de l'échiquier. C'est pourquoi la lutte pour le centre commence dès le premier coup.
:::

::: position fen="rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2" fleches="e7e5"
**Noter un coup.** Pour un pion, on écrit le numéro du coup, puis la case d'arrivée : **1.e4**. Un coup noir prend trois points : **1…e5**. Les Blancs jouent toujours en premier.
:::

# Bonus

::: reperage mode="cliquer" nombre="16"
Une longue série, avec les coordonnées.
:::

::: reperage mode="cliquer" nombre="16" coordonnees="non"
Une longue série, sans les coordonnées.
:::

::: reperage mode="nommer" nombre="16" coordonnees="non"
Nomme les cases, sans les coordonnées.
:::

::: reperage mode="couleur" nombre="16"
Claire ou foncée, seize fois de suite.
:::

::: reperage mode="cliquer" nombre="12" camp="noirs" coordonnees="non"
Vu des Noirs, sans les coordonnées : le plus difficile.
:::

::: reperage mode="nommer" nombre="12" camp="noirs" coordonnees="non"
Vu des Noirs, sans les coordonnées : nomme les cases.
:::

::: reperage mode="cliquer" nombre="8" zone="colonne-e" coordonnees="non"
La colonne du roi, de e1 à e8.
:::

::: reperage mode="cliquer" nombre="8" zone="colonne-d" coordonnees="non"
La colonne de la dame, de d1 à d8.
:::

::: reperage mode="cliquer" nombre="12" zone="aile-roi" coordonnees="non"
L'aile roi : les colonnes e à h.
:::

::: reperage mode="cliquer" nombre="12" zone="aile-dame" coordonnees="non"
L'aile dame : les colonnes a à d.
:::

::: qcm reponse="a" fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="c6"
Quelle est la case surlignée ?
- [a] c6
- [b] f6
- [c] c3
> Colonne *c*, rangée *6*.
:::

::: qcm reponse="c" fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="h3"
Quelle est la case surlignée ?
- [a] a3
- [b] h6
- [c] h3
> Colonne *h* (la dernière), rangée *3*.
:::

::: qcm reponse="b" fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="f7"
Quelle est la case surlignée ?
- [a] c7
- [b] f7
- [c] f2
> Colonne *f*, rangée *7* : la case voisine du roi noir, souvent visée en début de partie.
:::

::: qcm reponse="a" fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="a5"
Quelle est la case surlignée ?
- [a] a5
- [b] h5
- [c] a4
> Colonne *a*, rangée *5*.
:::

::: qcm reponse="b"
Sur quelle aile se trouve la case b2 ?
- [a] L'aile roi
- [b] L'aile dame
- [c] Le centre
> Les colonnes a à d forment l'aile dame.
:::

::: qcm reponse="a"
Sur quelle aile se trouve la case g5 ?
- [a] L'aile roi
- [b] L'aile dame
- [c] Le centre
> Les colonnes e à h forment l'aile roi.
:::

::: qcm reponse="b"
De quelle couleur est la case a1 ?
- [a] Claire
- [b] Foncée
- [c] Cela dépend de la couleur de tes pièces
> Le coin gauche est foncé, le coin droit (h1) est clair : « blanche à droite ».
:::

::: qcm reponse="a"
De quelle couleur est la case e4 ?
- [a] Claire
- [b] Foncée
- [c] Cela dépend de la couleur de tes pièces
> e4 est sur la même diagonale claire que h1 (h1, g2, f3, e4…).
:::

::: qcm reponse="c"
Quelle case n'appartient pas au centre ?
- [a] d5
- [b] e4
- [c] c4
> Le centre se limite à d4, e4, d5 et e5.
:::

::: qcm reponse="b"
Où se trouve la dame blanche au début de la partie ?
- [a] e1
- [b] d1
- [c] d8
> La dame blanche est en d1, sur une case claire, comme sa couleur.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="c2c4" moteur="libre"
Joue le pion de **c2 en c4** (c'est l'ouverture anglaise).
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="g1f3" moteur="libre"
Joue le cavalier de **g1 en f3**.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="c7c5" moteur="libre"
Tu as les Noirs. Réponds **1…c5** : le pion de c7 va en c5.
:::
