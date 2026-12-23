---
id: n2-caro-kann
titre: La Caro-Kann
ordre: 16
repertoire: true
---
# Histoire

Vers 1886, deux joueurs publient leurs analyses d'une défense oubliée : l'Anglais **Horatio Caro**, installé à Berlin, et l'Autrichien **Marcus Kann**. Leur idée tient en un coup : **1…c6**, qui prépare …d5 comme la Française, mais sans enfermer le fou c8.

::: position fen="rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3" fleches="c8f5"
La Caro-Kann garde longtemps une réputation de défense un peu triste : solide, mais sans ambition. Puis des champions du monde la choisissent pour sa solidité : **Capablanca**, **Botvinnik**, et surtout **Anatoli Karpov**, qui en fait l'une de ses armes favorites. On découvre alors qu'une défense sans faiblesse peut gagner bien des parties, simplement en attendant les excès de l'adversaire.
:::

::: position fen="rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq - 1 5" fleches="f5e4"
Les joueurs d'attaque la trouvent ennuyeuse. Ses partisans répondent que l'ennui des uns fait les points des autres.
:::

::: qcm reponse="c"
Quelle différence entre la Caro-Kann et la Française ?
- [a] La Caro-Kann ne joue jamais …d5
- [b] La Caro-Kann attaque e4 dès le premier coup
- [c] Le fou c8 n'y est pas enfermé
> Le fou c8 peut sortir en f5 ou en g4.
:::

# Théorie

::: position fen="rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3" avant="e2e4 c7c6 d2d4 d7d5" fleches="d5e4"
**Le même problème qu'en Française.** Après 1…c6 2.d4 d5, le pion e4 est attaqué. Les Blancs le **protègent** (3.Cc3 ou 3.Cd2), l'**avancent** (3.e5) ou l'**échangent** (3.exd5).
:::

::: position fen="rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq - 1 5" avant="e2e4 c7c6 d2d4 d7d5 b1c3 d5e4 c3e4 c8f5" fleches="f5e4"
**La Classique : le fou sort d'abord.** Après 3.Cc3 dxe4 4.Cxe4, les Noirs jouent **4…Ff5**. Le fou sort avant que …e6 ne l'enferme, et il attaque le cavalier e4. Ensuite viendront …e6, …Cd7, …Cgf6 : une position sans faiblesse.
:::

::: position fen="rn1qkbnr/pp3ppp/2p1p3/3pPb2/3P4/5N2/PPP1BPPP/RNBQK2R b KQkq - 1 5" eval="="
**L'avance.** Après 3.e5 Ff5, les Noirs ont sorti leur fou avant de jouer …e6 : c'est le grand avantage sur la Française. Ils attaquent ensuite la [[chaîne de pions]] avec …c5, comme en Française, mais avec un [[temps]] de retard, car le pion c est passé par c6.

**La méthode**, avec les Noirs :
1. sors ton fou c8 (en f5 ou en g4) **avant** de jouer …e6 ;
2. développe ton cavalier b8 en d7, où il ne gêne pas le pion c ;
3. vise une position solide, puis frappe le [[centre]] avec …c5 ou …e5 au bon moment.
:::

::: qcm reponse="a"
Pourquoi les Noirs jouent-ils 4…Ff5 avant …e6 dans la Classique ?
- [a] Pour sortir le fou avant …e6
- [b] Pour préparer le grand roque en libérant la première rangée
- [c] Pour gagner le pion e4
> C'est l'avantage de la Caro-Kann sur la Française.
:::

# Démonstration

::: ligne fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" coups="e2e4 c7c6 d2d4 d7d5 b1c3 d5e4 c3e4 c8f5 e4g3 f5g6 h2h4 h7h6 g1f3 b8d7 h4h5 g6h7 f1d3 h7d3 d1d3" camp="noirs"
Toute la ligne, coup par coup, jusqu'à la [[variante]] classique. Avance avec ▶ et lis chaque commentaire.
- Le pion prend le centre.
- Les Noirs préparent …d5 sans enfermer le fou c8.
- Les Blancs prennent le centre.
- Les Noirs attaquent e4.
- Le cavalier le défend.
- Les Noirs prennent.
- Les Blancs reprennent avec le cavalier.
- Le fou sort avant …e6 et attaque le cavalier : c'est la variante classique.
- Le cavalier recule en attaquant le fou.
- Le fou s'écarte sans quitter la [[diagonale]].
- Les Blancs menacent h5, qui enfermerait le fou.
- Les Noirs préparent une case de retraite en h7.
- Les Blancs se développent.
- Le cavalier contrôle e5.
- Le pion chasse le fou.
- Le fou recule sur sa diagonale.
- Les Blancs proposent l'échange des fous.
- Les Noirs acceptent.
- La dame reprend : les Blancs ont de l'espace, les Noirs aucune faiblesse.
:::

::: position fen="r2qkbnr/pp1nppp1/2p4p/7P/3P4/3Q1NN1/PPP2PP1/R1B1K2R b KQkq - 0 10" avant="e2e4 c7c6 d2d4 d7d5 b1c3 d5e4 c3e4 c8f5 e4g3 f5g6 h2h4 h7h6 g1f3 b8d7 h4h5 g6h7 f1d3 h7d3 d1d3" eval="="
**La Classique en action.** Après 4…Ff5 5.Cg3 Fg6 6.h4 h6 7.Cf3 Cd7 8.h5 Fh7 9.Fd3 Fxd3 10.Dxd3, les Blancs ont pris de l'espace à l'aile roi et forcé l'échange des fous. Les Noirs n'ont aucune faiblesse : …e6, …Cgf6, …Fe7 ou …Dc7, et souvent le grand [[roque]]. La partie sera longue.
:::

::: position fen="rnbqkb1r/pp3ppp/4pn2/3p4/2PP4/2N2N2/PP3PPP/R1BQKB1R b KQkq - 1 6"
**L'attaque Panov.** Avec 3.exd5 cxd5 4.c4, les Blancs changent la structure : la position ressemble alors à un [[Gambit]] dame. Un [[pion isolé]] apparaît souvent en d4 ou en d5. Le jeu devient plus ouvert, avec des pièces actives des deux côtés.
:::

::: position fen="r2qkb1r/pp2pppp/2n2n2/3p4/3P1Bb1/1QPB4/PP3PPP/RN2K1NR b KQkq - 4 7" avant="e2e4 c7c6 d2d4 d7d5 e4d5 c6d5 f1d3 b8c6 c2c3 g8f6 c1f4 c8g4 d1b3" fleches="b3b7,b3d5"
**L'échange tranquille.** Après 3.exd5 cxd5 4.Fd3 Cc6 5.c3 Cf6 6.Ff4 Fg4 7.Db3, la dame blanche vise b7 et d5. Les Noirs défendent calmement (…Dd7 ou …Ca5) : la position reste égale. Une structure calme demande de la patience aux deux camps.
:::

::: qcm reponse="b" fen="r2qkb1r/pp2pppp/2n2n2/3p4/3P1Bb1/1QPB4/PP3PPP/RN2K1NR b KQkq - 4 7"
Que vise la dame blanche en b3 ?
- [a] Le roi noir
- [b] Les pions b7 et d5
- [c] Le fou g4
> Les Noirs défendent calmement.
:::

# Exercices

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="c7c6 d2d4 d7d5 b1c3 d5e4 c3e4 c8f5 e4g3 f5g6" moteur="ouverture"
Tu as les Noirs. Joue la Caro-Kann classique : prépare …d5, prends en e4, sors ton fou avant …e6, puis recule-le quand le cavalier l'attaque.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 c7c6 d2d4 d7d5 e4e5 c8f5 g1f3 e7e6 f1e2" moteur="ouverture"
Joue l'avance avec les Blancs contre la Caro-Kann : prends le centre, avance ton pion e, puis développe ton [[aile roi]] tranquillement.
:::

::: qcm reponse="c"
Dans la Caro-Kann, sur quelle case va souvent le cavalier b8 ?
- [a] En c6
- [b] En a6
- [c] En d7
> Le pion c6 occupe la case habituelle du cavalier.
:::

::: qcm reponse="a"
Dans l'attaque Panov, à quelle [[ouverture]] ressemble la position ?
- [a] Au Gambit dame
- [b] À l'Italienne
- [c] À la Sicilienne Dragon
> Le pion c4 des Blancs change la structure.
:::

# Pièges

::: position fen="r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP1QPPP/R1B1KBNR b KQkq - 2 5" avant="e2e4 c7c6 d2d4 d7d5 b1c3 d5e4 c3e4 b8d7 d1e2" suite="g8f6 e4d6" fleches="e4d6"
**Le mat le plus célèbre de la Caro-Kann.** Après 3.Cc3 dxe4 4.Cxe4 Cd7, les Blancs jouent parfois **5.De2**, un coup étrange qui bouche leur fou f1. Le coup naturel 5…Cgf6?? est une catastrophe : **6.Cd6#**. Le roi noir est enfermé par ses propres pièces, et le pion e7 est cloué par la dame e2. Plus d'un joueur expérimenté y est tombé.
:::

::: qcm reponse="b"
Après 5.De2, pourquoi 5…Cgf6?? perd-il tout de suite ?
- [a] Parce que le cavalier f6 est cloué
- [b] À cause du mat Cd6
- [c] Parce que la dame blanche prend f7 avec mat, aidée du fou c4
> Le roi noir est entouré par ses propres pièces.
:::

# Limites

::: position fen="rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq - 1 5"
**Solide ne veut pas dire facile.** La Caro-Kann donne aux Blancs plus d'espace. Si les Noirs restent passifs trop longtemps, ils étouffent. Il faut, tôt ou tard, frapper le centre avec …c5 ou …e5 ; sinon la solidité devient une prison.
:::

::: position fen="r1bqkb1r/pp1n1ppp/2p1pn2/6N1/2BP4/8/PPP1QPPP/R1B1K1NR b KQkq - 1 7" fleches="g5f7,e2e6"
**Le cavalier g5 et le point f7.** Dans certaines lignes, les Blancs posent un cavalier en g5 pour viser f7 et e6. Le coup …h6, qui chasse ce cavalier, semble naturel ; il peut pourtant ouvrir la porte à un [[sacrifice]] en f7 ou en e6. Avant de chasser une pièce, il faut regarder où elle peut aller.
:::

::: qcm reponse="c"
Quel est le danger d'une Caro-Kann trop passive ?
- [a] Perdre le droit au roque après un échec
- [b] Perdre la dame
- [c] Étouffer faute d'espace
> Il faut jouer …c5 ou …e5 au bon moment.
:::

# Évaluation

::: coup fen="r1bqkb1r/pp1npppp/2p2n2/8/3PN3/8/PPP1QPPP/R1B1KBNR w KQkq - 3 6" solution="e4d6"
Les Noirs ont joué le coup naturel 5…Cgf6. Ton cavalier e4 a une case magnifique.
:::

::: coup fen="r1bqkb1r/pp1n1pp1/2p1pn1p/6N1/2BP4/8/PPP1QPPP/R1B1K1NR w KQkq - 0 8" solution="g5f7"
Les Noirs ont chassé ton cavalier g5 avec 7…h6. Il ne recule pas : il entre.
:::

::: coup fen="r1bqkb1r/pp1np1p1/2p1pn1p/8/3P4/3B4/PPP2PPP/R1BQK1NR w KQkq - 0 8" solution="d3g6"
Ton cavalier s'est sacrifié en e6, et les Noirs l'ont pris avec le pion f. La diagonale de ton fou d3 vers le roi noir est ouverte.
:::

::: qcm reponse="a"
Qui a fait de la Caro-Kann l'une de ses armes favorites ?
- [a] Anatoli Karpov
- [b] Paul Morphy
- [c] Mikhaïl Tal
> Capablanca et Botvinnik l'ont aussi jouée.
:::

::: qcm reponse="b"
Dans la Classique, pourquoi le fou noir recule-t-il en g6 après 5.Cg3 ?
- [a] Pour attaquer le pion g2 et la tour h1 derrière lui
- [b] Le cavalier g3 l'attaque
- [c] Pour préparer le petit roque
> Ensuite, h4-h5 le chasse encore.
:::

::: qcm reponse="c"
Dans l'avance (3.e5 Ff5), quel avantage la Caro-Kann a-t-elle sur la Française ?
- [a] Un pion de plus
- [b] Le roi déjà roqué
- [c] Le fou c8 est sorti
> En contrepartie, …c5 coûte un temps de plus.
:::

::: qcm reponse="a"
Quel coup noir les Blancs attendent-ils après 5.De2 dans le piège Cd6# ?
- [a] 5…Cgf6??
- [b] 5…e6
- [c] 5…Cdf6
> Le cavalier g8 en f6 laisse d6 à un mat.
:::

::: qcm reponse="b"
Dans la Classique, pourquoi les Blancs jouent-ils h4-h5 ?
- [a] Pour préparer le petit roque
- [b] Pour chasser le fou noir
- [c] Pour attaquer le pion c6
> Le fou recule de g6 en h7, puis s'échange en d3.
:::

# À retenir

::: position fen="rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3" avant="e2e4 c7c6 d2d4 d7d5" fleches="c8f5"
**La Caro-Kann** : 1…c6 prépare …d5 sans enfermer le fou c8.
:::

::: position fen="rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq - 1 5"
**Le fou sort avant …e6** : en f5 ou en g4. Le cavalier b8 va en d7.
:::

::: position fen="r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP1QPPP/R1B1KBNR b KQkq - 2 5" avant="e2e4 c7c6 d2d4 d7d5 b1c3 d5e4 c3e4 b8d7 d1e2" suite="g8f6 e4d6" fleches="e4d6"
**Après 5.De2, pas de 5…Cgf6??** : Cd6 serait mat, le pion e7 étant cloué.
:::

::: position fen="r1bqkb1r/pp1n1pp1/2p1pn1p/6N1/2BP4/8/PPP1QPPP/R1B1K1NR w KQkq - 0 8" fleches="g5f7"
**Avant de chasser un cavalier avec …h6**, regarde s'il peut entrer en f7 ou en e6.
:::

# Bonus

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 c7c6 d2d4 d7d5 e4d5 c6d5 c2c4 g8f6 b1c3 e7e6 g1f3" moteur="ouverture"
Joue l'attaque Panov avec les Blancs : échange en d5, puis attaque le centre avec ton pion c et développe tes cavaliers.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="c7c6 d2d4 d7d5 e4e5 c8f5 g1f3 e7e6" moteur="ouverture"
Tu as les Noirs, contre l'avance. Sors ton fou avant de fermer sa diagonale.
:::

::: coup fen="r1bqkb1r/pp1npppp/2p2n2/8/3PN3/8/PPP1QPPP/R1B1KBNR w KQkq - 3 6" solution="e4d6"
Le coup naturel des Noirs a laissé une case libre à ton cavalier.
:::

::: qcm reponse="a"
Pourquoi la dame e2 rend-elle le pion e7 incapable de prendre en d6 ?
- [a] Elle le cloue sur le roi
- [b] Parce qu'elle l'attaque deux fois
- [c] Parce que le pion e7 est déjà parti
> Un pion cloué ne défend plus rien.
:::

::: qcm reponse="c"
Pourquoi les Blancs jouent-ils parfois 5.De2 dans la Caro-Kann ?
- [a] Pour préparer le petit roque
- [b] Pour protéger le pion d4
- [c] Pour tendre le piège Cd6#
> Le coup bouche le fou f1 : c'est un pari.
:::

::: qcm reponse="b"
Dans le sacrifice 8.Cxf7 de la Caro-Kann, quelle case est ensuite visée ?
- [a] La case a8
- [b] Le pion e6
- [c] La case h8
> Après Rxf7, Dxe6+ attaque un roi sans abri.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 c7c6 d2d4 d7d5 e4d5 c6d5 c2c4 g8f6 b1c3 e7e6 g1f3 f8e7 c4d5 f6d5 f1d3" moteur="ouverture"
Avec les Blancs, joue l'attaque Panov : échange en d5, puis c4 contre le centre noir. Tu auras souvent un pion isolé en d4, mais des pièces actives.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="c7c6 d2d4 d7d5 e4e5 c8f5 g1f3 e7e6 f1e2 c6c5 c1e3 b8d7 e1g1 g8e7" moteur="ouverture"
Avec les Noirs, contre l'avance : sors ton fou en f5 avant …e6, puis frappe d4 avec …c5.
:::

::: qcm reponse="c"
Dans la Caro-Kann, quand les Noirs doivent-ils frapper le centre ?
- [a] Jamais
- [b] Dès le deuxième coup, avec …e5, sans préparation
- [c] Une fois les pièces sorties
> Sinon la solidité devient une prison.
:::

::: qcm reponse="a"
Dans l'échange (3.exd5 cxd5), quelle est la structure des pions ?
- [a] Une colonne c à moitié ouverte
- [b] Avec des pions doublés noirs sur la colonne f
- [c] Avec un pion isolé blanc en e4
> Une position calme et égale, qui demande de la patience.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="c7c6 d2d4 d7d5 e4d5 c6d5 f1d3 b8c6 c2c3 g8f6 c1f4 c8g4 d1b3 d8d7" moteur="ouverture"
Avec les Noirs, contre l'échange : développe vite, sors ton fou en g4, et protège b7 avec ta dame.
:::

::: qcm reponse="c"
Dans la Caro-Kann classique, où le roi noir va-t-il souvent ?
- [a] Il reste en e8 jusqu'à la finale, protégé par les pions
- [b] En f8, sans roquer
- [c] Au grand roque, parfois
> Un roi s'abrite loin des pions qui avancent.
:::
