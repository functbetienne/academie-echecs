---
id: n3-paire-fous
titre: La paire de fous
ordre: 5
---
# Histoire

Chaque fou, seul, est un demi-roi : il règne sur une couleur et ignore l'autre. Mais réunis, les deux fous forment un couple étrange et parfait. L'un tient les cases blanches, l'autre les noires ; ensemble, ils ne laissent aucune case dans l'ombre. Chacun possède ce qui manque à l'autre, comme les deux moitiés d'un même sceau.

::: position fen="4k3/8/8/8/8/2B2B2/8/4K3 w - - 0 1" cases="c3,f3"
Au XIXᵉ siècle, **Wilhelm Steinitz** est l'un des premiers à le dire haut et fort : la [[paire-de-fous|paire de fous]] est un avantage, aussi réel qu'un pion de plus, même s'il ne se voit pas au premier regard. On sourit de cet entêtement. Steinitz préfère souvent garder ses fous et échanger ses cavaliers, puis attendre que la position s'ouvre. Souvent, elle s'ouvre ; et ses fous balaient alors l'échiquier.
:::

::: position fen="4k3/pp3ppp/2p1bn2/8/8/2B1PB2/PP3PPP/4K3 w - - 0 25" cases="c3,f3,e6,f6" eval="="
Un siècle plus tard, les ordinateurs ont donné un chiffre à l'intuition. Une étude statistique publiée par **Larry Kaufman** à la fin des années 1990, sur un très grand nombre de parties de maîtres, estime la paire de fous à **environ un demi-pion**. Ici, une position d'école : matériel égal, structure presque symétrique, mais deux fous contre fou et cavalier. Stockfish donne un petit plus aux Blancs, sans aller jusqu'à un véritable avantage : la position reste égale.
:::

::: qcm reponse="a"
Combien vaut à peu près la paire de fous, selon les études modernes ?
- [a] Environ un demi-pion
- [b] Environ trois pions
- [c] Rien du tout : c'est une légende
:::

# Théorie

::: position fen="4k3/pp3ppp/2p1bn2/8/8/2B1PB2/PP3PPP/4K3 w - - 0 25" cases="c3,f3" eval="="
**Quoi.** La paire de fous, ce sont les deux fous d'un même camp, l'un de cases blanches, l'autre de cases noires. Elle devient un avantage surtout quand l'adversaire n'a plus qu'un fou, ou plus du tout : il a des cavaliers à la place. **Pourquoi c'est un avantage** : les deux fous se complètent. Un fou seul laisse l'autre couleur sans défense, et l'adversaire y installe ses pièces ; deux fous couvrent tout. Ici, le fou c3 tient la grande diagonale noire, le fou f3 la grande diagonale blanche ; le fou f3 enlève déjà au cavalier f6 les cases d5, e4 et g4. Le plus est réel, mais petit : la position reste égale.
:::

::: position fen="r1b1kbnr/1pp3pp/p4p2/2p5/4P3/1N6/PPP2PPP/RNBR2K1 b kq - 0 9" cases="c8,f8" eval="="
**Une compensation qui pèse.** Dans cette espagnole d'échange, les Noirs ont une structure abîmée : pions doublés en c7 et c5, majorité de l'aile dame incapable de créer un [[pion-passe|pion passé]]. Le module sur les éléments l'a montré : cela suffirait à donner l'avantage aux Blancs. Ce qui rétablit l'équilibre, c'est la paire de fous. Stockfish juge la position égale.
:::

::: position fen="4k3/pp3ppp/2p1bn2/8/8/2B1PB2/PP3PPP/4K3 w - - 0 25" fleches="a2a4,b2b4"
**Comment jouer avec la paire de fous**, en quatre idées :
1. **ouvre la position** : poussées de pions, échanges de pions au centre ; les fous ont besoin de diagonales ;
2. **garde tes deux fous** : un échange de fou contre cavalier détruit la paire ; recule plutôt un fou attaqué ;
3. **échange les autres pièces** : plus il reste peu de pièces, plus les fous dominent, surtout en [[finale]] ;
4. **chasse le cavalier avec tes pions** : soutenus par les fous, ils lui prennent ses cases une à une.

Et contre la paire de fous : garde la position **fermée**, échange un des deux fous dès que tu peux, et cherche des [[avant-poste|avant-postes]] pour tes cavaliers.
:::

::: position fen="r3k2r/pp1b1pbp/3p2p1/2pPp3/2P1P3/2N5/PP2NPPP/R3K2R w KQkq - 0 15" cases="d7,g7,c5,d6,e5" eval="="
**Quand ça ne marche pas : la position fermée.** Les Noirs ont la paire de fous, mais le centre est bloqué par les pions c4, d5 et e4 contre c5, d6 et e5. Le fou g7 bute sur ses propres pions ; le fou d7 peut sortir, mais il ne trouve aucune cible. Les cavaliers blancs, eux, trouveront des cases. Stockfish juge la position égale : la paire de fous ne vaut rien tant que les lignes restent fermées.
:::

::: position fen="8/5pk1/6p1/4b2p/4P2P/5BP1/5PK1/8 w - - 0 40" cases="e5,f3" eval="="
**Quand un fou part.** Si chaque camp finit par n'avoir plus qu'un fou, l'un sur les cases blanches, l'autre sur les noires, ce sont des [[fous-de-couleurs-opposees|fous de couleurs opposées]]. En finale, ils annulent souvent : ici, les Blancs ont un pion de plus, et la position est égale, car le fou noir bloque les cases noires où les pions blancs devraient passer. Au milieu de partie, au contraire, ils favorisent l'attaquant : chaque fou attaque une couleur que l'autre ne peut pas défendre.
:::

::: qcm reponse="b"
Pourquoi deux fous valent-ils plus que fou et cavalier dans une position ouverte ?
- [a] Parce que les fous peuvent sauter par-dessus les pions, comme le cavalier
- [b] Parce qu'ils se complètent : ensemble, ils couvrent les deux couleurs
- [c] Parce qu'un cavalier ne peut jamais aller au centre
> Un fou seul laisse des trous sur l'autre couleur ; deux fous n'en laissent aucun.
:::

# Démonstration

::: ligne fen="r1bqkbnr/1pp3pp/p1p2p2/4p3/3PP3/5N2/PPP2PPP/RNBQ1RK1 b kq - 0 6" coups="e5d4 f3d4 c6c5 d4b3 d8d1 f1d1" camp="noirs"
**Ouvrir pour les fous.** Dans l'espagnole d'échange, les Blancs ont donné leur fou contre le cavalier c6. Regarde comment les Noirs se servent de leur paire de fous.
- Les Noirs prennent au centre. Le pion e5 disparaît : le centre s'ouvre (colonne e, case d4).
- Le cavalier reprend et s'installe au centre.
- Un pion chasse le cavalier, avec un temps : c'est l'idée n° 4, les pions soutenus par les fous prennent ses cases au cavalier.
- Le cavalier recule.
- Les Noirs proposent l'échange des dames : il reste moins de pièces, et les fous prennent de la valeur.
- La tour reprend. On arrive à une finale où la structure blanche lutte contre les fous noirs.
:::

::: position fen="r1b1kbnr/1pp3pp/p4p2/2p5/4P3/1N6/PPP2PPP/RNBR2K1 b kq - 0 9" fleches="c8g4,c8e6" eval="="
**La suite.** Les Noirs sortent maintenant le fou c8, en g4 avec un temps, ou en e6, et gardent leurs deux fous à tout prix. Les Blancs, eux, veulent échanger un fou noir contre un cavalier, et pousser leur majorité de l'aile roi. Chaque camp sait ce qu'il veut : la position est égale, et le plan de chacun découle de ses fous ou de ses pions.
:::

::: qcm reponse="c" fen="r1b1kbnr/1pp3pp/p4p2/2p5/4P3/1N6/PPP2PPP/RNBR2K1 b kq - 0 9"
Que cherchent les Blancs face à la paire de fous noire ?
- [a] Ouvrir encore plus la position, pour donner de l'air à leurs tours
- [b] Échanger leurs tours contre les fous noirs
- [c] Échanger un des fous noirs contre un cavalier
> Sans paire de fous, la structure blanche, plus saine, reprendrait le dessus.
:::

# Exercices

::: coup fen="r1bqkbnr/1pp3pp/p1p2p2/4p3/3PP3/5N2/PPP2PPP/RNBQ1RK1 b kq - 0 6" solution="e5d4" moteur="plan"
Tu as les Noirs, avec la paire de fous. Ouvre le centre pour tes fous.
> Indice : prends en d4.
:::

::: coup fen="r1bq1rk1/2p1bppp/p2p1n2/np2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1 w - - 1 10" solution="b3c2" moteur="plan"
Le cavalier a5 veut prendre ton fou b3. Garde ta paire de fous : recule-le sur une diagonale utile.
> Indice : en c2, il vise encore l'aile roi.
:::

::: coup fen="r1bq1rk1/2p1bppp/p2p1n2/np2p3/3PP3/1BP2N1P/PP3PP1/RNBQR1K1 b - - 0 10" solution="a5b3" moteur="plan"
Tu as les Noirs. Les Blancs ont laissé leur fou b3 à portée de ton cavalier. Prends-lui la paire de fous.
:::

::: qcm reponse="d"
Tu as la paire de fous, l'adversaire fou et cavalier. Quelles pièces cherches-tu à échanger ?
- [a] Tes deux fous
- [b] Ton fou de cases noires contre son cavalier
- [c] Aucune : on n'échange jamais avec la paire de fous
- [d] Les tours et les dames, en gardant tes fous
> Moins il reste de pièces, plus les deux fous dominent.
:::

::: qcm reponse="a" fen="r3k2r/pp1b1pbp/3p2p1/2pPp3/2P1P3/2N5/PP2NPPP/R3K2R w KQkq - 0 15"
Les Noirs ont la paire de fous, et pourtant la position est égale. Pourquoi ?
- [a] Le centre est bloqué : les fous n'ont pas de diagonales
- [b] Les Blancs ont un pion de plus
- [c] Le roi noir n'a pas roqué, et cela suffit à compenser la paire de fous
> Dans une position fermée, la longue portée des fous ne sert à rien.
:::

# Pièges

::: position fen="rnbq1rk1/ppp1bppp/4p3/3p3n/2PP1B2/2N1PN1P/PP3PP1/R2QKB1R w KQ - 1 8" cases="f4,h5,h2" fleches="h5f4,f4h2"
**Se laisser prendre un fou.** Le cavalier h5 attaque le fou f4. Si les Blancs ne font rien, les Noirs le prennent, et la paire de fous blanche disparaît. Si le fou recule en g3, le cavalier peut encore le prendre : la position reste correcte, mais la paire de fous disparaît. Pour la garder, il faut une retraite hors de portée du cavalier. Ici, le pion h3 en a préparé une : en h2, le fou est à l'abri et garde sa diagonale. Sans ce petit coup de pion, il n'aurait aucune retraite sûre. Beaucoup de paires de fous sont perdues ainsi, par distraction, sans le moindre échange voulu.
:::

::: position fen="r3k2r/pp1b1pbp/3p2p1/2pPp3/2P1P3/2N5/PP2NPPP/R3K2R w KQkq - 0 15" cases="d7,g7" eval="="
**Fermer la position quand on a les fous.** L'erreur inverse : un camp qui a la paire de fous bloque lui-même le centre avec ses pions. Ici, le fou g7 n'a plus de diagonale, et le fou d7 aucune cible : leur paire de fous est devenue un souvenir. La position est seulement égale. Avec les fous, chaque coup de pion se juge à une question : ouvre-t-il ou ferme-t-il des lignes ?
:::

::: coup fen="rnbq1rk1/ppp1bppp/4p3/3p3n/2PP1B2/2N1PN1P/PP3PP1/R2QKB1R w KQ - 1 8" solution="f4h2|f4e5" moteur="plan"
Le cavalier h5 attaque ton fou f4. Garde ta paire de fous : retire-le sur une case où le cavalier ne pourra pas le prendre.
> Indice : en g3, le cavalier pourrait encore le prendre ; regarde la case que ton pion h3 a libérée.
> Pourquoi : en h2, le fou est à l'abri et garde sa diagonale. En e5, il est bien placé aussi : si …f6 le chasse, il pourra encore se retirer en h2.
:::

# Limites

::: position fen="r3k2r/pp1b1pbp/3p2p1/2pPp3/2P1P3/2N5/PP2NPPP/R3K2R w KQkq - 0 15" eval="="
**Des fous sans diagonales.** La paire de fous est un avantage à long terme, qui dépend de l'ouverture des lignes. Dans une position fermée comme celle-ci, elle ne vaut rien. Avant de te réjouir d'avoir les deux fous, demande-toi si la position peut s'ouvrir, et qui pourra l'ouvrir.
:::

::: position fen="8/5pk1/6p1/4b2p/4P2P/5BP1/5PK1/8 w - - 0 40" eval="="
**Quand il ne reste qu'un fou de chaque côté.** Si les cavaliers disparaissent et qu'il ne reste à chaque camp qu'un fou, l'un de cases blanches, l'autre de cases noires, ce sont des fous de couleurs opposées. En finale, ils annulent souvent même avec un pion de moins, comme ici. Un camp qui défend une finale difficile cherche parfois justement à y arriver.
:::

::: qcm reponse="c"
Dans quel cas la paire de fous est-elle sans valeur ?
- [a] Quand l'adversaire a deux cavaliers, quelle que soit la structure de pions
- [b] Quand il reste des dames sur l'échiquier
- [c] Quand le centre est bloqué et que les lignes restent fermées
> Les fous ont besoin de diagonales ; une position fermée les rend inutiles.
:::

# Évaluation

::: qcm reponse="b"
Que doit faire le camp qui a la paire de fous, en général ?
- [a] Fermer la position pour protéger ses fous
- [b] Ouvrir la position et échanger les autres pièces
- [c] Échanger un de ses fous au plus vite
> Les fous veulent des diagonales et peu de pièces adverses en face.
:::

::: coup fen="2kr3r/pp1nqppp/2n1p3/8/5B2/3B1Q2/PPP2PPP/R4RK1 w - - 0 14" solution="f3c6 b7c6 d3a6"
Tes deux fous visent le roi noir, l'un les cases noires, l'autre les cases blanches. Mate en deux coups.
> Indice : un sacrifice de dame ouvre la diagonale du fou d3.
> Pourquoi : les deux fous croisés ferment toutes les cases libres du roi c8 : le fou a6 tient b7, le fou f4 tient c7 et b8. C'est le mat de Boden.
:::

::: coup fen="r1bq1rk1/pp1nbppp/2n1p3/2ppP3/3P3P/2NB1N2/PPP2PP1/R1BQK2R w KQ - 0 8" solution="d3h7"
Le roi noir a roqué, mais plus aucun cavalier ne garde h7, et ton pion h4 soutient ton attaque. Lance-la.
> Indice : le [[sacrifice-grec|sacrifice grec]].
:::

::: coup fen="r5r1/pp4pp/4k3/8/8/8/PPP3PP/R4BK1 w - - 0 25" solution="f1c4"
Le roi noir s'est aventuré au centre. Ton fou a une longue portée : gagne du matériel.
> Indice : un échec, et derrière le roi, une tour.
:::

::: coup fen="rnbqk2r/pp1p1ppp/4pn2/2p5/2PP4/P1P5/4PPPP/R1BQKBNR w KQkq - 0 6" solution="f2f3" moteur="plan"
Tu as la paire de fous. Prépare e4, qui ouvrira le centre à tes fous, en avançant d'abord ton pion f.
:::

::: coup fen="r1bqk2r/pp3ppp/2nppn2/2p5/2PPP3/2PB1N2/P4PPP/R1BQK2R b KQkq - 0 8" solution="e6e5" moteur="plan"
Tu as les Noirs, avec les cavaliers contre la paire de fous. Ferme le centre avec ton pion e.
:::

::: qcm reponse="d"
Que doit faire le camp qui joue contre la paire de fous ?
- [a] Ouvrir le centre le plus vite possible
- [b] Échanger ses deux cavaliers contre des tours
- [c] Mettre tous ses pions sur les cases d'une seule couleur
- [d] Garder la position fermée et échanger un des fous dès que possible
> Fermée, la position ôte aux fous leurs diagonales ; un échange détruit la paire.
:::

::: qcm reponse="a"
Il ne reste à chaque camp qu'un fou, de couleurs différentes, et quelques pions. Que dit-on en général de cette finale ?
- [a] Elle est souvent nulle, même avec un pion de plus
- [b] Le camp qui a le fou de cases blanches gagne toujours
- [c] Elle est toujours gagnée par le camp qui a le trait
> Chaque fou tient une couleur que l'autre ne peut pas disputer : on bloque facilement les pions.
:::

# À retenir

::: position fen="4k3/pp3ppp/2p1bn2/8/8/2B1PB2/PP3PPP/4K3 w - - 0 25" cases="c3,f3"
**La paire de fous** : deux fous qui se complètent et couvrent les deux couleurs. Elle vaut environ un demi-pion, davantage dans une position ouverte.
:::

::: position fen="r1bqkbnr/1pp3pp/p1p2p2/4p3/3PP3/5N2/PPP2PPP/RNBQ1RK1 b kq - 0 6" fleches="e5d4,c6c5"
**Avec les fous** : ouvrir la position, garder ses deux fous, échanger les autres pièces, chasser les cavaliers avec ses pions.
:::

::: position fen="r3k2r/pp1b1pbp/3p2p1/2pPp3/2P1P3/2N5/PP2NPPP/R3K2R w KQkq - 0 15" cases="c5,d6,e5"
**Contre les fous** : garder la position fermée, échanger un des fous, trouver des avant-postes. Dans une position bloquée, la paire de fous ne vaut rien.
:::

::: position fen="8/5pk1/6p1/4b2p/4P2P/5BP1/5PK1/8 w - - 0 40" cases="e5,f3"
**Fous de couleurs opposées** : nulle fréquente en finale, attaque favorisée au milieu de partie.
:::

# Bonus

::: coup fen="r1bqkbnr/1pp3pp/p1p2p2/8/3NP3/8/PPP2PPP/RNBQ1RK1 b kq - 0 7" solution="c6c5" moteur="plan"
Tu as les Noirs. Chasse le cavalier du centre avec un pion, soutenu par tes fous.
:::

::: coup fen="r1b1kbnr/1pp3pp/p4p2/2p5/4P3/1N6/PPP2PPP/RNBR2K1 b kq - 0 9" solution="c8g4" moteur="plan"
Tu as les Noirs. Développe ton fou c8 en attaquant la tour d1.
:::

::: coup fen="r3r1k1/pp1q1p1p/6p1/8/3Q4/8/PB3PPP/3R2K1 w - - 0 20" solution="d4g7|d4h8"
Les Noirs n'ont plus de fou de cases noires, et ta dame et ton fou sont alignés sur la grande diagonale. Mate en un coup.
:::

::: coup fen="rnb1kb1r/pppp1pp1/4pq1p/8/3PP3/2N5/PPP2PPP/R2QKBNR b KQkq - 1 5" solution="f8b4" moteur="plan"
Tu as les Noirs, avec la paire de fous. Active ton fou f8 en clouant le cavalier c3, qui défend e4.
:::

::: coup fen="r1bqkbnr/1pp3pp/p1p2p2/4p3/3PP3/5N2/PPP2PPP/RNBQ1RK1 b kq - 0 6" solution="e5d4" moteur="plan"
Tu as les Noirs. Les Blancs t'ont donné la paire de fous. Ouvre-leur des diagonales.
:::

::: coup fen="r3kbnr/1pp3pp/p3bp2/2p5/4P3/1N3P2/PPP3PP/RNBR2K1 w kq - 1 11" solution="b1c3" moteur="plan"
Face à la paire de fous noire, développe ton dernier cavalier en c3.
:::

::: qcm reponse="c"
Quel champion du XIXᵉ siècle a l'un des premiers défendu la valeur de la paire de fous ?
- [a] Paul Morphy
- [b] Mikhaïl Tchigorine
- [c] Wilhelm Steinitz
> Steinitz gardait ses fous et attendait que la position s'ouvre.
:::

::: qcm reponse="b"
Le cavalier adverse attaque un de tes deux fous. Que fais-tu en général ?
- [a] Tu laisses l'échange se faire : un fou vaut un cavalier
- [b] Tu recules le fou sur une case active, hors de portée
- [c] Tu sacrifies le fou pour gagner un temps
> Garder la paire de fous, c'est garder un avantage à long terme.
:::

::: qcm reponse="d"
Qu'est-ce que le mat de Boden, vu dans l'Évaluation ?
- [a] Un mat avec deux cavaliers
- [b] Un mat sur la dernière rangée, avec une tour et la dame en soutien
- [c] Un mat du roi au centre, par la dame seule
- [d] Un mat par deux fous croisés devant un roi roqué côté dame
> Un fou tient une diagonale, l'autre la diagonale croisée : le roi n'a plus de case.
:::

::: qcm reponse="a"
Au milieu de partie, des fous de couleurs opposées favorisent…
- [a] Le camp qui attaque
- [b] Le camp qui défend
- [c] Toujours les Noirs
> Le fou de l'attaquant frappe une couleur que le fou du défenseur ne peut pas protéger.
:::

::: qcm reponse="c"
Pourquoi les pions sont-ils utiles au camp qui a les deux fous, contre un cavalier ?
- [a] Parce qu'ils protègent les fous contre les échecs
- [b] Parce qu'ils ferment les diagonales adverses
- [c] Soutenus par les fous, ils prennent ses cases au cavalier
> Le cavalier a besoin de points d'appui ; les pions les lui enlèvent un à un.
:::

::: qcm reponse="b"
Dans l'espagnole d'échange, qu'est-ce qui compense la structure abîmée des Noirs ?
- [a] Un pion de plus
- [b] La paire de fous
- [c] Un roi mieux abrité que le roi blanc
> Les deux fous noirs équilibrent la majorité saine des Blancs à l'aile roi.
:::
