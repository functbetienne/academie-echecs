---
id: n1-tour
titre: La tour
ordre: 4
---
# Histoire

La tour descend du **char** de guerre indien. Dans le [[shatranj]], elle s'appelait *rukh* et filait déjà en ligne droite, aussi loin qu'elle voulait, exactement comme aujourd'hui. Pendant des siècles, elle fut de loin la pièce la plus forte du jeu : la reine du champ de bataille, bien avant la dame.

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" cases="a1,h1,a8,h8"
En vieux français, on l'appelait le **roc**, du persan *rukh*. Le mot vit encore dans « [[roque]] », le coup qui la fait sauter par-dessus le roi. Sa silhouette de tour de château n'est venue que plus tard, en Europe : le char s'est fait forteresse.
:::

::: qcm reponse="a"
D'où vient le mot « roque » ?
- [a] De « roc », l'ancien nom de la tour
- [b] Du roi, qui « roque » en se cachant derrière ses pions
- [c] D'une règle inventée au XXᵉ siècle
> La tour s'appelait le roc ; le roque est le coup du roc.
:::

# Théorie

La tour vaut **5**. Au début de la partie, pourtant, enfermée dans son coin, derrière le mur de ses propres pions, elle ne voit rien. Tant que ses lignes restent fermées, la plus lourde des pièces après la dame n'est qu'une pierre. Mais qu'une ligne s'ouvre, et la pierre devient torrent : une tour n'a de force que sur une **ligne libre**, et tout son jeu consiste à en trouver une.

::: position fen="r5k1/pp3ppp/2p5/8/8/2P5/PP3PPP/3R2K1 w - - 0 1" cases="d1,d2,d3,d4,d5,d6,d7,d8"
**Les [[colonne-ouverte|colonnes ouvertes]].** Une [[colonne]] sans aucun pion est une autoroute pour la tour. Sur une colonne fermée, elle bute sur son propre pion ; ici, la tour d1 tient toute la colonne *d*, de d2 à d8.

**Comment s'en servir**, en trois [[temps]] :
1. **occupe** la colonne ouverte la première ;
2. **double** tes tours dessus si l'adversaire la conteste ;
3. **entre** dans le camp adverse, le plus souvent par la 7ᵉ [[rangée]].

Une colonne avec seulement des pions adverses est **semi-ouverte** : la tour y attaque le pion qui la ferme.
:::

::: position fen="6k1/1R3ppp/8/8/8/8/5PPP/6K1 w - - 0 1" cases="b7,c7,d7,e7,f7,g7,h7"
**La 7ᵉ rangée.** Une tour qui entre sur la 7ᵉ rangée prend le camp adverse à revers : elle attaque les pions encore sur leur case de départ. Pourquoi ils sont si faibles : des pions côte à côte ne se protègent pas, un pion ne protège qu'en [[diagonale]] vers l'avant. Il faut donc des pièces pour les défendre. En plus, la tour enferme le roi sur la dernière rangée. Deux tours sur la 7ᵉ sont souvent décisives : le camp adverse ressemble alors à une ville dont les remparts sont tombés.
:::

::: position fen="6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1" cases="g8,f7,g7,h7" fleches="a1a8"
**Le [[mat-du-couloir|mat du couloir]].** Le roi g8 est enfermé par ses propres pions f7, g7 et h7 : il ne peut pas monter. Une tour qui arrive sur la dernière rangée lui donne [[échec]], et il n'a aucune case de fuite. **Ta8** est mat. Le remède, une case de fuite créée à l'avance, est expliqué dans les Pièges.
:::

::: position fen="6k1/5ppp/8/8/8/8/5PPP/3RR1K1 w - - 0 1" cases="d1,e1"
**Les tours liées.** Deux tours qui se protègent sur la même rangée ou colonne sont deux fois plus fortes. On les **relie** en développant les autres pièces et en roquant ; on les **double** sur une colonne ouverte.
:::

::: qcm reponse="b"
Qu'est-ce qu'une colonne ouverte ?
- [a] Une colonne sans tour
- [b] Une colonne sans aucun pion
- [c] Une colonne au bord de l'échiquier
> Sans pions, la tour peut y circuler librement.
:::

# Démonstration

::: position fen="4q3/8/8/4k3/8/8/5PPP/R5K1 w - - 0 1" fleches="a1e1" eval="+-"
La tour sait aussi faire l'**[[enfilade]]** : **Te1+** attaque le roi, qui doit quitter la colonne, et la dame e8 tombe.
:::

::: position fen="6k1/5ppp/8/1P6/8/8/5PPP/1R4K1 w - - 0 1" cases="b2,b3,b4,b5" eval="+-"
**La tour derrière le [[pion passé]].** Suis la colonne *b* : la tour b1 voit b2, b3, b4, et elle protège son pion b5. Quand le pion monte en b6, la tour gagne une case : b5. En b7, encore une. Plus le pion avance, plus la tour tient de terrain derrière lui, et elle l'escorte jusqu'à la [[promotion]].
:::

::: position fen="1R6/5pkp/6p1/1P6/8/8/5PPP/6K1 w - - 0 1" cases="b6,b7"
**Et devant le pion ?** Ici, la tour b8 est passée devant. Sur la colonne, il ne lui reste que b7 et b6 (elle protège encore b5). Quand le pion monte en b6, il lui cache cette case ; en b7, il ne lui en reste aucune. Pire : pour que le pion aille à dame, la tour doit **quitter b8**. Devant son pion, la tour encombre ; derrière lui, elle escorte.
:::

::: position fen="1R6/5pk1/6p1/8/1p6/8/5PPP/6K1 w - - 0 1" cases="b7,b6,b5,b4"
**La règle de Tarrasch.** Siegbert Tarrasch (1862-1934), médecin allemand, fut l'un des meilleurs joueurs du monde à la fin du XIXᵉ siècle, et surtout un grand professeur : ses livres ont formé des générations de joueurs. On lui attribue cette règle des [[finale|finales]] : **les tours se placent derrière les pions passés**. Derrière les tiens, pour les pousser ; derrière ceux de l'adversaire, pour les freiner. Ici, la tour b8 se tient derrière le pion noir b4 : elle l'attaque déjà, et s'il avance, elle le suit en gardant toute la colonne derrière lui.
:::

::: position fen="6k1/R4ppp/8/8/8/8/5PPP/1R4K1 w - - 0 1" fleches="b1b8"
Deux tours : l'une tient la 7ᵉ rangée, l'autre mate sur la 8ᵉ. **Tb8** et **Ta8** matent toutes les deux.
:::

::: coup fen="4q3/8/8/4k3/8/8/5PPP/R5K1 w - - 0 1" solution="a1e1"
Gagne la dame noire.
> Indice : c'est ta tour qui joue, et elle donne échec.
:::

# Exercices

::: coup fen="6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1" solution="a1a8"
Mat en 1.
> Indice : c'est ta tour qui joue, et elle donne échec.
:::

::: coup fen="r5k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1" solution="a8a1"
Tu as les Noirs. Mat en 1.
> Indice : c'est ta tour qui joue, et elle donne échec.
:::

::: coup fen="6k1/R4ppp/8/8/8/8/5PPP/1R4K1 w - - 0 1" solution="b1b8|a7a8"
Mat en 1.
> Indice : c'est une tour qui joue, et elle donne échec.
:::

::: coup fen="r5k1/5ppp/8/8/4K3/8/8/4Q3 b - - 0 1" solution="a8e8"
Tu as les Noirs. Gagne la dame.
> Indice : c'est ta tour qui joue, et elle donne échec.
:::

::: coup fen="6k1/pp3ppp/8/8/8/8/1r3PPP/R3R1K1 w - - 0 1" solution="e1e8"
Mat en 1.
> Indice : c'est une tour qui joue, et elle donne échec.
:::

::: coup fen="6k1/1R3ppp/8/8/8/8/5PPP/6K1 w - - 0 1" solution="b7b8"
Mat en 1.
> Indice : c'est ta tour qui joue, et elle donne échec.
:::

# Pièges

::: position fen="6k1/pp3ppp/8/8/8/8/1r3PPP/R3R1K1 w - - 0 1" cases="g8,f7,g7,h7"
Le piège du couloir menace **les deux camps**. Ici, la tour noire vient de prendre un pion en b2… mais son roi est enfermé : **Te8** est mat. Avant d'aller manger, vérifie ta dernière rangée.
:::

::: position fen="6k1/5pp1/7p/8/8/8/5PPP/R5K1 w - - 0 1" cases="h7"
Le remède : une **[[luft]]**, une case de fuite pour le roi. Ici, le pion h6 donne la case h7 : la dernière rangée n'est plus un piège.
:::

::: coup fen="6k1/pp3ppp/8/8/8/8/1r3PPP/R3R1K1 w - - 0 1" solution="e1e8"
Belle excursion de la tour noire jusqu'en b2. Montre-lui ce qu'elle a laissé derrière elle.
> Indice : c'est une tour qui joue, et elle donne échec.
:::

# Limites

::: position fen="7k/8/5K2/8/4b3/8/8/R7 w - - 0 1" eval="="
Une tour vaut plus qu'un fou, mais **tour contre fou seul**, c'est généralement nulle : le roi défenseur se réfugie dans le bon coin, celui de la couleur opposée à celle du fou. Ici, h8 est noir et le fou va sur les cases blanches : c'est le bon coin. Le fou peut le plus souvent s'interposer contre les échecs, et les tentatives de mat finissent en [[pat]]. Dans le coin de la couleur du fou, au contraire, il existe des mats : c'est le mauvais coin. Avoir « la [[qualite|qualité]] » de plus ne suffit pas toujours.
:::

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" cases="a1,h1"
Et au début de la partie, la tour ne sert à rien : elle est enfermée dans son coin. Il faut d'abord sortir les [[piece-mineure|pièces mineures]] et roquer pour qu'elle entre en jeu.
:::

::: qcm reponse="b" fen="7k/8/5K2/8/4b3/8/8/R7 w - - 0 1"
Que vaut cette finale tour contre fou ?
- [a] Gagnante pour les Blancs, qui ont une tour
- [b] Généralement nulle
- [c] Gagnante pour les Noirs, dont le fou est actif
> Sans pions, tour contre fou est le plus souvent une [[nulle]].
:::

# Évaluation

::: qcm reponse="c"
Combien vaut une tour ?
- [a] 3
- [b] 9
- [c] 5
> Plus qu'un fou ou un cavalier (3), moins qu'une dame (9).
:::

::: qcm reponse="a"
Où placer une tour pour soutenir un pion passé ?
- [a] Derrière le pion
- [b] Devant le pion
- [c] À côté du pion
> Derrière lui, elle le pousse et contrôle de plus en plus de cases.
:::

::: qcm reponse="b"
Qu'est-ce qu'une luft ?
- [a] Une tour installée sur la 7ᵉ rangée, chez l'adversaire
- [b] Une case de fuite pour le roi
- [c] Une colonne ouverte
> Elle évite le mat du couloir.
:::

::: qcm reponse="c"
Pourquoi la 7ᵉ rangée est-elle si forte pour une tour ?
- [a] Parce qu'on y fait une dame
- [b] Parce qu'elle y est protégée
- [c] Elle attaque les pions et enferme le roi
> Les pions de la 7ᵉ ne se protègent pas entre eux de côté.
:::

::: qcm reponse="a"
Comment se déplaçait la tour dans le shatranj ?
- [a] Comme aujourd'hui
- [b] De deux cases seulement
- [c] En diagonale
> Le rukh avait déjà le déplacement moderne ; c'était la pièce la plus forte.
:::

::: coup fen="1k6/ppp5/8/8/8/8/PPP5/1K5R w - - 0 1" solution="h1h8"
Mat en 1.
:::

::: coup fen="3q4/8/8/3k4/8/8/PPP5/1K5R w - - 0 1" solution="h1d1"
Gagne la dame.
:::

::: coup fen="1k5r/ppp5/8/8/8/8/PPP5/1K6 b - - 0 1" solution="h8h1"
Les Noirs matent en 1.
:::

# À retenir

::: position fen="r5k1/pp3ppp/2p5/8/8/2P5/PP3PPP/3R2K1 w - - 0 1" cases="d1,d2,d3,d4,d5,d6,d7,d8"
**La tour vit sur les [[colonne-ouverte|colonnes ouvertes]].** Sur une colonne fermée, elle bute sur son propre pion. La méthode : **occuper** la colonne ouverte, **doubler** les tours si on la conteste, puis **entrer** dans le camp adverse.
:::

::: position fen="6k1/1R3ppp/8/8/8/8/5PPP/6K1 w - - 0 1" cases="b7,c7,d7,e7,f7,g7,h7"
**La 7ᵉ rangée.** Une tour qui y entre attaque les pions encore sur leur case de départ : côte à côte, ils ne se protègent pas, un pion ne protégeant qu'en diagonale vers l'avant. Elle enferme aussi le roi sur la dernière rangée.
:::

::: position fen="6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1" cases="g8,f7,g7,h7" fleches="a1a8" eval="+-"
**Le [[mat-du-couloir|mat du couloir]].** Le roi g8 est enfermé par ses propres pions : **Ta8** est mat. Le remède : créer à l'avance une case de fuite, en poussant un pion devant le roi.
:::

::: position fen="6k1/5ppp/8/1P6/8/8/5PPP/1R4K1 w - - 0 1" cases="b1,b5" eval="+-"
**La tour derrière le pion passé.** Derrière lui, chaque pas du pion lui donne une case de plus sur la colonne ; devant lui, chaque pas lui en retire une. Contre un pion passé adverse, même règle : la tour se place derrière lui pour le freiner.
:::

# Bonus

::: coup fen="6k1/R4ppp/8/8/8/8/5PPP/1R4K1 w - - 0 1" solution="b1b8|a7a8"
Mat en 1.
:::

::: coup fen="r5k1/5ppp/8/8/4K3/8/8/4Q3 b - - 0 1" solution="a8e8"
Les Noirs gagnent la dame.
:::

::: coup fen="6k1/pp3ppp/8/8/8/8/1r3PPP/R3R1K1 w - - 0 1" solution="e1e8"
Mat en 1.
:::

::: coup fen="6k1/1R3ppp/8/8/8/8/5PPP/6K1 w - - 0 1" solution="b7b8"
Mat en 1.
:::

::: coup fen="6k1/1R3ppp/8/8/8/8/1r3PPP/6K1 w - - 0 1" solution="b7b2"
Gagne une tour.
:::

::: coup fen="4q3/8/8/4k3/8/8/5PPP/R5K1 w - - 0 1" solution="a1e1"
Enfilade.
:::

::: qcm reponse="b"
Que veut dire « doubler les tours » ?
- [a] Avoir deux tours de plus que l'adversaire après des échanges
- [b] Mettre ses deux tours sur une même colonne
- [c] Échanger les deux tours
> Doublées sur une colonne ouverte, elles exercent une pression énorme.
:::

::: qcm reponse="a"
Qu'est-ce qu'une colonne semi-ouverte ?
- [a] Une colonne où il ne reste que des pions adverses
- [b] Une colonne à moitié vide
- [c] Une colonne au centre
> On y attaque le pion adverse avec sa tour.
:::

::: qcm reponse="c"
Comment « relie »-t-on ses tours ?
- [a] En les échangeant
- [b] En les mettant tout de suite sur la 7ᵉ rangée, par les colonnes a et h
- [c] En développant les pièces et en roquant
> Une fois reliées, elles se protègent mutuellement.
:::

::: qcm reponse="b" fen="6k1/5pp1/7p/8/8/8/5PPP/R5K1 w - - 0 1"
Ta8+ est-il mat ici ?
- [a] Oui
- [b] Non, le roi fuit en h7
- [c] Non, le roi fuit en f8
> Le pion h6 a créé une luft.
:::

::: qcm reponse="a"
Qu'appelle-t-on « gagner la qualité » ?
- [a] Gagner une tour contre une pièce mineure
- [b] Gagner un pion
- [c] Promouvoir un pion en tour plutôt qu'en dame
> Tour (5) contre pièce mineure (3) : un gain de 2.
:::

::: qcm reponse="c"
Quelle règle de finale est attribuée à Tarrasch ?
- [a] Le roi doit rester au bord
- [b] Il faut toujours échanger les tours
- [c] Les tours se placent derrière les pions passés
> Derrière le pion, qu'il soit à soi ou à l'adversaire.
:::
