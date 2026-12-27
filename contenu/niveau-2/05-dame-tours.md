---
id: n2-dame-tours
titre: Dame et tours
ordre: 5
---
# Histoire

En 1895, à Londres, un jeune Allemand, futur docteur en mathématiques, donne une série de conférences sur les échecs. Il s'appelle **Emanuel Lasker**, il vient de devenir champion du monde, et il gardera ce titre vingt-sept ans, plus longtemps que quiconque avant ou après lui.

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" cases="d1,a1,h1,d8,a8,h8"
L'année suivante, ses leçons deviennent un petit livre au titre modeste, *Le Bon Sens aux échecs*. On n'y trouve ni formules secrètes ni [[variante|variantes]] interminables, mais des conseils d'une simplicité désarmante : sortir les cavaliers avant les fous, ne pas jouer deux fois la même pièce, et surtout **ne pas sortir la dame trop tôt**.

Pourquoi tant de prudence envers la pièce la plus puissante ? Justement parce qu'elle est la plus puissante. Chaque pièce adverse qui l'attaque gagne un [[temps]], et la dame, trop précieuse pour se laisser échanger, doit fuir devant le dernier des cavaliers. Quant aux tours, elles attendent en réserve, comme une garde lourde : elles n'entrent en scène que lorsque les lignes s'ouvrent.
:::

::: qcm reponse="c"
Quel conseil Lasker donnait-il à propos de la dame ?
- [a] La sortir dès le premier coup
- [b] L'échanger le plus vite possible
- [c] Ne pas la sortir trop tôt
> Trop précieuse, elle se fait chasser par les pièces adverses, qui se développent en gagnant des temps.
:::

# Théorie

::: position fen="rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2" avant="e2e4 e7e5 d1h5" fleches="h5e5,h5f7"
On n'ouvre pas le bal avec la dame. Après 1.e4 e5 2.Dh5, la dame blanche menace déjà e5 et vise f7. Impressionnant ? Pas longtemps. Les Noirs vont défendre en se développant (…Cc6, …g6, …Cf6), et chaque pièce noire qui sort chassera la dame un peu plus loin. Une dame sortie trop tôt donne des temps à l'adversaire.
:::

::: position fen="rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N5/PPQ1PPPP/R1B1KBNR b KQkq - 3 4" avant="d2d4 g8f6 c2c4 e7e6 b1c3 f8b4 d1c2" cases="c2"
**Où placer la dame.** Une fois les [[piece-mineure|pièces mineures]] en route, la dame quitte d1 pour une case **modeste** et sûre, où aucune pièce mineure ne viendra la chasser : e2, c2, d2 (ou e7, c7, d7 pour les Noirs). Ici, dans la Nimzo-indienne, 4.Dc2 protège le cavalier c3, contrôle e4, et libère la première [[rangée]].
:::

::: position fen="r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQR1K1 b - - 2 7" cases="e1,e4,e5"
**Les tours.** Ce sont les dernières à entrer en jeu : il leur faut des lignes ouvertes, et au début toutes les [[colonne|colonnes]] sont fermées par les pions. On les **relie** ([[roque]], puis dame déplacée), et on les place sur les colonnes qui **vont** s'ouvrir. Ici, dans l'Italienne, la tour e1 soutient le pion e4 et attend que la colonne e s'ouvre après la poussée d4.

**La méthode**, pour les pièces lourdes :
1. la dame sort après les pièces mineures, sur une case modeste où rien ne la chasse ;
2. ne va pas chercher un pion lointain avec la dame (b2, b7) tant que tes pièces ne sont pas prêtes ;
3. relie tes tours : roque, puis dégage la première rangée ;
4. place tes tours sur les colonnes du [[centre]], qui vont s'ouvrir, ou sur une colonne déjà ouverte.
:::

::: qcm reponse="b"
Où la dame est-elle bien placée après le [[développement]] des pièces mineures ?
- [a] En h5 ou en a4, le plus loin possible
- [b] Sur une case modeste et sûre
- [c] Toujours en d1
> Une case modeste : elle n'y est pas chassée, et la première rangée se libère pour les tours.
:::

# Démonstration

::: position fen="r1bqkb1r/pppp1p1p/2n2np1/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 2 5" avant="e2e4 e7e5 d1h5 b8c6 f1c4 g7g6 h5f3 g8f6" cases="c6,f6,g6" eval="="
Suivons la dame impatiente : **1.e4 e5 2.Dh5 Cc6 3.Fc4 g6 4.Df3 Cf6**. La dame a déjà joué deux fois. Les Noirs ont répondu à chaque menace par un coup utile : deux cavaliers sortis, et le pion g6 prépare …Fg7. Les Blancs n'ont aucun avantage, et leur dame se tient en f3, sur la case de leur meilleur cavalier.
:::

::: position fen="rn2kb1r/ppp1pppp/5n2/q4b2/3P4/2N2N2/PPP2PPP/R1BQKB1R w KQkq - 3 6" cases="a5" eval="+="
L'exception qui confirme la règle : la **Scandinave**, 1.e4 d5 2.exd5 Dxd5. Ici, la dame noire sort tôt, mais par nécessité, pour reprendre son pion. Après 3.Cc3, elle choisit une case sûre, **a5**, d'où aucune pièce mineure ne la chasse facilement, et les Noirs se développent ensuite normalement. Les Blancs gardent un petit avantage de développement : c'est le prix de la sortie précoce.
:::

::: position fen="r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQR1K1 b - - 2 7" fleches="d3d4"
Et voici les tours au travail. Les Blancs ont roqué, joué c3 et d3, puis **Te1**. Quand ils pousseront d4, la colonne e risque de s'ouvrir : la tour y sera déjà, prête à presser e5 ou à soutenir e4. Une tour bien placée dans l'ouverture n'agit pas encore ; elle attend au bon endroit.
:::

::: qcm reponse="a" fen="r1bqkb1r/pppp1p1p/2n2np1/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 2 5"
Après 2.Dh5 Cc6 3.Fc4 g6 4.Df3 Cf6, qu'ont gagné les Noirs ?
- [a] Des temps de développement
- [b] Un pion
- [c] La dame blanche, prise par un cavalier
> Chaque coup noir a paré une menace en développant une pièce.
:::

# Exercices

::: coup fen="r1bqkb1r/pppp1p1p/2n2np1/4p3/2B1P3/1Q6/PPPP1PPP/RNB1K1NR b KQkq - 3 5" solution="c6d4"
Tu as les Noirs. La dame blanche a fait le tour du propriétaire : h5, f3, et maintenant b3. Récompense tant d'énergie.
> Indice : un cavalier attaque la dame et menace c2.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="d7d5 e4d5 d8d5 b1c3 d5a5" moteur="ouverture"
Tu as les Noirs. Joue la Scandinave : reprends ton pion avec la dame, puis mets-la à l'abri quand le cavalier la chasse.
> Indice : …d5, …Dxd5, puis …Da5.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="d2d4 g8f6 c2c4 e7e6 b1c3 f8b4 d1c2" moteur="ouverture"
Contre la Nimzo-indienne, place ta dame sur une case modeste qui protège le cavalier cloué.
> Indice : d4, c4, Cc3, puis Dc2.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 e1g1 g8f6 d2d3 d7d6 c2c3 e8g8 f1e1" moteur="ouverture"
Joue une Italienne tranquille jusqu'au bout : développement, roque, c3 et d3, puis la tour sur la colonne qui s'ouvrira.
> Indice : e4, Cf3, Fc4, O-O, d3, c3, Te1.
:::

::: qcm reponse="c"
Pourquoi les tours entrent-elles en jeu en dernier ?
- [a] Parce qu'elles sont faibles
- [b] Parce que les règles l'imposent avant le roque
- [c] Il leur faut des colonnes ouvertes
> On les relie, puis on les place sur les colonnes qui vont s'ouvrir.
:::

::: qcm reponse="a"
Dans la Scandinave, pourquoi la dame noire va-t-elle en a5 après 3.Cc3 ?
- [a] C'est une case sûre
- [b] Pour menacer le mat
- [c] Pour protéger le roi contre un échec en h4
> Sortie par nécessité, la dame se met à l'abri pour laisser les autres pièces se développer.
:::

# Pièges

::: position fen="rnb1kbnr/pp2pppp/8/2pp4/3P1B2/2N1P3/PqP2PPP/R2QKBNR w KQkq - 0 5" avant="d2d4 d7d5 c1f4 c7c5 e2e3 d8b6 b1c3 b6b2" cases="b2"
**La dame gourmande en b2.** Dans ce Système de Londres, les Noirs ont joué …Db6, puis pris le pion b2. Délicieux, sans doute. Mais la dame est maintenant très loin de son camp, et les Noirs n'ont développé que leur dame. Les Blancs n'ont même pas besoin de la chasser : ils peuvent frapper ailleurs.
:::

::: position fen="rnb1kbnr/pp2pppp/8/2pp4/3P1B2/2N1P3/PqP2PPP/R2QKBNR w KQkq - 0 5" avant="d2d4 d7d5 c1f4 c7c5 e2e3 d8b6 b1c3 b6b2" suite="c3d5" fleches="c3d5,d5c7"
**5.Cxd5!** prend un pion et menace **Cc7+**, une [[fourchette]] du roi e8 et de la tour a8. La dame b2, trop loin, ne défend rien. Moralité : un pion pris par la dame se paie souvent en temps, et les temps se paient en pièces.
:::

::: coup fen="rnb1kbnr/pp2pppp/8/2pp4/3P1B2/2N1P3/PqP2PPP/R2QKBNR w KQkq - 0 5" solution="c3d5"
La dame noire s'est offert le pion b2. Félicite-la : profite de son absence.
> Indice : c'est un cavalier qui joue, et il prend.
:::

# Limites

::: position fen="r1bk1b1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 w - - 0 9" eval="="
**Les dames peuvent aussi partir tôt.** Dans la défense **Berlinoise** de l'Espagnole, les dames s'échangent dès le huitième coup. Le roi noir a perdu le roque, mais sans dames il ne craint plus grand-chose, et les Noirs ont la [[paire de fous]]. La position est égale. En 2000, Vladimir Kramnik en fait un mur infranchissable et prend le titre mondial à Garry Kasparov.
:::

::: position fen="rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq - 2 4" cases="a5"
Et la Scandinave montre qu'une dame peut sortir tôt si elle trouve aussitôt un abri. La règle de Lasker n'interdit rien : elle rappelle un prix. On peut le payer, en sachant ce qu'on achète.
:::

::: qcm reponse="b"
Dans la Berlinoise, pourquoi les Noirs acceptent-ils de perdre le roque ?
- [a] Parce que le roque est interdit après un échange de dames
- [b] Sans dames, leur roi ne craint plus rien
- [c] Parce qu'ils gagnent un pion
> Sans dames, le roi peut rester au centre ; c'est même une bonne case en [[finale]].
:::

# Évaluation

::: coup fen="r1b1kbnr/pppp1ppp/2n5/4P3/8/2B2N2/PqP1PPPP/RN1QKB1R b KQkq - 1 6" solution="f8b4 d1d2 b4c3 d2c3 b2c1"
Tu as les Noirs, dans le [[gambit]] Englund (1.d4 e5). Ta dame a pris b2, et les Blancs croient l'enfermer avec Fc3. Trouve le coup qui gagne ; si les Blancs s'interposent avec la dame, va jusqu'au mat.
> Indice : cloue le fou c3, prends-le, puis la dame entre en c1.
:::

::: coup fen="rn1qkb1r/ppp2ppp/5n2/4p3/2B1P3/5Q2/PPP2PPP/RNB1K2R w KQkq - 2 7" solution="f3b3"
Gagne du matériel avec une [[attaque double]] de la dame.
:::

::: coup fen="r1b1kb1r/pp1n1ppp/2p1p3/q2p2B1/2PPn3/2NBPN2/PP3PPP/R2Q1RK1 b kq - 5 8" solution="e4g5"
Tu as les Noirs, dans la défense Cambridge Springs du Gambit dame refusé. Ta dame a5 et le fou g5 sont sur la même rangée ; seul ton pion d5 les sépare. Gagne une pièce.
> Indice : prends le fou g5 ; après la reprise, …dxc4 attaquera le fou d3 pendant que ta dame vise g5.
:::

::: qcm reponse="c"
Lequel de ces coups de dame est le plus sain dans l'ouverture ?
- [a] Dh5 au deuxième coup
- [b] Dxb7, loin de son camp, avant le développement
- [c] De2 après la sortie des pièces mineures
> Une case modeste, après le développement : la dame n'y perd pas de temps.
:::

::: qcm reponse="a"
Que veut dire « relier les tours » ?
- [a] Libérer la rangée pour que les tours se protègent
- [b] Mettre les deux tours sur la même diagonale
- [c] Échanger une tour contre une pièce mineure
> Roque, puis dame déplacée : plus rien ne sépare les tours.
:::

::: qcm reponse="b"
Où placer une tour dans l'ouverture, avant que le centre ne s'ouvre ?
- [a] Sur la colonne a, toujours, pour soutenir le pion
- [b] Sur une colonne centrale qui va s'ouvrir
- [c] Devant ses propres pions
> Elle attend au bon endroit le moment où la colonne s'ouvrira.
:::

::: qcm reponse="c"
Combien d'années Lasker a-t-il gardé le titre de champion du monde ?
- [a] Cinq
- [b] Douze
- [c] Vingt-sept
> De 1894 à 1921 : le plus long règne de l'histoire.
:::

::: qcm reponse="a"
Pourquoi une dame sortie trop tôt fait-elle perdre du temps ?
- [a] Les pièces adverses la chassent
- [b] Elle bloque le roque
- [c] Elle ne peut plus revenir en d1 à cause des pions
> Chaque attaque contre elle est un temps gagné par l'adversaire.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 d7d5 e4d5 d8d5 b1c3" moteur="ouverture"
Contre la Scandinave, prends le pion, puis gagne un temps sur la dame qui l'a repris.
:::

# À retenir

::: position fen="rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2" fleches="h5e5,h5f7"
**Pas de dame trop tôt** : chaque pièce adverse qui la chasse se développe en gagnant un temps.
:::

::: position fen="rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N5/PPQ1PPPP/R1B1KBNR b KQkq - 3 4" cases="c2"
**Une case modeste** pour la dame, après les pièces mineures : e2, c2, d2. Elle y est sûre et libère la première rangée.
:::

::: position fen="r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQR1K1 b - - 2 7" cases="e1,e4,e5"
**Les tours en dernier** : on les relie, puis on les place sur les colonnes du centre qui vont s'ouvrir.
:::

::: position fen="rnb1kbnr/pp2pppp/8/2pp4/3P1B2/2N1P3/PqP2PPP/R2QKBNR w KQkq - 0 5" cases="b2"
**Un pion lointain pris par la dame** se paie en temps : pendant qu'elle mange, l'adversaire frappe ailleurs.
:::

# Bonus

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 e7e5 g1f3 b8c6 f1b5 g8f6 e1g1 f6e4 d2d4 e4d6 b5c6 d7c6 d4e5 d6f5 d1d8 e8d8" moteur="ouverture"
Joue la Berlinoise jusqu'à l'échange des dames.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e5 d1h5 b8c6 f1c4 g7g6 h5f3 g8f6" moteur="ouverture"
Tu as les Noirs. La dame blanche sort en h5. Défends-toi en développant tes pièces, coup après coup.
> Indice : …Cc6, …g6, …Cf6.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 b8d7 e2e3 c7c6 g1f3" moteur="ouverture"
Joue le Gambit dame refusé jusqu'à la position de la Cambridge Springs.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e5 g1f3 b8c6 f1b5 g8f6" moteur="ouverture"
Tu as les Noirs. Contre l'Espagnole, choisis la Berlinoise : le cavalier f6 attaque e4.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="d7d5 e4d5 d8d5 b1c3 d5a5 d2d4 g8f6 g1f3 c7c6 f1c4 c8f5" moteur="ouverture"
Avec les Noirs, joue la Scandinave : ta dame sort tôt, alors mets-la vite sur une case sûre, en a5, puis développe tes pièces mineures.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8 g1f3 b8d7 a1c1" moteur="ouverture"
Avec les Blancs, joue le Gambit dame : pièces mineures, roque préparé, puis la tour en c1, sur la colonne qui va s'ouvrir. La dame reste en d1.
:::

::: qcm reponse="c"
Dans le piège du Londres (…Dxb2), quelle fourchette menace 5.Cxd5 ?
- [a] Cf6+, roi et dame
- [b] Ce7, roi et fou
- [c] Cc7+, roi et tour a8
> Le cavalier en c7 attaque e8 et a8.
:::

::: qcm reponse="b"
Dans la Nimzo-indienne, que fait 4.Dc2 ?
- [a] Il menace le mat
- [b] Il protège le cavalier c3
- [c] Il attaque le fou b4 en passant par la diagonale
> Si …Fxc3, la dame reprend sans doubler les pions.
:::

::: qcm reponse="a"
Dans le gambit Englund (1.d4 e5), quel est le danger pour les Blancs ?
- [a] La dame noire entre en b2
- [b] Le pion e5 fait dame
- [c] Les Blancs ne peuvent plus roquer
> Le fou c3 cloué puis pris, et la dame mate en c1 : un piège à connaître.
:::

::: qcm reponse="c"
Quand une dame peut-elle sortir tôt sans faute ?
- [a] Jamais
- [b] Toujours
- [c] Quand elle reprend du matériel en sécurité
> Comme dans la Scandinave avec …Da5.
:::

::: qcm reponse="b"
Dans la Cambridge Springs, que vise la dame noire en a5 ?
- [a] Le roi blanc
- [b] Le cavalier c3, cloué, et le fou g5
- [c] Le pion h2
> Elle cloue le cavalier c3 et regarde le fou g5 : deux cibles.
:::

::: qcm reponse="a"
Dans l'Italienne, pourquoi Te1 avant d4 ?
- [a] Pour placer la tour sur la future colonne ouverte
- [b] Pour préparer le grand roque, interdit avec la tour en f1
- [c] Pour attaquer le pion a7
> La tour attend sur la colonne qui va s'ouvrir.
:::
