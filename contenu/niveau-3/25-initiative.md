---
id: n3-initiative
titre: Initiative et sacrifice positionnel
ordre: 25
---
# Histoire

Ovide raconte, au dixième livre des *Métamorphoses*, la course d'**Atalante**. Nulle mortelle ne courait plus vite qu'elle, et elle n'épousait que celui qui la battrait à la course. Hippomène reçut de Vénus trois pommes d'or. Pendant la course, il les lança l'une après l'autre hors de la piste ; Atalante s'arrêta pour les ramasser, et il passa la ligne le premier. Elle n'avait pas perdu par lenteur : elle avait perdu en ramassant.

::: position fen="r1bqk1nr/pppp1ppp/2n5/b3p3/2BPP3/2P2N2/P4PPP/RNBQK2R b KQkq - 0 6" avant="e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 b2b4 c5b4 c2c3 b4a5 d2d4" fleches="d4e5"
Aux échecs, la pomme d'or s'appelle un pion. Dans les années 1820, le capitaine **William Evans** imagine un [[gambit]] qui porte son nom : après 1.e4 e5 2.Cf3 Cc6 3.Fc4 Fc5, il lance 4.b4. Le pion est pris, 4…Fxb4 ; 5.c3 chasse le fou, 5…Fa5 ; 6.d4 frappe au centre. Les Blancs ont un pion de moins ; ils ont gagné des [[temps]], et ce sont eux qui posent les questions.
:::

::: position fen="5rk1/ppqbppbp/3p1np1/8/2rNP1PP/2N1BP2/PPPQ4/1K1R3R b - - 0 15" fleches="c4c3"
Un siècle plus tard, le jeu de position a ses propres pommes d'or. **Tigran Petrossian**, que tu croises aussi dans le module sur la prophylaxie, était célèbre pour ses sacrifices de la [[qualite|qualité]] : une tour contre une pièce mineure, sans mat ni combinaison au bout, pour une case, une diagonale ou un roi plus sûr. Dans la sicilienne, le sacrifice …Txc3 est un thème classique ; ici, une position d'école du Dragon.
:::

::: qcm reponse="a"
Que veut dire « avoir l'initiative » ?
- [a] Être celui qui crée les menaces, pendant que l'adversaire y répond
- [b] Avoir joué le premier coup de la partie
- [c] Avoir plus de pièces que l'adversaire, qu'elles soient actives ou non
:::

# Théorie

::: position fen="r1bqk1nr/pppp1ppp/2n5/b3p3/2BPP3/2P2N2/P4PPP/RNBQK2R b KQkq - 0 6" fleches="d4e5" cases="e5" eval="="
**Quoi.** Avoir l'[[initiative]], c'est être celui qui pose les questions : tes coups créent des menaces, et l'adversaire passe ses coups à y répondre au lieu de jouer son propre plan. Dans ce gambit Evans, le pion d4 attaque e5, les Blancs ont un grand centre, leur fou c4 vise f7, et ils vont roquer. Les Noirs ont un pion de plus, mais ils doivent d'abord s'occuper de e5. Stockfish juge la position égale : un pion contre du temps.
:::

::: position fen="r1bqk1nr/ppp2ppp/2np4/b3p3/2BPP3/1QP2N2/P4PPP/RNB1K2R b KQkq - 1 7" fleches="b3f7,b3b7" cases="f7,b7" eval="="
**Pourquoi l'initiative compte.** Les Noirs ont soutenu e5 par …d6. Les Blancs jouent Db3 : la dame et le fou c4 visent ensemble le pion f7, et la dame regarde aussi le pion b7. Chaque menace force une réponse ; pendant ce temps, le cavalier g8 et le roi noir attendent. Stockfish choisit …Dd7, qui défend f7, et juge toujours la position égale. Mais l'initiative s'use : si les Noirs finissent leur [[developpement|développement]] sans accident, il ne restera aux Blancs qu'un pion de moins.
:::

::: position fen="r1bqk1nr/ppp2ppp/2np4/b3p3/2BPP3/2P2N2/P4PPP/RNBQK2R w KQkq - 0 7" fleches="d1b3"
**Comment garder l'initiative**, en trois règles :
1. **Joue des coups qui menacent** : un échec, une attaque contre une pièce, une menace de mat. Ici, Db3 vise f7 et b7 à la fois.
2. **Ouvre des lignes** vers le roi adverse, même au prix d'un pion : les pièces vont plus vite sur des lignes ouvertes.
3. **Ne rends pas la main pour du matériel.** Reprendre ton pion trop tôt, c'est laisser l'adversaire souffler. Le matériel peut attendre ; l'initiative, non.
:::

::: position fen="r2q1rk1/3nppbp/3p1np1/2pP4/4P3/2N2NP1/PP3PKP/R1BQ3R w - - 5 12" avant="d2d4 g8f6 c2c4 c7c5 d4d5 b7b5 c4b5 a7a6 b5a6 c8a6 b1c3 d7d6 e2e4 a6f1 e1f1 g7g6 g2g3 f8g7 f1g2 e8g8 g1f3 b8d7" cases="a2,b2" eval="+="
**Le sacrifice positionnel.** Un sacrifice ne mène pas toujours au mat. Dans le gambit Benko, les Noirs donnent un pion dès le troisième coup, 3…b5. Ils ne reprendront peut-être jamais ce pion. En échange, ils ont deux colonnes [[colonne-a-moitie-ouverte|à moitié ouvertes]], *a* et *b*, où leurs tours et leur dame viendront presser les pions a2 et b2. C'est un [[sacrifice-positionnel|sacrifice positionnel]] : la compensation n'est pas un calcul, c'est une pression qui dure. Stockfish ne donne aux Blancs qu'un léger avantage, malgré leur pion de plus.
:::

::: position fen="5rk1/ppqbppbp/3p1np1/8/2rNP1PP/2N1BP2/PPPQ4/1K1R3R b - - 0 15" fleches="c4c3,c7c3" cases="c3" eval="+="
**Le sacrifice de qualité.** Dans ce Dragon, les Noirs jouent …Txc3 : une tour contre un cavalier. Si la dame d2 reprend, la dame c7 la prend à son tour, et le pion b2 doit reprendre : les Blancs se retrouvent avec des pions doublés en c2 et c3 devant leur roi. Stockfish choisit lui-même …Txc3 comme meilleur coup, et ne laisse aux Blancs qu'un léger avantage, malgré la qualité de plus.
:::

::: qcm reponse="c"
Qu'est-ce qu'un sacrifice positionnel ?
- [a] Un sacrifice qui mène à un mat forcé en quelques coups
- [b] Un sacrifice fait par erreur, qu'on présente ensuite à ses amis comme un coup voulu
- [c] Un sacrifice compensé par un avantage durable : colonnes, cases, structure
:::

# Démonstration

::: ligne fen="rn1qkb1r/3ppppp/b4n2/2pP4/8/8/PP2PPPP/RNBQKBNR w KQkq - 0 6" coups="b1c3 d7d6 e2e4 a6f1 e1f1 g7g6 g2g3 f8g7 f1g2 e8g8 g1f3 b8d7" camp="noirs"
**Le Benko, coup par coup.** Les Noirs ont donné leur pion b ; les Blancs l'ont gardé. Regarde ce que les Noirs reçoivent en échange.
- Les Blancs développent leur cavalier.
- Les Noirs soutiennent c5 et libèrent la case d7 pour un cavalier.
- Les Blancs occupent le centre.
- Les Noirs échangent les fous : les Blancs devront reprendre avec le roi.
- Le roi blanc reprend en f1 : il ne pourra plus roquer.
- Les Noirs préparent le fianchetto.
- Les Blancs préparent une case pour leur roi, en g2.
- Le fou noir s'installe en g7.
- Le roi blanc se met à l'abri en g2, à la main, puisqu'il ne peut plus roquer.
- Les Noirs roquent : toutes leurs pièces peuvent maintenant aller vers l'aile dame.
- Les Blancs développent leur dernier cavalier.
- Le cavalier noir va vers b6 ou e5. Bientôt les tours viendront en a8 et b8, sur les colonnes à moitié ouvertes.
:::

::: position fen="r2q1rk1/3nppbp/3p1np1/2pP4/4P3/2N2NP1/PP3PKP/R1BQ3R w - - 5 12" cases="a2,b2" fleches="a8a2" eval="+="
**Le bilan.** Les Blancs ont un pion de plus et un bon centre. Les Noirs ont des pièces actives, deux colonnes pour leurs tours, et des cibles claires en a2 et b2. Stockfish juge que les Blancs gardent un léger avantage, pas davantage. Le pion donné au troisième coup a été échangé contre du jeu, pour toute la partie.
:::

::: qcm reponse="b"
Dans le gambit Benko, que reçoivent les Noirs en échange de leur pion ?
- [a] Un mat rapide sur le roi blanc
- [b] Des colonnes à moitié ouvertes sur l'aile dame, et une pression durable
- [c] Rien : ce gambit est une erreur, et les Blancs gagnent facilement le pion
:::

# Exercices

::: coup fen="5rk1/ppqbppbp/3p1np1/8/2rNP1PP/2N1BP2/PPPQ4/1K1R3R b - - 0 15" solution="c4c3" moteur="plan"
Tu as les Noirs. Sacrifie la qualité : prends le cavalier c3 avec ta tour.
:::

::: coup fen="r1bqk1nr/ppp2ppp/2np4/b3p3/2BPP3/2P2N2/P4PPP/RNBQK2R w KQkq - 0 7" solution="d1b3" moteur="plan"
Tu as un pion de moins dans ce gambit Evans. Garde l'initiative : joue un coup de dame qui vise le pion f7.
:::

::: coup fen="r2q1rk1/3nppbp/3p1np1/2pP4/4P3/2N2NPP/PP3PK1/R1BQ3R b - - 0 12" solution="d8b6|d8b8" moteur="plan"
Tu as les Noirs, dans le Benko. Fais jouer ta compensation : place ta dame sur la colonne *b*.
:::

::: qcm reponse="d"
Tu as sacrifié un pion pour l'initiative. Ton adversaire t'offre de le reprendre, mais ta dame devra reculer. Que fais-tu, en général ?
- [a] Je le reprends toujours : le matériel avant tout
- [b] Je propose l'échange des dames pour simplifier
- [c] J'attends qu'il me rende une pièce, puis je reprends tout le matériel d'un coup
- [d] Je garde l'initiative et je continue à menacer : le pion peut attendre
> Reprendre le pion trop tôt, c'est laisser l'adversaire souffler.
:::

::: qcm reponse="a"
Pourquoi l'initiative est-elle précieuse, mais fragile ?
- [a] Parce qu'elle oblige l'adversaire à répondre, mais qu'elle s'éteint s'il finit son développement
- [b] Parce qu'elle vaut toujours exactement un pion
- [c] Parce qu'elle disparaît dès que les dames sont échangées, quelle que soit la position sur l'échiquier
> L'initiative est un capital de temps : il faut s'en servir avant qu'il ne fonde.
:::

# Pièges

::: position fen="3q1rk1/pp1bppbp/3p1np1/8/2rNP1P1/2N1BP2/PPPQ3P/1K1R3R b - - 0 14" fleches="c4c3" eval="+="
**Le sacrifice par imitation.** Voici le même Dragon, un coup plus tôt, avant …Dc7 et h4 : la dame noire est encore en d8. Le sacrifice …Txc3 a si bien marché ailleurs qu'on a envie de le rejouer. Mais un sacrifice positionnel vit de ce qui l'entoure : ici, si la dame d2 reprend en c3, aucune pièce noire ne la prend à son tour, et les pions blancs restent intacts.
:::

::: position fen="3q1rk1/pp1bppbp/3p1np1/8/3NP1P1/2r1BP2/PPPQ3P/1K1R3R w - - 0 15" fleches="d2c3" eval="+-"
**Ce qui se passe.** Les Noirs ont sacrifié. Les Blancs reprennent avec la dame, pas avec le pion b2 : leur structure reste saine, et ils ont une qualité de plus sans rien concéder. Stockfish juge les Blancs gagnants. Félicite la tour noire pour sa mémoire : elle se souvenait du coup, pas de la position.
:::

::: coup fen="3q1rk1/pp1bppbp/3p1np1/8/3NP1P1/2r1BP2/PPPQ3P/1K1R3R w - - 0 15" solution="d2c3"
Les Noirs ont sacrifié la qualité en c3. Reprends de la bonne façon.
> Indice : quelle reprise garde tes pions intacts ?
:::

# Limites

::: position fen="rnbqkbnr/pppp1p1p/8/8/2B1Pp2/5Q2/PPPP2PP/RNB2RK1 b kq - 0 6" avant="e2e4 e7e5 f2f4 e5f4 g1f3 g7g5 f1c4 g5g4 e1g1 g4f3 d1f3" cases="f7" eval="=+"
**L'initiative a un prix.** Au XIXᵉ siècle, les joueurs romantiques aimaient le gambit du roi, et même sa forme la plus folle, le gambit Muzio : 1.e4 e5 2.f4 exf4 3.Cf3 g5 4.Fc4 g4 5.0-0 gxf3 6.Dxf3. Les Blancs ont donné une pièce entière. Leur initiative est énorme : le fou c4 vise f7, la dame et la tour f1 le viseront aussi dès que le pion f4 tombera, et les Noirs n'ont encore rien développé. Pourtant Stockfish préfère légèrement les Noirs. L'initiative vaut beaucoup ; elle ne vaut pas toujours une pièce.
:::

::: position fen="r1bqk1nr/ppp2ppp/2np4/b3p3/2BPP3/1QP2N2/P4PPP/RNB1K2R b KQkq - 1 7" fleches="d8d7" cases="f7"
**Transformer l'initiative.** Reviens au gambit Evans après Db3. Si les Noirs trouvent …Dd7, finissent leur développement et roquent, les menaces blanches s'éteignent et le pion manque. Le joueur qui a l'initiative doit donc la **transformer** avant qu'elle ne fonde : en matériel repris au bon moment, en case conquise, en structure abîmée chez l'adversaire. Une initiative qui ne laisse rien derrière elle n'était qu'un prêt.
:::

::: qcm reponse="b"
Que doit faire, tôt ou tard, le joueur qui a l'initiative ?
- [a] La garder pour toujours, en refusant tout échange jusqu'à la fin de la partie
- [b] La transformer en avantage durable avant qu'elle ne s'éteigne
- [c] Rendre tout le matériel sacrifié
> L'initiative fond : il faut la changer en quelque chose qui reste (matériel, case, structure).
:::

# Évaluation

::: coup fen="r2r2k1/pp2npbp/5pp1/2B5/8/5P2/PPP3PP/2KR1B1R b - - 1 17" solution="g7h6"
Tu as les Noirs. Le roi blanc vient en c1 pour défendre la tour d1. Garde l'initiative : un échec gagne du matériel.
> Indice : le fou g7 peut viser c1 par la diagonale h6-c1.
:::

::: coup fen="r1bq1rk1/pp1n1ppp/2n1p3/3pP3/1b1P4/2NB1N2/PP3PPP/R1BQK2R w KQ - 0 9" solution="d3h7"
Le roi noir n'a plus de cavalier en f6 pour le protéger. Prends l'initiative par un sacrifice.
> Indice : le [[sacrifice-grec|sacrifice grec]].
:::

::: coup fen="r3k2r/pppqb1pp/2nppn2/6N1/4P3/NQ6/PB3PPP/R4RK1 w kq - 6 12" solution="g5e6"
Tu as deux pions de moins, mais tes pièces sont en avant. Garde l'initiative : gagne du matériel.
> Indice : si la dame noire reprend en e6, ta dame b3 la prend.
:::

::: qcm reponse="c"
Quelle différence y a-t-il entre un sacrifice tactique et un sacrifice positionnel ?
- [a] Aucune : un sacrifice est toujours tactique
- [b] Le sacrifice positionnel se fait seulement avec des pions, jamais avec des pièces
- [c] Le sacrifice tactique se calcule jusqu'au gain ; le sacrifice positionnel s'appuie sur une compensation durable
> Le Benko donne un pion pour des colonnes, pas pour un mat.
:::

::: qcm reponse="a"
Avant de sacrifier la qualité en c3 dans la sicilienne, que dois-tu vérifier ?
- [a] Que la reprise la plus solide de l'adversaire te laisse quand même une compensation
- [b] Que ta tour n'était pas utile ailleurs
- [c] Que tu l'as déjà vu jouer par un champion du monde, dans une position qui ressemble
> Un sacrifice vit de la position : si l'adversaire peut reprendre sans rien concéder, ce n'est qu'un cadeau.
:::

::: qcm reponse="d"
Laquelle de ces règles aide à garder l'initiative ?
- [a] Reprendre le matériel dès que possible
- [b] Échanger les dames au plus vite
- [c] Fermer le centre pour que l'adversaire ne puisse plus bouger ses pièces ni ses pions du tout
- [d] Jouer des coups qui créent des menaces, et ouvrir des lignes vers le roi adverse
> Chaque menace force une réponse : l'adversaire n'a pas le temps de jouer son plan.
:::

::: qcm reponse="b"
Dans le gambit Muzio, les Blancs donnent une pièce entière. Que dit Stockfish ?
- [a] Que les Blancs gagnent à coup sûr
- [b] Que les Noirs sont légèrement mieux : l'initiative ne compense pas tout à fait la pièce
- [c] Que les Noirs gagnent facilement, l'initiative blanche ne valant presque rien du tout ici
> L'initiative vaut beaucoup, mais elle a un prix.
:::

::: qcm reponse="c"
Pourquoi le roi blanc reprend-il en f1 dans le Benko, plutôt qu'une autre pièce ?
- [a] Pour préparer une attaque du roi vers l'aile dame
- [b] Parce que le roi aime le centre
- [c] Parce qu'aucune autre pièce ne peut reprendre en f1
> Après …Fxf1, seul le roi peut reprendre : les Blancs perdent le droit de roquer.
:::

# À retenir

::: position fen="r1bqk1nr/pppp1ppp/2n5/b3p3/2BPP3/2P2N2/P4PPP/RNBQK2R b KQkq - 0 6" fleches="d4e5"
**L'initiative.** Être celui qui crée les menaces. Dans le gambit Evans, un pion donné rapporte des temps : c3 et d4 arrivent avec menace, et les Noirs répondent au lieu de jouer.
:::

::: position fen="r1bqk1nr/ppp2ppp/2np4/b3p3/2BPP3/1QP2N2/P4PPP/RNB1K2R b KQkq - 1 7" fleches="b3f7"
**La garder, puis la transformer.** Joue des coups qui menacent, ouvre des lignes, ne reprends pas le matériel trop tôt. Puis change l'initiative en avantage durable avant qu'elle ne s'éteigne.
:::

::: position fen="r2q1rk1/3nppbp/3p1np1/2pP4/4P3/2N2NP1/PP3PKP/R1BQ3R w - - 5 12" cases="a2,b2"
**Le sacrifice positionnel.** On donne du matériel pour une compensation durable, sans mat au bout : dans le Benko, des colonnes à moitié ouvertes et des cibles en a2 et b2.
:::

::: position fen="5rk1/ppqbppbp/3p1np1/8/2rNP1PP/2N1BP2/PPPQ4/1K1R3R b - - 0 15" fleches="c4c3"
**Sacrifier avec la position, pas par habitude.** …Txc3 marche ici parce que la dame c7 attend la dame blanche en c3. Avant un sacrifice, regarde la reprise la plus solide de l'adversaire.
:::

# Bonus

::: coup fen="r1bqk1nr/pppp1ppp/2n5/b3p3/2BPP3/2P2N2/P4PPP/RNBQK2R b KQkq - 0 6" solution="d7d6" moteur="plan"
Tu as les Noirs, dans le gambit Evans. Soutiens ton pion e5 avec ton pion d.
:::

::: coup fen="rnbqkbnr/pppp1ppp/8/8/4Pp2/5N2/PPPP2PP/RNBQKB1R b KQkq - 1 3" solution="g7g5" moteur="plan"
Tu as les Noirs, dans le gambit du roi. Garde le pion gagné : soutiens ton pion f4 avec un pion.
:::

::: coup fen="rnbqkbnr/pppp1p1p/8/8/2B1Pp2/5Q2/PPPP2PP/RNB2RK1 b kq - 0 6" solution="d8f6" moteur="plan"
Tu as les Noirs et une pièce de plus, dans le gambit Muzio. Défends d'un seul coup de dame les pions f4 et f7.
:::

::: coup fen="rnbqkbnr/pppp1p1p/8/4N3/4PppP/8/PPPP2P1/RNBQKB1R b KQkq - 1 5" solution="g8f6" moteur="plan"
Tu as les Noirs, un pion de plus. Développe ton cavalier g8 en f6, avec gain de temps sur le pion e4.
:::

::: coup fen="rn1qkb1r/3ppppp/b4n2/2pP4/8/8/PP2PPPP/RNBQKBNR w KQkq - 0 6" solution="b1c3" moteur="plan"
Tu as les Blancs, un pion de plus dans le Benko. Développe ton cavalier b1 en c3.
:::

::: coup fen="r1bqk1nr/ppp2ppp/2np4/b3p3/2BPP3/1QP2N2/P4PPP/RNB1K2R b KQkq - 1 7" solution="d8d7" moteur="plan"
Tu as les Noirs. La dame b3 et le fou c4 visent f7. Défends ce pion avec ta dame, en d7.
:::

::: qcm reponse="b"
Dans le récit d'Ovide, comment Hippomène gagne-t-il la course contre Atalante ?
- [a] En courant plus vite qu'elle sur toute la piste
- [b] En lançant des pommes d'or qu'elle s'arrête pour ramasser
- [c] En partant avant le signal
> Atalante perd du temps à ramasser : c'est l'image du sacrifice qui gagne des temps.
:::

::: qcm reponse="a"
Pour quel genre de sacrifice Tigran Petrossian était-il célèbre ?
- [a] Le sacrifice de la qualité, pour une compensation positionnelle
- [b] Le sacrifice de la dame au premier coup, pour surprendre l'adversaire dès l'ouverture
- [c] Le sacrifice grec, à chaque partie
> Une tour contre une pièce mineure, pour une case, une diagonale ou un roi plus sûr.
:::

::: qcm reponse="d"
Qui a donné son nom au gambit 1.e4 e5 2.Cf3 Cc6 3.Fc4 Fc5 4.b4 ?
- [a] Paul Morphy
- [b] Aron Nimzowitsch
- [c] François-André Danican Philidor
- [d] Le capitaine William Evans
> Le gambit Evans, imaginé dans les années 1820.
:::

::: qcm reponse="c"
Qu'est-ce qu'un sacrifice de la qualité ?
- [a] Donner sa dame contre une tour
- [b] Donner un pion pour ouvrir une colonne
- [c] Donner une tour contre un fou ou un cavalier
> La « qualité », c'est la différence entre une tour et une pièce mineure.
:::

::: qcm reponse="b"
Les Blancs ont l'initiative mais un pion de moins. L'adversaire finit son développement et roque sans encombre. Que se passe-t-il le plus souvent ?
- [a] Les Blancs gagnent quand même, grâce à leur avance
- [b] L'initiative s'éteint, et le pion de moins commence à compter
- [c] La partie est nulle à coup sûr, puisque l'initiative compense toujours
> L'initiative est un capital de temps ; une fois dépensé, le matériel reparle.
:::

::: qcm reponse="a"
Dans le Dragon, pourquoi …Txc3 est-il mauvais quand la dame noire est encore en d8 ?
- [a] Parce que la dame blanche reprend en c3 sans que les pions blancs soient abîmés
- [b] Parce que la tour c4 était protégée
- [c] Parce que le roi noir n'a pas roqué
> Sans la dame c7 pour reprendre en c3, les Blancs gardent une structure saine et une qualité de plus.
:::
