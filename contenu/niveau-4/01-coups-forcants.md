---
id: n4-coups-forcants
titre: Échecs, prises, menaces
ordre: 1
---
# Histoire

Ovide raconte, au premier livre des *Métamorphoses*, la garde d'**Argus**. Junon lui avait confié une génisse blanche, et nul gardien n'était mieux choisi : sa tête portait cent yeux, qui se reposaient deux par deux pendant que les autres veillaient. De quelque côté qu'il se tournât, il voyait tout. Alors Mercure s'assit près de lui, joua de sa flûte de roseaux et commença une longue histoire. Un œil se ferma, puis un autre. Au centième, plus personne ne gardait rien.

::: position fen="r1b1k2r/pppq2pp/B2b4/3Q1p2/4n3/P4N2/1PP2PPP/RNB1K2R b KQkq - 0 9" cases="d5,d7"
Devant l'échiquier, tu as deux yeux, et c'est bien assez. Ce qui endort le joueur n'est pas une flûte : c'est un coup qui a l'air naturel. Les deux dames se font face, tout le monde regarde le centre, et le coup qui décide se trouve ailleurs. Un joueur qui sait **où regarder en premier** voit plus loin qu'un géant distrait.
:::

Au XIXᵉ siècle, l'Allemand **Adolf Anderssen** émerveille l'Europe par ses [[combinaison|combinaisons]] ; l'une de ses parties, jouée à Londres en 1851, porte encore le nom d'« Immortelle ». On parlait alors d'inspiration. Vers 1970, le grand maître soviétique **Alexandre Kotov** décrit un travail bien plus modeste : dresser d'abord la liste des coups à examiner, puis les calculer un par un. L'inspiration vient souvent à ceux qui ont fait la liste.

::: qcm reponse="b"
Que recommande Alexandre Kotov avant de calculer ?
- [a] De jouer le premier coup qui vient à l'esprit
- [b] De dresser la liste des coups à examiner
- [c] De calculer une seule suite, la plus longue possible, sans jamais revenir en arrière
:::

# Théorie

::: position fen="r1b1k2r/pppq2pp/B2b4/3Q1p2/4n3/P4N2/1PP2PPP/RNB1K2R b KQkq - 0 9" suite="d6b4 a3b4 d7d5" fleches="d6b4,d7d5" eval="-+"
**D'abord, les échecs.** Un [[coup-forcant|coup forçant]] ne laisse à l'adversaire que peu de réponses : c'est ce qui rend le calcul possible. Le plus forçant de tous est l'[[echec|échec]], car il faut y répondre tout de suite. Les Noirs jouent …Fb4+. Le fou semble donné : le pion a3 peut le prendre. Mais il a quitté la colonne *d*, et la dame d7 voit maintenant la dame d5. Les Blancs doivent s'occuper de leur roi ; au coup suivant, leur dame disparaît. C'est une [[attaque-a-la-decouverte|attaque à la découverte]], et l'échec la rend imparable.
:::

::: position fen="1qr2rk1/1b3ppp/pp2p3/2nP1nP1/2Pb1P2/BPN4P/P4QB1/RN1R3K w - - 3 24" suite="d1d4 f5d4 f2d4" fleches="d1d4,f2d4,f5d4" cases="d4" eval="+-"
**Ensuite, les prises.** Une prise force souvent une reprise. Avant de prendre, **compte** : combien de pièces attaquent la case, combien la défendent, et que vaut chacune ? Ici, la tour d1 et la dame f2 attaquent le fou d4 ; seul le cavalier f5 le défend. Txd4, Cxd4, Dxd4 : les Blancs ont donné une tour et reçu un fou et un cavalier. C'est un bon marché, et il fallait oser regarder une prise qui commence par la plus grosse pièce.
:::

::: position fen="rnbqk2r/ppppbppp/5n2/8/2BPN3/8/PPP1QPPP/R1B1K1NR w KQkq - 1 7" suite="e4f6 g7f6 e2h5" fleches="e2h5,h5f7,c4f7" cases="f7" eval="+-"
**Enfin, les menaces.** Un coup calme en apparence peut être aussi forçant qu'un échec, s'il menace mat ou une grosse pièce. Les Blancs voudraient jouer Dh5 pour prendre en f7 avec l'aide du fou c4. Le cavalier f6 garde la case h5 : ils l'échangent d'abord, avec échec. Après Cxf6+ gxf6, Dh5 arrive et menace Dxf7 mat. Remarque l'ordre : l'échec a préparé la menace.
:::

::: position fen="1qr2rk1/1b3ppp/pp2p3/2nP2P1/2PQ1P2/BPN4P/P5B1/RN5K b - - 0 25" depart="1qr2rk1/1b3ppp/pp2p3/2nP1nP1/2Pb1P2/BPN4P/P4QB1/RN1R3K w - - 3 24" avant="d1d4 f5d4 f2d4" fleches="e6d5,c3d5" cases="d5" eval="+-"
**Quand s'arrêter ?** Pas au premier coup qui te plaît, ni à la fatigue. Continue tant que l'adversaire a un échec, une prise ou une menace à jouer. Ici, les Noirs peuvent encore prendre le pion d5 ; mais ton cavalier c3 reprend, et tu gardes tes deux pièces pour une tour. Le compte reste bon : tu peux t'arrêter, et jouer.
:::

**La méthode, à chaque coup.** Pose-toi trois questions, toujours dans le même ordre :
1. Quels sont **tous** mes échecs ? Même ceux qui ont l'air absurdes.
2. Quelles sont mes prises ? Même celles qui donnent une grosse pièce.
3. Quelles menaces puis-je créer ?

Pour chaque coup de la liste, cherche la meilleure réponse adverse, pas celle qui t'arrange. Puis recommence. L'ordre n'est pas un caprice : plus un coup est forçant, moins il y a de réponses à vérifier.

::: qcm reponse="c"
Pourquoi examiner les échecs en premier ?
- [a] Parce qu'un échec gagne toujours quelque chose
- [b] Parce que les règles obligent à annoncer chaque échec à voix haute avant de jouer
- [c] Parce qu'ils laissent peu de réponses à calculer
:::

# Démonstration

::: ligne fen="r1b2rk1/bp3pp1/p1p2q1p/4Q3/PP3n1n/2PP1NNP/B2B1PP1/R3R1K1 b - - 0 18" coups="h4f3 g2f3 a7f2 g1f2 f4d3" camp="noirs"
**Trois échecs de suite.** Les Noirs ont le trait. La dame blanche est en e5, au milieu de l'échiquier, et le roi g1 ne semble rien craindre. Suis les échecs, un par un.
- Premier échec : le cavalier h4 prend le cavalier f3. Il attaque le roi g1, la dame e5 et la tour e1 : impossible de l'ignorer.
- Le pion g2 reprend. Un cavalier contre un cavalier : pour l'instant, le compte est égal.
- Deuxième échec : le fou a7 traverse la diagonale et prend en f2. Il se donne, lui aussi. Son but n'est pas le pion : c'est la case où viendra le roi.
- Le roi prend en f2. Les Noirs ont donné un fou pour un pion, et les Blancs commencent à se croire généreusement servis.
- Troisième échec : le cavalier f4 prend en d3. Regarde ce qu'il touche : le roi f2, la dame e5 et la tour e1. Sans le [[sacrifice]] en f2, ce coup n'aurait pas été un échec.
:::

::: position fen="r1b2rk1/1p3pp1/p1p2q1p/4Q3/PP6/2Pn1PNP/B2B1K2/R3R3 w - - 0 21" fleches="d3f2,d3e5,d3e1" eval="-+"
**Le bilan.** Le roi doit bouger, et le cavalier prendra la dame. C'est une [[fourchette]] à trois branches. Rien n'était caché : à chaque coup, les Noirs ont seulement regardé leurs échecs, y compris celui qui donnait un fou.
:::

::: qcm reponse="a"
À quoi sert le sacrifice du fou en f2 ?
- [a] À attirer le roi sur une case où le cavalier donnera échec
- [b] À gagner un pion
- [c] À ouvrir la colonne *f* pour que la tour f8 puisse entrer la première dans la position blanche
:::

# Exercices

::: coup fen="r3k2r/pp2nppp/2pq4/3pn3/8/2P2B2/P2BQPPP/2KRR3 w kq - 2 15" solution="e2e5 d6e5 e1e5"
Les Blancs jouent. Compte les attaquants et les défenseurs du cavalier e5, puis gagne une pièce.
> Indice : deux de tes pièces le regardent, une seule le défend.
> Pourquoi : la dame et la tour e1 attaquent e5, la dame d6 est seule à le défendre. Dxe5 Dxe5 Txe5 : les dames s'échangent, et il te reste un cavalier de plus.
:::

::: coup fen="r1bqkbnr/ppp2ppp/8/3PN3/2Bn4/8/PPPP1PPP/RNBQK2R b KQkq - 0 5" solution="d8g5 e1f1 g5e5"
Les Noirs jouent. Aucun échec ne marche. Trouve la menace double.
> Indice : quel coup de dame attaque en même temps le cavalier e5 et le pion g2 ?
> Pourquoi : …Dg5 est une [[attaque-double|attaque double]]. Le roi vient en f1 défendre g2, et la dame prend le cavalier e5.
:::

::: coup fen="5rk1/5p1p/3p2pP/p2r4/P1Bn4/1p2R3/1P3PP1/3R2K1 b - - 1 35" solution="d4f3 e3f3 d5d1"
Les Noirs jouent. Ta tour d5 est attaquée par le fou c4. Ne la sauve pas tout de suite : commence par la liste de tes échecs.
> Indice : quand le cavalier d4 s'en va, qui voit qui sur la colonne *d* ?
> Pourquoi : …Cf3+ oblige les Blancs à répondre à l'échec. Pendant ce temps, la colonne *d* s'est ouverte, et ta tour prend en d1, encore avec échec.
:::

::: coup fen="r3k2r/ppp2pp1/5n1p/2b4q/2N1p3/2NPBb2/PPP2PPP/R1Q2RK1 w kq - 4 14" solution="e3c5 h5g6 c4e3"
Les Blancs jouent. Prends, puis regarde bien ce que ton adversaire menace en retour.
> Indice : la dame h5 garde deux fous à la fois.
> Pourquoi : Fxc5 gagne un fou, car si la dame reprend, le pion g2 prend l'autre en f3. Après …Dg6, les Noirs menacent mat en g2 : Ce3 défend la case. Le calcul ne s'arrêtait pas à la prise.
:::

::: qcm reponse="b"
Tu as trouvé une prise qui gagne un cavalier. Que fais-tu avant de la jouer ?
- [a] Je la joue vite, avant que mon adversaire ne la voie aussi
- [b] Je cherche ses échecs, ses prises et ses menaces en réponse
- [c] Je cherche un autre coup : une prise aussi facile est forcément un piège qu'on me tend
> La question se pose des deux côtés de l'échiquier : tes coups forçants, puis les siens.
:::

# Pièges

::: position fen="3rr1k1/pp1b1pp1/q4n1p/3N4/2pNP2P/5P2/PPQ3P1/3R1RK1 w - - 1 23" fleches="d5f6" eval="+-"
**L'échec par réflexe.** « Un échec, c'est toujours bon à prendre. » Non. Ici, le cavalier d5 peut prendre en f6 avec échec. Les Noirs reprennent, et Stockfish juge la position égale : l'échec a donné ton meilleur cavalier contre un cavalier ordinaire, et la bonne idée a disparu avec lui. Regarder les échecs en premier ne veut pas dire les jouer en premier. La liste sert à choisir.
:::

::: coup fen="3rr1k1/pp1b1pp1/q4n1p/3N4/2pNP2P/5P2/PPQ3P1/3R1RK1 w - - 1 23" solution="d5c7 a6b6 c7e8"
Les Blancs jouent. L'échec en f6 ne donne rien : passe à la question suivante, et trouve la menace qui gagne.
> Indice : une case d'où le cavalier attaque la dame et une tour.
> Pourquoi : Cc7 attaque la dame a6 et la tour e8. La dame s'en va, la tour reste. L'échec aurait gâché cette [[fourchette]].
:::

# Limites

::: position fen="r1bB1rk1/pppp1ppp/1b4n1/4P3/4P3/2P3Q1/PPn3PP/RN2KB1R w KQ - 1 13" depart="r1bq1rk1/pppp1ppp/1b4n1/4P1B1/3nP3/2P3Q1/PP4PP/RN2KB1R w KQ - 0 12" avant="g5d8 d4c2" fleches="c2e1,c2a1" cases="e1,a1" eval="+-"
**L'adversaire a sa liste, lui aussi.** Les Blancs viennent de prendre la dame noire. Magnifique ; mais les Noirs répondent par un échec, et leur cavalier attaque aussi la tour a1. Il fallait le voir **avant** de prendre. Ici, le compte reste largement bon : les Blancs perdront une tour après avoir gagné une dame. Une autre fois, l'échec oublié fera basculer la partie.
:::

::: position fen="r2q1rk1/3nppbp/3p1np1/2pP4/4P3/2N2NP1/PP3PKP/R1BQ3R w - - 5 12"
**Parfois, la liste est vide.** Aucun échec, aucune prise utile, aucune menace sérieuse : c'est fréquent, et ce n'est pas un échec de ta méthode. Dans une position calme comme celle-ci, on revient aux plans du niveau 3. La liste ne coûte que quelques secondes ; l'oublier coûte parfois une dame.
:::

::: qcm reponse="b"
Tu as examiné tes échecs, tes prises et tes menaces : rien ne gagne. Que fais-tu ?
- [a] Je joue quand même l'échec, au cas où
- [b] Je reviens à un plan : améliorer une pièce, par exemple
- [c] Je sacrifie une pièce pour créer enfin du jeu, puisque la position est trop calme
> Pas de combinaison ? La position demande un plan. Forcer ce qui n'existe pas coûte du matériel.
:::

# Évaluation

::: coup fen="2r3k1/1ppr2pp/p1n1bp2/3Np3/2P1P3/4B3/PP1R1PPP/3R2K1 w - - 2 19" solution="d5f6 g7f6 d2d7 e6d7 d1d7"
Les Blancs jouent et gagnent du matériel.
> Indice : ton cavalier d5 bouche la colonne de tes tours.
> Pourquoi : Cxf6+ ouvre la colonne *d* avec échec : les Noirs n'ont pas le temps de sauver la tour d7. Tes deux tours l'attaquent, le fou e6 est seul à la défendre. Le compte : tu donnes un cavalier et une tour, tu prends un pion, une tour et un fou. Un pion de plus, et une tour installée en septième rangée.
:::

::: coup fen="2rq1rk1/1p2Bpp1/3p4/n3p2p/1N2n3/P4P1P/1PPQN1P1/R2R2K1 b - - 0 22" solution="d8b6 g1h1 e4d2"
Les Noirs jouent et gagnent du matériel.
> Indice : ta dame est attaquée. Peut-elle partir en gagnant un [[temps]] ?
> Pourquoi : …Cxd2 tout de suite perdrait la dame d8. Avec …Db6+, elle se met à l'abri en donnant échec ; le roi bouge, et le cavalier prend la dame d2.
:::

::: coup fen="rnb2b1r/pp3kp1/6qp/1B1pP2Q/2p5/N1P5/PP1K1PPP/R5NR w - - 2 14" solution="b5e8 f7e8 h5g6"
Les Blancs jouent et gagnent du matériel.
> Indice : qui défend la dame g6 ?
> Pourquoi : seul le roi défend la dame g6. Fe8+ l'attire loin d'elle ; s'il refuse de prendre, il doit quand même s'éloigner. Dans tous les cas, la dame g6 tombe.
:::

::: coup fen="1rbr4/q4Qpk/2p4p/p1b5/8/1B6/PP2NPPP/2R1R1K1 w - - 1 26" solution="b3c2 h7h8 f7g6"
Les Blancs jouent et gagnent.
> Indice : un échec d'abord, puis un coup sans échec ni prise.
> Pourquoi : Fc2+ place le fou sur la diagonale de h7. Après …Rh8, Dg6 menace mat en h7, et les Noirs n'ont plus de bonne défense. La prise en a7, si tentante, ne donnait presque rien.
:::

::: coup fen="5rk1/1pqbppbp/p4np1/3P4/2rN3P/2NQBP2/PPP3P1/1K1R3R w - - 0 17" solution="d4c6 c4c6 d5c6"
Les Blancs jouent et gagnent du matériel.
> Indice : ta dame attaque la tour c4. Qui la défend, et par quel chemin ?
> Pourquoi : seule la dame c7 défend la tour c4, le long de la colonne *c*. Cc6 ferme cette colonne : la tour est perdue. Les Noirs la rendent contre le cavalier, et le pion qui reprend attaque encore le fou d7.
:::

::: coup fen="r1b4k/1p6/2p3p1/p1NpPn2/3P1nRq/P3QP2/1P3P1P/R6K b - - 5 25" solution="h4g4 f3g4 f5e3"
Les Noirs jouent et gagnent du matériel.
> Indice : ta dame est attaquée. Regarde toutes tes prises, même la plus chère.
> Pourquoi : …Dxg4 donne la dame pour une tour, mais le pion f3 reprend et le cavalier f5 prend la dame e3. Le compte final : une tour contre un cavalier.
:::

::: qcm reponse="c"
Dans quel ordre examines-tu les coups forçants ?
- [a] Menaces, prises, échecs
- [b] Prises, menaces, échecs
- [c] Échecs, prises, menaces
> Du plus forçant au moins forçant : moins l'adversaire a de réponses, plus le calcul est court.
:::

::: qcm reponse="a"
Tu calcules une prise. Quelle réponse adverse faut-il examiner ?
- [a] La meilleure pour lui, même si elle dérange ton idée
- [b] La reprise, toujours
- [c] Celle qui rend ta combinaison la plus belle, car c'est en général celle qu'il jouera
> Une suite qui ne marche que si l'adversaire t'aide n'est pas une combinaison.
:::

::: qcm reponse="d"
Quand peux-tu arrêter ton calcul ?
- [a] Après deux coups, toujours
- [b] Dès que j'ai gagné une pièce
- [c] Quand j'ai trouvé un échec, puisqu'un échec garde l'initiative
- [d] Quand l'adversaire n'a plus de coup forçant qui change le compte
> Une pièce gagnée au deuxième coup peut se reperdre au troisième.
:::

# À retenir

::: position fen="r1b1k2r/pppq2pp/B2b4/3Q1p2/4n3/P4N2/1PP2PPP/RNB1K2R b KQkq - 0 9" fleches="d6b4,d7d5"
**Les échecs d'abord.** Un échec laisse peu de réponses : le calcul est court. Ici, …Fb4+ ouvre la colonne *d*, et la dame blanche tombe pendant que le roi se met à l'abri.
:::

::: position fen="1qr2rk1/1b3ppp/pp2p3/2nP1nP1/2Pb1P2/BPN4P/P4QB1/RN1R3K w - - 3 24" fleches="d1d4,f2d4,f5d4" cases="d4"
**Les prises ensuite, en comptant.** Deux attaquants contre un défenseur : Txd4 Cxd4 Dxd4 donne deux pièces pour une tour. Regarde aussi les prises qui donnent une grosse pièce.
:::

::: position fen="rnbqk2r/ppppbppp/5n2/8/2BPN3/8/PPP1QPPP/R1B1K1NR w KQkq - 1 7" fleches="e4f6,e2h5"
**Les menaces enfin.** Une menace de mat force autant qu'un échec. Cxf6+ écarte le gardien de h5, puis Dh5 menace mat en f7.
:::

::: position fen="3rr1k1/pp1b1pp1/q4n1p/3N4/2pNP2P/5P2/PPQ3P1/3R1RK1 w - - 1 23" fleches="d5c7"
**Regarder n'est pas jouer.** L'échec en f6 ne donne rien ; Cc7 gagne une tour. On examine toute la liste, on cherche la meilleure réponse adverse, puis on choisit.
:::

# Bonus

::: coup fen="r1b1kbnr/1pp2Npp/p1p5/8/3qP3/8/PPPP1PPP/RNBQK2R b KQkq - 0 6" solution="d4e4 d1e2 e4e2 e1e2 e8f7"
Les Noirs jouent. Le cavalier f7 est à prendre, mais il y a mieux à faire d'abord.
> Indice : le cavalier f7 ne va pas s'enfuir pendant un échec.
> Pourquoi : …Dxe4+ gagne un pion avec échec, les dames s'échangent, et le roi prend le cavalier f7. Prendre d'abord en f7 aurait laissé le pion e4.
:::

::: coup fen="r3k2r/ppp1bppp/2n5/2q2N2/4n3/2N5/PPP2PPP/R1BQR1K1 w kq - 1 11" solution="f5g7 e8f8 c3e4"
Les Blancs jouent et gagnent du matériel.
> Indice : ton cavalier f5 est attaqué. Il peut partir en prenant.
> Pourquoi : Cxg7+ met le cavalier hors de portée de la dame et gagne un pion avec échec. Ensuite seulement, Cxe4 prend l'autre cavalier et attaque la dame.
:::

::: coup fen="r1bqr1k1/pp2bppp/2p3n1/3p2B1/1P1PN3/3BPN2/P1Q2PPP/1R3RK1 b - - 0 13" solution="d5e4 d3e4 e7g5"
Les Noirs jouent. Deux prises sont possibles : l'ordre compte.
> Indice : prends d'abord avec la plus petite pièce.
> Pourquoi : …dxe4 gagne un cavalier avec un pion. Le fou reprend, et le fou g5 est toujours là, toujours attaqué.
:::

::: coup fen="5rk1/2qbp1b1/p4np1/3P4/1pr1N1p1/3QBP2/PPP1N3/1K1R3R w - - 0 22" solution="d5d6 e7d6 e4d6"
Les Blancs jouent et gagnent du matériel.
> Indice : un pion peut attaquer une dame.
> Pourquoi : d6 attaque la dame c7. Le pion e7 prend, et le cavalier reprend en d6 : il attaque la tour c4 et le fou b7. Si la dame le prend, la tienne la prend à son tour.
:::

::: coup fen="rnbqk2r/pppp1pQp/8/4P3/1b2n3/8/PPP2PPP/R1B1KBNR w KQkq - 1 7" solution="c2c3 h8f8 c3b4"
Les Blancs sont en échec. Réponds en créant une menace.
> Indice : bloque l'échec avec un coup qui attaque.
> Pourquoi : c3 arrête l'échec et attaque le fou b4, pendant que la dame g7 attaque la tour h8. Les Noirs ne peuvent pas sauver les deux.
:::

::: coup fen="r2qk2r/1ppb1pp1/p2b4/3p3p/3P2P1/P2Q1N1P/1P1B1P2/RN3KR1 b kq - 1 15" solution="d7b5 d3b5 a6b5"
Les Noirs jouent. Pas d'échec, pas de bonne prise : cherche la menace.
> Indice : regarde la diagonale qui relie la dame d3 à son roi f1.
> Pourquoi : …Fb5 attaque la dame, qui ne peut pas quitter la diagonale sans découvrir son roi : c'est un [[clouage]]. Le pion a6 défend le fou ; la dame est perdue contre une seule pièce.
:::

::: coup fen="r3k2r/pp2nppp/B1npb3/5q2/8/2R1BN2/P3QPPP/R5K1 w kq - 3 17" solution="a6b7 e8g8 b7c6"
Les Blancs jouent et gagnent du matériel.
> Indice : une prise de pion attaque deux pièces.
> Pourquoi : Fxb7 attaque la tour a8 et le cavalier c6. Les Noirs sauvent leur tour en roquant, et le fou prend le cavalier.
:::

::: coup fen="r3k2r/1ppqb1p1/4bp2/p2Bp3/P2n3p/2N1B3/1PP2PPP/R2QK1NR b KQkq - 0 15" solution="e6d5 c3d5 d7d5"
Les Noirs jouent. Compte ce qui attaque et ce qui défend la case d5.
> Indice : deux attaquants contre un défenseur.
> Pourquoi : …Fxd5 prend un fou, le cavalier c3 reprend, et la dame d7 prend le cavalier. Trois prises, et une pièce de plus.
:::

::: qcm reponse="b"
Dans le récit d'Ovide, comment Mercure trompe-t-il la garde d'Argus ?
- [a] Il attend la nuit
- [b] Il l'endort avec sa flûte et une longue histoire
- [c] Il se cache parmi les génisses de Junon, si bien que le gardien ne le remarque jamais
> Les cent yeux se ferment l'un après l'autre : l'attention aussi s'endort sur un coup trop naturel.
:::

::: qcm reponse="a"
Un coup sans échec ni prise peut-il être forçant ?
- [a] Oui, s'il menace mat ou une grosse pièce
- [b] Non, jamais
- [c] Oui, mais seulement quand c'est la dame qui le joue et que le roi adverse n'a pas roqué
> Dh5, qui menace mat en f7, force autant qu'un échec.
:::

::: qcm reponse="c"
Deux de tes pièces attaquent un cavalier, une seule le défend. Que vérifies-tu avant de prendre ?
- [a] Rien : deux contre un, c'est gagné
- [b] Que ton roi a déjà roqué
- [c] La valeur des pièces que tu donnes et que tu reçois
> Deux attaquants ne suffisent pas toujours : donner une dame pour un cavalier reste un mauvais marché, sauf si la suite rend plus.
:::

::: qcm reponse="b"
Ta tour et ta dame sont attaquées. Tu as un échec qui met ta dame à l'abri. Pourquoi l'examiner en premier ?
- [a] Parce que la dame doit toujours donner échec
- [b] Parce que l'adversaire doit répondre avant de prendre la tour
- [c] Parce qu'un échec annule les menaces adverses jusqu'à la fin de la partie
> L'échec te donne un temps : c'est parfois assez pour sauver les deux.
:::

::: qcm reponse="d"
Laquelle de ces phrases résume la méthode ?
- [a] Tout échec est bon à jouer
- [b] Une prise vaut mieux qu'une menace
- [c] On ne calcule que les coups qui ne donnent aucune pièce
- [d] On examine toute la liste, puis on choisit
> La liste empêche d'oublier ; elle ne choisit pas à ta place.
:::
