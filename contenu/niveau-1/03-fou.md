---
id: n1-fou
titre: Le fou
ordre: 3
---
# Histoire

Le fou descend de l'éléphant du [[chaturanga]]. Dans le [[shatranj]], cette pièce, l'*alfil*, sautait d'exactement **deux cases en diagonale**, par-dessus la case du milieu. De tout l'échiquier, elle ne pouvait atteindre que 8 cases : un géant pesant, aux pas comptés, l'une des pièces les plus faibles du jeu.

::: position fen="k7/8/8/8/3B4/8/8/7K w - - 0 1" cases="a1,b2,c3,e5,f6,g7,h8,a7,b6,c5,e3,f2,g1"
Puis vient la révolution. À la fin du XVᵉ siècle, en Europe du Sud, la dame et le fou deviennent des pièces **à longue portée**. Le plus ancien texte connu avec ces nouvelles règles vient de Valence, en Espagne, vers 1475. L'éléphant pesant devient un trait de lumière : le fou moderne traverse l'échiquier d'un seul coup.
:::

::: qcm reponse="c"
Comment se déplaçait l'ancêtre du fou dans le shatranj ?
- [a] Comme le fou moderne
- [b] D'une seule case en diagonale, comme le conseiller
- [c] En sautant de deux cases en diagonale
> L'alfil sautait exactement deux cases ; la longue portée date de la réforme de la fin du XVᵉ siècle.
:::

# Théorie

Le fou vaut **3**, comme le cavalier. Il va vite et loin, mais reste prisonnier de sa couleur : un fou de cases claires ne touchera jamais une case foncée.

::: position fen="rnbqkbnr/pppppppp/8/8/8/6P1/PPPPPPBP/RNBQK1NR w KQkq - 0 1" cases="g2,f3,e4,d5,c6,b7"
**La grande diagonale.** Le fou aime les longues diagonales ouvertes : plus la diagonale est longue et libre, plus il contrôle de cases. Placé en g2 après g3, il vise tout l'échiquier jusqu'à a8, en passant par le [[centre]] (e4, d5) : c'est le **[[fianchetto]]**. Bonus : après le petit [[roque]], ce fou reste près du roi et protège les cases autour de lui.
:::

::: position fen="6k1/6pp/8/3r4/2B5/8/5PPP/6K1 b - - 0 1" fleches="c4d5,d5g8"
**Le [[clouage]].** Le fou attaque la tour d5, et derrière elle se trouve le roi. La tour ne peut pas bouger : elle est **clouée**. Quand la pièce derrière est le roi, le clouage est *absolu* : bouger la pièce clouée serait illégal. Quand c'est une autre pièce (une dame, une tour), il est *relatif* : la pièce clouée a le droit de bouger, mais elle laisse prendre ce qu'il y a derrière.

**Comment en profiter** : une pièce clouée ne peut pas fuir. **Attaque-la encore**, avec un pion de préférence : elle tombera.
:::

::: position fen="r7/8/8/3k4/8/5B2/5PPP/6K1 b - - 0 1" fleches="f3d5,d5a8"
**L'[[enfilade]].** C'est le clouage à l'envers : le fou attaque d'abord la pièce la plus précieuse, le roi. Le roi doit s'écarter, en abandonnant la tour qui s'abritait derrière lui, et le fou la prend.
:::

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" cases="c1,f1"
**La [[paire-de-fous|paire de fous]].** Un fou seul ne voit que la moitié des cases. Ensemble, tes deux fous couvrent les deux couleurs : aucune case ne leur échappe. Dans une [[position-ouverte|position ouverte]], où les diagonales sont libres, la paire de fous vaut souvent un peu plus que fou et cavalier. Dans une position fermée, le cavalier, qui saute, peut valoir davantage.
:::

::: qcm reponse="b"
Qu'est-ce qu'un clouage absolu ?
- [a] Une pièce qui ne peut pas bouger parce qu'elle est bloquée par un pion
- [b] Une pièce qui ne peut pas bouger parce que son roi est derrière elle
- [c] Une pièce attaquée deux fois
> Bouger une pièce clouée sur son roi exposerait le roi : c'est illégal.
:::

# Démonstration

::: position fen="6k1/6pp/8/3r4/8/8/4BPPP/6K1 w - - 0 1" fleches="e2c4" eval="+-"
**Fc4!** cloue la tour sur le roi g8. Elle est attaquée et ne peut pas fuir : les Blancs gagnent une tour entière.
:::

::: position fen="r7/8/8/3k3B/8/8/5PPP/6K1 w - - 0 1" fleches="h5f3" eval="+-"
**Ff3+!** est une enfilade : le roi d5 doit sortir de la diagonale, puis **Fxa8**.
:::

::: position fen="6k1/5p1p/6pQ/8/8/8/1B3PPP/6K1 w - - 0 1" fleches="b2g7,h6g7"
La grande diagonale au service de l'attaque : le fou b2 protège la case g7, et **Dg7** est mat.
:::

::: coup fen="6k1/6pp/8/3r4/8/8/4BPPP/6K1 w - - 0 1" solution="e2c4"
Gagne la tour avec un clouage.
> Indice : c'est ton fou qui joue : un coup calme, sans prise ni échec.
:::

# Exercices

::: coup fen="r7/8/8/3k3B/8/8/5PPP/6K1 w - - 0 1" solution="h5f3"
Gagne la tour noire.
> Indice : attaque d'abord le roi.
:::

::: coup fen="6k1/5p1p/6pQ/8/8/8/1B3PPP/6K1 w - - 0 1" solution="h6g7"
Mat en 1.
> Indice : c'est ta dame qui joue, et elle donne échec.
:::

::: coup fen="6k1/5ppp/8/8/3K3b/8/8/R7 b - - 0 1" solution="h4f6"
Tu as les Noirs. Gagne la tour blanche.
> Indice : c'est ton fou qui joue, et il donne échec.
:::

::: coup fen="6k1/6pp/8/3r4/8/8/4BPPP/6K1 w - - 0 1" solution="e2c4"
Gagne du matériel.
> Indice : c'est ton fou qui joue : un coup calme, sans prise ni échec.
:::

::: qcm reponse="a" fen="8/5k2/8/2b5/8/3B4/5K2/8 w - - 0 1"
Les deux fous peuvent-ils un jour se prendre ?
- [a] Non, ils n'ont pas la même couleur
- [b] Oui, s'ils se rapprochent
- [c] Oui, mais seulement en finale
> Des fous de couleurs opposées ne se rencontrent jamais.
:::

::: coup fen="7r/8/8/B3k3/8/8/PPP5/1K6 w - - 0 1" solution="a5c3"
Une enfilade gagne la partie. Trouve-la.
> Indice : c'est ton fou qui joue, et il donne échec.
:::

# Pièges

::: position fen="6k1/Bppn1ppp/8/8/8/8/P4PPP/6K1 b - - 0 1" fleches="b7b6" eval="-+"
Le piège classique : le **fou gourmand**. Le fou blanc vient de croquer le pion a7, l'air très satisfait. Mais après **…b6**, il est enfermé : b8 est contrôlée par le cavalier, et b6 est tenu par le pion c7. Le roi noir viendra le chercher.
:::

::: position fen="4k3/pp3ppp/2p1p3/3p4/3P4/2P1PN2/PP3PPP/2B1K3 w - - 0 1" cases="c1,c3,d4,e3"
Second piège, plus lent : le **[[mauvais-fou|mauvais fou]]**. Le fou c1 se déplace sur les cases foncées, et ses propres pions c3, d4 et e3 sont aussi sur des cases foncées : ils lui bouchent toutes ses diagonales. Comme les pions bougent peu, il risque de rester enfermé toute la partie.

Règle d'or : place tes pions sur les cases de la couleur **opposée** à celle de ton fou. Ainsi, les pions tiennent les cases d'une couleur et le fou celles de l'autre.
:::

::: qcm reponse="b" fen="6k1/Bppn1ppp/8/8/8/8/P4PPP/6K1 b - - 0 1"
Les Noirs ont le trait. Que doivent-ils jouer ?
- [a] …Cb8, pour attaquer le fou
- [b] …b6, pour enfermer le fou
- [c] …Rf8, pour défendre le cavalier
> Après …b6, le fou n'a plus de case de sortie.
:::

# Limites

::: position fen="8/5k2/8/2b5/8/3B4/5K2/8 w - - 0 1" eval="="
Le fou ne voit que la moitié de l'échiquier. Avec des **[[fous-de-couleurs-opposees|fous de couleurs opposées]]**, chaque fou contrôle des cases que l'autre ne pourra jamais attaquer. Le défenseur en profite : il bloque les pions adverses sur des cases de la couleur de **son** fou. Le fou attaquant ne peut jamais chasser le bloqueur. Ces [[finale|finales]] sont donc très souvent nulles, même avec un ou deux pions de plus.
:::

::: position fen="8/8/4k3/8/8/8/8/4KB2 w - - 0 1" eval="="
Et un fou seul ne peut pas mater.
:::

::: qcm reponse="c"
Pourquoi les finales de fous de couleurs opposées sont-elles souvent nulles ?
- [a] Parce que les fous sont faibles
- [b] Parce qu'il n'y a plus de pions
- [c] Chaque fou défend des cases que l'autre n'atteint pas
> Le défenseur bloque les pions sur la couleur de son fou, et l'attaquant ne peut rien y faire.
:::

# Évaluation

::: qcm reponse="b"
Qu'est-ce qu'une enfilade ?
- [a] Deux pièces attaquées en même temps par un seul cavalier, en fourchette
- [b] Une pièce de valeur attaquée qui, en s'écartant, découvre celle de derrière
- [c] Une pièce clouée sur sa dame
> C'est le clouage inversé : la pièce la plus précieuse est devant.
:::

::: qcm reponse="a"
Qu'est-ce que le fianchetto ?
- [a] Placer le fou sur la grande diagonale
- [b] Échanger son fou contre un cavalier pour gagner du temps au centre
- [c] Un clouage sur la dame
> Après g3 (ou b3), le fou se place en g2 (ou b2) et vise la grande diagonale.
:::

::: qcm reponse="c"
Qu'est-ce qu'un mauvais fou ?
- [a] Un fou qui a été pris
- [b] Un fou de cases claires, toujours moins bon que l'autre
- [c] Un fou gêné par ses propres pions
> Ses pions lui bouchent les diagonales.
:::

::: qcm reponse="b"
Comment se déplaçait l'alfil du shatranj ?
- [a] En ligne droite
- [b] En sautant de deux cases en diagonale
- [c] Comme le fou moderne
> Il a gagné sa longue portée à la fin du XVᵉ siècle.
:::

::: qcm reponse="a"
Que vaut souvent une finale de fous de couleurs opposées ?
- [a] Nulle
- [b] Gagnante pour celui qui a le trait
- [c] Gagnante pour le camp qui a un pion de plus
> Même avec un pion de plus, le défenseur tient souvent.
:::

::: coup fen="1k6/pp6/8/4r3/8/8/PPPB4/1K6 w - - 0 1" solution="d2f4"
Gagne la tour.
:::

::: coup fen="6r1/8/8/8/2k5/8/PP6/1K1B4 w - - 0 1" solution="d1b3"
Gagne la tour.
:::

::: coup fen="1k6/ppp5/8/8/b3K3/8/8/7R b - - 0 1" solution="a4c6"
Les Noirs jouent et gagnent.
:::

# À retenir

::: position fen="rnbqkb1r/pppppppp/5n2/8/8/6P1/PPPPPPBP/RNBQK1NR b KQkq - 2 2" cases="g2,f3,e4,d5,c6,b7"
**Le fou aime les longues diagonales.** Plus sa [[diagonale]] est longue et libre, plus il contrôle de cases. Le [[fianchetto]] (g3 puis Fg2) le place sur la grande diagonale, qui traverse le centre jusqu'à a8.
:::

::: position fen="6k1/6pp/8/3r4/8/8/4BPPP/6K1 w - - 0 1" fleches="e2c4" eval="+-"
**Le [[clouage]] : la pièce attaquée ne peut pas fuir.** **Fc4!** attaque la tour d5, et derrière elle se trouve le roi g8 : bouger la tour serait illégal (clouage absolu). Elle tombe. Une pièce clouée, on l'attaque encore.
:::

::: position fen="r7/8/8/3k3B/8/8/5PPP/6K1 w - - 0 1" fleches="h5f3" eval="+-"
**L'[[enfilade]] : le clouage à l'envers.** On attaque d'abord la pièce la plus précieuse : **Ff3+** vise le roi d5. Le roi doit quitter la diagonale, et le fou prend la tour a8 qui était derrière.
:::

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" cases="c1,f1"
**La [[paire-de-fous|paire de fous]].** Un fou ne voit que sa couleur ; à deux, ils couvrent toutes les cases. Dans une [[position-ouverte|position ouverte]], la paire vaut souvent un peu plus que fou et cavalier ; dans une position fermée, le cavalier, qui saute, reprend l'avantage.
:::

# Bonus

::: coup fen="6k1/5p1p/6pQ/8/8/8/1B3PPP/6K1 w - - 0 1" solution="h6g7"
Mat en 1.
:::

::: coup fen="6k1/6pp/8/3r4/8/8/4BPPP/6K1 w - - 0 1" solution="e2c4"
Cloue et gagne.
:::

::: coup fen="r7/8/8/3k3B/8/8/5PPP/6K1 w - - 0 1" solution="h5f3"
Enfilade.
:::

::: coup fen="6k1/5ppp/8/8/3K3b/8/8/R7 b - - 0 1" solution="h4f6"
Les Noirs : enfilade.
:::

::: qcm reponse="b" fen="6k1/6pp/8/3r4/2B5/8/5PPP/6K1 b - - 0 1"
La tour d5 peut-elle aller en d1 ?
- [a] Oui
- [b] Non, elle est clouée sur son roi
- [c] Oui, à condition de donner échec
> Si elle quittait la diagonale, le roi g8 serait en [[échec]] : c'est illégal.
:::

::: coup fen="6k1/5q2/B7/8/8/3P4/5PPP/6K1 w - - 0 1" solution="a6c4"
Cloue la dame noire sur son roi.
> Indice : La dame f7 et le roi g8 sont sur une diagonale. Ton fou doit s'y poser, protégé.
:::

::: qcm reponse="a"
Sur quelles cases placer tes pions si ton fou est de cases claires ?
- [a] Sur des cases foncées
- [b] Sur des cases claires
- [c] Peu importe
> Les pions sur la couleur opposée laissent les diagonales libres au fou.
:::

::: qcm reponse="b"
Que vaut la paire de fous dans une position ouverte ?
- [a] Moins qu'un fou et un cavalier, car elle sort tard
- [b] Souvent un peu plus qu'un fou et un cavalier
- [c] Autant qu'une dame
> Les deux fous couvrent les deux couleurs et dominent quand les diagonales sont ouvertes.
:::

::: qcm reponse="c"
Où joue-t-on le fou en fianchetto côté roi, pour les Blancs ?
- [a] e2
- [b] f1
- [c] g2
> Après g3, le fou va en g2 sur la grande diagonale h1-a8.
:::

::: coup fen="8/1q6/8/3k4/8/8/5PPP/3B2K1 w - - 0 1" solution="d1f3"
Donne un échec qui gagne la dame cachée derrière le roi.
> Indice : Le roi et la dame sont sur la même diagonale.
:::

::: qcm reponse="b" fen="6k1/Bppn1ppp/8/8/8/8/P4PPP/6K1 b - - 0 1"
Pourquoi le fou a7 est-il perdu après …b6 ?
- [a] Il est cloué
- [b] Ses deux cases de sortie, b8 et b6, sont contrôlées
- [c] Il est en prise d'un pion
> Un fou enfermé dans un coin n'a plus de diagonale pour s'échapper.
:::

::: qcm reponse="c" fen="r7/8/8/3k3B/8/8/5PPP/6K1 w - - 0 1"
Quelle pièce noire tombe après Ff3+ ?
- [a] Le roi
- [b] Aucune
- [c] La tour a8
> Le roi s'écarte, la tour derrière lui est prise.
:::
