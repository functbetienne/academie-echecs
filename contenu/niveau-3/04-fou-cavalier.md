---
id: n3-fou-cavalier
titre: Fou contre cavalier
ordre: 4
---
# Histoire

La Havane, 1889. Dans la chaleur des Caraïbes, deux hommes s'affrontent pour le titre de champion du monde. L'un est **Wilhelm Steinitz**, le champion, l'homme des principes. L'autre est **Mikhaïl Tchigorine**, venu de Saint-Pétersbourg, le père de l'école russe. Trois ans plus tard, en 1892, ils remettront ça, au même endroit.

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" cases="c1,f1,c8,f8"
Les deux hommes ne s'opposent pas seulement sur l'échiquier ; ils s'opposent sur une question qui paraît minuscule : **que vaut un fou face à un cavalier ?** Steinitz aime les fous. Il les garde, il les chérit, il ouvre le jeu pour leur donner de l'air, et sa théorie des éléments compte la [[paire-de-fous|paire de fous]] parmi les avantages durables.
:::

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" cases="b1,g1,b8,g8"
Tchigorine, lui, aime les cavaliers. Il les fait sauter par-dessus les pions, les plante au cœur du camp adverse, les échange rarement. Une défense qui sort le cavalier en c6 dès le deuxième coup, contre le gambit dame, porte encore son nom. Steinitz gagne les deux matchs ; mais la question, elle, n'est pas tranchée.
:::

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
Plus d'un siècle plus tard, la réponse moderne donne raison aux deux : fou et cavalier valent à peu près la même chose, environ trois pions. C'est la **position** qui décide lequel est le plus fort. Toute la leçon tient dans cette phrase ; le reste explique comment lire la position.
:::

::: qcm reponse="b"
Sur quoi Steinitz et Tchigorine s'opposaient-ils ?
- [a] Sur la règle du roque, qui venait de changer
- [b] Sur la valeur comparée du fou et du cavalier
- [c] Sur la meilleure façon de jouer la finale de tours
:::

# Théorie

::: position fen="8/3n4/1p1k1p1p/p5p1/P2K2P1/1P2BP1P/8/8 w - - 0 40" cases="a5,b6,f6,g5,h6" eval="+="
**Deux pièces, deux caractères.** Le fou est une pièce à **longue portée** : il traverse l'échiquier d'un coup et agit sur les deux ailes à la fois. Mais il est fidèle à une couleur. Le cavalier est une pièce **courte** : il lui faut plusieurs coups pour changer d'aile. Mais il va sur toutes les cases et saute par-dessus les pions.

**Le fou aime les [[position-ouverte|positions ouvertes]] et les pions sur les deux ailes.** Ici, [[finale]] fou contre cavalier, pions sur les deux ailes. Les pions noirs a5, b6, f6, g5 et h6 sont tous sur des cases noires, la couleur du fou e3 : ce sont des cibles. Le fou les attaque d'une aile à l'autre ; le cavalier ne peut pas défendre partout. Les Blancs sont mieux.
:::

::: position fen="2r5/p2bkp1p/4p1p1/1pNpP3/1P1P1P2/P5P1/5K1P/2R5 w - - 0 30" cases="c5,b5,d5,e6" eval="+="
**Le cavalier aime les positions fermées et les points d'appui.** Ici, le matériel est égal et le centre est bloqué par d4-e5 contre d5-e6. Les pions noirs b5, d5 et e6 sont sur les cases blanches du fou d7 : il ne voit que ses propres pions. Le cavalier c5, lui, est planté sur une case noire qu'aucun pion ni fou ne peut lui disputer, et il attaque sur toutes les couleurs. **Pourquoi** : dans une position fermée, la longue portée du fou ne sert à rien, car ses lignes sont bouchées ; le saut du cavalier, lui, ne craint aucun mur. Les Blancs sont mieux.
:::

::: position fen="8/3n4/1p1k1p1p/p5p1/P2K2P1/1P1B1P1P/8/8 w - - 0 40" cases="a4,b3,f3,g4,h3" eval="="
**Le fou dépend de ses pions.** Même structure que la première position, mais le fou blanc est sur d3 : c'est un fou de cases **blanches**. Les pions noirs, sur cases noires, sont hors de sa portée ; ses propres pions a4, b3, f3, g4 et h3 sont sur sa couleur, et il ne fait plus que les garder. Stockfish juge la position égale. Un fou n'est fort que s'il a des **cibles**, sur des diagonales **libres**.
:::

::: position fen="2r5/p2bkp1p/4p1p1/1p1pP3/1P1P1P2/P2N2P1/5K1P/2R5 w - - 0 30" fleches="d3c5" cases="c5"
**Comment choisir, quand on échange.** Avant d'échanger un fou contre un cavalier, ou l'inverse, pose trois questions :
1. **La position va-t-elle s'ouvrir ou se fermer ?** Ouverte : garde le fou. Fermée : le cavalier.
2. **Y a-t-il des pions sur les deux ailes ?** Oui : avantage au fou.
3. **Le cavalier a-t-il un [[avant-poste]] ?** Une case protégée par un pion, d'où aucun pion adverse ne le chassera ? Ici, c5 est cet avant-poste, au cœur des cases noires que le fou d7 ne peut pas disputer.

Et ensuite, joue pour ta pièce : ferme la position et cherche des points d'appui si tu as le cavalier ; ouvre-la et fixe les pions adverses sur la couleur de ton fou si tu as le fou.
:::

::: position fen="8/5ppp/4k3/3n4/8/4BK2/5PPP/8 w - - 0 30" eval="="
**Quand ça ne marche pas.** Avec peu de pions, tous sur la même aile, la longue portée du fou ne sert plus à rien : il n'y a pas d'autre aile à surveiller. Le cavalier vaut alors le fou, et la position est égale. Et n'oublie jamais le concret : un cavalier, c'est aussi une machine à [[fourchette|fourchettes]], et un fou, une machine à [[clouage|clouages]]. Une tactique se moque des principes.
:::

::: qcm reponse="c"
Dans quel type de position le cavalier est-il en général plus fort que le fou ?
- [a] Une position ouverte, avec des pions sur les deux ailes
- [b] Une finale où il ne reste que des pions sur une aile
- [c] Une position fermée, où le cavalier a un point d'appui
> Les lignes bouchées gênent le fou ; le cavalier saute par-dessus et s'installe sur un avant-poste.
:::

# Démonstration

::: ligne fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" coups="d2d4 g8f6 c1g5 e7e6 e2e4 h7h6 g5f6 d8f6"
**Donner son fou contre un cavalier.** L'attaque Trompowsky montre un échange de pièces mineures choisi dès l'ouverture.
- Les Blancs ouvrent avec le pion dame.
- Le cavalier noir se développe.
- Le fou sort tout de suite et vise le cavalier f6.
- Les Noirs ouvrent la diagonale de leur fou f8.
- Les Blancs profitent de ce que le cavalier f6 est attaqué pour prendre tout le [[centre]].
- Les Noirs demandent au fou de se décider.
- Les Blancs donnent leur fou contre le cavalier, plutôt que de reculer.
- La dame reprend. Les Noirs ont la paire de fous ; les Blancs ont le centre et pourront gagner du temps sur la dame f6.
:::

::: position fen="rnb1kb1r/pppp1pp1/4pq1p/8/3PP3/8/PPP2PPP/RN1QKBNR w KQkq - 0 5" fleches="b1c3,c2c3" eval="="
**Le jugement.** Fais la revue. Les Noirs ont deux fous ; les Blancs un fou et deux cavaliers. Mais les pions blancs d4 et e4 tiennent le centre, et les Blancs pourront gagner du temps en chassant la dame f6, par exemple avec e5. Leur plan est clair : garder le centre solide pour que la position reste **fermée**, et que les fous noirs n'y trouvent pas de diagonales. Stockfish juge la position égale.
:::

::: position fen="rnb1kb1r/pppp1pp1/4pq1p/8/3PP3/8/PPP2PPP/RN1QKBNR w KQkq - 0 5" cases="c8,f8"
**Et les Noirs ?** Leur plan est l'inverse : ouvrir le centre par …c5 ou …d5, pour que les deux fous respirent. Chaque camp joue pour sa pièce : c'est exactement la méthode de la Théorie, appliquée dès le cinquième coup.
:::

::: qcm reponse="a" fen="rnb1kb1r/pppp1pp1/4pq1p/8/3PP3/8/PPP2PPP/RN1QKBNR w KQkq - 0 5"
Après l'échange de leur fou contre le cavalier f6, que veulent les Blancs ?
- [a] Garder le centre solide pour que la position reste fermée
- [b] Ouvrir le jeu au plus vite
- [c] Échanger les dames tout de suite pour aller en finale
> Une position fermée ôte aux fous noirs leurs diagonales ; le centre blanc est la clé.
:::

# Exercices

::: coup fen="rnbqkb1r/pppp1pp1/4pn1p/6B1/3PP3/8/PPP2PPP/RN1QKBNR w KQkq - 0 4" solution="g5f6" moteur="plan"
Le fou g5 est attaqué. Plutôt que de reculer, donne-le contre le cavalier f6 : ton centre tiendra la position fermée.
:::

::: coup fen="2r5/p2bkp1p/4p1p1/1p1pP3/1P1P1P2/P2N2P1/5K1P/2R5 w - - 0 30" solution="d3c5" moteur="plan"
La case c5 est un avant-poste sur une case noire, que le fou noir ne peut pas disputer. Installe-y ton cavalier.
:::

::: coup fen="r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4" solution="b5c6" moteur="plan"
Abîme les pions noirs et prépare une position où tes cavaliers seront à l'aise : échange ton fou contre le cavalier c6.
:::

::: qcm reponse="b"
Tu as un fou, ton adversaire un cavalier. Où places-tu tes pions ?
- [a] Sur la couleur de ton fou, pour qu'il les protège
- [b] Sur l'autre couleur, et tu fixes les siens sur la couleur de ton fou
- [c] Tous sur la même aile, le plus loin possible du cavalier
> Ton fou garde des diagonales libres, et les pions adverses deviennent ses cibles.
:::

::: qcm reponse="c" fen="8/5ppp/4k3/3n4/8/4BK2/5PPP/8 w - - 0 30"
Pourquoi cette finale fou contre cavalier est-elle égale ?
- [a] Parce que le cavalier est mieux placé au centre
- [b] Parce que le roi blanc est trop loin
- [c] Tous les pions sont sur une seule aile
> Sans deuxième aile, la longue portée du fou ne sert à rien.
:::

# Pièges

::: position fen="r1bq1rk1/pp2bppp/2n1p3/2ppP2n/3P4/2PB1N2/PP3PPP/RNBQ1RK1 w - - 0 9" cases="f4,f6,g3,g7" eval="+-"
**Le cavalier au bord.** Un cavalier au centre contrôle huit cases ; au bord, quatre ; dans un coin, deux. Le cavalier h5 a cru bien faire en venant chercher le fou. Regarde ses cases : f6 est tenue par le pion e5, g3 par les pions f2 et h2, f4 par le fou c1, et g7 est occupée par son propre pion. Le cavalier n'a plus aucune case. Il suffit maintenant de l'attaquer.
:::

::: position fen="8/3n4/1p1k1p1p/p5p1/P2K2P1/1P1B1P1P/8/8 w - - 0 40" cases="a4,b3,f3,g4,h3" eval="="
**Croire que le fou est toujours meilleur.** C'est le piège inverse. Un joueur qui a lu que « le fou vaut un peu plus que le cavalier » garde son fou à tout prix. Mais un fou dont les pions sont sur sa couleur, face à des pions adverses hors de sa portée, n'a rien à faire : ici, la position est seulement égale. Juge la pièce, pas l'étiquette.
:::

::: coup fen="r1bq1rk1/pp2bppp/2n1p3/2ppP2n/3P4/2PB1N2/PP3PPP/RNBQ1RK1 w - - 0 9" solution="g2g4"
Le cavalier h5 n'a plus de case de fuite. Attaque-le.
> Indice : un pion suffit.
:::

# Limites

::: position fen="8/5ppp/4k3/3n4/8/4BK2/5PPP/8 w - - 0 30" eval="="
**Une seule aile, peu de pions.** Reprends cette finale. Ni le fou ni le cavalier n'ont de cible ; les rois protègent leurs pions. La règle « le fou aime les deux ailes » ne dit rien ici, et la position est égale. Les principes donnent une tendance ; ils ne transforment pas une position égale en position gagnante.
:::

::: position fen="rnb1kb1r/pppp1pp1/4pq1p/8/3PP3/8/PPP2PPP/RN1QKBNR w KQkq - 0 5" eval="="
**Une position peut changer de nature.** Après la Trompowsky, la position est fermée tant que le centre blanc tient. Si les Noirs réussissent …c5 et …d5, elle s'ouvrira, et la paire de fous prendra de la valeur. Le choix entre fou et cavalier n'est jamais définitif : il dépend de la structure qui **va** venir, pas seulement de celle qu'on voit.
:::

::: qcm reponse="a"
Tu hésites à échanger ton fou contre un cavalier. Quelle question est la plus importante ?
- [a] La position va-t-elle s'ouvrir ou rester fermée ?
- [b] Lequel des deux a été développé en premier ?
- [c] Lequel des deux est le plus près de ton roi ?
> La nature de la position, aujourd'hui et demain, décide de la meilleure pièce.
:::

# Évaluation

::: qcm reponse="d"
Que vaut un fou par rapport à un cavalier ?
- [a] Toujours un pion de plus
- [b] Toujours un pion de moins
- [c] Exactement la même chose, quelle que soit la position
- [d] À peu près autant : la position décide
> Environ trois pions chacun ; la structure fait pencher la balance d'un côté ou de l'autre.
:::

::: coup fen="r2q1r1k/pp2b1pp/2np1p2/6N1/8/8/PPP2PPP/R1BQR1K1 w - - 0 15" solution="g5e6"
Le pion f6 attaque ton cavalier. Plutôt que de reculer, gagne du matériel.
> Indice : une case protégée par ta tour e1.
:::

::: coup fen="r1b2k1r/pp3ppp/2n2n2/8/1q6/5N2/2P2PPP/R1BQ1RK1 w - - 0 14" solution="c1a3"
Les Noirs ont un cavalier et un pion de plus, mais leur dame et leur roi sont sur la même diagonale. Profites-en.
> Indice : un clouage, et la tour a1 protège le fou.
:::

::: coup fen="r2qr2k/pp4pp/1n1p4/2p1Nb2/8/8/PPP2PPP/R1BQR1K1 w - - 0 16" solution="e5f7"
Ton cavalier e5 est attaqué par le pion d6. Fais-lui faire son meilleur saut.
> Indice : une fourchette avec échec.
:::

::: coup fen="r1bq1rk1/ppp2pbp/2np1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 2 8" solution="d4d5" moteur="plan"
Ferme le centre en avançant ton pion d, et chasse le cavalier c6.
:::

::: coup fen="r1bq1rk1/bpp2pp1/p1np1n1p/4p3/4P3/1BPP1N2/PP1N1PPP/R1BQR1K1 w - - 0 10" solution="d2f1" moteur="plan"
Ton cavalier d2 n'a pas d'avenir sur place. Commence le voyage qui l'amènera vers g3, puis f5.
:::

::: qcm reponse="b"
Dans une position fermée, avec un cavalier sur un avant-poste face à un mauvais fou, qui est mieux en général ?
- [a] Le camp qui a le fou, car il vaut plus
- [b] Le camp qui a le cavalier
- [c] Personne : fou et cavalier valent toujours autant
> Le cavalier saute par-dessus les pions bloqués ; le mauvais fou ne voit que ses propres pions.
:::

::: qcm reponse="c"
Tu as le cavalier contre un fou. Quelle structure cherches-tu ?
- [a] Des pions sur les deux ailes, un centre ouvert
- [b] Des pions uniquement sur la couleur du fou adverse, pour qu'il les attaque
- [c] Un centre bloqué, avec des pions adverses sur la couleur de son fou
> Le centre bloqué gêne le fou, et des pions sur sa couleur le rendent mauvais.
:::

# À retenir

::: position fen="8/3n4/1p1k1p1p/p5p1/P2K2P1/1P2BP1P/8/8 w - - 0 40" cases="a5,b6,f6,g5,h6"
**Le fou** aime les positions ouvertes, les pions sur les deux ailes et les cibles sur sa couleur. Ici, il attaque d'une aile à l'autre ce que le cavalier ne peut défendre.
:::

::: position fen="2r5/p2bkp1p/4p1p1/1pNpP3/1P1P1P2/P5P1/5K1P/2R5 w - - 0 30" cases="c5,d5,e6"
**Le cavalier** aime les positions fermées et les avant-postes. Le centre bloqué rend la longue portée du fou inutile ; le cavalier saute par-dessus.
:::

::: position fen="2r5/p2bkp1p/4p1p1/1p1pP3/1P1P1P2/P2N2P1/5K1P/2R5 w - - 0 30" fleches="d3c5"
**Avant d'échanger**, trois questions : la position va-t-elle s'ouvrir ? Y a-t-il des pions sur les deux ailes ? Le cavalier a-t-il un avant-poste ? Puis on joue pour sa pièce.
:::

::: position fen="8/5ppp/4k3/3n4/8/4BK2/5PPP/8 w - - 0 30"
**Une seule aile** : avec peu de pions sur une seule aile, fou et cavalier se valent. La règle donne une tendance, la position décide.
:::

# Bonus

::: coup fen="8/1p3kbp/p2p2p1/2pPp3/2P1P3/1P1N2P1/P4PKP/8 w - - 0 35" solution="f2f4" moteur="plan"
Tu as un pion de plus, et le fou noir est enfermé derrière ses pions c5, d6 et e5. Ouvre l'aile roi en poussant ton pion f de deux cases, pour créer une deuxième cible.
:::

::: coup fen="8/3n4/1p1k1p1p/p5p1/P2K2P1/1P2BP1P/8/8 w - - 0 40" solution="d4c4" moteur="plan"
Ton fou tient les pions noirs. Fais entrer ton roi par la case c4, vers les pions de l'aile dame.
:::

::: coup fen="rnbq1rk1/ppp1bpp1/4pn1p/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R w KQ - 0 7" solution="g5f6" moteur="plan"
Donne ton fou contre le cavalier f6 : la position restera fermée, et tes cavaliers vaudront bien les fous noirs.
:::

::: coup fen="rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/4PN1P/PP3PP1/RNBQKB1R b KQkq - 0 5" solution="g4f3" moteur="plan"
Tu as les Noirs. Le fou g4 est attaqué. Échange-le contre le cavalier f3 plutôt que de reculer.
:::

::: coup fen="rnbqkb1r/pppp1pp1/4pn1p/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R w KQkq - 0 4" solution="g5f6" moteur="plan"
Le fou g5 est attaqué par le pion h6. Plutôt que de reculer, donne-le contre le cavalier f6.
:::

::: coup fen="r1bq1rk1/pp2bppp/2pppn2/n7/3PP3/2N2N2/PPP1BPPP/R1BQ1RK1 w - - 0 9" solution="b2b4" moteur="plan"
Le cavalier a5 est au bord : b3 est tenue par tes pions a2 et c2, c4 par ton fou e2, et ses propres pions occupent b7 et c6. Attaque-le.
:::

::: qcm reponse="a"
Quel champion défiait Steinitz à La Havane en 1889 et en 1892 ?
- [a] Mikhaïl Tchigorine
- [b] Emanuel Lasker
- [c] Paul Morphy
> Tchigorine, le père de l'école russe, grand amateur de cavaliers.
:::

::: qcm reponse="b"
Combien de cases contrôle un cavalier au centre, et dans un coin ?
- [a] Quatre et deux
- [b] Huit et deux
- [c] Huit et quatre
> Au centre, huit cases ; au bord, quatre au plus ; dans un coin, deux.
:::

::: qcm reponse="d"
Pourquoi le fou est-il fort quand il y a des pions sur les deux ailes ?
- [a] Parce qu'il peut sauter par-dessus les pions
- [b] Parce qu'il change de couleur en traversant le centre
- [c] Parce que le cavalier ne peut pas prendre de pions
- [d] Il passe d'une aile à l'autre en un seul coup
> Le cavalier, lui, met plusieurs coups à changer d'aile.
:::

::: qcm reponse="c"
Qu'est-ce qu'un avant-poste pour un cavalier ?
- [a] Une case du bord, loin des pièces adverses, où il ne risque jamais rien
- [b] Une case de la dernière rangée adverse
- [c] Une case protégée par un pion, d'où aucun pion adverse ne le chassera
> Installé là, le cavalier reste pour longtemps.
:::

::: qcm reponse="a"
Après la Trompowsky, les Noirs ont la paire de fous. Que cherchent-ils ?
- [a] À ouvrir le centre, par …c5 ou …d5
- [b] À fermer le centre, par …d6 et …e5, puis à attendre
- [c] À échanger leurs deux fous au plus vite
> Les fous veulent des diagonales : il faut ouvrir la position.
:::

::: qcm reponse="b"
Un fou dont tous les pions sont sur sa couleur affronte un cavalier, pions sur les deux ailes. Le fou est-il avantagé ?
- [a] Oui, toujours, puisqu'il y a deux ailes
- [b] Pas forcément : il n'a peut-être aucune cible
- [c] Oui, mais seulement si les dames sont encore là
> Un fou n'est fort que s'il a des cibles sur des diagonales libres.
:::
