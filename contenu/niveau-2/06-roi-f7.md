---
id: n2-roi-f7
titre: Le roi, le roque et la case f7
ordre: 6
---
# Histoire

Au début du XVIIᵉ siècle, un jeune Calabrais parcourt les cours d'Europe, de Rome à Paris et à Madrid, en gagnant sa vie aux échecs. Il s'appelle **Gioachino Greco**, et il laisse derrière lui des manuscrits remplis de courtes parties, souvent inventées pour l'enseignement, où les rois s'effondrent en quelques coups.

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" cases="f7,f2"
Le héros malheureux de ces parties est presque toujours le même : un roi resté trop longtemps au [[centre]], dont le pion f7 tombe sous les coups d'un fou et d'une dame. Greco en tire des schémas si clairs qu'on les enseigne encore quatre siècles plus tard. Ses parties comptent parmi les plus anciennes qu'on étudie encore.

Sa leçon tient en deux phrases : mets ton roi à l'abri avant que le centre ne s'ouvre, et surveille la case f7, que seul ton roi défend au début de la partie.
:::

::: qcm reponse="b"
Quel est le héros malheureux des parties de Greco ?
- [a] Un cavalier enfermé dans un coin
- [b] Un roi resté au centre
- [c] Une tour jamais développée
> Le roi au centre et la case f7 : deux faiblesses du début de partie.
:::

# Théorie

::: position fen="r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3" cases="f7" fleches="c4f7"
**Le talon d'Achille.** Au début de la partie, la case f7 (f2 pour les Blancs) n'est défendue que par le roi. C'est la seule dans ce cas. Les attaques les plus rapides de l'ouverture la visent : le fou depuis c4, la dame depuis h5 ou f3, le cavalier depuis g5. Dès que deux pièces adverses visent f7, il faut une réponse.
:::

::: position fen="r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 6 5" cases="g1,f1,f2,g2,h2"
**Le [[roque]].** Il range le roi derrière trois pions (f2, g2, h2), loin du centre qui va s'ouvrir, et rapproche une tour du jeu. Le petit roque est le plus rapide : il ne faut sortir que le cavalier et le fou du côté du roi. Le grand roque demande aussi de sortir la dame et l'autre fou, et le roi y est un peu moins abrité (le pion a2 est loin).
:::

::: position fen="r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP1QPPP/R1B1KBNR b KQkq - 2 5" fleches="e2e7,e7e8"
**Le roi au centre.** Tant que le roi n'a pas roqué, la [[colonne]] e est son couloir. Ici, la dame blanche e2 regarde le pion e7, et derrière lui le roi noir : ce pion est cloué. Le roi, entouré de ses propres pièces et avec e7 cloué, peut être maté par un simple saut de cavalier (tu le verras à l'Évaluation).

**La méthode**, pour le roi :
1. roque tôt, en général du côté où tes pièces sont déjà sorties (le plus souvent, le petit roque) ;
2. ne roque pas là où l'adversaire attaque déjà ;
3. après le roque, ne touche pas aux pions f, g, h sans raison ;
4. tant que ton roi est au centre, surveille f7 (ou f2) et n'ouvre pas le centre toi-même.
:::

::: qcm reponse="c"
Pourquoi la case f7 est-elle si faible au début de la partie ?
- [a] Parce qu'elle est sur une colonne ouverte
- [b] Parce que le pion f7 ne peut pas avancer
- [c] Parce qu'elle n'est défendue que par le roi
> Toutes les autres cases autour du roi ont un autre défenseur ; f7 n'a que le roi.
:::

# Démonstration

::: position fen="r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4" avant="e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 f3g5" suite="d7d5" fleches="g5f7,c4f7"
**L'assaut sur f7.** Dans la défense des Deux cavaliers, après 1.e4 e5 2.Cf3 Cc6 3.Fc4 Cf6, les Blancs jouent **4.Cg5** : le cavalier et le fou visent f7 ensemble. Le roi seul ne suffit plus. La meilleure réponse noire est **4…d5!**, qui coupe la [[diagonale]] du fou.
:::

::: position fen="r1bq1b1r/ppp3pp/2n1k3/3np3/2B5/5Q2/PPPP1PPP/RNB1K2R w KQ - 2 8" avant="e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 f3g5 d7d5 e4d5 f6d5 g5f7 e8f7 d1f3 f7e6" suite="b1c3" cases="e6" eval="+="
Mais après 5.exd5, si les Noirs reprennent naïvement par **5…Cxd5?**, voici ce qui arrive : **6.Cxf7! Rxf7 7.Df3+ Re6**. Le roi noir a été tiré au centre, où le fou c4 et la dame le visent ; les Blancs continuent par 8.Cc3 et l'attaque compense largement le cavalier sacrifié. On appelle cette attaque le **Foie frit** (*Fegatello*, en italien).
:::

::: position fen="r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq - 1 6" avant="e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 f3g5 d7d5 e4d5 c6a5" fleches="a5c4"
La bonne réponse est **5…Ca5!** : le cavalier attaque le fou c4, qui doit partir, et les Noirs donnent un pion pour gagner des [[temps]] contre le cavalier g5 et le fou. Défendre f7, ici, c'est chasser ses agresseurs.
:::

::: qcm reponse="a" fen="r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4"
Après 4.Cg5, pourquoi 4…d5 est-il la meilleure réponse ?
- [a] Il coupe la diagonale du fou c4 vers f7
- [b] Il gagne le cavalier g5
- [c] Il prépare le grand roque
> Le pion d5 s'interpose entre le fou et f7 : le cavalier g5 se retrouve seul.
:::

# Exercices

::: coup fen="r1bqk1nr/pppnbppp/8/4p3/2B1P3/5N2/PPP2PPP/RNBQK2R w KQkq - 0 6" solution="d1d5"
Les Noirs ont repris en e5 avec le pion, en laissant f7 sous la garde du seul roi. Gagne du matériel.
> Indice : la dame et le fou c4 visent f7 ensemble.
:::

::: coup fen="r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq - 0 5" solution="c6a5" moteur="ouverture"
Tu as les Noirs. Le cavalier g5 et le fou c4 visent f7. Ne reprends pas le pion d5 : chasse le fou.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 e1g1" moteur="ouverture"
Sors les deux pièces du côté du roi, puis roque aussitôt.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e5 g1f3 b8c6 f1c4 f8c5 e1g1 g8f6 d2d3 e8g8" moteur="ouverture"
Tu as les Noirs. Développe ton fou et ton cavalier du côté du roi, puis roque à ton tour.
:::

::: qcm reponse="b"
Pourquoi le petit roque est-il le plus rapide ?
- [a] Parce que le roi va plus loin
- [b] Il suffit de sortir deux pièces
- [c] Parce qu'il est le seul autorisé avant le dixième coup
> Deux pièces à sortir contre trois (dame, fou, cavalier) pour le grand roque.
:::

::: qcm reponse="c"
Quelles pièces visent f7 dans les attaques les plus rapides ?
- [a] Les tours
- [b] Les pions a et b
- [c] Le fou c4, la dame et le cavalier g5
> Dès que deux d'entre elles visent f7, il faut réagir.
:::

# Pièges

::: position fen="rnbqkb1r/pppp1ppp/8/4P3/6n1/7P/PPPNPPP1/R1BQKBNR b KQkq - 0 4" avant="d2d4 g8f6 b1d2 e7e5 d4e5 f6g4 h2h3" suite="g4e3 f2e3 d8h4 g2g3 h4g3" fleches="g4e3"
**Le coup de pion de trop.** Dans la défense Budapest, les Blancs ont joué 2.Cd2 puis 4.h3??, pour chasser le cavalier g4. Mais ce cavalier ne recule pas : **4…Ce3!** attaque la dame d1. Si **5.fxe3??**, le pion f2 a quitté sa case et la diagonale h4-e1 s'ouvre : **5…Dh4+ 6.g3 Dxg3#**. Le roi blanc n'avait plus personne pour fermer la porte.
:::

::: coup fen="rnbqkb1r/pppp1ppp/8/4P3/6n1/7P/PPPNPPP1/R1BQKBNR b KQkq - 0 4" solution="g4e3 f2e3 d8h4 g2g3 h4g3"
Tu as les Noirs. Les Blancs veulent chasser ton cavalier avec un petit coup de pion de bord. Remercie-les pour l'invitation : attaque leur dame, puis mate.
> Indice : …Ce3, …Dh4+, …Dxg3#.
:::

# Limites

::: position fen="r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R b - - 4 9" cases="c1,g8"
**Le roque n'est pas toujours la fin des soucis.** Dans cette Sicilienne Dragon, les Blancs ont fait le grand roque et les Noirs le petit : les rois sont sur des ailes opposées. Chaque camp peut alors lancer ses pions contre le roi adverse sans affaiblir le sien. Ces positions sont des courses : celui qui ouvre le premier les lignes vers le roi adverse l'emporte souvent.
:::

::: position fen="r1bk1b1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 w - - 0 9" cases="d8" eval="="
Et un roi peut rester au centre sans danger quand les dames ont disparu : dans la Berlinoise, le roi noir en d8 ne craint presque rien. Le roque protège le roi contre une attaque ; sans dames pour attaquer, il devient moins urgent.
:::

::: qcm reponse="a"
Quand les rois ont roqué sur des ailes opposées, que se passe-t-il souvent ?
- [a] Une course d'attaques de pions
- [b] La partie est nulle
- [c] Les deux rois doivent revenir au centre avant la finale
> Pousser les pions vers le roi adverse n'affaiblit pas son propre roi, qui est de l'autre côté.
:::

# Évaluation

::: coup fen="r1bqkb1r/pppp1pp1/2n5/1B2N3/4P1p1/8/PPPP1PP1/RNBQ1RK1 b kq - 0 7" solution="d8h4"
Tu as les Noirs. Les Blancs ont pris ton cavalier puis le pion e5, en ouvrant la colonne h devant leur propre roi. Trouve le coup qui ne leur laisse aucune défense.
:::

::: coup fen="r1bqk2r/pppp1Npp/2n2n2/2b1p3/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 0 5" solution="c5f2"
Tu as les Noirs. C'est la contre-attaque Traxler. Le cavalier blanc a pris en f7 et attaque ta dame et ta tour. Ne défends pas : frappe le point faible des Blancs.
:::

::: coup fen="r1bqkb1r/pp1npppp/2p2n2/8/3PN3/8/PPP1QPPP/R1B1KBNR w KQkq - 3 6" solution="e4d6"
Les Noirs ont joué un coup de [[développement]] tout naturel, sans regarder leur pion e7 cloué. Mat en 1.
:::

::: qcm reponse="b"
Quel est le premier but du roque ?
- [a] Gagner un temps
- [b] Abriter le roi derrière ses pions
- [c] Attaquer avec la tour sur la colonne f, déjà ouverte
> Il range aussi une tour plus près du centre.
:::

::: qcm reponse="c"
Après 1.e4 e5 2.Cf3 Cc6 3.Fc4 Cf6 4.Cg5 d5 5.exd5, quel est le bon coup noir ?
- [a] 5…Cxd5, qui reprend le pion
- [b] 5…Dxd5
- [c] 5…Ca5, qui chasse le fou
> 5…Cxd5? permet 6.Cxf7!, le Foie frit ; 5…Ca5 chasse le fou de la diagonale de f7.
:::

::: qcm reponse="a"
Ton roi a roqué. Faut-il pousser les pions f, g, h ?
- [a] Seulement avec une raison concrète
- [b] Oui, pour attaquer tout de suite
- [c] Oui, pour donner de l'air au roi à chaque coup
> Chaque pas de ces pions ouvre un chemin vers le roi.
:::

::: qcm reponse="b"
Où ne faut-il pas roquer ?
- [a] Du côté où ses pièces sont sorties
- [b] Du côté où l'adversaire attaque déjà
- [c] Du côté du roi
> On ne range pas son roi dans la maison qui brûle.
:::

::: qcm reponse="c"
Qui a écrit, au début du XVIIᵉ siècle, des recueils de courtes parties pleines de pièges sur f7 ?
- [a] Philidor
- [b] Morphy
- [c] Gioachino Greco
> Le Calabrais Greco, dont les schémas sont encore enseignés.
:::

# À retenir

::: position fen="r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3" cases="f7" fleches="c4f7"
**f7 (f2)** n'est défendu que par le roi au début de la partie : fou en c4, dame en h5 ou f3, cavalier en g5 le visent. Deux attaquants, et il faut réagir.
:::

::: position fen="r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 6 5" cases="g1,f2,g2,h2"
**Roque tôt** : le roi derrière ses pions, loin du centre ; le petit roque est le plus rapide. Ensuite, les pions f, g, h ne bougent pas sans raison.
:::

::: position fen="r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP1QPPP/R1B1KBNR b KQkq - 2 5" fleches="e2e7,e7e8"
**Le roi au centre** est en danger dès que la colonne e s'ouvre : les pièces qui l'entourent peuvent être clouées.
:::

::: position fen="r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4" fleches="g5f7,c4f7"
**Défendre f7, c'est souvent chasser ses agresseurs** : …d5 coupe la diagonale, …Ca5 chasse le fou.
:::

# Bonus

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e5 g1f3 b8c6 f1c4 g8f6 f3g5 d7d5 e4d5 c6a5" moteur="ouverture"
Tu as les Noirs. Joue les Deux cavaliers et défends f7 comme les maîtres : …d5, puis …Ca5.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 f3g5" moteur="ouverture"
Avec les Blancs, attaque f7 avec deux pièces dans les Deux cavaliers.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8" moteur="ouverture"
Joue le [[Gambit]] dame refusé jusqu'au roque noir.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1" solution="g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6 g1f3 e8g8" moteur="ouverture"
Tu as les Noirs. Prépare un roque rapide avec un [[fianchetto]], comme dans l'Est-indienne.
:::

::: coup fen="r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4" solution="h5f7"
Les Noirs ont attaqué ta dame au lieu de défendre f7. Conclus.
:::

::: qcm reponse="c"
Dans le piège de la Budapest, pourquoi 5.fxe3?? perd-il ?
- [a] Parce que le cavalier e3 fait une fourchette sur le roi et la dame
- [b] Parce que le pion e3 est cloué
- [c] Le pion f2 ouvre la diagonale du roi
> …Dh4+ puis …Dxg3# : le roi blanc n'a plus de défenseur.
:::

::: coup fen="r1b1k2r/ppppqppp/2n5/4n3/1PP2B2/5N2/1P1NPPPP/R2QKB1R b KQkq - 0 8" solution="e5d3"
Le piège de la Budapest. Les Blancs viennent de prendre ton fou. Leur roi n'a jamais bougé : trouve le mat.
> Indice : Le pion e2 et la dame d1 enferment le roi blanc.
:::

::: qcm reponse="a"
Dans le piège 7.Cxe5? Dh4! (colonne h ouverte devant le roi blanc), que menacent les Noirs ?
- [a] Un mat en h2 ou en h1
- [b] De gagner une tour
- [c] De faire dame
> La colonne h, ouverte par la prise hxg4, mène droit au roi.
:::

::: qcm reponse="c"
Pourquoi un roi peut-il rester au centre dans la Berlinoise ?
- [a] Parce qu'il a déjà roqué
- [b] Parce que les règles l'y obligent après l'échange des dames
- [c] Les dames sont échangées
> Sans dames, le centre devient une bonne case pour le roi.
:::

::: qcm reponse="b"
Le Traxler (5…Fxf2+) est une contre-attaque. Quel principe illustre-t-il ?
- [a] Défendre f7 à tout prix, même avec la dame
- [b] Frapper f2 en retour
- [c] Échanger les dames
> Le roi blanc n'a pas roqué : f2 n'est défendu que par lui.
:::

::: qcm reponse="a"
Quels pions forment l'abri du roi après le petit roque blanc ?
- [a] f2, g2 et h2
- [b] a2, b2 et c2
- [c] d2 et e2
> Trois pions devant le roi en g1.
:::

::: qcm reponse="c"
Dans le Foie frit, que doivent jouer les Blancs après 7…Re6 ?
- [a] Reprendre leur cavalier
- [b] Roquer et attendre que les Noirs se développent
- [c] Continuer l'attaque, par exemple 8.Cc3
> Le cavalier est sacrifié ; seule l'attaque le rembourse.
:::
