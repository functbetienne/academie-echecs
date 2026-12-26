---
id: n3-echanges
titre: Bons et mauvais échanges
ordre: 24
---
# Histoire

Au chant VI de l'*Iliade*, deux guerriers s'avancent l'un vers l'autre sous les murs de Troie : Glaucos et Diomède. Ils se découvrent des liens d'hospitalité entre leurs familles, renoncent à se battre et échangent leurs armes en signe d'amitié. Glaucos donne des armes d'or, qui valaient cent bœufs ; Diomède, des armes de bronze, qui en valaient neuf. Homère, qui n'était pas tendre, ajoute que Zeus avait ôté la raison à Glaucos ce jour-là.

::: position fen="8/1p3pk1/p1p1b1p1/P2pP2p/3P1P1P/2N3P1/1P4K1/8 w - - 0 1" cases="d5,c6,b7,a6,f7,g6,h5"
Aux échecs, on échange sans cesse : un fou contre un cavalier, une tour contre une tour. Sur le papier, chaque [[echange|échange]] est égal. Sur l'échiquier, il y a souvent un Glaucos. Dans cette position d'école, les Noirs ont échangé au fil de la partie leurs bonnes pièces, et il leur reste un fou qui se cogne contre ses propres pions, tous sur des cases blanches. Ils ont donné de l'or et gardé du bronze.
:::

::: position fen="rnbq1rk1/ppp1bpp1/4pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQ - 1 7" avant="d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8 g1f3 h7h6 g5h4"
**Emanuel Lasker**, champion du monde de 1894 à 1921, a laissé son nom à une défense du gambit dame. Après 1.d4 d5 2.c4 e6 3.Cc3 Cf6 4.Fg5 Fe7 5.e3 0-0 6.Cf3 h6 7.Fh4, les Noirs, un peu à l'étroit, jouent 7…Ce4 : le cavalier propose deux échanges de pièces mineures, et chacune qui disparaît rend un peu d'air à celles qui restent. L'échange n'est pas une façon de fuir le combat : c'est un choix, qui se calcule.
:::

::: qcm reponse="c"
Comment juge-t-on un échange ?
- [a] À la valeur des pièces échangées, et à rien d'autre
- [b] Au nombre de coups qu'il fait gagner
- [c] À ce qui reste sur l'échiquier après l'échange
:::

# Théorie

::: position fen="8/1p3pk1/p1p1b1p1/P2pP2p/3P1P1P/2N3P1/1P4K1/8 w - - 0 1" cases="e5,d4,f4,b2,g3" eval="+-"
**Quoi.** Un échange fait disparaître deux pièces de même valeur. Mais il se juge à **ce qui reste**. Ici, les pions sont égaux, et il reste un cavalier blanc contre un fou noir. Tous les pions blancs sont sur des cases noires : le fou noir, qui ne va que sur les cases blanches, ne pourra jamais les attaquer. Tous les pions noirs sont sur des cases blanches : c'est un [[mauvais-fou|mauvais fou]], qui les défend sans pouvoir passer entre eux. Le cavalier, lui, va sur les cases des deux couleurs. Stockfish juge les Blancs gagnants. Quelques échanges plus tôt, les Noirs pouvaient encore choisir quel fou garder.
:::

::: position fen="r1bqkb1r/5ppp/p1np1n2/1p2p1B1/4P3/N1N5/PPP2PPP/R2QKB1R w KQkq - 0 9" suite="g5f6 g7f6" cases="d5"
**Pourquoi.** Chaque pièce a un travail : garder une case, défendre un pion, bloquer une ligne. L'échanger, c'est aussi supprimer ce travail. Dans cette sicilienne Svechnikov, le cavalier f6 est la seule pièce noire qui garde la case d5. Les Blancs échangent leur fou g5 contre lui : après Fxf6 gxf6, plus rien ne chasse le cavalier qui viendra en d5. Un fou contre un cavalier, valeur égale ; mais la case d5 a changé de propriétaire.
:::

::: position fen="2rq1rk1/pp1bppb1/3p1np1/4n2p/3NP2P/1BN1BP2/PPPQ2P1/2KR3R w - - 0 13" suite="e3h6" cases="g7"
**Comment**, en trois questions :
1. **Quelle pièce adverse fait le plus de travail ?** Échange-la. Ici, dans ce Dragon, le fou g7 garde les cases noires autour du roi noir. Les Blancs, qui attaquent de ce côté avec leur pion h4, proposent de l'échanger par Fh6.
2. **Quelle est ma plus mauvaise pièce ?** Échange-la contre une bonne pièce adverse, jamais l'inverse.
3. **Que reste-t-il après ?** Regarde la structure de pions, les cases faibles, et la finale qui se dessine.
:::

::: position fen="rnbq1rk1/ppp1bpp1/4pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQ - 1 7" cases="c8"
**Qui gagne aux échanges ?** Dans cette défense Lasker, le fou c8 est enfermé derrière le pion e6, et les pièces noires, sans compter le roi ni les pions, ont 18 coups possibles, contre 26 aux blanches. Retiens quatre règles :
- **Le camp à l'étroit** cherche les échanges : chaque pièce qui part libère des cases pour les autres.
- **Le camp qui se défend** échange les pièces qui l'attaquent.
- **Le camp qui a du matériel en plus** échange les pièces : moins il en reste, plus son pion de plus compte.
- **Le camp qui a l'espace ou l'attaque** évite les échanges, qui lui enlèvent ses armes.
:::

::: position fen="r1bqkb1r/5p1p/p1np1p2/1p1Np3/4P3/N7/PPP2PPP/R2QKB1R b KQkq - 1 10" depart="r1bqkb1r/5ppp/p1np1n2/1p2p1B1/4P3/N1N5/PPP2PPP/R2QKB1R w KQkq - 0 9" avant="g5f6 g7f6 c3d5" cases="d5,f6,f7" eval="="
**Quand ça ne marche pas : tout échange a un prix.** Reprends la Svechnikov après Fxf6 gxf6 Cd5. Les Blancs ont leur cavalier en d5 ; mais ils ont donné leur fou de cases noires. Les Noirs ont la [[paire-de-fous|paire de fous]], des [[pions-doubles|pions doublés]] dont le premier, en f6, garde e5 et pourra attaquer e4 par …f5, et bientôt la colonne *g* pour une tour. Stockfish juge la position égale : l'échange a donné une case aux Blancs, et autre chose aux Noirs.
:::

::: qcm reponse="b" fen="rnbq1rk1/ppp1bpp1/4pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQ - 1 7"
Dans cette défense Lasker, pourquoi les Noirs cherchent-ils les échanges ?
- [a] Parce qu'ils ont un pion de plus
- [b] Parce qu'ils sont un peu à l'étroit : chaque échange libère des cases
- [c] Parce qu'ils attaquent le roi blanc et veulent gagner du temps
:::

# Démonstration

::: ligne fen="rnbq1rk1/ppp1bpp1/4pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQ - 1 7" coups="f6e4 h4e7 d8e7 c4d5 e4c3 b2c3 e6d5" camp="noirs"
**La défense Lasker, échange après échange.** Avance coup par coup.
- Le cavalier saute en e4 et propose l'échange des cavaliers ; il découvre aussi le fou e7, qui attaque le fou h4.
- Premier échange : les fous de cases noires.
- La dame reprend, et se développe du même coup.
- Les Blancs échangent un pion du centre.
- Deuxième échange : les cavaliers.
- Le pion b reprend, vers le centre.
- Le pion e reprend en d5. La case e6 est libre : le fou c8 voit enfin la diagonale c8-h3.
:::

::: position fen="rnb2rk1/ppp1qpp1/7p/3p4/3P4/2P1PN2/P4PPP/R2QKB1R w KQ - 0 11" cases="c8" fleches="c8h3" eval="="
**Le bilan.** Quatre pièces mineures ont quitté l'échiquier. Le fou c8, enfermé il y a quelques coups, a une diagonale ouverte, et les pièces noires ont de la place. Stockfish juge la position égale. Les Noirs n'ont rien gagné de concret : ils ont simplement rendu leur position plus facile à jouer.
:::

::: qcm reponse="a"
Dans la défense Lasker, quelle pièce noire profite le plus des échanges ?
- [a] Le fou c8, qui retrouve une diagonale ouverte
- [b] Le roi noir, qui pourra enfin avancer au centre et soutenir ses pions
- [c] Le pion a7, qui devient un pion passé
:::

# Exercices

::: coup fen="r1bq1rk1/1pp2ppp/p1nb1n2/1B2p3/8/P1NP1N1P/1PP2PP1/R1BQR1K1 w - - 0 11" solution="b5c6"
Le pion a6 attaque ton fou b5. Reculer ? Demande-toi plutôt quelle pièce noire fait un travail utile, et trouve le coup qui gagne du matériel.
> Indice : deux pièces noires gardent le pion e5. Que se passe-t-il s'il n'en reste qu'une ?
:::

::: coup fen="rnbq1rk1/ppp1bpp1/4pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQ - 1 7" solution="f6e4" moteur="plan"
Tu as les Noirs. Tu es un peu à l'étroit. Propose des échanges : saute avec ton cavalier f6 au centre.
:::

::: coup fen="2rq1rk1/pp1bppb1/3p1np1/4n2p/3NP2P/1BN1BP2/PPPQ2P1/2KR3R w - - 0 13" solution="e3h6" moteur="plan"
Le fou g7 garde les cases noires autour du roi noir. Propose de l'échanger : place ton fou e3 juste en face de lui.
:::

::: qcm reponse="c"
Tu attaques le roi adverse et tu as plus d'espace. Ton adversaire propose l'échange des dames. Que fais-tu, en général ?
- [a] J'accepte toujours : moins de pièces, c'est plus simple
- [b] J'accepte, puis j'échange aussi les tours
- [c] Je l'évite si je peux : mon attaque a besoin de ma dame
> Le camp qui attaque garde ses pièces ; c'est le défenseur qui gagne aux échanges.
:::

::: qcm reponse="a"
Tu peux échanger ta plus mauvaise pièce contre la meilleure pièce adverse. Qu'en penses-tu ?
- [a] C'est souvent un très bon échange
- [b] C'est toujours un mauvais échange, puisque les deux pièces ont la même valeur
- [c] Cela ne change rien
> Même valeur sur le papier ; sur l'échiquier, tu donnes du bronze et tu reçois de l'or.
:::

# Pièges

::: position fen="r1bq1rk1/pp4pp/3b1n2/3pn1B1/8/3B1N2/PP2NPPP/R2Q1RK1 w - - 0 14" fleches="g5f6" cases="e5,f3"
**L'échange qui oublie le [[coup intermédiaire]].** Les Blancs ont envie d'échanger leur fou g5 contre le cavalier f6. Ils attendent une reprise tranquille, …Dxf6. Mais avant de reprendre, les Noirs peuvent jouer autre chose : le cavalier e5 peut prendre en f3, avec échec. Avant d'échanger, regarde ce que l'adversaire peut faire **au lieu** de reprendre.
:::

::: position fen="r1bq1rk1/pp4pp/3b1B2/3pn3/8/3B1N2/PP2NPPP/R2Q1RK1 b - - 0 14" depart="r1bq1rk1/pp4pp/3b1n2/3pn1B1/8/3B1N2/PP2NPPP/R2Q1RK1 w - - 0 14" avant="g5f6" suite="e5f3 g2f3 d8f6" fleches="d8f6" eval="-+"
**Ce qui se passe.** Les Blancs ont pris en f6. …Cxf3+ ! Le cavalier e2 bouche la diagonale de la dame d1 : les Blancs ne peuvent reprendre en f3 qu'avec le pion g. Puis la dame noire reprend en f6. Le matériel est revenu à égalité, mais l'abri du roi blanc est brisé et le pion f3 est faible. Stockfish juge les Noirs gagnants. Remercie le fou g5 : il voulait un échange simple, il a offert un échec gratuit.
:::

::: coup fen="r1bq1rk1/pp4pp/3b1B2/3pn3/8/3B1N2/PP2NPPP/R2Q1RK1 b - - 0 14" solution="e5f3"
Tu as les Noirs. Les Blancs viennent de prendre ton cavalier en f6. Avant de reprendre, trouve mieux.
> Indice : un échec d'abord, la reprise ensuite.
:::

# Limites

::: position fen="3r4/4kppp/8/p7/8/4P3/5PPP/3R1K2 w - - 0 1" suite="d1d8 e7d8" fleches="d1d8" eval="="
**L'échange de trop.** Les tours se font face. Échanger paraît simple : moins de pièces, moins de soucis. Stockfish juge pourtant la position égale **tant que les tours restent**, avec Ta1, qui vient attaquer le pion a5. Après Txd8 Rxd8, il ne reste que les rois et les pions : compte cette finale avant de la jouer.
:::

::: position fen="3k4/5ppp/8/p7/8/4P3/5PPP/5K2 w - - 0 2" cases="a5" eval="-+"
**Ce qui reste.** Le pion a5 est un [[pion-passe-eloigne|pion passé éloigné]]. Le roi blanc devra courir l'arrêter ; pendant ce temps, le roi noir mangera les pions de l'aile roi. Stockfish juge les Noirs gagnants. En finale, le dernier échange décide souvent de tout : il se calcule jusqu'au bout, jamais par habitude.
:::

::: qcm reponse="b"
Avant d'échanger les dernières pièces et d'entrer dans une finale de pions, que dois-tu vérifier ?
- [a] Rien : une finale de pions est toujours nulle quand les pions sont égaux
- [b] Que cette finale n'est pas perdue : roi actif, pion passé éloigné, majorité…
- [c] Que mon roi est encore roqué, à l'abri derrière ses pions
> En finale de pions, un temps ou un pion passé éloigné décide de tout : on compte avant d'échanger.
:::

# Évaluation

::: coup fen="r2q1rk1/p3bppp/2p1b3/3p2B1/4n3/P1NB3P/1PP2PP1/R2QR1K1 w - - 1 14" solution="g5e7"
Gagne du matériel. Attention à l'ordre des échanges.
> Indice : si tu prends tout de suite en e4, le fou e7 prendra ton fou g5.
:::

::: coup fen="3r1rk1/ppp1b1p1/1nnqb2p/4Np2/1P6/P1NP2P1/3BPPBP/2RQR1K1 b - - 0 14" solution="d6e5"
Tu as les Noirs. Un cavalier blanc vient de prendre un pion en e5. Deux pièces peuvent le reprendre : trouve la bonne reprise.
> Indice : si ton cavalier reprend, seule ta dame le gardera. Un saut de cavalier blanc pourrait alors la déranger.
:::

::: coup fen="8/p7/2p2p1k/3b4/1N6/2PK1P2/P7/8 w - - 0 1" solution="b4d5"
Les pions sont à égalité, et ton roi est plus actif que le roi noir. Trouve le coup qui gagne.
> Indice : imagine l'échange, puis cherche le pion noir que ton roi attaquera dès son premier pas.
:::

::: coup fen="r3r1k1/pp2bppp/2npqn2/3Rp3/1P2P3/P1N1BN2/4QPPP/2R3K1 b - - 1 15" solution="f6e4"
Tu as les Noirs. La tour blanche d5 est attaquée deux fois et défendue deux fois. Gagne du matériel.
> Indice : enlève-lui un défenseur, et regarde si l'autre peut encore reprendre.
:::

::: qcm reponse="d"
Tu as un pion de plus en fin de partie. Que cherches-tu à échanger ?
- [a] Les pions, pour qu'il n'en reste plus
- [b] Rien du tout : on n'échange jamais quand on gagne
- [c] La pièce qui défend ton pion passé, pour l'obliger à avancer seul
- [d] Les pièces : moins il en reste, plus ton pion de plus compte
> Chaque échange de pièces rapproche une finale où le pion de plus décide. Les pions, eux, se gardent.
:::

::: qcm reponse="a"
Quel camp a le plus souvent intérêt à échanger des pièces ?
- [a] Celui qui est à l'étroit, ou qui se défend contre une attaque
- [b] Celui qui attaque le roi
- [c] Celui qui a plus d'espace, pour garder toutes ses cases et ne rien céder
> Les échanges donnent de l'air au camp à l'étroit et retirent des attaquants au camp qui attaque.
:::

::: qcm reponse="c"
Pourquoi le fou est-il mauvais dans une finale cavalier contre fou où tous ses pions sont sur des cases de sa couleur ?
- [a] Parce qu'un fou vaut toujours moins qu'un cavalier en finale
- [b] Parce qu'il ne peut plus bouger du tout
- [c] Parce qu'il se cogne contre ses pions et ne peut pas attaquer les pions adverses, placés sur l'autre couleur
> Un fou ne quitte jamais sa couleur : si les pions adverses sont sur l'autre, il ne les attaquera jamais.
:::

::: qcm reponse="b"
Les Blancs prennent ton cavalier. Avant de reprendre, que regardes-tu ?
- [a] Rien : on reprend toujours tout de suite
- [b] Si tu as un coup plus fort, comme un échec ou une prise, avant de reprendre
- [c] Si tu peux roquer
> Un coup intermédiaire, souvent un échec, peut rendre la reprise bien meilleure.
:::

# À retenir

::: position fen="8/1p3pk1/p1p1b1p1/P2pP2p/3P1P1P/2N3P1/1P4K1/8 w - - 0 1" cases="e5,d4,f4"
**Ce qui reste.** Un échange se juge à ce qui reste après lui. Garde tes bonnes pièces, échange tes mauvaises : ici, le bon cavalier blanc domine le mauvais fou noir.
:::

::: position fen="r1bqkb1r/5ppp/p1np1n2/1p2p1B1/4P3/N1N5/PPP2PPP/R2QKB1R w KQkq - 0 9" fleches="g5f6"
**Le travail des pièces.** Échanger une pièce, c'est supprimer son travail : Fxf6 retire le seul gardien noir de d5.
:::

::: position fen="rnbq1rk1/ppp1bpp1/4pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQ - 1 7" fleches="f6e4"
**Qui échange ?** Le camp à l'étroit, le camp qui se défend, le camp qui a du matériel en plus. Celui qui a l'espace ou l'attaque garde ses pièces.
:::

::: position fen="3r4/4kppp/8/p7/8/4P3/5PPP/3R1K2 w - - 0 1" cases="a5"
**Compter jusqu'au bout.** Avant un échange, regarde les coups intermédiaires de l'adversaire ; avant le dernier échange, compte la finale qui reste. Ici, Txd8 mène à une finale de pions perdue.
:::

# Bonus

::: coup fen="r1bqkb1r/5ppp/p1np1n2/1p2p1B1/4P3/N1N5/PPP2PPP/R2QKB1R w KQkq - 0 9" solution="c3d5" moteur="plan"
Une autre façon de jouer pour la case d5 : occupe-la tout de suite avec ton cavalier c3.
:::

::: coup fen="r1bqkb1r/5p1p/p1np1p2/1p1Np3/4P3/N7/PPP2PPP/R2QKB1R b KQkq - 1 10" solution="f6f5" moteur="plan"
Tu as les Noirs. Tes pions f sont doublés, mais ils servent : attaque tout de suite le pion e4 avec un pion.
:::

::: coup fen="3r4/4kppp/8/p7/8/4P3/5PPP/3R1K2 w - - 0 1" solution="d1a1" moteur="plan"
N'échange pas les tours : la finale de pions serait perdue. Garde ta tour active, et attaque le pion a5.
:::

::: coup fen="rnb2rk1/ppp1qpp1/7p/3p4/3P4/2P1PN2/P4PPP/R2QKB1R w KQ - 0 11" solution="f1d3" moteur="plan"
Après les échanges de la défense Lasker, développe ton fou f1 sur la diagonale du roi noir.
:::

::: coup fen="r1bq1rk1/pp4pp/3b1n2/3pn1B1/8/3B1N2/PP2NPPP/R2Q1RK1 w - - 0 14" solution="f3e5" moteur="plan"
Ne prends pas en f6 : le cavalier e5 en profiterait. Échange-le d'abord, avec ton cavalier f3.
:::

::: coup fen="8/1p3pk1/p1p1b1p1/P2pP2p/3P1P1P/2N3P1/1P4K1/8 w - - 0 1" solution="c3a4" moteur="plan"
Le fou noir ne peut pas défendre les cases noires. Mets ton cavalier en route vers b6 ou c5.
:::

::: qcm reponse="b"
Dans l'*Iliade*, qu'échangent Glaucos et Diomède ?
- [a] Leurs chevaux, après la course
- [b] Leurs armes : de l'or contre du bronze
- [c] Deux prisonniers de guerre, rendus chacun à son camp
> Glaucos donne des armes d'or valant cent bœufs, contre des armes de bronze qui en valaient neuf.
:::

::: qcm reponse="d"
Quel champion du monde a laissé son nom à une défense du gambit dame fondée sur des échanges ?
- [a] Wilhelm Steinitz
- [b] Bobby Fischer
- [c] Mikhaïl Tal
- [d] Emanuel Lasker
> La défense Lasker : 7…Ce4, qui propose deux échanges de pièces mineures.
:::

::: qcm reponse="a"
Tu as plus d'espace. Pourquoi éviter les échanges ?
- [a] Parce que chaque pièce échangée rend de l'air à l'adversaire, qui manquait de place
- [b] Parce qu'on perd forcément du matériel en échangeant
- [c] Parce que les règles interdisent d'échanger deux fois de suite la même sorte de pièce
> Le camp à l'étroit respire à chaque échange ; celui qui a l'espace veut le garder utile.
:::

::: qcm reponse="c"
Dans la Svechnikov, qu'ont reçu les Noirs en échange de la case d5, après Fxf6 gxf6 ?
- [a] Un pion de plus
- [b] Un roque plus sûr et une dame plus active
- [c] La paire de fous et un pion f6 qui garde e5
> Tout échange a un prix : les Blancs ont donné leur fou de cases noires.
:::

::: qcm reponse="b"
Dans le Dragon, pourquoi les Blancs, qui attaquent l'aile roi, échangent-ils le fou g7 ?
- [a] Parce qu'il valait plus qu'un fou ordinaire, presque autant qu'une tour
- [b] Parce qu'il garde les cases noires autour du roi noir
- [c] Parce qu'ils veulent une finale tranquille
> On échange la pièce adverse qui fait le plus de travail : ici, le gardien du roi.
:::

::: qcm reponse="d"
Qu'est-ce qu'un coup intermédiaire ?
- [a] Un coup joué au milieu de l'échiquier
- [b] Le coup qui suit le roque
- [c] Un coup de pion qui avance d'une seule case au lieu de deux
- [d] Un coup joué au milieu d'un échange, au lieu de la reprise attendue
> Souvent un échec ou une menace : la reprise vient ensuite, dans de meilleures conditions.
:::
