---
id: n1-cavalier
titre: Le cavalier
ordre: 2
---
# Histoire

Les empires ont passé, les langues se sont transformées, les règles ont changé ; le cavalier, lui, n'a **jamais changé**. Avec la tour et le roi, il fait partie des pièces dont le déplacement est resté le même depuis l'origine. Le cheval du [[chaturanga]] indien sautait déjà en « L », le cavalier du [[shatranj]] aussi, et le tien fait exactement le même saut. Pendant que la dame, le fou et le pion gagnaient de nouveaux pouvoirs, lui galopait, identique, à travers plus de mille ans.

::: position fen="k7/8/8/8/3N4/8/8/7K w - - 0 1" cases="b3,b5,c2,c6,e2,e6,f3,f5"
Ce saut étrange a fasciné jusqu'aux mathématiciens. Le « problème du cavalier », parcourir les 64 cases sans jamais repasser par la même, a été étudié au XVIIIᵉ siècle par Euler, l'un des plus grands mathématiciens de l'histoire.
:::

::: qcm reponse="a"
Comment le déplacement du cavalier a-t-il changé depuis le chaturanga ?
- [a] Il n'a pas changé
- [b] Il sautait de deux cases en diagonale
- [c] Il ne pouvait pas sauter
> Comme la tour et le roi, il se déplace comme dans l'Inde ancienne.
:::

# Théorie

Le cavalier vaut **3**, comme le fou. Il est lent (une case à la fois en « L ») mais imprévisible : il **saute** par-dessus les pièces et attaque dans huit directions que l'adversaire voit mal.

::: position fen="k7/8/8/8/8/8/8/N6K w - - 0 1" cases="b3,c2"
**Il aime le [[centre]].** Au centre, il contrôle 8 cases ; au bord, 4 ; dans un coin, 2. Pourquoi : la moitié de ses sauts sortiraient de l'échiquier. Et comme il est lent, un cavalier au bord met plusieurs coups à revenir là où ça se passe. Le proverbe le dit : *cavalier au bord, cavalier mort*.
:::

::: position fen="4k3/pp4pp/2p5/3pN3/3P4/8/PP3PPP/4K3 w - - 0 1" cases="e5"
**Il aime les [[avant-poste|avant-postes]].** Un avant-poste est une case avancée, protégée par un de tes pions, qu'**aucun pion adverse ne peut plus attaquer**. Ici, e5 : le pion d4 la protège, et aucun pion noir ne pourra jamais venir en d6 ou en f6 pour l'attaquer.

Pourquoi c'est si fort : les pièces fuient devant un pion, mais là, aucun pion ne viendra le chasser. Pour l'en déloger, l'adversaire doit donner une pièce en échange. Installé là, le cavalier attaque d7, f7, c6 et g6, au cœur du camp noir, comme un visiteur qu'on n'a pas invité et qu'aucun pion ne peut plus mettre dehors.

**Comment en trouver un** : cherche une case dans le camp adverse que ses pions ne peuvent plus attaquer (une case « trou »), soutiens-la avec un pion, puis amène ton cavalier dessus.
:::

::: position fen="2r3k1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1" cases="g8,c8" fleches="d5e7"
**C'est le roi de la [[fourchette]].** Il attaque deux pièces à la fois, et comme il saute, aucune pièce ne peut s'interposer. Ici, **Ce7+** attaque le roi et la tour.

**Comment la trouver** : repère les cibles (le roi, la dame, les tours, les pièces non protégées), puis cherche une case **à un saut de cavalier de deux d'entre elles** que ton cavalier peut atteindre. Une fourchette avec [[échec]] est la meilleure : l'adversaire doit parer l'échec et ne peut pas sauver l'autre pièce.
:::

::: position fen="k7/8/8/8/3N4/8/8/7K w - - 0 1" cases="b3,b5,c2,c6,e2,e6,f3,f5"
Une particularité : le cavalier **change de couleur de case à chaque saut**. Un cavalier sur case claire attaque toujours des cases foncées. Conséquence pratique : pour attaquer une pièce sur une case foncée, ton cavalier doit partir d'une case claire. Et il ne peut pas « perdre un [[temps]] » : il lui faut toujours un nombre pair de coups pour revenir sur une case de sa couleur.
:::

::: qcm reponse="b"
Combien de cases contrôle un cavalier au bord de l'échiquier (pas dans le coin) ?
- [a] 2
- [b] 4 au plus
- [c] 8, comme au centre
> Au bord, la moitié de ses sauts sortent de l'échiquier.
:::

# Démonstration

::: position fen="2r3k1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1" fleches="d5e7" eval="+-"
**Ce7+!** Le roi doit bouger, puis **Cxc8** gagne la tour. La tour (5) contre rien : les Blancs gagnent.
:::

::: position fen="4k3/3q4/8/8/4N3/8/5PPP/4K3 w - - 0 1" fleches="e4f6" eval="+-"
La fourchette **royale** est encore plus forte : **Cf6+** attaque le roi et la dame. Le roi bouge, et le cavalier prend la dame.
:::

::: position fen="6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1" fleches="g5f7"
Le cavalier mate aussi là où les autres pièces échouent : le **[[mat-etouffe|mat étouffé]]**. Le roi h8, trop bien entouré par ses fidèles (g8, g7, h7), ne peut pas bouger. **Cf7** donne échec, et un échec de cavalier ne peut pas être paré en s'interposant. Personne ne peut prendre le cavalier : c'est mat.
:::

::: coup fen="2r3k1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1" solution="d5e7"
Gagne la tour noire.
> Indice : c'est ton cavalier qui joue, et il donne échec.
:::

# Exercices

::: coup fen="4k3/3q4/8/8/4N3/8/5PPP/4K3 w - - 0 1" solution="e4f6"
Gagne la dame noire.
> Indice : cherche une case d'où le cavalier attaque le roi et la dame.
:::

::: coup fen="6k1/5ppp/8/8/3n4/8/5PPP/2R3K1 b - - 0 1" solution="d4e2"
Tu as les Noirs. Gagne la tour blanche.
> Indice : c'est ton cavalier qui joue, et il donne échec.
:::

::: coup fen="6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1" solution="g5f7"
Mat en 1.
> Indice : c'est ton cavalier qui joue, et il donne échec.
:::

::: coup fen="4k3/5ppp/8/4n3/8/8/3Q4/4K3 b - - 0 1" solution="e5f3"
Tu as les Noirs. Gagne la dame blanche.
> Indice : c'est ton cavalier qui joue, et il donne échec.
:::

::: qcm reponse="c" fen="k7/8/8/8/3N4/8/8/7K w - - 0 1"
Le cavalier est sur d4, une case foncée. Sur quelle couleur sont toutes les cases qu'il attaque ?
- [a] Foncées
- [b] Moitié claires, moitié foncées
- [c] Claires
> À chaque saut, le cavalier change de couleur.
:::

::: coup fen="2r3k1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1" solution="d5e7"
Une fourchette gagne du matériel. Trouve-la.
> Indice : c'est ton cavalier qui joue, et il donne échec.
:::

# Pièges

::: position fen="r3k3/5ppp/8/1N6/8/8/5PPP/4K3 w - - 0 1" fleches="b5c7,c7a8" eval="="
Attention au **cavalier enfermé**. Ici, **Cc7+** puis **Cxa8** gagne la tour… mais le cavalier reste prisonnier du coin, et le roi noir viendra le prendre. Fais le compte : tu donnes ton cavalier (3) pour la tour (5). Ici c'est le bon coup, car les Blancs étaient en retard d'une qualité : ils reviennent à égalité. Mais n'imagine pas avoir gagné une tour « gratuite » : regarde toujours **où atterrit** ton cavalier après la prise.
:::

::: position fen="4k3/3q4/8/8/4N3/8/5PPP/4K3 w - - 0 1" cases="e8,d7,f6"
Côté défense : ne place jamais ton roi et ta dame (ou ta tour) à **un saut de cavalier d'une même case libre** quand un cavalier adverse rôde. Ici, roi e8 et dame d7 sont tous deux attaquables depuis f6.
:::

::: coup fen="4k3/3q4/8/8/4N3/8/5PPP/4K3 w - - 0 1" solution="e4f6"
Les Noirs ont eu l'excellente idée de placer leur roi et leur dame à un saut de cavalier d'une même case. Remercie-les.
> Indice : c'est ton cavalier qui joue, et il donne échec.
:::

# Limites

::: position fen="7K/8/8/4k3/8/p7/8/7N w - - 0 1" eval="-+"
Le cavalier est **lent sur les longues distances**. Ce cavalier en h1 doit arrêter un pion en a3, à l'autre bout de l'échiquier : il lui faut trop de sauts. Le pion noir ira à dame.
:::

::: position fen="8/8/4k3/8/8/8/8/N3K3 w - - 0 1" eval="="
Et seul, il ne peut pas mater : roi et cavalier contre roi, c'est nulle. Le cavalier brille dans les positions fermées et compliquées, beaucoup moins quand l'échiquier se vide.
:::

::: qcm reponse="b" fen="7K/8/8/4k3/8/p7/8/7N w - - 0 1"
Le cavalier h1 peut-il arrêter le pion a3 ?
- [a] Oui, en deux sauts, en passant par c4
- [b] Non, il est trop lent
- [c] Oui, en un seul saut vers b3
> Il lui faudrait trois sauts pour contrôler a1 ou a2 : le pion va plus vite.
:::

# Évaluation

::: qcm reponse="a"
Que dit le proverbe sur le cavalier ?
- [a] Cavalier au bord, cavalier mort
- [b] Cavalier au centre, partie perdue
- [c] Un cavalier vaut une tour
> Au bord, le cavalier perd la moitié de ses cases.
:::

::: qcm reponse="c"
Qu'est-ce qu'un avant-poste ?
- [a] La case de départ d'un cavalier, qu'il ne faut pas quitter
- [b] Une case du bord
- [c] Une case avancée qu'aucun pion adverse ne peut attaquer
> C'est la case idéale d'un cavalier.
:::

::: qcm reponse="b"
Combien vaut un cavalier ?
- [a] 1
- [b] 3
- [c] 5
> Autant qu'un fou : environ 3 pions.
:::

::: qcm reponse="a"
Pourquoi ne peut-on pas interposer une pièce contre une attaque de cavalier ?
- [a] Parce que le cavalier saute
- [b] Parce que le cavalier est trop rapide
- [c] On peut, si la case est libre
> Le cavalier passe par-dessus tout.
:::

::: qcm reponse="c"
Quel mat est la spécialité du cavalier ?
- [a] Le mat du couloir
- [b] Le mat de l'escalier
- [c] Le mat étouffé
> Le roi est enfermé par ses propres pièces et le cavalier saute pour lui donner échec.
:::

::: coup fen="3k4/4q3/8/8/3N4/8/PPP5/3K4 w - - 0 1" solution="d4c6"
Gagne la dame.
:::

::: coup fen="1k6/ppp5/8/8/4n3/8/PPP5/1K3R2 b - - 0 1" solution="e4d2"
Les Noirs jouent et gagnent la tour.
:::

::: coup fen="kr6/pp6/8/1N6/8/8/8/1K6 w - - 0 1" solution="b5c7"
Mat en 1.
:::

# À retenir

::: position fen="k7/8/8/8/8/8/8/N6K w - - 0 1" cases="b3,c2"
**Cavalier au bord, cavalier mort.** Au centre il contrôle 8 cases, au bord 4, dans un coin 2 : la moitié de ses sauts sortiraient de l'échiquier. Et comme il est lent, il met plusieurs coups à revenir au jeu.
:::

::: position fen="4k3/pp4pp/2p5/3pN3/3P4/8/PP3PPP/4K3 w - - 0 1" cases="e5"
**L'[[avant-poste]] : une case avancée qu'aucun pion adverse ne peut plus attaquer.** Le pion d4 protège e5, et aucun pion noir ne viendra jamais en d6 ou f6. Rien ne chasse le cavalier : pour s'en débarrasser, l'adversaire doit donner une pièce en échange.
:::

::: position fen="2r3k1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1" fleches="d5e7" eval="+-"
**Le roi de la [[fourchette]].** Cherche une case à un saut de cavalier de deux cibles : ici **Ce7+** attaque le roi et la tour c8. L'échec oblige le roi à bouger, puis **Cxc8**. Comme le cavalier saute, personne ne peut s'interposer.
:::

::: position fen="6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1" fleches="g5f7" eval="+-"
**Le [[mat-etouffe|mat étouffé]].** Le roi h8 est muré par ses propres pièces. **Cf7** donne échec : on ne s'interpose pas contre un cavalier, et rien ne peut le prendre. C'est mat.
:::

::: position fen="k7/8/8/8/3N4/8/8/7K w - - 0 1" cases="b3,b5,c2,c6,e2,e6,f3,f5"
**Il change de couleur à chaque saut.** Posé sur une case foncée, il n'attaque que des cases claires. Pour atteindre une cible sur une case foncée, il doit donc partir d'une case claire.
:::

# Bonus

::: coup fen="2r3k1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1" solution="d5e7"
Gagne la tour.
:::

::: coup fen="4k3/5ppp/8/4n3/8/8/3Q4/4K3 b - - 0 1" solution="e5f3"
Les Noirs gagnent la dame.
:::

::: coup fen="4k3/3q4/8/8/4N3/8/5PPP/4K3 w - - 0 1" solution="e4f6"
Fourchette royale.
:::

::: coup fen="6k1/5ppp/8/8/3n4/8/5PPP/2R3K1 b - - 0 1" solution="d4e2"
Les Noirs jouent : fourchette.
:::

::: coup fen="6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1" solution="g5f7"
Mat étouffé en 1.
:::

::: qcm reponse="a" fen="k7/8/8/8/8/8/8/N6K w - - 0 1"
Combien de cases contrôle ce cavalier ?
- [a] 2
- [b] 3
- [c] 4
> Dans le coin, seulement b3 et c2.
:::

::: qcm reponse="b" fen="4k3/pp4pp/2p5/3pN3/3P4/8/PP3PPP/4K3 w - - 0 1"
Pourquoi le cavalier e5 est-il si bien placé ?
- [a] Il donne échec au roi noir et le force à bouger
- [b] Protégé par d4, hors de portée des pions
- [c] Il est au bord
> C'est la définition d'un avant-poste.
:::

::: coup fen="2q3k1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1" solution="d5e7"
Trouve le saut qui attaque deux pièces à la fois.
> Indice : Le roi est en g8, la dame en c8. Quelle case du cavalier touche les deux ?
:::

::: qcm reponse="b" fen="r3k3/5ppp/8/1N6/8/8/5PPP/4K3 w - - 0 1"
Après Cc7+ et Cxa8, quel est le bilan ?
- [a] Les Blancs ont gagné une tour entière, sans rien rendre
- [b] Le cavalier a8 est perdu : cavalier contre tour
- [c] Les Noirs font mat
> Avant de prendre, regarde comment ton cavalier ressortira.
:::

::: qcm reponse="a"
Un cavalier peut-il revenir sur sa case de départ en trois coups ?
- [a] Non : il change de couleur à chaque saut
- [b] Oui, comme toutes les pièces
- [c] Oui, mais seulement depuis une case du centre
> Après un nombre impair de sauts, il est forcément sur l'autre couleur. On dit que le cavalier ne peut pas « perdre un temps ».
:::

::: qcm reponse="c"
Contre quoi le cavalier est-il le plus faible ?
- [a] Contre un roi au centre
- [b] Dans les positions fermées, où il saute par-dessus les pions
- [c] Contre un pion passé loin de lui
> Sa lenteur l'empêche de rattraper un pion à l'autre bout de l'échiquier.
:::

::: qcm reponse="b"
Où ne faut-il pas placer son roi et sa dame face à un cavalier adverse ?
- [a] Sur la même colonne
- [b] À un saut de cavalier d'une même case libre
- [c] Sur des cases de couleurs différentes, pour couvrir tout l'échiquier
> Une case d'où le cavalier attaque les deux, c'est une fourchette offerte.
:::
