---
id: n1-pion
titre: Le pion
ordre: 1
---
# Histoire

Le pion est le fantassin de l'armée indienne du [[chaturanga]]. Pendant des siècles, il n'avance que d'une case à la fois et, arrivé au bout, ne devient qu'un conseiller, la pièce la plus faible du jeu.

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" cases="a2,b2,c2,d2,e2,f2,g2,h2"
Tout change en Europe : le [[double-pas|double pas]] accélère son départ, la [[promotion]] en dame en fait une menace mortelle. Au XVIIIᵉ siècle, le Français **Philidor**, meilleur joueur de son temps, écrit en 1749 que les pions sont « l'âme des échecs ». Avant lui, on les voyait comme de simples obstacles ; lui montre que leur placement décide du plan de toute la partie.
:::

::: qcm reponse="b"
Qui a dit que les pions sont « l'âme des échecs » ?
- [a] Morphy
- [b] Philidor
- [c] Capablanca
> François-André Danican Philidor, en 1749 : la structure des pions décide du plan.
:::

# Théorie

Le pion est la pièce la plus faible (valeur **1**), mais il a deux atouts uniques : il peut devenir une dame, et il chasse les pièces adverses, qui ne veulent pas s'échanger contre lui.

::: position fen="4k3/8/8/8/4P3/3P4/2P5/4K3 w - - 0 1" cases="c2,d3,e4"
**La [[chaine-de-pions|chaîne]].** Ces pions se protègent en diagonale : c2 protège d3, qui protège e4. Seule la **base**, c2, n'a pas de pion pour la défendre : c'est là qu'on attaque une chaîne.
:::

::: position fen="4k3/p7/8/3P4/8/8/P7/4K3 w - - 0 1" cases="d5"
**Le [[pion-passe|pion passé]].** Le pion d5 n'a aucun pion noir devant lui, ni sur les colonnes c et e : rien ne peut l'arrêter, sauf des pièces. C'est la plus grande force du pion.
:::

::: position fen="4k3/pp3pp1/8/8/3P4/8/PP3PP1/4K3 w - - 0 1" cases="d4"
**Le [[pion-isole|pion isolé]].** Aucun pion blanc sur les colonnes c et e : le pion d4 ne pourra jamais être protégé par un pion. Il demande l'aide des pièces.
:::

::: position fen="4k3/8/8/8/2P5/2P5/8/4K3 w - - 0 1" cases="c3,c4"
**Les [[pions-doubles|pions doublés]].** Deux pions sur la même colonne se bloquent l'un l'autre et ne se protègent pas.
:::

::: position fen="4k3/8/8/2p1p3/2P1P3/3P4/8/4K3 w - - 0 1" cases="d3,d4"
**Le [[pion-arriere|pion arriéré]].** Le pion d3 est resté derrière ses voisins. S'il avance en d4, il sera pris : la case d4 est contrôlée par les pions c5 et e5.
:::

::: qcm reponse="c" fen="4k3/8/8/8/4P3/3P4/2P5/4K3 w - - 0 1"
Quel est le point faible de cette chaîne de pions ?
- [a] e4, le pion de tête
- [b] d3, le pion du milieu
- [c] c2, la base
> La base n'est protégée par aucun pion : c'est elle qu'on attaque.
:::

# Démonstration

::: position fen="8/8/8/6k1/1P6/8/8/7K w - - 0 1" cases="b5,b6,b7,b8,c5,c6,c7,c8,d5,d6,d7,d8,e5,e6,e7,e8" eval="+-"
**La [[regle-du-carre|règle du carré]].** Après **b5**, trace le carré du pion jusqu'à sa promotion : b5-b8-e8-e5. Le roi noir, en g5, ne peut pas y entrer en un coup : il ne rattrapera jamais le pion. Mais si les Blancs jouaient un coup de roi, le roi noir entrerait dans le carré.
:::

::: position fen="8/ppp3k1/8/PPP5/8/8/8/7K w - - 0 1" eval="+-"
**La [[percee|percée]].** Trois pions contre trois, et pourtant les Blancs gagnent : **b6!** Si …cxb6, alors **a6!** ; si …axb6, alors **c6!** Un pion blanc passe toujours, et le roi noir est trop loin.
:::

::: position fen="6k1/5ppp/2n1n3/8/3P4/8/5PPP/R5K1 w - - 0 1" fleches="d4d5" eval="+-"
**Le pion [[fourchette]].** Un pion qui attaque deux pièces à la fois est une arme redoutable : **d5** attaque les deux cavaliers, et aucun ne peut prendre le pion. Les Blancs gagnent une pièce.
:::

::: coup fen="8/8/8/6k1/1P6/8/8/7K w - - 0 1" solution="b4b5"
Fais promouvoir ton pion : quel est le seul coup gagnant ?
> Indice : utilise la règle du carré.
:::

# Exercices

::: coup fen="8/ppp3k1/8/PPP5/8/8/8/7K w - - 0 1" solution="b5b6 c7b6 a5a6|b5b6 a7b6 c5c6"
Perce le mur de pions noirs.
> Indice : sacrifie le pion du milieu.
:::

::: coup fen="6k1/5ppp/2n1n3/8/3P4/8/5PPP/R5K1 w - - 0 1" solution="d4d5"
Gagne une pièce avec un pion.
:::

::: coup fen="8/8/8/1k6/6P1/8/8/K7 w - - 0 1" solution="g4g5"
Le pion peut-il aller à dame ? Joue le coup gagnant.
:::

::: coup fen="7k/8/8/8/ppp5/8/PPP3K1/8 b - - 0 1" solution="b4b3 a2b3 c4c3|b4b3 c2b3 a4a3"
Tu as les Noirs. Perce !
:::

::: qcm reponse="b" fen="4k3/p7/8/3P4/8/8/P7/4K3 w - - 0 1"
Le pion d5 est-il passé ?
- [a] Non, il y a un pion noir en a7
- [b] Oui, aucun pion noir sur les colonnes c, d et e
- [c] Non, un pion passé doit être sur la 7ᵉ rangée
> Seuls comptent les pions adverses devant lui, sur sa colonne et les deux colonnes voisines.
:::

::: coup fen="8/8/8/6k1/1P6/8/8/7K w - - 0 1" solution="b4b5"
Joue le coup gagnant.
:::

# Pièges

::: position fen="rnbqkbnr/ppppp2p/5p2/6p1/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3" cases="e8,f7,h5"
Les pions protègent le roi : les avancer sans raison ouvre des brèches. Ici, les Noirs ont joué …f6 et …g5 : la diagonale h5-e8 est ouverte.
:::

::: position fen="4k3/8/8/2p1p3/2P1P3/3P4/8/4K3 w - - 0 1" cases="d4"
Autre piège : avancer un pion sur une case contrôlée par deux pions adverses. Ici, **d4??** perdrait le pion. Un pion arriéré doit souvent attendre.
:::

::: coup fen="rnbqkbnr/ppppp2p/5p2/6p1/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3" solution="d1h5"
Les Noirs ont trop poussé leurs pions. Punis-les.
> Indice : regarde la diagonale qui mène au roi noir.
:::

# Limites

::: position fen="8/5k2/8/8/8/8/P7/7K w - - 0 1" eval="="
Un pion seul a ses limites : ici, même après a4, le roi noir entre dans le carré et le rattrape. Un pion passé sans soutien n'est pas toujours une victoire.
:::

::: position fen="8/8/3k4/2p1p3/2P1P3/3K4/8/8 w - - 0 1" eval="="
Et un pion **ne recule jamais** : quand les pions sont bloqués face à face, aucun ne peut plus bouger. Ici, rien ne peut progresser : c'est nulle. Avant d'avancer un pion, demande-toi toujours : *quelle case vais-je abandonner pour toujours ?*
:::

::: qcm reponse="a" fen="8/5k2/8/8/8/8/P7/7K w - - 0 1"
Les Blancs jouent a4. Le roi noir rattrape-t-il le pion ?
- [a] Oui, il entre dans le carré a4-a8-e8-e4
- [b] Non, le pion est trop rapide
- [c] Seulement si les Blancs oublient de pousser leur pion
> Après a4, le carré va jusqu'à la colonne e : le roi f7 y entre en e7 ou e8.
:::

# Évaluation

::: qcm reponse="b"
Qu'est-ce qu'un pion passé ?
- [a] Un pion qui a déjà fait son double pas
- [b] Un pion qu'aucun pion adverse ne peut arrêter
- [c] Un pion qui a été pris en passant
> Aucun pion adverse devant lui ni sur les colonnes voisines : il peut aller à dame.
:::

::: qcm reponse="a"
Qu'est-ce qu'un pion isolé ?
- [a] Un pion sans pion de son camp sur les colonnes voisines
- [b] Un pion sans pièce pour le protéger
- [c] Un pion entouré de pions adverses
> Aucun pion ne pourra jamais le protéger.
:::

::: qcm reponse="c"
Où attaque-t-on une chaîne de pions ?
- [a] À sa tête
- [b] Au milieu
- [c] À sa base
> La base n'est protégée par aucun pion.
:::

::: qcm reponse="b"
À quoi sert la règle du carré ?
- [a] À savoir si un roi est en échec
- [b] À savoir si un roi rattrape un pion passé
- [c] À compter les cases du centre
> Si le roi entre dans le carré du pion, il le rattrape.
:::

::: qcm reponse="a"
Pourquoi faut-il réfléchir avant d'avancer un pion ?
- [a] Parce qu'il ne recule jamais
- [b] Parce qu'il vaut 9 points
- [c] Parce qu'il ne peut pas prendre
> Les cases qu'un pion contrôlait, il ne les contrôlera plus jamais une fois avancé.
:::

::: coup fen="7k/8/8/1p6/6K1/8/8/8 b - - 0 1" solution="b5b4"
Joue le seul coup gagnant.
:::

::: coup fen="1k6/ppp5/3n1n2/8/4P3/8/PPP5/1K5R w - - 0 1" solution="e4e5"
Gagne une pièce.
:::

::: coup fen="8/1k3ppp/8/5PPP/8/8/8/K7 w - - 0 1" solution="g5g6 f7g6 h5h6|g5g6 h7g6 f5f6"
Perce et fais une dame.
:::

# Bonus

::: coup fen="8/8/8/1k6/6P1/8/8/K7 w - - 0 1" solution="g4g5"
Le pion va-t-il à dame ? Joue le coup gagnant.
:::

::: coup fen="7k/8/8/8/ppp5/8/PPP3K1/8 b - - 0 1" solution="b4b3 a2b3 c4c3|b4b3 c2b3 a4a3"
Les Noirs percent et gagnent.
:::

::: coup fen="rnbqkbnr/ppppp2p/5p2/6p1/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3" solution="d1h5"
Mat en 1.
:::

::: coup fen="6k1/5ppp/2n1n3/8/3P4/8/5PPP/R5K1 w - - 0 1" solution="d4d5"
Un pion contre deux cavaliers : à toi.
:::

::: coup fen="8/ppp3k1/8/PPP5/8/8/8/7K w - - 0 1" solution="b5b6 c7b6 a5a6|b5b6 a7b6 c5c6"
Trois contre trois : gagne.
:::

::: coup fen="8/8/8/6k1/1P6/8/8/7K w - - 0 1" solution="b4b5"
Le seul coup gagnant ?
:::

::: qcm reponse="b" fen="4k3/8/8/8/2P5/2P5/8/4K3 w - - 0 1"
Comment s'appellent ces deux pions ?
- [a] Une chaîne
- [b] Des pions doublés
- [c] Des pions passés liés
> Deux pions sur la même colonne : ils sont doublés.
:::

::: qcm reponse="c" fen="4k3/8/8/2p1p3/2P1P3/3P4/8/4K3 w - - 0 1"
Comment appelle-t-on le pion d3 ?
- [a] Un pion passé
- [b] Un pion isolé
- [c] Un pion arriéré
> Resté derrière ses voisins, il ne peut pas avancer sans être pris.
:::

::: qcm reponse="a" fen="8/8/3k4/2p1p3/2P1P3/3K4/8/8 w - - 0 1"
Que vaut cette position ?
- [a] Nulle : les pions sont bloqués
- [b] Gagnante pour les Blancs, qui ont le trait
- [c] Gagnante pour les Noirs, qui ont les pions avancés
> Aucun pion ne peut avancer et aucun roi ne peut percer.
:::

::: qcm reponse="b"
Dans le shatranj, en quoi un pion arrivé au bout se transformait-il ?
- [a] En dame
- [b] En conseiller, l'une des pièces les plus faibles
- [c] En tour
> La promotion en dame n'existe qu'avec les échecs modernes européens.
:::

::: qcm reponse="a"
Dans la percée à trois pions contre trois, quel pion pousse-t-on en premier ?
- [a] Celui du milieu
- [b] Celui du bord
- [c] N'importe lequel
> On sacrifie le pion du milieu : quel que soit le pion qui le prend, l'un des deux autres passe.
:::

::: qcm reponse="c"
Pourquoi les pièces craignent-elles les pions ?
- [a] Parce que les pions sautent
- [b] Parce que les pions reculent pour les prendre
- [c] Parce qu'une pièce chassée par un pion perd du temps, et qu'un échange pièce contre pion est mauvais
> Un pion vaut 1 : une pièce a rarement intérêt à se laisser prendre par lui.
:::
