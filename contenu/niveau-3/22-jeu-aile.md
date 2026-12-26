---
id: n3-jeu-aile
titre: L'espace et le jeu sur une aile
ordre: 22
---
# Histoire

Débarquée sur la côte d'Afrique, Didon obtint, dit la légende, autant de terre qu'en pouvait couvrir une peau de bœuf. Marché modeste. Elle découpa la peau en lanières très fines, les mit bout à bout, et entoura toute une colline : Carthage était née. Elle savait ce que vaut la place. Aux échecs, cette terre s'appelle l'[[espace]]. On la gagne avec les pions, qui avancent comme des bornes que l'on plante ; derrière elles, les pièces circulent à leur aise.

::: position fen="r1b1kbnr/pp3ppp/1q2p3/n2pP3/2pP4/P1P2N2/1P1N1PPP/R1BQKB1R w KQkq - 2 8" cases="e5,d4,c4,d5"
À la fin du XIXᵉ siècle, **Siegbert Tarrasch**, que tu as croisé plus tôt dans ce niveau, accordait à l'espace une très grande valeur : selon lui, une position à l'étroit se défend mal, car les pièces y manquent de cases. Dans cette française avance, une position d'école, chaque camp a planté ses bornes : les Blancs à l'aile roi avec le pion e5, les Noirs à l'aile dame avec le pion c4.
:::

::: position fen="r2qkb1r/ppp2ppp/1nn1p3/4Pb2/2PP4/2N1BN2/PP4PP/R2QKB1R b KQkq - 1 9" cases="c4,d4,e5"
Mais toute conquête a son revers. En 1921, **Alexandre Alekhine** invite les pions blancs à avancer, pour mieux les attaquer ensuite : c'est l'idée [[hypermodernes|hypermoderne]]. Ici, une ligne d'école de sa défense : les Blancs ont trois pions au centre, et ils ont de l'espace à revendre. Mais chacun de ces pions est loin de ses bases, et les pièces noires les visent déjà. Un territoire trop vaste devient une frontière trop longue à garder.
:::

::: qcm reponse="b"
Qu'appelle-t-on l'espace, aux échecs ?
- [a] Le nombre de cases vides sur l'échiquier au moment où l'on compte, sans tenir compte des pièces ni des pions
- [b] La partie de l'échiquier que l'on contrôle, surtout derrière ses pions avancés
- [c] La distance entre les deux rois
:::

# Théorie

::: position fen="r1b1kbnr/pp3ppp/1q2p3/n2pP3/2pP4/P1P2N2/1P1N1PPP/R1BQKB1R w KQkq - 2 8" cases="d6,f6,b3,d3"
**Quoi.** L'espace se lit sur les pions. Le pion blanc e5 contrôle d6 et f6, deux cases du camp noir : à l'aile roi, les pièces noires ont moins de place, et le cavalier g8 ne peut pas venir en f6 sans y être pris. Le pion noir c4, lui, contrôle b3 et d3, deux cases du camp blanc : à l'aile dame, ce sont les pièces blanches qui sont à l'étroit. Chaque [[chaine-de-pions|chaîne de pions]] pointe vers une aile, et c'est sur cette aile que son camp a de l'espace.
:::

::: position fen="r1bq1rk1/ppp1npbp/3p1np1/3Pp3/1PP1P3/2N2N2/P3BPPP/R1BQ1RK1 b - - 0 9" cases="b4,c4,d5"
**Pourquoi l'espace compte.** Dans cette Est-indienne, les pions blancs b4, c4 et d5 sont avancés à l'aile dame. Compte les coups possibles des pièces, sans les pions ni les rois : les pièces blanches en ont 26, les pièces noires 20. Derrière leurs pions, les pièces blanches ont des cases pour manœuvrer, et peuvent passer d'une aile à l'autre ; les pièces noires se gênent davantage. C'est pourquoi le camp qui a de l'espace évite souvent les échanges : chaque pièce échangée rend un peu d'air à l'adversaire.
:::

::: position fen="r2q1rk1/1p1nbppp/p1p1pn2/2Pp1b2/3P1B2/2N1PN2/PP2BPPP/R2Q1RK1 w - - 4 10" cases="c5,b6,d6" fleches="b2b4"
**Comment : jouer là où l'on a de l'espace.** Dans cette slave, le pion blanc c5 a gagné de l'espace à l'aile dame : il enlève les cases b6 et d6 aux pièces noires. Le plan des Blancs se joue donc de ce côté : b4, puis b5, pour ouvrir des lignes là où leurs pièces ont de la place et où les pièces noires en manquent. La méthode, en trois points :
1. **Repère l'aile** où pointent tes pions et où tu as de l'espace.
2. **Agrandis-le** avec des pions soutenus, sans laisser de pièce sans défense derrière eux.
3. **Ouvre une ligne** sur cette aile, par une [[rupture]], au moment où tes pièces y sont prêtes.
:::

::: position fen="r2qkb1r/ppp2ppp/1nn1p3/4Pb2/2PP4/2N1BN2/PP4PP/R2QKB1R b KQkq - 1 9" cases="d4,e4" eval="+="
**Quand ça ne marche pas : la surextension.** Un pion avancé ne recule jamais. Dans cette Alekhine, les Blancs ont beaucoup d'espace, et Stockfish les préfère encore. Mais regarde ce qu'ils ont laissé derrière eux : la case e4 n'est plus gardée par aucun pion blanc, car la colonne *f* n'en a plus, et le pion d ne reviendra pas en d3. Le pion d4, lui, est déjà visé par le cavalier c6. Quand les pions avancent plus vite que les pièces ne peuvent les soutenir, on parle de [[surextension]] : l'espace devient une liste de cibles.
:::

::: qcm reponse="c" fen="r1b1kbnr/pp3ppp/1q2p3/n2pP3/2pP4/P1P2N2/1P1N1PPP/R1BQKB1R w KQkq - 2 8"
Dans cette française avance, sur quelle aile les Noirs ont-ils de l'espace ?
- [a] À l'aile roi, car leur roi est encore en e8
- [b] Nulle part : seuls les Blancs ont de l'espace
- [c] À l'aile dame, grâce au pion c4 qui contrôle b3 et d3
> Chaque chaîne pointe vers une aile : e5 pour les Blancs à l'aile roi, c4 pour les Noirs à l'aile dame.
:::

# Démonstration

::: ligne fen="r1bq1rk1/ppp1npbp/3p1np1/3Pp3/1PP1P3/2N2N2/P3BPPP/R1BQ1RK1 b - - 0 9" coups="f6h5 f1e1 f7f5 f3g5 h5f6" camp="noirs"
**Chacun son aile.** Une ligne d'école de l'Est-indienne. Les Blancs ont de l'espace à l'aile dame ; les Noirs vont chercher le leur à l'aile roi. Avance coup par coup.
- Le cavalier quitte f6 pour laisser passer le pion f.
- La tour quitte f1 : le fou e2 pourra s'y replier si l'aile roi s'échauffe.
- La rupture noire : le pion f vient toucher e4, à l'aile roi, là où les pions noirs pointent.
- Le cavalier blanc saute en g5, d'où il vise e6.
- Le cavalier noir revient en f6, pour garder e4 et défendre son roi.
:::

::: position fen="r1bq1rk1/ppp1n1bp/3p1np1/3PppN1/1PP1P3/2N5/P3BPPP/R1BQR1K1 w - - 2 12" cases="c4,f5"
**Le bilan.** La partie s'est coupée en deux. À l'aile dame, les Blancs ont l'espace et préparent c5 ; à l'aile roi, les Noirs ont poussé …f5 et leurs pièces s'y rassemblent. Aucun des deux camps ne cherche à se battre sur l'aile de l'autre : chacun joue là où ses pions lui ont gagné de la place.
:::

::: qcm reponse="a" fen="r1bq1rk1/ppp1n1bp/3p1np1/3PppN1/1PP1P3/2N5/P3BPPP/R1BQR1K1 w - - 2 12"
Dans cette Est-indienne, sur quelle aile les Blancs vont-ils surtout jouer ?
- [a] À l'aile dame, où leurs pions b4, c4 et d5 leur donnent de l'espace
- [b] À l'aile roi, contre le pion f5, en lançant leurs pions g et h vers le roi noir pour ouvrir des colonnes
- [c] Au centre, en échangeant tous les pions
> Les pions blancs pointent vers l'aile dame : c'est là que leurs pièces ont de la place.
:::

# Exercices

::: coup fen="rnbqkb1r/1p2pppp/p1p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq - 0 5" solution="c4c5" moteur="plan"
Prends de l'espace à l'aile dame : avance ton pion c4 en c5, pour enlever les cases b6 et d6 aux pièces noires.
:::

::: coup fen="r1bq1rk1/ppp1npbp/3p1np1/3Pp3/1PP1P3/2N2N2/P3BPPP/R1BQ1RK1 b - - 0 9" solution="a7a5" moteur="plan"
Tu as les Noirs. Les Blancs gagnent de l'espace à l'aile dame. Freine-les : attaque le pion b4 avec ton pion a.
> Indice : un pion avancé loin de ses bases est une cible.
:::

::: coup fen="r1b1kbnr/pp3ppp/1q2p3/n2pP3/2pP4/P1P2N2/1P1N1PPP/R1BQKB1R w KQkq - 2 8" solution="a1b1" moteur="plan"
Le pion noir c4 te prive d'espace à l'aile dame. Prépare b3, qui viendra le toucher : place ta tour a1 en b1.
> Indice : la tour soutiendra la poussée du pion b.
:::

::: qcm reponse="b"
Tu as plus d'espace que ton adversaire. Que fais-tu des échanges de pièces ?
- [a] Je les recherche : moins il y a de pièces, mieux je me porte
- [b] Je les évite en général : chaque échange rend de l'air à l'adversaire
- [c] Je n'y pense pas : l'espace ne change rien aux échanges, seule compte la valeur des pièces
> Le camp à l'étroit gagne à échanger ; celui qui a l'espace garde ses pièces.
:::

::: qcm reponse="d"
Comment savoir sur quelle aile jouer quand le centre est bloqué ?
- [a] On joue toujours à l'aile roi, là où se trouve le roi adverse, puisque le mat est le but de la partie
- [b] On joue toujours à l'aile dame, loin des rois
- [c] On tire au sort
- [d] On regarde vers où pointent ses pions : c'est là qu'on a de l'espace
> Une chaîne de pions désigne son aile : e5-d4 pointe vers l'aile roi, d5-c4 vers l'aile dame.
:::

# Pièges

::: position fen="r1bq1rk1/1pp1npbp/3p1np1/p2Pp3/1PP1P3/2N2N2/P3BPPP/R1BQ1RK1 w - - 0 10" cases="b4,a1" fleches="a2a3"
**Soutenir un pion avancé… sans compter.** Les Noirs ont attaqué le pion b4 avec …a5. Il paraît naturel de le soutenir par a3. Mais regarde la colonne *a* : si les Noirs prennent en b4 et que le pion a3 reprend, la colonne s'ouvre entre la tour a8 et la tour a1. Et la tour a1 n'est défendue par personne : la dame d1 en est séparée par le fou c1.
:::

::: position fen="r1bq1rk1/1pp1npbp/3p1np1/p2Pp3/1PP1P3/P1N2N2/4BPPP/R1BQ1RK1 b - - 0 10" depart="r1bq1rk1/1pp1npbp/3p1np1/p2Pp3/1PP1P3/2N2N2/P3BPPP/R1BQ1RK1 w - - 0 10" avant="a2a3" suite="a5b4 a3b4 a8a1" cases="b4,a1" fleches="a5b4" eval="-+"
**Ce qui se passe.** Les Blancs ont joué a3. Les Noirs prennent en b4 : si axb4, la tour a8 prend la tour a1. Stockfish juge les Noirs gagnants. Le pion a3 venait soutenir son voisin ; il a surtout ouvert la porte à la tour.
:::

::: coup fen="r1bq1rk1/1pp1npbp/3p1np1/p2Pp3/1PP1P3/P1N2N2/4BPPP/R1BQ1RK1 b - - 0 10" solution="a5b4"
Tu as les Noirs. Les Blancs ont soutenu leur pion b4 par a3. Gagne du matériel.
> Indice : regarde ce qu'il y a au bout de la colonne a.
:::

# Limites

::: position fen="r3kbnr/pp1b1ppp/1q2p3/n2pP3/2pP4/P1P2NP1/1P1N1P1P/1RBQKB1R b Kkq - 0 9" cases="e5,c4" eval="="
**Moins d'espace n'est pas une défaite.** Dans cette française avance, les Noirs ont moins d'espace à l'aile roi, et leur cavalier g8 n'a pas encore de bonne case. Pourtant Stockfish juge la position égale. Leur pion c4 leur donne l'aile dame, et le pion blanc e5, très avancé, pourra être attaqué plus tard par …f6. Avoir moins d'espace oblige à jouer avec précision ; cela ne perd pas.
:::

::: position fen="r1bqr1k1/ppn2pbp/3p1np1/2pP4/P3P3/2N2P2/1P1NB1PP/R1BQ1RK1 b - - 0 12" cases="d5,e4,b5" fleches="b7b5"
**L'espace adverse se combat par une rupture.** Dans cette Benoni, les Blancs ont de l'espace au centre avec leurs pions d5 et e4. Les Noirs, à l'étroit, ne restent pas passifs : ils ont une [[majorite-de-pions|majorité]] à l'aile dame, et ils préparent la rupture …b5, avec …b6, …a6 et …Tb8. Le camp qui manque d'espace cherche toujours un coup de pion qui viendra frapper les bornes adverses.
:::

::: qcm reponse="c"
Quel est le revers d'un espace gagné par des pions très avancés ?
- [a] Aucun : plus les pions avancent, mieux c'est
- [b] Les pièces ont moins de place derrière eux, et se gênent
- [c] Les pions avancés deviennent des cibles, et laissent derrière eux des cases qu'aucun pion ne gardera plus
> Un pion ne recule jamais : chaque pas en avant laisse une case derrière lui.
:::

# Évaluation

::: coup fen="r3kb1r/pp1bnppp/q3p3/n2pP3/2pP4/P1P2N2/1P1N1PPP/1RBQKB1R w Kkq - 2 10" solution="b2b4"
Le cavalier noir s'est aventuré en a5, au bord de l'échiquier. Il n'a presque plus de cases : gagne-le.
> Indice : si les Noirs prennent en passant, la diagonale f1-a6 s'ouvre vers leur dame.
:::

::: coup fen="r1bqk2r/1p1nppbp/p1p3p1/2Pp4/1P1PnB2/2N1PN1P/P4PP1/R2QKB1R b KQkq - 0 9" solution="e4c3"
Tu as les Noirs. Les Blancs ont poussé b4 pour soutenir leur pion c5, qui leur donne de l'espace. Gagne du matériel.
> Indice : quel pion protégeait le cavalier c3 ?
:::

::: coup fen="1rbqr1k1/p1n2pbp/1p1p1np1/2pP4/P3P3/1PN2P2/3NB1PP/R1BQ1R1K b - - 0 14" solution="f6d5"
Tu as les Noirs. Le pion d5 est la pointe de l'espace blanc. Les Blancs viennent de jouer b3. Gagne du matériel.
> Indice : après …Cfxd5 exd5, ton fou g7 voit le cavalier c3, que plus aucun pion ne protège.
:::

::: coup fen="r1bq1rk1/pp2n2p/2pp1npb/3PppN1/1PP1P3/2N1BP2/P3B1PP/R2QR2K b - - 3 14" solution="f5f4"
Tu as les Noirs. Gagne de l'espace à l'aile roi… et du matériel avec.
> Indice : un pas de pion attaque le fou e3 et coupe sa diagonale vers g5.
:::

::: qcm reponse="a"
Comment repère-t-on l'aile où l'on a de l'espace ?
- [a] Aux pions avancés et aux cases qu'ils contrôlent dans le camp adverse
- [b] Au nombre de pièces déjà développées de ce côté, quelle que soit la position des pions
- [c] À la position des rois
> Un pion en e5 contrôle d6 et f6 : il donne de l'espace à l'aile roi.
:::

::: qcm reponse="d"
Que veut dire « surextension » ?
- [a] Avoir placé trop de pièces sur une même aile, au point qu'elles se gênent entre elles
- [b] Roquer trop tard
- [c] Avoir un pion de plus que l'adversaire
- [d] Avoir avancé ses pions plus loin que ses pièces ne peuvent les soutenir
> Des pions trop avancés deviennent des cibles, et laissent derrière eux des cases faibles.
:::

::: qcm reponse="b"
Tu manques d'espace. Que cherches-tu en priorité ?
- [a] À avancer tous tes pions en même temps, pour rattraper ton retard
- [b] À échanger des pièces et à préparer une rupture contre les pions avancés adverses
- [c] À attendre sans rien faire
> Les échanges donnent de l'air, et la rupture attaque les bornes de l'adversaire.
:::

::: qcm reponse="c"
Dans une position où le centre est bloqué, les Blancs ont de l'espace à l'aile dame et les Noirs à l'aile roi. Que se passe-t-il le plus souvent ?
- [a] Les deux camps attaquent la même aile, l'une après l'autre
- [b] La partie est nulle
- [c] Chacun joue sur son aile, et le plus rapide l'emporte souvent
> Chaque camp joue là où ses pions lui ont gagné de la place : la partie devient une course.
:::

# À retenir

::: position fen="r1b1kbnr/pp3ppp/1q2p3/n2pP3/2pP4/P1P2N2/1P1N1PPP/R1BQKB1R w KQkq - 2 8" cases="d6,f6,b3,d3"
**L'espace.** Les pions avancés contrôlent des cases du camp adverse (e5 : d6 et f6 ; c4 : b3 et d3). Chaque chaîne pointe vers l'aile où son camp a de l'espace.
:::

::: position fen="r1bq1rk1/ppp1npbp/3p1np1/3Pp3/1PP1P3/2N2N2/P3BPPP/R1BQ1RK1 b - - 0 9" cases="b4,c4,d5"
**Pourquoi il compte.** Derrière leurs pions, les pièces ont plus de cases et passent d'une aile à l'autre. Avec l'espace, on évite les échanges ; à l'étroit, on les cherche.
:::

::: position fen="r2q1rk1/1p1nbppp/p1p1pn2/2Pp1b2/3P1B2/2N1PN2/PP2BPPP/R2Q1RK1 w - - 4 10" fleches="b2b4"
**Jouer sur son aile.** On joue là où l'on a de l'espace : on l'agrandit avec des pions soutenus, puis on ouvre une ligne par une rupture.
:::

::: position fen="r2qkb1r/ppp2ppp/1nn1p3/4Pb2/2PP4/2N1BN2/PP4PP/R2QKB1R b KQkq - 1 9" cases="d4,e4"
**La surextension.** Des pions trop avancés deviennent des cibles et laissent des cases que plus aucun pion ne gardera. Le camp à l'étroit les attaque par une rupture.
:::

# Bonus

::: coup fen="r2qkb1r/ppp2ppp/1nn1p3/4Pb2/2PP4/2N1BN2/PP4PP/R2QKB1R b KQkq - 1 9" solution="f8b4" moteur="plan"
Tu as les Noirs. Attaque le centre blanc avec tes pièces : cloue le cavalier c3 avec ton fou f8.
:::

::: coup fen="r1bq1rk1/ppp1n1bp/3p1np1/3PppN1/1PP1P3/2N5/P3BPPP/R1BQR1K1 w - - 2 12" solution="b4b5" moteur="plan"
Poursuis ton expansion à l'aile dame : avance ton pion b d'une case.
:::

::: coup fen="r1bqr1k1/ppn2pbp/3p1np1/2pP4/P3P3/2N2P2/1P1NB1PP/R1BQ1RK1 b - - 0 12" solution="b7b6" moteur="plan"
Tu as les Noirs. Prépare ta rupture à l'aile dame : pousse ton pion b d'une case, pour soutenir c5.
:::

::: coup fen="r1bq1rk1/1pp1npbp/3p1np1/p2Pp3/1PP1P3/2N2N2/P3BPPP/R1BQ1RK1 w - - 0 10" solution="b4a5" moteur="plan"
Les Noirs attaquent ton pion b4 avec …a5. Plutôt que de le soutenir, prends en a5.
:::

::: coup fen="r3kbnr/pp1b1ppp/1q2p3/n2pP3/2pP4/P1P2NP1/1P1N1P1P/1RBQKB1R b Kkq - 0 9" solution="e8c8" moteur="plan"
Tu as les Noirs. Les Blancs ont de l'espace à l'aile roi. Mets ton roi à l'abri de l'autre côté : fais le grand roque.
:::

::: coup fen="rnbqkb1r/1p2pppp/p1p2n2/2Pp4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq - 0 5" solution="b7b6" moteur="plan"
Tu as les Noirs. Le pion blanc c5 t'enlève de l'espace. Attaque-le tout de suite : pousse ton pion b d'une case.
:::

::: qcm reponse="c"
En quelle année Alekhine a-t-il présenté sa défense, qui invite les pions blancs à avancer ?
- [a] En 1851
- [b] En 1972
- [c] En 1921
> Au tournoi de Budapest, en 1921 : une idée hypermoderne.
:::

::: qcm reponse="a"
Pourquoi un pion avancé laisse-t-il des cases faibles derrière lui ?
- [a] Parce qu'un pion ne recule jamais : les cases qu'il gardait ne seront plus gardées
- [b] Parce qu'il bloque ses propres pièces
- [c] Parce qu'il peut être pris en passant à chaque coup, tant qu'il reste dans le camp adverse
> Un pion parti de e4 vers e5 ne gardera plus jamais d5 ni f5 : ce sont des cases que l'adversaire pourra occuper.
:::

::: qcm reponse="d"
Dans la française avance, quel pion blanc donne aux Blancs de l'espace à l'aile roi ?
- [a] Le pion d4, qui ne contrôle que des cases du camp blanc
- [b] Le pion c3
- [c] Le pion f2
- [d] Le pion e5
> Le pion e5 contrôle d6 et f6, deux cases du camp noir.
:::

::: qcm reponse="b"
Quel est le principal avantage d'avoir plus d'espace ?
- [a] Le roi est automatiquement en sécurité
- [b] Les pièces ont plus de cases pour manœuvrer, et passent plus facilement d'une aile à l'autre
- [c] On gagne un pion
> Derrière les pions avancés, les pièces circulent ; en face, elles se gênent.
:::

::: qcm reponse="c"
Les Blancs ont de l'espace à l'aile dame, les Noirs à l'aile roi. Les Blancs lancent leurs pions g et h. Qu'en penses-tu ?
- [a] C'est le bon plan : on attaque toujours le roi
- [b] Cela ne change rien
- [c] C'est risqué : ils jouent sur l'aile où l'adversaire a l'espace, et délaissent la leur
> On joue là où l'on a de l'espace ; sur l'aile de l'adversaire, ses pièces sont chez elles.
:::

::: qcm reponse="a"
Que cherche le camp à l'étroit, face à un espace adverse ?
- [a] Une rupture, un coup de pion qui vient frapper les pions avancés adverses
- [b] Un pion passé immédiat
- [c] L'échange des dames, et rien d'autre, quelle que soit la position
> La rupture ouvre des lignes et rend de l'air aux pièces : …b5 dans la Benoni, …f6 dans la française.
:::
