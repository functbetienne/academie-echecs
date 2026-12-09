---
id: n0-regles-speciales
titre: Les règles spéciales
ordre: 3
---
# Histoire

Au Moyen Âge, une partie d'échecs s'étirait longuement. Les pions avançaient d'une seule case, la dame et le fou faisaient de petits pas : les deux armées mettaient longtemps à se rencontrer. Alors les joueurs européens ont osé changer les règles, pour donner au jeu de l'élan.

::: position fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" fleches="e2e4"
Vers le XIIIᵉ siècle apparaît en Europe le **[[double-pas|double pas]]** : le pion s'élance de deux cases d'un coup. Pour compenser cet élan naît plus tard la **prise en passant**, qui mettra longtemps à convaincre tout le monde : en Italie, on jouait encore sans elle au XIXᵉ siècle.
:::

::: position fen="r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1" cases="e1,g1,c1"
Le **roque** descend d'un vieux « saut du roi ». Il a fallu des siècles de variantes locales avant que sa forme actuelle s'impose, peu à peu, entre le XVIᵉ et le XVIIᵉ siècle ; l'Italie garde les siennes jusqu'au XIXᵉ siècle. Les règles que tu vas apprendre ici sont nées de ces longues hésitations.
:::

::: qcm reponse="a"
Pourquoi les Européens ont-ils inventé le double pas et le roque ?
- [a] Pour accélérer un jeu jugé trop lent
- [b] Pour rendre le jeu plus défensif
- [c] Pour imiter le shatranj
> Au Moyen Âge, les pièces étaient faibles et les parties longues : ces règles ont accéléré le jeu.
:::

# Théorie

::: position fen="4k3/8/8/8/8/8/4P3/4K3 w - - 0 1" cases="e3,e4"
**Le double pas.** À son tout premier coup, chaque pion peut avancer d'une **ou de deux** cases, au choix. Ensuite, il n'avance plus que d'une case à la fois.
:::

::: position fen="4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 2" cases="d6" fleches="e5d6"
**La [[prise-en-passant|prise en passant]].** Le pion noir vient de faire son double pas, de d7 à d5, et croit avoir filé : il s'est arrêté à côté du pion blanc e5. Le pion blanc peut le prendre **comme s'il n'avait avancé que d'une case** : il va en d6 et le pion d5 disparaît. On note **exd6**.

**Pourquoi cette règle.** Sans elle, le double pas permettrait à un pion de passer à côté d'un pion adverse sans risquer d'être pris : en d6, il aurait été pris. La prise en passant rend au pion blanc le droit qu'il aurait eu contre un pas simple.
:::

::: position fen="4k3/8/8/3pP3/8/8/8/4K3 w - - 0 3" cases="d5"
Attention : ce droit ne dure **qu'un seul coup**. Si les Blancs jouent autre chose juste après le double pas, la prise en passant n'est plus possible. Et elle n'existe que pour un pion qui prend un pion.
:::

::: position fen="4k3/4P3/8/8/8/8/8/4K3 w - - 0 1" cases="e8"
**La [[promotion]].** Voici la plus belle des métamorphoses : un pion qui atteint la dernière [[rangée]] se transforme, au choix, en **dame, tour, fou ou cavalier** de sa couleur. Presque toujours on choisit la dame ; on peut ainsi avoir plusieurs dames.
:::

::: position fen="r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1" fleches="e1g1,h1f1"
**Le [[roque]].** C'est le seul coup où l'on bouge deux pièces. Il sert deux buts à la fois : mettre le roi à l'abri derrière ses pions, loin du [[centre]], et sortir la tour de son coin pour la rapprocher du jeu. Pour le **petit roque** (côté roi), le roi va de e1 à g1 et la tour h1 saute en f1. On le note **O-O**.
:::

::: position fen="r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1" fleches="e1c1,a1d1"
Pour le **grand roque** (côté dame), le roi va de e1 à c1 et la tour a1 vient en d1. On le note **O-O-O**. Dans les deux cas, on déplace d'abord le roi de deux cases.
:::

::: position fen="r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1" cases="e1,f1,g1"
Les conditions du roque, toutes obligatoires :
1. ni le roi ni cette tour n'ont encore bougé ;
2. les cases entre eux sont vides ;
3. le roi n'est **pas en [[échec]]** ;
4. le roi ne **traverse** pas et n'**arrive** pas sur une case attaquée.

La tour, elle, a le droit d'être attaquée ou de traverser une case attaquée.
:::

::: qcm reponse="b"
En quelles pièces un pion peut-il se transformer ?
- [a] Uniquement en dame
- [b] Dame, tour, fou ou cavalier
- [c] N'importe quelle pièce, roi compris
> Le choix est libre parmi dame, tour, fou et cavalier ; jamais en roi.
:::

# Démonstration

::: position fen="8/7k/8/3pP3/8/8/8/4K3 w - d6 0 1" cases="d6,d8" eval="+-"
Ici, les Noirs viennent de jouer d7-d5. Avec **exd6**, le pion blanc file vers d8 et le roi noir est trop loin pour le rattraper : les Blancs gagnent.
:::

::: position fen="8/2q1P3/5k2/8/7P/7K/8/8 w - - 0 1" cases="e8,c7,f6" eval="+-"
Pourquoi choisir autre chose qu'une dame ? Ici, **e8=C+** (les [[signes-de-notation|signes de notation]] : « =C » pour la promotion en cavalier, « + » pour l'échec) donne échec au roi f6 **et** attaque la dame c7 : c'est une [[fourchette]]. Le cavalier gagne la dame au coup suivant. Une dame en e8, malgré tout son prestige, ne ferait rien de tel.
:::

::: position fen="1r4k1/8/8/8/8/8/8/R3K2R w KQ - 0 1" cases="b1" fleches="e1c1"
La tour noire attaque b1. Le grand roque est-il interdit ? **Non** : le roi passe par d1 et arrive en c1, deux cases qui ne sont pas attaquées. Seule la tour traverse b1, et elle en a le droit.
:::

::: qcm reponse="a" fen="1r4k1/8/8/8/8/8/8/R3K2R w KQ - 0 1"
Les Blancs peuvent-ils faire le grand roque ici ?
- [a] Oui : le roi ne traverse aucune case attaquée
- [b] Non : la case b1 est attaquée
- [c] Non : le roi est en échec
> Seules les cases du roi comptent (e1, d1, c1). La tour peut traverser b1.
:::

# Exercices

::: coup fen="8/7k/8/3pP3/8/8/8/4K3 w - d6 0 1" solution="e5d6"
Les Noirs viennent de jouer d7-d5. Trouve le coup gagnant.
> Indice : ton pion e5 peut prendre « en passant ».
:::

::: coup fen="8/2q1P3/5k2/8/7P/7K/8/8 w - - 0 1" solution="e7e8n"
Promeus ton pion de la meilleure façon possible.
> Indice : une dame ne donne pas échec ici… un cavalier, si.
:::

::: coup fen="r3k2r/pppq1ppp/2npbn2/2b1p3/2B1P3/2NPBN2/PPPQ1PPP/R3K2R w KQkq - 0 1" solution="e1g1" moteur="libre"
Mets ton roi à l'abri : fais le **petit roque**.
> Indice : déplace le roi de deux cases vers la tour h1.
:::

::: coup fen="r3k2r/pppq1ppp/2npbn2/2b1p3/2B1P3/2NPBN2/PPPQ1PPP/R3K2R w KQkq - 0 1" solution="e1c1" moteur="libre"
Fais maintenant le **grand roque**.
:::

::: qcm reponse="b" fen="4r1k1/8/8/8/8/8/8/R3K2R w KQ - 0 1"
Les Blancs peuvent-ils roquer ?
- [a] Oui, du côté roi
- [b] Non : le roi est en échec
- [c] Oui, du côté dame
> On ne peut jamais roquer pour sortir d'un échec.
:::

::: qcm reponse="c" fen="6k1/8/8/8/2b5/8/8/R3K2R w KQ - 0 1"
Quel roque est permis aux Blancs ?
- [a] Les deux
- [b] Seulement le petit roque
- [c] Seulement le grand roque
> Le fou c4 attaque f1 : le roi traverserait une case attaquée pour le petit roque. Côté dame, d1 et c1 sont libres de toute attaque.
:::

# Pièges

::: position fen="4k3/8/8/3pP3/8/8/8/4K3 w - - 0 3" cases="d5,d6"
Piège n° 1 : attendre pour prendre en passant. Si tu laisses passer un coup, le droit disparaît : ce pion d5 est maintenant intouchable pour le pion e5.
:::

::: position fen="6k1/8/8/8/2b5/8/8/R3K2R w KQ - 0 1" cases="f1" fleches="c4f1"
Piège n° 2 : roquer à travers une case attaquée. Le roi passerait par f1, contrôlé par le fou : ce roque est illégal.
:::

::: position fen="8/2q1P3/5k2/8/7P/7K/8/8 w - - 0 1" cases="e8"
Piège n° 3 : promouvoir en dame par réflexe. Prends une seconde pour regarder si une autre pièce fait mieux.
:::

::: qcm reponse="b" fen="4k3/8/8/3pP3/8/8/8/4K3 w - - 0 3"
Les Noirs ont joué d7-d5 il y a deux coups. Le pion e5 peut-il encore le prendre en passant ?
- [a] Oui, tant que les pions sont côte à côte
- [b] Non, la prise en passant doit être jouée immédiatement
- [c] Oui, mais seulement si les Noirs n'ont pas bougé leur roi
> Le droit ne vaut que pour le coup qui suit le double pas.
:::

# Évaluation

::: qcm reponse="c"
Quand peut-on prendre en passant ?
- [a] À n'importe quel moment
- [b] Quand un pion avance d'une case à côté du tien
- [c] Juste après un double pas qui place le pion adverse à côté du tien
> C'est la réponse au double pas, et seulement au coup suivant.
:::

::: qcm reponse="a"
Comment note-t-on le petit roque ?
- [a] O-O
- [b] O-O-O
- [c] Rg1
> Deux « O » pour le petit roque, trois pour le grand.
:::

::: qcm reponse="b"
Laquelle de ces situations interdit le roque ?
- [a] La tour est attaquée
- [b] Le roi a déjà bougé puis est revenu sur sa case
- [c] Une case traversée par la tour est attaquée
> Un roi qui a déjà bougé perd le droit de roquer pour toute la partie, même s'il revient en e1.
:::

::: qcm reponse="a" fen="1r4k1/8/8/8/8/8/8/R3K2R w KQ - 0 1"
Le grand roque est-il légal ici ?
- [a] Oui
- [b] Non, b1 est attaqué
- [c] Non, le roi est en échec
> Le roi passe par d1 et arrive en c1, qui ne sont pas attaqués ; la tour a le droit de traverser b1.
:::

::: qcm reponse="c"
Un pion arrive sur la dernière rangée. Que peut-il devenir ?
- [a] Seulement une dame
- [b] Une dame ou un roi
- [c] Une dame, une tour, un fou ou un cavalier
> Le choix est libre parmi ces quatre pièces.
:::

::: coup fen="8/k7/8/3Pp3/8/8/8/3K4 w - e6 0 1" solution="d5e6"
Les Noirs viennent de jouer e7-e5. Gagne la partie.
:::

::: coup fen="8/3P1q2/2k5/8/P7/K7/8/8 w - - 0 1" solution="d7d8n"
À toi : quelle promotion gagne ?
:::

# À retenir

::: position fen="4k3/8/8/8/8/8/4P3/4K3 w - - 0 1" cases="e3,e4"
**Le double pas.** À son tout premier coup, un pion peut avancer d'une ou de deux cases. Ensuite, il n'avance plus que d'une case à la fois.
:::

::: position fen="4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 2" cases="d6" fleches="e5d6"
**La [[prise-en-passant|prise en passant]].** Le pion noir vient de faire son double pas et s'arrête à côté du pion e5. Celui-ci le prend comme s'il n'avait avancé que d'une case : **exd6**. Pourquoi : sans cette règle, le double pas permettrait d'échapper à une prise. Ce droit ne dure qu'un seul coup.
:::

::: position fen="8/2q1P3/5k2/8/7P/7K/8/8 w - - 0 1" cases="e8,c7,f6" eval="+-"
**La [[promotion]].** Un pion qui atteint la dernière rangée devient dame, tour, fou ou cavalier, au choix. Presque toujours une dame, mais pas toujours : ici, **e8=C+** attaque à la fois le roi et la dame, et gagne.
:::

::: position fen="r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1" fleches="e1g1,h1f1"
**Le [[roque]] met le roi à l'abri et sort la tour.** Le roi avance de deux cases vers la tour, puis la tour saute de l'autre côté du roi. Petit roque : roi en g1, tour en f1 (**O-O**) ; grand roque : roi en c1, tour en d1 (**O-O-O**).
:::

::: position fen="1r4k1/8/8/8/8/8/8/R3K2R w KQ - 0 1" cases="b1" fleches="e1c1"
**Les conditions du roque.** Ni le roi ni la tour n'ont bougé, les cases entre eux sont vides, et le roi n'est pas en échec, ne traverse pas et n'arrive pas sur une case attaquée. La tour, elle, peut traverser une case attaquée : ici, le grand roque est permis même si la tour noire b8 attaque b1.
:::

# Bonus

::: reperage mode="nommer" nombre="10" camp="noirs"
Révision de l'échiquier : vu des Noirs, nomme chaque case marquée.
:::

::: qcm reponse="b"
Où va le roi blanc lors du grand roque ?
- [a] b1
- [b] c1
- [c] d1
> Le roi se déplace toujours de deux cases : de e1 à c1. La tour vient en d1.
:::

::: qcm reponse="a"
Où va la tour h1 lors du petit roque ?
- [a] f1
- [b] g1
- [c] e1
> Le roi va en g1 et la tour saute de l'autre côté, en f1.
:::

::: qcm reponse="c"
Peut-on roquer si la tour a déjà bougé ?
- [a] Oui, si elle est revenue
- [b] Oui, avec l'autre tour seulement si elle a bougé aussi
- [c] Non, pas avec cette tour
> Le roque est interdit avec une tour qui a déjà joué ; il reste possible avec l'autre si elle n'a pas bougé.
:::

::: qcm reponse="a"
Comment note-t-on la prise en passant d'un pion e5 qui prend en d6 ?
- [a] exd6
- [b] exd5
- [c] e5xd5
> On note la case d'arrivée du pion qui prend : d6.
:::

::: qcm reponse="b"
Peut-on avoir deux dames en même temps ?
- [a] Non, c'est interdit
- [b] Oui, grâce à la promotion
- [c] Seulement après avoir perdu la première
> Rien n'empêche de promouvoir en dame alors qu'on en a déjà une.
:::

::: qcm reponse="c"
Le roi est attaqué. Peut-il roquer pour s'échapper ?
- [a] Oui, c'est fait pour ça
- [b] Oui, mais seulement le petit roque
- [c] Non, jamais
> On ne roque jamais pour sortir d'un échec.
:::

::: qcm reponse="b"
Un pion peut-il faire un double pas après avoir déjà avancé d'une case ?
- [a] Oui, une fois par partie
- [b] Non, seulement à son tout premier coup
- [c] Oui, s'il n'a encore rien pris
> Le double pas n'est permis qu'au premier coup de chaque pion.
:::

::: qcm reponse="a"
La prise en passant concerne :
- [a] Un pion qui prend un pion
- [b] N'importe quelle pièce qui prend un pion
- [c] Un pion qui prend n'importe quelle pièce
> Seul un pion peut prendre en passant, et seulement un pion adverse qui vient de faire un double pas.
:::

::: coup fen="4k3/8/8/8/8/8/4P3/4K3 w - - 0 1" solution="e2e4" moteur="libre"
Fais avancer ton pion de **deux cases**.
:::

::: coup fen="r3k2r/pppq1ppp/2npbn2/2b1p3/2B1P3/2NPBN2/PPPQ1PPP/R3K2R w KQkq - 0 1" solution="e1g1" moteur="libre"
Joue **O-O**.
:::

::: coup fen="8/7k/8/3pP3/8/8/8/4K3 w - d6 0 1" solution="e5d6"
Le pion noir vient d'arriver en d5 par un double pas. Profites-en.
:::

::: coup fen="8/2q1P3/5k2/8/7P/7K/8/8 w - - 0 1" solution="e7e8n"
Trouve la promotion qui gagne la dame noire.
:::
