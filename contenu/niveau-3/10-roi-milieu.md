---
id: n3-roi-milieu
titre: Le roi au milieu de partie
ordre: 10
---
# Histoire

Au temps des romantiques, au XIXᵉ siècle, le roi était une cible. On sacrifiait pièce sur pièce pour l'atteindre, et la partie se jugeait à l'élégance de l'attaque. Le roi, lui, n'avait qu'un rôle : se cacher, et espérer que ses défenseurs tiennent bon.

::: position fen="r1b1kbnr/pppp1ppp/2n5/8/3PPp1q/2N5/PPP1K1PP/R1BQ1BNR b kq - 2 5" avant="e2e4 e7e5 b1c3 b8c6 f2f4 e5f4 d2d4 d8h4 e1e2" cases="e2" eval="="
Puis vint **Wilhelm Steinitz**, qui regardait le roi d'un autre œil. Pour lui, c'était une pièce forte, capable de se défendre elle-même, pourvu que ses pions et ses pièces soient bien placés. Il le prouvait jusque dans ses ouvertures : dans le **gambit Steinitz**, après 1.e4 e5 2.Cc3 Cc6 3.f4 exf4 4.d4 Dh4+, le roi blanc part en e2 dès le cinquième coup. Le coup surprend encore aujourd'hui ; Stockfish, lui, juge la position à peu près égale : les Blancs ont donné un pion contre un centre fort et des temps à gagner sur la dame noire, que leur cavalier attaquera depuis f3.
:::

::: position fen="r1bk1b1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 w - - 0 9" cases="d8"
Un siècle plus tard, la leçon a mûri. À Londres, en 2000, **Vladimir Kramnik** affronte **Garry Kasparov** pour le titre mondial, et ressort une vieille défense, la berlinoise de l'espagnole. Les dames disparaissent dès le huitième coup ; le roi noir se trouve en d8, il ne [[roque|roquera]] jamais. Kasparov ne parvient pas à percer ce mur, et Kramnik devient champion du monde. Le roi n'est pas toujours une cible : tout dépend de ce qui reste sur l'échiquier.
:::

::: qcm reponse="a"
Que pensait Steinitz du roi au milieu de partie ?
- [a] Que c'était une pièce forte, capable de se défendre
- [b] Qu'il fallait toujours le cacher dans un coin, derrière ses tours
- [c] Qu'il valait moins qu'un pion, puisqu'il ne peut pas être pris
:::

# Théorie

::: position fen="r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 2 7" cases="f2,g2,h2,f3,g1" eval="="
**Quoi.** Un roi est en sécurité quand trois conditions sont réunies : il est **roqué**, derrière un [[bouclier-de-pions|bouclier de pions]] intact (ici f2, g2, h2) ; une pièce le **défend** (le cavalier f3 garde h2, et empêche une dame adverse de s'installer en h4 ou en g5) ; aucune **ligne ouverte** ne mène à lui. Dans cette italienne, les deux rois remplissent les trois conditions : la position est égale.
:::

::: position fen="r1bqk2r/ppp1bppp/2n2n2/6B1/2B5/2N2N2/PPP2PPP/R2QR1K1 w kq - 0 9" cases="e8,e1,d1" eval="+-"
**Pourquoi.** Tant que les dames sont sur l'échiquier, un roi exposé est une cible. Ici, le roi noir est resté en e8. Les [[colonne-ouverte|colonnes]] *d* et *e* sont ouvertes, et les pièces blanches sont toutes en jeu : la tour e1 cloue le fou e7, la dame vise d8, le fou g5 attaque le cavalier f6. Le matériel est égal, mais les Blancs ont un avantage décisif. Un roi au centre, quand le centre est ouvert, paie chaque coup de retard.
:::

::: position fen="r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1 b - - 0 9" cases="g1,h3,h2,f3" eval="="
**Comment.** Les règles de la défense, dans cette espagnole fermée :
1. **Roque tôt**, avant que le centre ne s'ouvre.
2. **Ne pousse pas les pions devant ton roi sans raison** : un pion qui avance laisse derrière lui des cases que plus aucun pion ne défendra.
3. **Garde un défenseur** près du roi : ici, le cavalier f3.
4. **Donne de l'air au bon moment** : le coup h3 crée une [[luft]] contre le [[mat-du-couloir|mat du couloir]], et empêche en plus …Fg4, qui clouerait le cavalier f3.
5. **Échange les pièces qui attaquent** ton roi : moins il y a d'attaquants, moins il y a de danger.
:::

::: position fen="r1bk1b1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 w - - 0 9" cases="d8" eval="="
**Quand ça ne marche pas.** Sans les dames, l'adversaire n'a presque plus de quoi mater, et le roi peut quitter son abri. Dans la berlinoise, le roi noir est en d8, au milieu de l'échiquier, et il a perdu le droit de roquer. Pourtant Stockfish juge la position égale. Sans dames, un roi au centre est même souvent **mieux** placé : il est déjà près des pions qu'il devra défendre ou attaquer en [[finale]].
:::

::: qcm reponse="c"
Quelles sont les trois conditions d'un roi en sécurité au milieu de partie ?
- [a] Être sur une case blanche, tout près de sa dame, et loin des tours adverses
- [b] Avoir roqué, avoir avancé ses pions g et h, et garder sa dame à côté de lui
- [c] Un bouclier de pions, un défenseur proche, aucune ligne ouverte
> Les pions l'abritent, une pièce le défend, et aucune ligne ne permet aux pièces adverses de l'atteindre.
:::

# Démonstration

::: ligne fen="r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq - 0 6" coups="e1g1 e8g8 h2h3 a7a6 f1e1"
**Mettre son roi à l'abri, sans hâte et sans faute.** Une italienne tranquille.
- Les Blancs roquent, avant que le centre ne s'ouvre.
- Les Noirs aussi.
- Le coup h3 fait d'une pierre deux coups : il donne de l'air au roi pour plus tard, et il empêche …Fg4, qui clouerait le cavalier f3, le défenseur du roi.
- Les Noirs préparent l'aile dame.
- La tour se place au centre. Le roi blanc n'a plus besoin de rien : bouclier f2-g2-h3, défenseur f3, aucune ligne ouverte.
:::

::: position fen="r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N1P/PP3PP1/RNBQR1K1 b - - 1 8" cases="g1,f3,h3" eval="="
**Le bilan.** Les deux rois sont en sécurité, les deux camps peuvent jouer au centre et aux ailes sans craindre un coup de théâtre. La position est égale. Un roi bien abrité, c'est la liberté de faire des plans.
:::

::: qcm reponse="b" fen="r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N1P/PP3PP1/RNBQR1K1 b - - 1 8"
Pourquoi le coup h3 est-il utile ici ?
- [a] Parce qu'il prépare g4 et une attaque immédiate contre le roi noir
- [b] Il donne de l'air au roi et empêche …Fg4
- [c] Parce qu'il protège le pion e4
> Une luft pour plus tard, et pas de clouage du cavalier f3 : deux services en un coup.
:::

# Exercices

::: coup fen="r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq - 1 6" solution="e8g8" moteur="plan"
Tu as les Noirs. Les Blancs ont roqué. Mets ton roi à l'abri à ton tour.
:::

::: coup fen="r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 2 7" solution="h2h3" moteur="plan"
Donne de l'air à ton roi et empêche …Fg4 en un seul coup : avance ton pion h d'une case.
:::

::: coup fen="rnbqk2r/ppp1bppp/4pn2/3p2B1/2PP4/2N1P3/PP3PPP/R2QKBNR b KQkq - 0 5" solution="e8g8" moteur="plan"
Tu as les Noirs, dans le Gambit dame refusé. Mets ton roi à l'abri.
:::

::: qcm reponse="d"
Ton roi est roqué derrière ses pions f2, g2 et h2. Tu as envie de pousser g4 pour chasser un fou. Que dois-tu savoir ?
- [a] Rien : un pion avancé gagne toujours de l'espace
- [b] Que la règle interdit de pousser le pion g quand on a roqué
- [c] Que le pion g4 protégera mieux le roi que le pion g2
- [d] Que les cases f3 et h3 ne seront plus jamais défendues par ce pion
> Un pion ne recule jamais : les cases qu'il quitte restent sans gardien.
:::

::: qcm reponse="a"
Pourquoi le cavalier f3 est-il un si bon défenseur du petit roque ?
- [a] Il garde h2, et les cases h4 et g5
- [b] Parce qu'il peut roquer avec le roi, à la place de la tour
- [c] Parce qu'un cavalier ne peut jamais être échangé contre un fou
> Le cavalier f3 est le gardien classique de l'aile roi ; quand il disparaît, h2 devient souvent une cible.
:::

# Pièges

::: position fen="rnbqkbnr/pppp2pp/5p2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3" avant="e2e4 e7e5 g1f3 f7f6" suite="f3e5 f6e5 d1h5" cases="f7,f6,e8,h5" fleches="d1h5"
**Le pion du roi qui part trop tôt.** Après 1.e4 e5 2.Cf3, les Noirs défendent leur pion e5 avec …f6. Le pion f a quitté le roi : la diagonale h5-e8 est ouverte. Cette défense porte le nom de Damiano, un auteur portugais de la Renaissance… qui la déconseillait déjà. Les Blancs peuvent sacrifier leur cavalier en e5 : si les Noirs le prennent, la dame entre en h5 avec échec.
:::

::: coup fen="rnbqkbnr/pppp2pp/8/4p3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq - 0 4" solution="d1h5"
Les Noirs ont pris ton cavalier en e5. Remercie-les, et montre-leur ce qu'est un roi sans abri.
> Indice : un échec de la dame par la diagonale que le pion f a ouverte.
:::

# Limites

::: position fen="r1bq1rk1/ppp2p2/2np1n1p/2b1p1p1/2B1P2B/2PP1N2/PP3PPP/RN1Q1RK1 w - - 0 9" depart="r1bq1rk1/ppp2ppp/2np1n2/2b1p1B1/2B1P3/2PP1N2/PP3PPP/RN1Q1RK1 b - - 0 7" avant="h7h6 g5h4 g7g5" cases="g5,h6" eval="="
**Pousser les pions du roque n'est pas toujours une faute.** Dans cette italienne, les Noirs ont joué …h6 pour chasser le fou de g5, puis …g5 pour le chasser de h4. Leur roque est affaibli, mais les Blancs n'ont pas assez de pièces près du roi noir pour en profiter : un sacrifice en g5 ne donnerait rien. Stockfish juge la position égale. La règle dit de ne pas avancer ces pions **sans raison** ; ici, la raison est bonne, et le calcul la confirme.
:::

::: position fen="r1b1kbnr/pp3ppp/1qn1p3/3pP3/2pP4/P1P2N2/1P3PPP/RNBQKB1R w KQkq - 0 7" cases="e1,e8,d4,e5" eval="="
**Le roi au centre, quand le centre est fermé.** Dans cette française avance, aucun des deux rois n'a roqué. Mais les pions d4, e5, d5 et e6 bloquent le centre : aucune colonne ne peut s'y ouvrir vite. Les rois peuvent attendre sans danger, et Stockfish juge la position égale. Ce n'est pas le centre qui est dangereux pour le roi, ce sont les lignes ouvertes.
:::

::: qcm reponse="c"
Quand un roi peut-il rester au centre sans danger au milieu de partie ?
- [a] Jamais, il faut toujours roquer avant le cinquième coup de la partie
- [b] Quand il est protégé par sa dame, placée juste à côté de lui
- [c] Sans les dames, ou avec un centre fermé
> Le danger vient des lignes ouvertes et des pièces qui peuvent les emprunter, la dame la première.
:::

# Évaluation

::: coup fen="4r1k1/2rq1ppp/8/8/8/8/PP2QPPP/4R1K1 w - - 0 25" solution="e2e8 d7e8 e1e8"
Le roi noir n'a aucune case de fuite. Mate en deux coups.
> Indice : la dame se sacrifie sur la dernière rangée.
:::

::: coup fen="r1bqkb1r/ppp2ppp/3p1n2/4n3/8/1BN5/PPPN1PPP/R1BQR1K1 w kq - 0 9" solution="f2f4"
Le roi noir est resté en e8, et ta tour e1 cloue le cavalier e5. Gagne une pièce.
> Indice : un pion attaque le cavalier cloué.
:::

::: coup fen="2r2rk1/pbq2p1p/1p4pQ/8/8/5N2/PPP2PPP/R4RK1 w - - 0 20" solution="f3g5"
Les Noirs n'ont plus de fou de cases noires, et aucun cavalier pour défendre h7. Ta dame est déjà en h6. Trouve le coup décisif.
> Indice : menace Dxh7 mat.
:::

::: coup fen="r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 5" solution="e1g1" moteur="plan"
Dans cette espagnole, mets ton roi à l'abri.
:::

::: coup fen="r1bq1rk1/pp1n1ppp/2p5/3p4/3P4/2PQ1N2/PPB2PPP/R3R1K1 b - - 1 14" solution="d7f6" moteur="plan"
Tu as les Noirs. La [[batterie]] dame-fou blanche menace Dxh7 mat. Défends h7 en ramenant ton cavalier.
:::

::: qcm reponse="b"
À quoi sert une luft ?
- [a] À ouvrir une colonne pour ses tours, du côté du roi
- [b] À donner au roi une case de fuite
- [c] À préparer le grand roque en libérant la première rangée
> Une case libre devant le roi : il ne sera plus enfermé derrière ses propres pions.
:::

::: qcm reponse="d"
Les dames viennent d'être échangées. Que fais-tu de ton roi ?
- [a] Tu le laisses dans son coin jusqu'à la fin de la partie
- [b] Tu roques au plus vite, même si cela coûte un temps
- [c] Tu l'envoies attaquer le roi adverse, car il ne risque plus rien
- [d] Tu peux le rapprocher du centre : il y sera actif
> Sans dames, le danger de mat diminue beaucoup ; le roi devient une pièce utile, qu'on prépare pour la finale.
:::

::: qcm reponse="a"
Ton adversaire n'a pas roqué, et tu peux ouvrir le centre. Qu'en penses-tu ?
- [a] C'est souvent une bonne idée : les lignes ouvertes mènent à son roi
- [b] C'est une mauvaise idée : il vaut mieux garder le centre fermé
- [c] Cela ne change rien tant que les dames sont sur l'échiquier
> Un roi au centre craint surtout les colonnes ouvertes ; les ouvrir, c'est lui envoyer tes pièces.
:::

# À retenir

::: position fen="r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 2 7" cases="f2,g2,h2,f3"
**Le roi en sécurité.** Roqué, derrière un bouclier de pions intact, avec un défenseur proche (le cavalier f3), et sans ligne ouverte qui mène à lui.
:::

::: position fen="r1bqk2r/ppp1bppp/2n2n2/6B1/2B5/2N2N2/PPP2PPP/R2QR1K1 w kq - 0 9" cases="e8"
**Le roi au centre, avec les dames et un centre ouvert, est une cible.** Les colonnes ouvertes amènent les pièces adverses jusqu'à lui.
:::

::: position fen="r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1 b - - 0 9" cases="h3,f3"
**Les règles.** Roquer tôt, ne pas pousser ses pions de roque sans raison, garder un défenseur, faire une luft au bon moment, échanger les attaquants.
:::

::: position fen="r1bk1b1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 w - - 0 9" cases="d8"
**Les exceptions.** Sans dames, ou avec un centre fermé, le roi peut rester au centre ; sans dames, il y est même souvent mieux placé.
:::

# Bonus

::: coup fen="r1bk1b1r/ppp2ppp/2p5/4Pn2/8/2N2N2/PPP2PPP/R1B2RK1 b - - 1 9" solution="d8e8" moteur="plan"
Tu as les Noirs, dans la berlinoise. Les dames sont échangées. Ramène ton roi en e8, près de tes pions de l'aile roi.
:::

::: coup fen="r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 w - - 1 9" solution="h2h3" moteur="plan"
Dans l'espagnole fermée, donne de l'air à ton roi et empêche …Fg4 : avance ton pion h d'une case.
:::

::: coup fen="rnbqkbnr/pppp2pp/5p2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3" solution="f3e5" moteur="plan"
Les Noirs ont joué …f6, et la diagonale h5-e8 est ouverte. Sacrifie ton cavalier en e5.
:::

::: coup fen="r1b1kbnr/pppp1ppp/2n5/8/3PPp1q/2N5/PPP1K1PP/R1BQ1BNR b kq - 2 5" solution="d7d5" moteur="plan"
Tu as les Noirs, dans le gambit Steinitz. Le roi blanc est en e2. Ouvre le centre avec ton pion d.
:::

::: coup fen="r1bq1rk1/ppp2pp1/2np1n1p/2b1p3/2B1P2B/2PP1N2/PP3PPP/RN1Q1RK1 b - - 1 8" solution="g7g5" moteur="plan"
Tu as les Noirs. Chasse le fou h4 avec ton pion g : ici, ton roi ne risque rien, car les Blancs n'ont pas assez de pièces près de lui.
:::

::: coup fen="r1bqk2r/ppp1bppp/2n2n2/6B1/2B5/2N2N2/PPP2PPP/R2QR1K1 w kq - 0 9" solution="g5f6" moteur="plan"
Le roi noir est resté au centre. Prends le cavalier f6 : le fou e7, cloué par ta tour, ne peut pas reprendre, et seul le pion g peut le faire.
:::

::: qcm reponse="c"
Qui a fait de la berlinoise une arme pour le titre mondial, en 2000 ?
- [a] Wilhelm Steinitz
- [b] Garry Kasparov
- [c] Vladimir Kramnik
> À Londres, en 2000, Kramnik l'a jouée contre Kasparov et a remporté le titre.
:::

::: qcm reponse="b"
Dans le gambit Steinitz, où va le roi blanc au cinquième coup ?
- [a] En g1, par le roque
- [b] En e2
- [c] En f1
> 5.Re2 : Steinitz voulait montrer que le roi peut se défendre lui-même.
:::

::: qcm reponse="d"
Quel pion, en avançant trop tôt, ouvre la diagonale h5-e8 vers le roi noir ?
- [a] Le pion h
- [b] Le pion d
- [c] Le pion a
- [d] Le pion f
> Le pion f7 couvre la diagonale h5-e8 ; s'il part, la dame blanche peut donner échec en h5.
:::

::: qcm reponse="a"
Qu'est-ce qu'un bouclier de pions ?
- [a] Les pions placés devant le roi roqué
- [b] Une chaîne de pions au centre, qui protège les pièces
- [c] Des pions doublés sur une colonne, devant une tour
> f2, g2 et h2 pour le petit roque blanc : tant qu'ils n'ont pas bougé, ils couvrent le roi.
:::

::: qcm reponse="c"
Le défenseur de ton roi est attaqué par une pièce adverse. Que fais-tu en priorité ?
- [a] Tu l'éloignes de ton roi pour le mettre à l'abri, loin de l'attaque
- [b] Tu ignores l'attaque et tu lances la tienne de l'autre côté
- [c] Tu le gardes près du roi, ou tu le remplaces
> Un roi sans défenseur devient vite une cible : le défenseur reste à son poste.
:::

::: qcm reponse="b"
Pourquoi un roi au centre est-il souvent mieux placé une fois les dames échangées ?
- [a] Parce qu'il peut alors roquer de nouveau
- [b] Parce qu'il est plus près des pions qu'il devra défendre ou attaquer en finale
- [c] Parce que les tours ne peuvent plus le mettre en échec
> Sans dames, le mat devient rare : le roi se prépare à jouer son rôle en finale.
:::
