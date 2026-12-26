---
id: n3-septieme-rangee
titre: La septième rangée
ordre: 8
---
# Histoire

Toute route mène quelque part. Celle des tours, on l'a vu, remonte une colonne ouverte. Mais où s'arrête le voyage ? Les joueurs l'ont compris de longue date : le char qui franchit les lignes ennemies ne s'arrête pas au milieu du camp adverse, il va jusqu'à l'avant-dernière rangée, là où l'adversaire a laissé ses pions et son roi.

::: position fen="6k1/pp1R1ppp/8/8/8/8/8/6K1 w - - 0 1" cases="a7,b7,f7,g7,h7,g8"
Ici, une position d'école. Sur la [[septieme-rangee|septième rangée]], la tour blanche prend les pions noirs **par le côté**. Ils sont encore sur leur case de départ, et aucun pion ne peut plus les protéger, puisqu'il n'y a rien derrière eux. Le roi noir, lui, est enfermé sur la dernière [[rangee|rangée]].
:::

::: position fen="6k1/ppRR1ppp/8/8/8/8/8/6K1 w - - 0 1" cases="c7,d7"
**Aron Nimzowitsch** consacre à la septième et à la huitième rangée un chapitre entier de *Mon système*. Il y distingue la septième rangée « absolue », celle où le roi adverse ne peut pas quitter sa dernière rangée. Dans l'usage anglophone, moins solennel, les deux tours qui s'installent côte à côte sur la septième portent un surnom : les « cochons ». Il paraît que les pions noirs n'apprécient pas l'humour.
:::

::: qcm reponse="c"
Pourquoi les pions adverses de la septième rangée sont-ils si faciles à attaquer ?
- [a] Parce qu'ils ne peuvent plus avancer, même d'une seule case
- [b] Parce qu'ils sont toujours isolés les uns des autres
- [c] Aucun pion ne peut plus les protéger
:::

# Théorie

::: position fen="1r3rk1/pp1R1ppp/8/8/8/7P/PP3PP1/2R3K1 b - - 0 25" cases="d7,b7,f7" eval="="
**Quoi.** Une tour sur la septième rangée attaque les pions adverses restés chez eux. Ici, la tour d7 vise b7 et f7. Mais pour l'instant, elle ne gagne rien : la tour b8 défend b7, la tour f8 défend f7, et les Noirs, au trait, peuvent contester les colonnes ouvertes par …Tfd8 ou …Tfc8. Stockfish juge la position égale. Une tour sur la septième est un atout, pas une victoire : elle oblige l'adversaire à défendre.
:::

::: position fen="1r3rk1/ppRR1ppp/8/8/8/7P/PP3PP1/6K1 b - - 0 26" cases="c7,d7,a7,b7,f7" eval="+="
**Pourquoi deux tours, c'est autre chose.** La deuxième tour blanche est arrivée en c7. Les [[tours-doublees|tours doublées]] sur la septième se protègent l'une l'autre, et elles attaquent b7 deux fois : la tour c7 directement, la tour d7 derrière elle. Le pion b7 ne peut être défendu que par une pièce, et la tour b8 ne le défend qu'une fois. La tour d7 vise aussi f7, et le roi noir reste enfermé. Le matériel est encore égal ; les Blancs sont nettement mieux.
:::

::: position fen="1r3rk1/pp3ppp/8/8/8/7P/PP3PP1/2RR2K1 w - - 0 25" fleches="d1d7,c1c7" cases="d7,c7"
**Comment y arriver.** La septième rangée se gagne par une [[colonne-ouverte|colonne ouverte]] : c'est la suite du module précédent. Ici, les colonnes *c* et *d* sont ouvertes. Une tour entre en d7 ; l'autre la rejoindra en c7 si les Noirs ne l'en empêchent pas. Avant d'entrer, vérifie deux choses : ta propre dernière rangée (ton roi a-t-il une [[luft]] ?), et la case d'entrée (aucune pièce adverse ne doit pouvoir prendre ta tour).
:::

::: position fen="2r5/3R4/1p3kp1/p6p/8/1P4P1/P6P/6K1 w - - 0 30" cases="d7" eval="="
**Quand ça ne marche pas.** Ici, la tour d7 est bien sur la septième, mais elle n'y trouve rien : les pions noirs ont tous avancé, et le roi noir est sorti en f6. Il n'y a ni pion à prendre, ni roi à enfermer. Une septième rangée vide n'est qu'une rangée comme les autres. La position est égale.
:::

::: qcm reponse="a"
Qu'est-ce qui fait la force d'une tour sur la septième rangée ?
- [a] Elle attaque les pions restés chez eux et enferme le roi adverse
- [b] Elle ne peut plus jamais être prise par une pièce adverse, ni échangée
- [c] Elle protège son propre roi depuis l'autre bout de l'échiquier
> Des pions qu'aucun pion ne peut défendre, un roi qui ne peut pas sortir : ce sont les deux cibles de la septième.
:::

# Démonstration

::: ligne fen="1r3rk1/pp3ppp/8/8/8/7P/PP3PP1/2RR2K1 w - - 0 25" coups="d1d7 h7h6 c1c7"
**Une tour, puis deux.** Les Blancs ont les colonnes *c* et *d*. Regarde comment ils s'en servent.
- La première tour entre sur la septième. Elle attaque b7 et f7.
- Les Noirs donnent de l'air à leur roi.
- La deuxième tour en profite. Les deux tours sont sur la septième.
:::

::: position fen="1r3rk1/ppRR1pp1/7p/8/8/7P/PP3PP1/6K1 b - - 1 26" cases="a7,b7,f7" eval="+="
**Le bilan.** Le pion b7 est attaqué deux fois (la tour c7, et la tour d7 derrière elle) et défendu une seule fois. Le pion f7 est attaqué lui aussi, et les tours noires sont réduites à la défense. Le matériel est encore égal ; Stockfish donne un net avantage aux Blancs.
:::

::: qcm reponse="b" fen="1r3rk1/ppRR1pp1/7p/8/8/7P/PP3PP1/6K1 b - - 1 26"
Pourquoi le pion b7 est-il en danger ?
- [a] Parce que le roi noir est en échec et ne peut pas l'aider
- [b] Il est attaqué deux fois et défendu une seule fois
- [c] Parce qu'il a déjà avancé et ne peut plus être protégé
> Aucun pion ne peut le protéger : seule la tour b8 le défend, et deux tours l'attaquent.
:::

# Exercices

::: coup fen="1r3rk1/pp3ppp/8/8/8/7P/PP3PP1/2RR2K1 w - - 0 25" solution="d1d7|c1c7" moteur="plan"
Tes deux tours tiennent les colonnes ouvertes c et d. Entre sur la septième rangée.
> Indice : l'une ou l'autre tour peut entrer.
:::

::: coup fen="1r3rk1/pp1R1ppp/8/8/8/7P/PP3PP1/2R3K1 w - - 0 26" solution="c1c7" moteur="plan"
Ta tour d7 est sur la septième. Amène la deuxième à côté d'elle.
> Indice : la tour c1 remonte la colonne c.
:::

::: coup fen="2rr2k1/pp3pp1/7p/8/8/8/PP3PPP/1R3RK1 b - - 0 25" solution="d8d2|c8c2" moteur="plan"
Tu as les Noirs. Pour toi, la « septième » est la deuxième rangée des Blancs. Entres-y avec une tour.
> Indice : par la colonne c ou par la colonne d.
:::

::: qcm reponse="d"
Pour les Noirs, quelle rangée joue le rôle de la septième ?
- [a] La septième, comme pour les Blancs
- [b] La huitième
- [c] La première
- [d] La deuxième
> La septième, c'est l'avant-dernière rangée de l'adversaire : pour les Noirs, la deuxième rangée.
:::

::: qcm reponse="b"
Les joueurs anglophones donnent un surnom à deux tours installées sur la septième. Lequel ?
- [a] Les « jumelles »
- [b] Les « cochons »
- [c] Les « gardiens »
> C'est l'usage anglophone. Le surnom amuse surtout celui qui a les tours.
:::

# Pièges

::: position fen="2r3k1/pp1R1pp1/7p/8/8/8/PP3PPP/6K1 w - - 0 30" cases="b7,c1,g1" eval="="
**La tour gourmande.** Ta tour est sur la septième, et le pion b7 n'est pas défendu. La tentation est grande. Mais regarde ta dernière rangée : ton roi g1 est derrière les pions f2, g2 et h2, et la tour noire c8 tient la colonne *c* jusqu'en c1. La position est égale tant que tu ne fais rien d'imprudent.
:::

::: position fen="6k1/pR3pp1/7p/8/8/8/PP3PPP/2r3K1 w - - 1 31" depart="2r3k1/pp1R1pp1/7p/8/8/8/PP3PPP/6K1 w - - 0 30" avant="d7b7 c8c1" cases="c1,g1" eval="#"
Les Blancs ont pris en b7. Les Noirs ont répondu …Tc1 : c'est mat, le [[mat-du-couloir|mat du couloir]]. Le pion b7 était délicieux, paraît-il.
:::

::: coup fen="2r3k1/pp1R1pp1/7p/8/8/8/PP3PPP/6K1 w - - 0 30" solution="h2h3" moteur="plan"
Avant de manger quoi que ce soit, donne de l'air à ton roi : avance ton pion h d'une case.
:::

# Limites

::: position fen="6k1/pp1R1pp1/7p/8/8/7P/PPr2PP1/6K1 b - - 0 30" suite="c2b2" cases="d7,c2,b2,b7" eval="=+"
**Chacun sa septième.** Les Blancs ont une tour sur la septième, mais les Noirs en ont une sur leur « septième », la deuxième rangée des Blancs. Et c'est aux Noirs de jouer : …Txb2 prend le premier. Stockfish préfère les Noirs. Ta tour sur la septième ne compte pas seule : il faut aussi regarder ce que fait la tour adverse sur ta deuxième rangée.
:::

::: position fen="6k1/R7/5K2/6P1/8/8/8/1r6 b - - 0 50" cases="a7,g8" eval="="
**La septième absolue ne suffit pas toujours.** Ici, le roi noir est enfermé sur la huitième rangée par la tour a7, et les Blancs ont un pion de plus. Mais la tour noire est libre : elle donne des échecs de loin, et le roi blanc ne trouve pas d'abri. Stockfish juge la position nulle. Une tour active de l'autre côté vaut souvent plus qu'un pion.
:::

::: qcm reponse="c"
Ta tour est sur la septième, mais la tour adverse est sur ta deuxième rangée, et c'est à l'adversaire de jouer. Que dois-tu craindre ?
- [a] Rien : une tour sur la septième rangée gagne toujours
- [b] Que ta tour d7 soit prise par un pion noir
- [c] Qu'il prenne le premier tes pions
> Deux tours sur deux septièmes, c'est une course : celui qui a le trait mange le premier.
:::

# Évaluation

::: coup fen="6rk/p2R4/1p3Np1/5p1p/8/6P1/PP3P1P/6K1 w - - 0 30" solution="d7h7"
Ta tour est sur la septième, ton cavalier en f6. Mate en un coup.
> Indice : le cavalier garde g8 et h7.
:::

::: coup fen="5r1k/2RR3p/6p1/8/8/7P/5PP1/6K1 w - - 0 30" solution="d7h7 h8g8 c7g7"
Tes deux tours sont sur la septième. Mate en deux coups.
> Indice : commence par prendre en h7 avec échec.
:::

::: coup fen="2r3k1/pp1R2pp/1q6/8/6Q1/7P/PP3PP1/6K1 w - - 0 30" solution="g4g7"
Ta tour d7 voit toute la septième rangée jusqu'à g7. Mate en un coup.
:::

::: coup fen="2r2rk1/pp3ppp/2n5/8/8/2N4P/PP3PP1/2RR2K1 w - - 0 22" solution="d1d7" moteur="plan"
Entre sur la septième rangée par la colonne ouverte.
:::

::: coup fen="2rr2k1/pp3pp1/2n4p/8/8/2N5/PP3PPP/2R2RK1 b - - 0 22" solution="d8d2" moteur="plan"
Tu as les Noirs. Entre sur la deuxième rangée des Blancs par la colonne ouverte.
:::

::: qcm reponse="a"
Une seule tour blanche est sur la septième ; les Noirs défendent tous leurs pions. Que dit le plus souvent Stockfish ?
- [a] C'est un atout, mais la position peut rester égale
- [b] Les Blancs gagnent forcément au moins un pion, quelle que soit la défense
- [c] Les Noirs sont mieux, car la tour est loin de son roi
> Une tour seule oblige à défendre ; deux tours sur la septième, c'est souvent bien plus.
:::

::: qcm reponse="d"
Qu'appelle-t-on la septième rangée « absolue » ?
- [a] Celle où il ne reste aucun pion
- [b] Celle que l'on atteint par une colonne ouverte
- [c] Celle où les deux camps ont une tour
- [d] Celle où le roi adverse est enfermé sur sa dernière rangée
> Le roi bloqué sur sa huitième rangée ne peut pas aider ses pions : la tour y règne.
:::

::: qcm reponse="b"
Avant d'entrer sur la septième avec ta tour, que vérifies-tu ?
- [a] Que ta dame est déjà sortie et protège la tour
- [b] Ta dernière rangée et la case d'entrée
- [c] Que tous tes pions sont bien sur des cases blanches
> Une tour qui part à l'aventure laisse parfois derrière elle un roi sans air.
:::

# À retenir

::: position fen="6k1/pp1R1ppp/8/8/8/8/8/6K1 w - - 0 1" cases="b7,f7,g8"
**La septième rangée.** Une tour sur l'avant-dernière rangée adverse attaque par le côté des pions qu'aucun pion ne peut défendre, et enferme le roi sur sa dernière rangée.
:::

::: position fen="1r3rk1/ppRR1ppp/8/8/8/7P/PP3PP1/6K1 b - - 0 26" cases="c7,d7"
**Deux tours, c'est autre chose.** Une tour seule oblige à défendre ; deux tours sur la septième se protègent, attaquent deux fois le même pion, et menacent le roi enfermé.
:::

::: position fen="1r3rk1/pp3ppp/8/8/8/7P/PP3PP1/2RR2K1 w - - 0 25" fleches="d1d7,c1c7"
**Comment y arriver.** Par une colonne ouverte, après avoir vérifié sa propre dernière rangée et la case d'entrée.
:::

::: position fen="6k1/pp1R1pp1/7p/8/8/7P/PPr2PP1/6K1 b - - 0 30" cases="d7,c2"
**Les limites.** Une septième vide ne sert à rien, et la tour adverse sur ta deuxième rangée compte autant que la tienne.
:::

# Bonus

::: coup fen="2r3k1/pp3pp1/7p/8/8/8/PP1r1PPP/1R3RK1 b - - 0 26" solution="c8c2" moteur="plan"
Tu as les Noirs. Ta tour d2 est déjà sur la deuxième rangée des Blancs. Amène l'autre à côté d'elle.
:::

::: coup fen="2r3k1/pp3ppp/8/8/8/7P/PP3PP1/3R2K1 w - - 0 25" solution="d1d7" moteur="plan"
Ton roi a déjà une case de fuite en h2. Entre sur la septième rangée.
:::

::: coup fen="1r3rk1/p1RR1ppp/8/1p6/8/7P/PP3PP1/6K1 w - - 0 27" solution="c7a7" moteur="plan"
Tes deux tours sont sur la septième. Prends le pion qui n'est plus défendu.
> Indice : le pion a7.
:::

::: coup fen="6k1/pp3ppp/8/8/8/7P/PP1r1PP1/2R3K1 b - - 0 30" solution="h7h6" moteur="plan"
Tu as les Noirs. Ta tour est sur la deuxième rangée des Blancs, mais la tour c1 tient la colonne c jusqu'en c8. Donne d'abord de l'air à ton roi : avance ton pion h d'une case.
:::

::: coup fen="2r2rk1/pp1R1ppp/2n5/8/8/2N4P/PP3PP1/2R3K1 b - - 0 22" solution="c8b8" moteur="plan"
Tu as les Noirs. La tour blanche d7 attaque ton pion b7. Défends-le avec ta tour c8.
:::

::: coup fen="1r3rk1/1p1R1ppp/p7/8/8/7P/PP3PP1/2R3K1 w - - 0 26" solution="c1c7" moteur="plan"
Ta tour d7 est déjà sur la septième. Amène l'autre tour à côté d'elle, sur la septième.
:::

::: qcm reponse="c"
Quelle pièce cherche, plus que toute autre, à s'installer sur la septième rangée ?
- [a] Le roi, pour attaquer les pions adverses
- [b] Le fou
- [c] La tour
> La tour longe la rangée et prend les pions par le côté ; la dame aime aussi la septième, mais elle a mieux à faire que d'y rester.
:::

::: qcm reponse="a"
Pourquoi une tour sur la septième attaque-t-elle les pions « par le côté » ?
- [a] Parce qu'elle se déplace le long de la rangée où ils se trouvent
- [b] Parce qu'elle saute par-dessus eux, comme un cavalier
- [c] Parce qu'elle les attaque en diagonale
> Sur la septième, la tour longe la rangée : elle prend les pions l'un après l'autre.
:::

::: qcm reponse="d"
Ta tour est sur la septième rangée, mais tous les pions adverses ont avancé, et le roi adverse est sorti. Que vaut-elle ?
- [a] Elle gagne la partie
- [b] Elle menace un mat immédiat
- [c] Elle doit être échangée tout de suite
- [d] Pas plus qu'ailleurs : il n'y a rien à attaquer
> La septième vaut par ses cibles ; sans pion ni roi à attaquer, c'est une rangée comme une autre.
:::

::: qcm reponse="b"
Par quel chemin une tour arrive-t-elle le plus souvent sur la septième rangée ?
- [a] Par la diagonale
- [b] Par une colonne ouverte
- [c] En passant par la huitième rangée
> On occupe la colonne, puis on entre : c'est la suite logique du module précédent.
:::

::: qcm reponse="a"
Deux tours blanches sont sur la septième ; le roi noir est en g8, derrière des pions g7 et h7. Quelle idée cherches-tu ?
- [a] Prendre en g7 ou en h7 pour menacer le roi
- [b] Ramener une tour en défense sur la première rangée
- [c] Proposer l'échange des tours
> Les deux tours ensemble menacent le roi enfermé : prendre en g7 ou h7 ouvre souvent la voie au mat ou à l'échec perpétuel.
:::

::: qcm reponse="c"
Pourquoi faut-il regarder sa propre dernière rangée avant d'envoyer sa tour sur la septième ?
- [a] Parce qu'une tour doit toujours rester sur la première rangée
- [b] Parce que la règle interdit d'avoir deux tours sur la septième rangée
- [c] Ton roi peut se retrouver sans défense contre un mat du couloir
> La tour gourmande a montré ce qui arrive quand le roi n'a pas d'air.
:::
