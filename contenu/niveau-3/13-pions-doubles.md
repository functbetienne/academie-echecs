---
id: n3-pions-doubles
titre: Les pions doublés
ordre: 13
---
# Histoire

Il arrive qu'un soldat se retrouve dans les pas d'un autre, sur le même chemin, incapable de le dépasser ou de l'aider. Sur l'échiquier, cela n'arrive qu'à la suite d'une prise : un pion change de colonne et vient se placer devant ou derrière son frère. Ces deux-là marcheront désormais à la file, comme deux voyageurs sur un sentier trop étroit.

::: position fen="rnbqk2r/pppp1ppp/4pn2/8/2PP4/P1P5/4PPPP/R1BQKBNR b KQkq - 0 5" avant="d2d4 g8f6 c2c4 e7e6 b1c3 f8b4 a2a3 b4c3 b2c3" cases="c3,c4"
Pendant longtemps, on a tenu les [[pions-doubles|pions doublés]] pour une faiblesse qu'il fallait éviter à tout prix. Dans les années 1920, **Aron Nimzowitsch** joue une défense qui porte aujourd'hui son nom, la **nimzo-indienne** (1.d4 Cf6 2.c4 e6 3.Cc3 Fb4). Les Noirs y sont prêts à donner leur fou contre le cavalier c3 pour doubler les pions blancs. Ici, la variante Sämisch : après a3 et Fxc3+, le pion b a repris, et les Blancs ont deux pions sur la colonne *c*.
:::

::: position fen="r1bqnrk1/p2p1ppp/1pn1p3/2p5/2PPP3/P1PB4/4NPPP/R1BQK2R w KQ - 1 10" cases="c3,c4,c1,d3"
Mais les Blancs ne se laissent pas faire pour rien : ils ont reçu la [[paire-de-fous|paire de fous]] et un centre solide. Le débat dure depuis un siècle. Les uns visent les pions doublés, les autres jouent avec les fous ; et c'est souvent celui qui a compris l'autre camp qui gagne. Nimzowitsch, qui aimait avoir raison contre tout le monde, aurait sans doute trouvé ce partage injuste.
:::

::: qcm reponse="a"
Comment naissent des pions doublés ?
- [a] Après une prise : un pion change de colonne et rejoint un pion de son camp
- [b] Quand un pion fait son double pas au premier coup et rejoint la quatrième rangée
- [c] Quand deux pions avancent côte à côte au centre
:::

# Théorie

::: position fen="r1bqnrk1/p2p1ppp/1pn1p3/2p5/2PPP3/P1PB4/4NPPP/R1BQK2R w KQ - 1 10" cases="c3,c4" eval="="
**Quoi.** Des pions doublés sont **deux pions d'un même camp sur la même colonne**. Ici, les Blancs en ont en c3 et c4. Ils ne sont pas isolés : le pion d4 est leur voisin. Mais ils ont perdu un frère en route : le pion b est parti en c3 lors de la prise. Résultat, la colonne *b* est devenue [[colonne-a-moitie-ouverte|à moitié ouverte]] pour les Blancs. Stockfish juge la position égale.
:::

::: position fen="r2qnrk1/p4ppp/bp2p3/n1p1P3/2P2B2/P1PB4/4NPPP/R2Q1RK1 w - - 1 14" cases="c4,c3" fleches="a6c4,a5c4" eval="="
**Pourquoi ils sont faibles (1) : ils ne s'entraident pas.** Le pion de devant gêne celui de derrière, qui ne peut pas avancer. Aucun des deux ne peut protéger l'autre, puisqu'ils sont sur la même colonne. Et quand ils n'ont plus de voisins, comme ici (les Blancs n'ont plus ni pion b ni pion d), ce sont des **pions doublés isolés**, la pire version. Le pion c4 est attaqué deux fois (fou a6, cavalier a5) et défendu une fois (fou d3) : les Blancs doivent lui trouver un défenseur de plus. Stockfish juge encore la position égale, mais les Blancs défendent.
:::

::: position fen="4k3/1pp2ppp/p1p5/8/4P3/8/PPP2PPP/4K3 w - - 0 1" cases="c6,c7,e4,f2,g2,h2" eval="+="
**Pourquoi ils sont faibles (2) : ils créent mal un pion passé.** Dans cette [[finale]] de pions, le matériel est égal. Les Blancs ont quatre pions contre trois à l'aile roi : une [[majorite-de-pions|majorité]] saine, qui peut faire naître un [[pion-passe|pion passé]]. Les Noirs ont aussi quatre pions contre trois, à l'aile dame, mais avec deux pions doublés en c7 et c6 : face aux pions blancs a2, b2 et c2, ils ne peuvent pas, à eux seuls, créer de pion passé : il faudrait l'aide du roi, ou une prise qui change un pion de colonne. Stockfish donne nettement l'avantage aux Blancs.
:::

::: position fen="r2qnrk1/p2p1ppp/bp2p3/n1p5/2PPPP2/P1PB4/4N1PP/R1BQ1RK1 w - - 1 12" cases="c1,d3,b1" fleches="f4f5,a1b1" eval="="
**Pourquoi ils peuvent être forts : la compensation.** Des pions doublés naissent d'un échange, et l'échange donne quelque chose en retour.
1. **Une colonne** : la prise a ouvert la colonne voisine (ici *b*) pour une tour.
2. **Des cases** : le pion c3 tient d4 et b4, le pion c4 tient d5 et b5.
3. **Souvent la paire de fous**, quand l'adversaire a donné un fou pour doubler les pions.

Ici, les Noirs ont mis deux pièces contre c4 (le cavalier a5, le fou a6), loin de leur roi. Les Blancs en profitent : centre, paire de fous, et la poussée f5 contre le roque noir. Le matériel est égal, et Stockfish juge la position égale : la compensation blanche pèse autant que la faiblesse.
:::

::: position fen="r2qnrk1/p2p1ppp/bpn1p3/2p5/2PPP3/P1PB4/4NPPP/R1BQ1RK1 w - - 3 11" cases="c4" fleches="a6c4,c6a5,a8c8"
**Comment jouer contre.**
1. **Fixe** le pion de devant : ici, …c5 empêche c4-c5, et le pion c4 reste une cible.
2. **Attaque-le** avec tes pièces : le fou en a6, le cavalier en a5, une tour en c8 une fois la colonne *c* ouverte.
3. **Échange** les pièces qui défendent, et rapproche-toi de la finale, où les pions doublés créent difficilement un pion passé.

**Comment jouer avec.** Fais l'inverse : garde les pièces, sers-toi de la colonne ouverte et de la paire de fous, et agis vite, au centre ou contre le roi, avant que la faiblesse ne compte.
:::

::: position fen="2kr1b1r/1pp1n1pp/p1pqbp2/4p3/4P3/1P1P1N2/PBPN1PPP/R2Q1RK1 w - - 2 10" cases="c6,c7" eval="="
**Quand ça ne marche pas.** Dans cette espagnole d'échange, les Noirs ont des pions doublés en c7 et c6. Mais les Blancs n'ont aucun moyen de les attaquer : aucune colonne ne mène vers eux, et le pion c6 tient les cases b5 et d5. En échange, les Noirs ont la paire de fous et des pièces actives. Stockfish juge la position égale. Des pions doublés que l'adversaire ne peut ni attaquer ni exploiter en finale ne sont qu'une faiblesse en sommeil.
:::

::: qcm reponse="b"
Pourquoi des pions doublés créent-ils difficilement un pion passé ?
- [a] Parce qu'un pion doublé ne peut pas avancer de deux cases
- [b] Le pion de derrière ne peut pas dépasser celui de devant
- [c] Parce que les pions doublés sont toujours bloqués par une pièce
> Quatre pions contre trois, dont deux doublés : c'est presque trois contre trois. Aucun pion ne se libère.
:::

# Démonstration

::: ligne fen="2rqnrk1/p2p1ppp/bp2p3/n1p5/2PPP3/P1PBB1N1/4QPPP/R4RK1 b - - 8 13" coups="c5d4 c3d4 a6c4 d3c4 a5c4" camp="noirs"
**Le siège de c4.** Tu as les Noirs. Le fou a6 et le cavalier a5 visent le pion c4, et la tour c8 attend que la colonne s'ouvre. Le fou d3 le défend, et la dame e2 se tient derrière lui. Regarde comment les Noirs font tomber la forteresse.
- Le pion c échange contre le pion d. Il ouvre la colonne *c* pour la tour c8.
- Le pion c3 reprend en d4. Les pions ne sont plus doublés, mais le pion c4 est resté seul sur sa colonne, face à la tour c8.
- Le fou d3 défend c4, et la dame e2, derrière lui, le défend aussi en rayons X. Trois attaquants (fou, cavalier, tour) contre deux défenseurs : le fou prend.
- Le fou blanc reprend.
- Le cavalier reprend. Les Noirs ont gagné un pion, et leur cavalier s'installe en c4.
:::

::: position fen="2rqnrk1/p2p1ppp/1p2p3/8/2nPP3/P3B1N1/4QPPP/R4RK1 w - - 0 16" cases="c4,e3" eval="=+"
**Le bilan.** Les Noirs ont un pion de plus, et leur cavalier c4 attaque le fou e3 et le pion a3. Les Blancs ont encore un centre, mais plus de paire de fous ni de pions doublés à défendre : seulement un pion de moins. Les Noirs sont mieux. Fixer, attaquer, compter, puis prendre : c'est la méthode contre toute faiblesse.
:::

::: qcm reponse="c" fen="2rqnrk1/p2p1ppp/1p2p3/8/2nPP3/P3B1N1/4QPPP/R4RK1 w - - 0 16"
Pourquoi les Noirs ont-ils commencé par …cxd4 ?
- [a] Pour doubler les pions blancs une deuxième fois, sur la colonne d cette fois
- [b] Pour échanger les dames et aller en finale
- [c] Pour ouvrir la colonne c, et ajouter la tour c8 aux attaquants du pion c4
> Avec la tour, les Noirs ont trois attaquants contre deux défenseurs.
:::

# Exercices

::: coup fen="rnbqk2r/pppp1ppp/4pn2/8/1bPP4/P1N5/1P2PPPP/R1BQKBNR b KQkq - 0 4" solution="b4c3" moteur="plan"
Tu as les Noirs. Les Blancs ont joué a3. Prends le cavalier c3 avec ton fou pour doubler leurs pions.
> Indice : Fxc3+, et le pion b devra reprendre.
:::

::: coup fen="r1bqnrk1/p2p1ppp/1pn1p3/2p5/2PPP3/P1PB4/4NPPP/R1BQ1RK1 b - - 2 10" solution="c8a6" moteur="plan"
Tu as les Noirs. Attaque le pion doublé c4 avec ton fou.
> Indice : le fou c8 va en a6.
:::

::: coup fen="r2qnrk1/p2p1ppp/bpn1p3/2p5/2PPPP2/P1PB4/4N1PP/R1BQ1RK1 b - - 0 11" solution="c6a5" moteur="plan"
Tu as les Noirs. Ajoute ton cavalier c6 aux attaquants du pion c4.
> Indice : le cavalier c6 va en a5.
:::

::: qcm reponse="d" fen="r1bqnrk1/p2p1ppp/1pn1p3/2p5/2PPP3/P1PB4/4NPPP/R1BQK2R w KQ - 1 10"
Après bxc3, quelle colonne est devenue à moitié ouverte pour les Blancs ?
- [a] La colonne c
- [b] La colonne d
- [c] La colonne a
- [d] La colonne b
> Le pion b est parti en c3 : il ne reste sur la colonne b que le pion noir b6.
:::

::: qcm reponse="a"
Qu'appelle-t-on des pions doublés isolés ?
- [a] Deux pions sur la même colonne, sans aucun pion de leur camp sur les colonnes voisines
- [b] Deux pions côte à côte au centre, sans aucun pion de leur camp sur les colonnes voisines
- [c] Un pion isolé qui a fait son double pas
> C'est la pire version : les deux pions ne s'aident pas, et aucun voisin ne peut les protéger.
:::

# Pièges

::: position fen="8/8/3k4/3P4/3PK3/8/8/8 w - - 0 1" cases="d4,d5,d6" eval="="
**Compter un pion doublé comme un pion entier.** Les Blancs ont deux pions de plus, et pourtant la position est nulle. Le roi noir s'est posé en d6, devant les pions : le pion d5 ne peut pas avancer, et le pion d4 est coincé derrière lui. Félicite les Blancs pour leurs deux pions de plus ; ils pourront les garder longtemps. Un pion doublé vaut souvent bien moins qu'un pion.
:::

::: position fen="r1bq1rk1/ppp2ppp/2np1n2/1B2p1B1/1b2P3/2NP1N2/PPP2PPP/R2Q1RK1 b - - 1 7" cases="f6,d5,g7" fleches="c3d5,g5f6"
**Laisser doubler les pions devant son roi.** Tu as les Noirs. Le cavalier f6 est cloué par le fou g5 contre la dame d8. Le cavalier c3 menace de sauter en d5 : il attaquerait le fou b4 et le cavalier cloué. Et après Fxf6, si le pion g reprend, tes pions f seront doublés devant ton roi, qui restera sans abri. Ici, …Fxc3 (qui supprime le cavalier) ou …Ce7 (qui garde d5) répondent à la menace. Beaucoup d'autres coups laissent aux Blancs une combinaison.
:::

::: coup fen="r1b2rk1/pppq1ppp/2np1n2/1B2p1B1/1b2P3/2NP1N2/PPP2PPP/R2Q1RK1 w - - 2 8" solution="c3d5"
Les Noirs ont joué …Dd7 sans s'occuper de la case d5. Trouve le coup qui gagne du matériel.
> Indice : le cavalier attaque le fou b4 et le cavalier f6 ; après Fxf6, les pions noirs seraient doublés devant le roi.
:::

# Limites

::: position fen="rnbqkb1r/pp2pp1p/2p2p2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq - 0 6" cases="f6,f7,g8" fleches="h8g8" eval="+="
**Une compensation qui ne suffit pas toujours.** Dans cette Caro-Kann, les Noirs ont accepté des pions doublés en f7 et f6. En échange, la colonne *g* s'ouvre pour une tour, et le pion f6 tient la case e5. C'est une ligne jouable, mais Stockfish préfère les Blancs : la structure noire reste abîmée. La compensation se pèse ; elle ne se décrète pas.
:::

::: position fen="r1bqkbnr/1ppp1ppp/p1B5/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 4" suite="d7c6" cases="b7,d7" eval="="
**« Prends vers le centre » : une règle, pas une loi.** On conseille souvent de reprendre avec le pion qui se rapproche du centre. Ici, ce serait …bxc6. Pourtant, dans l'espagnole d'échange, les Noirs reprennent le plus souvent …dxc6 : la colonne *d* s'ouvre et le fou c8 respire. Les pions seront doublés de toute façon ; la question est de savoir ce que la prise ouvre. Stockfish juge la position égale.
:::

::: qcm reponse="c"
Des pions doublés sont-ils toujours une faiblesse ?
- [a] Oui, il faut les éviter à tout prix
- [b] Non, ils sont toujours un avantage, car deux pions sur une colonne contrôlent plus de cases
- [c] Pas toujours : une colonne, des cases ou la paire de fous peuvent compenser
> Comme toute faiblesse de structure, ils se pèsent contre ce que l'échange a donné en retour.
:::

# Évaluation

::: coup fen="8/8/8/8/4k3/4P3/4P3/5K2 w - - 0 1" solution="f1f2"
Finale de pions. Tes deux pions e sont doublés, et le roi noir attaque le pion e3. Un seul coup garde le gain.
> Indice : le pion e2 ne peut pas protéger le pion e3. C'est à ton roi de le faire.
:::

::: coup fen="r1q1nrk1/p2p1ppp/bpn1p3/8/Q1PNP3/P1PBB3/5PPP/1R2K2R b K - 0 13" solution="c6e5"
Tu as les Noirs. Le pion doublé c4 est défendu deux fois (la dame a4, le fou d3) et attaqué une seule fois, par ton fou a6. Trouve le coup qui lui ajoute deux attaquants d'un coup et menace un échec.
> Indice : un saut de cavalier attaque c4, ouvre la colonne c à ta dame et menace un échec en d3.
:::

::: coup fen="8/8/8/4k3/8/4P3/4PK2/8 b - - 0 1" solution="e5e4"
Tu as les Noirs. Les Blancs ont deux pions de plus, mais ils sont doublés. Un seul coup sauve la partie.
> Indice : pose ton roi juste devant les pions.
:::

::: coup fen="rnbq1rk1/ppp2ppp/3ppn2/8/2PPP3/P1P2P2/6PP/R1BQKBNR b KQ - 0 7" solution="c7c5" moteur="plan"
Tu as les Noirs. Les pions c blancs sont doublés. Fixe celui de devant : pose ton pion c face à lui, pour qu'il reste bloqué en c4, à portée de tes pièces.
:::

::: coup fen="8/1pp1kppp/p1p5/8/4P3/8/PPP2PPP/4K3 w - - 0 1" solution="f2f4" moteur="plan"
Ta majorité de l'aile roi est saine. Commence à l'avancer pour créer un pion passé : pousse ton pion f de deux cases.
:::

::: qcm reponse="b"
Les Noirs ont quatre pions contre trois à l'aile dame, dont deux pions doublés en c7 et c6. Que vaut cette majorité ?
- [a] Elle crée facilement un pion passé, comme n'importe quelle majorité de pions
- [b] Presque rien : seuls, ses pions doublés ne créent pas de pion passé
- [c] Elle vaut une pièce
> Le pion c7 ne peut pas dépasser le pion c6 : face à trois pions blancs sains, la majorité est stérile.
:::

::: qcm reponse="d"
Ton adversaire a des pions doublés. Quel plan suis-tu en général ?
- [a] Garder toutes les pièces et attaquer son roi au plus vite
- [b] Doubler aussi tes propres pions pour rétablir l'égalité
- [c] Pousser tes pions à l'aile où il a ses pions doublés
- [d] Fixer et attaquer le pion de devant, échanger les pièces, viser la finale
> En finale, les pions doublés créent difficilement un pion passé : chaque échange te rapproche de ce moment.
:::

::: qcm reponse="a"
Que reçoit souvent en échange le camp qui accepte des pions doublés ?
- [a] Une colonne à moitié ouverte, des cases centrales, parfois la paire de fous
- [b] Un pion de plus
- [c] Le droit de roquer deux fois
> L'échange qui double les pions ouvre une colonne et, s'il s'est fait avec un fou, donne la paire de fous.
:::

::: qcm reponse="c"
Pourquoi un roi posé juste devant deux pions doublés peut-il les arrêter tous les deux ?
- [a] Parce qu'un roi peut prendre deux pions d'un coup
- [b] Parce que les pions doublés reculent d'une case dès que le roi adverse s'approche d'eux
- [c] Le pion de devant est bloqué, et celui de derrière ne peut pas le dépasser
> Deux pions sur la même colonne n'ont qu'un seul chemin : le roi le bouche pour les deux.
:::

# À retenir

::: position fen="r1bqnrk1/p2p1ppp/1pn1p3/2p5/2PPP3/P1PB4/4NPPP/R1BQK2R w KQ - 1 10" cases="c3,c4"
**Les pions doublés.** Deux pions d'un même camp sur la même colonne, après une prise. Ils ne se protègent pas, et celui de derrière ne peut pas avancer tant que celui de devant est bloqué.
:::

::: position fen="4k3/1pp2ppp/p1p5/8/4P3/8/PPP2PPP/4K3 w - - 0 1" cases="c6,c7"
**En finale.** Une majorité qui contient des pions doublés crée difficilement un pion passé, sauf avec l'aide du roi. C'est pourquoi le camp qui joue contre eux cherche les échanges.
:::

::: position fen="r2qnrk1/p2p1ppp/bp2p3/n1p5/2PPPP2/P1PB4/4N1PP/R1BQ1RK1 w - - 1 12" fleches="f4f5,a1b1"
**La compensation.** L'échange qui double les pions ouvre une colonne, donne des cases et souvent la paire de fous. Le camp aux pions doublés garde les pièces et agit vite.
:::

::: position fen="r2qnrk1/p2p1ppp/bpn1p3/2p5/2PPP3/P1PB4/4NPPP/R1BQ1RK1 w - - 3 11" fleches="a6c4,c6a5"
**Le plan contre.** Fixer le pion de devant, l'attaquer avec plusieurs pièces, échanger ses défenseurs, puis viser la finale.
:::

# Bonus

::: coup fen="r1bqkbnr/1pp2ppp/p1p5/8/3pP3/5N2/PPP2PPP/RNBQK2R w KQkq - 0 6" solution="d1d4" moteur="plan"
Les Noirs ont des pions doublés en c7 et c6. Reprends en d4 avec ta dame : tu proposes l'échange des dames, et en finale ta majorité saine de l'aile roi comptera plus que leurs pions doublés.
:::

::: coup fen="r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4" solution="b5c6" moteur="plan"
Prends le cavalier c6 avec ton fou : les Noirs auront des pions doublés.
:::

::: coup fen="r1bqkbnr/1ppp1ppp/p1B5/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 4" solution="d7c6" moteur="plan"
Tu as les Noirs. Reprends en c6 avec le pion d : la colonne d s'ouvre et ton fou c8 respire.
:::

::: coup fen="8/pp3ppp/2p1k3/2p5/4P3/4K3/PPP2PPP/8 w - - 0 1" solution="f2f4" moteur="plan"
Les pions noirs c6 et c5 sont doublés. Avance ta majorité saine de l'aile roi : pousse ton pion f de deux cases.
:::

::: coup fen="r1bq1rk1/ppp2ppp/2np1n2/1B2p1B1/1b2P3/2NP1N2/PPP2PPP/R2Q1RK1 b - - 1 7" solution="b4c3" moteur="plan"
Tu as les Noirs. Supprime le cavalier qui menace de sauter en d5 : prends-le avec ton fou, en doublant les pions blancs.
:::

::: coup fen="r1bq1rk1/p2p1ppp/1pn1pn2/2p5/2PP4/P1PBP3/4NPPP/R1BQK2R w KQ - 0 9" solution="a1b1" moteur="plan"
Les Noirs t'ont donné des pions doublés en c3 et c4. Place ta tour a1 sur la colonne b, que la prise a ouverte.
:::

::: qcm reponse="b"
Quelle ouverture porte le nom du joueur qui aimait doubler les pions c blancs avec …Fb4 et …Fxc3 ?
- [a] La défense Tarrasch
- [b] La défense nimzo-indienne
- [c] La défense Philidor
> La nimzo-indienne (1.d4 Cf6 2.c4 e6 3.Cc3 Fb4), d'après Aron Nimzowitsch.
:::

::: qcm reponse="d"
Les Blancs ont des pions en c2 et c3, sans pion b ni pion d. Comment appelle-t-on ces pions ?
- [a] Des pions pendants
- [b] Des pions arriérés
- [c] Une chaîne de pions
- [d] Des pions doublés isolés
> Même colonne et aucun voisin : doublés et isolés.
:::

::: qcm reponse="a"
Après Fxf6 gxf6, quelle colonne s'ouvre pour les tours noires ?
- [a] La colonne g
- [b] La colonne f
- [c] La colonne h
> Le pion g est parti en f6 : la colonne g n'a plus de pion noir.
:::

::: qcm reponse="c"
Les Noirs doublent les pions blancs en prenant un cavalier avec leur fou. Que perdent-ils souvent en échange ?
- [a] Un pion
- [b] Le droit de roquer
- [c] La paire de fous
> Un fou contre un cavalier : les Blancs gardent leurs deux fous.
:::

::: qcm reponse="b"
Pourquoi, dans une finale de pions, la majorité saine est-elle un atout ?
- [a] Parce qu'elle protège le roi
- [b] Elle peut créer un pion passé, que l'adversaire doit arrêter
- [c] Parce que les pions sains avancent de deux cases à chaque coup
> Un pion passé attire le roi adverse loin de l'action : c'est souvent décisif en finale de pions.
:::

::: qcm reponse="d"
Pourquoi le pion c6 noir, dans l'espagnole d'échange, n'est-il pas forcément une faiblesse ?
- [a] Parce qu'il peut reculer en c7 si nécessaire
- [b] Parce qu'il est protégé par le roi
- [c] Parce que les Blancs n'ont plus de dame
- [d] Il tient b5 et d5, et aucune pièce blanche ne peut l'attaquer facilement
> Une faiblesse qu'on ne peut pas attaquer ne coûte rien, tant qu'elle reste hors d'atteinte.
:::
