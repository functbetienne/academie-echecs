---
id: n3-chaine
titre: Les chaînes de pions
ordre: 15
---
# Histoire

Dans les vieux récits, une armée qui avance en file, chaque soldat couvrant l'épaule de celui qui le précède, paraît invincible de face. Les héros rusés ne l'attaquent jamais par la tête : ils contournent la colonne et frappent le dernier de la file, celui que personne ne couvre. Sur l'échiquier, cette file a un nom, la [[chaine-de-pions|chaîne de pions]], et la ruse des héros est devenue une règle.

::: position fen="rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 0 4" cases="d4" fleches="c5d4"
Cette règle, c'est **Aron Nimzowitsch** qui l'a formulée le plus nettement, dans *Mon système*, paru en allemand à partir de 1925. Il y consacre un chapitre entier à la chaîne de pions. Son conseil tient en une phrase : une chaîne s'attaque **à sa base**, le pion le plus en arrière, celui qu'aucun pion ne protège. Ici, dans la française, les pions blancs d4 et e5 forment une chaîne, et le pion noir c5 frappe déjà sa base, d4.
:::

::: position fen="r1bq1rk1/pppnn1bp/3p2p1/3Ppp2/2P1P3/2N1B3/PP2BPPP/R2QNRK1 w - - 0 11" cases="e4" fleches="f5e4"
Le même duel se joue dans l'Est-indienne, une génération plus tard. Le pion blanc d5 s'appuie sur e4 ; les Noirs poussent …f5 et frappent e4, à la racine. Philidor, en 1749, disait déjà que les pions sont l'âme des échecs. Nimzowitsch a montré où cette âme est la plus fragile : tout en bas de la file, là où les héros aiment entrer.
:::

::: qcm reponse="c"
Où Nimzowitsch conseille-t-il d'attaquer une chaîne de pions ?
- [a] À sa tête, le pion le plus avancé, parce qu'il est le plus proche du camp adverse
- [b] Au milieu, pour la couper en deux
- [c] À sa base, le pion le plus en arrière
:::

# Théorie

::: position fen="r1bq1rk1/pp1n1pbp/3p1np1/3Pp3/4P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 0 12" cases="e4,d6"
**Quoi.** Une chaîne de pions, ce sont des pions d'un même camp alignés en diagonale, chacun protégeant le suivant. Ici, deux chaînes se font face. La chaîne blanche **e4-d5** : le pion e4 protège d5. La chaîne noire **d6-e5** : le pion d6 protège e5. Le pion le plus avancé s'appelle la **tête** (d5 pour les Blancs, e5 pour les Noirs) ; le pion le plus en arrière, la **base** (e4 et d6, en surbrillance). Les pions c ont disparu des deux côtés : plus aucun pion c ne peut venir protéger la base d6.
:::

::: position fen="r1bq1rk1/pp4bp/1n1p2p1/3Pp3/8/5N2/PP2BPPP/R1BQ1RK1 w - - 0 14" cases="d5" fleches="b6d5"
**Pourquoi la base est le point faible.** La tête est protégée par un pion ; la base ne l'est par aucun. Et elle porte tout le reste : si elle disparaît, le pion qu'elle protégeait se retrouve seul. Ici, les Noirs ont échangé leur pion f contre le pion e4, la base blanche. Le pion d5, devenu [[pion-isole|isolé]], n'a plus aucun pion pour le protéger : le cavalier b6 l'attaque, et seule la dame d1 le défend. Une pièce doit maintenant monter la garde là où un pion suffisait.
:::

::: position fen="r1bqnrk1/pp1n1pbp/3p2p1/3Pp3/4P3/2N2N2/PP2BPPP/R1BQ1RK1 b - - 0 12" cases="e4" fleches="f7f5"
**Comment l'attaquer (1) : avec un pion.** La meilleure arme contre une base, c'est un pion qui vient la toucher : on appelle ce coup une [[rupture]]. Ici, le cavalier noir a quitté f6 pour e8, et le pion f peut avancer : …f5 attaque e4. Si les Blancs prennent en f5, le pion e4 disparaît quand même, et la tête d5 perd son soutien. S'ils laissent les Noirs prendre en e4, même résultat. Et si les Blancs protègent un jour e4 avec un pion, comme dans la Démonstration plus bas, la base recule d'une case : c'est elle qu'il faudra viser ensuite.
:::

::: position fen="r1b2rk1/pp1nqpbp/3p1np1/1N1Pp3/4P3/5N2/PP2BPPP/R1BQ1RK1 w - - 0 13" cases="d6,c7" fleches="b5d6" eval="+="
**Comment l'attaquer (2) : avec des pièces.** Les Blancs n'ont plus de pion c pour toucher la base noire d6. Leurs pièces le font à sa place. Le cavalier b5 attaque d6, et aussi c7, une case d'entrée sur la [[colonne-ouverte|colonne ouverte]] *c*. La dame e7 est la seule à défendre d6 : elle est attachée à sa garde. Viendront ensuite, une fois le fou c1 sorti, une tour en c1, et le cavalier f3 en c4 par d2. Le matériel est égal ; Stockfish préfère les Blancs.
:::

::: position fen="r1b1kbnr/pp3ppp/1qn1p3/2ppP3/3P4/P1P2N2/1P3PPP/RNBQKB1R b KQkq - 0 6" suite="c5d4 c3d4" cases="d4" fleches="c5d4,c6d4" eval="="
**Comment l'attaquer (3) : compter.** Dans la française, les Noirs visent d4 avec le pion c5 et le cavalier c6 ; la dame b6 est alignée derrière le pion c5. En face, d4 est défendu par le pion c3, le cavalier f3 et la dame d1. Après l'échange …cxd4 cxd4, le pion c3 aura disparu : d4 sera attaqué par le cavalier c6 et la dame b6, et défendu par le cavalier f3 et la dame d1. Deux contre deux : la base tient, pour l'instant. La méthode est toujours la même : ajouter des attaquants, ou éliminer un défenseur. Stockfish juge la position égale.
:::

::: position fen="rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq - 0 4" suite="c5d4 c3d4" cases="b2,d4" fleches="c5d4"
**Quand ça ne marche pas : la base recule.** Après c3, la chaîne blanche s'allonge : b2 protège c3, qui protège d4, qui protège e5. Sa vraie base est maintenant b2, bien loin des pions noirs. La parade est d'échanger : après …cxd4 cxd4, le pion c3 a disparu et d4 redevient la base, sans pion pour la protéger. C'est pourquoi, dans le module sur la française, on visait le « pied » d4 : c'est là que l'on frappe, pour que la base y revienne.
:::

::: qcm reponse="b" fen="r1bq1rk1/pp1n1pbp/3p1np1/3Pp3/4P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 0 12"
Quel pion est la base de la chaîne noire d6-e5 ?
- [a] e5, le pion le plus avancé
- [b] d6
- [c] g6, qui protège f5 et h5
> La base est le pion le plus en arrière de la chaîne. Le pion e5 en est la tête.
:::

# Démonstration

::: ligne fen="r1bq1rk1/ppp2pbp/2np1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 b - - 0 8" coups="c6e7 f3e1 f6d7 c1e3 f7f5 f2f3 f5f4 e3f2 g6g5" camp="noirs"
**Deux chaînes, deux attaques.** Une ligne classique de l'Est-indienne, où chaque camp vise la base adverse. Tu as les Noirs.
- Le cavalier c6 bute sur le pion d5. Il part vers e7, côté roi, où se jouera l'attaque noire.
- Le cavalier blanc quitte f3 : il libère le pion f et ira en d3, d'où il soutiendra la poussée c5.
- Le cavalier f6 recule à son tour, pour libérer le pion f noir.
- Le fou se développe.
- La rupture : le pion f attaque e4, la base de la chaîne blanche.
- Les Blancs protègent e4 avec un pion. La chaîne devient f3-e4-d5 : sa base a reculé en f3.
- Les Noirs ne prennent pas en e4 : ils avancent. Leur chaîne s'allonge jusqu'en f4 et gagne de l'[[espace]] vers le roi blanc.
- Le fou recule devant le pion.
- Le pion g se met en route vers g4, pour frapper la nouvelle base, f3.
:::

::: position fen="r1bq1rk1/pppnn1bp/3p4/3Pp1p1/2P1Pp2/2N2P2/PP2BBPP/R2QNRK1 w - - 0 13" cases="f3,c7" fleches="g5g4,c4c5"
**Le bilan.** Les deux plans sont lancés, chacun contre une base. Les Noirs préparent …g4 contre f3. Les Blancs, eux, visent la base de la chaîne noire, c7 : le pion c7 protège d6, qui protège e5, qui protège f4. Ils pousseront c5 pour ouvrir la colonne *c* jusqu'à elle. La partie sera une course : chaque camp attaque sur son aile, et le plus rapide l'emportera.
:::

::: qcm reponse="a" fen="r1bq1rk1/pppnn1bp/3p4/3Pp1p1/2P1Pp2/2N2P2/PP2BBPP/R2QNRK1 w - - 0 13"
Après f3, quelle est la base de la chaîne blanche f3-e4-d5 ?
- [a] Le pion f3
- [b] Le pion d5
- [c] Le pion c4, qui protège aussi d5
> Le pion f3 protège e4, qui protège d5 : f3 est le plus en arrière. C'est lui que vise …g5-g4.
:::

# Exercices

::: coup fen="r1bq1rk1/pppnnpbp/3p2p1/3Pp3/2P1P3/2N1B3/PP2BPPP/R2QNRK1 b - - 4 10" solution="f7f5" moteur="plan"
Tu as les Noirs. Ton cavalier a libéré le pion f. Attaque la base e4 avec ce pion.
> Indice : le pion f avance de deux cases.
:::

::: coup fen="r1bq1rk1/pp1n1pbp/3p1np1/3Pp3/4P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 0 12" solution="f3d2" moteur="plan"
Ton cavalier f3 part vers c4, d'où il attaquera la base d6. Joue son premier pas.
> Indice : de f3, le chemin vers c4 passe par d2.
:::

::: coup fen="rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq - 0 4" solution="c5d4" moteur="plan"
Tu as les Noirs. Après c3, la base blanche a reculé en b2. Échange ton pion c pour la ramener en d4.
:::

::: qcm reponse="c"
Pourquoi la base d'une chaîne est-elle son point faible ?
- [a] Parce qu'elle est toujours sur une colonne ouverte
- [b] Parce qu'elle ne peut jamais avancer
- [c] Aucun pion ne la protège, et c'est elle qui soutient tous les autres
> La tête est protégée par un pion ; la base ne l'est par aucun. Si elle tombe, la chaîne perd son soutien.
:::

::: qcm reponse="a"
La chaîne blanche est e4-d5. Avec quel pion les Noirs attaquent-ils sa base ?
- [a] Le pion f, par …f5
- [b] Le pion c, par …c6, contre la tête d5
- [c] Le pion h, par …h5
> …f5 touche e4, la base. …c6 viserait la tête, protégée par e4.
:::

# Pièges

::: position fen="r1b1kbnr/pp3ppp/1qn1p3/3pP3/3P4/3B1N2/PP3PPP/RNBQK2R b KQkq - 0 7" suite="c6d4 f3d4 b6d4" cases="d4" fleches="c6d4,b6d4" eval="="
**La base qui sert d'appât.** Tu as les Noirs. Le pion d4 est attaqué deux fois (cavalier c6, dame b6) et défendu une seule fois, par le cavalier f3 : la dame d1 est masquée par son propre fou d3. Il semble donc tomber : …Cxd4, Cxd4, …Dxd4. Mais le fou d3 n'attend que ça. On présente souvent ce schéma comme un piège classique de la variante d'avance. Stockfish juge la position égale, à condition que les Noirs ne touchent pas à d4 tout de suite.
:::

::: position fen="r1b1kbnr/pp3ppp/4p3/3pP3/3q4/3B4/PP3PPP/RNBQK2R w KQkq - 0 9" cases="d4,d1" fleches="d3b5,d1d4"
**Ce qui se passe.** Les Noirs ont pris deux fois en d4. Le fou d3 va donner échec en b5 : il s'ôte de la colonne *d*, et la dame d1 voit soudain la dame d4. Les Noirs doivent parer l'échec, et la dame tombe. Félicite la dame noire pour son pion : c'était le plus cher de sa vie.
:::

::: coup fen="r1b1kbnr/pp3ppp/4p3/3pP3/3q4/3B4/PP3PPP/RNBQK2R w KQkq - 0 9" solution="d3b5"
Les Noirs ont mordu à l'appât. Gagne la dame.
> Indice : un échec du fou, qui découvre la dame d1.
:::

# Limites

::: position fen="r1b1kbnr/pp3ppp/1qn1p3/3pP3/2pP4/P1P2N2/1P3PPP/RNBQKB1R w KQkq - 0 7" cases="d4" eval="="
**Quand la base n'est plus attaquable.** Ici, les Noirs ont poussé …c4 au lieu de prendre en d4. La chaîne blanche s'étend maintenant de b2 à e5 : sa vraie base, b2, est hors d'atteinte, et plus aucun pion noir ne peut toucher d4. La chaîne respire. En échange, les Noirs gagnent de l'espace à l'aile dame : le pion c4 contrôle b3 et d3. Stockfish juge la position égale. Mais le plan change : sans rupture contre la base, il faudra chercher une autre cible.
:::

::: position fen="r1bqkb1r/pp1n2pp/2n1pp2/3pP3/3P4/3B4/PP1NNPPP/R1BQK2R w KQkq - 0 9" cases="e5" fleches="f6e5" eval="="
**Attaquer la tête.** La règle de Nimzowitsch n'est pas une loi. Dans cette française Tarrasch, les Noirs ont joué …f6 contre la tête e5. Ce coup ouvre la colonne *f* pour la tour noire et libère les pièces, mais il laisse le pion e6 sans aucun pion pour le protéger : après l'échange en f6, ce pion deviendra une cible. C'est un plan courant, et Stockfish juge la position égale. Attaquer la base est souvent le plus fort ; attaquer la tête est parfois le plus simple. Les deux se comptent.
:::

::: qcm reponse="b"
Les Noirs ont poussé …c4 : la base de la chaîne blanche est désormais b2, hors d'atteinte, et aucun pion noir ne peut plus toucher d4. Que font-ils le plus souvent ?
- [a] Ils attendent que les Blancs poussent d'eux-mêmes leur pion d4
- [b] Ils cherchent une autre rupture, par exemple …f6 contre la tête e5
- [c] Ils abandonnent toute idée de jouer au centre
> Quand une base devient inattaquable, on change de cible : la tête, ou l'autre aile.
:::

# Évaluation

::: coup fen="r2q1rk1/pppbn1bp/3p1np1/3Ppp2/2P1P3/2N1B1N1/PPQ1BPPP/R4RK1 b - - 5 13" solution="f5f4"
Tu as les Noirs. Ton pion f peut allonger ta chaîne vers l'aile roi. Gagne du matériel.
> Indice : regarde les deux pièces blanches qui se tiennent en e3 et en g3.
:::

::: coup fen="r1b1kb1r/pp3ppp/1qn1p2n/3pP3/3P4/5N2/PP2BPPP/RNBQK1R1 b Qkq - 2 8" solution="h6f5"
Tu as les Noirs. Les Blancs ont joué Tg1 pour préparer g4. La base d4 est déjà attaquée deux fois. Gagne-la.
> Indice : un troisième attaquant, qui arrive avant g4.
:::

::: coup fen="r3kbnr/1p1b1ppp/p3p3/3pP3/3q4/2NBB3/PP3PPP/R2Q1RK1 b kq - 1 11" solution="d4e5"
Tu as les Noirs. Les Blancs ont sacrifié leur pion d4 pour se développer, comme dans un [[gambit]], et viennent de jouer Fe3. Gagne un deuxième pion.
> Indice : sans sa base, la tête de la chaîne n'a plus de pion pour la protéger.
:::

::: coup fen="r1bq1rk1/pp1nn1bp/3p2p1/3Ppp2/2P1P3/2N2N2/P3BPPP/R1BQ1RK1 w - - 0 13" solution="c1a3" moteur="plan"
La chaîne noire d6-e5 n'a plus de pion c pour soutenir sa base. Attaque la base d6 avec ton fou.
:::

::: qcm reponse="d"
Les pions blancs forment la chaîne b2-c3-d4-e5. Quel pion en est la base ?
- [a] e5, le plus avancé
- [b] d4, parce que les Noirs l'attaquent souvent par …c5
- [c] c3, au milieu de la chaîne
- [d] b2
> La base est le pion le plus en arrière. C'est pourquoi les Noirs échangent souvent …cxd4 : après cxd4, d4 redevient la base.
:::

::: qcm reponse="a"
Pourquoi vise-t-on plutôt la base d'une chaîne que sa tête ?
- [a] Si la base tombe, le pion qu'elle protégeait perd son soutien ; la tête, elle, est protégée par un pion
- [b] Parce que la tête ne peut jamais être prise
- [c] Parce que la base est toujours un pion doublé
> Une rupture contre la base ébranle toute la chaîne ; contre la tête, elle bute sur un pion protégé.
:::

::: qcm reponse="c"
Les Noirs poussent …f5 contre la base e4. Les Blancs répondent f3. Que doivent viser les Noirs ensuite ?
- [a] Le pion d5, la tête, avec …c6 et rien d'autre
- [b] Le roi blanc directement, avec la dame
- [c] Le pion f3, la nouvelle base, par exemple avec …g5 puis …g4
> Quand la base recule, on la suit : la rupture …g4 frappe f3.
:::

::: qcm reponse="b"
La chaîne blanche est d4-e5. Quelle rupture noire attaque sa base ?
- [a] …f6, qui touche le pion e5
- [b] …c5
- [c] …h5, qui prépare …g5
> …c5 touche d4, la base. …f6 vise la tête e5.
:::

# À retenir

::: position fen="r1bq1rk1/pp1n1pbp/3p1np1/3Pp3/4P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 0 12" cases="e4,d6"
**La chaîne de pions.** Des pions alignés en diagonale, chacun protégeant le suivant. La tête est le plus avancé ; la base, le plus en arrière, n'est protégée par aucun pion : c'est le point faible.
:::

::: position fen="r1bqnrk1/pp1n1pbp/3p2p1/3Pp3/4P3/2N2N2/PP2BPPP/R1BQ1RK1 b - - 0 12" fleches="f7f5"
**La rupture contre la base.** Un pion qui vient toucher la base (…f5 contre e4) ébranle toute la chaîne : si la base disparaît, la tête perd son soutien.
:::

::: position fen="r1bq1rk1/pppnn1bp/3p4/3Pp1p1/2P1Pp2/2N2P2/PP2BBPP/R2QNRK1 w - - 0 13" fleches="g5g4,c4c5"
**Quand la base recule, on la suit.** Après f3, la base blanche est en f3 : les Noirs la visent par …g5-g4. Les Blancs visent c7, la base noire, par c5.
:::

::: position fen="r1bqkb1r/pp1n2pp/2n1pp2/3pP3/3P4/3B4/PP1NNPPP/R1BQK2R w KQkq - 0 9" fleches="f6e5"
**La tête aussi se discute.** Quand la base est hors d'atteinte, on peut attaquer la tête (…f6 contre e5) : ce coup ouvre des lignes, mais il se compte comme tout le reste.
:::

# Bonus

::: coup fen="r1bq1rk1/pppnn1bp/3p2p1/3Ppp2/2P1P3/2N1B3/PP2BPPP/R2QNRK1 w - - 0 11" solution="f2f3" moteur="plan"
Les Noirs attaquent ta base e4 avec …f5. Protège-la avec ton pion f.
:::

::: coup fen="r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3P4/3B4/PP1NNPPP/R1BQK2R b KQkq - 0 8" solution="f7f6" moteur="plan"
Tu as les Noirs. Attaque la tête e5 de la chaîne blanche avec ton pion f.
:::

::: coup fen="r1bqkbnr/pp3ppp/2n1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq - 2 5" solution="d8b6" moteur="plan"
Tu as les Noirs. Place ta dame en b6 : elle attaque b2 et s'aligne derrière ton pion c5, vers d4.
:::

::: coup fen="r1bq1rk1/ppp2pbp/2np1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 b - - 0 8" solution="c6e7" moteur="plan"
Tu as les Noirs. Ton cavalier c6 bute sur le pion d5. Replace-le en e7, côté roi, où se jouera ta rupture …f5.
:::

::: coup fen="r1bq1rk1/pppnn1bp/3p4/3Pp1p1/2P1Pp2/2N2P2/PP2BBPP/R2QNRK1 w - - 0 13" solution="a1c1" moteur="plan"
Prépare la poussée c5 contre la chaîne noire : place ta tour a1 sur la colonne c.
:::

::: coup fen="r1bqkb1r/pp1n2pp/2n1pp2/3pP3/3P4/3B4/PP1NNPPP/R1BQK2R w KQkq - 0 9" solution="e5f6" moteur="plan"
Les Noirs attaquent ta tête e5 avec …f6. Prends en f6 avant qu'ils ne prennent en e5.
:::

::: qcm reponse="b"
Dans quel livre Nimzowitsch consacre-t-il un chapitre à la chaîne de pions ?
- [a] *L'Analyse du jeu des échecs*
- [b] *Mon système*
- [c] *Le Livre des jeux*
> *Mon système*, paru en allemand à partir de 1925. *L'Analyse du jeu des échecs* est de Philidor (1749) ; le *Livre des jeux* date du XIIIᵉ siècle.
:::

::: qcm reponse="c"
Comment appelle-t-on le pion le plus avancé d'une chaîne ?
- [a] La base
- [b] Le pivot
- [c] La tête
> La tête est protégée par le pion placé derrière elle, en diagonale ; la base, tout en arrière, ne l'est par personne.
:::

::: qcm reponse="a"
Dans l'Est-indienne fermée, vers quelle aile la chaîne noire c7-d6-e5-f4 pointe-t-elle ?
- [a] Vers l'aile roi, où les Noirs attaquent
- [b] Vers l'aile dame, où les Noirs attaquent
- [c] Vers le centre, qu'elle ouvre
> Une chaîne pointe du côté où ses pions sont avancés : on y a de l'espace, et c'est là qu'on attaque.
:::

::: qcm reponse="d"
Qu'appelle-t-on une rupture ?
- [a] Un échange de dames qui simplifie la position et rapproche la finale
- [b] Un pion qui recule pour protéger sa base
- [c] Une pièce sacrifiée sur la base adverse
- [d] Un coup de pion qui vient toucher un pion adverse pour ouvrir des lignes
> …c5 contre d4 dans la française, …f5 contre e4 dans l'Est-indienne : deux ruptures contre une base.
:::

::: qcm reponse="b"
Dans la française, après …cxd4 cxd4, la dame noire est en b6. Que vise-t-elle ?
- [a] Le roi blanc, directement
- [b] Le pion d4, devenu la base, et le pion b2
- [c] Le pion e5, la tête, à travers le pion d5
> La dame b6 voit d4 dès que le pion c5 a disparu, et elle attaque b2.
:::

::: qcm reponse="c"
Une chaîne de pions est-elle une faiblesse ?
- [a] Oui, toujours : il faut éviter d'en former
- [b] Non, jamais : elle protège tout
- [c] Elle donne de l'espace du côté où elle pointe, mais sa base est une cible
> Une chaîne est une force et une faiblesse à la fois : elle gagne de l'espace, et sa base appelle la rupture.
:::
