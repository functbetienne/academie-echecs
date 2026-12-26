---
id: n3-bon-mauvais-fou
titre: Le bon et le mauvais fou
ordre: 3
---
# Histoire

De toutes les pièces, le fou est la seule à rester fidèle à une couleur. Le cavalier saute d'une couleur à l'autre, la tour et la dame vont partout, le roi lui-même change de couleur à chaque pas droit. Le fou, lui, commence la partie sur une couleur et la finit sur la même. Trente-deux cases lui sont promises ; les trente-deux autres lui resteront toujours étrangères.

::: position fen="4k3/8/8/8/3B4/8/8/4K3 w - - 0 1" cases="a1,b2,c3,e5,f6,g7,h8,a7,b6,c5,e3,f2,g1"
Les joueurs ont longtemps vu là une simple curiosité. Puis, à mesure que l'on apprend à jouer avec les pions, on comprend que cette fidélité a une conséquence redoutable : si tes propres pions s'installent sur les cases de ton fou, ils lui ferment les routes. Les manuels classiques en tirent une règle, enseignée depuis plus d'un siècle : **place tes pions sur la couleur que ton fou ne peut pas atteindre**. Il gardera ses [[diagonale|diagonales]] libres, et tes pions tiendront les cases qu'il ne voit pas.
:::

::: position fen="r1bq1rk1/pp1nbppp/2n1p3/2ppP3/3P1P2/2P2N2/PP1NB1PP/R1BQ1RK1 w - - 0 10" cases="c8,d5,e6"
La défense française, jouée par des générations de champions, porte cette règle comme une marque de naissance. Ses pions e6 et d5 sont sur des cases blanches, et le fou c8, fou de cases blanches, reste derrière eux comme derrière une grille. On l'appelle depuis longtemps le [[mauvais-fou|mauvais fou]] de la Française. Ses partisans le savent et la jouent quand même : ils ont leurs raisons, que tu verras dans les Limites.
:::

::: position fen="4k3/8/8/8/3B4/8/8/4K3 w - - 0 1"
Car l'histoire a un dernier chapitre. Vers 1990, un grand maître roumain, **Mihai Suba**, résume en une phrase ce que les forts joueurs avaient fini par remarquer : les mauvais fous protègent les bons pions. Le fou que l'on dit mauvais est souvent celui qui défend tout. La règle classique reste vraie ; elle n'est simplement pas toute la vérité.
:::

::: qcm reponse="c"
Pourquoi un fou peut-il être gêné par ses propres pions ?
- [a] Parce que ses propres pions peuvent le prendre s'il reste trop longtemps devant eux
- [b] Parce qu'il ne peut pas reculer
- [c] Parce qu'il reste toute la partie sur une seule couleur, celle de ses pions
:::

# Théorie

::: position fen="r1bq1rk1/pp1nbppp/2n1p3/2ppP3/3P1P2/2P2N2/PP1NB1PP/R1BQ1RK1 w - - 0 10" cases="c8,d5,e6,e2,d4,e5,f4" eval="+="
**Quoi.** Un fou est **mauvais** quand ses pions **centraux et bloqués** sont sur sa couleur : c'est la [[structure-de-pions|structure de pions]] qui le juge. Ici, les pions noirs d5 et e6 sont sur des cases blanches, et ils ne peuvent plus avancer : le fou c8 n'a aucune case. Un fou est **[[bon-fou|bon]]** quand ses pions sont sur l'autre couleur. Le fou e2 blanc est un fou de cases blanches, et les pions blancs d4, e5, f4 sont sur des cases noires : ses diagonales sont libres. Les Blancs sont mieux.
:::

::: position fen="2r5/p2bkp1p/4p1p1/1pNpP3/1P1P1P2/P5P1/5K1P/2R5 w - - 0 30" cases="b5,d5,e6,f7,g6,h7" eval="+="
**Pourquoi c'est grave.** Un fou attaque et défend sur sa couleur. Si ses pions occupent ces cases, il perd deux fois. D'abord, il a moins de cases pour bouger. Ensuite, les cases de l'autre couleur dans son propre camp restent sans gardien : ici, c5 et d6 sont noires, aucun pion noir ne pourra plus jamais les protéger, et le fou d7 ne les voit pas. Le cavalier blanc s'est installé en c5, un [[avant-poste]] au cœur de ces trous, et le fou d7 ne peut que garder ses pions. Les Blancs sont mieux.
:::

::: position fen="rn1qkbnr/pp3ppp/2p1p3/3pPb2/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 5" cases="f5" eval="="
**Mauvais n'est pas inactif.** Dans cette Caro-Kann, les pions noirs d5 et e6 sont sur des cases blanches : le fou f5 est techniquement mauvais. Mais il est sorti **devant** sa [[chaine-de-pions|chaîne de pions]] avant qu'elle ne se ferme, et il est très actif en f5. **Comment le reconnaître** : un mauvais fou est un problème quand il est **derrière** ses pions ; devant eux, il peut être une excellente pièce. La position est égale.
:::

::: position fen="rnbqkbnr/p1p2ppp/1p2p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 0 4" fleches="c8a6,a6f1"
**Comment soigner un mauvais fou.** Quatre remèdes, du plus simple au plus ambitieux :
1. **le sortir avant de fermer la chaîne** : le fou f5 de la Caro-Kann ;
2. **l'échanger** : ici, …b6 puis …Fa6 propose l'échange contre le bon fou blanc f1 ;
3. **changer la structure** : une poussée de pion (…c5, …f6) ouvre des diagonales ;
4. **le placer devant ses pions**, là où il est actif.

Et pour l'adversaire, l'inverse : **fixe** ses pions sur la couleur de son fou, et **garde** ton bon fou, ne l'échange pas contre son mauvais.
:::

::: position fen="rnbqk2r/pppnbppp/4p3/3pP1B1/3P4/2N5/PPP2PPP/R2QKBNR w KQkq - 1 6" fleches="g5e7" cases="d4,e5"
**Choisir les fous qui restent.** Dans cette française classique, les pions blancs d4 et e5 sont sur des cases noires. Le fou g5, sorti devant la chaîne, est actif ; mais une fois la chaîne fermée, un fou de cases noires aurait peu d'avenir dans le camp blanc. Les Blancs l'échangent contre le fou e7 noir, le **bon** fou des Noirs. Ce qui compte, ce sont les fous qui restent : aux Blancs le bon fou f1, aux Noirs le mauvais fou c8.
:::

::: position fen="8/p2bkp1p/4p1p1/1p1pP3/1P1P1P2/P2B2P1/5K1P/8 w - - 0 30" cases="b5,d5" eval="="
**Quand ça ne marche pas.** Le mauvais fou a un talent : il défend ses pions, qui sont sur sa couleur. Ici, fou d3 contre fou d7, bon fou contre mauvais fou. Pourtant, le fou d7 protège b5 et, avec le roi, les autres pions ; le roi blanc ne trouve aucune entrée. Stockfish juge la position égale. Un mauvais fou est une faiblesse **si** l'adversaire peut exploiter les cases de l'autre couleur ; sinon, c'est un défenseur.
:::

::: qcm reponse="a"
Quand dit-on qu'un fou est mauvais ?
- [a] Quand ses pions centraux bloqués sont sur sa couleur
- [b] Quand il a été développé trop tard, après les deux cavaliers et la dame
- [c] Quand il est sur la grande diagonale
> Ses propres pions lui ferment les routes, et les cases de l'autre couleur restent sans défense.
:::

# Démonstration

::: ligne fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" coups="e2e4 c7c6 d2d4 d7d5 e4e5 c8f5 g1f3 e7e6" camp="noirs"
**Sortir le fou avant de fermer la porte.** La Caro-Kann avance montre le premier remède. Regarde l'ordre des coups noirs.
- Les Blancs prennent le centre.
- Les Noirs préparent …d5 sans fermer la diagonale du fou c8 : le pion c6 la laisse ouverte.
- Deuxième pion blanc au centre.
- Les Noirs attaquent e4.
- Les Blancs avancent et fixent les pions noirs sur les cases blanches.
- Avant tout, le fou sort, **devant** la future chaîne de pions.
- Les Blancs se développent.
- Maintenant seulement, …e6 ferme la chaîne. Le fou est dehors, et il y restera actif.
:::

::: ligne fen="rnbqk2r/pppnbppp/4p3/3pP1B1/3P4/2N5/PPP2PPP/R2QKBNR w KQkq - 1 6" coups="g5e7 d8e7 f2f4"
**Choisir les fous qui restent.** Dans la française classique, les Blancs appliquent une variante du deuxième remède.
- Le fou g5 prend le bon fou noir, avant que la chaîne ne se referme sur lui.
- La dame reprend.
- Les Blancs renforcent leur chaîne d4-e5. Il leur reste le bon fou f1 ; il reste aux Noirs le mauvais fou c8.
:::

::: position fen="rnb1k2r/pppnqppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R2QKBNR b KQkq - 0 7" cases="c8,f1"
**Le bilan.** Compare les deux fous qui restent. Le fou f1 blanc a ses pions sur cases noires : il est bon. Le fou c8 noir a les siens sur cases blanches : il est mauvais. Le plan noir suivra la logique du module précédent : …c5 pour attaquer la chaîne, et peut-être …b6 et …Fa6 pour se débarrasser du fou c8.
:::

::: qcm reponse="b" fen="rnb1k2r/pppnqppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R2QKBNR b KQkq - 0 7"
Après l'échange des fous de cases noires, quel fou noir reste-t-il, et est-il bon ou mauvais ?
- [a] Le fou de cases noires, qui est bon
- [b] Le fou de cases blanches, qui est mauvais
- [c] Le fou de cases blanches, qui est bon, car il est encore sur sa case de départ
> Les pions noirs d5 et e6 sont sur des cases blanches : le fou c8 est derrière eux.
:::

# Exercices

::: coup fen="rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3" solution="c8f5" moteur="plan"
Tu as les Noirs. Tu joueras bientôt …e6. Avant, sors ton fou c8 devant ta future chaîne.
> Indice : le fou va en f5.
:::

::: coup fen="rnbqk2r/pppnbppp/4p3/3pP1B1/3P4/2N5/PPP2PPP/R2QKBNR w KQkq - 1 6" solution="g5e7" moteur="plan"
Tes pions d4 et e5 sont sur des cases noires. Échange ton fou de cases noires contre le bon fou noir : il te restera ton bon fou f1, et aux Noirs leur mauvais fou c8.
> Indice : le fou g5 prend en e7.
:::

::: coup fen="rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq - 0 4" solution="c8f5|c8g4" moteur="plan"
Tu as les Noirs. Ton pion e jouera bientôt …e6. Avant, sors ton fou c8.
> Indice : en f5 ou en g4.
:::

::: qcm reponse="b" fen="2r5/p2bkp1p/4p1p1/1pNpP3/1P1P1P2/P5P1/5K1P/2R5 w - - 0 30"
Pourquoi le cavalier c5 est-il si fort ici ?
- [a] Parce qu'il attaque directement le roi noir et menace un mat rapide
- [b] Aucun pion noir, aucun fou noir ne peut le chasser des cases noires
- [c] Parce qu'il défend le pion a3
> Les pions noirs sont sur cases blanches, le fou noir aussi : les cases noires sont à lui.
:::

::: qcm reponse="c"
Ton adversaire a un mauvais fou de cases blanches. Que fais-tu de ton propre fou de cases blanches, qui est bon ?
- [a] Tu l'échanges vite contre son mauvais fou
- [b] Tu le sacrifies pour ouvrir le jeu
- [c] Tu le gardes, et tu évites l'échange
> Échanger ton bon fou contre son mauvais le débarrasserait de sa plus mauvaise pièce.
:::

# Pièges

::: position fen="rnbqkbnr/pp3ppp/2p1p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 0 4" depart="rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3" avant="e7e6" cases="c8,d5,e6" eval="+="
**Fermer la porte avec le fou dedans.** Même Caro-Kann avance, mais les Noirs ont joué …e6 **avant** de sortir leur fou. Le fou c8 est enfermé derrière d5 et e6, comme dans une française, mais sans les avantages de la française. Un seul coup dans le mauvais ordre, et Stockfish donne déjà l'avantage aux Blancs.
:::

::: position fen="rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1P5/2P2PPP/R1BQKBNR b KQkq - 0 6" cases="b4,c5,d6,f8" eval="+="
**Échanger son bon fou à la légère.** Dans la Winawer, les Noirs ont pris le cavalier c3 avec leur fou de cases noires, leur **bon** fou. Il leur reste le mauvais. En échange, les [[pions-doubles|pions blancs sont doublés]] ; les Blancs, eux, gardent la [[paire-de-fous|paire de fous]]. Les Noirs savent pourquoi ils l'ont fait : c'est un choix, pas un oubli. Mais si tu échanges ton bon fou sans obtenir quelque chose de précis, les cases noires de ton camp deviennent des trous, et ton fou c8 restera seul. Ici, les Blancs sont un peu mieux.
:::

::: qcm reponse="a" fen="rnbqkbnr/pp3ppp/2p1p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 0 4"
Quelle erreur les Noirs ont-ils commise ici ?
- [a] Ils ont fermé leur chaîne avant de sortir leur fou c8
- [b] Ils ont joué …c6 au lieu de …e6 au premier coup, ce qui est toujours une faute
- [c] Ils n'ont pas encore roqué
> Après …e6, le fou c8 n'a plus de sortie ; il fallait jouer …Ff5 d'abord.
:::

# Limites

::: position fen="8/p2bkp1p/4p1p1/1p1pP3/1P1P1P2/P2B2P1/5K1P/8 w - - 0 30" cases="d7,b5,d5" eval="="
**Les mauvais fous protègent les bons pions.** Reprends cette finale. Le fou d7 est « mauvais », et pourtant il tient tout : il garde b5, il couvre les cases blanches où le fou blanc voudrait entrer. Stockfish juge la position égale. Un mauvais fou qui défend vaut parfois mieux qu'un bon fou qui n'a rien à attaquer.
:::

::: position fen="rn1qkbnr/pp3ppp/2p1p3/3pPb2/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 5" cases="f5,c8" eval="="
**Bon ou mauvais, ce n'est pas tout.** Un fou se juge aussi par son activité. Le fou f5 est techniquement mauvais, mais il est plus actif que le bon fou f1 blanc, encore à la maison. La structure dit si un fou est bon ou mauvais ; la position dit s'il est utile. La position est égale.
:::

::: qcm reponse="c"
Un mauvais fou est-il toujours une faiblesse ?
- [a] Oui, il faut l'échanger à tout prix, même contre un cavalier mal placé
- [b] Oui, sauf en finale
- [c] Non, il défend souvent ses pions et peut être actif devant sa chaîne
> La règle classique dit où sont les problèmes ; il faut encore que l'adversaire puisse en profiter.
:::

# Évaluation

::: qcm reponse="d"
Les pions noirs sont en d5, e6 et f7, tous sur des cases blanches. Lequel des fous noirs est mauvais ?
- [a] Le fou de cases noires
- [b] Aucun, tant qu'ils n'ont pas bougé
- [c] Les deux
- [d] Le fou de cases blanches
> Le fou de cases blanches a ses pions sur sa couleur : ils lui ferment les routes.
:::

::: coup fen="r4rk1/pp3p1p/1q1p1Pp1/8/4P3/2N5/PPPQ2PP/1K1R3R w - - 0 20" solution="d2h6"
Les Noirs n'ont plus leur fou de cases noires. Les cases noires autour de leur roi n'ont plus de gardien. Mate en trois coups.
> Indice : la dame en h6 menace g7.
:::

::: coup fen="r4rk1/pp1q1p1p/2npb1p1/8/4N3/3B4/PPP2PPP/R2Q1RK1 w - - 0 14" solution="e4f6"
Les Noirs ont un seul fou, de cases blanches. Profite d'un trou sur une case noire.
> Indice : une fourchette avec échec.
:::

::: coup fen="4r1k1/pq3ppp/1np1p3/8/4N3/8/PPQ2PPP/3R2K1 w - - 0 20" solution="e4d6"
La case d6 est noire, et aucun pion noir ne peut plus la contrôler. Installe-toi avec gain de matériel.
> Indice : le cavalier attaque deux pièces à la fois.
:::

::: coup fen="rnbqkbnr/p1p2ppp/1p2p3/3pP3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq - 1 4" solution="c8a6" moteur="plan"
Tu as les Noirs. Ton fou c8 est mauvais. Propose son échange contre le bon fou blanc.
> Indice : le fou va en a6.
:::

::: coup fen="rnbq1rk1/p1p1bpp1/1p2pn1p/3p4/2PP3B/2N1PN2/PP2BPPP/R2QK2R b KQ - 1 8" solution="c8b7" moteur="plan"
Tu as les Noirs. Ton fou c8 est enfermé derrière e6. Donne-lui la grande diagonale.
:::

::: qcm reponse="b"
Comment rendre mauvais le fou de cases blanches de ton adversaire ?
- [a] En échangeant ton fou de cases noires
- [b] En fixant ses pions centraux sur des cases blanches
- [c] En mettant tes propres pions sur des cases blanches
> Des pions bloqués sur la couleur de son fou lui ferment les routes pour longtemps.
:::

::: qcm reponse="a"
Ton fou est mauvais, mais il est sorti devant ses pions et attaque. Que conclure ?
- [a] Il est mauvais par la structure, mais actif : c'est une bonne pièce
- [b] Il faut l'échanger tout de suite
- [c] Il faut le ramener derrière ses pions pour les protéger, c'est son seul rôle
> Le problème d'un mauvais fou, c'est d'être enfermé ; devant sa chaîne, il respire.
:::

::: qcm reponse="c"
Pourquoi échanger son mauvais fou contre le bon fou adverse est-il si souvent un bon échange ?
- [a] Parce que cela gagne un pion
- [b] Parce que les fous valent toujours un peu moins que les cavaliers au milieu de partie
- [c] On se débarrasse de sa plus mauvaise pièce, l'adversaire de sa meilleure
> Un échange se juge par les pièces qui restent : ici, il reste un bon fou d'un côté, un mauvais de l'autre.
:::

# À retenir

::: position fen="r1bq1rk1/pp1nbppp/2n1p3/2ppP3/3P1P2/2P2N2/PP1NB1PP/R1BQ1RK1 w - - 0 10" cases="c8,d5,e6"
**Bon et mauvais fou.** Un fou est mauvais quand ses pions centraux bloqués sont sur sa couleur (le fou c8 derrière d5 et e6), bon quand ils sont sur l'autre couleur (le fou e2).
:::

::: position fen="2r5/p2bkp1p/4p1p1/1pNpP3/1P1P1P2/P5P1/5K1P/2R5 w - - 0 30" cases="c5,d4,e5"
**Deux défauts à la fois.** Le mauvais fou a peu de cases, et les cases de l'autre couleur restent sans gardien : une pièce adverse s'y installe.
:::

::: position fen="rnbqkbnr/p1p2ppp/1p2p3/3pP3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq - 1 4" fleches="c8a6"
**Les remèdes** : sortir le fou avant de fermer la chaîne, l'échanger contre le bon fou adverse, changer la structure, le placer devant ses pions.
:::

::: position fen="8/p2bkp1p/4p1p1/1p1pP3/1P1P1P2/P2B2P1/5K1P/8 w - - 0 30" cases="d7,b5"
**Les mauvais fous protègent les bons pions.** Un mauvais fou qui défend tout peut suffire à tenir ; il n'est une faiblesse que si l'adversaire peut exploiter les cases de l'autre couleur.
:::

# Bonus

::: coup fen="rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq - 0 3" solution="c1f4|c1g5" moteur="plan"
Tu joueras bientôt e3. Avant, sors ton fou c1 devant tes pions.
> Indice : en f4 ou en g5.
:::

::: coup fen="rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq - 0 4" solution="c8f5" moteur="plan"
Tu as les Noirs. Sors ton fou c8 en attaquant le cavalier e4, avant de jouer …e6.
:::

::: coup fen="rn1qkbnr/pp2pppp/2p5/3pPb2/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq - 2 4" solution="e7e6" moteur="plan"
Tu as les Noirs. Ton fou est sorti en f5. Maintenant, tu peux fermer ta chaîne de pions sans l'enfermer.
:::

::: coup fen="rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq - 2 5" solution="e7e6" moteur="plan"
Tu as les Noirs. Même idée dans la Slave : ton fou est dehors, ferme maintenant ta chaîne.
:::

::: coup fen="rnbqk2r/pp4pp/2pbpn2/3p1p2/2PP4/1P3NP1/P3PPBP/RNBQ1RK1 b kq - 0 7" solution="b7b6" moteur="plan"
Tu as les Noirs. Dans ce Stonewall, ton fou c8 est enfermé derrière d5 et e6. Prépare sa sortie par b7 ou a6.
> Indice : un pas de pion lui ouvre les cases b7 et a6.
:::

::: coup fen="r1b2rk1/pp1nqppp/2p1p3/8/2BP4/2R1PN2/PP3PPP/3Q1RK1 b - - 0 12" solution="e6e5" moteur="plan"
Tu as les Noirs. Ton fou c8 étouffe derrière le pion e6. Change la structure : avance ce pion, et la diagonale c8-h3 s'ouvrira dès que ton cavalier d7 aura bougé.
> Indice : le pion e avance d'une case.
:::

::: qcm reponse="b"
À qui doit-on la formule « les mauvais fous protègent les bons pions » ?
- [a] Philidor
- [b] Mihai Suba
- [c] Steinitz
> Un grand maître roumain qui, vers 1990, nuançait la règle classique.
:::

::: qcm reponse="d"
Quelle règle classique permet d'éviter un mauvais fou ?
- [a] Jouer tous ses pions sur les cases blanches
- [b] Échanger ses fous le plus tôt possible
- [c] Garder tous ses pions sur leur case de départ le plus longtemps possible
- [d] Placer ses pions sur la couleur que son fou ne voit pas
> Le fou garde ses routes libres, et les pions tiennent les cases qu'il ne voit pas.
:::

::: qcm reponse="a"
Dans la française classique, pourquoi les Blancs jouent-ils Fxe7 ?
- [a] Pour éliminer le bon fou noir et garder leur bon fou f1 contre le mauvais fou c8
- [b] Pour gagner un pion
- [c] Parce que le fou g5 était attaqué par un pion
> Après l'échange, les Blancs ont le bon fou f1 (leurs pions sont sur cases noires), les Noirs le mauvais fou c8 (leurs pions sont sur cases blanches).
:::

::: qcm reponse="c"
Un camp n'a plus de fou de cases noires. Où cherches-tu des cibles ?
- [a] Sur les cases blanches de son camp
- [b] Uniquement sur la dernière rangée
- [c] Sur les cases noires de son camp, surtout autour du roi
> Personne ne peut plus disputer les cases noires : ce sont des trous pour tes pièces.
:::

::: qcm reponse="b"
Quelle différence y a-t-il entre un fou mauvais et un fou passif ?
- [a] Aucune, ce sont deux mots pour la même chose
- [b] Mauvais dépend des pions ; passif dépend de la place du fou
- [c] Un fou mauvais est toujours plus actif qu'un fou passif
> Un fou mauvais peut être actif s'il est devant ses pions ; un bon fou peut être passif s'il reste à la maison.
:::

::: qcm reponse="d"
Dans la Caro-Kann avance, pourquoi le fou sort-il en f5 avant …e6 ?
- [a] Pour attaquer le roi blanc avant qu'il n'ait pu roquer côté roi
- [b] Pour protéger le pion d5
- [c] Pour pouvoir roquer plus vite
- [d] Pour ne pas rester enfermé derrière les pions d5 et e6
> Après …e6, la porte serait fermée ; le fou sort d'abord.
:::
