---
id: n0-deplacements
titre: Les déplacements
ordre: 2
---
# Histoire

Regarde bien les pièces devant toi : c'est une armée, et elle vient de loin. Dans le [[chaturanga]] indien, chacune représentait un corps de l'armée de l'époque : le **char**, l'**éléphant**, le **cheval**, le **fantassin**, et, aux côtés du roi, un **conseiller**.

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" cases="a1,h1,c1,f1,b1,g1"
Au fil des siècles et des langues, cette armée change de visage. Le char est devenu notre **tour**, le cheval notre **cavalier**. L'éléphant, *al-fil* en arabe, a donné l'*alfil* espagnol et l'*aufin* de l'ancien français, avant de devenir notre **fou**.
:::

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" cases="d1,a2,b2,c2,d2,e2,f2,g2,h2"
Le fantassin est devenu le **pion**. Le conseiller, lui, connaît le destin le plus étonnant : il ne faisait qu'un pas en diagonale, l'une des pièces les plus faibles du jeu. En Europe, il devient la **reine**, toujours modeste ; puis, à la fin du XVᵉ siècle, une révolution en fait la **dame**, la pièce la plus puissante de l'échiquier. Au niveau 1, tu verras comment chaque pièce a conquis ses pouvoirs.
:::

::: qcm reponse="c"
Quelle pièce descend de l'éléphant de l'armée indienne ?
- [a] La tour
- [b] Le cavalier
- [c] Le fou
> L'éléphant (*al-fil* en arabe) est devenu l'*aufin* de l'ancien français, puis notre fou.
:::

# Théorie

Chaque pièce a sa façon de se déplacer. Une pièce **prend** (on dit aussi *capture*) en venant sur la case d'une pièce adverse, qui quitte l'échiquier : c'est la [[prise]]. On ne prend jamais ses propres pièces, et seul le cavalier peut sauter par-dessus les autres (en dehors du [[roque]]).

::: position fen="7k/8/8/8/3K4/8/8/8 w - - 0 1" cases="c3,d3,e3,c4,e4,c5,d5,e5"
Le **roi** se déplace d'une seule case, dans toutes les directions, avec la prudente lenteur des souverains. C'est la pièce la plus précieuse : si on ne peut plus le sauver, la partie est perdue.
:::

::: position fen="k7/8/8/8/3R4/8/8/7K w - - 0 1" cases="d1,d2,d3,d5,d6,d7,d8,a4,b4,c4,e4,f4,g4,h4"
La **tour** va en ligne droite, sur sa [[colonne]] ou sa [[rangee|rangée]], aussi loin qu'elle veut tant que la route est libre. Au [[centre]] d'un échiquier vide, elle contrôle 14 cases, et elle en contrôle 14 partout ailleurs aussi.
:::

::: position fen="k7/8/8/8/3B4/8/8/7K w - - 0 1" cases="a1,b2,c3,e5,f6,g7,h8,a7,b6,c5,e3,f2,g1"
Le **fou** va en [[diagonale]], aussi loin qu'il veut. Il reste donc toujours sur la même couleur de cases : chaque camp a un fou des cases claires et un fou des cases foncées.
:::

::: position fen="k7/8/8/8/3Q4/8/8/7K w - - 0 1" cases="d1,d2,d3,d5,d6,d7,d8,a4,b4,c4,e4,f4,g4,h4,a1,b2,c3,e5,f6,g7,h8,a7,b6,c5,e3,f2,g1"
La **dame** réunit la tour et le fou : lignes droites et diagonales. Au centre, elle contrôle 27 cases : c'est la pièce la plus puissante, et elle le sait.
:::

::: position fen="k7/8/8/8/3N4/8/8/7K w - - 0 1" cases="b3,b5,c2,c6,e2,e6,f3,f5"
Le **cavalier**, seul acrobate de la troupe, saute en « L » : deux cases tout droit puis une sur le côté. Il passe par-dessus les pièces, amies ou ennemies. Remarque : il atterrit toujours sur une case de l'autre couleur.
:::

::: position fen="k7/8/8/3pnp2/4P3/8/8/7K w - - 0 1" cases="d5,f5" fleches="e4d5,e4f5"
Le **pion**, modeste et obstiné, avance tout droit d'une case (de deux à son tout premier coup), mais il **prend en diagonale**, d'une case vers l'avant. Ici, le pion e4 ne peut pas avancer (le cavalier e5 le bloque), mais il peut prendre d5 ou f5. Un pion ne recule jamais.
:::

::: qcm reponse="b" fen="k7/8/8/8/3N4/8/8/7K w - - 0 1"
Combien de cases ce cavalier contrôle-t-il ?
- [a] 4
- [b] 8
- [c] 14
> Au centre, le cavalier atteint 8 cases : b3, b5, c2, c6, e2, e6, f3 et f5.
:::

# Démonstration

::: position fen="k7/8/8/8/8/8/8/N6K w - - 0 1" cases="b3,c2"
Une même pièce n'a pas la même force partout. Exilé dans son coin, ce cavalier ne contrôle que **2 cases**, contre 8 au centre. Garde cette idée en tête : **une pièce centralisée est une pièce forte**.
:::

::: position fen="k7/8/8/8/8/8/8/B6K w - - 0 1" cases="b2,c3,d4,e5,f6,g7,h8"
Le fou, lui, aime les grandes diagonales : depuis a1, il traverse tout l'échiquier jusqu'à h8. Il contrôle 7 cases ici, 13 au centre.
:::

::: position fen="rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2" fleches="g1f3"
Pour noter un coup, on écrit la lettre de la pièce puis sa case d'arrivée : **R** roi, **D** dame, **T** tour, **F** fou, **C** cavalier. Le cavalier qui va en f3 s'écrit **Cf3**. Le pion n'a pas de lettre : on écrit seulement sa case, comme **e4**.
:::

::: position fen="r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3" fleches="f1c4"
Le fou qui va en c4 s'écrit **Fc4**. Pour une prise, on ajoute un **x** : un fou qui prendrait en f7 s'écrirait **Fxf7**, et un pion e4 qui prend en d5 s'écrit **exd5** (on note alors la colonne de départ du pion).
:::

::: qcm reponse="a"
Comment note-t-on « le cavalier prend en e5 » ?
- [a] Cxe5
- [b] Ce5x
- [c] xCe5
> La lettre de la pièce, le « x » de la prise, puis la case d'arrivée.
:::

# Exercices

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="b1c3" moteur="libre"
Joue **Cc3** : le cavalier de b1 saute en c3, par-dessus le pion.
> Indice : deux cases vers l'avant, une sur le côté.
:::

::: coup fen="6k1/5ppp/8/3n4/2B5/8/5PPP/6K1 w - - 0 1" solution="c4d5"
Le cavalier noir n'est pas défendu. Prends-le avec ton fou.
> Indice : le fou glisse en diagonale.
:::

::: coup fen="6k1/5ppp/8/3n4/4P3/8/5PPP/6K1 w - - 0 1" solution="e4d5"
Prends le cavalier avec ton pion.
> Indice : le pion prend en diagonale, vers l'avant.
:::

::: coup fen="3q2k1/5p1p/6p1/8/8/8/5PPP/3R2K1 w - - 0 1" solution="d1d8"
La dame noire est face à ta tour. Prends-la !
> Indice : la colonne *d* est libre.
:::

::: coup fen="k7/8/8/8/1r6/8/8/1Q5K w - - 0 1" solution="b1b4"
La tour noire attaque ta dame. Prends-la plutôt que de fuir.
> Indice : c'est ta dame qui joue, et elle prend.
:::

::: qcm reponse="a" fen="k7/8/8/8/8/8/8/K6N w - - 0 1"
Combien de cases ce cavalier contrôle-t-il ?
- [a] 2
- [b] 4
- [c] 8
> Dans le coin, le cavalier n'atteint que f2 et g3.
:::

# Pièges

::: position fen="k7/8/8/4n3/4P3/8/8/7K w - - 0 1" cases="e5"
Piège n° 1 : croire que le pion prend tout droit. Le pion e4 **ne peut pas** prendre le cavalier e5 : il est simplement bloqué.
:::

::: position fen="k7/8/8/8/8/8/8/2B4K w - - 0 1" cases="c1,d2,e3,f4,g5,h6,b2,a3"
Piège n° 2 : oublier que le fou ne change jamais de couleur. Le fou c1, sur case foncée, ne pourra jamais atteindre une case claire comme c2 ou d1.
:::

::: position fen="k7/8/8/8/3B4/8/1P6/7K w - - 0 1" cases="b2,a1"
Piège n° 3 : croire qu'une pièce traverse les autres. Le fou d4 ne peut pas aller en a1 : son propre pion b2 lui barre la route. Seul le cavalier saute.
:::

::: qcm reponse="b" fen="k7/8/8/4n3/4P3/8/8/7K w - - 0 1"
Le pion e4 peut-il prendre le cavalier e5 ?
- [a] Oui, il est juste devant lui
- [b] Non, un pion ne prend qu'en diagonale
- [c] Oui, mais seulement à son premier coup
> Le pion avance tout droit mais prend en diagonale : ici il est bloqué.
:::

# Évaluation

::: qcm reponse="c"
Quelle pièce peut sauter par-dessus les autres ?
- [a] La dame
- [b] Le fou
- [c] Le cavalier
> Le cavalier est la seule pièce qui saute.
:::

::: qcm reponse="b"
Comment le pion prend-il ?
- [a] Tout droit, d'une case
- [b] En diagonale, d'une case vers l'avant
- [c] Comme le roi, dans toutes les directions
> Il avance tout droit mais prend en diagonale, sans jamais reculer.
:::

::: qcm reponse="a"
Que signifie la notation « Txe7 » ?
- [a] Une tour prend en e7
- [b] Une tour va en e7 sans prendre
- [c] Un pion de la colonne t prend en e7
> T pour tour, x pour la prise, e7 la case d'arrivée.
:::

::: qcm reponse="c" fen="k7/8/8/8/3Q4/8/8/7K w - - 0 1"
Quelle pièce réunit les déplacements de la tour et du fou ?
- [a] Le roi
- [b] Le cavalier
- [c] La dame
> La dame va en ligne droite et en diagonale.
:::

::: qcm reponse="b"
Un fou est sur une case claire. Où pourra-t-il aller ?
- [a] Partout
- [b] Seulement sur des cases claires
- [c] Seulement sur sa colonne
> Le fou se déplace en diagonale et garde toujours la couleur de sa case.
:::

::: coup fen="1k6/ppp5/8/4n3/5B2/8/PPP5/1K6 w - - 0 1" solution="f4e5"
Gagne une pièce : prends le cavalier.
:::

::: coup fen="7k/8/8/8/6r1/8/8/K5Q1 w - - 0 1" solution="g1g4"
Ta dame est attaquée par la tour. Que joues-tu ?
:::

# À retenir

::: position fen="k7/8/8/8/3B4/8/8/7K w - - 0 1" cases="a1,b2,c3,e5,f6,g7,h8,a7,b6,c5,e3,f2,g1"
**La tour va en ligne droite, le fou en [[diagonale]], aussi loin que la route est libre.** Le fou ne quitte donc jamais sa couleur de cases : chaque camp a un fou des cases claires et un fou des cases foncées.
:::

::: position fen="k7/8/8/8/3Q4/8/8/7K w - - 0 1" cases="d1,d2,d3,d5,d6,d7,d8,a4,b4,c4,e4,f4,g4,h4,a1,b2,c3,e5,f6,g7,h8,a7,b6,c5,e3,f2,g1"
**La dame réunit la tour et le fou.** Lignes droites et diagonales : au centre, elle contrôle 27 cases. C'est la pièce la plus puissante. Le roi, lui, ne fait qu'un pas, dans toutes les directions.
:::

::: position fen="k7/8/8/8/3N4/8/8/7K w - - 0 1" cases="b3,b5,c2,c6,e2,e6,f3,f5"
**Le cavalier saute en « L »** : deux cases tout droit, puis une sur le côté. C'est la seule pièce qui passe par-dessus les autres. Il atterrit toujours sur une case de l'autre couleur.
:::

::: position fen="k7/8/8/3pnp2/4P3/8/8/7K w - - 0 1" cases="d5,f5" fleches="e4d5,e4f5"
**Le pion avance tout droit mais prend en diagonale.** Ici, le cavalier e5 le bloque : le pion ne peut pas le prendre. En revanche, il peut prendre d5 ou f5. Un pion ne recule jamais.
:::

::: position fen="k7/8/8/8/3B4/8/1P6/7K w - - 0 1" cases="b2,a1"
**Aucune pièce ne traverse les autres, sauf le cavalier.** Le fou d4 ne peut pas aller en a1 : son propre pion b2 lui barre la route. Et on ne prend jamais ses propres pièces.
:::

# Bonus

::: reperage mode="cliquer" nombre="12" coordonnees="non"
Révision de l'échiquier : trouve chaque case, sans les coordonnées.
:::

::: qcm reponse="b" fen="k7/8/8/8/3R4/8/8/7K w - - 0 1"
Combien de cases cette tour contrôle-t-elle ?
- [a] 8
- [b] 14
- [c] 27
> 7 sur sa colonne et 7 sur sa rangée : 14, où qu'elle soit sur un échiquier vide.
:::

::: qcm reponse="a" fen="k7/8/8/8/3B4/8/8/7K w - - 0 1"
Combien de cases ce fou contrôle-t-il ?
- [a] 13
- [b] 7
- [c] 14
> Au centre, le fou contrôle 13 cases sur ses deux diagonales.
:::

::: qcm reponse="c" fen="k7/8/8/8/3Q4/8/8/7K w - - 0 1"
Combien de cases cette dame contrôle-t-elle ?
- [a] 14
- [b] 21
- [c] 27
> 14 comme une tour plus 13 comme un fou : 27.
:::

::: qcm reponse="a" fen="7k/8/8/8/3K4/8/8/8 w - - 0 1"
Combien de cases ce roi contrôle-t-il ?
- [a] 8
- [b] 4
- [c] 9
> Le roi atteint les 8 cases qui l'entourent.
:::

::: qcm reponse="b"
Quelle lettre désigne le fou dans la notation française ?
- [a] B
- [b] F
- [c] O
> R roi, D dame, T tour, F fou, C cavalier ; le pion n'a pas de lettre.
:::

::: qcm reponse="c"
Comment note-t-on « le pion de la colonne e prend en d5 » ?
- [a] Pxd5
- [b] d5x
- [c] exd5
> Pour une prise de pion, on écrit sa colonne de départ, le « x », puis la case d'arrivée.
:::

::: qcm reponse="a"
Un cavalier est sur une case foncée. Où arrivera-t-il après son saut ?
- [a] Sur une case claire
- [b] Sur une case foncée
- [c] Ça dépend
> Le cavalier change de couleur de case à chaque coup.
:::

::: qcm reponse="b"
Combien de cases un pion peut-il avancer à son tout premier coup ?
- [a] Une seule
- [b] Une ou deux, au choix
- [c] Trois
> Au premier coup seulement, il peut avancer de deux cases.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="g1f3" moteur="libre"
Joue **Cf3**.
:::

::: coup fen="rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 2" solution="f1c4" moteur="libre"
Joue **Fc4** : le fou de f1 va en c4.
:::

::: coup fen="6k1/5ppp/8/3n4/4P3/8/5PPP/6K1 w - - 0 1" solution="e4d5"
Le cavalier noir est en prise : capture-le avec ton pion.
:::

::: coup fen="3q2k1/5p1p/6p1/8/8/8/5PPP/3R2K1 w - - 0 1" solution="d1d8"
Gagne la dame noire.
:::
