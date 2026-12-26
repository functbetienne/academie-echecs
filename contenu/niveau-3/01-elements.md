---
id: n3-elements
titre: Les éléments d'une position
ordre: 1
---
# Histoire

Au milieu du XIXᵉ siècle, les échecs vivent leur âge héroïque. On sacrifie, on fonce sur le roi, on gagne par l'éclat ou l'on perd avec panache, et le public applaudit les deux. Un coup est beau s'il est audacieux ; qu'il soit juste est une question secondaire, presque impolie.

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
Puis arrive un homme qui pose la question impolie. **Wilhelm Steinitz**, né à Prague en 1836, s'installe à Londres et bat **Adolf Anderssen** en match en 1866. Vingt ans plus tard, en 1886, il remporte contre **Johannes Zukertort** le premier match officiel pour le titre de champion du monde. Mais sa vraie conquête est ailleurs : il veut savoir **pourquoi** une attaque réussit.
:::

::: position fen="3r1rk1/p1pbnppp/2p1p3/8/3N4/4PB2/PPP2PPP/3R1RK1 w - - 0 15" cases="a7,c7,c6" eval="+="
Sa réponse a la sobriété d'un comptable : une position se juge par ses **éléments**. Le matériel, bien sûr, mais aussi l'activité des pièces, la [[structure-de-pions|structure de pions]], la sûreté des rois, l'[[espace]]. Une attaque n'est justifiée que si l'on possède déjà un avantage ; sans avantage, on manœuvre et l'on accumule de petits gains. Ici, une position d'école : aucun pion de plus, aucune menace, mais trois pions noirs isolés ou affaiblis. [[stockfish|Stockfish]] donne l'avantage aux Blancs, sur ce seul détail durable.
:::

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
Les romantiques trouvent cela bien ennuyeux. Steinitz gagne quand même, longtemps, jusqu'à ce qu'un jeune homme, **Emanuel Lasker**, lui prenne le titre en 1894. La manière de penser de Steinitz, elle, survit à sa défaite : elle est devenue celle de tous les joueurs sérieux. Aujourd'hui encore, quand un moteur évalue une position, il pèse, à sa façon, les mêmes éléments.
:::

::: qcm reponse="b"
Quelle idée Steinitz a-t-il apportée aux échecs ?
- [a] Il faut attaquer le roi dès que possible, avec le plus de pièces
- [b] Une position se juge par ses éléments ; l'attaque se justifie par un avantage
- [c] Le matériel est le seul élément qui compte vraiment, le reste est affaire de goût
:::

# Théorie

::: position fen="r1bq1rk1/1pp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 0 8" cases="a7" eval="+="
Juger une position, c'est répondre à une question : **qui est mieux, et pourquoi ?** On ne devine pas ; on passe en revue cinq [[element-de-position|éléments]], toujours dans le même ordre, pour les deux camps.

**1. Le matériel.** On compte avec la [[valeur-des-pieces|valeur des pièces]]. Ici, une partie italienne tranquille, mais le pion a7 a disparu : les Blancs ont un pion de plus, sans compensation visible pour les Noirs. Pourquoi c'est un avantage : plus on échange de pièces, plus ce pion pèse, car en [[finale]] il peut devenir un [[pion-passe|pion passé]]. Stockfish donne l'avantage aux Blancs.
:::

::: position fen="1r3rk1/pppb1ppp/n7/8/3N4/5B2/PPP2PPP/3RR1K1 w - - 0 16" cases="d4,f3,d1,e1,a6,d7,b8" eval="+="
**2. L'[[activite|activité]].** Le matériel est égal, la structure aussi. Mais compare les pièces. Le cavalier d4 rayonne au centre ; le cavalier a6 regarde le bord. Le fou f3 balaie la grande [[diagonale]] ; le fou d7 n'a aucune cible faible. Les tours blanches tiennent les [[colonne-ouverte|colonnes ouvertes]] *d* et *e* ; la tour b8 garde un pion. **Comment la mesurer** : compte les cases utiles que chaque pièce contrôle, et demande-toi si elle a un rôle. Les Blancs sont mieux.
:::

::: position fen="3r1rk1/p1pbnppp/2p1p3/8/3N4/4PB2/PPP2PPP/3R1RK1 w - - 0 15" cases="a7,c7,c6" eval="+="
**3. La [[structure-de-pions|structure de pions]].** Reprends la position de Steinitz. Les Noirs ont des [[pions-doubles|pions doublés]] en c7 et c6, et un [[pion-isole|pion isolé]] en a7. **Pourquoi c'est grave** : un pion ne recule jamais, et un pion isolé ne peut être protégé que par des pièces. Ces pièces deviennent des gardiennes au lieu d'être des attaquantes. Une faiblesse de structure est **durable** : elle sera encore là dans vingt coups. Les Blancs sont mieux.
:::

::: position fen="r2q1rk1/pb1nbp2/1p2pn1p/2pp2p1/2PP4/2NBPNB1/PP2QPPP/R2R2K1 b - - 1 12" depart="r2q1rk1/pb1nbppp/1p2pn2/2pp2B1/2PP4/2NBPN2/PP2QPPP/R2R2K1 b - - 0 10" avant="h7h6 g5h4 g7g5 h4g3" cases="f6,h5,g5,h6" fleches="d3h7" eval="+="
**4. La sûreté des rois.** Les Noirs ont poussé …h6 puis …g5 pour chasser le fou. Leur roi a perdu son abri : les cases f6 et h5 ne peuvent plus être protégées par aucun pion, et le fou d3 vise la diagonale qui mène à h7. **Comment juger** : regarde les pions devant chaque roi, les lignes ouvertes vers lui, et combien de pièces adverses peuvent venir. Rien n'est perdu ici, mais les Blancs sont mieux, et les Noirs devront toujours penser à leur roi.
:::

::: position fen="r1bq1rk1/pp1nbppp/2n1p3/2ppP3/3P1P2/2P2N2/PP1NB1PP/R1BQ1RK1 w - - 0 10" cases="e5,f4,d4" eval="+="
**5. L'[[espace]].** Les pions blancs e5, d4 et f4 sont avancés : derrière eux, les pièces blanches ont de la place pour manœuvrer, d'une aile à l'autre. Les pièces noires se marchent dessus derrière leurs pions e6 et d5 ; le fou c8 n'a aucune case. **Pourquoi c'est un avantage** : celui qui a plus d'espace transfère ses pièces plus vite vers le point décisif. Les Blancs sont mieux.
:::

::: position fen="rnbqkbnr/pppp1ppp/8/8/2B1P3/8/PB3PPP/RN1QK1NR b KQkq - 0 5" fleches="c4f7,b2g7" eval="="
**Statique ou dynamique.** Range chaque élément dans une de deux familles. Un [[avantage-statique|avantage statique]] dure : un pion de plus, une structure saine, un [[avant-poste]]. Un [[avantage-dynamique|avantage dynamique]] est un élan : une avance de [[developpement|développement]], une attaque, des pièces actives. Il fond si l'on ne s'en sert pas. Dans ce [[gambit]] danois, les Noirs ont deux pions de plus (statique) ; les Blancs ont deux fous braqués et une armée prête (dynamique). Stockfish juge l'ensemble égal.
:::

::: position fen="r1bq1rk1/pp1nbppp/2n1p3/2ppP3/3P1P2/2P2N2/PP1NB1PP/R1BQ1RK1 w - - 0 10"
**La méthode**, à chaque fois que la partie se calme :
1. passe les cinq éléments en revue, pour toi **et** pour l'adversaire ;
2. trouve la **plus grande différence** : c'est elle qui décide qui est mieux ;
3. classe-la : statique (on peut prendre son temps) ou dynamique (il faut agir vite) ;
4. seulement alors, cherche un coup.

**Quand ça ne marche pas** : les éléments ne s'additionnent pas comme des points. Un roi en danger peut valoir plus que deux pions, une seule menace concrète peut balayer tous les avantages durables. La revue des éléments dit où regarder ; le calcul dit si ça marche.
:::

::: qcm reponse="c"
Lequel de ces avantages est **statique** ?
- [a] Une avance de développement de trois temps
- [b] Une attaque contre le roi adverse
- [c] Un pion isolé dans le camp adverse
> Le pion isolé restera faible pendant toute la partie ; l'avance de développement et l'attaque fondent si l'on attend.
:::

# Démonstration

::: position fen="r1b1kbnr/1pp3pp/p4p2/2p5/4P3/1N6/PPP2PPP/RNBR2K1 b kq - 0 9" eval="="
**Une revue complète.** Une partie espagnole, après l'échange des dames. Passons les éléments en revue, dans l'ordre. **Matériel** : égal. **Structure** : les Blancs ont quatre pions contre trois à l'aile roi, une [[majorite-de-pions|majorité]] saine qui peut créer un pion passé ; les Noirs ont des pions doublés en c7 et c5, et leur majorité de l'aile dame ne peut pas en créer : c'est un net plus blanc, et il est statique.
:::

::: position fen="r1b1kbnr/1pp3pp/p4p2/2p5/4P3/1N6/PPP2PPP/RNBR2K1 b kq - 0 9" cases="c8,f8"
**Activité** : les Noirs ont la [[paire-de-fous|paire de fous]], deux pièces à longue portée dans une position qui va s'ouvrir ; c'est un plus noir. **Sûreté des rois** : les dames sont parties, aucun roi n'est en danger. **Espace** : à peu près égal. La plus grande différence ? Deux, qui se font face : la structure pour les Blancs, les fous pour les Noirs. Stockfish juge la position égale.
:::

::: position fen="r1b1kbnr/1pp3pp/p4p2/2p5/4P3/1N6/PPP2PPP/RNBR2K1 b kq - 0 9" fleches="c8e6,c8g4"
**Ce que la revue dit de la suite.** Le jugement annonce déjà les plans. Les Blancs veulent échanger des pièces : chaque échange rapproche une finale où leur majorité compte et où les fous noirs perdent de leur force. Les Noirs veulent garder leurs fous et ouvrir le jeu ; ils sortent le fou c8 tout de suite, en g4 avec un temps, ou en e6. C'est l'objet du module suivant : **du jugement au plan**.
:::

::: qcm reponse="a" fen="r1b1kbnr/1pp3pp/p4p2/2p5/4P3/1N6/PPP2PPP/RNBR2K1 b kq - 0 9"
Dans cette position, quel élément compense pour les Noirs leur structure abîmée ?
- [a] La paire de fous
- [b] Un pion de plus
- [c] La sûreté de leur roi, bien meilleure que celle du roi blanc
> Deux fous dans une position qui s'ouvre : un avantage d'activité qui équilibre la structure.
:::

# Exercices

::: coup fen="r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq - 0 6" solution="e1g1" moteur="plan"
Les deux camps ont sorti leurs pièces mineures. Avant de faire quoi que ce soit d'autre, mets ton roi à l'abri.
> Indice : le petit roque.
:::

::: coup fen="rnbq1rk1/ppp1bpp1/4pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQ - 1 7" solution="b7b6" moteur="plan"
Tu as les Noirs. Ta pièce la moins active est le fou c8, enfermé derrière le pion e6. Prépare sa sortie par la grande diagonale.
> Indice : un pas de pion lui ouvre la case b7.
:::

::: coup fen="rnbqk2r/ppppppbp/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4" solution="e2e4" moteur="plan"
Les Noirs t'abandonnent le centre. Prends de l'espace avec ton pion e.
> Indice : deux pions côte à côte au centre.
:::

::: qcm reponse="b" fen="1r3rk1/pppb1ppp/n7/8/3N4/5B2/PPP2PPP/3RR1K1 w - - 0 16"
Dans cette position, quel élément fait la différence ?
- [a] Le matériel
- [b] L'activité des pièces
- [c] L'espace, car les pions blancs sont plus avancés
> Matériel et structure sont égaux ; le cavalier a6, le fou d7 et la tour b8 sont passifs, les pièces blanches sont actives.
:::

::: qcm reponse="c"
Les Noirs ont une avance de développement, les Blancs un pion de plus. Qui doit se dépêcher ?
- [a] Les Blancs, avant que leur pion ne disparaisse
- [b] Personne : les deux avantages durent toute la partie
- [c] Les Noirs, car leur avantage est dynamique
> Un avantage dynamique fond : il faut s'en servir vite. Le pion de plus, lui, restera.
:::

# Pièges

::: position fen="r1b1k1nr/pppp1ppp/2n3q1/b3P3/2B5/1QN2N2/P4PPP/R1B2RK1 b kq - 0 10" eval="+="
**Compter le matériel, et s'arrêter là.** C'est le piège le plus courant. Dans ce gambit Evans, les Noirs ont **deux pions de plus**. Un joueur qui ne regarde que le matériel les croit gagnants. Fais la revue : le roi noir est au centre, les pièces blanches sont presque toutes sorties, le fou c4 et la dame b3 visent f7, le pion e5 prend des cases au cavalier g8. Stockfish donne même l'avantage aux Blancs, et les Noirs doivent jouer avec précision pour tenir.
:::

::: position fen="r1bq1rk1/pp1nbppp/1np1p3/3pP3/3P1P2/2PB1N2/PP4PP/RNBQ1RK1 w - - 0 10" fleches="d3h7" eval="+-"
**Oublier un élément.** L'erreur inverse : faire une belle revue de la structure et de l'espace, et oublier le roi. Ici, les Noirs ont bloqué le centre, mais aucun cavalier noir n'est en f6 pour défendre h7 : seul le roi le garde. Le fou d3 vise h7, le cavalier f3 peut sauter en g5. Les Blancs sont nettement mieux, et la raison n'est pas l'espace : c'est le roi noir, laissé seul.
:::

::: qcm reponse="a" fen="r1b1k1nr/pppp1ppp/2n3q1/b3P3/2B5/1QN2N2/P4PPP/R1B2RK1 b kq - 0 10"
Pourquoi les Noirs ne sont-ils pas mieux, avec deux pions de plus ?
- [a] Roi au centre et retard de développement compensent le matériel
- [b] Parce que les Blancs ont plus de pions qu'eux
- [c] Parce que les pions noirs sont tous doublés
> L'avantage dynamique des Blancs (développement, attaque contre f7) pèse plus que l'avantage statique des Noirs.
:::

# Limites

::: position fen="r3kb1r/pp1bnppp/1q2p3/n2pP3/2pP4/P1P2N2/1P1NBPPP/R1BQ1RK1 w kq - 6 10" cases="e5,d4,c4" eval="="
**Un élément seul ne décide pas.** Dans cette française avance, les Blancs ont plus d'espace à l'aile roi, les Noirs à l'aile dame avec leur pion c4. Chaque camp a son plus ; Stockfish juge la position égale. Un avantage d'espace n'est un avantage que si l'adversaire ne trouve pas de contre-jeu ailleurs.
:::

::: position fen="r1bq1rk1/pp1nbppp/2n1p3/2ppP3/3P1P2/2P2N2/PP1NB1PP/R1BQ1RK1 w - - 0 10"
**La revue ne remplace pas le calcul.** Elle te dit qui est mieux et où regarder, pas quel coup jouer. Une revue sert à choisir où chercher ; puis il faut vérifier, coup par coup, que l'idée marche dans la position concrète. Les meilleurs joueurs alternent les deux sans cesse.
:::

::: qcm reponse="b"
Les Blancs ont plus d'espace, mais les Noirs ont un fort contre-jeu sur l'autre aile. Que conclure ?
- [a] Les Blancs sont forcément mieux, car l'espace est un avantage
- [b] Il faut comparer avec le contre-jeu noir avant de juger
- [c] L'espace ne compte jamais au milieu de partie
> Un élément se juge face aux éléments de l'adversaire : c'est la plus grande différence qui décide.
:::

# Évaluation

::: qcm reponse="c"
Quels sont les cinq éléments d'une position vus dans ce module ?
- [a] Matériel, temps de réflexion, choix de l'ouverture, finale, espace
- [b] Matériel, roque, colonnes, diagonales, centre
- [c] Matériel, activité, structure, sûreté des rois, espace
> Ces cinq éléments, passés en revue pour les deux camps, permettent de juger une position.
:::

::: coup fen="r3kb1r/pp3ppp/2n1pn2/1N1q4/3P4/5N2/PP3PPP/R2QKB1R w KQkq - 0 9" solution="b5c7"
Le roi noir est resté au centre, la dame noire s'est avancée. Gagne du matériel.
> Indice : une fourchette avec échec.
:::

::: coup fen="r4rk1/ppp3pp/2n5/2b2p2/7q/2N5/PPP2PPP/R1BQ1RK1 w - - 0 12" solution="d1d5"
Les Noirs ont poussé leur pion f et menacent f2. Profite de la diagonale qui mène à leur roi.
> Indice : un échec qui attaque aussi une pièce non protégée.
:::

::: coup fen="r1bq1rk1/pp1n1ppp/2pb1n2/8/3PP3/2N2N2/PP3PPP/R1BQKB1R w KQ - 0 8" solution="e4e5"
Les Noirs ont placé deux pièces sur la sixième rangée, en d6 et en f6. Gagne de l'espace et du matériel d'un seul coup.
> Indice : un pion attaque deux pièces à la fois.
:::

::: coup fen="r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4" solution="b5c6" moteur="plan"
Abîme la structure de pions noire : échange ton fou pour que les Noirs aient des pions doublés.
> Indice : le fou prend le cavalier c6.
:::

::: coup fen="rnbqk2r/pppp1ppp/4pn2/8/1bPP4/P1N5/1P2PPPP/R1BQKBNR b KQkq - 0 4" solution="b4c3" moteur="plan"
Tu as les Noirs. Le fou b4 est attaqué. Plutôt que de reculer, donne aux Blancs des pions doublés.
> Indice : le fou prend le cavalier, avec échec.
:::

::: qcm reponse="a"
Lequel de ces avantages est **dynamique** ?
- [a] Des pièces mieux placées, prêtes à attaquer
- [b] Un pion passé protégé
- [c] Un pion de plus en finale
> Des pièces actives sont un élan : il faut s'en servir avant que l'adversaire ne réorganise ses forces.
:::

::: qcm reponse="b"
Ta revue des éléments montre une seule grande différence : ton adversaire a des pions isolés. Que fais-tu ?
- [a] Tu lances tout de suite une attaque contre son roi
- [b] Tu prends ton temps : cet avantage est statique
- [c] Tu proposes la nulle, puisque le matériel est égal
> Une faiblesse de structure ne disparaît pas : on manœuvre pour l'attaquer, sans précipitation.
:::

::: qcm reponse="d"
Les Noirs ont roqué, puis poussé …h6 et …g5 pour chasser un fou. Quel élément ont-ils affaibli ?
- [a] Le matériel
- [b] L'espace à l'aile dame
- [c] La paire de fous noire
- [d] La sûreté des rois
> Les pions g5 et h6 laissent des trous en f6 et h5 et ouvrent des lignes vers le roi noir.
:::

# À retenir

::: position fen="r1bq1rk1/pp1nbppp/2n1p3/2ppP3/3P1P2/2P2N2/PP1NB1PP/R1BQ1RK1 w - - 0 10"
**Les cinq éléments** : matériel, activité, structure de pions, sûreté des rois, espace. On les passe en revue pour les deux camps, toujours dans le même ordre, avant de chercher un coup.
:::

::: position fen="3r1rk1/p1pbnppp/2p1p3/8/3N4/4PB2/PPP2PPP/3R1RK1 w - - 0 15" cases="a7,c7,c6"
**La plus grande différence décide.** Les éléments ne s'additionnent pas : on cherche celui qui sépare le plus les deux camps. Ici, la structure noire, avec trois pions faibles.
:::

::: position fen="rnbqkbnr/pppp1ppp/8/8/2B1P3/8/PB3PPP/RN1QK1NR b KQkq - 0 5" fleches="c4f7,b2g7"
**Statique ou dynamique.** Un pion de plus ou une bonne structure durent ; une avance de développement ou une attaque fondent. Avec un avantage dynamique, on agit vite ; avec un avantage statique, on prend son temps.
:::

::: position fen="r1b1k1nr/pppp1ppp/2n3q1/b3P3/2B5/1QN2N2/P4PPP/R1B2RK1 b kq - 0 10"
**Le matériel ne dit pas tout.** Deux pions de plus pour les Noirs, et pourtant ce sont les Blancs qui sont mieux : roi au centre et retard de développement pèsent plus lourd.
:::

# Bonus

::: coup fen="rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2" solution="d5c4" moteur="plan"
Tu as les Noirs. Les Blancs t'offrent un pion. Prends-le : le matériel est un élément comme un autre.
> Indice : le pion d prend en c4.
:::

::: coup fen="r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 4" solution="f3d4" moteur="plan"
Reprends le pion avec ton cavalier, qui gagne une case centrale.
> Indice : le cavalier f3 prend en d4.
:::

::: coup fen="rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3" solution="e4e5" moteur="plan"
Prends de l'espace à l'aile roi en avançant ton pion e, et enferme le fou c8 noir.
> Indice : le pion e4 avance d'une case.
:::

::: coup fen="rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3" solution="e4e5" moteur="plan"
Même idée contre la Caro-Kann : gagne de l'espace avec ton pion e.
:::

::: coup fen="r4rk1/pp3ppp/2nqpn2/3p4/3P4/2NQPN2/PP3PPP/R4RK1 w - - 2 12" solution="a1c1|f1c1" moteur="plan"
La colonne *c* est ouverte. Rends une de tes tours active en l'y installant.
> Indice : Tc1, avec la tour a1 ou la tour f1.
:::

::: coup fen="r1bqk2r/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 b kq - 0 8" solution="e8g8" moteur="plan"
Tu as les Noirs. Le centre peut s'ouvrir d'un moment à l'autre. Mets ton roi à l'abri.
:::

::: qcm reponse="b"
Qui a remporté le premier match officiel pour le titre de champion du monde, en 1886 ?
- [a] Paul Morphy, le prodige de La Nouvelle-Orléans
- [b] Wilhelm Steinitz
- [c] Emanuel Lasker
> Steinitz bat Zukertort en 1886 ; Lasker lui prend le titre en 1894.
:::

::: qcm reponse="c"
Pourquoi un pion isolé est-il une faiblesse ?
- [a] Parce qu'il ne peut jamais avancer, même sur une colonne libre
- [b] Parce qu'il vaut moins d'un point
- [c] Aucun pion voisin ne peut le protéger
> Seules des pièces peuvent le défendre : elles deviennent des gardiennes.
:::

::: qcm reponse="a"
Comment mesurer l'activité d'une pièce ?
- [a] Compter les cases utiles qu'elle contrôle et voir si elle a un rôle
- [b] Regarder combien de fois elle a bougé depuis le début de la partie
- [c] Mesurer sa distance au roi adverse
> Une pièce active contrôle beaucoup de cases importantes ; une pièce passive en garde une seule, ou aucune.
:::

::: qcm reponse="d"
Lequel de ces éléments change le plus lentement ?
- [a] L'activité des pièces
- [b] L'avance de développement
- [c] L'initiative d'une attaque
- [d] La structure de pions
> Un pion ne recule jamais : la structure est l'élément le plus durable.
:::

::: qcm reponse="b"
Dans le gambit Evans vu dans les Pièges, que doivent faire les Noirs pour tenir ?
- [a] Gagner un troisième pion le plus vite possible
- [b] Finir leur développement et mettre leur roi à l'abri
- [c] Lancer leurs pions de l'aile roi, le roi resté au centre
> Avec deux pions de plus, le seul danger est dynamique : on sort ses pièces et on roque.
:::

::: qcm reponse="c"
Ta revue montre que tu as une avance de développement, et ton adversaire une meilleure structure. Que fais-tu ?
- [a] Tu échanges les dames pour aller en finale
- [b] Tu attends que l'adversaire finisse son développement
- [c] Tu ouvres le jeu vite, avant que ton avance ne fonde
> L'avantage dynamique se sert vite ; en finale, c'est la structure adverse qui parlerait.
:::
