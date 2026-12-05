---
titre: Examen de passage — Fondations
---
Cet examen valide tout le niveau 0 : l'échiquier, les déplacements, les règles spéciales, l'échec et le mat, les mats élémentaires. Il faut 80 % de bonnes réponses du premier coup, sans indice.

::: qcm reponse="b"
Comment pose-t-on l'échiquier ?
- [a] Case foncée dans le coin droit de chaque joueur
- [b] Case claire dans le coin droit de chaque joueur
- [c] Peu importe
> « Blanche à droite » : h1 pour les Blancs, a8 pour les Noirs.
:::

::: qcm reponse="a" fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" cases="f3"
Quelle est la case surlignée ?
- [a] f3
- [b] c3
- [c] f6
> Colonne *f*, rangée *3*.
:::

::: qcm reponse="c"
Que désigne la lettre dans « e4 » ?
- [a] La rangée
- [b] La diagonale
- [c] La colonne
> La lettre donne la colonne, le chiffre la rangée.
:::

::: qcm reponse="a"
Où sont les rois au début de la partie ?
- [a] e1 et e8
- [b] d1 et d8
- [c] e1 et d8
> Les rois se font face sur la colonne *e*.
:::

::: qcm reponse="b" fen="k7/8/8/8/3B4/8/8/7K w - - 0 1"
Combien de cases ce fou contrôle-t-il ?
- [a] 7
- [b] 13
- [c] 14
> Au centre, ses deux diagonales lui donnent 13 cases.
:::

::: qcm reponse="c"
Que signifie « Cxf7 » ?
- [a] Un pion de la colonne c prend en f7
- [b] Un cavalier va en f7 sans prendre
- [c] Un cavalier prend en f7
> C pour cavalier, x pour la prise.
:::

::: qcm reponse="a" fen="k7/8/8/4n3/4P3/8/8/7K w - - 0 1"
Le pion e4 peut-il prendre le cavalier e5 ?
- [a] Non, un pion prend en diagonale
- [b] Oui, il est juste devant lui
> Le pion est bloqué : il ne prend qu'en diagonale, vers l'avant.
:::

::: coup fen="3q2k1/5p1p/6p1/8/8/8/5PPP/3R2K1 w - - 0 1" solution="d1d8"
Gagne la dame noire.
:::

::: qcm reponse="b" fen="4k3/8/8/3pP3/8/8/8/4K3 w - - 0 3"
Les Noirs ont joué d7-d5 il y a deux coups. Le pion e5 peut-il le prendre en passant ?
- [a] Oui
- [b] Non, c'est trop tard
> La prise en passant se joue juste après le double pas, ou jamais.
:::

::: qcm reponse="c" fen="6k1/8/8/8/2b5/8/8/R3K2R w KQ - 0 1"
Quel roque est permis aux Blancs ?
- [a] Les deux
- [b] Seulement le petit roque
- [c] Seulement le grand roque
> Le fou c4 contrôle f1 : le roi ne peut pas le traverser.
:::

::: coup fen="8/7k/8/3pP3/8/8/8/4K3 w - d6 0 1" solution="e5d6"
Les Noirs viennent de jouer d7-d5. Gagne la partie.
:::

::: coup fen="8/2q1P3/5k2/8/7P/7K/8/8 w - - 0 1" solution="e7e8n"
Trouve la promotion qui gagne.
:::

::: qcm reponse="a" fen="7k/5Q2/6K1/8/8/8/8/8 b - - 0 1"
Les Noirs ont le trait. Quelle est la situation ?
- [a] Pat : nulle
- [b] Échec et mat
- [c] Les Noirs peuvent jouer Rg8
> Le roi n'est pas en échec et toutes ses cases sont attaquées : pat.
:::

::: qcm reponse="b"
Combien vaut une dame ?
- [a] 5
- [b] 9
- [c] 12
> Pion 1, cavalier et fou 3, tour 5, dame 9.
:::

::: coup fen="6k1/5ppp/8/8/8/8/4BPPP/1r4K1 w - - 0 1" solution="e2f1"
Pare l'échec sans perdre de pièce.
:::

::: coup fen="6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1" solution="g5f7"
Mat en 1.
:::

::: coup fen="3r2k1/8/8/8/8/8/5PPP/6K1 b - - 0 1" solution="d8d1"
Les Noirs matent en 1.
:::

::: qcm reponse="c"
Avec quelles pièces seules (plus le roi) peut-on toujours mater un roi seul ?
- [a] Un fou ou un cavalier
- [b] Deux cavaliers
- [c] Une dame ou une tour
> Un fou, un cavalier, ou même deux cavaliers ne suffisent pas à forcer le mat.
:::

::: coup fen="4k3/8/8/8/8/8/R7/1R4K1 w - - 0 1" solution="b1b7 e8d8 a2a8|a2a7 e8f8 b1b8"
Mate en deux coups avec les tours.
:::

::: coup fen="3k4/8/4K3/8/8/8/8/7R w - - 0 1" solution="h1c1 d8e8 c1c8"
Mate en deux coups avec la tour.
:::

::: coup fen="7k/8/5K2/6Q1/8/8/8/8 w - - 0 1" solution="g5g7"
Mat en 1 — sans pater.
:::

::: qcm reponse="a"
Dans le mat tour et roi, pourquoi joue-t-on parfois un coup d'attente ?
- [a] Pour forcer le roi adverse à se mettre en opposition
- [b] Pour gagner du temps à la pendule
- [c] Pour éviter la règle des 50 coups
> Le coup d'attente oblige le roi adverse à céder : les rois se retrouvent face à face et l'échec sur le bord est mat.
:::
