---
id: n3-dame
titre: La dame au milieu de partie
ordre: 9
---
# Histoire

Ovide raconte l'histoire de Phaéton, qui obtint un jour de conduire le char du Soleil. Les chevaux étaient trop puissants pour ses mains, et le char quitta sa route. Sur l'échiquier, la dame est ce char : la pièce la plus puissante du jeu, et celle qui, mal conduite, s'égare le plus vite.

::: position fen="4k3/8/8/8/3Q4/8/8/4K3 w - - 0 1" cases="d4"
Depuis la fin du XVᵉ siècle, elle réunit la force de la tour et celle du fou. On pourrait croire qu'avec une telle pièce, la partie se joue toute seule. L'histoire des échecs dit le contraire, et elle le dit avec élégance.
:::

::: position fen="4k3/8/8/8/3Q4/8/8/4K3 w - - 0 1"
Londres, 1851. Pendant le premier grand tournoi international, **Adolf Anderssen** joue contre **Lionel Kieseritzky** une partie amicale que l'on surnommera plus tard l'**Immortelle**. Anderssen abandonne un fou, ses deux tours, puis sa dame, et donne mat avec les pièces qui lui restent. Le message traverse les siècles : la dame est puissante, mais ce sont les pièces **ensemble** qui gagnent. Kieseritzky, qui avait pris tout ce qu'on lui offrait, a sans doute trouvé la leçon un peu chère.
:::

::: qcm reponse="b"
Que montre l'Immortelle d'Anderssen, en 1851 ?
- [a] Que la dame doit être gardée à tout prix, jusqu'à la fin de la partie
- [b] Que des pièces coordonnées peuvent valoir plus que la dame
- [c] Que les parties amicales ne comptent pas dans l'histoire du jeu
:::

# Théorie

::: position fen="r1b2rk1/ppqnpp1p/3p2p1/8/3QP3/2N5/PPP1BPPP/3R1RK1 w - - 0 13" cases="d4,a7,g7,h8" eval="+="
**Quoi.** Au milieu de partie, la dame cherche une case **centrale et sûre**, d'où elle agit dans plusieurs directions sans pouvoir être chassée. C'est la [[centralisation]]. Ici, la dame d4 vise a7 et, sur la grande diagonale, g7 et h8 : les Noirs n'ont plus leur fou de cases noires pour défendre ces cases. Aucune pièce mineure noire ne peut l'attaquer tout de suite, et un seul pion le peut : …e5, au prix d'un trou en d5. Le matériel est égal ; les Blancs sont mieux.
:::

::: position fen="rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3" suite="b1c3" cases="d5" fleches="b1c3"
**Pourquoi elle doit choisir sa case.** La dame vaut neuf pions. Si un cavalier ou un fou l'attaque, elle doit partir, même si la pièce qui l'attaque vaut trois fois moins. Ici, dans la Scandinave, Cc3 se développe en attaquant la dame : les Blancs gagnent un [[temps]]. Une dame posée sur une case attaquable fait cadeau de coups à l'adversaire. C'est pour cela qu'on la sort après les pièces mineures, et qu'on la place **derrière** elles plutôt que devant.
:::

::: position fen="r1bq1rk1/pppnbppp/5n2/3p2B1/3P4/2NBP3/PPQ2PPP/R3K1NR b KQ - 4 8" cases="h7,f6" fleches="c2h7"
**Comment.** La dame est la meilleure pièce pour s'associer aux autres :
1. **La [[batterie]]** : deux pièces alignées sur la même ligne, qui attaquent ensemble. Ici, dans le Gambit dame refusé, la dame c2 et le fou d3 visent h7 ensemble. Le cavalier f6 est, avec le roi, le seul défenseur de h7 : s'il disparaît, la batterie frappe.
2. **Avec une tour** : sur une [[colonne-ouverte|colonne ouverte]], la dame se place derrière ses tours.
3. **L'[[attaque-double|attaque double]]** : aucune pièce n'attaque autant de cases à la fois. La dame est la championne des fourchettes.
:::

::: position fen="r4rk1/ppp2ppp/8/8/8/8/PPP2PPP/3Q2K1 w - - 0 30" eval="="
**Quand ça ne marche pas.** Seule, la dame ne fait pas tout. Ici, elle affronte deux tours. Elle vaut neuf pions, les deux tours dix : sur le papier, c'est presque l'équilibre, et Stockfish juge la position égale. Les tours, si elles se protègent l'une l'autre, ne craignent rien : une fourchette suppose deux cibles sans défense, et deux tours qui se protègent n'en offrent aucune. Contre des pièces coordonnées, la dame doit trouver des alliés.
:::

::: qcm reponse="c"
Pourquoi évite-t-on de placer la dame sur une case où une pièce mineure peut l'attaquer ?
- [a] Parce qu'elle ne peut plus reculer une fois attaquée
- [b] Parce qu'une pièce mineure vaut plus qu'elle au milieu de partie
- [c] Parce qu'elle devra fuir, et l'adversaire gagnera un temps
- [d] Parce que la règle l'interdit
> La dame vaut trop pour rester attaquée : chaque attaque contre elle est un coup gagné pour l'adversaire.
:::

# Démonstration

::: ligne fen="r1bq1rk1/pp1n1ppp/2p5/3p4/3P4/2P2N2/PPB2PPP/R2QR1K1 w - - 0 14" coups="d1d3 d7f6 f3e5"
**La batterie au travail.** Les Blancs ont un fou en c2, braqué sur h7. Il ne manque que la dame.
- La dame se place devant le fou, qui la soutient : la batterie menace Dxh7 mat. Si les Noirs l'ignorent, par exemple avec …Te8, Dxh7+ Rf8 Dh8 est mat.
- Les Noirs ramènent leur cavalier en f6, le seul moyen naturel de défendre h7.
- Le cavalier blanc saute au centre, en e5, solidement soutenu par le pion d4. La dame, le fou et le cavalier travaillent ensemble.
:::

::: position fen="r1bq1rk1/pp3ppp/2p2n2/3pN3/3P4/2PQ4/PPB2PPP/R3R1K1 b - - 3 15" cases="h7,f6,e5" eval="+="
**Le bilan.** Les Noirs ont dû placer leur cavalier en f6 pour défendre h7 : il est attaché à ce rôle. Le cavalier e5 et la batterie dame-fou dominent l'aile roi. Le matériel est égal ; Stockfish donne l'avantage aux Blancs.
:::

::: qcm reponse="a" fen="r1bq1rk1/pp3ppp/2p2n2/3pN3/3P4/2PQ4/PPB2PPP/R3R1K1 b - - 3 15"
Dans cette batterie, à quoi sert le fou c2, placé derrière la dame ?
- [a] Il la soutient : si elle prend en h7, le roi ne pourra pas la reprendre
- [b] Il attaque directement le roi noir
- [c] Il défend le pion d4 contre le cavalier f6
> Sans le fou, Dxh7+ serait suivi de Rxh7 ; avec lui, la dame prend en h7 avec mat dès que la case n'a plus d'autre défenseur que le roi.
:::

# Exercices

::: coup fen="r1bq1rk1/pppnbppp/5n2/3p2B1/3P4/2NBP3/PP3PPP/R2QK1NR w KQ - 3 8" solution="d1c2|d1b1" moteur="plan"
Forme une batterie contre h7 : place ta dame derrière ton fou d3, sur la diagonale b1-h7.
> Indice : en c2 ou en b1.
:::

::: coup fen="r1b2rk1/ppqnpp1p/3p2p1/8/4P3/2N5/PPP1BPPP/R2Q1RK1 w - - 0 13" solution="d1d4" moteur="plan"
Les Noirs n'ont plus de fou de cases noires. Centralise ta dame en d4, sur la grande diagonale, où aucune pièce mineure noire ne peut l'attaquer.
:::

::: qcm reponse="b"
Qu'est-ce qu'une batterie ?
- [a] Une dame qui attaque deux pièces adverses à la fois, avec échec
- [b] Deux pièces alignées, qui attaquent ensemble
- [c] Trois pions côte à côte devant le roi roqué
> La dame et le fou sur une diagonale, la dame et la tour sur une colonne : leur force s'additionne.
:::

::: qcm reponse="d"
Où place-t-on de préférence la dame au milieu de partie ?
- [a] Le plus loin possible dans le camp adverse, pour attaquer
- [b] Dans un coin, à l'abri de tout
- [c] Devant ses pièces mineures, pour les protéger
- [d] Sur une case centrale et sûre, souvent derrière ses pièces
> Au centre, elle agit partout ; sur une case sûre, elle ne fait cadeau d'aucun temps.
:::

::: qcm reponse="a"
Ta dame vient d'être attaquée par un cavalier adverse. Qu'a gagné ton adversaire ?
- [a] Un temps, puisque ta dame doit bouger
- [b] Du matériel, forcément, puisque la dame est attaquée
- [c] Rien du tout, puisque la dame peut s'enfuir
> Il développe une pièce, et tu dois perdre un coup à déplacer ta dame.
:::

# Pièges

::: position fen="rnb1kbnr/pp2pppp/1q6/2pp4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq - 2 4" cases="b2,b6" eval="+="
**La dame gourmande.** Dans ce système de Londres, les Blancs viennent de jouer Cc3 et laissent le pion b2 sans défense. Stockfish préfère déjà un peu les Blancs. La dame noire n'a qu'à tendre la main… mais regarde ce qui l'entoure : aucune pièce noire n'est développée, le pion d5 n'est défendu par aucune pièce, et dès que la dame aura quitté b6, c7 n'aura plus de gardien, et le fou f4 la vise.
:::

::: coup fen="rnb1kbnr/pp2pppp/8/2pp4/3P1B2/2N1P3/PqP2PPP/R2QKBNR w KQkq - 0 5" solution="c3d5"
Les Noirs ont pris en b2. Félicite leur dame pour son pion, puis profite de son absence.
> Indice : le cavalier prend un pion et menace une fourchette en c7.
:::

# Limites

::: position fen="rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq - 0 9" cases="b2" eval="="
**Le pion n'est pas toujours empoisonné.** Dans la sicilienne Najdorf, les Noirs prennent eux aussi en b2 : c'est la célèbre variante du [[pion-empoisonne|pion empoisonné]]. Les Blancs ont de l'avance de développement ; les Noirs ont un pion de plus et leur dame n'est pas prise. Des générations de champions l'ont jouée, et Stockfish juge la position égale. Une règle (« ne pars pas chercher des pions avec ta dame ») n'est pas une loi : il faut calculer.
:::

::: position fen="r1bq1rk1/pp1n1p1p/2p3p1/3p4/3P4/2PQ1N2/PPB2PPP/R3R1K1 w - - 0 15" depart="r1bq1rk1/pp1n1ppp/2p5/3p4/3P4/2PQ1N2/PPB2PPP/R3R1K1 b - - 0 14" avant="g7g6" cases="g6,h7" eval="+="
**La batterie ne gagne pas seule.** Ici, les Noirs ont répondu à la batterie par …g6. Le pion g6 coupe la diagonale : Dxh7 n'est plus possible. Les Blancs gardent un petit avantage, car le roque noir est affaibli, mais il n'y a plus de mat en vue. Une batterie crée une menace ; pour la transformer en attaque, il faut d'autres pièces.
:::

::: qcm reponse="b"
La dame adverse vient de prendre un pion loin de ses pièces. Que fais-tu ?
- [a] Tu considères que c'est toujours une faute grave, sans calculer
- [b] Tu gagnes des temps en l'attaquant, et tu calcules
- [c] Tu ignores la dame et tu comptes reprendre le pion plus tard
> Parfois la dame est piégée, parfois elle s'en sort avec un pion de plus : seul le calcul le dit.
:::

# Évaluation

::: coup fen="r1b3k1/p5pp/1q1p4/4p3/8/5N2/PPP2PPP/3Q1RK1 w - - 0 20" solution="d1d5"
Le roi g8 et la tour a8 sont tous deux sur des diagonales qui passent par d5. Gagne du matériel.
> Indice : un échec qui attaque aussi la tour.
:::

::: coup fen="r1bq1rk1/pp1n1ppp/2p5/3p4/3P4/2PQ1N2/PPB2PPP/R3R1K1 w - - 0 14" solution="d3h7"
La batterie dame-fou vise h7, et le cavalier noir n'est pas en f6. Mate en un coup.
:::

::: coup fen="r4bk1/p4ppp/1q2p3/2r5/8/3B4/PPP1QPPP/R4RK1 w - - 0 20" solution="e2e4"
Trouve le coup de dame qui crée deux menaces à la fois.
> Indice : une menace de mat en h7, une autre contre la tour a8.
:::

::: coup fen="r1bq1rk1/pp1n1ppp/2p5/3p4/3P4/2PB1N2/PP3PPP/R2QR1K1 w - - 0 14" solution="d1c2|d1b1" moteur="plan"
Forme une batterie contre h7 : place ta dame derrière ton fou d3.
:::

::: coup fen="r2q1rk1/ppp1bppp/2n5/4p3/8/3P2P1/PPQNPP1P/R1B2RK1 b - - 0 13" solution="d8d5" moteur="plan"
Tu as les Noirs. Les Blancs n'ont plus de fou de cases blanches. Centralise ta dame en d5, sur la grande diagonale qui mène à leur roi.
:::

::: qcm reponse="c"
Combien de pions vaut la dame, et combien valent deux tours ?
- [a] Neuf et six
- [b] Cinq et dix
- [c] Neuf et dix
> La dame vaut neuf, une tour cinq : deux tours coordonnées tiennent souvent tête à une dame.
:::

::: qcm reponse="d"
Pourquoi la dame est-elle la meilleure pièce pour les attaques doubles ?
- [a] Parce qu'elle ne peut jamais être prise par une pièce mineure
- [b] Parce qu'elle saute par-dessus les autres pièces, comme le cavalier
- [c] Parce qu'elle vaut neuf pions
- [d] Elle attaque dans les huit directions
> Lignes et diagonales : aucune autre pièce ne contrôle autant de cases d'un coup.
:::

::: qcm reponse="a"
Ta batterie dame-fou menace h7. L'adversaire joue …g6. Que conclure ?
- [a] La menace est parée ; il faudra d'autres pièces pour attaquer
- [b] Tu peux prendre en h7 quand même, le pion g6 ne change rien
- [c] La partie est gagnée, car son roque est affaibli
> Le pion g6 coupe la diagonale : la batterie a créé une faiblesse, pas encore un mat.
:::

# À retenir

::: position fen="r1b2rk1/ppqnpp1p/3p2p1/8/3QP3/2N5/PPP1BPPP/3R1RK1 w - - 0 13" cases="d4"
**La centralisation.** Au milieu de partie, la dame cherche une case centrale et sûre, d'où elle agit partout sans pouvoir être chassée par une pièce mineure.
:::

::: position fen="rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3" fleches="b1c3"
**Chaque attaque coûte un temps.** La dame vaut trop pour rester attaquée : une pièce mineure qui la chasse gagne un temps. On la place derrière ses pièces.
:::

::: position fen="r1bq1rk1/pppnbppp/5n2/3p2B1/3P4/2NBP3/PPQ2PPP/R3K1NR b KQ - 4 8" fleches="c2h7"
**La batterie.** La dame s'associe à un fou ou à une tour sur la même ligne. Ensemble, elles menacent ce qu'aucune ne menace seule.
:::

::: position fen="r4rk1/ppp2ppp/8/8/8/8/PPP2PPP/3Q2K1 w - - 0 30"
**La dame n'est pas tout.** Contre des pièces coordonnées, la dame seule n'a pas d'avantage ; partie chercher des pions, elle laisse son camp sans défense, et il faut calculer.
:::

# Bonus

::: coup fen="r1bq1rk1/pp1n1ppp/2p5/3p4/3P4/2P2N2/PPB2PPP/R2QR1K1 w - - 0 14" solution="d1d3" moteur="plan"
Ton fou c2 vise h7. Forme une batterie : place ta dame sur la diagonale b1-h7, devant lui.
:::

::: coup fen="rnb1kbnr/pp2pppp/1q6/2pp4/3P1B2/2N1P3/PPP2PPP/R2QKBNR b KQkq - 2 4" solution="g8f6" moteur="plan"
Tu as les Noirs. Laisse le pion b2 où il est, et développe ton cavalier de l'aile roi.
:::

::: coup fen="rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/2N5/PqPQ2PP/R3KB1R w KQkq - 0 9" solution="a1b1" moteur="plan"
La dame noire a pris b2. Chasse-la avec ta tour, en gagnant un temps.
:::

::: coup fen="rnb1kb1r/1p3ppp/pq1ppn2/6B1/3NPP2/2N5/PPPQ2PP/R3KB1R b KQkq - 2 8" solution="b6b2" moteur="plan"
Tu as les Noirs. Dans la variante du pion empoisonné, prends le pion b2 : ici, ta dame n'est pas en danger tout de suite.
:::

::: coup fen="rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq - 1 3" solution="d5a5" moteur="plan"
Tu as les Noirs. Le cavalier c3 attaque ta dame. Recule-la en a5 : de là, elle surveille le cavalier c3 et la diagonale qui mène au roi blanc.
:::

::: coup fen="rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3" solution="b1c3" moteur="plan"
La dame noire s'est avancée en d5. Développe une pièce en l'attaquant.
:::

::: qcm reponse="b"
En quelle année et dans quelle ville a été jouée l'Immortelle ?
- [a] Paris, 1749
- [b] Londres, 1851
- [c] New York, 1924
> Pendant le premier grand tournoi international, à Londres.
:::

::: qcm reponse="c"
Dans l'Immortelle, avec quoi Anderssen donne-t-il mat ?
- [a] Avec sa dame, qu'il avait gardée jusqu'au bout
- [b] Avec ses deux tours, doublées sur la septième rangée
- [c] Avec ses pièces mineures
> Il abandonne un fou, ses deux tours et sa dame : les petites pièces finissent le travail.
:::

::: qcm reponse="a"
Une dame et un fou sont alignés sur la diagonale b1-h7, le fou devant. Quelle case visent-ils le plus souvent ?
- [a] h7, devant le roi roqué adverse
- [b] b1, leur propre case de départ
- [c] a8, le coin de la tour adverse
> La batterie b1-h7 vise h7 ; si le cavalier f6 disparaît, h7 tombe souvent avec mat.
:::

::: qcm reponse="d"
Quand la dame adverse s'avance au centre, que cherches-tu ?
- [a] À l'échanger tout de suite, quel que soit le prix
- [b] À la laisser faire : une dame au centre est toujours une erreur
- [c] À l'attaquer avec un pion, même si cela affaiblit ta position
- [d] À développer tes pièces en l'attaquant
> Chaque pièce qui sort avec gain de temps rapproche le moment où sa dame sera seule contre tes pièces.
:::

::: qcm reponse="b"
Qu'appelle-t-on le pion « empoisonné » ?
- [a] Un pion qui vient d'être promu en dame sur la dernière rangée
- [b] Un pion que la dame peut prendre, à ses risques et périls
- [c] Un pion doublé sur la colonne b, qu'on ne peut plus défendre
> Le pion b2 de la Najdorf est le plus célèbre : il est parfois empoisonné, parfois non.
:::

::: qcm reponse="c"
Deux tours qui se protègent affrontent une dame. Qu'en dit le plus souvent l'évaluation ?
- [a] La dame gagne toujours, car c'est la pièce la plus forte
- [b] Les tours perdent, car elles sont lentes
- [c] C'est à peu près l'équilibre, et la coordination décide
> Neuf contre dix sur le papier : ce sont les autres pièces et la sécurité des rois qui font la différence.
:::
