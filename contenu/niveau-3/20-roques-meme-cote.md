---
id: n3-roques-meme-cote
titre: Les roques du même côté
ordre: 20
---
# Histoire

Il y a, dans les récits de siège, une règle que tous les capitaines connaissent : on n'abat pas ses propres murailles pour aller frapper celles du voisin. Quand deux châteaux se dressent côte à côte, chacun garde ses remparts, et l'assaut se prépare autrement : avec des machines patiemment approchées, des éclaireurs, une brèche cherchée là où l'autre ne regarde pas. Aux échecs, c'est le sort des rois qui ont roqué du même côté.

::: position fen="r1bq1rk1/bpp2ppp/p1np1n2/4p3/2B1P3/2PP1N1P/PP3PP1/RNBQR1K1 w - - 2 9" cases="g1,g8,f2,g2,h3,f7,g7,h7"
Dans cette italienne tranquille, les deux rois dorment derrière les mêmes remparts : les pions f, g et h. Si l'un des deux camps lançait ses pions contre le roi adverse, il démolirait du même coup le mur qui l'abrite. Alors on attaque avec les pièces, ou bien on va chercher fortune ailleurs, au centre ou sur l'autre aile.
:::

::: position fen="r1bq1rk1/pppn1ppp/2n1p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQ1RK1 w - - 0 9" cases="h7" fleches="d3h7"
Les machines de siège, elles, sont très anciennes. On trouve déjà, dans les manuscrits de **Gioachino Greco**, au début du XVIIᵉ siècle, un fou qui se jette en h7 contre le roi roqué, suivi d'un cavalier et d'une dame. On l'appelle aujourd'hui le [[sacrifice-grec|sacrifice grec]]. Son nom rappelle, dit-on, le cheval de Troie : un cadeau des Grecs qu'il aurait mieux valu refuser. Ici, une position d'école où le cadeau est prêt à être offert.
:::

::: qcm reponse="b"
Quand les deux rois ont roqué du même côté, pourquoi lance-t-on rarement ses pions contre le roi adverse ?
- [a] Parce que les pions ne peuvent pas attaquer un roi roqué, seulement les pièces qui le défendent
- [b] Parce que ces pions sont aussi le bouclier de son propre roi
- [c] Parce que la règle l'interdit
:::

# Théorie

::: position fen="r1bq1rk1/bpp2ppp/p1np1n2/4p3/2B1P3/2PP1N1P/PP3PP1/RNBQR1K1 w - - 2 9" cases="f2,g2,h3" eval="="
**Quoi.** Les deux rois sont en g1 et g8. Devant le roi blanc, les pions f2, g2 et h3 forment son [[bouclier-de-pions|bouclier de pions]] ; le pion h a déjà avancé d'une case, pour faire une [[luft]] et empêcher …Fg4. Devant le roi noir, les pions f7, g7 et h7. Le matériel est égal, et Stockfish juge la position égale. Ici, la question n'est pas « qui ira le plus vite ? », comme avec les [[roques-opposes|roques opposés]], mais « comment attaquer sans se découvrir ? ».
:::

::: position fen="r1bq1rk1/bpp2ppp/p1np1n2/4p3/2B1P1P1/2PP1N1P/PP3P2/RNBQR1K1 b - - 0 9" cases="f4,h4,h3" eval="-+"
**Pourquoi la tempête de pions est dangereuse ici.** Les Blancs ont poussé g4, comme pour attaquer. Mais le pion g a quitté le roi blanc, et il ne reviendra jamais en arrière : les cases f4 et h4 ne pourront plus être gardées par lui, et le pion h3 a perdu son protecteur. Le centre n'est pas fermé, les pièces noires peuvent arriver vite. Stockfish donne déjà un gros avantage aux Noirs. Une [[tempete-de-pions|tempête de pions]] du même côté que son roi, c'est démolir son mur pour aller frapper celui du voisin.
:::

::: position fen="r1bq1rk1/pppn1ppp/2n1p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQ1RK1 w - - 0 9" cases="h7,g5,h5" fleches="d3h7" eval="+-"
**Comment (1) : attaquer avec les pièces.** Pour attaquer un roi roqué du même côté, on rapproche les pièces, et les pions restent à la maison. Le modèle, c'est le sacrifice grec. Ses conditions, toutes réunies ici :
1. **Le fou vise h7**, depuis d3, et aucune pièce noire ne défend h7, à part le roi.
2. **Le défenseur est parti** : le pion e5 a chassé le cavalier de f6, d'où il gardait h7.
3. **Le cavalier peut sauter en g5** avec échec. La dame d8 pourrait l'y prendre, mais le fou c1 reprendrait.
4. **La dame peut rejoindre h5** dès que le cavalier aura quitté f3.

Le matériel est égal, et Stockfish juge les Blancs gagnants. Quand une seule de ces conditions manque, le cadeau se retourne contre celui qui l'offre.
:::

::: position fen="r1bq1rk1/ppp1n1bp/3p1np1/3Ppp2/2P1P3/2NN1P2/PP1BB1PP/R2Q1RK1 b - - 0 12" cases="d5,e5" fleches="f5f4,g6g5"
**Comment (2) : la tempête quand le centre est fermé.** Dans cette Est-indienne, les deux rois sont en g1 et g8, et pourtant les Noirs vont lancer leurs pions f et g contre le roi blanc. Pourquoi ici ? Parce que les pions d5, e4, d6 et e5 bloquent le centre : les pièces blanches ne peuvent pas y percer pour aller frapper le roi noir pendant qu'il se découvre. Les Blancs, eux, jouent à l'autre aile, où ils poussent c5. Un centre fermé transforme la partie en deux attaques sur deux ailes, comme avec les roques opposés.
:::

::: qcm reponse="c" fen="r1bq1rk1/pppn1ppp/2n1p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQ1RK1 w - - 0 9"
Dans cette position, pourquoi le sacrifice grec Fxh7+ est-il possible ?
- [a] Parce que le roi noir n'a pas roqué
- [b] Parce que les Blancs ont une dame de plus
- [c] Le cavalier noir a été chassé de f6, le cavalier blanc peut venir en g5 et la dame en h5
> Le défenseur de h7 est parti, et les deux pièces qui doivent suivre le fou sont prêtes.
:::

# Démonstration

::: ligne fen="r1bq1rk1/pppn1ppp/2n1p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQ1RK1 w - - 0 9" coups="d3h7 g8h7 f3g5 h7g8 d1h5 d8g5 c1g5"
**Le sacrifice grec, pas à pas.** Une position d'école. Avance coup par coup.
- Le fou se jette en h7 avec échec. Il est perdu, mais le roi noir va sortir de son abri.
- Le roi prend. Refuser le cadeau par …Rh8 ne vaudrait pas mieux.
- Le cavalier saute en g5 avec échec, et libère du même coup la diagonale d1-h5 pour la dame.
- Le roi recule en g8. Les autres cases ne le sauvent pas non plus.
- La dame arrive en h5 et menace Dh7, mat : le roi n'a plus de case, la tour f8 lui bouche la sortie.
- Pour éviter le mat, les Noirs rendent leur dame contre le cavalier.
- Le fou reprend en g5.
:::

::: position fen="r1b2rk1/pppn1pp1/2n1p3/3pP1BQ/1b1P4/2N5/PPP2PPP/R4RK1 b - - 0 12" cases="h7" eval="+-"
**Le bilan.** Les Blancs ont donné un fou et un cavalier, les Noirs leur dame : les Blancs ont une dame et un pion contre deux pièces mineures, et le roi noir reste mal abrité. Stockfish juge les Blancs gagnants. Le cadeau des Grecs a coûté cher à celui qui l'a accepté… mais il n'avait pas vraiment le choix.
:::

::: qcm reponse="a" fen="r1bq1rk1/pppn1pp1/2n1p3/3pP1NQ/1b1P4/2N5/PPP2PPP/R1B2RK1 b - - 3 11"
Que menacent les Blancs dans cette position ?
- [a] Dh7, mat
- [b] De prendre la tour f8 avec le cavalier, en passant par e6
- [c] Rien : ils ont seulement un fou de moins
> La dame h5 et le cavalier g5 visent tous deux h7 ; le roi noir n'a aucune case de fuite.
:::

# Exercices

::: coup fen="r1bq1rk1/bpp2ppp/p1np1n2/4p3/2B1P3/2PP1N1P/PP3PP1/RNBQR1K1 w - - 2 9" solution="a2a4" moteur="plan"
Les rois sont roqués du même côté, le centre est stable. Plutôt que de toucher aux pions de ton roque, prends de l'espace à l'aile dame : pousse ton pion a de deux cases.
> Indice : a4 empêche aussi …b5, qui chasserait ton fou c4.
:::

::: coup fen="r1bq1rk1/ppp1n1bp/3p1np1/2PPp3/4Pp2/2NN1P2/PP1BB1PP/R2Q1RK1 b - - 0 13" solution="g6g5" moteur="plan"
Tu as les Noirs. Le centre est fermé : tu peux lancer ta tempête contre le roi blanc. Pousse ton pion g de deux cases.
> Indice : g5 prépare …g4, contre le pion f3.
:::

::: qcm reponse="d"
Quand une tempête de pions est-elle raisonnable avec des roques du même côté ?
- [a] Toujours, dès que l'adversaire a roqué
- [b] Jamais
- [c] Seulement si les dames ont été échangées et que les rois sont seuls
- [d] Quand le centre est fermé, et que l'adversaire ne peut pas y percer
> Un centre fermé empêche l'adversaire de profiter du roi qui se découvre.
:::

::: qcm reponse="a"
Pour attaquer un roi roqué du même côté que le tien, avec quoi attaques-tu d'abord ?
- [a] Avec les pièces, que tu rapproches du roi adverse
- [b] Avec les pions de ton propre roque
- [c] Avec le roi
> Les pions de ton roque sont ton bouclier : ce sont les pièces qui portent l'attaque.
:::

# Pièges

::: position fen="r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 w - - 6 9" cases="g2,g4" fleches="g2g4" eval="="
**La tempête qui oublie le centre.** Un Dragon classique : les rois sont en g1 et g8, le centre est ouvert. Stockfish juge la position égale. Les Blancs ont envie de chasser le cavalier f6 par g4, comme dans une attaque yougoslave. Mais ici, leur roi est en g1. Le pion g4 ne serait défendu que par le fou e2, et le cavalier d4 resterait sous le regard du cavalier c6 et du fou g7, caché derrière le cavalier f6.
:::

::: position fen="r1bq1rk1/pp2ppbp/2np1np1/8/3NP1P1/2N1B3/PPP1BP1P/R2Q1RK1 b - - 0 9" cases="g4,d4" fleches="c8g4"
**Ce qui se passe.** Les Blancs ont joué g4. Le fou c8 prend le pion. Si les Blancs échangent tout en g4, le cavalier f6 quitte la grande diagonale : le fou g7 voit alors le cavalier d4, que le cavalier c6 attaque aussi. Remercie le pion g pour son courage : il est parti seul à l'assaut, en laissant toute sa famille à découvert.
:::

::: coup fen="r1bq1rk1/pp2ppbp/2np1np1/8/3NP1P1/2N1B3/PPP1BP1P/R2Q1RK1 b - - 0 9" solution="c8g4"
Tu as les Noirs. Les Blancs ont poussé g4 trop tôt, devant leur propre roi. Gagne un pion.
> Indice : n'aie pas peur des échanges en g4 ; à la fin, le cavalier d4 se retrouve seul face à ton fou g7.
:::

# Limites

::: position fen="r1bq1rk1/pp1nbppp/2n1p3/2ppP3/3P4/2PB1N2/PP3PPP/RNBQ1RK1 w - - 0 9" cases="e7,g5" fleches="e7g5" eval="="
**Le sacrifice grec qui échoue.** Cette position ressemble beaucoup à celle de la Théorie : fou en d3, cavalier en f3, cavalier noir chassé de f6. Mais une condition manque : le fou noir est en e7, et il garde la case g5. Stockfish juge la position égale, à condition que les Blancs ne se jettent pas en h7.
:::

::: position fen="r1bq1r2/pp1nbppk/2n1p3/2ppP1N1/3P4/2P5/PP3PPP/RNBQ1RK1 b - - 1 10" depart="r1bq1rk1/pp1nbppp/2n1p3/2ppP3/3P4/2PB1N2/PP3PPP/RNBQ1RK1 w - - 0 9" avant="d3h7 g8h7 f3g5" suite="e7g5" cases="g5" fleches="e7g5" eval="-+"
**Ce qui se passe si on joue quand même Fxh7+.** Après Fxh7+ Rxh7 Cg5+, le fou e7 prend le cavalier. Les Blancs ont donné deux pièces pour un pion, et Stockfish juge les Noirs gagnants. Avant d'offrir le cadeau, vérifie chaque condition, une par une.
:::

::: position fen="r1bqrnk1/pp3ppp/2pb1n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 w - - 10 12" cases="b2,c6" fleches="b2b4"
**Le meilleur plan est parfois sur l'autre aile.** Dans cette structure de Carlsbad, que tu as vue au module des structures types, les rois sont roqués du même côté. Les Blancs ne cherchent pas le roi noir : ils préparent l'[[attaque-de-minorite|attaque de minorité]] à l'aile dame, b4 puis b5, contre le pion c6. Avec des roques du même côté, la cible n'est pas toujours le roi ; c'est souvent une faiblesse loin de lui.
:::

::: qcm reponse="b"
Quelle condition manque pour que le sacrifice grec réussisse, quand un fou noir est en e7 ?
- [a] Le fou blanc ne vise plus h7
- [b] Le fou e7 peut prendre le cavalier qui arrive en g5
- [c] La dame blanche ne peut plus aller en h5
> Après Fxh7+ Rxh7 Cg5+, …Fxg5 : le cavalier disparaît, et l'attaque avec lui.
:::

# Évaluation

::: coup fen="r1bq1rk1/pp1n1ppp/2n1p3/3pP3/2pP4/2PB1N2/P1P2PPP/R1BQR1K1 w - - 0 11" solution="d3h7"
Le pion noir c4 attaque ton fou d3. Le fou a mieux à faire que reculer.
> Indice : si la dame noire prend un jour en g5, ton fou c1 reprendra.
:::

::: coup fen="r2qr1k1/1b2bppp/ppn1pn2/8/3P4/P1NQ1N2/1PB2PPP/R1B1R1K1 w - - 0 14" solution="d4d5"
Ta dame et ton fou c2 forment une batterie contre h7. Les Noirs viennent de placer leur tour en e8. Frappe au centre avec ton pion isolé.
> Indice : le pion d5 attaquera le cavalier c6 ; si le pion e6 prend, la colonne e s'ouvre devant ta tour e1, face au fou e7, et ton fou c1 pourra venir en g5 contre le cavalier f6, qui défend h7.
:::

::: coup fen="r1bq2k1/1pp2rbp/p2p1nn1/BNPPp1p1/4Pp2/3N1P2/PP2B1PP/2RQ1RK1 w - - 0 17" solution="b5d6"
Le centre est fermé, chaque camp joue sur son aile. Ton attaque à l'aile dame est arrivée la première : gagne du matériel.
> Indice : le pion c7 protège d6, mais s'il prend, ton fou a5 voit la dame d8.
:::

::: coup fen="r1bq1rk1/pppnnpbp/3p2p1/3Pp3/1PP1P3/2N5/P2NBPPP/R1BQ1RK1 b - - 1 10" solution="f7f5" moteur="plan"
Tu as les Noirs. Le centre est fermé. Prépare ton attaque à l'aile roi par une rupture contre le pion e4 : pousse ton pion f de deux cases.
:::

::: qcm reponse="c"
Les Blancs ont roqué en g1 et poussé g4 alors que le centre est ouvert. Que faut-il en penser ?
- [a] C'est le bon plan : un pion qui avance gagne toujours de l'espace
- [b] C'est sans importance, le roi blanc a encore ses pions f2 et h2 autour de lui
- [c] C'est dangereux : le pion g4 dégarnit le roi blanc, et les pièces noires peuvent arriver par le centre
> Une tempête de pions devant son propre roi, avec un centre ouvert, ouvre surtout des lignes contre soi.
:::

::: qcm reponse="a"
Laquelle de ces conditions n'est PAS nécessaire au sacrifice grec ?
- [a] Que les Blancs aient déjà échangé les dames
- [b] Qu'aucune pièce noire, à part le roi, ne défende h7
- [c] Que le cavalier blanc puisse venir en g5
- [d] Que la dame blanche puisse rejoindre h5
> Sans dame, pas de sacrifice grec : c'est elle qui vient menacer le mat en h7.
:::

::: qcm reponse="d"
Dans l'Est-indienne à centre fermé, où chaque camp joue-t-il ?
- [a] Les deux camps jouent au centre, en cherchant à ouvrir les colonnes d et e
- [b] Les deux camps attaquent l'aile roi
- [c] Personne n'attaque : la position est fermée, et la partie finit nulle
- [d] Les Noirs à l'aile roi, les Blancs à l'aile dame
> Les chaînes de pions désignent les ailes : …f5-f4 et …g5 pour les Noirs, c5 et la colonne c pour les Blancs.
:::

::: qcm reponse="b"
Avec des roques du même côté, quel plan est souvent bon quand aucune attaque sur le roi ne se présente ?
- [a] Pousser quand même les pions du roque, pour ne pas rester passif
- [b] Jouer sur l'autre aile, contre une faiblesse, comme l'attaque de minorité
- [c] Proposer la nulle
> La cible n'est pas toujours le roi : une faiblesse sur l'autre aile peut décider de la partie.
:::

# À retenir

::: position fen="r1bq1rk1/bpp2ppp/p1np1n2/4p3/2B1P3/2PP1N1P/PP3PP1/RNBQR1K1 w - - 2 9" cases="f2,g2,h3,f7,g7,h7"
**Les pions du roque sont un bouclier.** Avec des roques du même côté, les pions qui attaqueraient le roi adverse sont aussi ceux qui protègent le tien. On ne les pousse pas sans raison.
:::

::: position fen="r1bq1rk1/pppn1ppp/2n1p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQ1RK1 w - - 0 9" fleches="d3h7"
**On attaque avec les pièces.** Le sacrifice grec : fou en h7, cavalier en g5, dame en h5. Il faut que h7 soit sans défenseur, que le cavalier f6 soit parti et que rien ne puisse prendre en g5 sans perte.
:::

::: position fen="r1bq1rk1/ppp1n1bp/3p1np1/3Ppp2/2P1P3/2NN1P2/PP1BB1PP/R2Q1RK1 b - - 0 12" fleches="f5f4,g6g5"
**Centre fermé, tempête permise.** Quand le centre est bloqué, l'adversaire ne peut pas profiter du roi qui se découvre : chaque camp attaque sur son aile, comme dans l'Est-indienne.
:::

::: position fen="r1bqrnk1/pp3ppp/2pb1n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 w - - 10 12" fleches="b2b4"
**La cible n'est pas toujours le roi.** Sans attaque sur le roi, on joue contre une faiblesse, souvent sur l'autre aile, comme l'attaque de minorité.
:::

# Bonus

::: coup fen="r1bqr1k1/p1p2ppp/2pb1n2/2Pp4/3Pp3/2N1P3/PP1N1PPP/R1BQ1RK1 b - - 0 11" solution="d6h2"
Tu as les Noirs. Le pion blanc c5 attaque ton fou d6. Le sacrifice grec existe aussi pour les Noirs : trouve-le.
:::

::: coup fen="r2q1rk1/pb2bppp/1pn1pn2/8/3P4/P1N2N2/1PB2PPP/R1BQR1K1 w - - 2 13" solution="d1d3" moteur="plan"
Forme une batterie contre h7 : place ta dame devant ton fou c2, sur la même diagonale.
:::

::: coup fen="r2q1rk1/pb2bp1p/1pn1pnp1/8/3P4/P1NQ1N2/1PB2PPP/R1B1R1K1 w - - 0 14" solution="c1h6" moteur="plan"
Les Noirs ont dû jouer …g6 contre ta batterie. Profite des cases noires affaiblies : place ton fou en h6, face à la tour f8.
:::

::: coup fen="r1bq1r2/pp1nbppk/2n1p3/2ppP1N1/3P4/2P5/PP3PPP/RNBQ1RK1 b - - 1 10" solution="e7g5" moteur="plan"
Tu as les Noirs. Les Blancs ont tenté le sacrifice grec, mais ton fou e7 garde g5. Prends le cavalier.
:::

::: coup fen="r1bq1rk1/ppp3bp/3p1nn1/2PPp1p1/4Pp2/2NN1P2/PP1BB1PP/2RQ1RK1 w - - 2 15" solution="c3b5" moteur="plan"
Le centre est fermé : joue sur ton aile. Installe ton cavalier c3 en b5, d'où il vise c7 et d6.
:::

::: coup fen="r1bq1rk1/bpp2ppp/p1np1n2/4p3/2B1P1P1/2PP1N1P/PP3P2/RNBQR1K1 b - - 0 9" solution="c6a5" moteur="plan"
Tu as les Noirs. Les Blancs ont poussé g4 devant leur roi. Commence par chasser le fou c4 avec ton cavalier c6.
:::

::: qcm reponse="c"
Quelle explication donne-t-on souvent du nom « sacrifice grec » ?
- [a] D'un tournoi disputé à Athènes, où il fut joué pour la première fois
- [b] D'un joueur grec du XXᵉ siècle
- [c] Du cheval de Troie, un cadeau des Grecs qu'il valait mieux refuser
> Un cadeau empoisonné : le fou offert en h7 ouvre la porte au cavalier et à la dame.
:::

::: qcm reponse="a"
Dans le sacrifice grec, quelle pièce suit le fou, en donnant échec en g5 ?
- [a] Le cavalier
- [b] La dame
- [c] La tour, qui monte par la troisième rangée
> Fxh7+ Rxh7, Cg5+ : le cavalier libère la diagonale de la dame vers h5.
:::

::: qcm reponse="d"
Pourquoi le coup …g6, joué contre une batterie sur h7, a-t-il un prix ?
- [a] Il enferme la dame noire
- [b] Il perd un pion tout de suite
- [c] Il ouvre la colonne h aux tours blanches, qui ont déjà doublé derrière leur pion h
- [d] Il affaiblit les cases noires autour du roi, comme f6 et h6
> Le pion g7 gardait f6 et h6 ; parti en g6, il laisse ces cases aux pièces blanches.
:::

::: qcm reponse="b"
Quel est le point commun entre l'Est-indienne à centre fermé et les roques opposés ?
- [a] Les dames y sont toujours échangées tôt
- [b] Chaque camp attaque sur une aile différente, et la vitesse décide
- [c] Les rois restent au centre
> Le centre bloqué sépare les deux combats : c'est une course, comme avec les roques opposés.
:::

::: qcm reponse="c"
Ton roi est en g1, celui de l'adversaire en g8, le centre est ouvert. Tu veux attaquer. Que fais-tu ?
- [a] Je pousse h4, g4 et f4 ensemble, pour aller plus vite
- [b] J'échange tout de suite les dames
- [c] Je rapproche mes pièces du roi adverse, sans toucher aux pions de mon roque
> Les pièces attaquent, les pions de ton roque restent ton bouclier.
:::

::: qcm reponse="a"
Que signifie qu'une condition du sacrifice grec « manque » ?
- [a] Que le cadeau risque de se retourner contre celui qui l'offre
- [b] Que le sacrifice gagne quand même, mais un peu plus lentement que d'habitude
- [c] Que l'adversaire doit refuser le fou
> Chaque condition compte : une seule pièce qui garde h7, ou qui peut prendre en g5 sans perte, suffit souvent à tout faire échouer.
:::
