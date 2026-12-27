---
id: n2-petrov-philidor
titre: Petrov et Philidor
ordre: 13
repertoire: true
---
# Histoire

Contre 2.Cf3, la plupart des joueurs défendent e5 avec un cavalier. Deux défenses font un autre choix, et chacune porte le nom d'un homme.

::: position fen="rnbqkb1r/ppp2ppp/3p1n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq - 2 4"
Au XVIIIᵉ siècle, **François-André Danican Philidor** est à la fois compositeur d'opéras et le plus fort joueur de son temps. Il écrit un livre resté célèbre, où il affirme que les pions sont l'âme des échecs. Sa défense, 2…d6, suit cette idée : un pion solide protège e5, et les pièces viendront ensuite. Philidor étonnait aussi le public en jouant plusieurs parties à la fois sans voir l'échiquier.
:::

::: position fen="rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3" avant="e2e4 e7e5 g1f3 g8f6" fleches="f6e4,f3e5"
Au siècle suivant, le Russe **Alexandre Petrov** analyse une réponse plus insolente : 2…Cf6. Les Noirs ne défendent pas e5, ils attaquent e4. Les deux camps se menacent l'un l'autre, comme deux voisins qui s'empruntent mutuellement leur tondeuse. Cette défense, aussi appelée **partie russe**, est devenue l'une des plus solides du haut niveau : elle sert souvent à annuler avec les Noirs.
:::

::: qcm reponse="b"
Quelle idée de Philidor sa défense 2…d6 met-elle en pratique ?
- [a] Attaquer le roi blanc au plus vite avec les pièces
- [b] Les pions sont l'âme des échecs
- [c] Échanger toutes les pièces
> Philidor était aussi compositeur d'opéras.
:::

# Théorie

::: position fen="rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3" avant="e2e4 e7e5 g1f3 g8f6" suite="f3e5 d7d6 e5f3 f6e4" fleches="f6e4,f3e5"
**La Petrov : la symétrie.** Après 2…Cf6, les Blancs prennent souvent 3.Cxe5. Les Noirs ne doivent pas reprendre tout de suite en e4 : ils jouent d'abord **3…d6**, qui chasse le cavalier, puis 4.Cf3 Cxe4. Le matériel est égal, et la position est très solide.
:::

::: position fen="rnbqkb1r/ppp2ppp/8/3p4/3Pn3/3B1N2/PPP2PPP/RNBQK2R b KQkq - 1 6" avant="e2e4 e7e5 g1f3 g8f6 f3e5 d7d6 e5f3 f6e4 d2d4 d6d5 f1d3" eval="="
**La ligne principale.** Après 5.d4 d5 6.Fd3, le cavalier noir e4 est bien installé, appuyé par le pion d5. Les Noirs développent leur fou (…Fe7 ou …Fd6), [[roque|roquent]], et la position reste équilibrée. Les Blancs ont seulement un léger avantage de trait.
:::

::: position fen="rnbqkb1r/ppp2ppp/3p1n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq - 2 4" fleches="d6e5"
**La Philidor : le pion d6.** Après 2…d6 3.d4, les Noirs ont deux plans. Ils peuvent céder le [[centre]] (3…exd4) et jouer avec leurs pièces. Ou ils peuvent **tenir e5** avec …Cf6, …Cbd7, …Fe7 et …c6 : c'est la **position du Lion**, solide mais un peu étroite.
:::

::: position fen="r1bqkb1r/pppn1ppp/3p1n2/4P3/2B1P3/5N2/PPP2PPP/RNBQK2R b KQkq - 0 5" fleches="d1d8"
**Le danger de la Philidor : la [[colonne]] d.** Si le pion d6 disparaît par un échange (dxe5, puis …dxe5), la colonne d s'ouvre entre les deux dames. Une pièce qui donne [[échec]] peut alors faire tomber la dame noire. Il faut regarder la colonne d à chaque échange.

**La méthode**, avec les Noirs :
1. dans la Petrov, chasse le cavalier e5 avec …d6 avant de prendre e4 ;
2. dans la Philidor, tiens e5 avec tes pièces, ou cède le centre franchement ;
3. après chaque échange au centre, vérifie la colonne e et la colonne d.
:::

::: qcm reponse="a"
Dans la Petrov, pourquoi les Noirs jouent-ils 3…d6 avant de prendre e4 ?
- [a] Pour chasser le cavalier e5
- [b] Pour préparer le grand roque, plus sûr dans cette ouverture
- [c] Pour gagner un pion
> Le cavalier recule en f3, puis …Cxe4 rétablit l'égalité matérielle.
:::

# Démonstration

::: ligne fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" coups="e2e4 e7e5 g1f3 g8f6 f3e5 f6e4 d1e2 d8e7 e2e4 d7d6 d2d4 d6e5 d4e5" camp="noirs"
La ligne qui suit montre ce qu'il ne faut pas faire avec les Noirs. Avance avec ▶ et lis chaque commentaire.
- Le pion prend le centre.
- Les Noirs répondent au centre.
- Le cavalier attaque e5.
- Au lieu de défendre, les Noirs attaquent e4 : c'est la défense Petrov.
- Les Blancs prennent le pion.
- La copie de trop. Le bon coup est 3…d6, qui chasse d'abord le cavalier.
- La dame attaque le cavalier e4, sur la colonne du roi noir.
- Les Noirs défendent ; 4…Cf6?? perdrait la dame après 5.Cc6+, un [[attaque-a-la-decouverte|échec à la découverte]].
- Les Blancs reprennent le pion.
- Le cavalier e5, coincé entre les deux dames, est attaqué.
- Les Blancs le protègent.
- Les Noirs regagnent la pièce.
- Les Blancs reprennent ; ils gardent un petit avantage.
:::

::: position fen="rnb1kb1r/ppp1qppp/8/4P3/4Q3/8/PPP2PPP/RNB1KB1R b KQkq - 0 7" avant="e2e4 e7e5 g1f3 g8f6 f3e5 f6e4 d1e2 d8e7 e2e4 d7d6 d2d4 d6e5 d4e5" eval="+="
**La symétrie ne pardonne pas.** Si les Noirs prennent trop tôt (3…Cxe4), la colonne e devient dangereuse : après 4.De2 De7 5.Dxe4 d6 6.d4 dxe5 7.dxe5, les Blancs ont gardé un petit avantage. Les Noirs doivent répondre précisément (…Cc6) pour limiter les dégâts.
:::

::: position fen="rnbq1rk1/ppp1bppp/3p1n2/8/2BNP3/2N5/PPP2PPP/R1BQ1RK1 b - - 6 7" avant="e2e4 e7e5 g1f3 d7d6 d2d4 e5d4 f3d4 g8f6 b1c3 f8e7 f1c4 e8g8 e1g1" suite="f6e4 c3e4 d6d5" fleches="f6e4" eval="="
**Céder le centre.** Dans la Philidor avec 3…exd4 4.Cxd4 Cf6 5.Cc3 Fe7 6.Fc4 O-O 7.O-O, les Blancs ont plus d'espace, mais les Noirs ont une petite astuce : 7…Cxe4! 8.Cxe4 d5, et la [[fourchette]] de pion regagne la pièce. La position est égale.
:::

::: position fen="r1bq1rk1/pp1nbppp/2pp1n2/4p3/P1BPP3/2N2N2/1PP2PPP/R1BQR1K1 b - - 0 8" eval="="
**La position du Lion.** Les Noirs tiennent e5 avec le pion d6, le cavalier d7 et le fou e7. Le pion c6 prépare …b5 ou …Dc7. Les Blancs ont plus d'espace, mais les Noirs n'ont aucune faiblesse. C'est une forteresse patiente, et la patience est une arme.
:::

::: qcm reponse="c" fen="rnbq1rk1/ppp1bppp/3p1n2/8/2BNP3/2N5/PPP2PPP/R1BQ1RK1 b - - 6 7"
Pourquoi 7…Cxe4 ne perd-il pas une pièce ?
- [a] Parce que le cavalier c3 est cloué
- [b] Parce que le pion e4 n'était protégé par aucune pièce
- [c] À cause de la fourchette …d5
> La fourchette de pion regagne la pièce.
:::

# Exercices

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e5 g1f3 g8f6 f3e5 d7d6 e5f3 f6e4 d2d4 d6d5 f1d3 f8e7" moteur="ouverture"
Tu as les Noirs. Joue la Petrov : attaque e4, chasse le cavalier e5 avant de prendre, puis soutiens ton cavalier e4 et développe ton fou.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e5 g1f3 d7d6 d2d4 e5d4 f3d4 g8f6 b1c3 f8e7 f1c4 e8g8 e1g1 f6e4" moteur="ouverture"
Tu as les Noirs. Joue la Philidor en cédant le centre, roque, puis trouve l'astuce au centre.
:::

::: qcm reponse="b"
Dans la Philidor, que s'appelle la position où les Noirs tiennent e5 avec …Cbd7, …Fe7 et …c6 ?
- [a] La position du Dragon
- [b] La position du Lion
- [c] La position du Hérisson
> Une forteresse patiente.
:::

::: qcm reponse="a"
Dans la Petrov, que font les Blancs après 3…Cxe4?! trop pressé ?
- [a] 4.De2
- [b] 4.Cxf7, qui gagne la tour h8
- [c] 4.Fc4, qui menace le mat
> La colonne e devient dangereuse pour les Noirs.
:::

# Pièges

::: position fen="rnbqkb1r/ppp2ppp/8/3p4/4n3/5N2/PPPPQPPP/RNB1KB1R w KQkq - 0 6" avant="e2e4 e7e5 g1f3 g8f6 f3e5 d7d6 e5f3 f6e4 d1e2 d6d5" fleches="e2e8" cases="e4"
**Le cavalier cloué.** Dans la Petrov, après 3…d6 4.Cf3 Cxe4, les Blancs jouent parfois 5.De2. Les Noirs doivent alors répondre …De7. Si, distraits, ils jouent **5…d5?**, le cavalier e4 est cloué devant le roi par la dame e2. Il suffit d'un pion pour l'attaquer.
:::

::: coup fen="rnbqkb1r/ppp2ppp/8/3p4/4n3/5N2/PPPPQPPP/RNB1KB1R w KQkq - 0 6" solution="d2d3"
Le cavalier noir est cloué. Attaque-le.
> Indice : c'est un pion qui joue : un coup calme, sans prise ni échec.
:::

::: position fen="r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/3P4/PPP2PPP/RNBQKB1R w KQkq - 1 6" avant="e2e4 e7e5 g1f3 g8f6 f3e5 b8c6 e5c6 d7c6 d2d3 f8c5" suite="c1g5" fleches="c5f2"
**Le [[gambit]] Stafford.** Certains joueurs noirs aiment le piège : 3.Cxe5 Cc6!? 4.Cxc6 dxc6 sacrifie un pion pour l'activité. Après 5.d3 Fc5 6.Fg5??, les Blancs croient clouer le cavalier f6. Mais le cavalier saute quand même en e4 : si le fou prend la dame, les Noirs prennent en f2 avec échec, et le roi blanc tombe dans un filet.
:::

::: qcm reponse="b"
Dans le gambit Stafford, après 5.d3 Fc5, pourquoi 6.Fg5?? est-il une erreur ?
- [a] Parce que le fou g5 est attaqué par un pion
- [b] Le cavalier f6 n'est pas vraiment cloué
- [c] Parce que les Blancs perdent le droit de roquer des deux côtés
> Un [[clouage]] sur la dame n'est pas un clouage sur le roi.
:::

# Limites

::: position fen="rnbq1b1r/ppp2kpp/3p1n2/8/3PP3/8/PPP2PPP/RNBQKB1R b KQ - 0 5" avant="e2e4 e7e5 g1f3 g8f6 f3e5 d7d6 e5f7 e8f7 d2d4" cases="f7"
**Le gambit Cochrane.** Contre la Petrov, certains Blancs sacrifient un cavalier : 3.Cxe5 d6 4.Cxf7!? Rxf7 5.d4. Ils ont deux pions et un roi noir découvert contre une pièce. Le moteur préfère les Noirs, mais en partie rapide, défendre ce roi demande du sang-froid.
:::

::: position fen="rnbqkbnr/ppp3pp/4P3/3p2N1/4p3/8/PPP2PPP/RNBQKB1R b KQkq - 0 6" avant="e2e4 e7e5 g1f3 d7d6 d2d4 f7f5 d4e5 f5e4 f3g5 d6d5 e5e6"
**La Philidor n'aime pas l'aventure.** Les Noirs qui veulent la rendre agressive avec 3…f5 (le [[contre-gambit]] Philidor) affaiblissent leur roi : après 4.dxe5 fxe4 5.Cg5 d5 6.e6, le pion blanc s'enfonce dans le camp noir, et les Blancs ont un net avantage. Une défense solide ne se transforme pas en attaque par la seule volonté.
:::

::: qcm reponse="c"
Dans le gambit Cochrane, que reçoivent les Blancs contre leur cavalier ?
- [a] Une tour
- [b] Rien du tout, c'est une simple erreur de calcul
- [c] Deux pions et un roi exposé
> Le moteur préfère les Noirs, mais la défense demande du sang-froid.
:::

# Évaluation

::: coup fen="r1bqk2r/pp1nbppp/2p4n/4p1N1/2B1P3/8/PPP2PPP/RNBQ1RK1 w kq - 0 8" solution="g5e6"
Les Noirs ont défendu e5 avec …Cd7 et …c6, mais ton cavalier g5 et ton fou c4 regardent tous deux la même case faible.
:::

::: qcm reponse="a" fen="rnbqkb1r/ppp2ppp/3p4/3QP3/4n3/5N2/PPP2PPP/RNB1KB1R b KQkq - 1 5"
Tu as les Noirs. La dame blanche attaque ton cavalier e4. Quel coup le sauve le mieux ?
- [a] 5…Cc5
- [b] 5…Cxf2, qui gagne un pion
- [c] 5…Ff5, qui protège le cavalier e4
> Après 5…Cxf2?, le cavalier ne revient pas ; après 5…Ff5?, 6.Fc4 menace le mat en f7.
:::

::: coup fen="r1bqkb1r/ppp2ppp/5n2/4p3/2B1P3/8/PPP2PPP/RNBQK2R w KQkq - 0 7" solution="c4f7"
Les échanges ont ouvert la colonne d entre les deux dames. Donne un échec qui en profite.
:::

::: coup fen="r1bqk2r/ppp2ppp/2p2n2/2b3B1/4P3/3P4/PPP2PPP/RN1QKB1R b KQkq - 2 6" solution="f6e4"
Tu as les Noirs, dans le gambit Stafford. Le fou blanc cloue ton cavalier sur ta dame. Est-ce vraiment un clouage ?
:::

::: qcm reponse="b"
Dans la Petrov, quel coup les Noirs jouent-ils avant de prendre le pion e4 ?
- [a] 3…Fc5
- [b] 3…d6
- [c] 3…Cc6
> Ensuite 4.Cf3 Cxe4, avec un matériel égal.
:::

::: qcm reponse="a"
Dans la Philidor, que doivent surveiller les Noirs après l'échange dxe5 dxe5 ?
- [a] La colonne d ouverte
- [b] Le petit roque blanc, déjà joué
- [c] La case a8
> Un échec peut faire tomber la dame noire.
:::

::: qcm reponse="c"
Qui était Philidor ?
- [a] Un champion du monde russe du XXᵉ siècle, élève de Botvinnik
- [b] Un général de Napoléon
- [c] Un compositeur d'opéras du XVIIIᵉ siècle
> Il jouait aussi plusieurs parties à la fois sans voir l'échiquier.
:::

::: qcm reponse="b"
Pourquoi la Petrov est-elle appréciée au haut niveau ?
- [a] Parce qu'elle gagne vite
- [b] Elle est très solide
- [c] Parce qu'elle sacrifie une pièce dès le troisième coup
> Une défense symétrique et sûre.
:::

# À retenir

::: position fen="rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3" avant="e2e4 e7e5 g1f3 g8f6" suite="f3e5 d7d6" fleches="f6e4"
**La Petrov** : 2…Cf6 contre-attaque e4. Après 3.Cxe5, joue 3…d6 avant de prendre e4.
:::

::: position fen="rnbqkb1r/ppp2ppp/8/3p4/4n3/5N2/PPPPQPPP/RNB1KB1R w KQkq - 0 6" fleches="e2e8"
**La colonne e** est le danger de la Petrov : un cavalier e4 devant le roi peut être cloué par une dame en e2.
:::

::: position fen="r1bq1rk1/pp1nbppp/2pp1n2/4p3/P1BPP3/2N2N2/1PP2PPP/R1BQR1K1 b - - 0 8"
**La Philidor** : 2…d6 protège e5 avec un pion. Tiens e5 avec tes pièces (position du Lion) ou cède le centre franchement.
:::

::: position fen="r1bqkb1r/ppp2ppp/5n2/4p3/2B1P3/8/PPP2PPP/RNBQK2R w KQkq - 0 7" fleches="d1d8"
**La colonne d** est le danger de la Philidor : après dxe5 dxe5, un échec peut faire tomber la dame noire.
:::

# Bonus

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 e7e5 g1f3 g8f6 f3e5 d7d6 e5f3 f6e4 d2d4 d6d5 f1d3" moteur="ouverture"
Joue contre la Petrov avec les Blancs : prends e5, recule ton cavalier, puis prends le centre et attaque le cavalier e4.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 e7e5 g1f3 d7d6 d2d4 g8f6 b1c3 b8d7 f1c4 f8e7 e1g1 e8g8 f1e1" moteur="ouverture"
Joue contre la position du Lion avec les Blancs : prends le centre, développe tes pièces, roque, puis renforce e4 avec ta tour.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 e7e5 g1f3 d7d6 d2d4 e5d4 f3d4 g8f6 b1c3 f8e7 f1c4 e8g8 e1g1" moteur="ouverture"
Joue contre la Philidor avec les Blancs : quand les Noirs cèdent le centre, reprends avec le cavalier, développe-toi et roque.
:::

::: coup fen="rnbqkb1r/ppp2ppp/8/3p4/4n3/5N2/PPPPQPPP/RNB1KB1R w KQkq - 0 6" solution="d2d3"
Le cavalier noir e4 est cloué sur la colonne e. Un pion suffit.
:::

::: qcm reponse="a"
Dans le gambit Stafford, après 6.Fg5?? Cxe4 7.Fxd8, que jouent les Noirs ?
- [a] 7…Fxf2+
- [b] 7…Rxd8
- [c] 7…Cxd8
> Le fou et le cavalier noirs travaillent ensemble autour du roi blanc.
:::

::: qcm reponse="b"
Dans la Philidor avec 3…exd4, que gagnent les Blancs ?
- [a] Un pion
- [b] De l'espace
- [c] La paire de fous
> Les Noirs, eux, gagnent une activité facile pour leurs pièces.
:::

::: qcm reponse="c"
Dans le contre-gambit Philidor (3…f5), pourquoi les Noirs souffrent-ils ?
- [a] Parce qu'ils perdent leur dame
- [b] Parce qu'ils ne peuvent plus roquer après l'échec en b5
- [c] Leur roi est affaibli
> Une défense solide ne devient pas une attaque par la seule volonté.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e5 g1f3 g8f6 f3e5 d7d6 e5f3 f6e4 d2d4 d6d5 f1d3 b8c6 e1g1 f8e7" moteur="ouverture"
Avec les Noirs, joue la Petrov sans tomber dans le piège : chasse d'abord le cavalier e5, puis seulement prends en e4.
:::

::: qcm reponse="b"
Dans la Petrov, pourquoi 3…Cxe4 trop tôt est-il risqué ?
- [a] Parce que le cavalier e4 n'a plus de case
- [b] Parce qu'une découverte menace sur la colonne e
- [c] Parce que les Blancs font le grand roque avec échec
> Après 4.De2, si le cavalier e4 s'en va, le cavalier e5 peut partir à son tour et découvrir l'échec de la dame : 4…Cf6?? 5.Cc6+ gagne la dame noire.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e5 g1f3 d7d6 d2d4 g8f6 b1c3 b8d7 f1c4 f8e7 e1g1 e8g8 f1e1 c7c6" moteur="ouverture"
Avec les Noirs, joue la Philidor façon Hanham : garde e5 avec les pièces, roque, puis prépare …b5 ou …d5 avec …c6.
:::

::: qcm reponse="a"
Dans la position du Lion, à quoi sert le pion c6 ?
- [a] Il prépare …b5
- [b] Il attaque le fou c4 tout de suite
- [c] Il prépare le grand roque
> Une forteresse patiente, avec des projets.
:::

::: qcm reponse="b"
Dans la Philidor, que doit faire le joueur noir à chaque échange au centre ?
- [a] Proposer la nulle
- [b] Vérifier la colonne d
- [c] Avancer le pion h
> Un échec suffit parfois à faire tomber la dame.
:::
