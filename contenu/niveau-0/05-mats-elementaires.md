---
id: n0-mats-elementaires
titre: Les mats élémentaires
ordre: 5
---
# Histoire

Dans le [[shatranj]], la dame n'existait pas : son ancêtre, le conseiller, ne bougeait que d'une case en diagonale. Avec si peu de force, mater un roi seul était souvent impossible. Les joueurs arabes avaient donc une autre règle : celui qui prenait toutes les pièces adverses et laissait le roi **dépouillé** gagnait la partie.

::: position fen="4k3/8/4K3/8/8/8/8/7Q w - - 0 1" eval="+-"
Aujourd'hui, prendre tout ne suffit plus : il faut **mater**. Avec une dame ou une tour, c'est toujours possible contre un roi seul, à condition de connaître la méthode. Ces mats sont les premiers que tout joueur apprend, depuis des siècles.
:::

::: qcm reponse="a"
Dans le shatranj, comment pouvait-on gagner sans mater ?
- [a] En prenant toutes les pièces adverses sauf le roi
- [b] En atteignant le centre avec son roi
- [c] En promouvant trois pions
> C'était la règle du « roi dépouillé ». Aujourd'hui, seul le mat (ou l'abandon) donne la victoire.
:::

# Théorie

Une idée unique guide tous les mats élémentaires : **enfermer le roi adverse dans une boîte**, puis **rétrécir la boîte** jusqu'au bord de l'échiquier, où il ne lui reste plus de cases.

::: position fen="4k3/8/8/8/8/8/R7/1R4K1 w - - 0 1" fleches="a2a7,b1b8"
**Deux tours : l'[[escalier]].** Une tour coupe une rangée, l'autre donne échec sur la rangée suivante, et on recommence. Ici, **Ta7** enferme le roi sur la 8ᵉ rangée, puis **Tb8** est mat. Le roi n'a même pas besoin d'aider.
:::

::: position fen="8/8/8/4k3/2Q5/8/8/4K3 b - - 0 1" cases="d5,e5,f5,g5,h5,d6,e6,f6,g6,h6,d7,e7,f7,g7,h7,d8,e8,f8,g8,h8" eval="+-"
**Dame et roi.** La dame c4 trace une boîte : le roi noir ne peut ni descendre sous la 5ᵉ rangée ni passer à gauche de la colonne *d*. On rétrécit la boîte en restant **à un saut de cavalier** du roi adverse : la dame le serre sans jamais se laisser prendre.
:::

::: position fen="4k3/8/4K3/8/8/8/8/7Q w - - 0 1" fleches="h1h8" eval="+-"
Quand le roi adverse est au bord, on amène **son propre roi** en face de lui. Ici, le roi e6 garde les cases d7, e7 et f7 : **Dh8** ou **Da8** est mat.
:::

::: position fen="3k4/8/4K3/8/8/8/8/7R w - - 0 1" eval="+-"
**Tour et roi.** Plus difficile : la tour seule ne contrôle pas assez de cases. On l'aide avec le roi, en cherchant l'[[opposition]] : les deux rois face à face, une case entre eux. Alors, un échec de la tour sur la rangée du bord est mat.
:::

::: qcm reponse="b"
Quelle est l'idée commune à tous les mats élémentaires ?
- [a] Donner échec à chaque coup
- [b] Enfermer le roi dans une boîte et la rétrécir jusqu'au bord
- [c] Échanger toutes les pièces
> Les échecs inutiles laissent le roi fuir ; la boîte, elle, le pousse au bord.
:::

# Démonstration

::: position fen="3k4/8/4K3/8/8/8/8/7R w - - 0 1" fleches="h1c1"
Les rois ne sont pas encore face à face. Un **coup d'attente** résout le problème : **Tc1** coupe la colonne *c*. Le roi noir n'a plus qu'une case : e8.
:::

::: position fen="4k3/8/4K3/8/8/8/8/2R5 w - - 0 1" fleches="c1c8"
Le roi noir a dû venir en e8, face au roi blanc : c'est l'opposition. **Tc8** est mat.
:::

::: position fen="7k/8/5K2/6Q1/8/8/8/8 w - - 0 1" cases="g7"
Avec la dame, la fin est rapide : **Dg7** est mat, car la dame est protégée par son roi.
:::

::: coup fen="3k4/8/4K3/8/8/8/8/7R w - - 0 1" solution="h1c1 d8e8 c1c8"
À toi : mate en deux coups avec la tour.
> Indice : commence par un coup d'attente qui coupe une colonne.
:::

# Exercices

::: coup fen="4k3/8/8/8/8/8/R7/1R4K1 w - - 0 1" solution="b1b7 e8d8 a2a8|a2a7 e8f8 b1b8"
Mate en deux coups avec l'escalier.
> Indice : une tour coupe la 7ᵉ rangée, l'autre mate sur la 8ᵉ.
:::

::: coup fen="4k3/8/4K3/8/8/8/8/7Q w - - 0 1" solution="h1a8|h1h8"
Mat en 1 avec la dame. (Deux coups matent : trouve-en un.)
:::

::: coup fen="5k2/8/5K2/8/8/8/8/1Q6 w - - 0 1" solution="b1b8"
Mat en 1.
:::

::: coup fen="1r4k1/r7/8/8/8/8/8/4K3 b - - 0 1" solution="b8b2 e1d1 a7a1|a7a2 e1f1 b8b1"
Tu as les Noirs. Mate en deux coups avec tes tours.
:::

::: coup fen="4k3/8/3K4/8/8/8/8/R7 w - - 0 1" solution="a1f1 e8d8 f1f8"
Mate en deux coups avec la tour.
> Indice : un coup d'attente qui coupe une colonne force l'opposition.
:::

::: coup fen="k7/8/K7/8/8/8/8/7R w - - 0 1" solution="h1h8"
Mat en 1.
:::

# Pièges

::: position fen="7k/8/5K2/6Q1/8/8/8/8 w - - 0 1" fleches="g5g6"
Le piège de la dame : le **pat**. Ici, **Dg6??** semble serrer le roi… mais le roi noir n'est pas en échec et n'a plus aucune case. Nulle !
:::

::: position fen="7k/8/5KQ1/8/8/8/8/8 b - - 0 1" eval="="
Le résultat : pat. Retiens le réflexe : **quand le roi adverse n'a plus que une ou deux cases, vérifie qu'il lui reste un coup, ou mate-le tout de suite.**
:::

::: coup fen="7k/8/5K2/6Q1/8/8/8/8 w - - 0 1" solution="g5g7"
Mate le roi noir en un coup, sans le pater.
:::

# Limites

::: position fen="8/8/4k3/8/8/8/8/4KB2 w - - 0 1" eval="="
Toutes les pièces ne matent pas seules. **Roi et fou** contre roi : nulle. **Roi et cavalier** contre roi : nulle aussi.
:::

::: position fen="8/8/4k3/8/8/8/8/4KNN1 w - - 0 1" eval="="
Plus surprenant : **roi et deux cavaliers** ne peuvent pas forcer le mat. Le défenseur échappe toujours, sauf s'il se trompe. Avec deux fous, ou fou et cavalier, le mat est possible, mais ce sont des techniques avancées (niveau 4).
:::

::: qcm reponse="c"
Avec laquelle de ces pièces (plus le roi) ne peut-on pas mater un roi seul ?
- [a] Une dame
- [b] Une tour
- [c] Un cavalier
> Un cavalier seul (ou un fou seul) ne suffit pas : la partie est nulle.
:::

# Évaluation

::: qcm reponse="a"
Pourquoi la dame se place-t-elle à un saut de cavalier du roi adverse ?
- [a] Pour le serrer sans pouvoir être prise
- [b] Pour lui donner échec
- [c] Pour le laisser revenir au centre
> À un saut de cavalier, elle lui retire un maximum de cases sans être à sa portée.
:::

::: qcm reponse="b"
Dans le mat tour et roi, que cherche-t-on avec son roi ?
- [a] À rester loin pour ne pas gêner
- [b] L'opposition : les rois face à face, une case entre eux
- [c] À protéger la tour en permanence
> Avec l'opposition, l'échec de la tour sur le bord devient mat.
:::

::: qcm reponse="c"
Roi et deux cavaliers contre roi seul :
- [a] Le mat se force en quelques coups
- [b] C'est une victoire sur le temps
- [c] Le mat ne peut pas être forcé
> Le défenseur peut toujours éviter le mat.
:::

::: coup fen="4k3/R7/8/8/8/8/8/1R4K1 w - - 0 1" solution="b1b8"
Mat en 1.
:::

::: coup fen="4k3/8/3K4/8/8/8/8/R7 w - - 0 1" solution="a1f1 e8d8 f1f8"
Mate en deux coups.
:::

::: coup fen="7k/8/6K1/8/8/8/8/1Q6 w - - 0 1" solution="b1b8"
Mat en 1.
:::

::: coup fen="3k4/8/3K4/8/8/8/8/6Q1 w - - 0 1" solution="g1g8"
Mat en 1.
:::

# Bonus

::: coup fen="4k3/8/8/8/8/8/R7/1R4K1 w - - 0 1" solution="b1b7 e8d8 a2a8|a2a7 e8f8 b1b8"
Mate en deux coups avec les tours.
:::

::: coup fen="4k3/R7/8/8/8/8/8/1R4K1 w - - 0 1" solution="b1b8"
Mat en 1.
:::

::: coup fen="1r4k1/r7/8/8/8/8/8/4K3 b - - 0 1" solution="b8b2 e1d1 a7a1|a7a2 e1f1 b8b1"
Les Noirs matent en deux coups.
:::

::: coup fen="5k2/8/5K2/8/8/8/8/R7 w - - 0 1" solution="a1a8"
Mat en 1.
:::

::: coup fen="k7/8/K7/8/8/8/8/7R w - - 0 1" solution="h1h8"
Mat en 1.
:::

::: coup fen="3k4/8/4K3/8/8/8/8/7R w - - 0 1" solution="h1c1 d8e8 c1c8"
Mate en deux coups.
:::

::: coup fen="4k3/8/3K4/8/8/8/8/R7 w - - 0 1" solution="a1f1 e8d8 f1f8"
Mate en deux coups.
:::

::: coup fen="5k2/8/5K2/8/8/8/8/1Q6 w - - 0 1" solution="b1b8"
Mat en 1.
:::

::: coup fen="7k/8/6K1/8/8/8/8/1Q6 w - - 0 1" solution="b1b8"
Mat en 1.
:::

::: coup fen="4k3/8/4K3/8/8/8/8/7Q w - - 0 1" solution="h1a8|h1h8"
Mat en 1.
:::

::: coup fen="3k4/8/3K4/8/8/8/8/6Q1 w - - 0 1" solution="g1g8"
Mat en 1.
:::

::: coup fen="7k/8/5K2/6Q1/8/8/8/8 w - - 0 1" solution="g5g7"
Mat en 1 — sans pater.
:::
