---
id: n3-roques-opposes
titre: Les roques opposés
ordre: 19
---
# Histoire

Les vieux récits aiment les sièges : une ville, des remparts, une armée qui attend au pied des murs. Mais il existe une guerre plus étrange, où chacun des deux camps laisse ses propres remparts derrière lui et court assiéger ceux de l'autre. Personne ne défend, tout le monde attaque, et le vainqueur n'est pas le plus fort : c'est le plus rapide. Aux échecs, cette guerre naît d'un choix tout simple, celui de roquer chacun de son côté.

::: position fen="r2qnrk1/3nbppp/p2pb3/4p1P1/1p2P3/1N2BP2/PPPQN2P/2KR1B1R w - - 2 14" cases="c1,g8,g5,b4"
On les appelle les [[roques-opposes|roques opposés]]. Ici, une ligne de la sicilienne Najdorf : le roi blanc s'est réfugié en c1, le roi noir en g8. Et déjà les pions se sont mis en marche, chacun vers le roi d'en face : le pion blanc g5 à l'aile roi, le pion noir b4 à l'aile dame. Aucun des deux ne regarde derrière lui. Chacun sait que la partie se jouera à celui qui frappera le premier.
:::

::: position fen="2rq1rk1/pp1bppbp/3p1np1/4n3/3NP3/1BN1BP2/PPPQ2PP/2KR3R w - - 9 12" cases="c1,g8,g7"
L'une des plus célèbres de ces courses oppose le **Dragon**, cette sicilienne dont les pions, de d6 à h7, dessinent dit-on la constellation du même nom, à l'**attaque yougoslave**. Les Blancs roquent du côté de la dame et jettent leurs pions vers le roi noir ; les Noirs ouvrent la colonne *c* vers le roi blanc. Des générations de joueurs y ont laissé leurs nuits, et le Dragon crache toujours du feu. Un conseil, avant d'y entrer : compte tes temps comme un trésorier compte ses pièces.
:::

::: qcm reponse="c"
Que veut dire « roques opposés » ?
- [a] Les deux camps ont roqué du même côté, l'un en face de l'autre
- [b] Un seul des deux camps a roqué, l'autre a gardé son roi au centre
- [c] Un camp a roqué côté roi, l'autre côté dame
:::

# Théorie

::: position fen="2rq1rk1/pp1bppbp/3p1np1/4n3/3NP3/1BN1BP2/PPPQ2PP/2KR3R w - - 9 12" cases="g2,h2,a7,b7" fleches="h2h4,b7b5"
**Quoi.** Dans cette attaque yougoslave, le roi blanc est en c1, le roi noir en g8. Regarde les pions g2 et h2 : ils ne protègent pas le roi blanc, qui est loin d'eux. Les Blancs peuvent donc les lancer contre le roi noir sans rien affaiblir chez eux. C'est une [[tempete-de-pions|tempête de pions]]. Les Noirs ont la même liberté de l'autre côté : leurs pions a7 et b7 ne gardent pas leur roi, et ils peuvent marcher vers le roi blanc. La tour c8, elle, est déjà sur la [[colonne-a-moitie-ouverte|colonne à moitié ouverte]] *c*, qui mène tout droit en c1.
:::

::: position fen="r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 w - - 6 9" cases="g1,g2,h2" eval="="
**Pourquoi c'est différent quand les roques sont du même côté.** Voici un Dragon classique : les deux rois sont en g1 et g8. Si les Blancs poussaient ici h4 et h5 contre le roi noir, ils dégarniraient du même coup leur propre roi, car les pions g2 et h2 forment son [[bouclier-de-pions|bouclier de pions]]. Une colonne ouverte vers g8 serait aussi une colonne ouverte vers g1. Les deux camps jouent donc plutôt au centre et à l'aile dame, et Stockfish juge la position égale. Avec les roques opposés, ce frein disparaît : les pions qui attaquent ne sont pas ceux qui protègent.
:::

::: position fen="2rq1rk1/pp1bppbp/3p1np1/4n3/3NP2P/1BN1BP2/PPPQ2P1/2KR3R b - - 0 12" cases="g6" fleches="h4h5"
**Comment (1) : viser un crochet.** Une tempête de pions sert à **ouvrir des colonnes** vers le roi adverse. Pour cela, il faut qu'un pion attaquant puisse toucher un pion du roque. Ici, le pion noir g6 est une cible idéale : on l'appelle un [[crochet]]. Les Blancs menacent h5. Si les Noirs laissent faire, hxg6 suivra, et après la reprise …hxg6, la colonne *h* sera ouverte devant la tour h1. Si les pions noirs étaient restés en g7 et h7, le pion blanc n'aurait rien à mordre : arrivé en h6, il serait contourné par …g6, et la colonne resterait fermée.
:::

::: position fen="r2q1rk1/3nbppp/p2pbn2/4p1P1/1p2P3/1NN1BP2/PPPQ3P/2KR1B1R w - - 0 13" cases="f6,c3" fleches="g4g5,b5b4"
**Comment (2) : chasser les défenseurs, avec un temps.** Dans cette Najdorf, les deux tempêtes viennent de frapper. Le pion g5 attaque le cavalier f6, qui gardait le roi noir et la case d5 ; le pion b4 attaque le cavalier c3, qui couvrait l'aile dame et gardait lui aussi la case d5. Chaque pion qui avance oblige une pièce à reculer : l'attaquant gagne des temps, le défenseur en perd. Dans une course, un temps vaut souvent plus qu'un pion.
:::

::: position fen="3q1rk1/pp1bppbp/3p1np1/8/2rNP1P1/2N1BP2/PPPQ4/2KR3R w - - 1 16" cases="h1,h7" fleches="e3h6" eval="+="
**Comment (3) : ouvrir, quitte à payer.** Ici, les Blancs ont donné leur pion h pour ouvrir la colonne *h* : le matériel n'est plus égal, ils ont un pion de moins. Mais la tour h1 regarde maintenant jusqu'en h7, et le fou e3 peut venir en h6 pour échanger le fou g7, le meilleur défenseur du roi noir. Stockfish préfère les Blancs, malgré le pion de moins. Avec les roques opposés, on compte en temps et en lignes ouvertes, pas seulement en pions.
:::

::: position fen="r1bq1rk1/pp2ppbp/2n2np1/3p4/3NP3/2N1BP2/PPPQ2PP/2KR1B1R w - - 0 10" cases="d5,e4" fleches="d6d5" eval="+="
**Quand ça ne marche pas : le centre.** Une attaque sur une aile prend du temps. Si l'adversaire peut ouvrir le centre, ses pièces arrivent plus vite que les pions. Ici, les Blancs viennent de faire le grand roque, et les Noirs ont aussitôt frappé par …d5, avant même que la tempête blanche ait commencé. Le pion e4 est attaqué, les lignes s'ouvrent au milieu, et l'attaque blanche doit attendre : les Blancs gardent un léger avantage, mais c'est d'abord au centre qu'ils doivent répondre. Retiens la règle : on répond souvent à une attaque sur l'aile par une contre-attaque au centre.
:::

::: qcm reponse="a" fen="2rq1rk1/pp1bppbp/3p1np1/4n3/3NP3/1BN1BP2/PPPQ2PP/2KR3R w - - 9 12"
Pourquoi les Blancs peuvent-ils pousser leurs pions g et h dans cette position ?
- [a] Parce que leur roi est en c1 : ces pions ne le protègent pas
- [b] Parce que les pions g et h avancent plus vite que les autres pions
- [c] Parce que le roi noir n'a pas de bouclier de pions
> Avec les roques opposés, les pions qui attaquent ne sont pas ceux qui protègent ton propre roi.
:::

# Démonstration

::: ligne fen="r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/R3KB1R w KQ - 3 9" coups="f1c4 c8d7 h2h4 a8c8 c4b3 c6e5 e1c1 e5c4 b3c4 c8c4 h4h5 f6h5 g2g4 h5f6 e3h6 f6e4"
**Une course dans l'attaque yougoslave.** Une ligne d'école, très étudiée. Avance coup par coup et compte les temps de chaque camp.
- Le fou vient sur la diagonale a2-g8, d'où il vise d5 et f7.
- Les Noirs développent leur fou et libèrent la case c8 pour la tour.
- La tempête commence avant même le roque : le pion h marche vers g6, le crochet.
- La tour s'installe sur la colonne *c*, celle qui mènera au roi blanc.
- Le fou se range en b3, hors de la colonne *c* : dès que le cavalier c6 bougera, la tour c8 la verra jusqu'au cavalier c3.
- Le cavalier part vers c4, une case de la colonne *c*.
- Le grand roque : les rois sont maintenant sur des ailes opposées.
- Le cavalier attaque la dame d2 et le fou e3.
- Les Blancs échangent leur fou contre ce cavalier gênant.
- La tour reprend et s'installe en c4, sur la colonne qui mène au roi blanc.
- Le pion touche le crochet g6 : les Blancs offrent leur pion h pour ouvrir la colonne.
- Les Noirs acceptent. Un pion de plus, mais leur cavalier a quitté f6, sa case de défense.
- Le pion g chasse le cavalier, avec un temps.
- Le cavalier revient défendre le roi.
- Le fou propose l'échange du fou g7, le gardien des cases noires autour du roi.
- Les Noirs ne se défendent pas : ils contre-attaquent au centre. Le cavalier prend le pion e4 et attaque la dame d2 et le cavalier c3. C'est de loin leur meilleur coup.
:::

::: position fen="3q1rk1/pp1bppbp/3p2pB/8/2rNn1P1/2N2P2/PPPQ4/2KR3R w - - 0 17" cases="h1,e4" eval="="
**Le bilan.** Les Noirs ont deux pions de plus. Les Blancs ont la colonne *h* ouverte et le fou h6 prêt à échanger le fou g7 ; les Noirs ont la colonne *c* et un cavalier actif au centre. Stockfish juge la position égale. Aucun des deux camps n'a défendu : chacun a attaqué, et les temps se compensent exactement. C'est le visage typique des roques opposés.
:::

::: qcm reponse="b" fen="3q1rk1/pp1bppbp/3p2pB/8/2rNn1P1/2N2P2/PPPQ4/2KR3R w - - 0 17"
Pourquoi les Blancs ont-ils donné leur pion h dans cette ligne ?
- [a] Pour attirer la dame noire loin du roi
- [b] Pour ouvrir la colonne h vers le roi noir
- [c] Parce qu'il était perdu de toute façon, attaqué par le cavalier
> Avec les roques opposés, une colonne ouverte vers le roi adverse vaut bien un pion.
:::

# Exercices

::: coup fen="3q1rk1/pp1bppbp/3p1np1/8/2rNP2P/2N1BP2/PPPQ2P1/2KR3R w - - 0 14" solution="h4h5" moteur="plan"
Les rois sont roqués de part et d'autre. Avance ton pion h contre le crochet g6.
> Indice : le pion h touchera g6 depuis h5.
:::

::: coup fen="r2q1rk1/1p1nbppp/p2pbn2/4p3/4P1P1/1NN1BP2/PPPQ3P/2KR1B1R b - - 0 11" solution="b7b5" moteur="plan"
Tu as les Noirs. Les Blancs ont lancé leur pion g. Lance ta propre tempête vers le roi blanc : pousse ton pion b de deux cases.
> Indice : en b5, puis en b4, il viendra chasser le cavalier c3.
:::

::: coup fen="2rq1rk1/pp1bppbp/3p1np1/4n3/3NP3/1BN1BP2/PPPQ2PP/2KR3R w - - 9 12" solution="c1b1" moteur="plan"
Avant de lancer tes pions, mets ton roi un peu plus à l'abri : écarte-le de la colonne c, où guette la tour c8.
> Indice : un seul pas de côté suffit.
:::

::: qcm reponse="d"
Qu'est-ce qu'un crochet, dans une attaque de pions ?
- [a] Une pièce qui revient défendre son roi
- [b] Un coup de roi qui s'écarte d'une colonne
- [c] Un pion qui protège deux pièces à la fois
- [d] Un pion avancé du roque adverse, que tes pions peuvent toucher pour ouvrir une colonne
> Le pion g6 du Dragon est le crochet classique : h4-h5 vient le toucher.
:::

::: qcm reponse="b"
Dans une course de roques opposés, que vaut souvent un temps ?
- [a] Rien : seul le matériel compte
- [b] Plus qu'un pion
- [c] Exactement un pion, ni plus ni moins, dans toutes les positions
> Celui qui ouvre le premier les lignes vers le roi adverse gagne souvent la course, même avec un pion de moins.
:::

# Pièges

::: position fen="5rk1/p1qbppbp/3p1np1/1p5P/2rNP1P1/2N1BP2/PPPQ4/2KR3R w - - 1 16" cases="c3,b2" fleches="b2b3" eval="+="
**Chasser la tour en affaiblissant son roi.** Les Blancs sont mieux : leur tempête est en route. La tour noire c4 les agace, et b3 la chasserait. Mais regarde ce que fait ce coup : le pion b2 quitte le roi, et il ne protège plus le cavalier c3. Derrière la tour c4, la dame c7 vise aussi c3. Avec les roques opposés, chaque pion qui bouge devant ton roi devient un crochet pour l'adversaire, ou laisse une pièce sans défense.
:::

::: position fen="5rk1/p1qbppbp/3p1np1/1p5P/2rNP1P1/1PN1BP2/P1PQ4/2KR3R b - - 0 16" cases="c3" fleches="c4c3" eval="-+"
**Ce qui se passe.** Les Blancs ont joué b3. La tour prend le cavalier c3, et si la dame reprend, la dame c7 prend à son tour. Stockfish juge les Noirs gagnants. Le pion b croyait chasser la tour ; il lui a montré le chemin du cavalier.
:::

::: coup fen="5rk1/p1qbppbp/3p1np1/1p5P/2rNP1P1/1PN1BP2/P1PQ4/2KR3R b - - 0 16" solution="c4c3"
Tu as les Noirs. Les Blancs ont poussé b3 contre ta tour. Gagne du matériel.
> Indice : quel pion protégeait le cavalier c3 ?
:::

# Limites

::: position fen="r1bq1rk1/pp2ppbp/2n2np1/3p4/3NP3/2N1BP2/PPPQ2PP/2KR1B1R w - - 0 10" depart="r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/R3KB1R w Q - 0 9" avant="e1c1 d6d5" cases="d5,e4"
**Une course se joue aussi au centre.** Reprends la position où les Noirs ont frappé par …d5 juste après le grand roque. Les Blancs n'ont encore poussé aucun pion à l'aile roi : leur attaque est loin. Les Noirs, eux, ouvrent déjà des lignes au centre, où leurs pièces sont prêtes. Une tempête de pions est lente ; une rupture au centre est immédiate. Avant de lancer tes pions, demande-toi toujours si le centre est assez solide pour attendre.
:::

::: position fen="2rq1rk1/pp1bppbp/3p1np1/4n3/3NP2P/1BN1BP2/PPPQ2P1/2KR3R b - - 0 12" suite="h7h5" cases="h5" fleches="h7h5"
**Le défenseur peut freiner.** Face à h4, les Noirs peuvent répondre …h5 : le pion blanc h4 est bloqué, et il ne peut plus toucher g6. L'attaque blanche devra trouver un autre chemin, par exemple g4 pour toucher le nouveau pion h5. Freiner a un prix, cependant : le pion h5 devient à son tour un crochet. Une tempête ne gagne pas d'office ; elle se calcule.
:::

::: qcm reponse="c"
Avec les roques opposés, quelle est souvent la meilleure réponse à une attaque de pions sur ton roi ?
- [a] Mettre toutes tes pièces en défense devant ton roi, et attendre que l'orage passe
- [b] Échanger tout de suite les dames, quelle que soit la position
- [c] Contre-attaquer, au centre ou sur l'autre aile
> Défendre passivement donne du temps à l'adversaire ; une contre-attaque l'oblige à défendre à son tour.
:::

# Évaluation

::: coup fen="3q1rk1/pp1bppb1/3p1npB/4n2p/2rNP2P/1BN2P2/PPPQ2P1/2KR3R w - - 2 14" solution="h6g7"
La tour noire c4 est attaquée par ton fou b3, mais la prendre tout de suite ne donne rien de bon. Trouve l'ordre de coups qui gagne du matériel.
> Indice : échange d'abord le fou g7, le défenseur du roi noir ; ensuite seulement, la tour.
:::

::: coup fen="2rq1rk1/1p1bpp2/3p1npQ/p3n2p/3NP2P/1BN2P2/PPP3P1/1K1R3R b - - 1 15" solution="c8c3"
Tu as les Noirs. Le roi blanc est en b1, derrière ses pions a2, b2 et c2. Ouvre son bouclier de pions par un sacrifice.
> Indice : la tour c8 peut se donner pour le cavalier c3.
:::

::: coup fen="3q1rk1/pp1bppbp/3p1np1/6B1/2rNP3/2N2P1P/PPPQ2P1/1K1R3R b - - 1 14" solution="f6e4"
Tu as les Noirs. Le fou blanc a quitté e3 pour g5. Frappe au centre.
> Indice : le cavalier d4 a perdu un défenseur, et derrière ton cavalier f6, le fou g7 le vise.
:::

::: coup fen="3q1rk1/pp1bppbp/3p1np1/8/2rNP3/2N1BP2/PPPQ2PP/1K1R3R w - - 0 14" solution="g2g4" moteur="plan"
Tu as échangé ton fou b3 contre le cavalier noir. Ton roi est à l'abri en b1. Lance ta tempête : pousse ton pion g de deux cases.
:::

::: qcm reponse="b"
Pourquoi les roques opposés mènent-ils souvent à des courses ?
- [a] Parce que les deux rois sont toujours plus faibles qu'avec un roque du même côté
- [b] Chaque camp peut lancer ses pions vers le roi adverse sans dégarnir le sien
- [c] Parce que les dames sont souvent échangées
> Les pions qui attaquent ne sont pas ceux qui protègent : chacun peut foncer, et le plus rapide l'emporte.
:::

::: qcm reponse="a"
Dans le Dragon, pourquoi les Blancs cherchent-ils à échanger le fou g7 par Fh6 ?
- [a] C'est le meilleur défenseur du roi noir, et il vise aussi le roi blanc par la grande diagonale
- [b] Pour gagner un pion
- [c] Pour ouvrir la colonne c
> Le fou g7 garde les cases noires autour du roi noir, et il regarde b2 de loin. Sans lui, le roi noir est bien moins à l'abri.
:::

::: qcm reponse="d"
Les Noirs ont joué …h5 pour arrêter le pion h4 blanc. Quel est l'inconvénient de ce coup ?
- [a] Il bloque le fou g7
- [b] Il met le roi noir en échec
- [c] Il perd un pion tout de suite, sans aucune compensation pour les Noirs
- [d] Le pion h5 devient un nouveau crochet, que g4 peut venir toucher
> Freiner une tempête a un prix : un pion avancé du roque est une cible.
:::

::: qcm reponse="c"
Tu as lancé ta tempête à l'aile roi, mais l'adversaire ouvre le centre. Que se passe-t-il le plus souvent ?
- [a] Rien : une attaque de pions est toujours plus rapide qu'une ouverture du centre
- [b] Ton attaque gagne plus vite, car le roi adverse est distrait
- [c] Ses pièces arrivent par le centre plus vite que tes pions sur l'aile
> Les pions sont lents ; une rupture au centre ouvre des lignes en un coup.
:::

# À retenir

::: position fen="2rq1rk1/pp1bppbp/3p1np1/4n3/3NP3/1BN1BP2/PPPQ2PP/2KR3R w - - 9 12" fleches="h2h4,b7b5"
**Les roques opposés.** Les rois sont sur des ailes différentes : chaque camp peut lancer ses pions contre le roi adverse sans dégarnir le sien. La partie devient une course.
:::

::: position fen="2rq1rk1/pp1bppbp/3p1np1/4n3/3NP2P/1BN1BP2/PPPQ2P1/2KR3R b - - 0 12" cases="g6" fleches="h4h5"
**Le crochet.** Un pion avancé du roque adverse (ici g6) donne une cible aux pions attaquants : h4-h5 le touche pour ouvrir la colonne h.
:::

::: position fen="r2q1rk1/3nbppp/p2pbn2/4p1P1/1p2P3/1NN1BP2/PPPQ3P/2KR1B1R w - - 0 13" fleches="g4g5,b5b4"
**Le temps avant tout.** Chaque pion qui chasse un défenseur gagne un temps. On compte en temps et en lignes ouvertes, et un pion se donne volontiers pour ouvrir une colonne.
:::

::: position fen="r1bq1rk1/pp2ppbp/2n2np1/3p4/3NP3/2N1BP2/PPPQ2PP/2KR1B1R w - - 0 10" fleches="d6d5"
**Le centre d'abord.** Une attaque sur l'aile se combat par une contre-attaque au centre. Avant de lancer tes pions, vérifie que le centre est solide.
:::

# Bonus

::: coup fen="r2qnrk1/3nbppp/p2pb3/4p1P1/Pp2P3/1N2BP2/1PPQN2P/2KR1B1R b - a3 0 14" solution="b4a3"
Tu as les Noirs. Les Blancs ont poussé a4 pour bloquer ton pion b. Ouvre quand même des lignes vers leur roi.
> Indice : un pion qui vient de faire un double pas à côté du tien peut être pris en passant.
:::

::: coup fen="r2qnrk1/3nbppp/3pb3/4pPP1/pp1NP3/1N2B3/PPPQ3P/2KR1B1R b - - 1 16" solution="a4b3"
Tu as les Noirs. Ton pion a4 touche le cavalier b3. Ouvre une colonne vers le roi blanc.
:::

::: coup fen="2rq1rk1/pp1bppb1/3p1np1/4n2p/3NP2P/1BN1BP2/PPPQ2P1/2KR3R w - - 0 13" solution="e3h6" moteur="plan"
Les Noirs ont freiné ton pion h par …h5. Propose l'échange de leur fou g7, le meilleur défenseur de leur roi.
:::

::: coup fen="r2q1rk1/1p1nbppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R w - - 5 11" solution="g2g4" moteur="plan"
Les rois sont roqués de part et d'autre. Lance ta tempête : pousse ton pion g de deux cases, vers le cavalier f6.
:::

::: coup fen="2r2rk1/1p1bpp2/1q1p1np1/p3n2p/3NP2P/1B3P2/PPPQN1P1/2KR3R b - - 3 16" solution="a5a4"
Tu as les Noirs. Un seul pas de ta tempête suffit à enfermer une pièce blanche. Gagne-la.
> Indice : après …a4, compte les cases du fou b3.
:::

::: coup fen="2r2rk1/1p1bpp2/1q1p1np1/p3n2p/3NP2P/1BN2P2/PPPQ2P1/2KR1R2 b - - 3 16" solution="c8c3"
Tu as les Noirs. Ouvre le roi blanc par un sacrifice de qualité.
> Indice : après bxc3, le roi blanc n'a plus d'abri.
:::

::: qcm reponse="c"
Quel nom porte l'attaque des Blancs contre le Dragon, avec f3, Dd2 et le grand roque ?
- [a] L'attaque Marshall
- [b] Le gambit Evans
- [c] L'attaque yougoslave
> L'attaque yougoslave : grand roque, puis h4-h5 contre le crochet g6.
:::

::: qcm reponse="a"
Avec les roques opposés, pourquoi le pion b2 blanc doit-il rester en place, si possible ?
- [a] Il fait partie du bouclier du roi blanc, et il protège c3
- [b] Parce qu'un pion b ne peut jamais avancer de deux cases après le roque
- [c] Parce qu'il empêche le roque noir
> Chaque pion qui bouge devant ton roi devient un crochet, ou laisse une pièce sans défense.
:::

::: qcm reponse="d"
Dans le Dragon, sur quelle colonne les Noirs attaquent-ils souvent le roi blanc roqué en c1 ?
- [a] La colonne h
- [b] La colonne e
- [c] La colonne g, en sacrifiant leur fou de cases noires pour l'ouvrir
- [d] La colonne c, à moitié ouverte pour eux
> Les Noirs n'ont plus de pion c : leurs tours s'installent sur la colonne c, qui mène tout droit en c1.
:::

::: qcm reponse="b"
Pourquoi le sacrifice de qualité …Txc3 est-il si fréquent dans le Dragon ?
- [a] Parce qu'une tour vaut moins qu'un cavalier en milieu de partie
- [b] Après bxc3, les pions blancs devant le roi sont brisés, et le cavalier c3 ne défend plus e4 ni d5
- [c] Parce qu'il force toujours le mat
> Une tour contre un cavalier, mais un roi blanc sans abri et un centre affaibli : souvent une bonne affaire.
:::

::: qcm reponse="a"
Ton adversaire a roqué du même côté que toi. Peux-tu lancer tes pions g et h contre son roi aussi librement qu'avec les roques opposés ?
- [a] Non : ces pions sont aussi le bouclier de ton propre roi
- [b] Oui, c'est exactement la même chose
- [c] Oui, mais seulement avec les Noirs, qui ont un temps de retard et rien à perdre
> Du même côté, une colonne ouverte vers son roi l'est aussi vers le tien.
:::

::: qcm reponse="c"
Dans une course de roques opposés, tu as le choix entre défendre ton roi et ouvrir une colonne vers le sien. Que fais-tu d'abord ?
- [a] Je défends toujours d'abord, quoi qu'il arrive sur l'échiquier
- [b] J'échange les dames
- [c] Je compte : qui arrive le premier ? Si mon attaque est plus rapide, j'attaque
> Une course se compte en temps. Défendre sans nécessité, c'est offrir un temps à l'adversaire.
:::
