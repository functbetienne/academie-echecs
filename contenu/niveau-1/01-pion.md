---
id: n1-pion
titre: Le pion
ordre: 1
---
# Histoire

Le pion est le fantassin de l'armée indienne du [[chaturanga]], le plus humble des soldats. Pendant des siècles, il avance d'une case à la fois et, s'il atteint le bout du champ de bataille, ne devient qu'un conseiller, l'une des pièces les plus faibles du jeu.

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" cases="a2,b2,c2,d2,e2,f2,g2,h2"
Puis tout change en Europe : le [[double-pas|double pas]] lui donne de l'élan, la [[promotion]] en dame fait de chaque pion une menace redoutable. Au XVIIIᵉ siècle, le Français **Philidor**, meilleur joueur de son temps, écrit en 1749 que les pions sont « l'âme des échecs ». Avant lui, on les voyait comme de simples obstacles ; lui révèle que leur placement décide du plan de toute la partie. Le plus petit soldat devient le stratège discret de l'armée.
:::

::: qcm reponse="b"
Qui a dit que les pions sont « l'âme des échecs » ?
- [a] Morphy
- [b] Philidor
- [c] Capablanca
> François-André Danican Philidor, en 1749 : la structure des pions décide du plan.
:::

# Théorie

Le pion est la plus humble des pièces (valeur **1**), et pourtant il a deux atouts uniques : il peut devenir une dame, et il chasse les pièces adverses, qui ne veulent pas s'échanger contre lui. Surtout, **il ne recule jamais** : chaque pas de pion change la position pour toujours, comme une parole qu'on ne reprend pas. C'est pourquoi on étudie leur placement de si près.

::: position fen="4k3/8/8/8/4P3/3P4/2P5/4K3 w - - 0 1" cases="c2,d3,e4"
**La [[chaine-de-pions|chaîne]].** Ces pions se protègent en [[diagonale]] : c2 protège d3, qui protège e4. Si une pièce prend e4, d3 reprend ; si elle prend d3, c2 reprend.

Mais **qui protège c2 ?** Personne : aucun pion ne peut se placer derrière lui en diagonale. La **base** de la chaîne est son seul pion que les autres ne défendent pas. Règle pratique : pour attaquer une chaîne, vise sa base. Si la base tombe, le pion suivant devient à son tour une base sans protection.
:::

::: position fen="4k3/p7/8/3P4/8/8/P7/4K3 w - - 0 1" cases="d5,d6,d7,d8,c6,c7,e6,e7"
**Le [[pion-passe|pion passé]].** Un pion n'est arrêté par un autre pion que de deux façons : un pion adverse se place **devant lui**, ou un pion adverse le **prend en diagonale** depuis une [[colonne]] voisine. Le pion d5 n'a aucun pion noir sur les cases surlignées : plus aucun pion ne pourra l'arrêter.

Seules les pièces peuvent encore le faire, et chaque pièce occupée à le surveiller ne joue plus ailleurs. Plus il avance, plus il coûte cher à arrêter : on dit qu'**un pion passé doit avancer**.
:::

::: position fen="4k3/p7/3n4/3P4/8/8/P7/4K3 w - - 0 1" cases="d6"
**Sa limite : le blocage.** La meilleure défense contre un pion passé est de poser une pièce juste devant lui. Le cavalier d6 l'arrête, et le pion ne peut pas le chasser : un pion ne prend qu'en diagonale. C'est une raison de plus de pousser un pion passé **tôt**, avant qu'il soit bloqué.
:::

::: position fen="4k3/pp3pp1/8/8/3P4/8/PP3PP1/4K3 w - - 0 1" cases="d4,d5"
**Le [[pion-isole|pion isolé]].** Aucun pion blanc sur les colonnes c et e : d4 est seul au monde, et aucun pion ne pourra jamais le protéger. Pour le défendre, il faut une pièce, qui ne fait plus rien d'autre.

Deuxième faiblesse, souvent la plus grave : la case **devant** lui, d5, ne pourra jamais être attaquée par un pion blanc. Une pièce noire peut s'y installer sans être chassée : c'est un [[avant-poste]] pour l'adversaire. En échange, le pion isolé donne de l'espace et des lignes ouvertes aux pièces : il est surtout faible en [[finale]], quand il reste peu de pièces pour l'aider.
:::

::: position fen="4k3/8/8/8/2P5/2P5/8/4K3 w - - 0 1" cases="c3,c4,c5"
**Les [[pions-doubles|pions doublés]].** Deux pions sur la même colonne. Le pion c3 ne peut pas avancer tant que c4 est devant lui, et ils ne se protègent pas : un pion protège en diagonale, jamais tout droit. Une seule pièce adverse posée en c5 bloque les deux.

Ils ont une petite compensation : ils contrôlent plus de cases à côté d'eux (b4, d4, b5, d5), et ils laissent souvent une [[colonne ouverte]] à une tour.
:::

::: position fen="4k3/8/8/2p1p3/2P1P3/3P4/8/4K3 w - - 0 1" cases="d3,d4"
**Le [[pion-arriere|pion arriéré]].** Le pion d3 est resté derrière ses voisins c4 et e4, partis sans l'attendre. Ceux-ci ne peuvent plus revenir le protéger : un pion ne recule jamais.

Il est coincé : s'il avance en d4, les pions c5 et e5 le prennent. Il reste donc en d3, sur une colonne où une tour adverse viendra l'attaquer, et la case devant lui, d4, devient une case idéale pour une pièce noire.
:::

::: qcm reponse="c" fen="4k3/8/8/8/4P3/3P4/2P5/4K3 w - - 0 1"
Quel est le point faible de cette chaîne de pions ?
- [a] e4, le pion de tête
- [b] d3, le pion du milieu
- [c] c2, la base
> La base n'est protégée par aucun pion : c'est elle qu'on attaque.
:::

# Démonstration

Un roi seul peut-il rattraper un pion passé ? Inutile de compter coup par coup : la [[regle-du-carre|règle du carré]] donne la réponse d'un coup d'œil.

::: position fen="8/8/8/1P4k1/8/8/8/7K b - - 0 1" cases="b5,b6,b7,b8,c5,c6,c7,c8,d5,d6,d7,d8,e5,e6,e7,e8" eval="+-"
**Comment tracer le carré.** Prends le chemin du pion jusqu'à sa case de promotion : de b5 à b8, 4 cases. Fais-en un carré de 4 cases de côté, tourné vers le roi adverse : b5-b8-e8-e5.

**La règle.** Si le roi adverse, **avec le trait**, peut entrer dans le carré, il rattrape le pion. Sinon, le pion fait dame. Ici, les Noirs ont le trait, mais depuis g5 leur roi ne peut atteindre aucune case du carré : le pion b5 ira à dame.
:::

::: position fen="8/8/8/6k1/1P6/8/8/7K b - - 0 1" cases="b4,b8,f8,f4" eval="="
**Pourquoi ça marche.** À chaque coup, le pion avance d'une case et son carré rétrécit d'une case avec lui. Un roi qui est dans le carré y reste en le suivant, et arrive à temps devant le pion. Un roi qui est dehors n'y entre jamais.

Ici, le pion est en b4 : son carré va de b4 à f8. Les Noirs ont le trait : **…Rf5** (ou …Rf4) entre dans le carré, et le roi rattrapera le pion. C'est nulle. Le **trait** décide de tout : avec les Blancs au [[trait]], b5 rétrécit le carré avant que le roi y entre.
:::

::: position fen="8/8/8/8/7k/8/1P6/7K w - - 0 1" fleches="b2b4" eval="+-"
**L'exception du [[double-pas|double pas]].** Un pion encore sur sa case de départ peut avancer de deux cases d'un coup. Trace alors son carré comme s'il était déjà une case plus loin.

Ici, on croirait que le roi h4 est dans le carré du pion b2. Mais **b4!** saute une case : le carré devient b4-b8-f8-f4, et le roi h4 n'y entre plus. Les Blancs gagnent. Avec b3, ce serait nulle.
:::

::: position fen="8/ppp3k1/8/PPP5/8/8/8/7K w - - 0 1" fleches="b5b6" eval="+-"
**La [[percee|percée]].** Trois pions contre trois, et pourtant les Blancs gagnent : **b6!** Le pion b6 menace de prendre en a7 ou en c7, puis d'aller à dame. Les Noirs doivent le prendre.
:::

::: position fen="8/pp4k1/1p6/P1P5/8/8/8/7K w - - 0 2" fleches="a5a6" eval="+-"
**Si …cxb6**, alors **a6!** Le pion a6 menace de prendre en b7. Si …bxa6, **c6!** : le pion dépasse b6, et plus aucun pion noir ne peut l'arrêter. Il file à dame (c7, c8). Avec …axb6, c'est l'inverse : **c6!** puis **a6** passe.

Pourquoi ça marche : chaque [[sacrifice]] **attire** un pion noir sur une autre colonne. Au bout de deux sacrifices, il reste un pion blanc sans adversaire, à trois pas de la promotion.
:::

::: position fen="8/pppk4/8/PPP5/8/8/8/7K w - - 0 1" eval="-+"
**Quand ça ne marche pas.** La percée exige deux conditions : les pions blancs sur la 5ᵉ [[rangée]], à trois pas de la promotion, et le **roi adverse trop loin**. Ici, le roi noir est en d7 : il ramasse le pion passé après la percée, puis les autres pions blancs. Ce sont même les Noirs qui gagnent.
:::

::: position fen="6k1/5ppp/2n1n3/8/3P4/8/5PPP/R5K1 w - - 0 1" fleches="d4d5" eval="+-"
**Le pion [[fourchette]].** Un pion qui attaque deux pièces à la fois est une arme redoutable, et vexante pour des pièces qui valent trois fois plus que lui : **d5** attaque les deux cavaliers, et aucun ne peut prendre le pion. Un seul cavalier peut fuir : les Blancs gagnent une pièce. Même quand une des pièces peut reprendre le pion, l'échange reste bon : on donne un pion (1) pour une pièce (3).
:::

::: coup fen="8/8/8/6k1/1P6/8/8/7K w - - 0 1" solution="b4b5"
Fais promouvoir ton pion : quel est le seul coup gagnant ?
> Indice : trace le carré du pion après ton coup. Le roi noir peut-il y entrer ?
:::

# Exercices

::: coup fen="8/ppp3k1/8/PPP5/8/8/8/7K w - - 0 1" solution="b5b6 c7b6 a5a6|b5b6 a7b6 c5c6"
Perce le mur de pions noirs.
> Indice : sacrifie le pion du milieu.
:::

::: coup fen="6k1/5ppp/2n1n3/8/3P4/8/5PPP/R5K1 w - - 0 1" solution="d4d5"
Gagne une pièce avec un pion.
> Indice : c'est un pion qui joue : un coup calme, sans prise ni échec.
:::

::: coup fen="8/8/8/1k6/6P1/8/8/K7 w - - 0 1" solution="g4g5"
Le pion peut-il aller à dame ? Joue le coup gagnant.
> Indice : c'est un pion qui joue : un coup calme, sans prise ni échec.
:::

::: coup fen="7k/8/8/8/ppp5/8/PPP3K1/8 b - - 0 1" solution="b4b3 a2b3 c4c3|b4b3 c2b3 a4a3"
Tu as les Noirs. Perce !
> Indice : c'est un pion qui joue : un coup calme, sans prise ni échec.
:::

::: qcm reponse="b" fen="4k3/p7/8/3P4/8/8/P7/4K3 w - - 0 1"
Le pion d5 est-il passé ?
- [a] Non, il y a un pion noir en a7
- [b] Oui, aucun pion noir en c, d ou e
- [c] Non, un pion passé doit être sur la 7ᵉ rangée
> Seuls comptent les pions adverses devant lui, sur sa colonne et les deux colonnes voisines.
:::

::: coup fen="8/8/8/6k1/1P6/8/8/7K w - - 0 1" solution="b4b5"
Joue le coup gagnant.
> Indice : c'est un pion qui joue : un coup calme, sans prise ni échec.
:::

# Pièges

::: position fen="rnbqkbnr/ppppp2p/5p2/6p1/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3" cases="e8,f7,h5"
Les pions protègent le roi : les avancer sans raison ouvre des brèches. Ici, les Noirs ont joué …f6 et …g5 : la diagonale h5-e8 est ouverte.
:::

::: position fen="4k3/8/8/2p1p3/2P1P3/3P4/8/4K3 w - - 0 1" cases="d4"
Autre piège : avancer un pion sur une case contrôlée par deux pions adverses. Ici, **d4??** perdrait le pion. Un pion arriéré doit souvent attendre.
:::

::: coup fen="rnbqkbnr/ppppp2p/5p2/6p1/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3" solution="d1h5"
Les Noirs ont aéré leur roi avec un enthousiasme admirable. Fais-leur profiter de la vue.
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
- [a] Un pion qui a déjà fait son double pas et dépassé le centre
- [b] Un pion qu'aucun pion adverse ne peut arrêter
- [c] Un pion qui a été pris en passant
> Aucun pion adverse devant lui ni sur les colonnes voisines : il peut aller à dame.
:::

::: qcm reponse="a"
Qu'est-ce qu'un pion isolé ?
- [a] Sans pion ami sur les colonnes voisines
- [b] Un pion qu'aucune pièce de son camp ne protège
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
- [a] À savoir si un roi peut aller sur une case sans être en échec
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

# À retenir

::: position fen="4k3/8/8/8/4P3/3P4/2P5/4K3 w - - 0 1" cases="c2"
**Une [[chaine-de-pions|chaîne]] se défend en diagonale, sauf sa base.** c2 protège d3, qui protège e4 ; mais personne ne protège c2. Pour attaquer une chaîne, vise sa base : si elle tombe, le pion suivant devient une base sans défense.
:::

::: position fen="4k3/p7/8/3P4/8/8/P7/4K3 w - - 0 1" cases="d5,d6,d7,d8,c6,c7,e6,e7"
**Un [[pion-passe|pion passé]] doit avancer.** Aucun pion adverse ne peut plus l'arrêter, ni devant lui ni sur les colonnes voisines : seules des pièces le peuvent, et chacune occupée à le surveiller ne joue plus ailleurs. Pousse-le tôt, avant qu'une pièce se pose devant lui pour le bloquer.
:::

::: position fen="8/8/8/6k1/1P6/8/8/7K b - - 0 1" cases="b4,b8,f8,f4" eval="="
**La [[regle-du-carre|règle du carré]].** Trace le carré du chemin du pion jusqu'à la promotion : si le roi adverse, **avec le trait**, peut y entrer, il rattrape le pion. Ici, …Rf5 entre dans le carré b4-f8 : nulle. Exception : un pion sur sa case de départ peut faire un [[double-pas|double pas]], trace alors son carré une case plus loin.
:::

::: position fen="8/ppp3k1/8/PPP5/8/8/8/7K w - - 0 1" fleches="b5b6" eval="+-"
**La [[percee|percée]] : trois pions contre trois, et un passe.** **b6!** puis, selon la prise, a6 ou c6 : chaque sacrifice attire un pion noir sur une autre colonne, jusqu'à ce qu'un pion blanc n'ait plus d'adversaire. Condition : les pions sur la 5ᵉ rangée et le roi adverse trop loin pour ramasser le pion passé.
:::

::: position fen="4k3/pp3pp1/8/8/3P4/8/PP3PP1/4K3 w - - 0 1" cases="d4,d5"
**Les faiblesses : la case devant le pion.** Le [[pion-isole|pion isolé]] d4 n'a aucun voisin pour le protéger, et la case d5 devant lui ne sera jamais attaquée par un pion blanc : un [[avant-poste]] pour l'adversaire. Le [[pion-arriere|pion arriéré]] souffre du même mal : ses voisins sont passés devant et ne reculeront jamais pour le protéger.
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
- [b] Un pion isolé, sans voisin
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
Dans le [[shatranj]], en quoi un pion arrivé au bout se transformait-il ?
- [a] En dame
- [b] En conseiller, une pièce faible
- [c] En tour, comme aujourd'hui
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
- [b] Parce que les pions reculent pour prendre les pièces qui les dépassent
- [c] Une pièce chassée par un pion perd du temps
> Un pion vaut 1 : une pièce a rarement intérêt à se laisser prendre par lui.
:::
