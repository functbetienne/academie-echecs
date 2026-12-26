---
id: n3-avant-poste
titre: L'avant-poste
ordre: 6
---
# Histoire

Il est des conquêtes qui se défont au premier vent, et d'autres que rien n'efface. Sur l'échiquier, la plupart des cases changent de maître à chaque coup. Mais certaines, une fois prises, ne se rendent plus. Aucun pion voisin ne peut plus en déloger l'occupant : il faudrait qu'un pion recule, et les pions ne reculent jamais. Seule une prise, qui fait changer un pion de colonne, rebattrait les cartes.

::: position fen="4k3/8/3p4/3Np3/4P3/8/8/4K3 w - - 0 1" cases="d5"
Au XIXᵉ siècle déjà, **Wilhelm Steinitz** apprend à ses lecteurs à repérer les cases faibles : celles qu'aucun pion ne peut plus défendre. Une génération plus tard, **Aron Nimzowitsch** (1886-1935), joueur né à Riga et installé au Danemark, donne à l'idée sa forme moderne. Dans *Mon système*, paru en allemand à partir de 1925, il parle d'**[[avant-poste|avant-postes]]** : des cases avancées, soutenues par un pion, où une pièce s'installe pour de bon. Ici, une position d'école : le cavalier d5, appuyé par le pion e4, ne peut être chassé par aucun pion noir.
:::

::: position fen="4k3/8/8/4p3/4P3/8/8/3RK3 w - - 0 1" cases="d5" fleches="d1d5"
Un avant-poste sert aussi de point d'appui sur une [[colonne-ouverte|colonne ouverte]]. Ici, la colonne d n'a plus aucun pion : la tour peut s'installer en d5, soutenue par le pion e4, et aucun pion noir ne pourra l'en chasser. Le livre de Nimzowitsch, au ton piquant et polémique, divise ses contemporains ; un siècle plus tard, on l'enseigne encore. Ses contradicteurs, eux, sont un peu moins lus.
:::

::: qcm reponse="b"
Pourquoi une pièce installée sur un avant-poste est-elle difficile à déloger ?
- [a] Parce qu'elle est toujours protégée par la dame
- [b] Parce qu'aucun pion adverse ne peut plus l'attaquer
- [c] Parce qu'une pièce sur un avant-poste ne peut pas être prise
:::

# Théorie

::: position fen="2rq1rk1/1p2bppp/p2p4/3Np3/4P3/3Q4/PPP2PPP/3R1RK1 w - - 0 20" cases="d5" eval="+="
**Quoi.** Un avant-poste est une case **avancée** (dans le camp adverse ou au centre), **soutenue par un de tes pions**, et qu'**aucun pion adverse ne peut plus attaquer**. Ici, d5 réunit les trois conditions. Le pion e4 la soutient. Les Noirs n'ont plus de pion c, et leur pion e est déjà passé en e5 : plus aucun pion noir ne peut toucher d5 (sauf à changer de colonne par une prise). Le matériel est égal, et pourtant les Blancs sont mieux : leur cavalier règne en d5, face au fou e7, gêné par ses propres pions d6 et e5.
:::

::: position fen="2rq1rk1/1pp1bppp/3p4/3Np3/4P3/3Q4/PPP2PPP/3R1RK1 w - - 0 20" cases="c7,d5" fleches="c7c6"
**Une case n'est pas encore un avant-poste.** Même position, mais les Noirs ont gardé leur pion c7. Le cavalier est bien en d5, mais le coup …c6 le chassera quand les Noirs le voudront. Tant qu'un pion adverse peut attaquer la case, ce n'est qu'une bonne case, pas un avant-poste. Pour le vérifier, regarde les deux colonnes voisines (ici *c* et *e*) : y a-t-il encore un pion adverse **derrière** la case ?
:::

::: position fen="1r3r1k/ppq2ppp/2nNp3/4P3/5P2/8/PP2Q1PP/2RR2K1 w - - 0 25" cases="d6,b7,f7,c8,e8" eval="+="
**Pourquoi c'est fort.** Un pion chasse une pièce sans rien risquer : c'est l'arme qui manque contre un avant-poste. Ici, les Noirs n'ont plus de pion c, et leur pion e est déjà en e6 : la case d6, soutenue par le pion e5, est un avant-poste. Pour déloger ce cavalier, il ne reste aux Noirs qu'à l'échanger contre une de leurs pièces. En attendant, il travaille au cœur du camp noir : il attaque b7 et f7, et tient c8 et e8, deux cases de la huitième rangée. Plus l'avant-poste est avancé, plus la pièce gêne. Le matériel est égal ; Stockfish préfère les Blancs.
:::

::: position fen="2rq1rk1/1p2bppp/p2p1n2/4p1B1/4P3/2NQ4/PPP2PPP/3R1RK1 w - - 0 18" cases="d5" fleches="g5f6,c3d5" eval="+="
**Comment.** Trois étapes :
1. **Repère le [[trou]]** : une case de son camp que l'adversaire ne peut plus défendre avec un pion. Ici, d5.
2. **Supprime ses défenseurs** : le cavalier f6 contrôle d5. Le fou g5 peut l'échanger.
3. **Occupe la case avec une pièce**, de préférence un cavalier : il y est à l'abri et rayonne dans toutes les directions.

Ici, les Blancs jouent d'abord Fxf6, puis Cd5. Stockfish donne déjà l'avantage aux Blancs.
:::

::: position fen="rn1q1rk1/1p3ppp/p2pbb2/4p3/4P3/1NN5/PPP1BPPP/R2Q1RK1 w - - 0 11" cases="d5,e6"
**Quand ça ne marche pas.** Dans cette sicilienne Najdorf, d5 est bien un trou. Mais le fou e6 noir la surveille encore. Si un cavalier blanc s'y installe, le fou le prendra. Si les Blancs reprennent du pion e4, l'avant-poste disparaît, puisqu'un pion blanc occupe désormais la case ; s'ils reprennent de la dame, c'est la dame, et non plus un cavalier, qui occupe la case. Un avant-poste n'est vraiment à toi que lorsque l'adversaire n'a plus de pièce capable de s'échanger contre la tienne.
:::

::: qcm reponse="c"
Quelles conditions font d'une case un avant-poste ?
- [a] Être au centre et être occupée par un cavalier
- [b] Être sur une colonne ouverte et protégée par une tour
- [c] Être soutenue par un de tes pions, sans pion adverse capable de l'attaquer
- [d] Être une case noire
> Le soutien d'un pion et l'absence de pion adverse : la pièce qui s'y installe ne peut plus être chassée.
:::

# Démonstration

::: ligne fen="2rq1rk1/1p2bppp/p2p1n2/4p1B1/4P3/2NQ4/PPP2PPP/3R1RK1 w - - 0 18" coups="g5f6 e7f6 c3d5"
**Les trois étapes, coup par coup.** Les Blancs ont repéré d5. Regarde l'ordre.
- Le fou prend le cavalier f6, le seul défenseur de d5.
- Le fou e7 reprend. Il ne contrôle pas d5 : c'est un fou de cases noires, et d5 est une case blanche.
- Le cavalier s'installe. Aucun pion noir ne peut le chasser, et il ne reste aux Noirs aucune pièce mineure capable de s'échanger contre lui.
:::

::: position fen="2rq1rk1/1p3ppp/p2p1b2/3Np3/4P3/3Q4/PPP2PPP/3R1RK1 b - - 1 19" cases="d5,f6,d6,e5" eval="+="
**Le bilan.** Compare les deux pièces mineures. Le cavalier d5 attaque b6, c7, e7 et f6 ; il ne bougera plus. Le fou f6 a ses pions d6 et e5 sur des cases noires, les siennes : c'est un [[mauvais-fou|mauvais fou]]. Le matériel est égal, la [[structure-de-pions|structure de pions]] fixée. Les Blancs sont mieux, et les Noirs n'ont aucun moyen simple de changer la situation.
:::

::: qcm reponse="a" fen="2rq1rk1/1p3ppp/p2p1b2/3Np3/4P3/3Q4/PPP2PPP/3R1RK1 b - - 1 19"
Pourquoi les Blancs ont-ils joué Fxf6 avant Cd5 ?
- [a] Le cavalier f6 était le dernier défenseur de d5
- [b] Pour gagner un pion
- [c] Parce qu'un fou ne peut jamais occuper un avant-poste
> Sans le cavalier f6, plus aucune pièce noire ne peut s'échanger contre le cavalier d5.
:::

# Exercices

::: coup fen="2rq1rk1/1p3ppp/p2p1b2/4p3/4P3/2NQ4/PPP2PPP/3R1RK1 w - - 0 19" solution="c3d5" moteur="plan"
Le défenseur de d5 a disparu. Installe ton cavalier sur l'avant-poste.
> Indice : le cavalier c3 saute en d5.
:::

::: coup fen="r4rk1/1pq2ppp/p1npb3/4p1B1/4P3/1P1B4/P3QPPP/3R1RK1 b - - 0 16" solution="c6d4" moteur="plan"
Tu as les Noirs. Les Blancs n'ont plus de pion c, et leur pion e est en e4 : la case d4 est un avant-poste pour toi. Occupe-la avec ton cavalier.
> Indice : le cavalier c6 va en d4, et il attaque la dame en passant.
:::

::: coup fen="rnb1k2r/pp2q1pp/2pbpn2/3p1p2/2PP4/1P3NP1/P3PPBP/RNBQ1RK1 w kq - 1 8" solution="f3e5" moteur="plan"
Dans ce Stonewall hollandais, les pions noirs d5 et f5 ne peuvent plus attaquer la case e5. Installe ton cavalier sur cet avant-poste.
> Indice : le cavalier f3 va en e5.
:::

::: qcm reponse="b" fen="rnb1k2r/pp2q1pp/2pbpn2/3p1p2/2PP4/1P3NP1/P3PPBP/RNBQ1RK1 w kq - 1 8"
Quel pion blanc soutient l'avant-poste e5 ?
- [a] Le pion c4
- [b] Le pion d4
- [c] Aucun : un avant-poste n'a pas besoin de pion
> Le pion d4 protège e5 ; sans lui, la case serait un trou, mais pas un appui.
:::

::: qcm reponse="c"
Le cavalier adverse s'installe sur un avant-poste dans ton camp. Que peux-tu faire ?
- [a] Le chasser avec un pion
- [b] Rien, il est intouchable pour toute la partie
- [c] L'échanger contre une de tes pièces
> Aucun pion ne peut l'attaquer, par définition ; mais une pièce peut toujours s'échanger contre lui.
:::

# Pièges

::: position fen="rnbqkb1r/1p3ppp/p2p1n2/4p1B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq - 0 7" depart="rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq - 0 6" avant="e7e5" cases="d5,f6" fleches="g5f6,c3d5" eval="+="
**Creuser soi-même le trou.** Dans cette Najdorf, les Noirs viennent de jouer …e5. Ce coup attaque bien le cavalier d4, qui ira au mieux en f5, mais aucun pion noir ne pourra plus attaquer d5, et cette case n'a plus qu'un gardien, le cavalier f6, que le fou g5 peut échanger tout de suite. Les Noirs ont eu l'excellente idée de créer un avant-poste pour leur adversaire. Stockfish donne l'avantage aux Blancs. Avant de pousser un pion, demande-toi quelles cases il cesse de garder.
:::

::: position fen="2rq1rk1/1p2bppp/p2p1n2/4p1B1/4P3/2NQ4/PPP2PPP/3R1RK1 w - - 0 18" fleches="c3d5,f6d5,e7g5" cases="g5"
**Le mauvais ordre.** Reprends la position de la Démonstration. Si les Blancs jouent Cd5 tout de suite, …Cxd5 : le cavalier blanc a disparu, et le fou e7 attaque maintenant le fou g5, que rien ne protège. Que les Blancs reprennent en d5 ou qu'ils échangent les fous, ils perdent une pièce. Supprimer le défenseur **d'abord**, occuper la case **ensuite**.
:::

::: position fen="2rq1rk1/1p2bppp/p2p4/3np1B1/4P3/3Q4/PPP2PPP/3R1RK1 w - - 0 19" depart="2rq1rk1/1p2bppp/p2p1n2/4p1B1/4P3/2NQ4/PPP2PPP/3R1RK1 w - - 0 18" avant="c3d5 f6d5" cases="g5,d5" eval="-+"
**Le résultat.** Après Cd5 Cxd5, voici la position : le cavalier noir d5 et le fou g5 sont attaqués, mais c'est le fou g5 qui manque de défenseur. Les Blancs ont une pièce de moins quoi qu'ils fassent. Les Noirs sont gagnants.
:::

::: coup fen="2rq1rk1/1p2bppp/p2p1n2/4p1B1/4P3/2NQ4/PPP2PPP/3R1RK1 w - - 0 18" solution="g5f6" moteur="plan"
Joue dans le bon ordre : commence par supprimer le défenseur de d5.
> Indice : le fou g5 prend le cavalier f6.
:::

# Limites

::: position fen="r1bqkb1r/5p1p/p1np4/1p1Npp2/4P3/N7/PPP2PPP/R2QKB1R w KQkq - 0 11" cases="d5" fleches="f5e4" eval="="
**Un trou peut être un choix.** Dans la sicilienne Svechnikov, les Noirs acceptent d'emblée le trou en d5 et un pion d6 arriéré. En échange, ils ont la [[paire-de-fous|paire de fous]], des pions qui avancent (…f5 attaque déjà e4) et un cavalier blanc égaré en a3. Les meilleurs joueurs du monde jouent cette position des deux côtés : Stockfish la juge égale. Un avant-poste est un avantage, pas une victoire ; il se pèse contre ce que l'adversaire a reçu en échange.
:::

::: position fen="rn1q1rk1/1p3ppp/p2pbb2/3Np3/4P3/1N6/PPP1BPPP/R2Q1RK1 b - - 1 11" suite="e6d5 e4d5" cases="d5,e6" fleches="e6d5" eval="="
**Un avant-poste qu'on peut échanger.** Revoilà la Najdorf : les Blancs ont échangé le cavalier f6 et posé leur cavalier en d5. Mais le fou e6 peut le prendre quand il veut. Si les Blancs reprennent du pion, l'avant-poste disparaît. Stockfish juge la position égale. Fxf6 suivi de Cd5 n'est pas une recette : c'est un plan qui marche quand il ne reste aucun défenseur.
:::

::: qcm reponse="a"
Les Noirs ont un trou en d5, mais Stockfish juge la position égale. Quelle explication est possible ?
- [a] Les Noirs ont reçu autre chose en échange, comme la paire de fous et du jeu actif
- [b] Stockfish ne tient pas compte des avant-postes
- [c] Un trou en d5 n'est jamais une faiblesse, seulement une case vide
> Une faiblesse se pèse avec tous les autres éléments de la position.
:::

# Évaluation

::: coup fen="r4rk1/1p3ppp/p1qpb3/3Np3/4P3/8/PPP1QPPP/3R1RK1 w - - 0 18" solution="d5e7"
Ton cavalier règne en d5, mais le fou e6 l'attaque. Avant de l'échanger, trouve mieux : un coup qui gagne du matériel.
> Indice : un échec qui attaque aussi la dame.
:::

::: coup fen="2r1r1k1/1b1q1p1p/p2p2p1/1p1Np3/4P3/2P5/PP2QPPP/3R1RK1 w - - 0 20" solution="d5f6"
Ton cavalier d5 est sur un avant-poste. Le pion noir est en g6, pas en g7 : la case f6 n'est plus gardée par un pion. Gagne du matériel.
> Indice : un échec qui attaque aussi la dame et une tour.
:::

::: coup fen="3r1rk1/1bq2ppp/p2p4/1p3N2/4P1Q1/8/PPP2PPP/3R1RK1 w - - 0 22" solution="g4g7"
Ton cavalier f5 attaque g7. Mate en un coup.
:::

::: coup fen="r4rk1/1pq1bp1p/p2p4/4p3/4P3/2P3N1/PP1Q1P1P/3R1RK1 w - - 0 22" solution="g3f5" moteur="plan"
Les Noirs n'ont plus de pion g, et leur pion e est en e5 : la case f5 est un avant-poste. Installe ton cavalier.
:::

::: coup fen="r1bq1rk1/ppp1npbp/2np2p1/4p3/2P1P3/2NP2P1/PP2NPBP/R1BQ1RK1 b - - 2 8" solution="c6d4" moteur="plan"
Tu as les Noirs. Les pions blancs c et e sont déjà passés en c4 et e4 : aucun pion blanc ne peut plus attaquer la case d4. Installe ton cavalier sur cet avant-poste.
:::

::: qcm reponse="d"
Les Noirs ont des pions en a6, b5, d6, e5, f7, g7 et h7. Laquelle de ces cases est un avant-poste pour un cavalier blanc soutenu par le pion e4 ?
- [a] f5
- [b] c6, sur la colonne c
- [c] b6, à l'aile dame
- [d] d5
> Aucun pion noir ne peut plus attaquer d5 : le pion c a disparu, le pion e est passé en e5. f5, elle, peut encore être attaquée par …g6.
:::

::: qcm reponse="b"
Quelle pièce est la meilleure, le plus souvent, pour occuper un avant-poste ?
- [a] La dame, parce qu'elle est la plus forte
- [b] Le cavalier
- [c] Le roi
> Le cavalier a besoin d'un appui pour s'avancer ; une fois installé, il attaque des cases au cœur du camp adverse.
:::

::: qcm reponse="a"
Ton adversaire peut créer un trou dans son camp en poussant un pion. Qu'en penses-tu ?
- [a] Tant mieux : une case qu'aucun pion ne garde peut devenir un avant-poste pour toi
- [b] C'est mauvais pour toi : il gagne de l'espace et sa position devient plus solide
- [c] Cela ne change rien, les trous ne comptent qu'en finale
> Un pion ne recule jamais : une case qu'il ne garde plus est perdue pour de bon, sauf si une prise le fait changer de colonne.
:::

::: qcm reponse="c"
Un cavalier adverse occupe un avant-poste dans ton camp, et tu as encore un fou de la couleur de cette case. Que fais-tu ?
- [a] Tu sacrifies ce fou contre un pion pour ouvrir le jeu
- [b] Tu le gardes à la maison pour protéger ton roi
- [c] Tu peux l'échanger contre le cavalier
> Un fou de la bonne couleur est la pièce qui peut encore s'échanger contre l'intrus.
:::

# À retenir

::: position fen="2rq1rk1/1p2bppp/p2p4/3Np3/4P3/3Q4/PPP2PPP/3R1RK1 w - - 0 20" cases="d5"
**L'avant-poste.** Une case avancée, soutenue par un de tes pions, qu'aucun pion adverse ne peut plus attaquer. Le cavalier d5 ne peut être ni chassé par un pion, ni délogé sans échange.
:::

::: position fen="1r3r1k/ppq2ppp/2nNp3/4P3/5P2/8/PP2Q1PP/2RR2K1 w - - 0 25" cases="d6"
**Pourquoi c'est fort.** Sans pion pour le chasser, l'adversaire doit sacrifier une pièce à l'échange, ou supporter l'intrus qui attaque ses cases au cœur de son camp.
:::

::: position fen="2rq1rk1/1p2bppp/p2p1n2/4p1B1/4P3/2NQ4/PPP2PPP/3R1RK1 w - - 0 18" fleches="g5f6,c3d5"
**La méthode.** Repère le trou, supprime ses défenseurs, puis occupe-le avec une pièce, de préférence un cavalier. Dans cet ordre.
:::

::: position fen="r1bqkb1r/5p1p/p1np4/1p1Npp2/4P3/N7/PPP2PPP/R2QKB1R w KQkq - 0 11" cases="d5"
**Les limites.** Un avant-poste se pèse contre ce que l'adversaire a obtenu en échange (paire de fous, jeu actif), et ne vaut que s'il ne reste aucune pièce adverse capable de s'échanger contre la tienne.
:::

# Bonus

::: coup fen="r1bq1rk1/ppp1n1bp/2np2p1/4pp2/2P1P3/2NP2P1/PP2NPBP/R1BQ1RK1 w - - 0 9" solution="c3d5" moteur="plan"
Le pion noir c7 peut encore venir en c6 : d5 n'est pas un avant-poste. C'est quand même une excellente case, soutenue par les pions c4 et e4. Installe-y ton cavalier.
> Indice : le cavalier c3.
:::

::: coup fen="rn1q1rk1/1p2bppp/p2pbn2/4p1B1/4P3/1NN5/PPP1BPPP/R2Q1RK1 w - - 6 10" solution="g5f6" moteur="plan"
Dans cette Najdorf, le cavalier f6 garde la case d5. Échange-le.
:::

::: coup fen="rn1q1rk1/1p3ppp/p2pbb2/4p3/4P3/1NN5/PPP1BPPP/R2Q1RK1 w - - 0 11" solution="c3d5" moteur="plan"
Le cavalier f6 a disparu. Installe ton cavalier en d5, en sachant que le fou e6 pourra s'échanger contre lui.
:::

::: coup fen="r1bqkb1r/5ppp/p1np1n2/1p2p1B1/4P3/N1N5/PPP2PPP/R2QKB1R w KQkq - 0 9" solution="g5f6" moteur="plan"
Dans la Svechnikov, le cavalier f6 garde la case d5. Échange-le avec ton fou.
:::

::: coup fen="r1bqkb1r/5p1p/p1np1p2/1p2p3/4P3/N1N5/PPP2PPP/R2QKB1R w KQkq - 0 10" solution="c3d5" moteur="plan"
Le défenseur de d5 a disparu. Occupe l'avant-poste.
:::

::: coup fen="1r1r2k1/ppq2ppp/2n1p3/4P3/4NP2/8/PP2Q1PP/2RR2K1 w - - 0 25" solution="e4d6" moteur="plan"
Les Noirs n'ont plus de pion c, et leur pion e est en e6 : la case d6 est un avant-poste soutenu par ton pion e5. Installe ton cavalier.
:::

::: coup fen="rnbqkb1r/1p3ppp/p2p1n2/4p1B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq - 0 7" solution="g5f6" moteur="plan"
Les Noirs viennent de jouer …e5. Échange tout de suite le seul gardien de d5.
:::

::: qcm reponse="c"
Dans quel livre Nimzowitsch parle-t-il des avant-postes ?
- [a] *L'Analyse du jeu des échecs*
- [b] le *Livre des jeux* d'Alphonse X
- [c] *Mon système*
> *Mon système*, paru en allemand à partir de 1925. *L'Analyse du jeu des échecs* est le livre de Philidor (1749) ; le *Livre des jeux* d'Alphonse X date du XIIIᵉ siècle.
:::

::: qcm reponse="a"
Un cavalier blanc est en d5. Les Noirs ont encore un pion en c7. Est-ce un avant-poste ?
- [a] Non, …c6 peut chasser le cavalier
- [b] Oui, car le cavalier est au centre
- [c] Oui, si la dame blanche le protège
> Un avant-poste suppose qu'aucun pion adverse ne puisse plus attaquer la case.
:::

::: qcm reponse="d"
Pourquoi le cavalier est-il plus à l'aise qu'un fou sur un avant-poste ?
- [a] Parce qu'un fou n'a pas le droit d'avancer au-delà de la quatrième rangée
- [b] Parce qu'un cavalier vaut plus qu'un fou
- [c] Parce que le fou est toujours mauvais
- [d] Le cavalier a besoin d'une case proche de l'ennemi ; le fou agit déjà de loin
> Le fou travaille à distance sur ses diagonales ; le cavalier, pièce de courte portée, profite plus que tout autre d'une case avancée sûre.
:::

::: qcm reponse="b"
Sur une colonne ouverte, à quoi peut servir un avant-poste ?
- [a] D'abri au roi, qui viendrait s'y cacher en finale
- [b] De point d'appui à la tour qui avance
- [c] De relais à un pion passé, qui viendrait le remplacer
> La tour qui pénètre a besoin d'une case sûre : l'avant-poste la lui offre.
:::

::: qcm reponse="b"
Les Noirs ont des pions en d6, e5, f7, g7 et h7, et viennent d'échanger leur pion c. Quelle case est devenue un trou dans leur camp ?
- [a] e6
- [b] d5
- [c] f5
> Plus aucun pion noir ne peut attaquer d5. e6 reste gardée par le pion f7, et f5 pourra l'être par …g6.
:::

::: qcm reponse="a"
Pour occuper un avant-poste, dans quel ordre agis-tu ?
- [a] Supprimer ses défenseurs, puis occuper la case
- [b] Occuper la case, puis supprimer ses défenseurs
- [c] Pousser un pion sur la case, puis y mettre une pièce
> Sinon, la pièce qui s'installe peut être prise, comme dans le piège du fou g5.
:::
