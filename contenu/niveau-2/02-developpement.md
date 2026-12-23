---
id: n2-developpement
titre: Le développement et les temps
ordre: 2
---
# Histoire

En 1858, un jeune homme de La Nouvelle-Orléans traverse l'Atlantique. Il s'appelle **Paul Morphy**, il n'a pas encore vingt et un ans, et il vient de remporter le premier grand tournoi américain. En Europe, les maîtres le regardent arriver avec la politesse distraite qu'on réserve aux visiteurs exotiques.

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
Quelques mois plus tard, ils ne sourient plus. À Paris, Morphy bat **Adolf Anderssen**, que beaucoup tenaient pour le meilleur joueur d'Europe. Son secret n'a rien de magique : pendant que ses adversaires se lancent dans des attaques précoces, lui sort **toutes** ses pièces, met son roi à l'abri, puis ouvre les lignes au moment où son armée est prête. Ses adversaires attaquent avec deux pièces ; il répond avec six.
:::

::: position fen="rnb1kbnr/ppp2ppp/3p4/q5B1/2B1P3/2N2N2/PPPQ1PPP/3RR1K1 b kq - 0 10" cases="c3,f3,c4,g5,d2,d1,e1,g1,a5"
À quoi ressemble une armée « toute sortie » ? Voici une position d'école, pas une partie de Morphy. Chez les Blancs, les deux cavaliers, les deux fous et la dame ont quitté leur case ; le roi s'est mis à l'abri par le roque, et les deux tours se sont rejointes au centre. Chez les Noirs, une seule pièce a bougé : la dame, partie seule en promenade en a5. Sept pièces au travail d'un côté, une de l'autre : c'est ce genre de tableau qu'il faut avoir avant d'ouvrir le jeu.
:::

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
Puis, aussi soudainement qu'il était apparu, Morphy quitte la scène et ne joue presque plus jamais en compétition. Il laisse aux joueurs une leçon qui n'a pas pris une ride : dans l'ouverture, on ne gagne pas en frappant le premier, mais en arrivant le premier avec toute son armée.
:::

::: qcm reponse="c"
Quel était le secret de Morphy dans l'ouverture ?
- [a] Attaquer le roi dès le deuxième coup, avec la dame
- [b] Jouer beaucoup de coups de pion
- [c] Sortir ses pièces avant d'ouvrir les lignes
> Développer d'abord, ouvrir ensuite : son armée était prête avant celle de l'adversaire.
:::

# Théorie

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
L'ouverture est une course. Au départ, les deux armées dorment derrière leurs pions ; chaque coup est un pas, qu'on appelle un [[temps]]. Le [[developpement|développement]], c'est le chemin que fait chaque pièce de sa case de départ vers une case où elle sert à quelque chose. Celui qui finit la course le premier peut ouvrir le jeu pendant que l'autre noue encore ses lacets.
:::

::: position fen="rnbqkb1r/1ppp1pp1/p4n1p/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 2 5" cases="c3,f3,c4,f6,a6,h6"
**Compter les temps.** Chaque camp a joué quatre coups. Les Blancs ont sorti trois pièces (Cf3, Fc4, Cc3) en plus de leur pion e4. Les Noirs n'en ont sorti qu'une (Cf6) : …a6 et …h6 n'ont développé personne. Les Blancs ont **deux temps d'avance**. Ce n'est pas un détail : c'est comme jouer deux coups de suite.
:::

::: position fen="rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq - 1 3" avant="e2e4 d7d5 e4d5 d8d5 b1c3" fleches="c3d5"
**Gagner un temps.** Après 1.e4 d5 2.exd5 Dxd5, le coup **3.Cc3** développe un cavalier **et** attaque la dame. Elle doit fuir : les Noirs jouent un coup qui ne développe rien, pendant que les Blancs ont sorti une pièce. Se développer avec une menace, c'est faire avancer son jeu aux frais de l'adversaire.

Et l'inverse : on **perd un temps** en bougeant deux fois la même pièce sans raison, en jouant des coups de pion qui ne libèrent personne, ou en sortant une pièce là où elle se fera chasser.
:::

::: position fen="r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w kq - 0 6"
**La méthode**, en quatre règles :
1. sors une pièce à chaque coup, de préférence vers le [[centre]] : les cavaliers en f3 et c3, les fous sur des [[diagonale|diagonales]] ouvertes ;
2. ne joue que les coups de pion utiles : un ou deux pions du centre, pour ouvrir la route des fous ;
3. ne bouge pas deux fois la même pièce sans raison concrète (prendre, fuir une attaque, gagner quelque chose) ;
4. [[roque]], puis relie tes tours.

Un repère ancien dit que **trois temps valent environ un pion**. Ce n'est pas une loi, mais il explique pourquoi on accepte parfois de donner un pion pour sortir ses pièces plus vite : c'est le [[gambit]].
:::

::: position fen="r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4" avant="e2e4 e7e5 g1f3 b8c6 f1b5 a7a6" suite="b5a4" fleches="b5a4"
**Quand ça ne marche pas.** Ces règles sont des guides, pas des lois. Après 1.e4 e5 2.Cf3 Cc6 3.Fb5 a6, le fou attaqué recule en a4 : il bouge deux fois, mais les Noirs ont dépensé …a6 pour le chasser, et le compte reste juste. Et si l'adversaire laisse une pièce en prise, prends-la, même si ce n'est pas « un coup de développement ». Le concret passe toujours avant les principes.
:::

::: qcm reponse="b"
Après 1.e4 d5 2.exd5 Dxd5 3.Cc3, pourquoi dit-on que les Blancs ont gagné un temps ?
- [a] Parce qu'ils ont pris un pion
- [b] Le cavalier se développe en chassant la dame
- [c] Parce que le cavalier menace le mat en f7 avec la dame
> La dame doit fuir sans rien développer, pendant que les Blancs ont sorti une pièce.
:::

# Démonstration

::: position fen="rnbqkbnr/pppp1ppp/8/8/2B1P3/8/PB3PPP/RN1QK1NR b KQkq - 0 5" avant="e2e4 e7e5 d2d4 e5d4 c2c3 d4c3 f1c4 c3b2 c1b2" fleches="c4f7,b2g7" eval="="
**Un pion contre des temps : le Gambit danois.** Après 1.e4 e5 2.d4 exd4 3.c3 dxc3 4.Fc4 cxb2 5.Fxb2, les Blancs ont donné **deux pions**. En échange, leurs deux fous balaient l'échiquier, l'un vers f7, l'autre vers g7, et toutes leurs pièces sont prêtes à sortir. Les Noirs n'ont encore rien développé. [[stockfish|Stockfish]] juge la position égale : deux pions de moins, mais une armée en avance.
:::

::: position fen="rnbqkbnr/pppp1ppp/8/8/2B1P3/8/PB3PPP/RN1QK1NR b KQkq - 0 5" cases="g8,b8,f8"
Que doivent faire les Noirs ? Surtout pas courir après un troisième pion. Ils doivent se dépêcher de sortir leurs pièces (…Cf6, …Cc6, …Fb4+) : chaque coup lent offre aux Blancs le temps d'ouvrir le jeu. Le matériel ne sert à rien à une armée encore au lit.
:::

::: position fen="rnbqkb1r/1ppp1pp1/p4n1p/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 2 5" fleches="f3e5"
**Comment l'avance se convertit.** Reprends la position aux deux temps d'avance. Les coups …a6 et …h6 ne protègent pas e5, et le fou c4 vise déjà f7. Une avance de développement n'est pas qu'un confort : elle crée des cibles que l'adversaire, en retard, ne peut plus toutes défendre. À toi de le prouver dans les exercices.
:::

::: qcm reponse="a" fen="rnbqkbnr/pppp1ppp/8/8/2B1P3/8/PB3PPP/RN1QK1NR b KQkq - 0 5"
Dans le Gambit danois, qu'ont obtenu les Blancs pour leurs deux pions ?
- [a] Une avance de développement
- [b] Un pion passé
- [c] Rien : c'est une erreur qui coûte un pion et la partie
> Les fous c4 et b2 sont déjà actifs, et les autres pièces blanches sortent vite : c'est le prix des deux pions.
:::

# Exercices

::: coup fen="rnbqkb1r/1ppp1pp1/p4n1p/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 2 5" solution="f3e5"
Les Noirs ont préféré deux coups de pion (…a6 et …h6) à leur développement. Ramasse ce qu'ils ont oublié de protéger.
> Indice : c'est un cavalier qui joue, et il prend.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 d7d5 e4d5 d8d5 b1c3" moteur="ouverture"
Gagne un temps : prends le pion d5, puis développe-toi en attaquant la dame qui l'a repris.
> Indice : e4, exd5, puis Cc3.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 e1g1 g8f6 d2d3" moteur="ouverture"
Applique la méthode : un pion au centre, les [[piece-mineure|pièces mineures]] du roi, le roque, puis un pion qui ouvre la route du fou c1.
> Indice : e4, Cf3, Fc4, O-O, d3.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e5 g1f3 b8c6 f1c4 g8f6|e7e5 g1f3 b8c6 f1c4 f8c5" moteur="ouverture"
Tu as les Noirs. Réponds à e4 par un pion au centre, puis sors tes pièces mineures, une par coup.
> Indice : …e5, …Cc6, puis …Cf6 ou …Fc5.
:::

::: qcm reponse="c"
Après 1.e4 e5 2.Cf3 a6 3.Fc4 h6 4.Cc3 Cf6, combien de pièces chaque camp a-t-il développées ?
- [a] Trois chacun
- [b] Deux pour les Blancs, deux pour les Noirs
- [c] Trois pour les Blancs, une pour les Noirs
> Cf3, Fc4 et Cc3 contre le seul Cf6 : …a6 et …h6 ne développent rien.
:::

::: qcm reponse="b"
Lequel de ces coups **perd** un temps dans l'ouverture, sans raison ?
- [a] Sortir un cavalier vers le centre
- [b] Rejouer sans raison une pièce déjà sortie
- [c] Roquer
> Bouger deux fois la même pièce sans raison laisse l'adversaire sortir une pièce de plus.
:::

# Pièges

::: position fen="rnbqkbnr/pppp2pp/5p2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3" avant="e2e4 e7e5 g1f3 f7f6" fleches="h5e8"
**Le coup de pion de trop.** Après 1.e4 e5 2.Cf3, défendre e5 par **2…f6?** semble naturel. C'est une triple erreur : le pion ne développe rien, il prend au cavalier g8 sa meilleure case, et il ouvre la diagonale h5-e8 qui mène au roi noir. On l'appelle la défense Damiano, du nom d'un auteur portugais du XVIᵉ siècle qui la déconseillait déjà.
:::

::: position fen="rnbqkbnr/pppp2pp/8/4p3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq - 0 4" avant="e2e4 e7e5 g1f3 f7f6 f3e5 f6e5"
Les Blancs jouent **3.Cxe5!**, et si les Noirs reprennent **3…fxe5?**, leur roi se retrouve seul face à l'armée blanche. (Après 3.Cxe5, le moins mauvais est …De7, et les Blancs restent nettement mieux.)
:::

::: coup fen="rnbqkbnr/pppp2pp/8/4p3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq - 0 4" solution="d1h5 e8e7 h5e5"
Les Noirs ont repris ton cavalier avec un enthousiasme admirable. Montre-leur ce que coûte une diagonale ouverte vers le roi : [[échec]], puis ramasse ce que tu peux.
> Indice : la dame en h5, puis en e5 avec échec.
:::

# Limites

::: position fen="r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w kq - 0 6" eval="="
**Une avance s'évapore.** Ici, les deux camps ont sorti leurs pièces de l'aile roi : personne n'a de temps d'avance, et la position est égale. Une avance de développement est un capital qui fond : si tu ne l'utilises pas vite, en ouvrant le centre ou en créant une menace, l'adversaire termine son développement et elle disparaît.
:::

::: position fen="rnbqkbnr/pppp1ppp/8/8/2B1P3/8/PB3PPP/RN1QK1NR b KQkq - 0 5" eval="="
Et un gambit n'est pas un cadeau gratuit : dans le Gambit danois, les Blancs ont deux pions de moins. Si les Noirs se développent sans faute, l'attaque s'essouffle et ces deux pions pèseront en [[finale]]. On donne du matériel pour des temps seulement si l'on peut les utiliser.
:::

::: qcm reponse="a"
Que devient une avance de développement qu'on n'utilise pas ?
- [a] Elle disparaît peu à peu
- [b] Elle se transforme toujours en pion de plus, tôt ou tard
- [c] Elle reste pour toute la partie
> Les temps sont un capital qui fond : on les convertit vite, en ouvrant le jeu ou en créant des menaces.
:::

# Évaluation

::: qcm reponse="b"
Qu'appelle-t-on un temps ?
- [a] La durée de réflexion d'un joueur
- [b] Un coup, vu comme une unité de rythme
- [c] Une pièce développée
> Gagner un temps, c'est avancer son jeu pendant que l'adversaire répond à une menace.
:::

::: coup fen="rnbqkb1r/pppp1ppp/5n2/4N3/8/8/PPPPQPPP/RNB1KB1R w KQkq - 2 5" solution="e5c6"
Les Noirs ont imité tous tes coups, sauf le dernier. Montre-leur les limites de l'imitation.
> Indice : un [[attaque-a-la-decouverte|échec à la découverte]].
:::

::: coup fen="r1b1kb1r/ppqp1ppp/2n1p3/8/2B1P1n1/2N2N1P/PP2QPP1/R1B2RK1 b kq - 0 9" solution="c6d4"
Tu as les Noirs. Les Blancs ont roqué et chassent ton cavalier g4. Ta dame vise h2 ; trouve le coup qui gagne.
:::

::: coup fen="rnbqkbnr/p3pppp/8/1p6/2pP4/4P3/1P3PPP/RNBQKBNR w KQkq - 0 6" solution="d1f3"
Les Noirs se sont accrochés au pion du gambit au lieu de sortir leurs pièces. Gagne du matériel.
> Indice : la grande diagonale mène à la tour a8.
:::

::: qcm reponse="c"
Quel est l'ordre conseillé pour le développement ?
- [a] La dame d'abord, puis les tours
- [b] Tous les pions, puis les pièces
- [c] Pions du centre, pièces mineures, roque, tours
> On garde la dame et les tours pour la fin : elles ont besoin de lignes ouvertes.
:::

::: qcm reponse="a"
Qu'est-ce qu'un gambit ?
- [a] Un pion donné pour du temps
- [b] Un échange de dames
- [c] Un roque du côté de la dame, fait avant le dixième coup
> On donne du matériel pour des temps ; il faut ensuite les utiliser vite.
:::

::: qcm reponse="b"
Les Blancs ont trois pièces développées, les Noirs une seule. Que doivent faire les Blancs ?
- [a] Attendre que les Noirs aient fini
- [b] Ouvrir le jeu avant que l'avance ne fonde
- [c] Échanger les dames tout de suite pour garder l'avantage
> Une avance de développement se convertit vite, sinon elle disparaît.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 e7e5 d2d4 e5d4 c2c3 d4c3 f1c4 c3b2 c1b2" moteur="ouverture"
Joue le Gambit danois : donne deux pions et prends deux fous actifs en échange.
> Indice : e4, d4, c3, Fc4, Fxb2.
:::

# À retenir

::: position fen="rnbqkb1r/1ppp1pp1/p4n1p/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 2 5" cases="c3,f3,c4,f6,a6,h6"
**Compter les temps** : on compare les pièces sorties. Ici, trois contre une : les Blancs ont deux temps d'avance, comme s'ils avaient joué deux coups de suite.
:::

::: position fen="rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq - 1 3" avant="e2e4 d7d5 e4d5 d8d5 b1c3" fleches="c3d5"
**Gagner un temps** : se développer avec une menace. 3.Cc3 sort un cavalier et chasse la dame, qui doit bouger sans rien développer.
:::

::: position fen="r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w kq - 0 6"
**La méthode** : une pièce par coup vers le centre, peu de coups de pion, jamais deux fois la même pièce sans raison, puis le roque et les tours reliées.
:::

::: position fen="rnbqkbnr/pppp1ppp/8/8/2B1P3/8/PB3PPP/RN1QK1NR b KQkq - 0 5" fleches="c4f7,b2g7"
**Une avance fond** : elle se convertit vite (ouvrir le jeu, créer des menaces) ou elle disparaît. Un gambit donne du matériel pour des temps qu'il faut utiliser.
:::

# Bonus

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5" moteur="ouverture"
Avec le pion dame : centre, frappe par le côté, puis deux pièces mineures.
> Indice : d4, c4, Cc3, Fg5.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1" solution="d7d5 c2c4 e7e6 b1c3 g8f6" moteur="ouverture"
Tu as les Noirs. Tiens le centre, soutiens-le, puis développe un cavalier.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4" moteur="ouverture"
Le fou va en b5, les Noirs le chassent par …a6. Recule-le sans le perdre : le compte des temps reste juste.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="d7d5 e4d5 g8f6" moteur="ouverture"
Tu as les Noirs. Offre ton pion d, puis reprends-le plus tard en développant un cavalier, au lieu de sortir la dame trop tôt.
> Indice : …d5, puis …Cf6.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d3 d7d6 e1g1" moteur="ouverture"
Avec les Blancs, sors tes pièces sans te presser : deux pions au centre, le cavalier, le fou, un petit coup de pion pour soutenir le centre, puis le roque.
:::

::: qcm reponse="b"
Combien de temps vaut environ un pion, selon le repère ancien ?
- [a] Un
- [b] Trois
- [c] Dix
> Trois temps pour un pion : un ordre de grandeur, pas une loi.
:::

::: qcm reponse="c"
Pourquoi 2…f6 est-il un mauvais coup après 1.e4 e5 2.Cf3 ?
- [a] Il est illégal
- [b] Il perd la dame tout de suite, à cause d'un échec
- [c] Il ne développe rien et affaiblit le roi
> Une triple erreur : 3.Cxe5! le démontre.
:::

::: qcm reponse="a"
Le fou b5 est chassé par …a6 et recule en a4. Les Blancs ont-ils perdu un temps ?
- [a] Non, …a6 a aussi coûté un coup
- [b] Oui, toujours
- [c] Oui, deux temps, car le fou a bougé deux fois
> Un coup pour chasser, un coup pour reculer : le compte reste juste.
:::

::: coup fen="rnbqkb1r/pppp1ppp/5n2/4N3/8/8/PPPPQPPP/RNB1KB1R w KQkq - 2 5" solution="e5c6"
Le cavalier noir a quitté la [[colonne]] e. Profites-en.
> Indice : Ton cavalier peut bouger en découvrant un échec de la dame.
:::

::: qcm reponse="c"
Quelle pièce sort-on en général en dernier dans l'ouverture ?
- [a] Les cavaliers
- [b] Les fous
- [c] Les tours
> Les tours attendent les [[colonne-ouverte|colonnes ouvertes]] ; on les relie après le roque.
:::

::: qcm reponse="a"
Un adversaire a deux temps d'avance et le centre s'ouvre. Que faire ?
- [a] Se dépêcher de développer et de roquer
- [b] Gagner un pion de plus
- [c] Pousser les pions de l'aile
> En retard, chaque coup compte : on sort les pièces et on met le roi à l'abri.
:::

::: qcm reponse="b"
Qui Morphy bat-il à Paris en 1858 ?
- [a] Capablanca
- [b] Anderssen
- [c] Tarrasch
> Adolf Anderssen, l'un des meilleurs joueurs d'Europe.
:::
