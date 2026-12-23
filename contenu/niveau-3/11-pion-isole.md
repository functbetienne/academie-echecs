---
id: n3-pion-isole
titre: Le pion isolé
ordre: 11
---
# Histoire

Il y a des héros que tout le monde admire et que personne ne voudrait être. Le pion isolé est de ceux-là. Seul au milieu de l'échiquier, sans frère à sa droite ni à sa gauche, il porte sur ses épaules toute l'audace de son camp, et toute sa fragilité. Depuis plus d'un siècle, les maîtres se disputent à son sujet comme les dieux d'Ovide autour d'un mortel trop hardi : les uns le chérissent, les autres guettent sa chute.

::: position fen="r1bq1rk1/pp2bpp1/2n2n1p/3p4/3N4/2N1B1P1/PP2PPBP/R2Q1RK1 b - - 1 11" cases="d5"
Dans le camp des admirateurs, un nom domine : **Siegbert Tarrasch** (1862-1934), le médecin de Nuremberg que tu as croisé dans le module sur le plan. Contre le gambit dame, il défend avec obstination une ouverture qui porte aujourd'hui son nom, la **défense Tarrasch** (1.d4 d5 2.c4 e6 3.Cc3 c5). Les Noirs y acceptent un [[pion-isole|pion isolé]] en d5, comme ici, en échange de pièces libres et actives. On lui prête, au tournant du XXᵉ siècle, une boutade restée célèbre : celui qui a peur du pion isolé ferait mieux de renoncer aux échecs.
:::

::: position fen="r1bq1rk1/1p2bppp/p1n1p3/3n2B1/3P4/1BN2N2/PP3PPP/R2QR1K1 w - - 7 12" cases="d5,d4"
Dans le camp d'en face se tient **Aron Nimzowitsch**. Lui ne voit pas d'abord le héros, mais la case qui est devant lui. Dans *Mon système*, il enseigne à **bloquer** le pion isolé : poser une pièce juste devant lui, de préférence un cavalier, pour qu'il ne puisse plus avancer. Ici, une position d'école : le cavalier noir d5 tient le pion d4 immobile. C'est le [[blocus]]. Les deux maîtres ne se sont jamais mis d'accord. Les échecs modernes leur donnent raison à tous les deux, ce qui ne les aurait sans doute contentés ni l'un ni l'autre.
:::

::: qcm reponse="c"
Que recommande Nimzowitsch contre un pion isolé ?
- [a] Le prendre tout de suite, quel qu'en soit le prix
- [b] Ouvrir le jeu à l'aile roi pour attaquer ailleurs
- [c] Le bloquer en posant une pièce juste devant lui
:::

# Théorie

::: position fen="r1bq1rk1/1p2bppp/p1n1pn2/6B1/3P4/1BN2N2/PP3PPP/R2Q1RK1 w - - 5 11" cases="d4,c5,e5,d5" eval="="
**Quoi.** Un pion isolé est un pion qui n'a **aucun pion de son camp sur les deux colonnes voisines**. Ici, le pion blanc d4 n'a pas de pion blanc sur la colonne *c*, ni sur la colonne *e*. C'est le cas le plus fréquent, le **pion dame isolé**, qui naît dans de nombreuses ouvertures (gambit dame, Caro-Kann, sicilienne Alapine…). Regarde les cases qui l'entourent : il soutient c5 et e5, deux bonnes cases pour les pièces blanches. Mais la case d5, juste devant lui, ne peut plus être gardée par un pion blanc, sauf si une prise ramène un jour un pion blanc sur la colonne *c* ou *e*. Stockfish juge la position égale.
:::

::: position fen="2rq1rk1/pb2bppp/1pn1pn2/8/3P4/P1NQ1N2/1PB2PPP/R1B1R1K1 w - - 4 14" cases="d4,e5,h7" fleches="c2h7,d4d5" eval="+="
**Pourquoi il est fort.** Le pion isolé donne trois choses. **De l'espace** : il tient c5 et e5, et le cavalier f3 peut sauter en e5. **Des lignes** : la colonne *c* est ouverte, et la colonne *e* est à moitié ouverte pour les Blancs (il n'y reste que le pion noir e6), si bien que la tour e1 vise déjà le camp noir. **Une percée** : le pion peut avancer en d5 pour ouvrir le jeu au moment choisi. Ici, la dame d3 et le fou c2 forment une [[batterie]] vers h7, que seuls le cavalier f6 et le roi défendent. Le matériel est égal ; Stockfish donne l'avantage aux Blancs, parce que tout est prêt pour la percée.
:::

::: position fen="3r4/pp3ppp/4pk2/3n4/3P4/4B3/PP3PPP/3R2K1 w - - 0 25" cases="d4,d5" fleches="d5e3" eval="=+"
**Pourquoi il est faible.** Aucun pion ne peut le protéger : seules des pièces le défendent, et elles deviennent passives. La case devant lui, d5, est une case de [[blocus]] idéale : un cavalier noir en fait son [[avant-poste]], et aucun pion blanc ne peut plus le chasser, sauf si une prise ramène un pion blanc sur la colonne *c* ou *e*. Plus il y a d'échanges, plus le pion est seul. Ici, dans cette [[finale]], le matériel est égal (tour et fou contre tour et cavalier, six pions chacun). Le cavalier noir trône en d5, le roi noir est plus actif, et dès que le cavalier quittera d5, la tour d8 attaquera le pion, ce qui attachera la tour blanche à sa défense. Les Noirs sont mieux.
:::

::: position fen="2rq1rk1/pb2bp1p/1pn1pnp1/6B1/3P4/P1NQ1N2/1PB2PPP/R3R1K1 w - - 0 15" cases="e5,d5" fleches="h2h4,d4d5,f3e5"
**Comment jouer avec le pion isolé.** Ton atout est dynamique : il fond si tu attends.
1. **Garde les pièces** sur l'échiquier. Chaque échange rapproche la finale, où le pion est faible.
2. **Attaque le roi** : [[batterie]] dame-fou sur la diagonale b1-h7, cavalier en e5, tour sur la colonne *e*. Ici, les Noirs ont dû jouer …g6, et les Blancs peuvent même lancer le pion h.
3. **Prépare la percée d5**, et joue-la quand tes pièces sont prêtes à profiter des lignes ouvertes.
:::

::: position fen="r1bq1rk1/pp3pp1/2n1pb1p/3n4/3P4/P1NB1N2/1PQ2PPP/R1BR2K1 b - - 1 12" cases="d5,d4" fleches="f6d4,c6d4"
**Comment jouer contre le pion isolé.** Change de camp : ici, tu as les Noirs, et tu joues contre le pion d4.
1. **Bloque** la case d5 avec une pièce, de préférence un cavalier : c'est fait.
2. **Échange les pièces**, surtout celles qui attaquent ton roi. Chaque échange affaiblit le pion.
3. **Attaque le pion** : le fou f6 et le cavalier c6 le visent déjà ; une tour viendra en d8 après un coup de dame.
:::

::: position fen="r1bq1rk1/pp2bppp/2n1p3/3n4/3P4/P1NB1N2/1P3PPP/R1BQ1RK1 b - - 0 10" cases="d5" eval="="
**Quand ça ne marche pas.** Ni la force ni la faiblesse ne sont automatiques. Ici, toutes les pièces sont encore là et le cavalier noir bloque d5 : le pion d4 ne peut plus avancer, mais il n'est pas encore attaqué. Stockfish juge la position égale. Le pion isolé n'est une force que si ses pièces sont actives et la percée possible ; il n'est une faiblesse que si l'adversaire peut le bloquer, l'attaquer et échanger les pièces. Juge chaque position, pas l'étiquette.
:::

::: qcm reponse="b"
Le camp qui a un pion isolé doit-il chercher les échanges de pièces ?
- [a] Oui, la finale lui est toujours favorable
- [b] Non, en général il garde les pièces pour jouer l'attaque et la percée
- [c] Oui, car un pion isolé devient passé quand les pièces disparaissent
> Chaque échange rapproche la finale, où le pion isolé n'est plus qu'une cible.
:::

# Démonstration

::: ligne fen="2rq1rk1/pb2bppp/1pn1pn2/8/3P4/P1NQ1N2/1PB2PPP/R1B1R1K1 w - - 4 14" coups="d4d5 e6d5 c1g5"
**La percée d5.** Reprends la position de la Théorie. Les pièces blanches sont prêtes : le pion avance.
- Le pion isolé avance et attaque le cavalier c6 et le pion e6. Si …Cxd5, le cavalier f6 abandonne la défense de h7, et Dxh7 serait mat.
- La prise la plus naturelle. Mais elle ouvre la colonne *e* : la tour e1 regarde maintenant le fou e7.
- Le fou menace Fxf6, qui chasse le dernier défenseur de h7. Les Noirs n'ont pas de bonne parade.
:::

::: position fen="2rq1rk1/pb2bppp/1pn2n2/3p2B1/8/P1NQ1N2/1PB2PPP/R3R1K1 b - - 1 15" cases="f6,h7,e7" fleches="g5f6,d3h7,e1e7" eval="+-"
**Le bilan.** Les Blancs ont donné leur pion isolé, mais toutes leurs pièces sont entrées en jeu d'un coup : la tour e1 sur la colonne ouverte, le fou g5 contre le cavalier f6, la batterie contre h7. Les Noirs ont un pion de plus et une position perdue. Voilà le pion isolé dans son meilleur rôle : non pas un pion à garder, mais un bélier qui ouvre les portes.
:::

::: qcm reponse="a" fen="2rq1rk1/pb2bppp/1pn2n2/3p2B1/8/P1NQ1N2/1PB2PPP/R3R1K1 b - - 1 15"
Pourquoi la percée d5 a-t-elle si bien marché ici ?
- [a] Les pièces blanches étaient prêtes à profiter des lignes ouvertes
- [b] Parce qu'un pion qui avance gagne toujours du matériel
- [c] Parce que les Noirs n'avaient plus de dame
> Une percée ne vaut que par les pièces qui attendent derrière elle.
:::

# Exercices

::: coup fen="r1bq1rk1/1p2bppp/p1n1pn2/6B1/3P4/1BN2N2/PP3PPP/R2QR1K1 b - - 6 11" solution="f6d5" moteur="plan"
Tu as les Noirs. Bloque le pion isolé : installe ton cavalier sur la case juste devant lui.
> Indice : le cavalier f6 va en d5. Aucun pion blanc ne peut plus l'en chasser, sauf si une prise en ramène un sur la colonne c ou e.
:::

::: coup fen="r1bq1rk1/1p2bppp/p3pn2/6B1/1n1P4/1BN2N2/PP2QPPP/R4RK1 w - - 7 12" solution="f3e5" moteur="plan"
Le pion d4 soutient la case e5. Installe-y ton cavalier, au plus près du roque noir.
> Indice : le cavalier f3.
:::

::: coup fen="r1bq1rk1/4bppp/p1n1pn2/1p4B1/3P4/1BN2N2/PP3PPP/R2QR1K1 w - - 0 12" solution="d4d5" moteur="plan"
Les Noirs n'ont pas encore bloqué la case d5. Pousse ton pion isolé pour ouvrir le jeu vers tes pièces.
> Indice : d4-d5. Le fou b3 et la tour e1 profiteront des lignes ouvertes.
:::

::: qcm reponse="b" fen="r1bq1rk1/1p2bppp/p1n1pn2/6B1/3P4/1BN2N2/PP3PPP/R2Q1RK1 w - - 5 11"
Pourquoi la case d5 est-elle une bonne case pour un cavalier noir ?
- [a] Parce qu'elle est au centre, et que toutes les cases du centre sont des avant-postes
- [b] Aucun pion blanc ne peut plus l'attaquer : les Blancs n'ont ni pion c ni pion e
- [c] Parce que le pion d4 la protège
> Sans pion blanc sur les colonnes c et e, aucun pion blanc ne peut plus toucher d5, sauf si une prise en ramène un sur l'une de ces colonnes : c'est la case de blocus idéale.
:::

::: qcm reponse="c"
Les Blancs ont un pion isolé en d4. Quelle colonne est à moitié ouverte pour eux, dans la structure habituelle où les Noirs ont un pion en e6 ?
- [a] La colonne d
- [b] La colonne a
- [c] La colonne e
> Il ne reste sur la colonne e que le pion noir e6 : une tour blanche en e1 le vise. La colonne d, elle, est à moitié ouverte pour les Noirs, qui y attaquent d4.
:::

# Pièges

::: position fen="r2q1rk1/pb2bppp/1pn1pn2/8/3P4/P1NQ1N2/1PB2PPP/R1B1R1K1 b - - 3 13" cases="d5,h7" fleches="f6d5,d3h7" eval="+="
**Bloquer au mauvais moment.** Tu as les Noirs. Le blocus en d5 est une bonne idée… en général. Ici, la dame d3 et le fou c2 visent h7, et c'est le cavalier f6 qui le défend. S'il saute en d5, h7 reste sans défenseur. Félicite ton cavalier pour son sens du devoir : il bloque le pion et laisse son roi seul. Avant de jouer le coup « de la leçon », demande-toi ce que la pièce cesse de garder en partant.
:::

::: position fen="8/pp3ppp/4pk2/8/3P4/8/PP3PPP/6K1 w - - 0 25" cases="d4" eval="=+"
**Tout échanger avec le pion isolé.** Les Blancs ont échangé toutes les pièces. Le matériel est égal, mais le pion d4 ne peut plus être défendu que par le roi, et le roi noir, plus près, attend déjà. Le camp du pion isolé a eu l'excellente idée de supprimer tout son jeu dynamique : il ne lui reste que la faiblesse. Les Noirs sont mieux.
:::

::: coup fen="r2q1rk1/pb2bppp/1pn1p3/3n4/3P4/P1NQ1N2/1PB2PPP/R1B1R1K1 w - - 4 14" solution="d3h7"
Les Noirs ont bloqué d5 avec leur cavalier f6. Profites-en : mate en un coup.
> Indice : la batterie dame-fou sur la diagonale b1-h7.
:::

# Limites

::: position fen="r1bqk2r/1p2bppp/p1n1pn2/8/3P4/1BN2N2/PP3PPP/R1BQ1RK1 w kq - 3 10" cases="d4" eval="="
**Une affaire de goût, pas une erreur.** Ce pion isolé naît d'une ligne du gambit dame accepté que les meilleurs joueurs du monde jouent des deux côtés. Stockfish la juge égale. Le pion isolé n'est ni une faute ni une recette : c'est un pacte. Tu prends l'activité maintenant, tu acceptes la faiblesse plus tard.
:::

::: position fen="r1bq1rk1/pp2bppp/2n1p3/8/3P4/P1PB1N2/5PPP/R1BQ1RK1 b - - 0 11" cases="c3,d4" fleches="c3c4"
**Une structure qui se transforme.** Les Noirs viennent d'échanger leur cavalier d5 contre le cavalier c3, et le pion b a repris en c3. Le pion d4 n'est plus isolé : le pion c3 le soutient. Si les Blancs poussent ensuite c4, ils auront deux pions côte à côte en c4 et d4, sans voisins : des **pions pendants**, le sujet du prochain module. Un échange change la structure, et donc le plan : ce qui valait contre le pion isolé ne vaut plus forcément.
:::

::: qcm reponse="a"
Un pion isolé est-il toujours une faiblesse qui fait perdre ?
- [a] Non : avec des pièces actives, il donne de l'espace, des lignes et une percée
- [b] Oui, il faut toujours l'éviter dans ses ouvertures
- [c] Non, il est toujours une force, même en finale
> C'est un pacte : de l'activité tant qu'il reste des pièces, une faiblesse quand elles disparaissent.
:::

# Évaluation

::: coup fen="2rq1rk1/pb3p1p/1pnbpnp1/6B1/3P4/P1NQ1N2/1PB2PPP/3RR1K1 w - - 2 16" solution="d4d5"
Tes pièces sont toutes prêtes. Trouve le coup qui gagne.
> Indice : le pion isolé avance et attaque le cavalier c6.
:::

::: coup fen="2rq1rk1/pb2bp1p/1pn1pnp1/1Q4B1/3P4/P1N2N2/1PB2PPP/R3R1K1 b - - 1 15" solution="c6d4"
Tu as les Noirs. La dame blanche a quitté d3 : le pion isolé n'a plus qu'un défenseur. Gagne du matériel.
> Indice : compte les attaquants et les défenseurs de d4.
:::

::: coup fen="2rq1rk1/pb2bp1p/1pn2np1/3p2B1/8/P1NQ1N2/1PB2PPP/R3R1K1 w - - 0 16" solution="e1e7"
Les Blancs ont percé en d5 et la colonne e s'est ouverte. Trouve le coup qui gagne du matériel.
> Indice : supprime le défenseur du cavalier f6.
:::

::: coup fen="r1bqrbk1/pp3pp1/2n2n1p/3p4/3N4/2N1B1P1/PP2PPBP/2RQ1RK1 w - - 4 13" solution="d1b3" moteur="plan"
Les Noirs ont le pion isolé d5, et ton cavalier d4 le bloque. Attaque ce pion avec ta dame : le fou g2 le vise déjà.
:::

::: coup fen="r1bq1rk1/1p2bppp/p3pn2/n5B1/3P4/1BN2N2/PP2QPPP/R4RK1 w - - 7 12" solution="b3c2" moteur="plan"
Ton fou b3 est attaqué. Recule-le sur la diagonale qui vise h7 et le roque noir.
:::

::: qcm reponse="d"
Les Blancs ont un pion isolé en d4. Laquelle de ces cases est la case de blocus idéale pour un cavalier noir ?
- [a] e5
- [b] c5
- [c] e3
- [d] d5
> Aucun pion blanc ne peut plus attaquer d5, sauf si une prise en ramène un sur la colonne c ou e. e5 et c5, au contraire, sont soutenues par le pion d4 : ce sont de bonnes cases pour les Blancs ; e3 est gardée par le pion f2.
:::

::: qcm reponse="a"
Tu joues contre un pion isolé. Quel plan suis-tu ?
- [a] Bloquer la case devant lui, échanger des pièces, puis l'attaquer
- [b] Garder toutes les pièces et ouvrir le jeu au plus vite
- [c] Pousser tes pions de l'aile roi vers son roque, sans t'occuper du pion
> On bloque, on échange, on attaque : la faiblesse grandit à chaque pièce qui disparaît.
:::

::: qcm reponse="b"
Le pion isolé est-il plus faible en milieu de partie ou en finale ?
- [a] En milieu de partie, quand toutes les pièces peuvent l'attaquer
- [b] En finale, quand ses pièces ne trouvent plus de jeu actif pour compenser
- [c] Ni l'un ni l'autre : sa force ne change jamais
> En milieu de partie, il donne espace et attaque. En finale, il ne reste que la cible.
:::

::: qcm reponse="c"
Le camp du pion isolé a ses pièces prêtes, et la case devant le pion n'est pas bloquée. Quel est souvent le coup thématique ?
- [a] Échanger les dames
- [b] Reculer le fou en première rangée
- [c] La percée : le pion isolé avance
> La percée ouvre les lignes au moment où les pièces sont prêtes à en profiter.
:::

# À retenir

::: position fen="r1bq1rk1/1p2bppp/p1n1pn2/6B1/3P4/1BN2N2/PP3PPP/R2Q1RK1 w - - 5 11" cases="d4,d5"
**Le pion isolé.** Un pion sans pion de son camp sur les colonnes voisines. Aucun pion ne peut le défendre, et la case devant lui (ici d5) est une case de blocus dont l'adversaire peut faire un [[avant-poste]].
:::

::: position fen="2rq1rk1/pb2bppp/1pn1pn2/8/3P4/P1NQ1N2/1PB2PPP/R1B1R1K1 w - - 4 14" fleches="c2h7,d4d5"
**Sa force.** De l'espace (les cases c5 et e5), des colonnes pour les tours, une percée possible en d5. Le camp du pion garde les pièces, attaque le roi et prépare la percée.
:::

::: position fen="r1bq1rk1/pp3pp1/2n1pb1p/3n4/3P4/P1NB1N2/1PQ2PPP/R1BR2K1 b - - 1 12" cases="d5,d4"
**Le jouer contre.** Bloquer la case devant lui avec un cavalier, échanger les pièces, puis attaquer le pion avec les tours et les pièces mineures.
:::

::: position fen="3r4/pp3ppp/4pk2/3n4/3P4/4B3/PP3PPP/3R2K1 w - - 0 25" cases="d4"
**Sa faiblesse.** Plus les pièces s'échangent, plus le pion est seul. En finale, il n'est plus qu'une cible, défendue par des pièces devenues passives.
:::

# Bonus

::: coup fen="r1bq1rk1/1p2bppp/p1n1pn2/6B1/3P4/1BN2N2/PP3PPP/2RQ1RK1 b - - 6 11" solution="f6d5" moteur="plan"
Tu as les Noirs. Bloque le pion isolé avec ton cavalier.
:::

::: coup fen="rnbqk2r/pp2bppp/4pn2/3P4/3P4/2N2N2/PP3PPP/R1BQKB1R b KQkq - 0 7" solution="f6d5" moteur="plan"
Tu as les Noirs. Reprends en d5 avec ton cavalier : les Blancs gardent un pion isolé en d4, et tu le bloques tout de suite.
> Indice : le cavalier f6.
:::

::: coup fen="r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2NB1N2/PP3PPP/R1BQ1RK1 b - - 0 10" solution="c6b4" moteur="plan"
Tu as les Noirs. Contre le pion isolé, cherche les échanges : attaque avec ton cavalier c6 le fou d3, qui vise ton roque.
:::

::: coup fen="r1bqr1k1/pp2bpp1/2n2n1p/3p4/3N4/2N1B1P1/PP2PPBP/R2Q1RK1 w - - 2 12" solution="a1c1" moteur="plan"
Les Noirs ont un pion isolé en d5. Place ta tour a1 sur la colonne c, ouverte.
:::

::: coup fen="r2q1rk1/pb2bppp/1pn1pn2/8/3P4/P1N2N2/1PB2PPP/R1BQR1K1 w - - 2 13" solution="d1d3" moteur="plan"
Forme une batterie dame-fou avec le fou c2, sur la diagonale b1-h7.
:::

::: coup fen="2rq1rk1/pb2bp1p/1pn1pnp1/6B1/3P4/P1NQ1N2/1PB2PPP/3RR1K1 b - - 1 15" solution="f6d5" moteur="plan"
Tu as les Noirs. Ton pion g6 ferme la diagonale b1-h7 : le blocus est sans danger. Installe ton cavalier devant le pion isolé.
:::

::: qcm reponse="b"
Quelle ouverture porte le nom du grand défenseur du pion isolé ?
- [a] La défense Philidor
- [b] La défense Tarrasch
- [c] La défense Nimzo-indienne
> Dans la défense Tarrasch (1.d4 d5 2.c4 e6 3.Cc3 c5), les Noirs acceptent souvent un pion isolé en d5 contre un jeu libre.
:::

::: qcm reponse="c"
Comment s'appelle le fait de poser une pièce juste devant un pion adverse pour l'immobiliser ?
- [a] Le clouage
- [b] La percée
- [c] Le blocus
> Le blocus : le pion ne peut plus avancer, et la pièce qui le bloque est souvent à l'abri des pions adverses.
:::

::: qcm reponse="a"
Pourquoi le cavalier est-il le meilleur bloqueur ?
- [a] Il garde toute son activité, même posé devant le pion
- [b] Parce qu'il est la pièce la plus forte de l'échiquier
- [c] Parce qu'un fou ne peut pas se poser devant un pion
> Le cavalier saute par-dessus le pion qu'il bloque : sa portée n'en souffre pas, alors qu'une tour ou une dame bloqueuses perdent leur ligne.
:::

::: qcm reponse="d"
Un pion isolé naît en d4. Quelles cases soutient-il pour les pièces de son camp ?
- [a] d5 et d6
- [b] c3 et e3
- [c] b5 et f5
- [d] c5 et e5
> Un pion prend en diagonale vers l'avant : d4 soutient c5 et e5.
:::

::: qcm reponse="b"
Les Blancs ont un pion isolé en d4. Les Noirs échangent un cavalier en c3, et le pion b reprend. Que devient le pion d4 ?
- [a] Il reste isolé
- [b] Il n'est plus isolé : le pion c3 peut le soutenir
- [c] Il devient un pion passé
> Le pion b, en reprenant, a changé de colonne : il est maintenant voisin du pion d.
:::

::: qcm reponse="c"
Dans la position de la Démonstration, après d5 exd5 Fg5, quelle menace pèse sur les Noirs ?
- [a] Gagner la dame par une fourchette du cavalier
- [b] Promouvoir un pion
- [c] Fxf6, puis la dame mate en h7
> Le fou chasse le dernier défenseur de h7 ; la batterie dame-fou fait le reste.
:::
