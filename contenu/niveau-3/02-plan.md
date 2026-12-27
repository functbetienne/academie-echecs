---
id: n3-plan
titre: Du jugement au plan
ordre: 2
---
# Histoire

Londres, 1749. Un jeune Français de vingt-deux ans publie un petit livre au titre modeste, *L'Analyse du jeu des échecs*. Il s'appelle **François-André Danican Philidor**. Musicien autant que joueur, il passe ses soirées au café, où il bat tout le monde. Plus tard, l'Europe hésitera à le célébrer pour sa musique ou pour ses parties.

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" cases="a2,b2,c2,d2,e2,f2,g2,h2,a7,b7,c7,d7,e7,f7,g7,h7"
Dans ce livre, une formule traverse les siècles : **les pions sont l'âme des échecs**. À une époque où l'on ne voit dans les pions que du menu fretin à sacrifier en route vers le roi, Philidor affirme le contraire. Ce sont eux qui décident où les pièces doivent aller, où l'on attaque, où l'on se défend. Les pièces brillent ; les pions, eux, commandent.
:::

::: position fen="r1bq1rk1/pp1nbppp/2n1p3/2ppP3/3P1P2/2P2N2/PP1NB1PP/R1BQ1RK1 w - - 0 10" fleches="f4f5,e5f6" cases="d4,e5,f4"
Un siècle et demi plus tard, un médecin de Nuremberg, **Siegbert Tarrasch**, transforme les idées de Steinitz en règles claires, que des générations de joueurs apprennent dans ses livres. On le surnomme le « précepteur de l'Allemagne ». Il martèle une idée simple : une position bien jugée indique **où** jouer. Ici, une position d'école : la chaîne de pions blancs d4-e5 pointe vers l'aile roi. C'est là que les Blancs chercheront à percer.
:::

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
Philidor et Tarrasch ne parlaient pas encore de « plan » comme nous, mais ils en avaient compris le principe. Juger une position ne suffit pas : il faut en tirer un projet, une suite de coups qui va quelque part. Sans projet, on joue des coups ; avec un projet, on joue une partie.
:::

::: qcm reponse="a"
Que voulait dire Philidor par « les pions sont l'âme des échecs » ?
- [a] Que les pions décident du plan et de la place des pièces
- [b] Que les pions sont les pièces les plus fortes de l'échiquier
- [c] Qu'il faut toujours sacrifier ses pions pour attaquer
:::

# Théorie

::: position fen="r1b1kbnr/1pp3pp/p4p2/2p5/4P3/1N6/PPP2PPP/RNBR2K1 b kq - 0 9" fleches="f2f4,e4e5" eval="="
Un [[plan]], c'est **un but et un chemin**. Le but vient du jugement : la plus grande différence entre les deux camps. Le chemin, ce sont les quelques coups qui y mènent. Reprends l'espagnole du module précédent. La revue des éléments a montré que les Blancs ont une [[majorite-de-pions|majorité]] saine à l'aile roi. Le but en découle : créer un [[pion-passe|pion passé]]. Le chemin aussi : avancer f4, puis e5, et échanger des pièces en route. La position reste égale : un plan ne donne pas un avantage, il dit comment s'en servir.
:::

::: position fen="r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 1 9" fleches="b2b4,c4c5,f7f5" eval="+="
**Où jouer ? Les pions le disent.** Dans cette Est-indienne, le centre est bloqué par d5 et e5. Une [[chaine-de-pions|chaîne de pions]] pointe dans une direction : la chaîne blanche e4-d5 pointe vers l'aile dame, la chaîne noire d6-e5 vers l'aile roi. **Pourquoi** : c'est du côté où ses pions sont avancés qu'on a de l'[[espace]], et qu'une poussée de pion ouvre des lignes. Les Blancs joueront b4 et c5 ; les Noirs, …f5 et …f4. Stockfish donne un petit avantage aux Blancs, mais chaque camp a son plan.
:::

::: position fen="rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1B3/PPP1BPPP/R2Q1RK1 w - - 6 10" cases="d5,d6" fleches="c3d5,b7b5" eval="="
**Comment trouver un plan**, en trois questions :
1. **Que veut l'adversaire ?** Ici, dans une sicilienne Najdorf, les Noirs veulent jouer …b5 et …b4 pour chasser le cavalier c3, puis presser sur la colonne *c*.
2. **Où est la cible ?** Le pion d6 est [[pion-arriere|arriéré]] : il ne peut plus être protégé par un pion. Devant lui, la case d5 n'est plus contrôlée par aucun pion noir. C'est un trou, et les Blancs veulent y installer une pièce.
3. **Quelle est ma plus mauvaise pièce ?** On l'améliore, en l'amenant vers la cible.

Stockfish juge la position égale : chaque camp a sa cible.
:::

::: position fen="r1bqkb1r/5p1p/p1np1p2/1p2p3/4P3/N1N5/PPP2PPP/R2QKB1R w KQkq - 0 10" cases="a3,d5" fleches="c3d5,c2c3" eval="="
**La plus mauvaise pièce.** Dans cette sicilienne Svechnikov, le cavalier a3 est au bord, sans avenir immédiat : c'est la pire pièce blanche. Le plan blanc la ramène vers le centre : d'abord Cd5, qui occupe la case clé ; puis le pion c2 avancera pour libérer la case c2, et le cavalier a3 viendra en c2 et en e3, d'où il soutient d5. **Pourquoi c'est si efficace** : une pièce mal placée, c'est presque une pièce en moins. L'améliorer vaut souvent mieux que d'ajouter une menace avec une pièce déjà active. Stockfish juge la position égale.
:::

::: position fen="r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 1 9"
**Quand ça ne marche pas.** Un plan n'est pas un scénario écrit d'avance. À chaque coup, on vérifie : l'adversaire menace-t-il quelque chose ? La structure a-t-elle changé ? Si les Noirs ouvrent le centre, les Blancs ne poussent plus tranquillement à l'aile dame : ils répondent au centre. Un plan s'abandonne sans regret quand la position change ; s'acharner, c'est jouer contre la position.
:::

::: qcm reponse="b"
Quelles sont les trois questions pour trouver un plan ?
- [a] Combien de pions ? Combien de pièces ? Combien de temps ? Combien de cases libres ?
- [b] Que veut l'adversaire ? Où est la cible ? Quelle est ma plus mauvaise pièce ?
- [c] Où est mon roi ? Où est ma dame ? Où sont mes tours ?
> On part de l'adversaire, on désigne la cible, puis on y amène ses pièces, en commençant par la plus mal placée.
:::

# Démonstration

::: ligne fen="r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 1 9" coups="f3e1 f6d7 c1e3 f7f5 f2f3 f5f4 e3f2 g6g5"
**Deux plans, face à face.** L'Est-indienne fermée est l'exemple parfait : chaque camp joue sur l'aile où pointent ses pions, et le premier qui arrive gagne souvent. Suis les deux plans, coup par coup.
- Les Blancs reculent leur cavalier : il ira en d3 soutenir la poussée c5, et il libère la route du pion f.
- Les Noirs font de même : le cavalier quitte f6 pour libérer le pion f. Chaque camp prépare sa poussée.
- Le fou se développe et surveille l'aile dame, où les Blancs veulent jouer c5.
- Voilà la poussée noire : le pion f attaque e4. Le plan noir est lancé.
- Les Blancs consolident e4. Ils ne veulent pas ouvrir le jeu à l'aile roi, où les Noirs sont forts.
- Les Noirs ferment l'aile roi et gagnent de l'espace. Leur prochain objectif : …g5, …g4, ouvrir des lignes vers le roi blanc.
- Le fou recule en f2, d'où il garde les cases de son roi. Les Blancs vont maintenant jouer c5 de leur côté.
- Les Noirs continuent : …g4 suivra. Les deux attaques sont en route, chacune sur son aile.
:::

::: position fen="r1bq1rk1/pppnn1bp/3p4/3Pp1p1/2P1Pp2/2N2P2/PP2BBPP/R2QNRK1 w - - 0 13" fleches="c4c5,g5g4"
**Le jugement d'abord, puis le plan.** Aucun camp n'a choisi son aile au hasard. Chacun a regardé ses pions, trouvé où il avait de l'espace, puis amené ses pièces de ce côté, en commençant par celles qui gênaient la poussée. C'est la méthode : juger, choisir une cible, améliorer ses pièces, puis pousser.
:::

::: qcm reponse="c" fen="r1bq1rk1/pppnn1bp/3p4/3Pp1p1/2P1Pp2/2N2P2/PP2BBPP/R2QNRK1 w - - 0 13"
Dans cette position, sur quelle aile chaque camp joue-t-il ?
- [a] Les deux camps jouent au centre
- [b] Les Blancs à l'aile roi, les Noirs à l'aile dame
- [c] Les Blancs à l'aile dame, les Noirs à l'aile roi
> Chaque camp joue du côté où pointent ses chaînes : e4-d5 vers l'aile dame, d6-e5 vers l'aile roi.
:::

# Exercices

::: coup fen="rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1B3/PPP1BPPP/R2Q1RK1 w - - 6 10" solution="c3d5" moteur="plan"
La case d5 est le trou de la position noire. Installe-y une pièce.
> Indice : le cavalier c3.
:::

::: coup fen="r1bqkb1r/5ppp/p1np1n2/1p2p1B1/4P3/N1N5/PPP2PPP/R2QKB1R w KQkq - 0 9" solution="g5f6" moteur="plan"
Le cavalier f6 est le seul défenseur noir de la case d5. Élimine-le.
> Indice : ton fou prend le cavalier.
:::

::: coup fen="r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 1 9" solution="b2b4" moteur="plan"
Tes pions pointent vers l'aile dame. Lance ton plan avec ton pion b.
> Indice : b4, pour préparer c5.
:::

::: coup fen="rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3" solution="c7c5" moteur="plan"
Tu as les Noirs. Le pion d4 soutient toute la chaîne blanche. Attaque-le avec un pion.
> Indice : le pion c avance de deux cases.
:::

::: qcm reponse="a"
Pourquoi améliorer sa plus mauvaise pièce est-il souvent le meilleur plan ?
- [a] Parce qu'une pièce mal placée, c'est presque une pièce en moins
- [b] Parce que l'adversaire ne peut jamais l'empêcher
- [c] Parce que cela gagne toujours du matériel, tôt ou tard, quoi que fasse l'adversaire
> Ramener une pièce inutile dans le jeu, c'est comme ajouter une pièce à son armée.
:::

# Pièges

::: position fen="r1bqkbnr/2p2ppp/p2p4/1p6/3QP3/1B6/PPP2PPP/RNB1K2R b KQkq - 0 8" suite="c7c5 d4d5 c8e6 d5c6 e6d7 c6d5 c5c4" cases="b3" eval="-+"
**Suivre son plan sans regarder l'échiquier.** Les Blancs ont un plan raisonnable : centraliser la dame. Ils viennent de reprendre en d4 avec elle. Mais le fou b3 risque de se retrouver sans case : a4 est contrôlé par le pion b5, a2 et c2 sont occupés par ses propres pions, et seule la diagonale vers c4 lui reste ouverte. Les Noirs vont jouer …c5, qui chasse la dame, puis …c4, qui enferme le fou. Attention à l'ordre : en d5, la dame attaque la tour a8 et le pion f7. Il faut d'abord la chasser par …Fe6, puis parer l'échec en c6 par …Fd7 ; alors seulement, …c4. Ce piège a un nom ancien : **l'arche de Noé**. Les Noirs sont déjà gagnants.
:::

::: position fen="r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 1 9"
**Changer de plan à chaque coup.** L'erreur inverse est aussi courante : un coup à l'aile dame, le suivant à l'aile roi, puis un au centre. Chaque coup est raisonnable, l'ensemble ne mène nulle part, et l'adversaire, qui suit son plan, arrive le premier. Dans l'Est-indienne, celui qui hésite entre les deux ailes laisse l'autre attaquer en paix.
:::

::: coup fen="r1bqkbnr/2p2ppp/p2p4/1p6/3QP3/1B6/PPP2PPP/RNB1K2R b KQkq - 0 8" solution="c7c5 d4d5 c8e6 d5c6 e6d7"
Tu as les Noirs. La dame blanche s'est installée au centre avec beaucoup d'assurance. Commence la construction de l'arche, sans oublier ta tour a8.
> Indice : chasse la dame avec un pion ; en d5, elle attaquera ta tour, et ton fou c8 devra s'en mêler.
> Pourquoi : la tour a8 est maintenant gardée par la dame d8. Où que parte la dame blanche, …c4 suivra et enfermera le fou b3.
:::

# Limites

::: position fen="rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1B3/PPP1BPPP/R2Q1RK1 w - - 6 10" fleches="c3d5,b7b5" eval="="
**Un plan n'est pas un avantage.** Dans la Najdorf, les Blancs visent d5, les Noirs visent l'aile dame. Les deux plans sont bons, et la position est égale. Avoir un plan ne garantit rien : il faut encore que celui de l'adversaire soit moins bon, ou plus lent.
:::

::: position fen="r1b1kbnr/pp3ppp/1qn1p3/3pP3/2pP4/P1P2N2/1P3PPP/RNBQKB1R w KQkq - 0 7" depart="r1b1kbnr/pp3ppp/1qn1p3/2ppP3/3P4/P1P2N2/1P3PPP/RNBQKB1R b KQkq - 0 6" avant="c5c4" cases="c4,d4" eval="="
**Quand la structure change, le plan change.** Dans cette française avance, les Noirs attaquaient le pion d4. Ils viennent de jouer …c4 : la pression sur d4 disparaît. Les Noirs jouent maintenant pour l'espace à l'aile dame et la poussée …f6 ; les Blancs n'ont plus à défendre d4 et peuvent préparer leur propre jeu. Même position de départ, nouveaux plans. Stockfish juge la position égale.
:::

::: qcm reponse="b"
Les Noirs ont fermé le centre par …c4. Le plan des deux camps doit-il changer ?
- [a] Non, un bon plan se poursuit jusqu'au bout, quoi qu'il arrive
- [b] Oui, la structure a changé, les cibles aussi
- [c] Seulement si un camp a perdu du matériel
> Le plan vient de la structure : quand elle change, on refait le jugement.
:::

# Évaluation

::: qcm reponse="c"
Qu'est-ce qu'un plan ?
- [a] Une suite de coups apprise par cœur dans une ouverture
- [b] Une combinaison qui gagne du matériel
- [c] Un but tiré du jugement, et le chemin pour l'atteindre
> Un plan relie le jugement (où est la différence) aux coups (comment s'en servir).
:::

::: coup fen="rnq2rk1/pp3ppp/3pb3/3Np3/4P3/8/PPP1BPPP/R2Q1RK1 w - - 0 12" solution="d5e7"
Ton plan t'a amené un cavalier en d5. Il est temps d'en profiter.
> Indice : une fourchette avec échec.
:::

::: coup fen="r1bq1rk1/pp2bppp/2n1pn2/3p2B1/3P4/2PQ1N2/PPBN1PPP/R4RK1 w - - 0 11" solution="g5f6"
Ta dame et ton fou c2 visent h7. Un seul cavalier défend cette case.
> Indice : élimine le défenseur.
:::

::: coup fen="r1b3k1/pp2nppp/8/4p3/1q2P3/5N1P/PPP1QPP1/3R2K1 w - - 0 20" solution="d1d8"
Ta tour a pris la colonne ouverte. Finis le travail.
> Indice : regarde la dernière rangée.
:::

::: coup fen="r1bqkb1r/5p1p/p1np4/1p1Npp2/4P3/N7/PPP2PPP/R2QKB1R w KQkq - 0 11" solution="c2c3|c2c4" moteur="plan"
Ton cavalier a3 est ta plus mauvaise pièce. Prépare son retour vers le centre par la case c2.
> Indice : libère la case c2 en avançant ton pion c.
:::

::: coup fen="r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/R4RK1 w - - 7 11" solution="a1b1" moteur="plan"
Ton plan est de pousser le pion b à l'aile dame, contre les pions noirs a7, b7 et c6. Prépare-le en plaçant ta tour a1 derrière ce pion.
> Indice : la tour va en b1.
:::

::: qcm reponse="a"
Sur quelle aile joue-t-on, en général, quand le centre est bloqué ?
- [a] Du côté où pointent ses pions
- [b] Du côté où l'adversaire a le plus de pièces
- [c] Toujours du côté de son propre roi
> Les pions avancés donnent de l'espace sur cette aile, et une poussée y ouvre des lignes.
:::

::: qcm reponse="b"
L'adversaire vient de changer la structure de pions. Que fais-tu ?
- [a] Tu continues ton plan sans rien changer
- [b] Tu refais le jugement avant de choisir ton coup
- [c] Tu proposes la nulle
> Le plan découle de la structure : nouvelle structure, nouveau jugement, peut-être nouveau plan.
:::

::: qcm reponse="d"
Le pion d6 noir est arriéré et la case d5 n'est plus contrôlée par aucun pion noir. Quel est le plan blanc le plus naturel ?
- [a] Pousser le pion h jusqu'en h6
- [b] Échanger toutes les pièces au plus vite
- [c] Roquer du côté de la dame
- [d] Installer une pièce en d5
> La case d5 est la cible : une pièce y sera forte et bloquera le pion d6.
:::

# À retenir

::: position fen="r1b1kbnr/1pp3pp/p4p2/2p5/4P3/1N6/PPP2PPP/RNBR2K1 b kq - 0 9" fleches="f2f4,e4e5"
**Un plan, c'est un but et un chemin.** Le but vient du jugement (ici, la majorité blanche à l'aile roi) ; le chemin, ce sont les coups qui y mènent (f4, e5).
:::

::: position fen="r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 1 9" fleches="b2b4,c4c5,f7f5"
**Les pions disent où jouer.** Centre bloqué : chaque camp joue du côté où pointent ses pions, là où il a de l'espace.
:::

::: position fen="rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1B3/PPP1BPPP/R2Q1RK1 w - - 6 10" fleches="c3d5"
**Trois questions** : que veut l'adversaire ? Où est la cible ? Quelle est ma plus mauvaise pièce ? Puis on amène ses pièces vers la cible.
:::

::: position fen="r1b1kbnr/pp3ppp/1qn1p3/3pP3/2pP4/P1P2N2/1P3PPP/RNBQKB1R w KQkq - 0 7" cases="c4,d4"
**Un plan n'est pas un scénario.** Quand la structure change, on refait le jugement ; un plan s'abandonne sans regret.
:::

# Bonus

::: coup fen="r1bqkb1r/5p1p/p1np1p2/1p2p3/4P3/N1N5/PPP2PPP/R2QKB1R w KQkq - 0 10" solution="c3d5" moteur="plan"
Le défenseur de d5 a disparu. Occupe la case.
:::

::: coup fen="r1bq1rk1/pppnnpbp/3p2p1/3Pp3/2P1P3/2N1B3/PP2BPPP/R2QNRK1 b - - 4 10" solution="f7f5" moteur="plan"
Tu as les Noirs. Tes pions pointent vers l'aile roi. Lance ta poussée.
> Indice : le pion f.
:::

::: coup fen="r1bq1rk1/pppnn1bp/3p2p1/3Ppp2/2P1P3/2N1BP2/PP2B1PP/R2QNRK1 b - - 0 11" solution="f5f4" moteur="plan"
Tu as les Noirs. Ferme l'aile roi en gagnant de l'espace, et chasse le fou e3.
:::

::: coup fen="r1bq1rk1/pppnn1bp/3p2p1/3Pp3/2P1Pp2/2N2P2/PP2BBPP/R2QNRK1 b - - 1 12" solution="g6g5" moteur="plan"
Tu as les Noirs. Continue ton plan à l'aile roi : le pion g prépare …g4.
:::

::: coup fen="rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq - 0 4" solution="b8c6|d8b6" moteur="plan"
Tu as les Noirs. Ajoute une pièce dans l'attaque du pion d4.
> Indice : le cavalier en c6 ou la dame en b6.
:::

::: coup fen="r1bqkbnr/pp3ppp/2n1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq - 2 5" solution="d8b6" moteur="plan"
Tu as les Noirs. Attaque d4 une troisième fois, avec la dame, qui vise aussi b2.
:::

::: qcm reponse="c"
Qui a écrit que « les pions sont l'âme des échecs » ?
- [a] Wilhelm Steinitz, le premier champion du monde
- [b] Siegbert Tarrasch
- [c] François-André Danican Philidor
> Philidor, dans *L'Analyse du jeu des échecs*, publiée à Londres en 1749.
:::

::: qcm reponse="a"
Comment surnommait-on Siegbert Tarrasch ?
- [a] Le précepteur de l'Allemagne
- [b] Le magicien de Riga
- [c] Le champion des romantiques
> Ses livres ont enseigné les idées de Steinitz à des générations de joueurs.
:::

::: qcm reponse="b"
Dans une Est-indienne fermée, pourquoi les Noirs poussent-ils …f5 ?
- [a] Pour échanger leur fou g7 au plus vite
- [b] Leur chaîne d6-e5 pointe vers l'aile roi
- [c] Pour protéger leur pion d6
> On joue du côté où pointent ses pions : c'est là qu'on a de l'espace.
:::

::: qcm reponse="d"
Quel est le piège de l'arche de Noé ?
- [a] Une dame prise au centre par deux cavaliers
- [b] Un mat sur la dernière rangée
- [c] Un roi enfermé au centre par ses pièces
- [d] Un fou enfermé en b3 par les pions noirs
> Une fois les pions noirs en b5 et c4, le fou b3 n'a plus de case.
:::

::: qcm reponse="c"
Ton adversaire a un plan rapide à l'aile roi, toi un plan lent à l'aile dame. Que faut-il vérifier d'abord ?
- [a] Que ton plan est le plus beau des deux
- [b] Que tu as plus de pièces que lui sur l'aile dame
- [c] Que son attaque n'arrivera pas avant la tienne
> Deux plans sur deux ailes : c'est une course, et on compte les temps.
:::

::: qcm reponse="a"
Dans la Svechnikov, pourquoi les Blancs échangent-ils leur fou contre le cavalier f6 ?
- [a] Pour éliminer le défenseur de la case d5
- [b] Pour gagner un pion tout de suite, car f6 n'est plus défendu
- [c] Parce que le fou était attaqué
> Sans cavalier en f6, les Noirs ne contrôlent plus d5 qu'avec leurs pièces, et un cavalier blanc s'y installe.
:::
