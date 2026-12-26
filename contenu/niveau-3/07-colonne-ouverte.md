---
id: n3-colonne-ouverte
titre: La colonne ouverte
ordre: 7
---
# Histoire

Dans le [[shatranj]], la tour s'appelait *rukh*, le char. Elle filait déjà en ligne droite d'un bord à l'autre, comme aujourd'hui : les siècles ont transformé la dame et le fou, mais ils ont laissé le char tel qu'il était. Il lui manquait seulement une route.

::: position fen="6k1/pp3ppp/8/8/8/8/PP3PPP/R2R2K1 w - - 0 1" cases="d2,d3,d4,d5,d6,d7,d8"
Car la tour naît dans un coin, derrière ses pions, et elle y attend souvent la moitié de la partie. Pour qu'elle entre enfin en scène, il faut qu'une [[colonne]] s'ouvre devant elle. Ici, une position d'école : la tour d1 voit toute la colonne jusqu'à d8 ; la tour a1, derrière son pion, ne voit que b1 et c1.
:::

::: position fen="6k1/pp3ppp/8/8/8/8/PP3PPP/R2R2K1 w - - 0 1" cases="d7,d8" fleches="d1d7"
Au XXᵉ siècle, **Aron Nimzowitsch** consacre à la [[colonne-ouverte|colonne ouverte]] l'un des premiers chapitres de *Mon système*. Il y fixe un but simple : une colonne ne sert pas à être occupée, elle sert à **entrer**. La tour qui la remonte doit finir sur la septième ou la huitième [[rangee|rangée]], dans le camp adverse. Une colonne qui ne mène nulle part n'est qu'un couloir sans porte.
:::

::: qcm reponse="a"
Selon Nimzowitsch, à quoi sert une colonne ouverte ?
- [a] À faire entrer une tour dans le camp adverse
- [b] À abriter son roi derrière une tour, loin des pions adverses
- [c] À pousser un pion jusqu'à la promotion sans être gêné
:::

# Théorie

::: position fen="r4rk1/ppp2ppp/2n1b3/4p3/4P3/2N1B3/PPP2PPP/3R1RK1 w - - 0 14" cases="d2,d3,d4,d5,d6,d7,d8" eval="="
**Quoi.** Une colonne ouverte est une colonne sans aucun pion, ni blanc ni noir. Ici, les pions d ont disparu : la colonne *d* est ouverte. Une tour posée dessus agit sur toute sa longueur. La tour d1 l'occupe déjà, mais rien n'empêche encore une tour noire de venir en d8 : la position est égale. Ne la confonds pas avec la [[colonne-a-moitie-ouverte|colonne à moitié ouverte]], où il reste un pion adverse, que la tour vise.
:::

::: position fen="rn3rk1/1p3pp1/1B4bp/p3p3/4P3/2N5/PP3PPP/3R1RK1 w - - 0 18" cases="d8,a8" fleches="d1d2,f1d1" eval="+="
**Pourquoi c'est fort, et comment s'en servir.** Une tour a besoin de lignes ouvertes : derrière ses pions, elle ne fait rien. Sur une colonne ouverte, elle menace d'entrer dans le camp adverse. La méthode, en quatre temps :
1. **Occupe** la colonne la première.
2. **Contrôle la case où l'adversaire voudrait opposer sa tour.** Ici, le fou b6 tient d8 : si une tour noire y vient, il la prend.
3. **Double tes tours** : deux [[tours-doublees|tours doublées]] l'une derrière l'autre tiennent la colonne même si l'adversaire en conteste une.
4. **Entre** par une case que l'adversaire ne contrôle pas, le plus souvent sur la septième rangée.

Ici, la tour a8 noire est gênée par son propre cavalier, et la tour f8 ne peut pas venir en d8 sans y être prise. Le matériel est égal ; Stockfish préfère les Blancs.
:::

::: position fen="r6r/ppp1kppp/2n1b3/4p3/4P3/4BN2/PPP2PPP/R2R2K1 w - - 0 15" cases="d6,d7,d8" eval="="
**Quand ça ne marche pas.** Les Blancs tiennent la colonne *d*, mais toutes les cases d'entrée sont gardées. d8 : par le roi et le cavalier c6. d7 : par le roi et le fou e6. d6 : par le roi et le pion c7. La tour d1 peut aller et venir, elle n'entrera nulle part. Une colonne ouverte sans case d'entrée ne donne rien : la position est égale.
:::

::: qcm reponse="b"
Les Blancs ont une tour sur la colonne d ouverte. Les Noirs contrôlent d6, d7 et d8. Que vaut cette colonne ?
- [a] Elle gagne la partie, car une colonne ouverte est toujours un avantage décisif
- [b] Pas grand-chose tant qu'aucune case d'entrée n'est libre
- [c] Elle permet de promouvoir un pion
> Une colonne sert à entrer. Si toutes les portes sont fermées, la tour reste dehors.
:::

# Démonstration

::: ligne fen="rn3rk1/1p3pp1/1B4bp/p3p3/4P3/2N5/PP3PPP/3R1RK1 w - - 0 18" coups="d1d2 b8c6 f1d1 f7f6 d2d7"
**Occuper, doubler, entrer.** Les Blancs appliquent la méthode.
- La tour d1 avance d'une case pour laisser la place à sa voisine.
- Les Noirs développent enfin leur cavalier. Le cavalier c6 couvre d8 ; mais une tour noire en d8 serait toujours prise par le fou b6.
- Les tours sont doublées. Les Noirs ne peuvent plus contester la colonne sans perdre la [[qualite|qualité]].
- Les Noirs donnent de l'air à leur roi.
- La tour entre sur la septième rangée. Elle attaque le pion b7 et, depuis que le pion f est parti, le pion g7.
:::

::: position fen="r4rk1/1p1R2p1/1Bn2pbp/p3p3/4P3/2N5/PP3PPP/3R2K1 b - - 1 20" cases="d7,b7" eval="+="
**Le bilan.** La tour d7, soutenue par la tour d1, est entrée chez l'adversaire. Elle attaque le pion b7, que les Noirs doivent défendre, et leurs pièces deviennent passives. Le matériel est toujours égal ; les Blancs sont mieux.
:::

::: qcm reponse="c" fen="r4rk1/1p1R2p1/1Bn2pbp/p3p3/4P3/2N5/PP3PPP/3R2K1 b - - 1 20"
Pourquoi les Noirs n'ont-ils pas pu opposer une tour en d8 ?
- [a] Parce qu'une tour ne peut jamais aller sur la huitième rangée
- [b] Parce que leur roi était en échec
- [c] Parce que le fou b6 tenait la case d8
> Une tour noire en d8 aurait été prise par le fou : c'est la deuxième étape de la méthode.
:::

# Exercices

::: coup fen="r4rk1/ppp2ppp/2n1b3/4p3/4P3/2N1B3/PPP2PPP/R4RK1 w - - 0 14" solution="a1d1|f1d1" moteur="plan"
La colonne d est ouverte et personne ne l'occupe. Mets-y une tour.
> Indice : l'une ou l'autre de tes tours peut y aller.
:::

::: coup fen="2r2rk1/ppp2ppp/2n1b3/4p3/4P3/2N1B3/PPPR1PPP/5RK1 w - - 0 15" solution="f1d1" moteur="plan"
Ta tour d2 occupe la colonne d. Double tes tours.
> Indice : la tour f1 vient derrière la tour d2.
:::

::: coup fen="r4rk1/1p4p1/1Bn2pbp/p3p3/4P3/2N5/PP1R1PPP/3R2K1 w - - 0 20" solution="d2d7" moteur="plan"
Tes tours sont doublées sur la colonne d. Entre sur la septième rangée.
> Indice : la tour d2 va en d7.
:::

::: qcm reponse="a"
Que veut dire « doubler les tours » ?
- [a] Placer ses deux tours l'une derrière l'autre sur une colonne
- [b] Échanger ses deux tours contre la dame adverse, quand c'est possible
- [c] Mettre ses tours sur deux colonnes voisines, côte à côte
> Deux tours sur la même colonne se soutiennent : si l'adversaire en échange une, l'autre reprend et garde la colonne.
:::

::: qcm reponse="d"
Tu as une tour sur une colonne ouverte. L'adversaire y oppose sa tour, et tu n'en as qu'une. Que se passe-t-il le plus souvent ?
- [a] Tu gagnes la tour adverse, puisque tu étais là le premier
- [b] La colonne devient fermée, et plus aucune tour ne peut y passer
- [c] Ta tour doit reculer, car une tour ne peut pas être échangée
- [d] Les tours s'échangent, et la colonne revient à celui qui reprend
> Une colonne contestée se vide par les échanges ; c'est pourquoi on double les tours.
:::

# Pièges

::: position fen="2r2rk1/pp3ppp/8/8/8/8/PP1R1PPP/3R2K1 b - - 0 24" cases="d8,g8" eval="="
**Contester la colonne sans regarder sa dernière rangée.** Les Blancs ont doublé leurs tours. La position est égale, et les Noirs veulent opposer une tour en d8. Avant, regarde le roi g8 : ses pions f7, g7 et h7 n'ont pas bougé. Il n'a aucune case de fuite, aucune [[luft]].
:::

::: position fen="2rr2k1/pp3ppp/8/8/8/8/PP1R1PPP/3R2K1 w - - 1 25" suite="d2d8 c8d8 d1d8" cases="d8,g8" eval="#"
Les Noirs ont joué …Tfd8. Deux tours blanches attaquent la tour d8, qui n'est défendue qu'une fois, par la tour c8. Après les échanges, la dernière tour blanche arrivera en d8 avec échec, et le roi n'aura aucune case. Les Blancs ont un mat forcé : c'est le [[mat-du-couloir|mat du couloir]].
:::

::: coup fen="2rr2k1/pp3ppp/8/8/8/8/PP1R1PPP/3R2K1 w - - 1 25" solution="d2d8 c8d8 d1d8"
Remercie les Noirs d'avoir contesté la colonne. Mate en deux coups.
> Indice : prends en d8 avec échec.
:::

# Limites

::: position fen="2rr2k1/4bppp/2p1p3/3n4/8/4BN2/PP1R1PPP/3R2K1 w - - 0 18" cases="d5" fleches="d2d5" eval="="
**Une colonne bouchée.** Les Blancs ont doublé leurs tours, mais le cavalier noir s'est posé en d5, soutenu par les pions c6 et e6 : aucun pion blanc ne peut le chasser. Les tours blanches butent contre lui. Une pièce installée sur la colonne, sur un [[avant-poste]], la ferme aussi bien qu'un pion. Stockfish juge la position égale.
:::

::: position fen="2r2rk1/pp3ppp/2nqpn2/3p4/3P4/2NQPN2/PP3PPP/2R2RK1 w - - 4 13" cases="c1,c8" eval="="
**Une colonne pour deux.** Dans cette variante d'échange de la Slave, les pions c ont disparu dès le troisième coup. Les deux camps ont placé une tour sur la colonne *c*. Personne ne peut entrer : si une tour avance, elle sera échangée. La structure est symétrique, et Stockfish juge la position égale. Une colonne ouverte ne profite qu'à celui qui peut la tenir seul.
:::

::: qcm reponse="b"
Les deux camps ont chacun une tour sur la même colonne ouverte, et la position est symétrique. Que faut-il en penser ?
- [a] Celui qui a le trait gagne la colonne, et donc la partie
- [b] Elle ne donne d'avantage à personne tant que personne ne la tient seul
- [c] Il faut toujours échanger les tours tout de suite, sans réfléchir
> Une colonne contestée à armes égales s'équilibre : on cherche alors un autre élément.
:::

# Évaluation

::: coup fen="r2r2k1/5ppp/p7/8/3Q4/2N5/Pq3PPP/3R2K1 w - - 0 24" solution="d4d8 a8d8 d1d8"
La dame noire est partie chercher des pions en b2. Félicite-la, puis profite de la colonne d. Mate en deux coups.
> Indice : la dame se sacrifie en d8.
:::

::: coup fen="r2q1rk1/pp3ppp/2p5/3n4/8/2P2NQ1/PP3PPP/3RR1K1 w - - 0 16" solution="c3c4"
Ta tour d1 occupe la colonne ouverte. Derrière le cavalier d5, il y a la dame noire. Gagne une pièce.
> Indice : un pion attaque le cavalier cloué.
:::

::: coup fen="2r4k/ppqn1p1p/7Q/8/8/8/PPP2P1P/6RK w - - 0 25" solution="h6g7"
La colonne g est ouverte à côté du roi noir, et ta tour l'occupe. Mate en un coup.
:::

::: coup fen="r4rk1/pp3ppp/2nqpn2/3p4/3P4/2NQPN2/PP3PPP/R4RK1 w - - 2 12" solution="a1c1|f1c1" moteur="plan"
Dans cette variante d'échange de la Slave, la colonne c est ouverte. Occupe-la la première.
:::

::: coup fen="r4rk1/pp3ppp/2nqpn2/3p4/3P4/2NQPN2/PP3PPP/2R2RK1 b - - 3 12" solution="a8c8|f8c8" moteur="plan"
Tu as les Noirs. La tour blanche vient d'occuper la colonne c. Oppose-lui une tour.
:::

::: qcm reponse="c"
Qu'est-ce qu'une colonne ouverte ?
- [a] Une colonne où il ne reste que des pions adverses
- [b] Une colonne où les deux camps ont une tour
- [c] Une colonne sans aucun pion
> S'il reste un pion adverse, la colonne est seulement à moitié ouverte.
:::

::: qcm reponse="a"
Avant d'opposer ta tour sur une colonne tenue par deux tours adverses, que vérifies-tu en premier ?
- [a] Que ton roi a une case de fuite
- [b] Que ta dame est bien sur une case blanche, loin des tours
- [c] Que tes pions de l'aile dame ont tous avancé d'une case
> Contre deux tours, une tour seule ne tient pas la case : si ton roi n'a pas d'air, le mat du couloir guette.
:::

::: qcm reponse="d"
Ta tour tient la colonne d, mais un cavalier adverse s'est installé en d5, soutenu par deux pions. Que faire ?
- [a] Pousser un pion en d4 pour fermer la colonne à tes tours
- [b] Échanger tes tours le plus vite possible, avant qu'il ne bouge
- [c] Continuer à doubler : deux tours finissent toujours par passer
- [d] Chercher à échanger ou à attaquer ce cavalier, ou jouer ailleurs
> La colonne est bouchée tant que le cavalier reste en d5 : il faut le supprimer ou changer de plan.
:::

# À retenir

::: position fen="r4rk1/ppp2ppp/2n1b3/4p3/4P3/2N1B3/PPP2PPP/3R1RK1 w - - 0 14" cases="d1,d8"
**La colonne ouverte.** Une colonne sans aucun pion. Une tour y agit sur toute sa longueur ; elle sert à entrer dans le camp adverse.
:::

::: position fen="rn3rk1/1p3pp1/1B4bp/p3p3/4P3/2N5/PP3PPP/3R1RK1 w - - 0 18" fleches="d1d2,f1d1"
**La méthode.** Occuper la colonne, contrôler la case où l'adversaire opposerait sa tour, doubler les tours, puis entrer par une case libre, souvent sur la septième rangée.
:::

::: position fen="r6r/ppp1kppp/2n1b3/4p3/4P3/4BN2/PPP2PPP/R2R2K1 w - - 0 15" cases="d6,d7,d8"
**Sans case d'entrée, rien.** Si l'adversaire tient toutes les cases d'entrée, la colonne ne donne aucun avantage. Une pièce sur un avant-poste peut aussi la boucher.
:::

::: position fen="2rr2k1/pp3ppp/8/8/8/8/PP1R1PPP/3R2K1 w - - 1 25" cases="g8"
**Attention à la dernière rangée.** Contester une colonne tenue par deux tours, avec un roi sans luft, mène au mat du couloir.
:::

# Bonus

::: coup fen="rn3rk1/1p3pp1/1B4bp/p3p3/4P3/2N5/PP3PPP/3R1RK1 w - - 0 18" solution="d1d2" moteur="plan"
Prépare le doublement de tes tours : avance ta tour d1 d'une case, pour que la tour f1 puisse venir derrière elle.
:::

::: coup fen="r1bq1rk1/pp1nbppp/2p1pn2/3p2B1/2PP4/2N1PN2/PP3PPP/2RQKB1R w K - 0 8" solution="c4d5" moteur="plan"
Ta tour c1 attend derrière ton pion c4. Échange ce pion en d5 pour ouvrir la route à ta tour.
:::

::: coup fen="rnbq1rk1/ppp2ppp/3b1n2/3p4/3P4/3B1N2/PPP2PPP/RNBQ1RK1 w - - 6 7" solution="f1e1" moteur="plan"
Dans cette variante d'échange de la française, la colonne e est ouverte. Occupe-la avec une tour.
:::

::: coup fen="rnbq1rk1/ppp2ppp/3b1n2/3p4/3P4/3B1N2/PPP2PPP/RNBQR1K1 b - - 7 7" solution="f8e8" moteur="plan"
Tu as les Noirs. Les Blancs viennent d'occuper la colonne e. Oppose-leur ta tour.
:::

::: coup fen="2rr2k1/4bppp/2p1pn2/8/8/4BN2/PP1R1PPP/3R2K1 b - - 0 17" solution="f6d5" moteur="plan"
Tu as les Noirs. Les tours blanches sont doublées sur la colonne d. Bouche-la avec ton cavalier, sur une case où aucun pion blanc ne peut l'attaquer.
:::

::: coup fen="r4rk1/ppp2ppp/2n1b3/4p3/4P3/2N1B3/PPPR1PPP/3R2K1 b - - 0 15" solution="f8d8" moteur="plan"
Tu as les Noirs. Les tours blanches sont doublées sur la colonne d. Oppose-leur ta tour f8 avant qu'elles n'entrent.
:::

::: qcm reponse="b"
Comment s'appelait la tour dans le shatranj ?
- [a] Le fers
- [b] Le rukh, le char
- [c] Le firzan
> Le rukh se déplaçait déjà comme la tour d'aujourd'hui. Le fers, ou firzan, est l'ancêtre de la dame.
:::

::: qcm reponse="c"
Quelle est la différence entre une colonne ouverte et une colonne à moitié ouverte ?
- [a] Aucune, ce sont deux noms différents pour la même chose
- [b] Une colonne à moitié ouverte n'a que quatre cases, au lieu de huit
- [c] La colonne à moitié ouverte garde un pion adverse
> Sur une colonne à moitié ouverte, ta tour fait pression sur le pion adverse qui y reste.
:::

::: qcm reponse="a"
Pourquoi double-t-on les tours sur une colonne ouverte ?
- [a] Pour garder la colonne si l'adversaire y oppose une tour
- [b] Pour protéger les pions de l'aile roi contre une attaque
- [c] Pour pouvoir roquer plus tard, de l'un ou de l'autre côté
> Si l'adversaire échange une tour, la seconde reprend et la colonne reste à toi.
:::

::: qcm reponse="d"
Quel livre de Nimzowitsch consacre un chapitre aux colonnes ouvertes ?
- [a] *L'Analyse du jeu des échecs*
- [b] Le *Livre des jeux* d'Alphonse X
- [c] Aucun : il ne s'intéressait qu'aux ouvertures
- [d] *Mon système*
> *Mon système*, paru en allemand à partir de 1925.
:::

::: qcm reponse="b"
Sur quelle rangée une tour blanche qui remonte une colonne ouverte cherche-t-elle le plus souvent à s'installer ?
- [a] La quatrième
- [b] La septième
- [c] La première
> Sur la septième rangée, elle attaque les pions adverses restés sur leur case de départ : c'est le sujet du module suivant.
:::

::: qcm reponse="c"
Un cavalier adverse bloque ta colonne en d5, soutenu par deux pions. Quelle pièce peut s'échanger contre lui ?
- [a] Uniquement un pion
- [b] Aucune : il est intouchable
- [c] Un cavalier, ou un fou de cases blanches
> d5 est une case blanche : un fou de cases blanches ou un cavalier peuvent s'échanger contre lui.
:::
