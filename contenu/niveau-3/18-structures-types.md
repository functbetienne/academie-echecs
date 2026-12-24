---
id: n3-structures-types
titre: Les structures types
ordre: 18
---
# Histoire

Les voyageurs d'autrefois reconnaissaient une ville à la forme de ses remparts, bien avant d'en voir les habitants. Les joueurs d'échecs font de même : un coup d'œil sur les pions, et ils savent déjà où ils sont, et ce qu'il faut y faire. Certaines de ces silhouettes reviennent si souvent qu'on leur a donné des noms, comme à de vieilles cités.

::: position fen="r1bqr1k1/pp2bppp/2p2nn1/3p2B1/1P1P4/2NBPN2/P1Q2PPP/1R3RK1 b - - 0 12" cases="c6,d5,d4,e3"
La première porte le nom de **Carlsbad**, aujourd'hui Karlovy Vary, ville thermale de Bohême où se tinrent de grands tournois au début du XXᵉ siècle. On la rencontre dans la variante d'échange du gambit dame : pions blancs d4 et e3, pions noirs c6 et d5. Ses remparts n'ont presque pas changé depuis : les Blancs poussent toujours leur pion b, comme ici, pour aller ébranler le pion c6.
:::

::: position fen="r2q1rk1/pp1bppbp/3p1np1/8/2PBP3/2N5/PP2BPPP/R2Q1RK1 w - - 1 11" cases="c4,e4,d5"
La deuxième honore le Hongrois **Géza Maróczy** (1870-1951), l'un des meilleurs joueurs de son temps. Contre la sicilienne, deux pions blancs en c4 et e4 serrent le centre comme les mâchoires d'un étau : c'est l'**étau Maróczy**. La troisième, plus jeune, n'a pas de nom de joueur mais un nom d'animal : le **hérisson**, devenu à la mode vers les années 1970. Ses pions se roulent en boule sur la sixième rangée, et ses piquants attendent qu'on s'y frotte.
:::

::: qcm reponse="b"
D'où vient le nom de la structure de Carlsbad ?
- [a] D'un joueur tchèque qui l'aurait inventée au XIXᵉ siècle, avant de la jouer dans tous ses tournois
- [b] D'une ville thermale de Bohême, où se tinrent de grands tournois
- [c] D'un animal qui se roule en boule
:::

# Théorie

::: position fen="r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 b - - 9 11" cases="b2,c6" fleches="b2b4,f6e4"
**Carlsbad : quoi et pourquoi.** Les Blancs ont un pion d4 et un pion e3, les Noirs un pion c6 et un pion d5. La colonne *c* est à moitié ouverte pour les Blancs, la colonne *e* pour les Noirs. À l'aile dame, les Blancs n'ont que deux pions (a2, b2) contre trois (a7, b7, c6) : c'est pourtant eux qui y attaquent. **Comment** : l'[[attaque-de-minorite|attaque de minorité]], b4 puis b5, pour échanger le pion b contre le pion c6 et laisser aux Noirs un pion faible. Les Noirs, eux, jouent à l'aile roi et au centre : le cavalier f6 vise la case e4, d'où il gênera tout le camp blanc.
:::

::: position fen="2r1r1k1/3b1ppp/2pq1n2/3p4/3P4/3BPN2/2Q2PPP/1RR3K1 w - - 0 20" cases="c6,c5" eval="+="
**Ce que l'attaque de minorité laisse derrière elle.** Les pions a et b ont été échangés. Il reste un pion noir en c6, derrière d5 : aucun pion ne peut plus le protéger, et s'il avance en c5, le pion d4 le prend. C'est un [[pion-arriere|pion arriéré]] sur une colonne à moitié ouverte, avec devant lui un [[trou]] en c5. La dame c2 l'attaque déjà, et la case c5 attend un cavalier blanc. Le matériel est égal ; Stockfish préfère les Blancs.
:::

::: position fen="r2q1rk1/pp1bppbp/3p1np1/8/2PBP3/2N5/PP2BPPP/R2Q1RK1 w - - 1 11" cases="d5,b5" fleches="c4d5,e4d5" eval="+="
**L'étau Maróczy.** Les pions c4 et e4 contrôlent d5 : la case est trois fois aux mains des Blancs (c4, e4, Cc3) et une fois seulement à celles des Noirs (Cf6). Les ruptures habituelles des Noirs, …d5 et …b5, sont donc très difficiles. **Pourquoi c'est fort** : les Blancs ont de l'[[espace]], et leurs pièces jouent derrière les pions. **Comment le jouer** : avec les Blancs, garder l'étau (f3, b3, une tour en c1) et ne rien précipiter. Avec les Noirs, jouer avec les pièces : …a5 et un cavalier en c5, le fou en c6 sur la grande diagonale, et préparer patiemment une rupture. Le matériel est égal ; Stockfish préfère un peu les Blancs.
:::

::: position fen="r4rk1/1bqnbppp/pp1ppn2/8/2PQP3/1PN2NP1/PB3PBP/R2R2K1 w - - 3 13" cases="a6,b6,d6,e6" fleches="b6b5,d6d5" eval="="
**Le hérisson.** Les Noirs ont mis leurs pions sur a6, b6, d6 et e6, et leurs pièces derrière eux. Ils ont moins d'espace, mais leur position n'a pas de [[trou]] : de a5 à f5, chaque case est tenue par un pion. **Comment le jouer** avec les Noirs : attendre, regrouper les pièces, puis frapper par une [[rupture]], …b5 ou …d5, au moment où elle est assez soutenue. Avec les Blancs : empêcher ces ruptures, et chercher à l'aile roi. Stockfish juge la position égale.
:::

::: position fen="r1bq1rk1/pp2bppp/2n1p3/3n4/3P4/P1NB1N2/1P3PPP/R1BQ1RK1 b - - 0 10" cases="d4,d5"
**Les structures que tu connais déjà.** Reconnais-tu celle-ci ? C'est le pion dame isolé. Pose-lui les trois questions qui valent pour toutes. Où est la faiblesse ? En d4, un pion qu'aucun autre pion ne peut protéger. Quelle rupture est possible ? d5, que le cavalier noir empêche pour l'instant. Où chaque camp joue-t-il ? Les Blancs vers le roi noir, avec leurs pièces ; les Noirs contre le pion d4. Les pions pendants, les pions doublés, le pion arriéré de la sicilienne, les chaînes et les majorités sont aussi des structures types : les modules précédents ont répondu pour elles, et ce module en ajoute trois à ta carte.
:::

::: qcm reponse="c" fen="r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 b - - 9 11"
Dans la structure de Carlsbad, quel est le plan habituel des Blancs à l'aile dame ?
- [a] Pousser le pion e jusqu'en e5, pour bloquer le centre et attaquer le roi
- [b] Roquer à l'aile dame et pousser les pions devant leur roi
- [c] L'attaque de minorité : b4 puis b5, contre le pion c6
> Deux pions contre trois, et pourtant ce sont eux qui attaquent : le but est de laisser un pion noir faible en c6.
:::

# Démonstration

::: ligne fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" coups="e2e4 c7c5 g1f3 b8c6 d2d4 c5d4 f3d4 g7g6 c2c4 f8g7 c1e3 g8f6 b1c3 e8g8 f1e2 d7d6 e1g1 c6d4 e3d4 c8d7" camp="noirs"
**Comment naît l'étau.** Une ligne de la sicilienne dragon accéléré. Avance coup par coup.
- Le pion prend le centre.
- La sicilienne.
- Le cavalier se développe.
- Le cavalier noir surveille d4.
- Les Blancs ouvrent le centre.
- Les Noirs prennent : leur pion c a disparu.
- Le cavalier reprend.
- Les Noirs préparent le fianchetto.
- L'étau : le pion c4 rejoint e4, et les deux pions tiennent d5.
- Le fou va en fianchetto, sur la grande diagonale.
- Le fou se développe et protège le cavalier d4.
- Le cavalier se développe.
- Le cavalier c3 ajoute un gardien de d5.
- Le roi noir se met à l'abri.
- Le fou se développe.
- Les Noirs posent leur pion en d6 : ils ne pousseront pas …d5 avant longtemps.
- Le roi blanc se met à l'abri.
- Les Noirs échangent un cavalier : avec moins d'espace, chaque échange leur donne de l'air.
- Le fou reprend, au centre.
- Le fou se développe, prêt à venir en c6.
:::

::: qcm reponse="a" fen="r2q1rk1/pp1bppbp/3p1np1/8/2PBP3/2N5/PP2BPPP/R2Q1RK1 w - - 1 11"
Pourquoi les Noirs ont-ils échangé un cavalier dans cette ligne ?
- [a] Avec moins d'espace, chaque échange donne plus de cases aux pièces qui restent
- [b] Pour ouvrir la colonne c à la dame blanche
- [c] Pour gagner un pion
> Dans une position à l'étroit, échanger soulage : les pièces restantes respirent.
:::

# Exercices

::: coup fen="r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/R4RK1 w - - 8 11" solution="a1b1|f1b1" moteur="plan"
Prépare l'attaque de minorité : place une tour sur la colonne b, derrière ton pion.
:::

::: coup fen="r2q1rk1/pp1bppbp/3p1np1/8/2PBP3/2N5/PP2BPPP/R2Q1RK1 b - - 1 11" solution="a7a5" moteur="plan"
Tu as les Noirs, face à l'étau Maróczy. Avance ton pion a de deux cases : il empêche b4 et prépare une case en c5 pour un cavalier.
:::

::: coup fen="r3r1k1/1bqnbppp/pp1ppn2/8/2P1P3/1PN1Q1P1/PB1N1PBP/R2R2K1 b - - 6 14" solution="a8c8" moteur="plan"
Tu as les Noirs, dans un hérisson. Améliore ta position sans rien précipiter : place ta tour a8 sur la colonne c, face au pion c4.
:::

::: qcm reponse="d"
Dans l'étau Maróczy, quelle case les pions blancs c4 et e4 contrôlent-ils ensemble ?
- [a] c5
- [b] e5
- [c] d4
- [d] d5
> Le pion c4 contrôle b5 et d5, le pion e4 contrôle d5 et f5 : d5 est tenue deux fois par des pions.
:::

::: qcm reponse="b"
Dans le hérisson, quelles sont les deux ruptures que préparent les Noirs ?
- [a] …f5 et …g5
- [b] …b5 et …d5
- [c] …a5 et …h5
> Les pions b6 et d6 sont les deux piquants qui peuvent jaillir, quand les pièces les soutiennent.
:::

# Pièges

::: position fen="r4rk1/1bqnbppp/pp1ppn2/8/2PQP3/1PN3P1/PB1N1PBP/R2R2K1 b - - 4 13" cases="d5" fleches="d6d5" eval="="
**La rupture trop tôt.** Tu as les Noirs, dans un hérisson. …d5 te démange. Compte d'abord : la case d5 serait attaquée par quatre pièces blanches (pions c4 et e4, cavalier c3, dame d4) et défendue par trois noires (pion e6, cavalier f6, fou b7). Stockfish juge la position égale, mais seulement si tu attends. Un hérisson qui sort ses piquants trop tôt se retrouve sur le dos.
:::

::: position fen="r4rk1/1bqnbppp/pp2pn2/3p4/2PQP3/1PN3P1/PB1N1PBP/R2R2K1 w - - 0 14" cases="d5" fleches="e4d5" eval="+-"
**Ce qui se passe.** Les Noirs ont poussé …d5. Les Blancs prennent avec le bon pion, et les Noirs ne peuvent plus tenir le centre : Stockfish juge les Blancs gagnants. Remercie le pion d6 pour son enthousiasme : il a ouvert le jeu, mais pour l'adversaire.
:::

::: coup fen="r4rk1/1bqnbppp/pp2pn2/3p4/2PQP3/1PN3P1/PB1N1PBP/R2R2K1 w - - 0 14" solution="e4d5"
Les Noirs ont joué …d5 trop tôt. Prends en d5 avec le pion qui gagne.
> Indice : prends avec le pion e ; le pion c4 continue de tenir b5.
:::

# Limites

::: position fen="r1bqr1k1/pp2bppp/2p2nn1/3p2B1/1P1P4/2NBPN2/P1Q2PPP/1R3RK1 b - - 0 12" cases="e4" fleches="f6e4" eval="="
**Une attaque de minorité n'est pas gagnante d'avance.** Les Blancs ont lancé b4. Mais pendant qu'ils poussent à l'aile dame, les Noirs ont leur propre jeu : le cavalier f6 peut sauter en e4, les cavaliers visent l'aile roi. Stockfish juge la position égale. La structure dit où jouer ; elle ne dit pas qui sera le plus rapide.
:::

::: position fen="rq2r1k1/1b1nbppp/pp1ppn2/8/P1PQP3/1PN3P1/1B1N1PBP/R2R2K1 w - - 1 15" cases="b5,d5" eval="="
**Moins d'espace n'est pas moins bien.** Dans ce hérisson, les Blancs ont plus d'espace, et le pion a4 a même rendu …b5 plus difficile. Le pion d6 ne peut compter que sur ses pièces, mais elles le gardent bien, et la position n'a pas de trou : Stockfish la juge égale. Une structure resserrée mais sans trou se défend bien ; c'est à celui qui a l'espace de prouver qu'il en fait quelque chose.
:::

::: qcm reponse="a"
Une structure type donne-t-elle à coup sûr l'avantage à l'un des camps ?
- [a] Non : elle indique les plans de chaque camp, mais la course et la tactique décident
- [b] Oui : celui qui a le plus d'espace gagne toujours
- [c] Oui : celui qui attaque à l'aile dame gagne toujours
> Carlsbad, Maróczy et hérisson sont joués au plus haut niveau des deux côtés.
:::

# Évaluation

::: coup fen="r2q1rk1/1p1bppbp/3p1np1/p7/2PBPQ2/2N5/PP2BPPP/R4RK1 b - - 1 12" solution="e7e5"
Tu as les Noirs, face à l'étau Maróczy. La dame blanche vient d'aller en f4. Gagne du matériel.
> Indice : un pion peut attaquer deux pièces à la fois.
:::

::: coup fen="r1bqr1k1/1p3ppp/p1pb1nn1/3p2B1/PP1P4/2NBP3/2Q2PPP/1R2NRK1 b - - 2 14" solution="d6h2"
Tu as les Noirs, dans une structure de Carlsbad. Le cavalier blanc a quitté f3 pour e1. Gagne du matériel.
> Indice : quel pion le cavalier f3 défendait-il ?
:::

::: coup fen="r3rbk1/1bqn1ppp/pp1ppn2/8/2P1P1P1/1PN1Q3/PB1N1PBP/R2R2K1 b - - 0 15" solution="f6g4"
Tu as les Noirs, dans un hérisson. Les Blancs ont poussé g4 pour attaquer. Gagne un pion.
:::

::: coup fen="r2q1rk1/1p2ppbp/2bp2p1/p1n5/2P1P3/1PN1BP2/P2QB1PP/1R3RK1 b - - 4 15" solution="d8b6" moteur="plan"
Tu as les Noirs, face à l'étau Maróczy. Joue avec tes pièces : place ta dame en b6, d'où elle vise le pion b3.
:::

::: qcm reponse="c"
Dans la structure de Carlsbad, après l'attaque de minorité, quelle faiblesse noire apparaît souvent ?
- [a] Des pions doublés en f7 et f6, après un échange de fou contre le cavalier f6
- [b] Un pion isolé en h7
- [c] Un pion arriéré en c6, avec un trou en c5
> Le pion c6, derrière d5, n'a plus de pion pour le protéger ; la case c5, devant lui, devient un trou.
:::

::: qcm reponse="b"
Face à l'étau Maróczy, pourquoi les Noirs échangent-ils volontiers des pièces ?
- [a] Pour ouvrir la colonne c, qui appartient aux Blancs, et y installer leur dame à la place des tours blanches
- [b] Avec moins d'espace, chaque échange donne de l'air aux pièces qui restent
- [c] Parce que les finales de l'étau sont toujours nulles
> Une position à l'étroit respire mieux avec moins de pièces.
:::

::: qcm reponse="d"
Dans le hérisson, pourquoi les Noirs ne poussent-ils pas …d5 dès qu'ils le peuvent ?
- [a] Parce qu'un pion d ne peut jamais avancer dans le hérisson
- [b] Parce que …d5 met le roi noir en échec
- [c] Parce que la règle interdit de jouer deux coups de pion de suite dans une même structure
- [d] La rupture doit être assez soutenue : sinon la case d5 tombe aux mains des Blancs
> Une rupture se compte : attaquants contre défenseurs de la case où arrive le pion.
:::

::: qcm reponse="a"
Quel point commun relie Carlsbad, l'étau Maróczy et le hérisson ?
- [a] Chacune indique où sont les faiblesses, quelles ruptures sont possibles et de quel côté jouer
- [b] Elles naissent toutes de la même ouverture
- [c] Les Blancs y ont toujours un pion isolé
> Reconnaître la structure, c'est trouver le plan avant même de calculer.
:::

# À retenir

::: position fen="r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 b - - 9 11" fleches="b2b4,f6e4"
**Carlsbad.** Pions d4-e3 contre c6-d5. Les Blancs lancent l'attaque de minorité (b4-b5) contre c6 ; les Noirs jouent au centre (…Ce4) et à l'aile roi.
:::

::: position fen="2r1r1k1/3b1ppp/2pq1n2/3p4/3P4/3BPN2/2Q2PPP/1RR3K1 w - - 0 20" cases="c6,c5"
**Le fruit de l'attaque de minorité.** Un pion arriéré en c6 sur la colonne à moitié ouverte, et un trou en c5 pour un cavalier blanc.
:::

::: position fen="r2q1rk1/pp1bppbp/3p1np1/8/2PBP3/2N5/PP2BPPP/R2Q1RK1 w - - 1 11" cases="d5"
**L'étau Maróczy.** Les pions c4 et e4 tiennent d5 : les ruptures noires sont difficiles. Les Blancs gardent l'étau ; les Noirs échangent des pièces et préparent …b5 ou …d5.
:::

::: position fen="r4rk1/1bqnbppp/pp1ppn2/8/2PQP3/1PN2NP1/PB3PBP/R2R2K1 w - - 3 13" fleches="b6b5,d6d5"
**Le hérisson.** Pions noirs sur a6, b6, d6, e6 : peu d'espace, mais aucun trou. Les Noirs attendent, puis frappent par …b5 ou …d5 quand la rupture est assez soutenue.
:::

# Bonus

::: coup fen="r1bqr1k1/1p3ppp/p1pb1nn1/3p2B1/PP1P4/2NBPN2/2Q2PPP/1R3RK1 w - - 1 14" solution="b4b5" moteur="plan"
Poursuis l'attaque de minorité : pousse ton pion b d'une case, contre le pion c6.
:::

::: coup fen="r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 b - - 9 11" solution="f6e4" moteur="plan"
Tu as les Noirs, dans une structure de Carlsbad. Installe ton cavalier f6 sur la case e4.
:::

::: coup fen="r2q1rk1/pp1bppbp/3p1np1/8/2PBP3/2N5/PP2BPPP/R2Q1RK1 b - - 1 11" solution="d7c6" moteur="plan"
Tu as les Noirs. Place ton fou d7 sur la grande diagonale, en c6, face au pion e4.
:::

::: coup fen="r2q1rk1/pp1bppbp/3p1np1/8/2PBP3/2N5/PP2BPPP/R2Q1RK1 w - - 1 11" solution="f2f3" moteur="plan"
Renforce l'étau : protège ton pion e4 avec ton pion f.
:::

::: coup fen="r2q1rk1/4ppbp/2bp2p1/ppn5/2P1P3/1PN1BP2/P2QB1PP/1R3RK1 w - - 0 16" solution="c4b5"
Les Noirs ont poussé …b5 contre l'étau, sans préparation. Gagne un pion.
> Indice : prends avec le pion, pas avec le cavalier.
:::

::: coup fen="r1bqr1k1/pp2bppp/2p2nn1/3p2B1/1P1P4/2NBPN2/P1Q2PPP/1R3RK1 b - - 0 12" solution="f6e4" moteur="plan"
Tu as les Noirs. Les Blancs ont lancé b4. Réponds au centre : installe ton cavalier f6 en e4.
:::

::: qcm reponse="c"
Quel joueur a donné son nom à l'étau qui serre la sicilienne ?
- [a] Aron Nimzowitsch
- [b] Siegbert Tarrasch
- [c] Géza Maróczy
> Géza Maróczy (1870-1951), maître hongrois.
:::

::: qcm reponse="a"
Dans quelle ouverture rencontre-t-on le plus souvent la structure de Carlsbad ?
- [a] La variante d'échange du gambit dame
- [b] La partie espagnole, dans sa variante d'échange
- [c] La défense française
> Après cxd5 exd5 dans le gambit dame refusé, les pions forment la structure de Carlsbad.
:::

::: qcm reponse="b"
Dans la structure de Carlsbad, sur quelle colonne les Blancs attaquent-ils le pion c6 ?
- [a] La colonne e
- [b] La colonne c, à moitié ouverte pour eux
- [c] La colonne h
> Les Blancs n'ont plus de pion c : la colonne c est à moitié ouverte, face au pion c6.
:::

::: qcm reponse="d"
Pourquoi le hérisson a-t-il reçu ce nom ?
- [a] Parce qu'il se joue surtout contre les fous
- [b] Parce que ses pions avancent très vite
- [c] Parce qu'il est né dans une ville du même nom
- [d] Ses pions se tiennent groupés sur la sixième rangée, prêts à piquer par …b5 ou …d5
> Une boule de piquants : peu d'espace, mais aucune prise facile.
:::

::: qcm reponse="c"
Face à l'étau Maróczy, quelle case les Noirs cherchent-ils souvent pour un cavalier ?
- [a] h5, au bord, d'où il surveille f4
- [b] d5, en plein centre, sous le feu des pions c4 et e4
- [c] c5
> En c5, le cavalier vise e4 et b3 ; …a5 l'empêche d'être chassé par b4.
:::

::: qcm reponse="a"
Avec les Blancs, face au hérisson, que cherches-tu surtout ?
- [a] Empêcher les ruptures …b5 et …d5, et chercher du jeu à l'aile roi
- [b] Échanger toutes les pièces au plus vite
- [c] Pousser c5 au premier coup, quel que soit le prix, pour ouvrir la colonne c tout de suite
> Le hérisson vit de ses ruptures : sans elles, il manque d'air.
:::
