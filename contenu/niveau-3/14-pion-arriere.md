---
id: n3-pion-arriere
titre: Le pion arriéré et les cases faibles
ordre: 14
---
# Histoire

Dans les récits anciens, il y a toujours un retardataire : celui qui s'est attardé quand les autres marchaient, et qui voit l'armée s'éloigner sans pouvoir la rejoindre. Sur l'échiquier, ce retardataire a un nom : le pion arriéré. Ses voisins ont avancé, lui est resté en arrière, et la case devant lui, que personne ne garde plus, attire l'ennemi comme une porte entrouverte.

::: position fen="r2q1rk1/pp2bppp/2npbn2/4p3/4P3/1NN1B3/PPP1BPPP/R2Q1RK1 w - - 6 10" cases="d6,d5"
Pendant longtemps, les joueurs ont fui cette structure de la sicilienne : un [[pion-arriere|pion arriéré]] en d6, et devant lui un [[trou]] en d5. Au milieu du XXᵉ siècle, le Soviétique **Isaac Boleslavsky** ose la jouer avec les Noirs, en poussant tôt …e5. On parle encore aujourd'hui de « trou de Boleslavsky » pour la case d5. Son idée : la faiblesse est réelle, mais les pièces noires sont actives, et la percée …d5 peut un jour tout effacer.
:::

::: position fen="r1bqkb1r/5p1p/p1np4/1p1Npp2/4P3/N7/PPP2PPP/R2QKB1R w KQkq - 0 11" cases="d6,d5"
Une génération plus tard, dans les années 1970, **Evgueni Svechnikov** pousse l'audace plus loin, avec la variante qui porte son nom. Les Noirs y acceptent d'emblée le pion arriéré et le cavalier blanc en d5, contre la paire de fous et des pions qui avancent. Les manuels jugeaient ces positions douteuses. Les meilleurs joueurs du monde les jouent aujourd'hui des deux côtés ; les manuels, eux, ont été réimprimés.
:::

::: qcm reponse="b"
Comment appelle-t-on souvent la case d5 dans les siciliennes où les Noirs ont poussé …e5 ?
- [a] Le carré de Philidor, d'après le maître français
- [b] Le trou de Boleslavsky
- [c] La case de Tarrasch
:::

# Théorie

::: position fen="rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1B3/PPP1BPPP/R2Q1RK1 w - - 6 10" cases="d6,d5" eval="="
**Quoi.** Un pion arriéré est un pion **resté en arrière de ses voisins**, qu'**aucun pion ne peut plus protéger**, et qui **ne peut pas avancer sans être pris**. Ici, le pion noir d6. Les Noirs n'ont plus de pion c, et leur pion e est déjà en e5, devant lui : aucun pion ne pourra jamais le défendre. S'il avance en d5, le pion e4 le prend. La case d5, devant lui, est un trou : aucun pion noir ne la garde plus. Stockfish juge la position égale : les pièces noires tiennent encore d5.
:::

::: position fen="2rq1rk1/1p2bppp/p2p4/4p3/4P3/2N5/PPP1QPPP/3R1RK1 b - - 0 20" cases="d6" fleches="d1d6,c3d5" eval="+="
**Pourquoi il est faible (1) : une cible.** Le pion d6 est sur une [[colonne-a-moitie-ouverte|colonne à moitié ouverte]] pour les Blancs : la tour d1 le vise directement. Pour le garder, les Noirs doivent laisser des pièces en défense, comme le fou e7, devenu un [[mauvais-fou|mauvais fou]] derrière ses pions d6 et e5. Le matériel est égal (cavalier contre fou) ; Stockfish préfère les Blancs.
:::

::: position fen="3r2k1/1p2bppp/p2p4/3Np3/4P3/8/PPP2PPP/3R2K1 b - - 0 25" cases="d5" eval="+="
**Pourquoi il est faible (2) : la case devant lui.** La case d5 est devenue un [[avant-poste]] pour le cavalier blanc : aucun pion noir ne peut plus l'en chasser. Le cavalier y bloque le pion arriéré, qui ne bougera plus, et il rayonne vers b6, c7, e7 et f6. En face, le fou e7 garde le pion d6, mais personne ne garde le fou. Le matériel est égal ; Stockfish préfère les Blancs.
:::

::: position fen="r2q1rk1/pp2bppp/2npbn2/4p3/4P3/1NN1B3/PPPQBPPP/R4RK1 b - - 7 10" cases="c5,e5,d5" fleches="d6d5"
**Pourquoi il n'est pas toujours faible.** Le pion d6 a aussi ses mérites : il tient les cases c5 et e5, et soutient le pion e5, qui gêne les pièces blanches. Surtout, tant que les Noirs contrôlent d5 avec leurs pièces, ils menacent la **percée …d5**. Compte : le cavalier f6, le fou e6, et la dame d8 dès que le pion d aura avancé, contre le pion e4, le cavalier c3 et la dame d2. Trois contre trois. Si elle réussit, le pion arriéré disparaît, et le trou avec lui.
:::

::: position fen="r2q1rk1/1p2bppp/p2p1n2/4p3/4P3/1NN5/PPP1QPPP/3R1RK1 w - - 0 15" cases="d5,d6" fleches="c3d5,d1d3"
**Comment jouer contre.**
1. **Fixe-le** : contrôle d5 plus de fois que l'adversaire (une fois de plus suffit), pour que la percée …d5 ne soit jamais possible.
2. **Occupe la case devant lui**, de préférence avec un cavalier. S'il est échangé, un autre prend sa place.
3. **Attaque-le** avec les tours sur la colonne *d*, et échange les pièces qui le défendent.

**Comment jouer avec.** Garde les pièces qui contrôlent d5, n'échange pas ton fou de cases blanches sans raison, et prépare …d5 en comptant les attaquants et les défenseurs de la case.
:::

::: position fen="r4rk1/pp1bpp1p/2np1np1/q7/4P3/2NBB3/PPPQ1PPP/R4RK1 w - - 0 14" cases="h6,g7" fleches="e3h6" eval="+="
**Les cases faibles.** Un pion arriéré laisse un trou devant lui ; d'autres faiblesses touchent plusieurs cases à la fois. Ici, les Noirs ont joué …g6, puis perdu leur fou de cases noires. Les cases h6 et g7, qu'aucun pion noir ne peut plus garder, forment avec leurs voisines un [[complexe-de-cases-faibles|complexe de cases faibles]] autour du roi. Le fou e3 et la dame d2 visent ces cases : Fh6 attaquerait la tour f8 et préparerait l'arrivée de la dame. Le matériel est égal ; Stockfish préfère les Blancs.
:::

::: position fen="r4rk1/pp1bpp1p/3p1np1/q7/4P3/2NB4/PPPQ1PPP/R4RK1 w - - 0 14" cases="h6,g7" eval="="
**Quand ça ne marche pas.** Mêmes cases noires sans gardien, mais les Blancs n'ont plus, eux non plus, de fou de cases noires. Ils ont bien moins de moyens d'en profiter, et Stockfish juge la position égale. Une case faible n'est une faiblesse que si l'adversaire a une pièce capable de l'occuper ou de l'attaquer. De même, un pion arriéré que l'adversaire ne peut ni bloquer ni attaquer n'est qu'un pion un peu en retard.
:::

::: qcm reponse="c"
Quelles conditions font d'un pion un pion arriéré ?
- [a] Être sur une colonne ouverte, devant tous les autres pions de son camp, sans aucun voisin capable de le suivre ni de l'aider
- [b] Être doublé avec un autre pion de son camp
- [c] Être resté derrière ses voisins, sans protection possible par un pion, et ne pas pouvoir avancer sans être pris
> Le pion d6 de la sicilienne en est l'exemple type : le pion c a disparu, le pion e est passé devant lui.
:::

# Démonstration

::: ligne fen="r2q1rk1/pp2bppp/2npbn2/4p3/4P3/1NN1B3/PPPQBPPP/R4RK1 b - - 7 10" coups="d6d5 e4d5 f6d5 c3d5 d8d5" camp="noirs"
**La percée libératrice.** Tu as les Noirs. Les Blancs contrôlent d5 trois fois (pion e4, cavalier c3, dame d2), les Noirs deux fois (cavalier f6, fou e6). Mais quand le pion d avancera, la dame d8, derrière lui, s'ajoutera aux défenseurs : trois contre trois.
- Le pion arriéré avance. La colonne *d* s'ouvre pour la dame.
- Les Blancs prennent.
- Le cavalier reprend.
- Les Blancs échangent les cavaliers.
- La dame reprend en d5, au centre. Le pion arriéré a disparu, et le trou avec lui.
:::

::: position fen="r4rk1/pp2bppp/2n1b3/3qp3/8/1N2B3/PPPQBPPP/R4RK1 w - - 0 13" cases="d5,e5" eval="="
**Le bilan.** Plus de pion d noir, plus de trou en d5 : la dame noire s'y est installée elle-même. Le pion e5 tient encore le centre, et les pièces noires sont actives. Stockfish juge la position égale. Pour le camp du pion arriéré, la percée est la délivrance ; pour son adversaire, l'empêcher est la première tâche.
:::

::: qcm reponse="a" fen="r4rk1/pp2bppp/2n1b3/3qp3/8/1N2B3/PPPQBPPP/R4RK1 w - - 0 13"
Pourquoi la percée …d5 a-t-elle fonctionné dans la Démonstration ?
- [a] Les Noirs contrôlaient d5 au moins autant de fois que les Blancs, la dame comprise
- [b] Parce qu'un pion arriéré peut toujours avancer quand il veut
- [c] Parce que les Blancs n'avaient plus de cavaliers
> Une percée se prépare en comptant : ici, la dame d8 s'ajoutait aux défenseurs dès que la colonne s'ouvrait.
:::

# Exercices

::: coup fen="rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1B3/PPP1BPPP/R2Q1RK1 w - - 6 10" solution="c3d5" moteur="plan"
Installe ton cavalier sur la case faible, juste devant le pion arriéré.
> Indice : le cavalier c3 va en d5.
:::

::: coup fen="r2q1rk1/1p1nbppp/p2pbn2/4p3/4P3/1NN1B3/PPPQBPPP/R4RK1 w - - 8 11" solution="f1d1" moteur="plan"
Place ta tour f1 sur la colonne d, face au pion arriéré.
:::

::: coup fen="r2q1rk1/pp2bppp/2npbn2/4p3/4P3/1NN1B3/PPP1BPPP/R2QR1K1 b - - 7 10" solution="d6d5" moteur="plan"
Tu as les Noirs. Tes pièces contrôlent assez la case d5 : joue la percée qui libère ton pion arriéré.
> Indice : …d5. Si les Blancs prennent, le cavalier f6 reprend, et la dame d8 se joint à la lutte.
:::

::: qcm reponse="d" fen="rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1B3/PPP1BPPP/R2Q1RK1 w - - 6 10"
Pourquoi le pion d6 ne peut-il plus être protégé par un pion ?
- [a] Parce qu'il est sur une colonne ouverte
- [b] Parce qu'il est attaqué par le cavalier c3, qui l'empêche de bouger
- [c] Parce que le roi noir a roqué
- [d] Le pion c a disparu, et le pion e est passé devant lui
> Un pion se protège depuis une colonne voisine et une rangée plus bas : sans pion c, avec un pion e déjà en e5, il n'y a plus personne.
:::

::: qcm reponse="b"
Les Noirs ont un pion arriéré en d6. Quelle case les Blancs cherchent-ils à occuper ?
- [a] d7, derrière le pion
- [b] d5, juste devant le pion
- [c] c6, à côté du pion, sur la colonne c
> La case devant un pion arriéré est un trou : une pièce s'y installe et bloque le pion.
:::

# Pièges

::: position fen="3r2k1/1p2bppp/p2p4/3Np3/4P3/8/PPP2PPP/3R2K1 b - - 0 25" cases="d6,e7" fleches="d5e7,g8f8"
**Oublier de garder le gardien.** Tu as les Noirs. Le pion d6 a deux défenseurs, la tour d8 et le fou e7, contre la tour d1, qui attend derrière le cavalier : il semble en sécurité. Mais qui garde le fou ? Personne, et le cavalier d5 l'attaque. Si tu l'oublies, Cxe7+ gagne un fou entier, avec échec. Joue d'abord …Rf8 : ton roi garde le fou, qui garde le pion. Remercie ce roi : il fait enfin un travail honnête.
:::

::: position fen="r2q1rk1/pp2bppp/2npbn2/4p3/4P3/1NN1BB2/PPP2PPP/R2Q1RK1 b - - 7 10" suite="d6d5 e4d5" cases="d5" fleches="d6d5,f3d5" eval="="
**La percée au mauvais moment.** Même structure, mais le fou blanc est en f3. Si les Noirs jouent …d5, après exd5 le fou f3 voit à son tour la case d5 : les Blancs la contrôlent une fois de plus que les Noirs, et le pion tombe. Stockfish juge la position égale tant que les Noirs ne se précipitent pas. Une percée se compte avant de se jouer.
:::

::: coup fen="1r4k1/1p2bppp/p2p4/3Np3/4P3/8/PPP2PPP/3R2K1 w - - 1 26" solution="d5e7"
La tour noire est partie se promener en b8. Personne ne garde le gardien du pion d6 : profites-en.
> Indice : ton cavalier peut prendre ce gardien, avec échec.
:::

# Limites

::: position fen="r2q1rk1/pp2bppp/2npbn2/4p3/4P3/1NN1B3/PPP1BPPP/R2Q1RK1 w - - 6 10" cases="d6,d5" eval="="
**Une faiblesse qu'on accepte.** Dans la variante Boleslavsky, les Noirs ont un pion arriéré en d6 et un trou en d5 dès le dixième coup. Stockfish juge pourtant la position égale : les pièces noires contrôlent d5, et la percée …d5 reste une menace. Une faiblesse se pèse contre ce qu'elle rapporte.
:::

::: position fen="r1bqkb1r/5p1p/p1np4/1p1Npp2/4P3/N7/PPP2PPP/R2QKB1R w KQkq - 0 11" cases="d5,d6" eval="="
**Même avec un cavalier en d5.** Dans la Svechnikov, le cavalier blanc est déjà sur la case faible. Mais les Noirs ont la paire de fous et attaquent e4 avec leur pion f5. Stockfish juge la position égale. Occuper le trou ne suffit pas : il faut que le reste de la position suive.
:::

::: qcm reponse="c"
Un pion arriéré est-il toujours une faiblesse décisive ?
- [a] Oui, la partie est perdue dès qu'il apparaît
- [b] Non, ce n'est jamais une faiblesse, puisque aucun pion adverse ne peut le prendre tant qu'il reste sur sa case
- [c] Non : si son camp contrôle la case devant lui et garde des pièces actives, il peut tenir, et même avancer
> Les variantes Boleslavsky et Svechnikov sont jouées au plus haut niveau, des deux côtés.
:::

# Évaluation

::: coup fen="2r2rk1/1p1qbppp/p2p4/3Np3/4P3/8/PPP1QPPP/3R1RK1 w - - 1 21" solution="d5b6"
Ton cavalier règne sur la case faible d5. Les Noirs viennent de jouer …Dd7. Gagne du matériel.
> Indice : une fourchette.
:::

::: coup fen="r2q1rk1/1p1nbppp/p2pbn2/4p3/N3P3/1N2B3/PPPQBPPP/R4RK1 b - - 9 11" solution="f6e4"
Tu as les Noirs. Le cavalier blanc a quitté c3 pour a4. Gagne du matériel.
> Indice : quel pion blanc le cavalier c3 défendait-il ?
:::

::: coup fen="2r2rk1/1p2bppp/p2p4/q2Np3/4P3/8/PPP1QPPP/3R1RK1 w - - 1 21" solution="d5e7"
Les Noirs viennent de jouer …Da5. Ton cavalier d5 peut frapper. Gagne du matériel.
> Indice : un échec qui attaque aussi une tour.
:::

::: coup fen="r2q1rk1/1p2bppp/p1npbn2/4p3/4P3/1NN1BP2/PPPQ2PP/R3KB1R w KQ - 3 11" solution="c3d5" moteur="plan"
Le pion noir d6 est arriéré, et la case d5 devant lui est faible. Installe ton cavalier c3 sur cette case.
:::

::: coup fen="2r3k1/1p2bppp/p2p1n2/4p3/4P3/2N1B3/PPP2PPP/3R2K1 w - - 0 22" solution="e3g5" moteur="plan"
Finale. Le cavalier f6 est le seul gardien noir de la case d5. Attaque-le avec ton fou, pour préparer son échange.
:::

::: qcm reponse="a"
Les Noirs ont un pion arriéré en d6. Les Blancs contrôlent d5 trois fois, les Noirs deux fois seulement, même en comptant la dame qui s'ajoutera quand le pion avancera. Que penser de la percée …d5 ?
- [a] Elle perd un pion : les Blancs ont un contrôle de plus sur la case
- [b] Elle est toujours bonne, car elle libère le pion arriéré
- [c] Elle gagne une pièce, car le pion attaque deux cases
> Une percée se compte. Avec un défenseur de moins, le pion qui avance est perdu.
:::

::: qcm reponse="d"
Quelle pièce est la meilleure pour occuper la case devant un pion arriéré ?
- [a] Le roi, car il est à l'abri derrière ses pions
- [b] La dame, car elle est la plus forte
- [c] Une tour, car elle attaque le pion de face
- [d] Le cavalier
> Le cavalier bloque le pion et rayonne autour de lui ; aucun pion adverse ne peut le chasser.
:::

::: qcm reponse="b"
Qu'est-ce qu'un complexe de cases faibles ?
- [a] Une seule case que l'adversaire contrôle avec deux pièces, quelle que soit sa couleur ou sa place sur l'échiquier
- [b] Plusieurs cases faibles de la même couleur, souvent après la disparition du fou de cette couleur
- [c] Les cases du centre quand aucun pion n'y est encore arrivé
> Quand le fou d'une couleur disparaît et que les pions sont sur l'autre, les cases de sa couleur n'ont plus de gardien.
:::

::: qcm reponse="c"
Tu as un pion arriéré en d6. Quelle pièce gardes-tu de préférence ?
- [a] Ta tour a8, qui ne joue pas
- [b] Ton cavalier b8, qui n'est pas encore sorti
- [c] Ton fou de cases blanches, qui contrôle la case d5
> Les pièces qui contrôlent d5 sont celles qui rendent la percée possible et le trou inoccupable.
:::

# À retenir

::: position fen="rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1B3/PPP1BPPP/R2Q1RK1 w - - 6 10" cases="d6,d5"
**Le pion arriéré.** Un pion resté derrière ses voisins, qu'aucun pion ne peut protéger et qui ne peut pas avancer sans être pris. La case devant lui est un trou.
:::

::: position fen="3r2k1/1p2bppp/p2p4/3Np3/4P3/8/PPP2PPP/3R2K1 b - - 0 25" cases="d5,d6"
**Contre lui.** Contrôler la case devant lui, l'occuper avec un cavalier, puis attaquer le pion avec les tours sur la colonne à moitié ouverte.
:::

::: position fen="r2q1rk1/pp2bppp/2npbn2/4p3/4P3/1NN1B3/PPPQBPPP/R4RK1 b - - 7 10" fleches="d6d5"
**Avec lui.** Garder les pièces qui contrôlent la case devant lui, et préparer la percée en comptant : si elle réussit, la faiblesse disparaît.
:::

::: position fen="r4rk1/pp1bpp1p/2np1np1/q7/4P3/2NBB3/PPPQ1PPP/R4RK1 w - - 0 14" cases="h6,g7"
**Les cases faibles.** Des cases qu'aucun pion ne peut plus garder. Plusieurs cases de la même couleur forment un complexe de cases faibles, dangereux surtout si l'adversaire a encore le fou de cette couleur.
:::

# Bonus

::: coup fen="r2q1rk1/1p2bppp/p2p1n2/4p3/4P3/1NN5/PPP1QPPP/3R1RK1 w - - 0 15" solution="c3d5" moteur="plan"
Occupe la case faible d5 avec ton cavalier.
:::

::: coup fen="r2q1rk1/1p1nbppp/p2pbn2/4p3/P3P3/1NN1B3/1PPQBPPP/R4RK1 b - - 0 11" solution="d7b6" moteur="plan"
Tu as les Noirs. Amène ton cavalier d7 en b6, d'où il surveille la case d5.
:::

::: coup fen="r4rk1/pp1bpp1p/2np1np1/q7/4P3/2NBB3/PPPQ1PPP/R4RK1 w - - 0 14" solution="e3h6" moteur="plan"
Les Noirs n'ont plus de fou de cases noires. Installe ton fou sur la case h6, qu'aucun pion noir ne peut plus garder.
:::

::: coup fen="r1bq1rk1/1p1nbppp/p2p1n2/4p1B1/4P3/1NN5/PPP1BPPP/R2Q1RK1 w - - 6 10" solution="a2a4" moteur="plan"
Empêche …b5, qui préparerait …b4 contre ton cavalier c3, l'un des gardiens de d5 : pousse ton pion a de deux cases.
:::

::: coup fen="rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1B3/PPP1BPPP/R2Q1RK1 w - - 6 10" solution="d1d3" moteur="plan"
Ajoute ta dame au contrôle de la case d5 : place-la en d3.
:::

::: coup fen="r4rk1/pp1bpp1p/2np1np1/q7/4P3/2NBB3/PPPQ1PPP/R4RK1 w - - 0 14" solution="f1d1|a1d1" moteur="plan"
Place une tour sur la colonne d, à moitié ouverte, face au pion d6.
:::

::: qcm reponse="b"
Quel joueur soviétique a popularisé, au milieu du XXᵉ siècle, la structure sicilienne avec …e5 et un pion arriéré en d6 ?
- [a] Siegbert Tarrasch
- [b] Isaac Boleslavsky
- [c] Aron Nimzowitsch
> Isaac Boleslavsky. Tarrasch et Nimzowitsch appartiennent à des générations antérieures.
:::

::: qcm reponse="c"
Dans la structure de la sicilienne avec …e5, sur quelle colonne les tours blanches attaquent-elles le pion d6 ?
- [a] La colonne c
- [b] La colonne e
- [c] La colonne d
> Les Blancs n'ont plus de pion d : la colonne est à moitié ouverte pour eux, face au pion d6.
:::

::: qcm reponse="a"
Pourquoi le fou e7 noir est-il souvent mauvais dans cette structure ?
- [a] Ses pions d6 et e5 sont sur des cases noires, comme lui
- [b] Parce qu'il ne peut pas reculer
- [c] Parce qu'il est cloué sur le roi
> Un fou dont les pions centraux sont sur sa couleur bute sur eux : c'est la définition du mauvais fou.
:::

::: qcm reponse="d"
Après …d5 exd5 Cxd5, que reste-t-il du pion arriéré d6 ?
- [a] Il est devenu un pion doublé sur la colonne d
- [b] Il est devenu un pion passé
- [c] Il est toujours en d6
- [d] Rien : il a avancé et s'est échangé
> La percée a fait disparaître le pion arriéré, et avec lui le trou en d5.
:::

::: qcm reponse="b"
Les Noirs ont joué …g6 et ont perdu leur fou de cases noires. Quelle case autour de leur roi est devenue faible ?
- [a] g6, où se trouve le pion
- [b] h6
- [c] f7, que le roi défend
> Plus aucun pion ne peut garder h6 : le pion g est passé en g6, et un pion ne recule jamais.
:::

::: qcm reponse="c"
Une case faible dans le camp adverse est-elle toujours un avantage ?
- [a] Oui, elle gagne la partie à coup sûr
- [b] Non, une case faible n'existe que dans les ouvertures
- [c] Seulement si tu as une pièce capable de l'occuper ou de l'attaquer
> Sans fou de cases noires, les cases noires faibles de l'adversaire ne te servent à rien.
:::
