---
id: n1-dame
titre: La dame
ordre: 5
---
# Histoire

Voici l'histoire la plus spectaculaire des échecs : celle d'une pièce minuscule devenue toute-puissante. Dans le [[shatranj]], le conseiller du roi, le *firzan* (ou *fers*), ne faisait qu'**un pas en [[diagonale]]**. En Europe, il devient peu à peu la « reine », mais garde, pendant des siècles, ce pas timide.

::: position fen="k7/8/8/8/3Q4/8/8/7K w - - 0 1" cases="d1,d2,d3,d5,d6,d7,d8,a4,b4,c4,e4,f4,g4,h4,a1,b2,c3,e5,f6,g7,h8,a7,b6,c5,e3,f2,g1"
Puis, à la fin du XVᵉ siècle, en Europe du Sud, la réforme éclate comme un coup de tonnerre : la dame peut désormais traverser l'échiquier d'un bout à l'autre, en ligne droite comme en diagonale. Les contemporains parlent d'échecs « de la dame enragée ». Les parties, autrefois lentes, deviennent soudain rapides, tranchantes, pleines de pièges. Un jeu vieux de près de mille ans renaît : ce sont les échecs modernes, ceux que tu joues aujourd'hui.
:::

::: qcm reponse="b"
Comment se déplaçait l'ancêtre de la dame dans le shatranj ?
- [a] Comme la dame moderne
- [b] D'une seule case en diagonale
- [c] En sautant comme le cavalier
> Le fers était l'une des pièces les plus faibles ; sa transformation date de la fin du XVᵉ siècle.
:::

# Théorie

La dame, la plus puissante et la plus convoitée des pièces, vaut **9** : un peu plus qu'une tour et un fou réunis (8), presque deux tours. Au [[centre]] d'un échiquier vide, elle contrôle 27 cases. Sa force est l'**[[attaque-double|attaque double]]** : elle menace dans huit directions à la fois.

**Comment trouver une attaque double** : repère les cibles (le roi, les pièces non protégées), puis cherche une case d'où la dame les attaque **en même temps**. Si l'une des menaces est un [[échec]], l'adversaire doit d'abord le parer, et l'autre menace passe.

::: position fen="r5k1/6pp/8/8/8/8/5PPP/3Q2K1 w - - 0 1" fleches="d1d5,d5g8,d5a8"
Ici, **Dd5+** donne échec au roi et attaque en même temps la tour a8. Le roi doit répondre à l'échec, et la tour tombe.
:::

::: position fen="r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3" cases="d1,b1,c1,f1"
Mais sa valeur est aussi sa faiblesse : trop précieuse pour s'échanger contre une pièce plus faible, elle doit s'enfuir devant le moindre cavalier. Si elle sort trop tôt, chaque pièce adverse qui l'attaque **gagne un [[temps]]** de [[developpement|développement]]. En [[ouverture]], on sort d'abord les cavaliers et les fous.
:::

::: qcm reponse="a"
Pourquoi ne sort-on pas la dame trop tôt ?
- [a] Les pièces adverses l'attaquent en se développant
- [b] Parce que c'est interdit par les règles avant le roque
- [c] Parce qu'elle ne peut pas revenir
> Chaque fois qu'elle doit fuir, l'adversaire sort une pièce de plus.
:::

# Démonstration

::: position fen="r5k1/6pp/8/8/8/8/5PPP/3Q2K1 w - - 0 1" fleches="d1d5" eval="+-"
**Dd5+** : échec au roi et attaque de la tour. Après le coup du roi, **Dxa8+**.
:::

::: position fen="r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4" cases="f7" fleches="h5f7,c4f7"
Le **[[mat-du-berger|mat du berger]]** : la dame et le fou visent ensemble la case f7, défendue seulement par le roi. **Dxf7** est mat. Ce schéma, que chacun croit connaître, piège encore des milliers de débutants chaque jour.

Pourquoi « berger » ? Personne ne le sait avec certitude. Les Allemands et les Espagnols parlent aussi d'un berger, les Anglais d'un écolier, les Italiens d'un barbier.
:::

::: position fen="r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3" cases="f7"
Comment s'en défendre ? Ici, la dame et le fou menacent déjà **Dxf7#**. La meilleure parade est **…g6** : le pion bloque la diagonale et chasse la dame. **…De7** protège aussi f7. Mais **…Cf6??**, le coup le plus naturel du monde, perd tout de suite.
:::

::: qcm reponse="b" fen="r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3"
Les Noirs ont le trait. Quelle est la meilleure défense ?
- [a] …Cf6, qui développe une pièce et défend la case h7
- [b] …g6, qui pare le mat et chasse la dame
- [c] …d6, qui ouvre le fou c8
> …Cf6?? et …d6?? permettent Dxf7#. …g6 bloque la diagonale h5-f7 et attaque la dame, qui doit reculer.
:::

# Exercices

::: coup fen="r5k1/6pp/8/8/8/8/5PPP/3Q2K1 w - - 0 1" solution="d1d5"
Gagne la tour noire.
> Indice : c'est ta dame qui joue, et elle donne échec.
:::

::: coup fen="3q2k1/5ppp/8/8/8/8/6PP/R5K1 b - - 0 1" solution="d8d4"
Tu as les Noirs. Gagne la tour blanche.
> Indice : c'est ta dame qui joue, et elle donne échec.
:::

::: coup fen="6k1/5ppp/8/2r3n1/8/8/5PPP/3Q2K1 w - - 0 1" solution="d1d8"
Mat en 1.
> Indice : c'est ta dame qui joue, et elle donne échec.
:::

::: coup fen="r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4" solution="h5f7"
Mat en 1.
> Indice : c'est ta dame qui joue, et elle prend en donnant échec.
:::

::: qcm reponse="c"
Combien vaut la dame ?
- [a] 5
- [b] 7
- [c] 9
> Environ une tour (5) plus un fou (3), un peu plus encore.
:::

::: coup fen="4k3/3q4/8/8/4N3/8/5PPP/4K3 w - - 0 1" solution="e4f6"
La dame non plus n'est pas à l'abri d'une [[fourchette]]. Gagne-la.
> Indice : c'est ton cavalier qui joue, et il donne échec.
:::

# Pièges

::: position fen="rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3" avant="f2f3 e7e5 g2g4 d8h4" eval="#"
Le **[[mat-du-lion|mat du lion]]**, le plus rapide possible : après 1.f3 e5 2.g4??, **Dh4** est mat. Les deux pions avancés ont ouvert la diagonale du roi blanc.
:::

::: position fen="6k1/5ppp/8/8/8/8/q4PPP/1R4K1 w - - 0 1" cases="a2,b8"
La **dame gourmande** : la dame noire est allée croquer un pion en a2, très loin de son roi. Délicieux, sans doute ; pendant ce temps, plus personne ne garde la dernière [[rangée]].
:::

::: coup fen="6k1/5ppp/8/8/8/8/q4PPP/1R4K1 w - - 0 1" solution="b1b8"
Félicite la dame gourmande pour son pion.
> Indice : c'est ta tour qui joue, et elle donne échec.
:::

# Limites

::: position fen="2r3k1/2p2ppp/3bn3/8/8/7P/P4PP1/3Q2K1 w - - 0 1" eval="-+"
La dame n'est pas invincible. Contre **trois pièces** (tour, fou et cavalier : 11 points), elle est souvent perdante : les pièces se protègent entre elles et la dame ne trouve plus de cible.
:::

::: position fen="8/8/8/4k3/8/8/8/3QK3 w - - 0 1" eval="+-"
Et elle a besoin de son roi pour mater : seule, elle peut donner mille échecs sans jamais mater. Tu l'as vu au niveau 0 : la dame enferme, le roi vient finir.
:::

::: qcm reponse="b" fen="2r3k1/2p2ppp/3bn3/8/8/7P/P4PP1/3Q2K1 w - - 0 1"
Qui est le mieux ici ?
- [a] Les Blancs, car la dame est la pièce la plus forte
- [b] Les Noirs : 11 points contre 9
- [c] Personne : 9 contre 9, c'est égal
> 5 + 3 + 3 = 11 contre 9, et les pièces se protègent entre elles.
:::

# Évaluation

::: qcm reponse="a"
Qu'est-ce qu'une attaque double ?
- [a] Un coup qui crée deux menaces à la fois
- [b] Deux pièces qui attaquent la même case, l'une derrière l'autre
- [c] Un échec donné deux fois de suite
> L'adversaire ne peut parer qu'une menace : l'autre réussit.
:::

::: qcm reponse="c"
Quand la dame est-elle devenue la pièce la plus forte ?
- [a] Dans le chaturanga
- [b] Au XIXᵉ siècle, avec les premiers tournois
- [c] À la fin du XVᵉ siècle, en Europe
> Les « échecs de la dame enragée » marquent la naissance du jeu moderne.
:::

::: qcm reponse="b"
Quelle case vise le mat du berger ?
- [a] e8
- [b] f7
- [c] h7
> f7 n'est défendue que par le roi au début de la partie.
:::

::: qcm reponse="a"
Que faut-il sortir en premier dans l'ouverture ?
- [a] Les cavaliers et les fous
- [b] La dame
- [c] Les tours, sur les colonnes ouvertes
> Les [[piece-mineure|pièces mineures]] d'abord ; la dame et les tours ensuite.
:::

::: qcm reponse="c"
Que vaut la dame face à tour, fou et cavalier ?
- [a] Beaucoup plus
- [b] Exactement autant
- [c] Souvent moins
> 9 contre 11 : les trois pièces l'emportent souvent.
:::

::: coup fen="1k5r/pp6/8/8/8/8/PPP5/1K2Q3 w - - 0 1" solution="e1e5"
Gagne la tour.
:::

::: coup fen="1k6/ppp5/8/8/8/8/PPP4q/1K4R1 w - - 0 1" solution="g1g8"
Mat en 1.
:::

::: coup fen="1k2q3/ppp5/8/8/8/8/PP6/1K5R b - - 0 1" solution="e8e4"
Les Noirs gagnent la tour.
:::

# À retenir

::: position fen="r5k1/6pp/8/8/8/8/5PPP/3Q2K1 w - - 0 1" fleches="d1d5,d5g8,d5a8" eval="+-"
**La force de la dame : l'[[attaque-double|attaque double]].** Repère les cibles, puis la case d'où elle les attaque en même temps. Ici, **Dd5+** donne échec et vise la tour a8 : le roi doit parer l'échec, et la tour tombe.
:::

::: position fen="r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3" cases="d1,b1,c1,f1"
**Ne la sors pas trop tôt.** Elle vaut 9 : elle ne peut pas s'échanger contre une pièce plus faible et doit fuir chaque attaque. Chaque fuite donne un [[temps]] de [[developpement|développement]] à l'adversaire. On sort d'abord cavaliers et fous.
:::

::: position fen="r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4" cases="f7" fleches="h5f7,c4f7" eval="+-"
**Le [[mat-du-berger|mat du berger]].** Dame et fou visent ensemble f7, défendue seulement par le roi : **Dxf7** est mat. La faiblesse de f7 (et de f2) vient de là : au départ, seul le roi la protège.
:::

::: position fen="r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3" cases="f7"
**La défense.** Contre la menace Dxf7#, **…g6** bloque la diagonale et chasse la dame ; **…De7** protège aussi f7. Le coup naturel **…Cf6??** laisse le mat.
:::

# Bonus

::: coup fen="3q2k1/5ppp/8/8/8/8/6PP/R5K1 b - - 0 1" solution="d8d4"
Les Noirs gagnent la tour.
:::

::: coup fen="6k1/5ppp/8/2r3n1/8/8/5PPP/3Q2K1 w - - 0 1" solution="d1d8"
Mat en 1.
:::

::: coup fen="r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4" solution="h5f7"
Mat en 1.
:::

::: coup fen="r5k1/6pp/8/8/8/8/5PPP/3Q2K1 w - - 0 1" solution="d1d5"
Attaque double.
:::

::: coup fen="6k1/5ppp/8/8/8/8/q4PPP/1R4K1 w - - 0 1" solution="b1b8"
Mat en 1.
:::

::: coup fen="k7/8/1K6/8/8/8/7Q/8 w - - 0 1" solution="h2h8"
Mat en 1.
:::

::: qcm reponse="b"
Dans le mat du lion, quels coups blancs ouvrent la diagonale du roi ?
- [a] e4 et d4
- [b] f3 et g4
- [c] h4 et g3
> Les pions f et g avancés laissent passer la dame noire jusqu'en h4.
:::

::: qcm reponse="a"
Pourquoi dit-on que la dame « gagne des temps » à l'adversaire quand elle sort trop tôt ?
- [a] Chaque attaque contre elle aide l'adversaire
- [b] Elle fait perdre du temps à la pendule, car il faut beaucoup calculer
- [c] Elle doit rester à côté du roi
> Elle doit fuir à chaque attaque : l'adversaire, lui, avance.
:::

::: qcm reponse="c"
Quelles pièces la dame combine-t-elle ?
- [a] Roi et cavalier
- [b] Fou et cavalier
- [c] Tour et fou
> La dame va en ligne droite comme la tour et en diagonale comme le fou.
:::

::: qcm reponse="b"
Comment appelait-on l'ancêtre de la dame dans le shatranj ?
- [a] L'alfil
- [b] Le fers, le conseiller
- [c] Le rukh, ancêtre de la tour
> L'alfil est l'ancêtre du fou, le rukh celui de la tour.
:::

::: qcm reponse="a" fen="r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3"
Pourquoi …g6 est-elle la défense la plus active ?
- [a] Elle pare le mat et attaque la dame
- [b] Elle développe une pièce
- [c] Elle prépare le grand roque et ouvre la colonne b
> La dame blanche doit fuir : les Noirs gagnent un temps.
:::

::: qcm reponse="c"
La dame peut-elle mater seule, sans l'aide de son roi, un roi au milieu de l'échiquier ?
- [a] Oui, en quelques coups
- [b] Oui, si elle reste au centre
- [c] Non, elle a besoin de son roi
> Seule, elle ne peut que donner des échecs.
:::
