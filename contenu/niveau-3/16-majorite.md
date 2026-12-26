---
id: n3-majorite
titre: La majorité de pions
ordre: 16
---
# Histoire

Il y a, dans les récits anciens, des batailles gagnées loin du tumulte. Pendant que les deux armées s'épuisent au centre, une petite troupe marche en silence sur une aile oubliée, et quand on la remarque enfin, il est trop tard pour l'arrêter. Aux échecs, cette troupe a un nom : la [[majorite-de-pions|majorité de pions]]. Elle ne fait pas de bruit au milieu de partie ; elle attend la [[finale]], où elle devient une armée.

::: position fen="r1bq1rk1/pp2ppbp/2n3p1/8/3PP3/5N2/P3BPPP/R1BQ1RK1 w - - 1 11" cases="d4,e4,a7,b7"
En 1922, à Vienne, le maître autrichien **Ernst Grünfeld** met au point une défense qui porte aujourd'hui son nom. Les Noirs y laissent les Blancs bâtir un grand [[centre]] de pions, puis l'attaquent avec leurs pièces. Regarde le compte, aile par aile. Au centre, les Blancs ont deux pions (d4 et e4) contre un seul (e7) : c'est leur majorité. À l'aile dame, les Noirs ont deux pions (a7 et b7) contre un seul (a2) : c'est la leur. Les Blancs espèrent que leur centre écrasera tout avant la finale ; les Noirs, que leur majorité lointaine parlera quand les pièces auront disparu. Un siècle plus tard, les deux camps attendent encore, et les plus grands joueurs continuent de jouer cette défense des deux côtés.
:::

::: qcm reponse="a"
Dans la défense Grünfeld, quelle majorité les Noirs obtiennent-ils souvent ?
- [a] Une majorité à l'aile dame
- [b] Une majorité au centre, avec deux pions contre un sur les colonnes d et e
- [c] Aucune : la structure est toujours symétrique
:::

# Théorie

::: position fen="r2q1rk1/pp1nbppp/2p1pn2/8/2PP1B2/3Q1NN1/PP3PPP/R3R1K1 b - - 2 12" cases="c4,d4,e6" eval="="
**Quoi.** Une majorité de pions, c'est **plus de pions que l'adversaire sur une partie de l'échiquier**. Pour la voir, compte les pions aile par aile. Dans cette Caro-Kann, le matériel est égal, sept pions partout. Sur les colonnes *a* à *d*, les Blancs ont quatre pions (a2, b2, c4, d4) contre trois (a7, b7, c6) : majorité blanche à l'aile dame. Sur les colonnes *e* à *h*, les Noirs ont quatre pions (e6, f7, g7, h7) contre trois (f2, g2, h2) : majorité noire à l'aile roi. Chaque camp a la sienne. Stockfish juge la position égale.
:::

::: position fen="8/pp3ppp/4pk2/8/8/4K3/PPP2PPP/8 w - - 0 1" cases="c2" fleches="c2c4,b2b4"
**Pourquoi elle compte (1) : elle crée un pion passé.** À l'aile dame, trois pions blancs (a2, b2, c2) contre deux noirs (a7, b7). Si ces pions avancent ensemble, les deux pions noirs ne pourront pas en arrêter trois : l'un des pions blancs finira par devenir un [[pion-passe|pion passé]]. Lequel ? Celui qui n'a **pas de pion adverse en face**, sur sa propre colonne : ici, le pion c. On l'appelle le [[pion-candidat|pion candidat]]. C'est lui qu'on pousse en tête, soutenu par ses voisins.
:::

::: position fen="8/p4ppp/4pk2/8/8/4K3/PP3PPP/8 w - - 0 1" cases="b2,e6" eval="+-"
**Pourquoi elle compte (2) : la distance.** Le matériel est égal, cinq pions chacun. Les Blancs ont la majorité à l'aile dame (a2, b2 contre a7) ; les Noirs, à l'aile roi (e6, f7, g7, h7 contre f2, g2, h2). Chaque camp pourra créer un pion passé. Mais celui des Blancs naîtra **loin des rois**, sur la colonne *b* ; celui des Noirs, sur la colonne *e*, tout près du roi blanc. Le roi noir devra courir à l'autre bout de l'échiquier, et pendant ce temps le roi blanc mangera l'aile roi. Stockfish juge les Blancs gagnants : dans une finale de pions, une majorité éloignée, qui donnera un [[pion-passe-eloigne|pion passé éloigné]], vaut souvent un pion de plus.
:::

::: position fen="r1bq1rk1/pp2bppp/2nppn2/8/3NPP2/2N1B3/PPP1B1PP/R2Q1RK1 b - - 2 9" cases="d6,e6,e4" fleches="d6d5,e6e5" eval="="
**Comment s'en servir.** Dans cette sicilienne, les Noirs ont échangé leur pion c contre le pion d blanc. Résultat : au centre, deux pions noirs (d6 et e6) contre un seul (e4) ; à l'aile dame, trois pions blancs (a2, b2, c2) contre deux (a7, b7). La méthode :
1. **Au milieu de partie**, une majorité centrale sert à jouer : les Noirs préparent …d5 ou …e5 pour ouvrir le jeu.
2. **En finale**, la majorité éloignée prend le relais : les Blancs, eux, gagnent à échanger les pièces.
3. **Pour l'avancer**, pousse d'abord le pion candidat, garde les pions groupés, et appelle le roi en finale.

Stockfish juge la position égale : chaque camp a sa majorité, et son moment.
:::

::: position fen="r3k1nr/1pp3pp/p2bbp2/2p5/4P3/1NN2P2/PPP3PP/R1BR2K1 w kq - 3 12" cases="c7,c5" eval="="
**Quand ça ne marche pas : la majorité stérile.** Dans cette espagnole d'échange, les Noirs ont quatre pions contre trois à l'aile dame. Mais deux d'entre eux sont [[pions-doubles|doublés]], en c7 et c5 : le pion c7 ne peut pas dépasser c5, et face aux trois pions blancs a2, b2 et c2, cette majorité ne crée pas de pion passé à elle seule. Les Blancs, eux, ont une majorité saine à l'aile roi (e4, f3, g2, h2 contre f6, g7, h7). Les Noirs ont en échange la [[paire-de-fous|paire de fous]], et Stockfish juge la position égale. Une majorité se compte, puis se pèse.
:::

::: qcm reponse="c" fen="r2q1rk1/pp1nbppp/2p1pn2/8/2PP1B2/3Q1NN1/PP3PPP/R3R1K1 b - - 2 12"
Dans cette Caro-Kann, où les Noirs ont-ils la majorité ?
- [a] À l'aile dame, avec les pions a7, b7 et c6
- [b] Nulle part : sept pions partout, donc aucune majorité
- [c] À l'aile roi : quatre pions contre trois
> e6, f7, g7 et h7 contre f2, g2 et h2. Les Blancs, eux, ont la majorité à l'aile dame.
:::

# Démonstration

::: ligne fen="8/p4ppp/4pk2/8/8/4K3/PP3PPP/8 w - - 0 1" coups="e3d4 f6e7 d4c5 e7d7 b2b4 g7g5 b4b5 f7f5 b5b6 a7a6 b6b7 d7c7 b7b8q c7b8 c5d6 f5f4 d6e6"
**La majorité éloignée au travail.** Matériel égal. Regarde comment le pion candidat entraîne le roi noir loin de chez lui.
- Le roi blanc s'avance vers sa majorité.
- Le roi noir vient la surveiller.
- Le roi blanc prend la case c5 : il soutiendra ses pions.
- Le roi noir se place devant eux.
- Le pion b, le candidat, se met en route : il n'a pas de pion noir en face.
- Les Noirs lancent leur propre majorité à l'aile roi.
- Le pion b avance encore, sous la protection de son roi.
- Les Noirs avancent aussi.
- Le pion arrive en b6, à deux pas de la promotion.
- Les Noirs laissent le pion avancer. Prendre en b6 ne les sauverait pas non plus : le roi blanc reprendrait, plus actif que jamais.
- Le pion b7 menace de se promouvoir.
- Le roi noir doit le bloquer.
- Les Blancs se promeuvent avec échec : la nouvelle dame sera prise, mais elle a attiré le roi noir dans le coin.
- Le roi noir prend la dame, en b8, à l'autre bout de l'échiquier.
- Le roi blanc se retourne vers l'aile roi.
- Les Noirs tentent leur chance.
- Le roi blanc prend e6 : il va maintenant manger les pions noirs l'un après l'autre.
:::

::: position fen="1k6/7p/p3K3/6p1/5p2/8/P4PPP/8 b - - 0 9" cases="b8,e6" eval="+-"
**Le bilan.** Les Blancs ont rendu leur pion passé, mais il a fait son travail : il a attiré le roi noir en b8. Le roi blanc est au cœur de l'aile roi, les pions noirs n'ont plus de défenseur, et Stockfish juge les Blancs gagnants. Le roi noir, lui, admire la vue depuis son coin.
:::

::: qcm reponse="b" fen="1k6/7p/p3K3/6p1/5p2/8/P4PPP/8 b - - 0 9"
Pourquoi la majorité blanche a-t-elle gagné la course ?
- [a] Parce qu'elle avait plus de pions que la majorité noire
- [b] Son pion passé est né loin des rois et a attiré le roi noir à l'autre bout de l'échiquier
- [c] Parce que les Noirs ont laissé leur roi au centre
> La majorité noire, à l'aile roi, comptait plus de pions ; mais la blanche était éloignée, et la distance a tout décidé.
:::

# Exercices

::: coup fen="r1bq1rk1/pp2bppp/2nppn2/8/3NPP2/2N1B3/PPP1B1PP/R2Q1RK1 b - - 2 9" solution="e6e5|d6d5" moteur="plan"
Tu as les Noirs. Mets en mouvement ta majorité centrale : avance l'un de tes deux pions centraux d'une case.
> Indice : …e5 attaque le cavalier d4, …d5 attaque le pion e4.
:::

::: coup fen="r3k1nr/1pp3pp/p2bbp2/2p5/4P3/1NN2P2/PPP3PP/R1BR2K1 w kq - 3 12" solution="e4e5" moteur="plan"
Ta majorité de l'aile roi est saine. Lance-la : pousse ton pion e.
> Indice : e5 attaque à la fois le pion f6 et le fou d6.
:::

::: coup fen="8/8/pp3ppp/4pk2/2K5/PPP3P1/5P1P/8 w - - 0 1" solution="c4d5"
Finale de pions, matériel égal. Ton roi doit soutenir ta majorité de l'aile dame et gêner celle des Noirs. Trouve le seul coup qui gagne.
> Indice : la case d5 est au contact des pions noirs.
:::

::: qcm reponse="d" fen="8/pp3ppp/4pk2/8/8/4K3/PPP2PPP/8 w - - 0 1"
À l'aile dame, les Blancs ont trois pions contre deux. Lequel est le pion candidat ?
- [a] Le pion a2, le plus éloigné du roi noir
- [b] Le pion b2, au milieu
- [c] Aucun : il faut d'abord échanger un pion
- [d] Le pion c2
> Le pion c n'a aucun pion noir en face sur sa colonne : c'est lui qui deviendra passé.
:::

::: qcm reponse="a"
Pourquoi une majorité à l'aile dame est-elle souvent précieuse en finale ?
- [a] Les rois sont souvent roqués de l'autre côté : le pion passé naît loin d'eux
- [b] Parce que les pions de l'aile dame avancent plus vite
- [c] Parce que la dame protège mieux les pions de son aile
> Un pion passé éloigné attire le roi adverse loin de l'endroit où se joue le reste de la partie.
:::

# Pièges

::: position fen="r2qr1k1/pp1nbppp/2p1pn2/8/2PP1B2/3Q1NN1/PP3PPP/R3R1K1 w - - 3 13" cases="c4,d4" fleches="c4c5"
**Avancer sans compter.** Les Blancs veulent lancer leur majorité de l'aile dame, et c5 paraît naturel : le pion d4 protège c5. Mais regarde la colonne *d* : la dame d3 et la dame d8 s'y font face, avec entre elles le pion d4 et le cavalier d7. Si le cavalier d7 prend en c5, seul le pion d4 sépare encore les deux dames : s'il quitte la colonne pour reprendre en c5, la dame d3 tombe. Le protecteur n'en est pas un.
:::

::: position fen="r2qr1k1/pp1nbppp/2p1pn2/2P5/3P1B2/3Q1NN1/PP3PPP/R3R1K1 b - - 0 13" suite="d7c5 d4c5 d8d3" cases="c5,d4" fleches="d7c5"
**Ce qui se passe.** Les Blancs ont poussé c5. Le pion est seul : le cavalier d7 le prend, et si dxc5, la dame noire prend la dame d3. Le pion voulait voir du pays ; son voyage s'arrête chez ton cavalier.
:::

::: coup fen="r2qr1k1/pp1nbppp/2p1pn2/2P5/3P1B2/3Q1NN1/PP3PPP/R3R1K1 b - - 0 13" solution="d7c5"
Tu as les Noirs. Les Blancs ont poussé leur pion c trop vite. Gagne-le.
> Indice : le pion d4 ne peut pas reprendre sans lâcher sa dame.
:::

# Limites

::: position fen="r2qk2r/pp1nbpp1/2p1pn1p/7P/3P4/3Q1NN1/PPPB1PP1/2KR3R w kq - 4 13" cases="a2,b2,c2,c1" eval="="
**Une majorité devant son propre roi.** Dans cette autre Caro-Kann, les Blancs ont encore la majorité à l'aile dame (a2, b2, c2, d4 contre a7, b7, c6). Mais ils ont roqué de ce côté. Avancer ces pions, ce serait ouvrir des lignes vers leur propre roi. Ils jouent donc au centre et à l'aile roi, et gardent leur majorité pour une finale lointaine. Stockfish juge la position égale.
:::

::: position fen="rnbq1rk1/pp2ppbp/6p1/8/3PP3/5N2/P3BPPP/R1BQ1RK1 b - - 0 10" cases="d4,e4" eval="+="
**Au milieu de partie, le centre pèse plus lourd.** Dans la Grünfeld, la majorité noire de l'aile dame est réelle, mais elle ne compte qu'en finale. Pour l'instant, le grand centre blanc gêne les pièces noires, et Stockfish préfère les Blancs. Les Noirs doivent d'abord attaquer ce centre avec leurs pièces ; leur majorité attendra son heure. Une majorité est un atout de long terme, pas une arme immédiate.
:::

::: qcm reponse="c"
Les Blancs ont la majorité à l'aile dame, mais leur roi a roqué de ce côté. Que font-ils le plus souvent ?
- [a] Ils avancent leurs pions de l'aile dame au plus vite, quoi qu'il arrive à leur roi
- [b] Ils échangent leurs pions de l'aile dame contre ceux de l'aile roi
- [c] Ils jouent ailleurs et gardent leur majorité pour la finale
> Avancer les pions qui abritent son roi, c'est lui retirer son toit.
:::

# Évaluation

::: coup fen="8/1p4pp/p3kp2/1PP5/P6P/5KP1/8/8 w - - 0 1" solution="c5c6"
Finale de pions, matériel égal. Ta majorité de l'aile dame, trois pions contre deux, peut créer un pion passé. Un seul coup gagne : trouve-le.
> Indice : sacrifie le pion c. Si …bxc6, bxa6 ; si …axb5, cxb7 : un pion blanc file à dame.
:::

::: coup fen="8/pp4pp/4pk2/5p2/5P2/4K3/PPP3PP/8 w - - 0 1" solution="e3d4"
Finale de pions, matériel égal. Les Blancs ont la majorité à l'aile dame, les Noirs au centre. Trouve le seul coup qui gagne.
> Indice : ton roi doit aller soutenir ta majorité avant que les Noirs ne lancent …e5.
:::

::: coup fen="r2q1rk1/pp2ppbp/2n3p1/8/3PP1b1/4B3/P3BPPP/R2QNRK1 b - - 4 12" solution="g4e2"
Tu as les Noirs, dans une Grünfeld. Les Blancs ont joué Ce1, et leur majorité centrale a perdu un défenseur. Gagne un pion.
> Indice : échange d'abord, puis vise d4.
:::

::: coup fen="r1b1r1k1/1pq1bppp/p1nppn2/8/P2NPP2/2N1BB2/1PP3PP/R2Q1R1K b - - 4 12" solution="e6e5" moteur="plan"
Tu as les Noirs. Fais travailler ta majorité centrale : avance ton pion e d'une case, contre le cavalier d4 et le pion f4.
:::

::: qcm reponse="b"
Les Blancs ont les pions a2 et b2 ; les Noirs, le seul pion a7. Quel pion blanc pousses-tu en tête ?
- [a] Le pion a, pour attaquer tout de suite le pion a7
- [b] Le pion b, qui n'a pas de pion noir en face
- [c] Aucun : deux pions contre un ne font jamais de pion passé
> Le candidat est le pion sans adversaire sur sa colonne : ici, le pion b. Le pion a le soutiendra.
:::

::: qcm reponse="d"
Qu'est-ce qu'une majorité de pions ?
- [a] Avoir plus de pions que l'adversaire sur tout l'échiquier
- [b] Avoir deux pions sur la même colonne
- [c] Avoir des pions plus avancés que ceux de l'adversaire, quelle que soit l'aile
- [d] Avoir, sur une partie de l'échiquier, plus de pions que l'adversaire
> Le matériel peut être égal : chaque camp a souvent sa majorité, sur une aile différente.
:::

::: qcm reponse="a"
Dans une finale de pions, chaque camp a une majorité : les Blancs à l'aile dame, les Noirs au centre. Les rois sont au centre. Qui est souvent mieux ?
- [a] Celui dont la majorité est la plus éloignée, ici les Blancs
- [b] Celui qui a le trait, toujours
- [c] Personne : deux majorités s'annulent toujours
> Le pion passé éloigné attire le roi adverse loin du reste de l'échiquier.
:::

::: qcm reponse="c"
Au milieu de partie, à quoi sert surtout une majorité au centre ?
- [a] À créer tout de suite un pion passé éloigné
- [b] À rien tant que les dames sont sur l'échiquier
- [c] À ouvrir le jeu par une poussée de pion, comme …d5 ou …e5 dans la sicilienne
> La majorité centrale est un atout de milieu de partie ; la majorité éloignée, un atout de finale.
:::

# À retenir

::: position fen="r2q1rk1/pp1nbppp/2p1pn2/8/2PP1B2/3Q1NN1/PP3PPP/R3R1K1 b - - 2 12" cases="c4,d4,e6"
**La majorité.** Plus de pions que l'adversaire sur une partie de l'échiquier. On la trouve en comptant aile par aile ; souvent, chaque camp a la sienne.
:::

::: position fen="8/pp3ppp/4pk2/8/8/4K3/PPP2PPP/8 w - - 0 1" fleches="c2c4,b2b4"
**Le pion candidat.** Une majorité saine crée un pion passé. On pousse en tête le pion qui n'a pas de pion adverse en face, soutenu par ses voisins.
:::

::: position fen="8/p4ppp/4pk2/8/8/4K3/PP3PPP/8 w - - 0 1" cases="b2"
**La majorité éloignée.** Un pion passé né loin des rois attire le roi adverse à l'autre bout de l'échiquier. En finale de pions, c'est souvent décisif.
:::

::: position fen="r3k1nr/1pp3pp/p2bbp2/2p5/4P3/1NN2P2/PPP3PP/R1BR2K1 w kq - 3 12" cases="c7,c5"
**Compter, puis peser.** Une majorité avec des pions doublés est stérile ; une majorité devant son propre roi doit attendre ; au milieu de partie, le centre et l'activité pèsent souvent plus lourd.
:::

# Bonus

::: coup fen="8/p2k1ppp/4p3/2K5/8/8/PP3PPP/8 w - - 4 3" solution="b2b4" moteur="plan"
Ton roi est en place. Pousse ton pion candidat de deux cases.
:::

::: coup fen="8/3k4/pp3ppp/4p3/2K5/PPP3P1/5P1P/8 w - - 0 1" solution="c4d5"
Finale de pions, matériel égal. Place ton roi au contact des pions noirs : c'est le seul coup qui gagne.
:::

::: coup fen="r2qr1k1/pp1nbppp/2p1pn2/8/2PP1B2/3Q1NN1/PP3PPP/R3R1K1 w - - 3 13" solution="a1d1" moteur="plan"
Avant de lancer ta majorité par c5, protège ta dame d3 : place ta tour a1 en d1, derrière elle. Ainsi, si la colonne s'ouvre, la tour reprendra.
:::

::: coup fen="8/1p4pp/p4p2/1PP1k3/P6P/4K1P1/8/8 w - - 0 1" solution="c5c6"
Finale de pions, matériel égal. Crée un pion passé avec ta majorité de l'aile dame.
:::

::: coup fen="r2q1rk1/pp2ppbp/2n3p1/8/3PP1b1/4BN2/P3BPPP/R2Q1RK1 w - - 3 12" solution="d4d5" moteur="plan"
Dans cette Grünfeld, ta majorité centrale est forte. Avance-la : pousse ton pion d, qui attaque le cavalier c6.
:::

::: coup fen="8/pp3ppp/4pk2/8/8/4K3/PPP2PPP/8 w - - 0 1" solution="e3d4" moteur="plan"
Finale de pions. Avant d'avancer tes pions, centralise ton roi en d4, près de ta majorité.
:::

::: qcm reponse="b"
En quelle année Ernst Grünfeld met-il au point la défense qui porte son nom ?
- [a] En 1749
- [b] En 1922
- [c] En 1972
> En 1922, à Vienne. 1749 est l'année du livre de Philidor.
:::

::: qcm reponse="c"
Qu'est-ce qu'un pion candidat ?
- [a] Un pion qui vient d'être promu, et qui attend de choisir sa pièce
- [b] Un pion arriéré
- [c] Dans une majorité, le pion qui n'a pas de pion adverse en face
> C'est lui qui deviendra passé : on le pousse en tête.
:::

::: qcm reponse="a"
Une majorité de trois pions contre deux, sans pions doublés, peut-elle créer un pion passé ?
- [a] Oui, si les pions avancent ensemble
- [b] Non, deux pions en arrêtent toujours trois
- [c] Seulement avec l'aide de la dame
> Trois pions qui avancent groupés finissent par en faire passer un.
:::

::: qcm reponse="d"
Dans la sicilienne, après l'échange du pion c noir contre le pion d blanc, qui a la majorité au centre ?
- [a] Les Blancs
- [b] Personne
- [c] Cela dépend du roque
- [d] Les Noirs
> Deux pions noirs (d et e) contre un blanc (e) au centre ; en échange, les Blancs ont la majorité à l'aile dame.
:::

::: qcm reponse="b"
Pourquoi avancer sa majorité « en groupe » ?
- [a] Pour que les pions arrivent tous en même temps à la promotion
- [b] Pour que les pions se soutiennent et qu'un seul pion adverse ne puisse pas en bloquer plusieurs
- [c] Parce qu'un pion seul ne peut pas avancer
> Des pions qui avancent ensemble se protègent ; un pion parti seul se fait bloquer ou prendre.
:::

::: qcm reponse="c"
Quel camp profite le plus des échanges de pièces dans une sicilienne où les Blancs ont la majorité à l'aile dame ?
- [a] Les Noirs, toujours, parce qu'ils ont la majorité au centre
- [b] Aucun : les échanges ne changent rien aux pions
- [c] Les Blancs, dont la majorité éloignée compte surtout en finale
> Plus on approche de la finale, plus la majorité éloignée pèse.
:::
