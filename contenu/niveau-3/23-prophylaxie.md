---
id: n3-prophylaxie
titre: La prophylaxie
ordre: 23
---
# Histoire

Ovide raconte, au premier livre des *Métamorphoses*, que Junon confia la garde de la belle Io à **Argus**, le géant aux cent yeux. Deux seulement se reposaient à la fois ; les autres veillaient, de jour comme de nuit. Il fallut à Mercure de longues histoires et le chant d'une flûte pour les fermer tous. Aux échecs, ton adversaire n'a pas de flûte. Il compte seulement sur le moment où tu regarderas ailleurs.

::: position fen="r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 w - - 1 9" avant="e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 d7d6 c2c3 e8g8" fleches="c8g4"
Veiller comme Argus, c'est la [[prophylaxie]] : avant de jouer ton propre plan, regarder celui de l'adversaire, et l'empêcher. Dans cette espagnole, les Blancs aimeraient pousser d4. Mais les Noirs attendent ce moment pour sortir leur fou en g4 et clouer le cavalier f3, qui défend d4. Le joueur prophylactique voit ce fou avant qu'il ne bouge.
:::

::: position fen="r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1 b - - 0 9" cases="g4"
Le mot vient de la médecine : prévenir plutôt que guérir. C'est **Aron Nimzowitsch** qui l'a fait entrer dans les échecs. Dans *Mon système*, paru en allemand à partir de 1925, il en fait l'un des piliers du jeu de position. Ici, les Blancs ont joué h3 : le pion garde g4, et le fou c8 n'y viendra plus. Ce coup ne menace rien et ne gagne rien. Il enlève une idée à l'adversaire.
:::

::: position fen="r1bqr1k1/ppn2pbp/3p1np1/2pP4/P3P3/2N2P2/1P1NB1PP/R1BQ1RK1 b - - 0 12" cases="b5"
Une génération plus tard, **Tigran Petrossian**, champion du monde de 1963 à 1969, fait de la prophylaxie un art. Ses adversaires préparent un plan ; ils découvrent souvent, au moment de le lancer, qu'il a été empêché quelques coups plus tôt. Dans cette Benoni, une position d'école, le pion blanc a4 garde la case b5 : la poussée …b5, que les Noirs préparaient, devient bien plus difficile.
:::

::: qcm reponse="b"
Qu'est-ce que la prophylaxie ?
- [a] Une attaque rapide contre le roi adverse, avant qu'il ait le temps de roquer
- [b] Empêcher l'adversaire de réaliser son idée, avant qu'il ne la joue
- [c] Échanger toutes les pièces pour éviter les complications
:::

# Théorie

::: position fen="r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 w - - 1 9" fleches="c8g4" cases="g4"
**Quoi.** Un coup prophylactique enlève à l'adversaire un coup qu'il aimerait jouer. Dans cette espagnole, le fou c8 voudrait venir en g4 : il clouerait le cavalier f3 devant la dame d1, car rien ne se trouve entre eux en e2. Les Blancs jouent h3 : le pion garde g4, et ni le fou c8 ni le cavalier f6 ne peuvent plus s'y poser sans être pris. Stockfish choisit lui-même h3 comme meilleur coup.
:::

::: position fen="rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq - 2 5" cases="b5"
**Les Noirs aussi.** Dans la sicilienne, le cavalier d4 aimerait sauter en b5, et le fou f1 pourrait y venir avec échec. Avec …a6, le coup qui définit la variante Najdorf, les Noirs gardent b5 avec un pion : ni le cavalier ni le fou n'y viendront plus sans être pris.
:::

::: position fen="rnbqkb1r/pp3ppp/3p1n2/4p3/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 6" depart="rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq - 0 5" avant="e7e5" suite="f1b5" cases="b5"
**Pourquoi c'est utile.** Un coup prophylactique ne gagne rien tout de suite : il prépare la suite. Regarde ce qui se passe sans …a6. Si les Noirs poussent …e5 tout de suite pour chasser le cavalier d4, la case b5 est libre : le fou f1 y vient avec échec, et Stockfish choisit justement Fb5+. Avec …a6 joué d'abord, la même poussée …e5 se fait sans cet ennui. Moins l'adversaire a de bons coups, plus il risque d'en choisir un mauvais.
:::

::: position fen="r1bqr1k1/ppn2pbp/3p1np1/2pP4/4P3/2N2P2/PP1NB1PP/R1BQ1RK1 w - - 1 12" fleches="b7b5" cases="b5"
**Comment**, en trois temps :
1. **Demande-toi ce que veut l'adversaire.** C'est la première des trois questions du module sur le [[plan]]. Ici, dans cette Benoni, les Noirs veulent pousser …b5 : leur [[rupture]] à l'aile dame, que le cavalier c7 soutient déjà.
2. **Cherche le coup le plus simple qui l'en empêche** : un pion qui garde la case, une pièce qui la couvre. Ici, a4 : le pion garde b5. Stockfish choisit a4 comme meilleur coup.
3. **Vérifie ce que ton coup abandonne** : une case qu'il ne garde plus, un temps perdu, une menace adverse que tu n'as pas parée.
:::

::: position fen="rnbq1rk1/1p2bppp/p2ppn2/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R b - - 1 9" fleches="h7h6,g2g4" eval="+="
**Quand ça ne marche pas.** La prophylaxie coûte un temps. Si l'adversaire attaque déjà, ce temps manque. Ici, les Blancs ont roqué côté dame et les Noirs côté roi : c'est une course de [[roques-opposes|roques opposés]]. Les Noirs aimeraient empêcher Fg5 par …h6. Mais …h6 offre au pion g blanc une cible, un [[crochet]] : g4 puis g5 viendra toucher h6 et chasser le cavalier f6, et la colonne *g* s'ouvrira vers le roi noir. Stockfish donne déjà un léger avantage aux Blancs, et il préfère de loin …Cc6, qui développe une pièce et prépare la contre-attaque.
:::

::: qcm reponse="c" fen="r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 w - - 1 9"
Dans cette espagnole, pourquoi les Blancs jouent-ils h3 ?
- [a] Pour préparer g4 et une attaque de pions contre le roi noir
- [b] Pour donner une case de fuite au fou b3
- [c] Pour empêcher …Fg4, qui clouerait le cavalier f3
:::

# Démonstration

::: ligne fen="r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 w - - 1 9" coups="h2h3 c6a5 b3c2 c7c5 d2d4"
**La prophylaxie avant le centre.** Une ligne d'école de l'espagnole fermée. Les Blancs veulent pousser d4 ; ils commencent par lui préparer le terrain. Avance coup par coup.
- Le coup prophylactique : g4 est gardée. Le fou c8 n'y viendra pas.
- Les Noirs chassent le fou b3, qui visait le pion f7.
- Le fou recule en c2. De là, il garde e4.
- Les Noirs gagnent de l'espace à l'aile dame et visent d4.
- Les Blancs poussent enfin d4. Le pion est soutenu par c3, par le cavalier f3 et par la dame d1, et aucun fou noir ne viendra en g4 clouer le cavalier.
:::

::: position fen="r1bq1rk1/4bppp/p2p1n2/npp1p3/3PP3/2P2N1P/PPB2PP1/RNBQR1K1 b - - 0 11" cases="d4,g4"
**Le bilan.** Les Blancs ont leur centre e4-d4. Le pion d4 est attaqué deux fois, par les pions c5 et e5, et défendu trois fois. Le fou c8 n'a toujours pas de case active vers l'aile roi : g4 est gardée, f5 aussi, par le pion e4. Un seul petit pas de pion, joué deux coups plus tôt, a rendu tout cela possible.
:::

::: ligne fen="rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq - 2 5" coups="a7a6 f1e2 e7e5 d4b3" camp="noirs"
**La même idée chez les Noirs.** Une ligne de la sicilienne Najdorf. Avance coup par coup.
- Le coup prophylactique : la case b5 est gardée.
- Les Blancs développent leur fou en e2.
- Les Noirs poussent …e5, gagnent de l'espace et chassent le cavalier d4.
- Le cavalier recule en b3. Il ne peut pas aller en b5, que garde le pion a6.
:::

::: qcm reponse="a"
Dans la Najdorf, que permet le coup prophylactique …a6 ?
- [a] De pousser plus tard …e5 sans craindre un cavalier ou un fou blanc en b5
- [b] De roquer côté dame tout de suite
- [c] De gagner le pion e4, que les Blancs ne peuvent plus défendre
:::

# Exercices

::: coup fen="r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 w - - 1 9" solution="h2h3" moteur="plan"
Les Noirs aimeraient jouer …Fg4. Empêche-les : joue un coup de pion qui garde la case g4.
:::

::: coup fen="rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq - 2 5" solution="a7a6" moteur="plan"
Tu as les Noirs. Enlève la case b5 au cavalier d4 et au fou f1 : joue un coup de pion.
> Indice : un pion garde les deux cases en diagonale devant lui.
:::

::: coup fen="r1bqr1k1/ppn2pbp/3p1np1/2pP4/4P3/2N2P2/PP1NB1PP/R1BQ1RK1 w - - 1 12" solution="a2a4" moteur="plan"
Les Noirs préparent la rupture …b5. Freine-la : avance ton pion a de deux cases.
:::

::: qcm reponse="d"
Quelle est la première question d'un joueur prophylactique ?
- [a] Quelle pièce puis-je échanger tout de suite ?
- [b] Combien de pions ai-je de plus que mon adversaire ?
- [c] Comment attaquer le roi adverse le plus vite possible ?
- [d] Que veut jouer mon adversaire ?
> Avant de chercher son propre plan, on regarde celui de l'adversaire.
:::

::: qcm reponse="b"
Un coup prophylactique est bon quand…
- [a] Il menace une pièce adverse
- [b] Il empêche une idée vraiment gênante, sans créer de faiblesse ni perdre un temps précieux
- [c] Il avance un pion de l'aile roi, quelle que soit la position, pour mettre son roi à l'abri
> La prophylaxie coûte un temps : il faut que l'idée empêchée en vaille la peine.
:::

# Pièges

::: position fen="r4rk1/1p1n1ppp/1qp2n2/p1b1p2b/P3P3/2P2NPP/1P1N1PB1/R1BQR1K1 w - - 2 13" fleches="h5f3" cases="f2,c5,b6"
**Penser aux plans… et oublier la menace.** La prophylaxie regarde loin ; elle ne dispense pas de regarder tout près. Ici, le fou c5 et la dame b6 sont alignés vers f2, que seul le roi défend. Le fou h5 cloue le cavalier f3 devant la dame d1. Les Blancs ont envie de jouer b3, pour préparer Fa3. Mais ce coup ne fait rien contre la menace de …Fxf2+.
:::

::: position fen="r4rk1/1p1n1ppp/1qp2n2/p1b1p2b/P3P3/1PP2NPP/3N1PB1/R1BQR1K1 b - - 0 13" depart="r4rk1/1p1n1ppp/1qp2n2/p1b1p2b/P3P3/2P2NPP/1P1N1PB1/R1BQR1K1 w - - 0 13" avant="b2b3" suite="c5f2" eval="-+"
**Ce qui se passe.** Les Blancs ont joué b3. Après …Fxf2+, le roi ne peut pas reprendre : dès que le fou quitte c5, la dame b6 garde f2. Le roi doit fuir, et le fou peut ensuite prendre la tour e1. Stockfish juge les Noirs gagnants. Félicite le pion b3 pour ses projets d'avenir : il n'a simplement pas vu le présent.
:::

::: coup fen="r4rk1/1p1n1ppp/1qp2n2/p1b1p2b/P3P3/1PP2NPP/3N1PB1/R1BQR1K1 b - - 0 13" solution="c5f2"
Tu as les Noirs. Les Blancs ont joué b3 sans regarder f2. Gagne du matériel.
> Indice : quand le fou quitte c5, la dame b6 voit f2.
:::

# Limites

::: position fen="rnbq1rk1/1p2bpp1/p2ppn1p/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R w - - 0 10" depart="rnbq1rk1/1p2bppp/p2ppn2/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R b - - 0 9" avant="h7h6" suite="g2g4" fleches="g2g4" cases="h6,f6"
**Un coup prophylactique peut affaiblir.** Reprends la course des roques opposés. Les Noirs ont joué …h6 pour empêcher Fg5. Les Blancs répondent g4 : le pion ira en g5, attaquera le cavalier f6 et le pion h6, et ouvrira la colonne *g*. Un pion qui avance pour empêcher une idée laisse derrière lui des cases qu'il ne gardera plus, et peut devenir une cible.
:::

::: position fen="r1bqr1k1/ppn2pbp/3p1np1/2pP4/P3P3/2N2P2/1P1NB1PP/R1BQ1RK1 b - - 0 12" cases="b4"
**Empêcher ne suffit pas.** Le pion a4 freine …b5, mais il a un prix : la case b4 ne pourra plus jamais être gardée par un pion blanc, et un cavalier noir pourra s'y installer un jour. La prophylaxie ne remplace pas le plan : une fois l'idée adverse empêchée, il faut encore savoir quoi faire de son temps.
:::

::: qcm reponse="a"
Pourquoi …h6 est-il risqué quand les Blancs ont roqué de l'autre côté et lancent leurs pions ?
- [a] Parce que le pion h6 sert de crochet : g4-g5 viendra le toucher et ouvrir une colonne vers le roi
- [b] Parce que le pion h6 bloque le fou f8
- [c] Parce qu'il est interdit de jouer …h6 avant d'avoir roqué
> Avec les roques opposés, un pion avancé devant son roi donne une cible aux pions adverses.
:::

# Évaluation

::: coup fen="r1bqr1k1/p4ppp/2p2n2/b2p4/7B/P1NB4/1PPQ1PPP/R4RK1 b - - 4 13" solution="d5d4"
Tu as les Noirs. Les Blancs viennent de jouer Dd2, sans regarder la diagonale du fou a5. Gagne du matériel.
> Indice : le cavalier c3 ne peut plus bouger sans abandonner sa dame.
:::

::: coup fen="r1b1k2r/1p1qbppp/p1nppn2/8/N1P2P2/4BB2/PP2N1PP/R2Q1RK1 w kq - 4 14" solution="a4b6"
Les Noirs ont mis leur dame en d7, sans surveiller la case b6. Gagne du matériel.
> Indice : aucun pion noir ne garde b6, et ton fou e3 la soutient.
:::

::: coup fen="r1bqk2r/p4pp1/2pb3p/n2nN3/3P1P2/4p3/PPP1B1PP/RNBQK2R w KQkq - 0 13" solution="e1g1"
Tu aimerais développer ton cavalier b1. Mais demande-toi d'abord ce que veulent les Noirs : un seul coup pare leur idée et garde une position gagnante.
> Indice : le pion e3 coupe la route de ton fou c1, et plus rien ne défend ton pion f4. Ton roi, lui, est encore au centre.
:::

::: coup fen="r1bq1rk1/pp1nppbp/2pp1np1/8/P2PP3/2N2N2/1PP1BPPP/R1BQ1RK1 w - - 1 8" solution="h2h3" moteur="plan"
Tu veux jouer Fe3, mais le cavalier f6 pourrait alors sauter en g4 pour l'attaquer. Prends les devants : joue un coup de pion qui garde g4.
:::

::: qcm reponse="c"
Les Noirs menacent de gagner une pièce tout de suite. Que fais-tu de ton plan prophylactique contre leur rupture à l'aile dame ?
- [a] Je le joue quand même : la prophylaxie passe avant tout
- [b] J'attaque leur roi, pour qu'ils oublient leur menace
- [c] Je pare d'abord la menace concrète ; le plan attendra un coup
> Une menace immédiate passe avant un plan lointain : on regarde tout près, puis loin.
:::

::: qcm reponse="b"
Quel coup est un coup prophylactique typique des Blancs dans l'espagnole fermée ?
- [a] Fxf7+, pour forcer le roi noir à bouger
- [b] h3, pour empêcher …Fg4
- [c] Dh5, pour attaquer le pion f7 et le pion h7 en même temps
> h3 garde g4 avant que le fou c8 n'y vienne clouer le cavalier f3.
:::

::: qcm reponse="d"
Pourquoi un coup prophylactique est-il souvent fort, même s'il ne menace rien ?
- [a] Parce qu'il gagne un pion à coup sûr
- [b] Parce qu'il oblige l'adversaire à échanger les dames
- [c] Parce qu'il met toujours le roi en sécurité
- [d] Parce qu'il enlève de bons coups à l'adversaire, qui risque alors d'en choisir un moins bon
> Moins l'adversaire a de bons coups, plus il a de chances de se tromper.
:::

::: qcm reponse="a"
Quel est le prix d'un coup prophylactique ?
- [a] Un temps, et parfois une case que le pion ne garde plus
- [b] Rien : un coup prophylactique est toujours gratuit
- [c] Une pièce, qu'il faut sacrifier pour empêcher l'idée adverse
> La prophylaxie se paie en temps, et un pion qui avance laisse des cases derrière lui.
:::

# À retenir

::: position fen="r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 w - - 1 9" fleches="c8g4,h2h3" cases="g4"
**La prophylaxie.** Empêcher l'idée de l'adversaire avant qu'il ne la joue. Dans l'espagnole, h3 garde g4 : le fou c8 ne viendra plus clouer le cavalier f3.
:::

::: position fen="rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq - 2 5" fleches="a7a6" cases="b5"
**Pourquoi.** Un coup prophylactique enlève de bons coups à l'adversaire et prépare la suite : dans la Najdorf, …a6 garde b5 et permet plus tard …e5.
:::

::: position fen="r1bqr1k1/ppn2pbp/3p1np1/2pP4/4P3/2N2P2/PP1NB1PP/R1BQ1RK1 w - - 1 12" fleches="b7b5,a2a4"
**Comment.** Demande-toi ce que veut l'adversaire, cherche le coup le plus simple qui l'en empêche, puis vérifie ce que ce coup abandonne. Mais d'abord, regarde les menaces immédiates.
:::

::: position fen="rnbq1rk1/1p2bppp/p2ppn2/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R b - - 1 9" fleches="h7h6,g2g4"
**La limite.** La prophylaxie coûte un temps et peut affaiblir. Avec les roques opposés, …h6 donne un crochet aux pions blancs : dans une course, on attaque plutôt que d'attendre.
:::

# Bonus

::: coup fen="r4rk1/1p1n1ppp/1qp2n2/p1b1p2b/P3P3/2P2NPP/1P1N1PB1/R1BQR1K1 w - - 2 13" solution="d1e2|e1e2|e1f1" moteur="plan"
Les Noirs menacent …Fxf2+. Défends le pion f2 avec ta dame ou avec une tour.
:::

::: coup fen="r1b1k2r/1pq1bppp/p2ppn2/n7/N1P2P2/4BB2/PP2N1PP/R2Q1RK1 w kq - 4 14" solution="e3b6"
Les Noirs ont envoyé leur cavalier en a5, sans surveiller la case b6. Gagne du matériel.
> Indice : une seule pièce peut attaquer à la fois la dame c7 et le cavalier a5.
:::

::: coup fen="r2q1rk1/2p1bppp/p1np1n2/1p2p3/3PP1b1/1BP2N2/PP3PPP/RNBQR1K1 w - - 1 10" solution="c1e3" moteur="plan"
Les Blancs ont poussé d4 sans jouer h3 d'abord, et le fou g4 cloue le cavalier f3. Renforce le pion d4 avec ton fou c1.
:::

::: coup fen="rnbqkb1r/pp3ppp/3p1n2/4p3/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 6" solution="f1b5" moteur="plan"
Les Noirs ont poussé …e5 sans jouer …a6 d'abord. Profite de la case b5 : donne un échec avec ton fou.
:::

::: coup fen="rnbq1rk1/1p2bppp/p2ppn2/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R b - - 1 9" solution="b8c6" moteur="plan"
Tu as les Noirs. Pas de …h6 : dans cette course, développe ton cavalier b8 en c6.
:::

::: coup fen="r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/R4RK1 w - - 9 11" solution="h2h3" moteur="plan"
Le fou c8 aimerait venir en g4 pour attaquer ton cavalier f3. Empêche-le : joue un coup de pion qui garde g4.
:::

::: qcm reponse="c"
Dans quel livre Nimzowitsch fait-il de la prophylaxie un pilier du jeu de position ?
- [a] *L'Analyse du jeu des échecs*
- [b] Le *Livre des jeux* d'Alphonse X
- [c] *Mon système*
> *Mon système*, paru en allemand à partir de 1925. *L'Analyse du jeu des échecs* est le livre de Philidor (1749).
:::

::: qcm reponse="a"
Quel champion du monde, de 1963 à 1969, a fait de la prophylaxie sa marque ?
- [a] Tigran Petrossian
- [b] Wilhelm Steinitz
- [c] José Raúl Capablanca
> Petrossian empêchait les plans adverses avant qu'ils ne naissent.
:::

::: qcm reponse="d"
D'où vient le mot « prophylaxie » ?
- [a] Du vocabulaire militaire : une tranchée creusée devant un camp
- [b] D'un joueur grec du Moyen Âge
- [c] De la marine
- [d] De la médecine : prévenir plutôt que guérir
> En médecine, la prophylaxie désigne tout ce qui prévient une maladie.
:::

::: qcm reponse="b"
Dans l'espagnole, pourquoi le fou en g4 serait-il gênant pour les Blancs ?
- [a] Parce qu'il attaquerait le pion h2
- [b] Parce qu'il clouerait le cavalier f3, qui défend le centre, devant la dame d1
- [c] Parce qu'il empêcherait le roque
> Un cavalier cloué défend mal : la pression sur d4 grandit.
:::

::: qcm reponse="c"
Les Noirs ont joué …a6 dans la Najdorf. Quelle case ont-ils gardée ?
- [a] d5
- [b] e5
- [c] b5
- [d] c4
> Le pion a6 garde b5 : ni le cavalier d4 ni le fou f1 n'y viendront sans être pris.
:::

::: qcm reponse="a"
Le pion a4 freine la rupture …b5 dans la Benoni. Quel est son revers ?
- [a] La case b4 ne pourra plus jamais être gardée par un pion blanc
- [b] Le roi blanc ne peut plus roquer
- [c] Le pion a4 sera pris tout de suite par le fou c8
> Chaque pas de pion laisse une case derrière lui : b4 pourra accueillir un cavalier noir.
:::
