---
id: n1-roi
titre: Le roi
ordre: 6
---
# Histoire

Le roi, *shah* en persan, est au cœur du jeu depuis le [[chaturanga]] : c'est lui qu'on attaque, et c'est son sort qui décide de la partie. Son déplacement, une case dans toutes les directions, n'a pas changé depuis l'Inde ancienne.

::: position fen="4k3/8/8/8/8/8/8/R3K2R w KQ - 0 1" cases="e1,g1,c1"
Au Moyen Âge, en Europe, on lui accorde pourtant un privilège : un **saut** à son premier coup, de deux cases (ou en L, selon les régions). C'est l'ancêtre du [[roque]], qui prend sa forme actuelle entre le XVIᵉ et le XVIIᵉ siècle.
:::

::: qcm reponse="c"
Quel est l'ancêtre du roque ?
- [a] Le double pas du pion
- [b] La promotion
- [c] Le saut du roi à son premier coup
> Le roi médiéval pouvait sauter à son premier coup ; le roque en est la forme codifiée.
:::

# Théorie

Le roi n'a pas de valeur en points : le perdre, c'est perdre la partie. Il change pourtant de rôle au cours d'une partie.

::: position fen="r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7" cases="g1,f2,g2,h2"
**En ouverture et en [[milieu-de-partie|milieu de partie]], il se cache.** Le roque le met à l'abri derrière ses pions, et relie les tours. Un roi resté au centre quand les colonnes s'ouvrent est une cible.
:::

::: position fen="8/8/3k4/8/8/3K4/3P4/8 w - - 0 1" cases="d3,d4,e4,c4" eval="+-"
**En [[finale]], il attaque.** Quand les dames ont disparu, le danger de mat est faible : le roi devient une pièce forte, qui vaut environ 4 points. Ici, le roi blanc doit passer **devant** son pion pour l'escorter.
:::

::: position fen="4k3/8/4K3/4P3/8/8/8/8 b - - 0 1" cases="e6,e8"
**L'[[opposition]].** Deux rois ne peuvent jamais être côte à côte. Quand ils se font face avec une case entre eux, celui qui **n'a pas** le trait garde l'opposition : l'autre doit céder le passage. C'est la clé des finales de pions.
:::

::: qcm reponse="b"
Quel est le rôle du roi en finale ?
- [a] Rester caché dans un coin
- [b] Devenir actif et soutenir ses pions
- [c] Aucun, il ne peut plus bouger
> Sans dames, le danger de mat diminue et le roi devient une pièce d'attaque.
:::

# Démonstration

::: position fen="4k3/8/4K3/4P3/8/8/8/8 w - - 0 1" fleches="e6d6" eval="+-"
Roi et pion contre roi. Les Blancs jouent **Rd6** (ou Rf6) : le roi blanc contrôle d7 et e7, et le pion avancera jusqu'à la promotion. Ici, c'est le roi noir qui a l'opposition, mais peu importe : un roi sur la 6ᵉ rangée, devant son pion, gagne toujours (sauf avec un pion de la colonne *a* ou *h*).
:::

::: position fen="4k3/8/4K3/4P3/8/8/8/8 b - - 0 1" eval="+-"
Si ce sont les Noirs qui ont le trait, ils doivent céder : après …Rd8 ou …Rf8, le roi blanc avance de côté et le pion passe. Les Blancs ont l'opposition.
:::

::: position fen="8/8/8/8/4k3/8/4PK2/8 b - - 0 1" fleches="e4f4" eval="="
En défense, l'opposition sauve la partie. Ici, les Noirs jouent **…Rf4!** et se placent face au roi blanc : le pion ne passera pas.
:::

::: coup fen="4k3/8/4K3/4P3/8/8/8/8 w - - 0 1" solution="e6d6|e6f6"
Gagne la partie : quel coup de roi ?
:::

# Exercices

::: coup fen="8/8/8/8/4k3/8/4PK2/8 b - - 0 1" solution="e4f4"
Tu as les Noirs. Trouve le seul coup qui annule.
> Indice : face au roi blanc.
:::

::: coup fen="8/8/3k4/8/8/3K4/3P4/8 w - - 0 1" solution="d3d4|d3e4|d3c4"
Gagne : place ton roi au bon endroit.
> Indice : le roi devant son pion.
:::

::: coup fen="8/5k2/8/8/P7/8/8/7K b - - 0 1" solution="f7e8|f7e7|f7e6"
Tu as les Noirs. Rattrape le pion blanc.
> Indice : entre dans le carré du pion.
:::

::: coup fen="r3k2r/ppp1bppp/8/8/8/8/PPP1QPPP/4R1K1 w kq - 0 1" solution="e2e7"
Le roi noir n'a pas roqué. Punis-le.
:::

::: qcm reponse="a"
Deux rois peuvent-ils se trouver sur des cases voisines ?
- [a] Non, jamais
- [b] Oui, si aucun n'est en échec
- [c] Oui, en finale
> Chaque roi contrôle les cases qui l'entourent : l'autre ne peut pas y entrer.
:::

::: coup fen="4k3/8/4K3/4P3/8/8/8/8 w - - 0 1" solution="e6d6|e6f6"
Gagne : ton roi est sur la 6ᵉ rangée, devant son pion.
:::

# Pièges

::: position fen="r3k2r/ppp1bppp/8/8/8/8/PPP1QPPP/4R1K1 w kq - 0 1" cases="e8,e7" fleches="e2e7"
Le piège du **roi au centre** : les Noirs ont tardé à roquer, la colonne *e* s'est ouverte, et **Dxe7** est mat. Règle simple : **roque tôt**, avant que les colonnes centrales s'ouvrent.
:::

::: position fen="6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1" cases="g8,f7,g7,h7"
Mais un roi trop enfermé est aussi en danger : c'est le [[mat-du-couloir|mat du couloir]]. Un roi en sécurité a besoin d'un abri **et** d'une case de fuite.
:::

::: coup fen="r3k2r/ppp1bppp/8/8/8/8/PPP1QPPP/4R1K1 w kq - 0 1" solution="e2e7"
Mat en 1.
:::

# Limites

::: position fen="8/8/8/3k4/8/3K4/8/8 w - - 0 1" eval="="
Le roi a ses limites : il ne peut **jamais** s'approcher à côté du roi adverse. Deux rois seuls ne peuvent rien l'un contre l'autre : c'est nulle.
:::

::: position fen="8/4k3/8/4K3/4P3/8/8/8 w - - 0 1" eval="="
Et il ne peut pas tout faire seul : ici, le roi noir tient l'opposition devant le pion. Malgré le pion de plus, c'est nulle. En finale, chaque temps compte.
:::

::: qcm reponse="b" fen="8/8/8/3k4/8/3K4/8/8 w - - 0 1"
Le roi blanc peut-il aller en d4 ?
- [a] Oui
- [b] Non : d4 touche le roi noir
- [c] Oui, s'il ne donne pas échec
> Un roi ne peut jamais se placer à côté de l'autre roi.
:::

# Évaluation

::: qcm reponse="c"
Qu'est-ce que l'opposition ?
- [a] Deux rois en échec en même temps
- [b] Deux rois sur la même diagonale
- [c] Deux rois face à face, une case entre eux
> Celui qui n'a pas le trait garde l'opposition.
:::

::: qcm reponse="a"
Quand faut-il roquer ?
- [a] Tôt, avant que les colonnes centrales s'ouvrent
- [b] Le plus tard possible
- [c] Seulement en finale
> Un roi au centre devient une cible dès que les lignes s'ouvrent.
:::

::: qcm reponse="b"
Combien vaut à peu près un roi actif en finale ?
- [a] 1 point
- [b] Environ 4 points
- [c] 9 points
> En finale, le roi est une pièce forte, à peu près comme une pièce mineure.
:::

::: qcm reponse="c"
Dans une finale roi et pion contre roi, où doit aller le roi qui attaque ?
- [a] Derrière son pion
- [b] Loin du pion
- [c] Devant son pion
> Devant le pion, il lui ouvre le chemin.
:::

::: qcm reponse="a"
Qu'est-ce qui rend un roi roqué vulnérable au mat du couloir ?
- [a] L'absence de case de fuite
- [b] Le roque lui-même
- [c] La présence d'une tour à côté
> Il faut parfois créer une [[luft]] (h3 ou h6).
:::

::: coup fen="8/8/8/8/3k4/8/2KP4/8 b - - 0 1" solution="d4c4"
Les Noirs annulent.
:::

::: coup fen="8/8/4k3/8/8/4K3/4P3/8 w - - 0 1" solution="e3e4|e3d4|e3f4"
Gagne.
:::

::: coup fen="3k4/8/3K4/3P4/8/8/8/8 w - - 0 1" solution="d6e6|d6c6"
Gagne.
:::

# Bonus

::: coup fen="8/5k2/8/8/P7/8/8/7K b - - 0 1" solution="f7e8|f7e7|f7e6"
Les Noirs rattrapent le pion.
:::

::: coup fen="r3k2r/ppp1bppp/8/8/8/8/PPP1QPPP/4R1K1 w kq - 0 1" solution="e2e7"
Mat en 1.
:::

::: coup fen="8/8/8/8/4k3/8/4PK2/8 b - - 0 1" solution="e4f4"
Le seul coup qui annule.
:::

::: coup fen="8/8/3k4/8/8/3K4/3P4/8 w - - 0 1" solution="d3d4|d3e4|d3c4"
Le roi devant le pion.
:::

::: coup fen="4k3/8/4K3/4P3/8/8/8/8 w - - 0 1" solution="e6d6|e6f6"
Le roi sur la 6ᵉ rangée gagne.
:::

::: coup fen="3k4/8/4K3/8/8/8/8/7R w - - 0 1" solution="h1c1 d8e8 c1c8"
Mate en deux coups avec le roi et la tour.
:::

::: qcm reponse="b" fen="4k3/8/4K3/4P3/8/8/8/8 b - - 0 1"
Les Noirs ont le trait. Qui a l'opposition ?
- [a] Les Noirs
- [b] Les Blancs
- [c] Personne : il faut que les rois soient sur une diagonale
> Celui qui n'a pas le trait garde l'opposition : ici, les Blancs.
:::

::: qcm reponse="a"
Que pouvait faire le roi au Moyen Âge, à son premier coup ?
- [a] Sauter de deux cases
- [b] Se déplacer comme une dame
- [c] Rien de spécial
> Ce saut est l'ancêtre du roque.
:::

::: qcm reponse="c" fen="8/4k3/8/4K3/4P3/8/8/8 w - - 0 1"
Pourquoi cette position est-elle nulle ?
- [a] Parce que le pion est bloqué par un pion
- [b] Parce que les Blancs ont trop de matériel
- [c] Parce que le roi noir tient l'opposition devant le pion
> Le roi blanc ne peut pas passer : il manque un temps.
:::

::: qcm reponse="b"
Que doit avoir un roi pour être en sécurité ?
- [a] Une dame à côté de lui
- [b] Un abri de pions et une case de fuite
- [c] Le plus de pièces possible autour de lui
> L'abri protège des attaques, la case de fuite du mat du couloir.
:::

::: qcm reponse="a"
Le déplacement du roi a-t-il changé depuis le chaturanga ?
- [a] Non, toujours une case dans toutes les directions
- [b] Oui, il allait plus loin
- [c] Oui, il sautait comme le cavalier
> Son pas est le même ; seuls le saut médiéval, puis le roque, lui ont ajouté un coup spécial.
:::

::: qcm reponse="c"
Où doit se placer le roi qui défend une finale roi et pion contre roi ?
- [a] S'éloigner du pion
- [b] Attaquer le pion par derrière
- [c] Se placer devant le pion, en opposition
> Devant le pion, en opposition, le défenseur tient la nulle.
:::
