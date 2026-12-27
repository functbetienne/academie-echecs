---
id: n3-convertir
titre: Convertir un avantage
ordre: 26
---
# Histoire

Exilé par l'empereur Auguste au bord de la mer Noire, Ovide continue d'écrire. Dans ses *Pontiques*, il glisse une image qui traversera les siècles : *gutta cavat lapidem*, la goutte creuse la pierre. Une goutte ne fait rien ; mille gouttes, toujours au même endroit, et la pierre finit par céder. Bien plus tard, on prolongera le vers d'Ovide : non par la force, mais en tombant souvent.

::: position fen="3r2k1/5pp1/p3p2p/8/P7/1P2P2P/5PP1/2R3K1 w - - 0 1" cases="a4,b3,a6"
Aux échecs, la pierre s'appelle un avantage : un pion de plus, une meilleure structure, un roi plus actif. Personne ne gagne avec un avantage ; on gagne en le **convertissant**, coup après coup, jusqu'à la victoire. Dans cette position d'école, les Blancs ont un pion de plus, à l'aile dame. Il faudra encore beaucoup de gouttes pour qu'il devienne une dame.
:::

::: position fen="6k1/5pp1/p3p2p/8/P7/1P2P2P/5PP1/6K1 w - - 0 1" cases="a4,b3"
**José Raúl Capablanca**, champion du monde de 1921 à 1927, avait la réputation de gagner sans éclat apparent : un petit avantage, une [[simplification]], une finale, et l'adversaire découvrait trop tard qu'il n'y avait plus rien à défendre. Son art tenait moins aux combinaisons qu'à la patience. Ici, les mêmes pions sans les tours : la goutte a déjà bien creusé.
:::

::: qcm reponse="c"
Que veut dire « convertir un avantage » ?
- [a] Échanger toutes ses pièces le plus vite possible, quelle que soit la position
- [b] Calculer une combinaison gagnante dès qu'on a un pion de plus
- [c] Transformer, coup après coup, un avantage en victoire
:::

# Théorie

::: position fen="3r2k1/5pp1/p3p2p/8/P7/1P2P2P/5PP1/2R3K1 w - - 0 1" cases="a4,b3,a6" eval="+-"
**Quoi.** Les Blancs ont un pion de plus : deux pions contre un à l'aile dame (a4 et b3 contre a6), une [[majorite-de-pions|majorité]] qui donnera un [[pion-passe|pion passé]]. À l'aile roi, quatre pions contre quatre. Stockfish juge les Blancs gagnants. Mais un pion de plus ne gagne pas tout seul : la tour noire va chercher du [[contre-jeu]], attaquer les pions blancs, donner des échecs. **Convertir**, c'est empêcher tout cela et mener le pion jusqu'au bout.
:::

::: position fen="6k1/5pp1/p3p2p/8/P7/1P2P2P/5PP1/6K1 w - - 0 1" cases="a4,b3" eval="+-"
**Pourquoi échanger les pièces.** Enlève les tours : il ne reste que les rois et les pions. Le roi noir ne peut pas à la fois arrêter le futur pion passé de l'aile dame et garder ses pions de l'aile roi. Plus il reste de pièces, plus le défenseur a de moyens de créer du contre-jeu ; moins il en reste, plus le pion de plus pèse. C'est la simplification : le camp qui a l'avantage matériel échange les pièces, et garde ses pions.
:::

::: position fen="3r2k1/5pp1/7p/8/1P6/P2p2PP/5P2/2R3K1 w - - 0 1" cases="d3" eval="+-"
**Comment**, en cinq règles :
1. **Supprime d'abord le contre-jeu.** Ici, les Blancs ont un pion de plus, mais le pion noir d3 est passé et avancé. Avant de pousser leurs pions, ils l'arrêtent : Td1 le bloque, ou Rf1 rapproche le roi. Stockfish ne juge les Blancs gagnants qu'avec ces deux coups. D'habitude, une tour se place **derrière** un pion passé, même adverse : c'est la règle de Tarrasch. Mais ici, la place est prise : la tour d8 tient déjà la colonne derrière lui. Il reste à le bloquer par devant. C'est la [[prophylaxie]] au service de la conversion.
2. **Active ton roi.** En finale, le roi devient une pièce d'attaque.
3. **Échange les pièces**, pas les pions.
4. **Crée un pion passé** et pousse-le, soutenu par tes pièces.
5. **Ne te presse pas.** Un coup utile de plus vaut mieux qu'une poussée précipitée.
:::

::: position fen="6k1/5pp1/p3p2p/8/P7/1P2P2P/5PP1/6K1 w - - 0 1" cases="a6,f7,g7,h6"
**Le principe des deux faiblesses.** Une seule faiblesse se défend : on y met une pièce, et elle tient. Deux faiblesses éloignées l'une de l'autre, c'est trop pour un seul défenseur. Ici, le futur pion passé de l'aile dame sera la première faiblesse : le roi noir devra le surveiller. Pendant ce temps, le roi blanc ira chercher la deuxième, les pions noirs de l'aile roi. C'est le [[principe-des-deux-faiblesses|principe des deux faiblesses]] : quand l'adversaire tient bon sur une aile, ouvre un second front sur l'autre.
:::

::: position fen="8/4kp2/6p1/p2b3p/P6P/1P2B1P1/5P2/4K3 w - - 0 1" cases="e3,d5" eval="="
**Quand ça ne marche pas : les fous de couleurs opposées.** Ici aussi, les Blancs ont un pion de plus. Mais le fou blanc va sur les cases noires, le fou noir sur les cases blanches : ce sont des [[fous-de-couleurs-opposees|fous de couleurs opposées]]. Le fou noir se poste sur une case blanche devant les pions blancs, et le fou blanc ne pourra jamais l'en chasser. Stockfish juge la position égale. Avant de simplifier, regarde quelles pièces resteront : certaines finales ne se gagnent pas, même avec un pion de plus.
:::

::: qcm reponse="b"
Tu as un pion de plus. Dans quel ordre travailles-tu, en général ?
- [a] Je pousse mon pion passé tout de suite, quoi que fasse l'adversaire
- [b] J'arrête le contre-jeu, j'active mon roi, puis j'échange les pièces
- [c] J'échange d'abord tous les pions, pour que la position soit plus claire
:::

# Démonstration

::: ligne fen="6k1/5pp1/p3p2p/8/P7/1P2P2P/5PP1/6K1 w - - 0 1" coups="g1f1 h6h5 f1e2 g8f8 e2d3 f8e7 d3c4 e7d6"
**La marche du roi.** Une finale de pions avec un pion de plus. Regarde où va le roi blanc. Avance coup par coup.
- Le roi blanc quitte son coin et marche vers le centre.
- Les Noirs avancent un pion de l'aile roi.
- Le roi continue sa route.
- Le roi noir vient à sa rencontre.
- Le roi blanc arrive en d3.
- Le roi noir suit.
- Le roi blanc s'installe en c4, à côté de ses pions de l'aile dame.
- Le roi noir se place en d6, pour barrer la route. Mais il ne peut plus revenir à temps vers l'aile roi.
:::

::: position fen="8/5pp1/p2kp3/7p/P1K5/1P2P2P/5PP1/8 w - - 0 5" cases="a6,f7,g7" eval="+-"
**Le bilan.** Le roi blanc est actif, le roi noir l'attend. Le plan est simple : b4, puis b5, pour créer un pion passé. Le roi noir devra courir après lui, et le roi blanc ira prendre les pions de l'aile roi. Deux faiblesses, un seul défenseur. Stockfish juge les Blancs gagnants.
:::

::: qcm reponse="a"
Dans cette finale de pions, pourquoi le roi blanc marche-t-il vers le centre ?
- [a] Pour soutenir ses pions et pouvoir aller vers l'une ou l'autre aile
- [b] Pour se mettre à l'abri des échecs
- [c] Parce qu'un roi doit toujours rester au centre, même au milieu de partie, quand les dames sont encore là
:::

# Exercices

::: coup fen="3r2k1/5pp1/7p/8/1P6/P2p2PP/5P2/2R3K1 w - - 0 1" solution="c1d1|g1f1" moteur="plan"
Tu as un pion de plus, mais le pion noir d3 est passé et avancé. Arrête-le d'abord : place ta tour devant lui, ou rapproche ton roi de lui.
> Indice : derrière le pion, la colonne appartient déjà à la tour d8.
:::

::: coup fen="3r2k1/5pp1/p3p2p/8/P7/1P2P2P/5PP1/2R3K1 w - - 0 1" solution="g1f1" moteur="plan"
Tu as un pion de plus. Commence par activer ton roi : approche-le du centre.
:::

::: coup fen="6k1/5pp1/p3p2p/8/P7/1P2P2P/5PP1/6K1 w - - 0 1" solution="b3b4" moteur="plan"
Sans les tours, crée ton pion passé : avance ton pion b d'une case.
:::

::: qcm reponse="c"
Tu as un pion de plus et l'adversaire te propose l'échange des tours. Que fais-tu, en général ?
- [a] Je refuse : il faut garder des pièces pour attaquer le roi adverse
- [b] Je refuse, et j'échange plutôt des pions
- [c] J'accepte, après avoir vérifié que la finale qui reste est gagnante
> Moins il reste de pièces, plus le pion de plus compte ; mais on vérifie toujours la finale.
:::

::: qcm reponse="d"
Qu'est-ce que le principe des deux faiblesses ?
- [a] Il faut avoir deux pions de plus pour gagner
- [b] Il ne faut jamais avoir deux pions faibles dans son propre camp
- [c] On attaque deux fois la même faiblesse, avec deux pièces différentes, pour la gagner
- [d] Une faiblesse se défend ; deux faiblesses éloignées, c'est trop pour le défenseur
> Quand l'adversaire tient sur une aile, on ouvre un second front sur l'autre.
:::

# Pièges

::: position fen="3r2k1/5pp1/7p/8/1P6/P2p2PP/5P2/2R3K1 w - - 0 1" fleches="c1c3" cases="d2,d1"
**Attaquer le pion passé… de côté.** Les Blancs veulent se débarrasser du pion d3. La tour c1 peut l'attaquer de côté, en c3. C'est tentant : le pion semble perdu. Mais une tour qui attaque un pion de côté ne l'empêche pas d'avancer.
:::

::: position fen="3r2k1/5pp1/7p/8/1P6/P1Rp2PP/5P2/6K1 b - - 1 1" depart="3r2k1/5pp1/7p/8/1P6/P2p2PP/5P2/2R3K1 w - - 0 1" avant="c1c3" suite="d3d2 c3c1 d2c1q" eval="-+"
**Ce qui se passe.** Les Blancs ont joué Tc3. Le pion avance en d2 et menace d'aller à dame. La case devant lui est d1, et la tour c3 ne peut plus l'atteindre en un coup. Td3 la placerait derrière le pion, où la tour d8 la prendrait. Et après Tc1, le pion prend la tour et devient dame d'un seul coup : …dxc1=D+. Stockfish juge les Noirs gagnants. Félicite la tour c3 : elle a attaqué le pion avec beaucoup d'énergie, juste du mauvais côté.
:::

::: coup fen="3r2k1/5pp1/7p/8/1P6/P1Rp2PP/5P2/6K1 b - - 1 1" solution="d3d2"
Tu as les Noirs. La tour blanche attaque ton pion d3 de côté. Gagne.
> Indice : le pion passé doit avancer.
:::

# Limites

::: position fen="8/4kp2/6p1/p2b3p/P6P/1P2B1P1/5P2/4K3 w - - 0 1" cases="b3,d5" eval="="
**Un pion de plus ne suffit pas toujours.** Reprends la finale de fous de couleurs opposées. Le pion b3 voudrait avancer, mais le fou noir garde les cases blanches devant lui, et le roi noir viendra l'aider. Les deux camps ont quatre ou cinq pions, et pourtant rien ne passe. Le bon moment pour éviter cette finale, c'était avant l'échange qui l'a créée.
:::

::: position fen="3r2k1/5pp1/p3p2p/8/P7/1P2P2P/5PP1/2R3K1 w - - 0 1" cases="a4,b3"
**Ne te presse pas, mais n'attends pas non plus.** « Ne pas se presser » veut dire jouer les coups utiles d'abord : arrêter le contre-jeu, activer le roi, améliorer la tour. Ce n'est pas jouer des coups pour rien. Chaque coup doit rapprocher la victoire, même d'un pas : la goutte tombe toujours au même endroit.
:::

::: qcm reponse="a"
Tu as un pion de plus, mais il ne reste que des fous de couleurs opposées. Que dit le plus souvent la théorie ?
- [a] La finale est souvent nulle : le fou adverse bloque les pions sur les cases de sa couleur
- [b] La finale est toujours gagnée avec un pion de plus, quelles que soient les pièces qui restent
- [c] Le camp qui a le pion de plus doit échanger les fous
> Avec des fous de couleurs opposées, un pion de plus ne suffit souvent pas.
:::

# Évaluation

::: coup fen="8/8/p2k2p1/1p3p1p/1P3P1P/P3K1P1/8/8 w - - 3 3" solution="e3d4"
Les pions sont égaux et les rois aussi actifs l'un que l'autre, mais c'est toi qui as le trait. Fais-en un avantage : trouve le seul coup qui gagne.
> Indice : ton roi doit entrer avant celui de l'adversaire.
:::

::: coup fen="5k2/5pp1/p3p3/7p/PP6/4P1PP/r4P2/1R2K3 w - - 3 6" solution="b4b5"
Tu as un pion de plus à l'aile dame. Trouve le coup qui crée ton pion passé.
> Indice : deux pions contre un, et c'est le pion b qui avance.
:::

::: coup fen="8/R7/p2kp2p/6p1/P7/4P2P/1r1K1PP1/8 w - - 4 9" solution="d2e1"
Tu as un pion de plus, et la tour noire te donne échec. Sors de l'échec sans offrir de contre-jeu.
> Indice : regarde quel pion la tour noire attaque si ton roi s'éloigne.
:::

::: coup fen="8/p5pk/4p2p/5p2/1PQ5/4P2P/P4PP1/q5K1 w - - 1 5" solution="g1h2"
Finale de dames, avec un pion de plus. La dame noire te donne échec. Sors-en sans rien abandonner.
> Indice : ta dame garde un pion ; ne la déplace pas.
:::

::: qcm reponse="b"
Dans la première finale de pions de cette évaluation, pourquoi Rd4 est-il le seul coup gagnant ?
- [a] Parce qu'il menace de mat
- [b] Parce que le roi blanc entre dans le camp noir avant que le roi noir ne puisse l'en empêcher
- [c] Parce qu'il protège le pion b4, qui était attaqué
- [d] Parce qu'il prépare la poussée g4
> En finale de pions, le roi qui entre le premier chez l'adversaire gagne souvent ses pions.
:::

::: qcm reponse="c"
Un pion passé adverse est très avancé, et une tour de son camp le soutient déjà par derrière. Ta tour peut l'attaquer de côté ou se placer devant lui. Que choisis-tu, en général ?
- [a] De côté : la tour y est plus active et elle attaque le pion tout de suite
- [b] Aucun des deux : je pousse mes propres pions
- [c] Devant lui : la tour le bloque et il ne peut plus avancer
> Attaqué de côté, le pion passé avance ; bloqué par devant, il est arrêté. Quand la place derrière lui est libre, c'est en général la meilleure : c'est la règle de Tarrasch.
:::

::: qcm reponse="a"
Tu as un pion de plus en finale de tours. Laquelle de ces idées va **contre** la conversion ?
- [a] Échanger tes pions un par un contre ceux de l'adversaire
- [b] Rapprocher ton roi du centre
- [c] Créer un pion passé avec ta majorité
- [d] Empêcher les pions passés adverses d'avancer
> Chaque échange de pions rapproche une finale où il n'en reste plus assez pour gagner.
:::

::: qcm reponse="d"
Avant d'échanger les dernières pièces pour aller en finale de pions, que dois-tu vérifier ?
- [a] Que ton roi est encore roqué
- [b] Que tu as gardé ta dame
- [c] Rien : une finale de pions avec un pion de plus est toujours gagnée, quoi qu'il arrive
- [d] Que la finale de pions qui reste est bien gagnante, en comptant les coups des rois
> Une finale de pions ne pardonne rien : on la calcule avant d'y entrer.
:::

# À retenir

::: position fen="3r2k1/5pp1/p3p2p/8/P7/1P2P2P/5PP1/2R3K1 w - - 0 1" cases="a4,b3"
**Convertir.** Un avantage ne gagne pas tout seul : on le transforme, coup après coup, en victoire.
:::

::: position fen="6k1/5pp1/p3p2p/8/P7/1P2P2P/5PP1/6K1 w - - 0 1" cases="a4,b3"
**Simplifier.** Avec du matériel en plus, échange les pièces, pas les pions : le défenseur perd ses moyens de contre-jeu, et le roi devient une pièce d'attaque. Puis crée une deuxième faiblesse.
:::

::: position fen="3r2k1/5pp1/7p/8/1P6/P2p2PP/5P2/2R3K1 w - - 0 1" cases="d3"
**D'abord le contre-jeu.** Avant de pousser tes pions, arrête ceux de l'adversaire. Si ta tour ne peut pas passer derrière un pion passé, bloque-le par devant ; ne l'attaque pas de côté.
:::

::: position fen="8/4kp2/6p1/p2b3p/P6P/1P2B1P1/5P2/4K3 w - - 0 1" cases="e3,d5"
**La limite.** Avec des fous de couleurs opposées, un pion de plus ne suffit souvent pas : regarde quelles pièces resteront avant de simplifier.
:::

# Bonus

::: coup fen="3r2k1/5pp1/p3p2p/8/P7/1P2P2P/5PP1/2R3K1 w - - 0 1" solution="b3b4" moteur="plan"
Tu as un pion de plus. Mets ta majorité en marche : avance ton pion b d'une case.
:::

::: coup fen="6k1/5pp1/p3p2p/8/P7/1P2P2P/5PP1/6K1 w - - 0 1" solution="g1f1" moteur="plan"
Finale de pions. Commence par activer ton roi : approche-le du centre.
:::

::: coup fen="3r2k1/5pp1/7p/8/1P6/P2p2PP/5PK1/2R5 w - - 0 1" solution="c1d1|g2f3" moteur="plan"
Ton roi est en g2, le pion noir d3 est passé. Arrête-le : bloque-le avec ta tour, ou rapproche ton roi en f3.
:::

::: coup fen="5k2/5pp1/4p3/1p5p/P7/4P1PP/r4P2/1R2K3 w - - 0 7" solution="a4b5"
Les Noirs viennent de prendre en b5. Reprends de façon à garder un pion passé, soutenu par ta tour.
> Indice : reprends avec un pion, pas avec la tour.
:::

::: coup fen="8/8/p1k3p1/1p3p1p/1P1K1P1P/P5P1/8/8 w - - 5 4" solution="d4e5"
Ton roi est entré en d4. Continue : trouve le seul coup qui gagne.
> Indice : les pions noirs de l'aile roi n'ont plus de défenseur.
:::

::: coup fen="8/p5pk/7p/1P6/2Q2p2/6KP/Pq3PP1/8 w - - 0 9" solution="g3f3"
Finale de dames, avec un pion de plus. Le pion f4 te donne échec. Sors-en en gardant ton avantage.
> Indice : prendre le pion f4 n'est pas le meilleur ; cherche une case sûre pour ton roi.
:::

::: qcm reponse="b"
Quelle image d'Ovide, dans ses *Pontiques*, décrit bien la conversion d'un avantage ?
- [a] Le géant aux cent yeux qui ne dort jamais
- [b] La goutte d'eau qui creuse la pierre
- [c] La course perdue pour des pommes d'or
> *Gutta cavat lapidem* : la goutte creuse la pierre, en tombant toujours au même endroit.
:::

::: qcm reponse="d"
Quel champion du monde, de 1921 à 1927, était réputé pour sa technique de conversion ?
- [a] Mikhaïl Tal
- [b] Paul Morphy
- [c] Tigran Petrossian
- [d] José Raúl Capablanca
> Capablanca gagnait souvent sans éclat apparent : un petit avantage, une simplification, une finale.
:::

::: qcm reponse="a"
Pourquoi le roi devient-il une pièce d'attaque en finale ?
- [a] Parce qu'il risque moins le mat et peut aller au centre
- [b] Parce qu'il vaut plus qu'une dame en finale
- [c] Parce que les règles du roi changent dès qu'il n'y a plus de dames
> Moins il y a de pièces, moins le roi craint : il peut aller soutenir ses pions ou attaquer ceux de l'adversaire.
:::

::: qcm reponse="c"
Un pion passé adverse approche de ta première rangée, et une tour de son camp occupe déjà la colonne derrière lui. Comment ta tour peut-elle alors l'arrêter ?
- [a] En l'attaquant de côté, sur la rangée où il se trouve
- [b] En restant loin derrière tes propres pions
- [c] En se plaçant devant lui, sur sa colonne
> Une tour devant le pion le bloque ; une tour qui l'attaque de côté le laisse avancer. Si la place derrière lui était libre, la règle de Tarrasch t'y enverrait.
:::

::: qcm reponse="b"
Tu as un pion de plus et l'adversaire tient bon à l'aile dame. Que fais-tu ?
- [a] Je propose la nulle
- [b] J'ouvre un second front à l'aile roi, pour créer une deuxième faiblesse
- [c] J'échange mon pion de plus contre un pion adverse
> C'est le principe des deux faiblesses : un seul défenseur ne peut pas tout garder.
:::

::: qcm reponse="d"
Pourquoi ne pas échanger les pions quand on a un pion de plus ?
- [a] Parce qu'en finale, un pion vaut toujours plus qu'une pièce, même une tour
- [b] Parce que l'adversaire pourrait promouvoir
- [c] Parce qu'on ne peut échanger un pion que contre une pièce
- [d] Parce qu'avec moins de pions, il en reste moins pour aller à dame
> Sans pions, plus de pion de plus : avec une pièce seule, on ne fait souvent pas mat.
:::
