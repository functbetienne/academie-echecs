---
id: n0-mats-elementaires
titre: Les mats élémentaires
ordre: 5
---
# Histoire

Dans le [[shatranj]], la dame n'existait pas encore : son ancêtre, le conseiller, avançait d'une case en [[diagonale]]. Avec des pièces si lentes, mater était une longue affaire. Les joueurs arabes connaissaient aussi une autre voie vers la victoire : prendre toutes les pièces adverses et laisser le roi seul, **dépouillé**.

::: position fen="4k3/8/4K3/8/8/8/8/7Q w - - 0 1" eval="+-"
Aujourd'hui, la règle est plus exigeante : il faut **mater**. Avec une dame ou une tour, c'est toujours possible contre un roi seul, à condition de connaître la méthode. Ces mats sont le premier savoir que les joueurs se transmettent depuis des siècles : à ton tour de le recevoir.
:::

::: qcm reponse="a"
Dans le shatranj, comment pouvait-on gagner sans mater ?
- [a] En prenant toutes les pièces sauf le roi
- [b] En amenant son roi au centre, à côté du roi adverse
- [c] En promouvant trois pions
> C'était la règle du « roi dépouillé ». Aujourd'hui, seuls le mat, l'abandon ou le temps écoulé à la pendule donnent la victoire.
:::

# Théorie

Une idée unique, simple comme toutes les idées redoutables, guide tous les mats élémentaires : **enfermer le roi adverse dans une boîte**, puis **rétrécir la boîte** jusqu'au bord de l'échiquier, où il ne lui reste plus de cases.

::: position fen="4k3/8/8/8/8/8/R7/1R4K1 w - - 0 1" fleches="a2a7,b1b8"
**Deux tours : l'[[escalier]].** Une tour **coupe** une [[rangée]] : le roi ne peut plus la franchir. L'autre tour donne [[échec]] sur la rangée suivante : le roi doit reculer. Puis la première tour passe devant et donne échec à son tour, et ainsi de suite, marche après marche. Ici, **Ta7** enferme le roi sur la 8ᵉ rangée, puis **Tb8** est mat. Le roi n'a même pas besoin d'aider.

Un piège : si le roi adverse s'approche d'une tour, éloigne-la à l'autre bout de sa rangée avant de continuer.
:::

::: position fen="8/8/8/4k3/2Q5/8/8/4K3 b - - 0 1" cases="e5,f5,g5,h5,d6,f6,g6,h6,d7,e7,g7,h7,d8,e8,f8,h8" eval="+-"
**Dame et roi.** La dame c4 trace une boîte : le roi noir ne peut ni descendre sous la 5ᵉ rangée ni passer à gauche de la [[colonne]] *d*.

**La méthode : suivre le roi à un saut de cavalier.** À chaque coup du roi noir, place la dame à un saut de cavalier de lui (comme c4 face à e5). Pourquoi cette distance : la dame n'est pas à côté du roi, il ne peut donc pas la prendre ; elle ne donne pas échec, un échec ne ferait que le laisser courir ; et elle lui retire le plus de cases possible. La boîte rétrécit à chaque coup, jusqu'au bord.
:::

::: position fen="6k1/8/5Q2/8/8/8/8/4K3 b - - 0 1" cases="g8,h7" eval="+-"
**Au bord, arrête-toi.** La dame f6, à un saut de cavalier, ne laisse plus au roi noir qu'un aller-retour entre g8 et h7. Ne serre plus : une case de moins, et ce serait [[pat]] : la victoire te glisserait entre les doigts au moment de la saisir. Laisse la dame en place et fais venir ton roi.
:::

::: position fen="4k3/8/4K3/8/8/8/8/7Q w - - 0 1" fleches="h1h8" eval="+-"
Quand le roi adverse est au bord, on amène **son propre roi** en face de lui. Ici, le roi e6 garde les cases d7, e7 et f7 : **Dh8** ou **Da8** est mat. La dame seule ne peut pas mater : il faut que le roi protège les cases de fuite, ou la dame elle-même.
:::

::: position fen="3k4/8/4K3/8/8/8/8/7R w - - 0 1" eval="+-"
**Tour et roi.** Plus difficile : la tour, si fière sur les lignes ouvertes, ne contrôle pas assez de cases à elle seule. On l'aide avec le roi, en cherchant l'[[opposition]] : les deux rois face à face, une case entre eux. Les trois cases devant le roi adverse sont alors gardées par ton roi, et la tour donne échec sur la rangée : le roi adverse doit reculer d'une rangée. Au bord, il ne peut plus reculer : c'est mat. La démonstration montre la méthode pas à pas.
:::

::: qcm reponse="b"
Quelle est l'idée commune à tous les mats élémentaires ?
- [a] Donner échec à chaque coup, pour ne jamais laisser respirer le roi
- [b] Enfermer le roi dans une boîte qui rétrécit
- [c] Échanger toutes les pièces
> Les échecs inutiles laissent le roi fuir ; la boîte, elle, le pousse au bord.
:::

# Démonstration

::: position fen="8/8/8/4k3/R7/8/8/4K3 b - - 0 1" cases="a4,b4,c4,d4,e4,f4,g4,h4" eval="+-"
**Tour et roi, pas à pas. 1. Couper.** La tour se place sur une rangée, loin du roi adverse : ici la 4ᵉ. Le roi noir ne peut plus descendre : il est enfermé dans les rangées 5 à 8.
:::

::: position fen="8/8/4k3/R7/4K3/8/8/8 w - - 0 1" fleches="a5a6" eval="+-"
**2. Approcher le roi, 3. pousser.** La tour a coupé la 5ᵉ rangée, et le roi blanc est monté jusqu'en e4. Les rois sont face à face : le roi blanc garde d5, e5 et f5. **Ta6+!** Le roi noir ne peut pas descendre : il doit reculer sur la 7ᵉ rangée. On recommence ensuite : approcher, attendre l'opposition, pousser, jusqu'à la 8ᵉ rangée.
:::

::: position fen="3k4/8/4K3/8/8/8/8/7R w - - 0 1" fleches="h1c1"
Les rois ne sont pas encore face à face. Un **coup d'attente**, discret mais décisif, résout le problème : **Tc1** coupe la colonne *c*. Le roi noir n'a plus qu'une case : e8.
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
> Indice : c'est ta dame qui joue, et elle donne échec.
:::

::: coup fen="5k2/8/5K2/8/8/8/8/1Q6 w - - 0 1" solution="b1b8"
Mat en 1.
> Indice : c'est ta dame qui joue, et elle donne échec.
:::

::: coup fen="1r4k1/r7/8/8/8/8/8/4K3 b - - 0 1" solution="b8b2 e1d1 a7a1|a7a2 e1f1 b8b1"
Tu as les Noirs. Mate en deux coups avec tes tours.
> Indice : c'est une tour qui joue : un coup calme, sans prise ni échec.
:::

::: coup fen="4k3/8/3K4/8/8/8/8/R7 w - - 0 1" solution="a1f1 e8d8 f1f8"
Mate en deux coups avec la tour.
> Indice : un coup d'attente qui coupe une colonne force l'opposition.
:::

::: coup fen="k7/8/K7/8/8/8/8/7R w - - 0 1" solution="h1h8"
Mat en 1.
> Indice : c'est ta tour qui joue, et elle donne échec.
:::

# Pièges

::: position fen="7k/8/5K2/6Q1/8/8/8/8 w - - 0 1" fleches="g5g6"
Le piège de la dame : le **pat**. Ici, **Dg6??** semble serrer le roi… mais le roi noir n'est pas en échec et n'a plus aucune case. Nulle !
:::

::: position fen="7k/8/5KQ1/8/8/8/8/8 b - - 0 1" eval="="
Le résultat : pat. Retiens le réflexe : **quand le roi adverse n'a plus qu'une ou deux cases, vérifie qu'il lui reste un coup, ou mate-le tout de suite.**
:::

::: coup fen="7k/8/5K2/6Q1/8/8/8/8 w - - 0 1" solution="g5g7"
Mate le roi noir en un coup, sans le pater.
> Indice : c'est ta dame qui joue, et elle donne échec.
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
- [a] Une dame seule
- [b] Une tour
- [c] Un cavalier
> Un cavalier seul (ou un fou seul) ne suffit pas : la partie est nulle.
:::

# Évaluation

::: qcm reponse="a"
Pourquoi la dame se place-t-elle à un saut de cavalier du roi adverse ?
- [a] Pour le serrer sans être prise
- [b] Pour lui donner échec
- [c] Pour le laisser revenir au centre et l'y attendre
> À un saut de cavalier, elle lui retire un maximum de cases sans être à sa portée.
:::

::: qcm reponse="b"
Dans le mat tour et roi, que cherche-t-on avec son roi ?
- [a] À rester loin pour ne pas gêner
- [b] L'opposition : les rois face à face
- [c] À protéger la tour en permanence, pour qu'elle ne soit jamais prise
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

::: coup fen="7r/8/8/8/8/4k3/8/3K4 b - - 0 1" solution="h8c8 d1e1 c8c1"
Mate en deux coups.
:::

::: coup fen="7k/8/6K1/8/8/8/8/1Q6 w - - 0 1" solution="b1b8"
Mat en 1.
:::

::: coup fen="3k4/8/3K4/8/8/8/8/6Q1 w - - 0 1" solution="g1g8"
Mat en 1.
:::

# À retenir

::: position fen="4k3/8/8/8/8/8/R7/1R4K1 w - - 0 1" fleches="a2a7,b1b8" eval="+-"
**Enfermer le roi dans une boîte, puis la rétrécir jusqu'au bord.** Avec deux tours, c'est l'[[escalier]] : une tour coupe une rangée, l'autre donne échec sur la suivante, et elles passent devant à tour de rôle. Ici, **Ta7** puis **Tb8** mat.
:::

::: position fen="8/8/8/4k3/2Q5/8/8/4K3 b - - 0 1" cases="e5,f5,g5,h5,d6,f6,g6,h6,d7,e7,g7,h7,d8,e8,f8,h8" eval="+-"
**Dame et roi : suis le roi à un saut de cavalier.** À cette distance, il ne peut pas prendre la dame, elle ne donne pas échec (un échec le laisserait courir), et elle lui retire le plus de cases. La boîte rétrécit à chaque coup.
:::

::: position fen="6k1/8/5Q2/8/8/8/8/4K3 b - - 0 1" cases="g8,h7" eval="+-"
**Au bord, arrête de serrer : attention au [[pat]].** Il ne reste au roi noir que g8 et h7 ; une case de moins, et il n'aurait plus aucun coup. Laisse la dame en place et fais venir ton roi.
:::

::: position fen="4k3/8/4K3/8/8/8/8/7Q w - - 0 1" fleches="h1h8" eval="+-"
**Le roi finit le travail.** Seule, la dame ne mate pas : il faut que ton roi garde les cases de fuite. Ici, le roi e6 tient d7, e7 et f7 : **Dh8** est mat.
:::

::: position fen="8/8/4k3/R7/4K3/8/8/8 w - - 0 1" fleches="a5a6" eval="+-"
**Tour et roi : couper, approcher, pousser.** La tour coupe une rangée, ton roi vient face au roi adverse (l'[[opposition]]), puis la tour donne échec : il doit reculer d'une rangée. Ici, **Ta6+**. Au bord, il ne peut plus reculer : c'est mat.
:::

# Bonus

::: reperage mode="cliquer" nombre="12" camp="noirs" coordonnees="non"
Révision de l'échiquier : vu des Noirs et sans coordonnées, trouve chaque case.
:::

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
