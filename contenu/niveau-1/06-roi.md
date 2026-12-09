---
id: n1-roi
titre: Le roi
ordre: 6
---
# Histoire

Le roi, *shah* en persan, règne au cœur du jeu depuis le [[chaturanga]] : c'est lui que toute l'armée adverse vise, et c'est son sort qui décide de la partie. Son pas, une case dans toutes les directions, n'a pas changé depuis l'Inde ancienne. Le roi ne court pas : il se protège, jusqu'à la finale où il entre enfin dans la bataille.

::: position fen="4k3/8/8/8/8/8/8/R3K2R w KQ - 0 1" cases="e1,g1,c1"
Au Moyen Âge, en Europe, on lui accorde pourtant un privilège : un **saut** à son premier coup, de deux cases (ou en L, selon les régions). Ce saut royal est l'ancêtre du [[roque]], qui prend sa forme actuelle entre le XVIᵉ et le XVIIᵉ siècle.
:::

::: qcm reponse="c"
Quel est l'ancêtre du roque ?
- [a] Le double pas du pion, ajouté à la même époque
- [b] La promotion
- [c] Le saut du roi à son premier coup
> Le roi médiéval pouvait sauter à son premier coup ; le roque en est la forme codifiée.
:::

# Théorie

Le roi n'a pas de valeur en points : le perdre, c'est perdre la partie. Il mène pourtant deux vies au cours d'une partie : souverain caché tant que l'orage gronde, il se fait soldat quand le calme revient.

::: position fen="r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7" cases="g1,f2,g2,h2"
**En [[ouverture]] et en [[milieu-de-partie|milieu de partie]], il se cache.** Tant que les dames et beaucoup de pièces sont là, chaque ligne ouverte vers le roi peut mener au mat. Le roque le met à l'abri derrière trois pions (f2, g2, h2), loin du [[centre]] où les [[colonne|colonnes]] s'ouvrent en premier, et relie les tours. Un roi resté au centre quand les colonnes s'ouvrent est une cible.
:::

::: position fen="8/8/3k4/8/8/3K4/3P4/8 w - - 0 1" cases="c4,d4,e4" eval="+-"
**En [[finale]], il attaque.** Quand les dames ont disparu, il n'y a presque plus de danger de mat. Le roi devient alors une pièce forte : il contrôle 8 cases, protège ses pions, attaque ceux de l'adversaire. On l'estime à environ 4 points. Un roi qui reste caché en finale, c'est une pièce en moins.
:::

::: position fen="4k3/8/4K3/4P3/8/8/8/8 b - - 0 1" cases="e6,e7,e8,d7,f7"
**L'[[opposition]] : quoi.** Deux rois ne peuvent jamais être côte à côte, car chacun serait en [[échec]]. Quand ils se font face sur une colonne, **une case entre eux**, cette case (ici e7) est interdite aux deux, et les cases d7 et f7 aussi : chacune touche les deux rois.

**Pourquoi c'est décisif.** Celui qui a le trait ne peut pas avancer : toutes les cases vers l'autre roi sont interdites. Aux échecs, on ne peut pas passer son tour : il doit **reculer ou s'écarter**, et l'autre roi passe. Pour une fois, avoir le trait est un fardeau. Celui qui **n'a pas** le trait garde donc l'opposition. Ici, les Noirs ont le trait : les Blancs ont l'opposition.

**Comment la prendre.** Place ton roi face à l'autre, une case entre eux, **au moment où c'est à l'adversaire de jouer**.
:::

::: qcm reponse="b"
Quel est le rôle du roi en finale ?
- [a] Rester caché dans un coin jusqu'à la fin de la partie
- [b] Devenir actif et soutenir ses pions
- [c] Aucun, il ne peut plus bouger
> Sans dames, le danger de mat diminue et le roi devient une pièce d'attaque.
:::

# Démonstration

Roi et pion contre roi : c'est la finale la plus fréquente de toutes, et tout se joue avec l'opposition et les **cases clés**.

::: position fen="8/8/3k4/8/8/3K4/3P4/8 w - - 0 1" cases="c4,d4,e4" eval="+-"
**Les cases clés.** Pour un pion qui n'a pas encore passé la moitié de l'échiquier, les cases clés sont les **trois cases situées deux [[rangee|rangées]] devant lui**. Pour le pion d2 : c4, d4 et e4.

**La règle.** Si le roi qui attaque atteint une case clé, il gagne, quel que soit le trait. Ici, les Blancs jouent **Rd4**, **Rc4** ou **Re4** et gagnent. La méthode : le roi passe **devant** son pion, le pion suit derrière lui.
:::

::: position fen="4k3/8/4K3/4P3/8/8/8/8 w - - 0 1" fleches="e6d6" cases="d6,e6,f6" eval="+-"
**Quand le pion est sur la 5ᵉ rangée**, les cases clés sont les trois cases de la 6ᵉ rangée devant lui : d6, e6 et f6. Le roi blanc est déjà en e6 : les Blancs gagnent, même si ici c'est le roi noir qui a l'opposition.

Après **Rd6** (ou Rf6), le roi blanc contrôle d7 et e7 : le pion avance en e6, en e7, et le roi le protège jusqu'à e8.
:::

::: position fen="4k3/8/4K3/4P3/8/8/8/8 b - - 0 1" eval="+-"
Si ce sont les Noirs qui ont le trait, c'est encore plus simple : ils doivent céder. Après …Rd8, le roi blanc va en f7 ; après …Rf8, en d7. Le roi contrôle alors e8, et le pion passe.
:::

::: position fen="8/8/8/8/4k3/8/4PK2/8 b - - 0 1" fleches="e4f4" cases="d4,e4,f4" eval="="
**En défense.** Le défenseur fait l'inverse : il **empêche le roi adverse d'atteindre une case clé**. Les cases clés du pion e2 sont d4, e4 et f4 : le roi noir en occupe déjà une. Ici, **…Rf4!** se place face au roi blanc et prend l'opposition : le roi blanc ne peut plus avancer.

La méthode du défenseur : rester **devant** le pion ; quand le pion avance, reculer **tout droit** devant lui ; quand le roi adverse s'approche, reprendre l'opposition. Le pion arrive alors en 7ᵉ rangée sans pouvoir passer : c'est nulle (ou [[pat]]).
:::

::: position fen="7k/8/6K1/7P/8/8/8/8 w - - 0 1" cases="h8" eval="="
**L'exception : le pion de tour.** Avec un pion sur la colonne *a* ou *h*, il n'y a pas de case sur le côté pour que le roi attaquant contourne. Si le roi défenseur atteint le coin devant le pion, c'est nulle, même avec le roi attaquant tout près. Le coin, si inhospitalier d'ordinaire, devient ici un refuge.
:::

::: coup fen="4k3/8/4K3/4P3/8/8/8/8 w - - 0 1" solution="e6d6|e6f6"
Gagne la partie : quel coup de roi ?
> Indice : le roi doit contrôler la case devant le pion.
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
Le roi noir a oublié de roquer. Rappelle-lui pourquoi c'était une bonne idée.
> Indice : c'est ta dame qui joue, et elle prend en donnant échec.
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
> Indice : c'est ton roi qui joue : un coup calme, sans prise ni échec.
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
> Indice : c'est ta dame qui joue, et elle prend en donnant échec.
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
- [c] Deux rois face à face
> Celui qui n'a pas le trait garde l'opposition.
:::

::: qcm reponse="a"
Quand faut-il roquer ?
- [a] Tôt, avant l'ouverture du centre
- [b] Le plus tard possible, pour garder le choix du côté
- [c] Seulement en finale
> Un roi au centre devient une cible dès que les lignes s'ouvrent.
:::

::: qcm reponse="b"
Combien vaut à peu près un roi actif en finale ?
- [a] 1 point
- [b] Environ 4 points
- [c] 9 points
> En finale, le roi est une pièce forte, à peu près comme une [[pièce mineure]].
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

# À retenir

::: position fen="r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 b - - 2 6" cases="g1,f2,g2,h2"
**En ouverture et en [[milieu-de-partie|milieu de partie]], le roi se cache.** Tant que les dames sont là, chaque ligne ouverte vers lui peut mener au mat. Le roque l'abrite derrière trois pions, loin du centre où les colonnes s'ouvrent en premier.
:::

::: position fen="8/8/3k4/8/8/3K4/3P4/8 w - - 0 1" cases="c4,d4,e4" eval="+-"
**En [[finale]], il attaque, et vise les cases clés.** Sans les dames, le mat devient rare : le roi est une pièce forte, environ 4 points. Pour un pion qui n'a pas passé la moitié de l'échiquier, les cases clés sont les trois cases deux rangées devant lui : ici c4, d4, e4. Si le roi y arrive, il gagne, quel que soit le trait.
:::

::: position fen="4k3/8/4K3/4P3/8/8/8/8 b - - 0 1" cases="e6,e7,e8,d7,f7"
**L'[[opposition]].** Les rois face à face, une case entre eux : celui qui a le trait ne peut pas avancer et doit reculer ou s'écarter, car on ne peut pas passer son tour. Ici, les Noirs ont le trait : les Blancs ont l'opposition, et leur roi va passer.
:::

::: position fen="8/8/8/8/4k3/8/4PK2/8 b - - 0 1" fleches="e4f4" cases="d4,e4,f4" eval="="
**En défense : barrer les cases clés.** Le défenseur reste devant le pion, recule tout droit quand il avance, et reprend l'opposition quand le roi adverse s'approche. Ici, **…Rf4!** se met face au roi blanc : nulle.
:::

::: position fen="7k/8/6K1/7P/8/8/8/8 w - - 0 1" cases="h8" eval="="
**L'exception : le pion de tour.** Sur la colonne *a* ou *h*, le roi attaquant n'a pas de place sur le côté pour contourner. Si le défenseur atteint le coin devant le pion, c'est nulle.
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
- [c] Le roi noir tient l'opposition
> Le roi blanc ne peut pas passer : il manque un [[temps]].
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
- [a] Non, toujours une seule case
- [b] Oui, il allait plus loin
- [c] Oui, il se déplaçait comme la dame d'aujourd'hui
> Son pas est le même ; seuls le saut médiéval, puis le roque, lui ont ajouté un coup spécial.
:::

::: qcm reponse="c"
Où doit se placer le roi qui défend une finale roi et pion contre roi ?
- [a] S'éloigner du pion
- [b] Attaquer le pion par derrière, pour le prendre avant qu'il n'avance
- [c] Se placer devant le pion, en opposition
> Devant le pion, en opposition, le défenseur tient la [[nulle]].
:::
