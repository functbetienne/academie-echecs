---
id: n3-pion-passe
titre: Le pion passé au milieu de partie
ordre: 17
---
# Histoire

Il y a dans chaque légende un héros que rien n'arrête : ni les murailles, ni les gardes, ni les promesses. Il avance, et plus il avance, plus il grandit. Aux échecs, ce héros est le [[pion-passe|pion passé]] : aucun pion adverse ne peut plus lui barrer la route, et au bout du chemin l'attend une couronne de dame. Tu l'as rencontré dans les finales. Ici, il marche au milieu des pièces, et toute la partie tourne autour de lui.

::: position fen="r1bq1rk1/pp3ppp/3n1b2/2pPp3/2P5/2N5/PP2BPPP/R1BQ1RK1 w - - 0 12" cases="d5,d6"
**Aron Nimzowitsch** prêtait au pion passé une véritable envie d'avancer. Sa réponse, dans *Mon système* : le [[blocus]]. Poser une pièce juste devant le pion, sur la case qu'il veut atteindre, pour qu'il ne bouge plus. Et le meilleur bloqueur, selon lui, est le cavalier, qui garde toute son activité. Ici, une position d'école : le pion blanc d5 est passé, et le cavalier noir d6 se tient en travers de sa route.
:::

::: position fen="3r2k1/pp3ppp/3n4/2pPp3/2P5/8/PP2BPPP/3R2K1 w - - 0 1" cases="d1,d5" fleches="d1d5"
Avant lui, **Siegbert Tarrasch** avait donné l'autre moitié de la leçon. On lui attribue une règle que tous les joueurs apprennent : la place des tours est **derrière** les pions passés, les siens comme ceux de l'adversaire. Ici, la tour d1 pousse son pion par derrière. Deux maîtres, deux conseils : l'un pour faire avancer le héros, l'autre pour l'arrêter. Ils ne s'aimaient guère ; leurs leçons, elles, s'entendent parfaitement.
:::

::: qcm reponse="b"
Quelle pièce Nimzowitsch jugeait-il la meilleure pour bloquer un pion passé ?
- [a] La dame, parce qu'elle est la plus forte et qu'elle tient toutes les cases autour
- [b] Le cavalier
- [c] Le roi
:::

# Théorie

::: position fen="r1bq1rk1/pp3ppp/3n1b2/2pPp3/2P5/2N5/PP2BPPP/R1BQ1RK1 w - - 0 12" cases="d5,c4" eval="="
**Quoi.** Un pion passé, c'est un pion qu'aucun pion adverse ne peut plus arrêter : aucun pion ennemi devant lui, ni sur sa colonne, ni sur les deux colonnes voisines. Ici, le pion blanc d5 : il n'y a aucun pion noir en c6, c7, d6, d7, e6 ou e7. Les pions noirs c5 et e5 sont à sa hauteur, pas devant lui : ils ne peuvent plus le prendre. En plus, le pion c4 le protège : c'est un [[pion-passe-protege|pion passé protégé]], qu'aucune pièce ne peut prendre sans y laisser des plumes. Les Noirs ont posé leur cavalier en d6, juste devant lui. Le matériel est égal, et Stockfish juge la position égale : le blocus tient.
:::

::: position fen="8/pp3ppp/3k4/2pPp3/2P5/3K4/PP3PPP/8 w - - 0 1" cases="d5,d6" eval="+-"
**Pourquoi il est fort : chaque échange le grandit.** Retire toutes les pièces de la position précédente : il reste une [[finale]] de pions, matériel égal. Le roi noir est obligé de rester devant le pion d5, sinon il file à dame. Le roi blanc, lui, est libre : il ira manger les pions noirs de l'autre côté. Stockfish juge les Blancs gagnants. Au milieu de partie, le pion passé immobilise une pièce ; en finale, il immobilise le roi.
:::

::: position fen="3r2k1/pp3ppp/3n4/2pPp3/2P5/8/PP2BPPP/3R2K1 w - - 0 1" cases="d6" fleches="d1d5"
**Comment le jouer.**
1. **Soutiens-le par derrière** : une tour derrière le pion passé gagne des cases à chaque pas qu'il fait. Une tour devant lui, au contraire, lui barre la route.
2. **Attaque le bloqueur**, ou échange-le : tant que le cavalier d6 tient sa case, le pion ne bouge pas. Une pièce qui peut l'attaquer vaut de l'or.
3. **Pousse au bon moment** : quand la case devant le pion est assez contrôlée, ou quand l'avance gagne un temps.
4. **Échange les pièces** : comme on vient de le voir, chaque échange rapproche une finale où le pion décide.
:::

::: position fen="r1bq1rk1/pp2bppp/2n5/2p5/2PpP3/3N1B2/PP3PPP/R1BQ1RK1 b - - 0 12" cases="d4,d3" eval="="
**Comment le combattre.** Change de camp : ici, c'est le pion noir d4 qui est passé et protégé, et ce sont les Blancs qui doivent l'arrêter. Le cavalier d3 bloque la case devant lui. Il y est parfait : de d3, il attaque c5 et vise b4, e5 et f4 ; aucun pion noir ne peut le chasser, puisque le pion c5 ne peut plus aller en c4 et qu'il n'y a plus de pion e noir. Un cavalier bloqueur reste actif ; une dame ou une tour à sa place deviendraient passives. **Quand ça ne marche pas** : un bloqueur solide arrête tout. Tant que le cavalier d3 tient, le pion d4 n'est qu'un pion de plus à garder, et Stockfish juge la position égale.
:::

::: qcm reponse="a" fen="r1bq1rk1/pp3ppp/3n1b2/2pPp3/2P5/2N5/PP2BPPP/R1BQ1RK1 w - - 0 12"
Pourquoi le pion d5 est-il un pion passé protégé ?
- [a] Aucun pion noir ne peut plus l'arrêter, et le pion c4 le protège
- [b] Parce que le cavalier d6 le protège
- [c] Parce qu'il est sur une colonne ouverte, sans aucune pièce devant lui ni derrière
> Passé : aucun pion noir devant lui, sur sa colonne ou les colonnes voisines. Protégé : un pion de son camp le défend.
:::

# Démonstration

::: ligne fen="2r1r1k1/pp3ppp/3P4/8/8/8/PP3PPP/3R1RK1 w - - 0 1" coups="d6d7 h7h6 d7c8q e8c8"
**Le pion qui fourchette.** Les Blancs ont un pion de plus : leur pion passé d6, soutenu par la tour d1, derrière lui comme le veut la règle de Tarrasch. Regarde ce qu'il fait quand il avance.
- Le pion avance en d7 et attaque à la fois les tours c8 et e8. Aucune tour noire ne peut le prendre : il n'est ni sur leur colonne ni sur leur rangée. La tour d1 le protégera si une tour vient en d8.
- Les Noirs ne peuvent sauver les deux tours. Ils donnent de l'air à leur roi.
- Le pion prend la tour c8 et devient dame.
- La tour e8 reprend la nouvelle dame. Bilan : un pion contre une tour.
:::

::: position fen="2r3k1/pp3pp1/7p/8/8/8/PP3PPP/3R1RK1 w - - 0 3" cases="d1,f1" eval="+-"
**Le bilan.** Les Blancs ont deux tours contre une, et Stockfish les juge gagnants. Le pion passé n'a pas eu besoin d'aller jusqu'au bout : la menace de promotion, avec la tour derrière lui, a suffi.
:::

::: qcm reponse="c" fen="2r3k1/pp3pp1/7p/8/8/8/PP3PPP/3R1RK1 w - - 0 3"
Pourquoi les Noirs n'ont-ils pas pu sauver leurs deux tours ?
- [a] Parce que leur roi était en échec et devait d'abord se mettre à l'abri
- [b] Parce que la tour blanche d1 attaquait déjà la tour e8 depuis le début
- [c] Le pion d7 attaquait les deux, et aucune ne pouvait le prendre
> Un pion qui attaque deux pièces à la fois fait une fourchette. La tour d1, derrière lui, l'a poussé jusque-là.
:::

# Exercices

::: coup fen="r1bqnrk1/pp3ppp/5b2/2pPp3/2P5/2N5/PP2BPPP/R1BQ1RK1 b - - 1 12" solution="e8d6" moteur="plan"
Tu as les Noirs. Le pion blanc d5 est passé. Installe ton cavalier sur la case de blocus, juste devant lui.
:::

::: coup fen="3r2k1/pp3ppp/3n4/2pPp3/2P5/8/PP2BPPP/5RK1 w - - 0 1" solution="f1d1" moteur="plan"
Place ta tour derrière ton pion passé.
:::

::: coup fen="4r1k1/4Pppp/8/8/8/8/3R1PPP/6K1 w - - 0 1" solution="d2d8"
Ton pion e7 est à un pas de la promotion, mais la tour e8 le bloque. Fais-le passer.
> Indice : une tour qui s'offre, pour détourner la tour e8.
:::

::: qcm reponse="b"
Où Tarrasch conseille-t-il de placer les tours par rapport aux pions passés ?
- [a] Devant eux, pour les protéger des pièces adverses
- [b] Derrière eux
- [c] À côté d'eux, sur la même rangée
> Derrière son propre pion passé, la tour le pousse ; derrière celui de l'adversaire, elle le freine sans se laisser enfermer.
:::

::: qcm reponse="d"
Pourquoi une dame est-elle un mauvais bloqueur ?
- [a] Parce qu'elle ne peut pas se placer devant un pion
- [b] Parce qu'elle est trop lente
- [c] Parce qu'un pion ne peut jamais attaquer une dame
- [d] Elle vaut trop cher : chaque pièce adverse qui l'attaque la chasse avec un temps
> Un cavalier bloqueur se moque d'être attaqué par un fou ou une tour ; une dame doit fuir.
:::

# Pièges

::: position fen="r1b2rk1/pp3ppp/n2q1b2/2pPp3/2P5/2N5/PP2BPPP/R1BQ1RK1 w - - 0 13" cases="d6" fleches="c3e4" eval="+-"
**La dame bloqueuse.** Ici, c'est la dame noire qui s'est posée en d6. Elle bloque le pion, mais elle y est une cible. Le cavalier c3 va en e4 : il attaque à la fois la dame d6 et le fou f6. La dame doit fuir, puis les Blancs poussent f4 contre le pion e5 : le blocus a disparu, et la position noire cède de partout. Stockfish juge les Blancs gagnants. Félicite la dame noire pour son dévouement : un cavalier aurait fait le même travail sans perdre la partie.
:::

::: position fen="2r3k1/pp1r1ppp/3P4/2p1n3/2P5/2N5/PP3PPP/2R1R1K1 b - - 1 22" cases="d3,c1,e1" fleches="e5d3"
**La tour qui quitte son poste.** Les Blancs avaient une tour derrière leur pion passé d6. Ils ont un pion de plus, ce pion d6, et viennent de déplacer cette tour en e1. Non seulement le pion a perdu son soutien, mais la case d3 est maintenant un piège : le cavalier e5 y attaquerait les deux tours blanches à la fois.
:::

::: coup fen="2r3k1/pp1r1ppp/3P4/2p1n3/2P5/2N5/PP3PPP/2R1R1K1 b - - 1 22" solution="e5d3"
Tu as les Noirs. La tour blanche a quitté la colonne d. Gagne du matériel.
> Indice : une fourchette de cavalier.
:::

# Limites

::: position fen="3r2k1/5ppp/3P4/8/8/8/5PPP/3R2K1 w - - 0 1" cases="d6,d8" eval="="
**Un pion de plus ne suffit pas toujours.** Les Blancs ont un pion passé de plus, bien avancé, et leur tour est derrière lui, comme le veut la règle. Mais la tour noire tient la case de promotion, le roi noir est tout près, et Stockfish juge la position égale. La règle de Tarrasch donne la meilleure place à la tour ; elle ne transforme pas un pion en dame par magie.
:::

::: position fen="3r2k1/pp3ppp/8/3n4/3P4/4B3/PP4PP/2R3K1 w - - 0 1" cases="d4,d5" eval="="
**Le pion passé isolé.** Le pion blanc d4 est passé, mais il est [[pion-isole|isolé]] : aucun pion ne peut le protéger. Le cavalier d5 le bloque, et la tour d8 se tient prête derrière lui. Il ne menace plus rien et doit être défendu : ici, le fou e3 s'en charge. Stockfish juge la position égale. Un pion passé bloqué et isolé est moins un héros qu'une charge.
:::

::: qcm reponse="a"
Un pion passé est-il toujours un avantage ?
- [a] Non : bloqué et isolé, il peut devenir une faiblesse à défendre
- [b] Oui, il gagne toujours la partie
- [c] Oui, mais seulement s'il est sur la colonne a ou h
> Sa force dépend de son soutien et du bloqueur en face de lui.
:::

# Évaluation

::: coup fen="8/pp3ppp/8/PPPk4/8/3K4/6PP/8 w - - 0 1" solution="c5c6"
Finale de pions, matériel égal. Crée un pion passé qui ira à dame avant tout le monde.
> Indice : une [[percee|percée]]. Si un pion noir prend, pousse le pion voisin.
:::

::: coup fen="3r2k1/pp1r1ppp/3P4/2p5/2P1N3/8/PP3PPP/3R2K1 b - - 0 24" solution="f7f5"
Tu as les Noirs. Le pion passé d6 n'est défendu que par le cavalier e4 et la tour d1. Gagne-le.
> Indice : chasse son défenseur avec un pion.
:::

::: coup fen="2r3k1/5ppp/pP6/8/8/8/5PPP/4R1K1 w - - 0 1" solution="b6b7"
Matériel égal. Ton pion b6 est passé. Trouve le coup qui gagne.
> Indice : ensuite, ta tour rejoindra la huitième rangée par la colonne c.
:::

::: coup fen="3r1nk1/pp1b2pp/2p5/3pP3/3P4/3B1N2/PP4PP/5RK1 b - - 0 20" solution="f8e6" moteur="plan"
Tu as les Noirs. Le pion blanc e5 est passé, protégé par d4. Bloque-le avec ton cavalier.
:::

::: qcm reponse="c"
Le pion blanc d5 est passé et protégé. Quelle case les Noirs doivent-ils tenir en priorité ?
- [a] d7, pour défendre la case de promotion de loin
- [b] c4, pour attaquer le pion qui le protège
- [c] d6, juste devant lui
> La case de blocus est celle qui se trouve juste devant le pion : c'est là qu'on l'arrête.
:::

::: qcm reponse="b"
Pourquoi les échanges de pièces favorisent-ils souvent le camp qui a un pion passé ?
- [a] Parce que le pion passé devient plus rapide
- [b] Il reste moins de pièces pour le bloquer, et en finale le roi adverse doit s'en occuper seul
- [c] Parce que l'adversaire perd le droit de roquer
> En finale, un pion passé protégé immobilise le roi adverse, pendant que l'autre roi va manger ailleurs.
:::

::: qcm reponse="d"
Qu'appelle-t-on la règle de Tarrasch ?
- [a] Les pions passés doivent toujours être poussés au plus vite
- [b] Le roi doit bloquer les pions passés
- [c] Les cavaliers doivent se placer derrière les pions passés
- [d] Les tours se placent derrière les pions passés
> Derrière son propre pion, la tour le soutient de plus en plus à mesure qu'il avance.
:::

::: qcm reponse="a"
Un cavalier noir bloque un pion passé blanc en d6. Les Blancs peuvent-ils le chasser avec un pion ?
- [a] Seulement avec un pion c ou e qui pourrait venir en c5 ou en e5
- [b] Oui, avec le pion d5 lui-même
- [c] Oui, toujours avec le pion h
> Un pion attaque en diagonale vers l'avant : contre d6, il faut un pion en c5 ou en e5. Le pion d5, bloqué, n'attaque pas la case devant lui.
:::

# À retenir

::: position fen="r1bq1rk1/pp3ppp/3n1b2/2pPp3/2P5/2N5/PP2BPPP/R1BQ1RK1 w - - 0 12" cases="d5,d6"
**Le pion passé.** Aucun pion adverse ne peut plus l'arrêter. Protégé par un pion, il ne peut être pris par aucune pièce sans perte. Il immobilise la pièce qui le bloque.
:::

::: position fen="8/pp3ppp/3k4/2pPp3/2P5/3K4/PP3PPP/8 w - - 0 1" cases="d5"
**Les échanges le grandissent.** En finale, le pion passé immobilise le roi adverse : l'autre roi est libre d'aller gagner ailleurs.
:::

::: position fen="3r2k1/pp3ppp/3n4/2pPp3/2P5/8/PP2BPPP/3R2K1 w - - 0 1" fleches="d1d5"
**Pour le pousser.** La tour se place derrière lui (règle de Tarrasch) ; on attaque ou on échange le bloqueur, et on pousse quand la case devant est contrôlée.
:::

::: position fen="r1bq1rk1/pp2bppp/2n5/2p5/2PpP3/3N1B2/PP3PPP/R1BQ1RK1 b - - 0 12" cases="d3"
**Pour l'arrêter.** Le blocus : une pièce juste devant lui, de préférence un cavalier, qui reste actif et qu'aucun pion ne peut chasser.
:::

# Bonus

::: coup fen="3r2k1/3P1pp1/7p/8/8/6P1/5P1P/2R3K1 w - - 0 1" solution="c1c8"
Ton pion d7 est bloqué par la tour d8. Fais-le passer.
> Indice : la tour c8 s'offre ; si la tour d8 la prend, le pion prend à son tour.
:::

::: coup fen="r1b2rk1/pp3ppp/n2q1b2/2pPp3/2P5/2N5/PP2BPPP/R1BQ1RK1 w - - 0 13" solution="c3e4" moteur="plan"
La dame noire bloque ton pion passé. Attaque-la avec ton cavalier, en visant aussi le fou f6.
:::

::: coup fen="1r4k1/5ppp/p7/1P6/8/8/5PPP/4R1K1 w - - 0 1" solution="b5a6"
Matériel égal. Crée un pion passé que la tour noire ne pourra pas arrêter.
> Indice : prends en a6.
:::

::: coup fen="8/pp3ppp/8/PPPk4/8/8/3K2PP/8 w - - 0 1" solution="c5c6"
Finale de pions, matériel égal. Fais naître un pion passé par une [[percee|percée]].
:::

::: coup fen="2r3k1/1p3ppp/8/3P4/8/8/1P3PPP/4R1K1 w - - 0 1" solution="e1d1" moteur="plan"
Tu as un pion passé de plus. Place ta tour derrière lui.
:::

::: coup fen="r1bqnrk1/pp3ppp/5b2/2pPp3/2P5/2N5/PP2BPPP/R1BQ1RK1 w - - 1 12" solution="c1e3" moteur="plan"
Les Noirs vont bloquer ton pion avec …Cd6. Développe ton fou c1 en e3, d'où il attaque le pion c5.
:::

::: qcm reponse="c"
Qu'est-ce qu'un pion passé protégé ?
- [a] Un pion passé qui a déjà atteint la septième rangée
- [b] Un pion passé défendu par une tour placée derrière lui
- [c] Un pion passé défendu par un pion de son camp
> Le pion c4 qui protège d5 en est l'exemple : aucune pièce ne peut prendre d5 sans perte.
:::

::: qcm reponse="a"
Quelle est la case de blocus d'un pion blanc passé en d5 ?
- [a] d6
- [b] d4
- [c] d8, la case de promotion
> La case juste devant le pion : c'est là que le bloqueur l'arrête.
:::

::: qcm reponse="b"
Dans *Mon système*, quelle idée Nimzowitsch associe-t-il au pion passé ?
- [a] La percée
- [b] Le blocus
- [c] Le fianchetto
> Bloquer le pion passé, de préférence avec un cavalier.
:::

::: qcm reponse="d"
Pourquoi la tour devant son propre pion passé est-elle mal placée ?
- [a] Parce qu'elle peut être prise par le pion
- [b] Parce qu'une tour ne peut jamais protéger un pion
- [c] Parce qu'elle doit rester sur la première rangée
- [d] Elle lui barre la route, et elle perd des cases à chaque pas du pion
> Derrière, la tour gagne des cases ; devant, elle en perd et gêne son pion.
:::

::: qcm reponse="c"
Les Blancs ont un pion passé en d5, bloqué par un cavalier en d6. Que cherchent-ils ?
- [a] À échanger leur pion passé contre un autre pion
- [b] À mettre leur dame derrière le cavalier noir
- [c] À attaquer ou échanger le cavalier bloqueur
> Sans bloqueur, le pion avance ; c'est donc le bloqueur qu'il faut viser.
:::

::: qcm reponse="b"
Un pion passé isolé et bloqué, au milieu de partie, c'est :
- [a] Toujours un avantage décisif
- [b] Parfois une faiblesse, qu'il faut défendre avec des pièces
- [c] Un pion qui ne peut jamais être pris
> Sans pion pour le protéger, il occupe des défenseurs ; bloqué, il ne menace plus rien.
:::
