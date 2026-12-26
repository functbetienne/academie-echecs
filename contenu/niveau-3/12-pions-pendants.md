---
id: n3-pions-pendants
titre: Les pions pendants
ordre: 12
---
# Histoire

La légende parle de deux jumeaux, Castor et Pollux, que rien ne pouvait séparer : ensemble, ils tenaient tête à des armées ; séparés, chacun redevenait un simple mortel. Ovide les fait briller dans le ciel, côte à côte, pour l'éternité. Sur l'échiquier vivent aussi des jumeaux de ce genre. Ils ont moins de gloire, mais un destin très semblable.

::: position fen="r1r3k1/p2nqpp1/4b2p/2pp4/8/Q3PN2/PP2BPPP/2R2RK1 b - - 1 16" cases="c5,d5"
Au XXᵉ siècle, une ligne du gambit dame refusé, la variante qui porte notamment le nom de **Savielly Tartakower** (…b6 et …Fb7 ou …Fe6), conduit souvent à cette image : deux pions noirs côte à côte en c5 et d5, sans aucun pion de leur camp sur les colonnes *b* et *e*. On les appelle des **[[pions-pendants|pions pendants]]**. Des générations de joueurs les ont défendus, d'autres les ont assiégés, et le débat n'est pas clos.
:::

::: position fen="6k1/p4ppp/8/2pp4/8/4P3/PP3PPP/6K1 w - - 0 1" cases="b4,c4,d4,e4"
Le secret des jumeaux tient en une phrase : **côte à côte, ils sont forts ; séparés, ils sont faibles**. Ici, une position d'école, sans pièces. Les pions c5 et d5 contrôlent ensemble les quatre cases b4, c4, d4 et e4. Mais aucun pion ne peut les protéger : deux pions côte à côte ne se défendent pas l'un l'autre. Qu'un seul avance, et son frère reste en arrière, seul. Les jumeaux de la légende n'avaient pas ce problème ; il est vrai qu'ils ne jouaient pas aux échecs.
:::

::: qcm reponse="b"
Que sont des pions pendants ?
- [a] Deux pions d'un même camp sur la même colonne, l'un devant l'autre, après une prise
- [b] Deux pions côte à côte, sans pion de leur camp sur les colonnes voisines
- [c] Un pion qui a dépassé tous les pions adverses
:::

# Théorie

::: position fen="2rr2k1/pb2qppp/5n2/2pp4/8/4PN2/PPQ1BPPP/2RR2K1 w - - 0 18" cases="c5,d5" eval="="
**Quoi.** Les pions pendants sont **deux pions côte à côte**, ici en c5 et d5, **sans pion de leur camp sur les colonnes voisines** (ici *b* et *e*). Ils ne sont pas [[pion-isole|isolés]], puisque chacun a un voisin. Mais aucun pion ne peut les protéger : ni l'un l'autre, puisqu'ils sont sur la même rangée, ni un voisin, puisqu'il n'y en a pas. Regarde les colonnes. Les colonnes *c* et *d* sont [[colonne-a-moitie-ouverte|à moitié ouvertes]] pour les Blancs, qui y visent les deux pions. Les colonnes *b* et *e* sont à moitié ouvertes pour les Noirs. Stockfish juge la position égale.
:::

::: position fen="2rr2k1/pb2bppp/1q3n2/2pp4/8/2NBPN2/PP2QPPP/2RR2K1 b - - 0 18" cases="b4,c4,d4,e4" fleches="d5d4,c5c4" eval="=+"
**Pourquoi ils sont forts.** Ensemble, les deux pions tiennent b4, c4, d4 et e4 : aucune pièce blanche ne peut s'y poser sans être chassée. Derrière ce mur, les pièces noires sont à l'aise : le fou b7 vise la grande diagonale, la dame b6 le pion b2. Et surtout, les pions **menacent d'avancer**. …d4 attaquerait le cavalier c3 et ouvrirait la diagonale du fou b7 ; …c4 chasserait le fou d3. Le matériel est égal ; Stockfish préfère les Noirs.
:::

::: position fen="r1r3k1/p2nqpp1/4b2p/2pp4/8/Q3PN2/PP2BPPP/2R2RK1 b - - 1 16" cases="c5,d5" fleches="c8c5,e6d5,d7f6"
**Comment les jouer.** Garde-les **côte à côte** aussi longtemps que possible. Défends-les avec tes pièces : ici, la tour c8 derrière le pion c5, le fou e6 derrière le pion d5, et le cavalier d7 peut venir en f6 pour garder d5 une fois de plus. Et ne pousse l'un d'eux que lorsque l'avance gagne quelque chose : une pièce attaquée, une ligne ouverte vers le roi.
:::

::: position fen="2rr2k1/pb2qppp/5n2/2pp4/8/4PN2/PPQ1BPPP/2RR2K1 b - - 0 18" cases="c5,d5" fleches="c2c5,d1d5" eval="="
**Pourquoi ils sont faibles.** Aucun pion ne les protège : ce sont des cibles. Ici, le pion c5 est attaqué deux fois (la dame c2 et la tour c1 derrière elle) et défendu deux fois (la tour c8 et la dame e7). Le pion d5 est attaqué par la tour d1 et défendu par la tour d8, le cavalier f6 et le fou b7. Stockfish juge la position égale, mais regarde le prix : presque toutes les pièces noires montent la garde. Qu'un seul défenseur s'en aille, et un pion tombe.
:::

::: position fen="2rr2k1/p3qppp/4bn2/3p4/2pN4/4PB2/PP2QPPP/2RR2K1 w - - 0 19" cases="d4,d5" fleches="f3d5" eval="="
**Pourquoi l'avance est un choix lourd.** Les Noirs ont poussé …c4. Les jumeaux sont séparés. Le pion d5 est resté en arrière : aucun pion ne pourra plus le protéger, et le fou f3 le vise déjà. La case d4, que tenait le pion c quand il était en c5, est devenue une case faible juste devant le pion d5 : le cavalier blanc s'y installe, et le [[blocus]] est en place. Si c'était le pion d qui avait avancé, le pion c serait resté seul en arrière, et les cases c4 et e4 seraient tombées aux mains des pièces blanches. Stockfish juge encore la position égale, mais les Noirs ont perdu leur dynamisme, et les Blancs ont un plan sans risque.
:::

::: position fen="2rr2k1/pb2qppp/5n2/2pp4/8/4PNP1/PP2QPBP/2RR2K1 b - - 0 18" cases="c5,d5" fleches="d1d5,c1c5"
**Comment les jouer contre.**
1. **Vise-les** : les tours sur les colonnes *c* et *d* ; le fou g2, en fianchetto, visera d5 dès que le cavalier f3 aura quitté la grande diagonale.
2. **Oblige-les à avancer** : chaque défenseur que l'adversaire doit leur consacrer est une pièce de moins pour attaquer.
3. **Bloque celui qui avance**, de préférence avec un cavalier, puis attaque celui qui est resté en arrière.
:::

::: position fen="2rr2k1/pb2qppp/5n2/8/3p4/5N2/PPQ1BPPP/2RR2K1 w - - 0 20" depart="2rr2k1/pb2qppp/5n2/2pp4/8/4PN2/PPQ1BPPP/2RR2K1 b - - 0 18" avant="d5d4 e3d4 c5d4" cases="d4" eval="="
**Quand ça ne marche pas.** Une avance n'est pas toujours une faiblesse. Ici, les Noirs ont poussé …d4, les Blancs ont pris en d4 avec leur pion e, et le pion c a repris. Il reste un seul pion noir en d4, isolé, mais aussi [[pion-passe|passé]] : aucun pion blanc ne peut plus l'arrêter. Il gêne les pièces blanches et menace d'avancer. Stockfish juge la position égale. Avant de crier victoire parce que les jumeaux se sont séparés, regarde ce que l'avance a donné.
:::

::: qcm reponse="c"
Pourquoi deux pions pendants ne se protègent-ils pas l'un l'autre ?
- [a] Parce qu'ils sont sur deux colonnes à moitié ouvertes, où les tours adverses les attaquent
- [b] Parce qu'un pion ne protège jamais un pion de son camp
- [c] Parce qu'ils sont sur la même rangée, et qu'un pion protège en diagonale vers l'avant
> Un pion protège les deux cases en diagonale devant lui. Côte à côte, aucun des deux ne couvre l'autre.
:::

# Démonstration

::: ligne fen="2rr2k1/pb2bppp/1q3n2/2pp4/8/2NBPNP1/PP3P1P/2RRQ1K1 b - - 0 18" coups="d5d4 e3d4 b7f3" camp="noirs"
**La percée des jumeaux.** Tu as les Noirs. Le pion blanc est en g3 : il ne défend plus le cavalier f3. Regarde comment un pion pendant peut frapper.
- Le pion d avance. Il attaque le cavalier c3 et le pion e3, et il ouvre la grande diagonale du fou b7, qui voit maintenant le cavalier f3.
- Les Blancs prennent. Mais plus aucun pion ne défend f3.
- Le fou prend le cavalier. Les Noirs ont gagné une pièce contre un pion.
:::

::: position fen="2rr2k1/p3bppp/1q3n2/2p5/3P4/2NB1bP1/PP3P1P/2RRQ1K1 w - - 0 20" cases="f3" eval="-+"
**Le bilan.** Un seul pas de pion, et les pièces noires sont entrées en jeu : le fou b7 a traversé l'échiquier. Les Noirs ont une pièce de plus et sont gagnants. Les pions pendants ne sont pas une faiblesse à défendre ; ce sont deux ressorts tendus, qui attendent le bon moment.
:::

::: qcm reponse="a" fen="2rr2k1/p3bppp/1q3n2/2p5/3P4/2NB1bP1/PP3P1P/2RRQ1K1 w - - 0 20"
Qu'a gagné la percée …d4 dans la Démonstration ?
- [a] Elle a ouvert la diagonale du fou b7 vers le cavalier f3
- [b] Elle a créé un pion doublé dans le camp noir, sur la colonne d
- [c] Elle a enfermé la dame blanche
> Un pion qui avance ouvre des lignes : ici, celle du fou b7, au moment où f3 n'était plus défendu par un pion.
:::

# Exercices

::: coup fen="2rr2k1/pb2qppp/5n2/2pp4/8/4PN2/PPQ1BPPP/2RR2K1 w - - 0 18" solution="c2b3|c2d3|c2d2|c2f5" moteur="plan"
Ajoute une pièce contre le pion d5 : attaque-le avec ta dame.
> Indice : la dame peut viser d5 par la colonne d, par la diagonale a2-g8 ou par la cinquième rangée.
:::

::: coup fen="2rr2k1/pb2qppp/5n2/3p4/2p5/4PN2/PPQ1BPPP/2RR2K1 w - - 0 19" solution="f3d4" moteur="plan"
Les Noirs ont poussé …c4 : les jumeaux sont séparés. Installe ton cavalier sur la case qu'ils ne contrôlent plus, juste devant le pion d5.
> Indice : le cavalier f3 va en d4.
:::

::: coup fen="r1r3k1/p2nqpp1/1p2b2p/2Pp4/8/Q3PN2/PP2BPPP/2R1K2R b K - 0 15" solution="b6c5" moteur="plan"
Tu as les Noirs. Reprends en c5 avec ton pion b : tu formes des pions pendants en c5 et d5.
> Indice : b6xc5.
:::

::: qcm reponse="d" fen="2rr2k1/pb2qppp/5n2/2pp4/8/4PN2/PPQ1BPPP/2RR2K1 w - - 0 18"
Quelles cases les pions noirs c5 et d5 contrôlent-ils ensemble ?
- [a] c6 et d6
- [b] b6, c6, d6 et e6
- [c] c4 et d4 seulement
- [d] b4, c4, d4 et e4
> Le pion c5 contrôle b4 et d4, le pion d5 contrôle c4 et e4.
:::

::: qcm reponse="a"
L'adversaire a des pions pendants en c5 et d5. Que cherches-tu à obtenir ?
- [a] Qu'un des deux avance, pour bloquer l'un et attaquer l'autre
- [b] Qu'ils restent côte à côte le plus longtemps possible
- [c] Échanger tes tours contre ses pièces mineures
> Côte à côte, ils sont forts. Séparés, l'un est bloqué et l'autre devient une cible.
:::

# Pièges

::: position fen="2rr2k1/pb2qppp/5n2/2pp4/8/4PN2/PPQ1BPPP/2RR2K1 b - - 0 18" cases="c5,c8" fleches="c8b8,c2c5"
**Retirer un gardien.** Tu as les Noirs. La tour c8 a l'air de ne rien faire ; elle a envie d'aller en b8, sur la colonne *b* à moitié ouverte. Mais elle est l'un des deux défenseurs de c5, attaqué deux fois. Si elle part, la dame blanche prend en c5, et les Noirs perdent du matériel. Remercie la tour de son esprit d'initiative. Avant de déplacer une pièce, compte ce qu'elle défendait.
:::

::: position fen="2rr2k1/p3qppp/4bn2/3p4/2pN4/4PB2/PP2QPPP/2RR2K1 b - - 1 19" cases="d4,d5"
**Avancer sans raison.** Les Noirs ont poussé …c4 « pour gagner de l'espace ». Le cavalier blanc s'est installé en d4, et le pion d5 est fixé, visé par le fou f3. Le pion c4 ne menace rien. Une avance qui ne gagne rien ne fait que séparer les jumeaux.
:::

::: coup fen="2rr2k1/p3qppp/2b2n2/2pp4/8/4PN2/PPQ1BPPP/2RR2K1 w - - 1 19" solution="c2c5"
Les Noirs ont joué …Fc6. Le fou s'est placé entre la tour c8 et le pion c5. Gagne du matériel.
> Indice : la tour c8 ne défend plus c5.
:::

# Limites

::: position fen="r1r3k1/p2nqpp1/4b2p/2pp4/8/Q3PN2/PP2BPPP/2R2RK1 b - - 1 16" cases="c5,d5" eval="="
**Ni forts ni faibles par nature.** Dans cette ligne du gambit dame refusé, Stockfish juge la position égale : les pions pendants sont exposés, mais ils donnent aux Noirs le centre et des colonnes. Tout dépend de qui agit le premier : celui qui les attaque, ou celui qui les pousse.
:::

::: position fen="2rr2k1/pb2bppp/1q3n2/2pp4/8/2NBPN2/PP2QPPP/2RR2K1 b - - 0 18" cases="c5,d5" eval="=+"
**Des pièces qui comptent plus que les pions.** Reprends la position de la Théorie : les mêmes pions pendants, mais des pièces noires actives, et des pièces blanches qui ne les attaquent pas. Stockfish préfère les Noirs. La faiblesse d'un pion ne compte que si l'adversaire a les moyens de l'attaquer.
:::

::: qcm reponse="b"
Les pions pendants sont-ils une faiblesse ?
- [a] Oui, toujours : il faut les éviter
- [b] Ça dépend : forts s'ils sont soutenus et peuvent avancer, faibles s'ils sont attaqués et bloqués
- [c] Non, jamais : deux pions côte à côte au centre sont toujours plus forts que les pièces qui les attaquent
> Comme le pion isolé, les pions pendants sont un pacte entre dynamisme et faiblesse.
:::

# Évaluation

::: coup fen="2rr2k1/pb2bppp/1q3n2/1Npp4/8/3BPN2/PP2QPPP/2RR2K1 b - - 1 18" solution="c5c4"
Tu as les Noirs. Le cavalier blanc vient de sauter en b5. Gagne du matériel avec un de tes pions pendants.
> Indice : le fou d3 protège le cavalier b5 en passant par la case c4.
:::

::: coup fen="r1r3k1/p2nqpp1/4b2p/3p4/2p5/Q3PN2/PP2BPPP/2R2RK1 w - - 0 17" solution="a3e7"
Les Noirs viennent de pousser …c4, sans se demander ce que le pion c5 faisait là. Gagne du matériel.
> Indice : une avance ouvre des lignes. Regarde la diagonale de ta dame.
:::

::: coup fen="1rr3k1/p2nqpp1/7p/2pp1b2/8/Q3PN2/PP2BPPP/2RR2K1 w - - 4 18" solution="d1d5"
Le fou noir a quitté e6. Gagne du matériel.
> Indice : quel pion noir n'a plus de défenseur ?
:::

::: coup fen="1rr3k1/p2nqpp1/4b2p/2pp4/8/Q3PN2/PP2BPPP/2R2RK1 w - - 2 17" solution="f1d1" moteur="plan"
Les Noirs ont des pions pendants en c5 et d5. Place ta tour f1 sur la colonne d, face au pion d5.
:::

::: coup fen="rn1q1rk1/pb3pp1/5b1p/2pp4/8/2N1PN2/PP2BPPP/R2Q1RK1 w - - 0 13" solution="d1b3" moteur="plan"
Les Noirs viennent de former des pions pendants en c5 et d5. Mets-les sous pression : place ta dame sur une case d'où elle vise le pion d5, et en prime le fou b7.
:::

::: qcm reponse="c"
Des pions pendants noirs en c5 et d5. Les Noirs poussent …c4. Quel pion noir devient faible ?
- [a] Le pion c4, qui a avancé
- [b] Le pion h7, qui protège le roi et ne bouge pas de la partie
- [c] Le pion d5, resté en arrière sans protection possible
> Le pion d5 ne pourra plus être protégé par un pion, et la case d4 devant lui devient une case de blocus pour une pièce blanche.
:::

::: qcm reponse="b"
Tu as des pions pendants. Quand les pousses-tu ?
- [a] Le plus vite possible, pour gagner de l'espace
- [b] Quand l'avance gagne quelque chose : une pièce attaquée, une ligne ouverte
- [c] Jamais, ils doivent rester côte à côte jusqu'en finale
> Une avance sépare les jumeaux : elle doit rapporter plus qu'elle ne coûte.
:::

::: qcm reponse="d"
Des pions pendants noirs en c5 et d5. Où les Blancs placent-ils de préférence leurs tours ?
- [a] Sur les colonnes a et h, pour préparer une attaque sur les ailes
- [b] Sur la colonne e, car elle est fermée
- [c] Sur la première rangée, pour protéger le roi
- [d] Sur les colonnes c et d, face aux pions
> Les colonnes c et d sont à moitié ouvertes pour les Blancs : les tours y visent directement les deux pions.
:::

::: qcm reponse="a"
Pourquoi le blocus est-il l'arme favorite contre un pion pendant qui a avancé ?
- [a] Le pion bloqué ne peut plus avancer, et son frère resté en arrière devient une cible
- [b] Parce qu'un pion bloqué est aussitôt perdu
- [c] Parce que le blocus oblige toujours l'adversaire à échanger les dames, et la finale est gagnée
> On fige la structure : plus de dynamisme, seulement des faiblesses.
:::

# À retenir

::: position fen="2rr2k1/pb2qppp/5n2/2pp4/8/4PN2/PPQ1BPPP/2RR2K1 w - - 0 18" cases="c5,d5"
**Les pions pendants.** Deux pions côte à côte, sans pion de leur camp sur les colonnes voisines. Aucun pion ne peut les protéger : ils sont visés sur les colonnes à moitié ouvertes.
:::

::: position fen="2rr2k1/pb2bppp/1q3n2/2pp4/8/2NBPN2/PP2QPPP/2RR2K1 b - - 0 18" cases="b4,c4,d4,e4"
**Leur force.** Ensemble, ils tiennent quatre cases centrales et menacent d'avancer pour ouvrir des lignes. On les garde côte à côte, et on ne les pousse que si l'avance gagne quelque chose.
:::

::: position fen="2rr2k1/p3qppp/4bn2/3p4/2pN4/4PB2/PP2QPPP/2RR2K1 w - - 0 19" cases="d4,d5"
**Leur faiblesse.** Quand l'un avance, l'autre reste seul en arrière, et une case devant lui devient un trou. L'adversaire bloque celui qui a avancé et attaque celui qui est resté.
:::

::: position fen="2rr2k1/pb2qppp/5n2/2pp4/8/4PNP1/PP2QPBP/2RR2K1 b - - 0 18" fleches="d1d5,c1c5"
**Le plan contre.** Viser les pions avec les tours et un fou, obliger l'adversaire à les défendre ou à les pousser, puis bloquer et attaquer.
:::

# Bonus

::: coup fen="r1r3k1/p2nqpp1/1p2b2p/2pp4/3P4/Q3PN2/PP2BPPP/2R1K2R w K - 4 15" solution="d4c5" moteur="plan"
Prends en c5 : si les Noirs reprennent avec le pion b, ils auront des pions pendants.
:::

::: coup fen="1rr3k1/p2nqpp1/4b2p/2pp4/8/Q3PN2/PP2BPPP/2RR2K1 b - - 3 17" solution="d7f6" moteur="plan"
Tu as les Noirs. Ramène ton cavalier en f6, où il défend le pion d5.
:::

::: coup fen="rnr3k1/4qpp1/4b2p/p1pp4/8/Q3PN2/PP2BPPP/2R2RK1 b - - 1 16" solution="b8d7" moteur="plan"
Tu as les Noirs. Développe ton cavalier b8 en d7 : de là, il pourra venir en f6 défendre le pion d5.
:::

::: coup fen="2rr2k1/pb2qppp/5n2/2pp4/8/4PN2/PPQ1BPPP/2RR2K1 b - - 0 18" solution="d5d4" moteur="plan"
Tu as les Noirs. Pousse ton pion d d'une case : après l'échange en d4, il deviendra passé.
:::

::: coup fen="r1r3k1/p2nqpp1/4b2p/2pp4/8/Q3PN2/PP2BPPP/2R2RK1 b - - 1 16" solution="a8b8" moteur="plan"
Tu as les Noirs. Place ta tour a8 sur la colonne b, à moitié ouverte pour toi.
:::

::: coup fen="rn3rk1/p1p1qpp1/1p2b2p/3p4/Q2P4/4PN2/PP3PPP/2R1KB1R b K - 3 12" solution="c7c5" moteur="plan"
Tu as les Noirs. Pousse ton pion c de deux cases, à côté du pion d5 : si les Blancs prennent un jour en c5 et que tu reprends avec le pion b, tu auras des pions pendants.
:::

::: qcm reponse="c"
Quel joueur a donné son nom à une variante du gambit dame refusé qui mène souvent aux pions pendants ?
- [a] François-André Danican Philidor
- [b] Wilhelm Steinitz
- [c] Savielly Tartakower
> La variante Tartakower (…b6) du gambit dame refusé ; Philidor et Steinitz ont vécu bien avant qu'elle ne soit jouée.
:::

::: qcm reponse="a"
Les pions pendants sont-ils des pions isolés ?
- [a] Non : chacun a un voisin, mais aucun ne peut être protégé par un pion
- [b] Oui, tous les deux, puisque aucun pion de leur camp ne peut jamais les protéger
- [c] Seulement celui de la colonne c
> Chacun a un voisin de son camp, sur la colonne d'à côté : ils ne sont donc pas isolés. Mais sur la même rangée, ils ne se protègent pas.
:::

::: qcm reponse="b"
Les pions pendants noirs sont en c5 et d5. Quelles colonnes sont à moitié ouvertes pour les tours noires ?
- [a] Les colonnes c et d
- [b] Les colonnes b et e
- [c] Les colonnes a et h
> Les Noirs n'ont plus de pion b ni de pion e ; les Blancs en ont encore (b2 et e3) : les tours noires les visent.
:::

::: qcm reponse="d"
Après …d4 exd4 cxd4, que devient le pion noir resté en d4, si les Blancs n'ont plus de pion c ni de pion e ?
- [a] Un pion doublé
- [b] Un pion arriéré
- [c] Un pion pendant
- [d] Un pion isolé et passé
> Aucun pion noir sur c ni sur e : il est isolé. Aucun pion blanc devant lui ni à côté : il est passé.
:::

::: qcm reponse="c"
Une avance des pions pendants est-elle toujours une erreur ?
- [a] Oui : ils doivent rester côte à côte jusqu'en finale, sinon l'adversaire les bloque aussitôt
- [b] Oui, sauf en finale
- [c] Non : une avance qui ouvre une ligne ou gagne du matériel est souvent le meilleur coup
> La Démonstration le montre : …d4 a ouvert la diagonale du fou b7 et gagné une pièce.
:::

::: qcm reponse="b"
Pourquoi l'adversaire des pions pendants aime-t-il placer un fou en fianchetto, en g2 contre des pions noirs en c5 et d5 ?
- [a] Pour protéger son roi contre la dame noire
- [b] Pour viser le pion d5 sur la grande diagonale
- [c] Pour préparer la promotion du pion g
> Le fou g2 voit f3, e4 et d5 : il ajoute une pièce contre le pion d5.
:::
