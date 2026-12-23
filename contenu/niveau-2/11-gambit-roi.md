---
id: n2-gambit-roi
titre: Le Gambit du roi
ordre: 11
repertoire: true
---
# Histoire

Tu as rencontré le **Gambit du roi** au module sur les pions : 1.e4 e5 2.f4, l'ouverture favorite des romantiques, celle de l'Immortelle d'Anderssen. Pendant tout le XIXᵉ siècle, refuser ce pion passe pour un manque de courage, et l'accepter pour un pari sur sa propre défense. Les parties se jouent vite, les rois tombent souvent, et le public adore.

::: position fen="rnbqkbnr/pppp1ppp/8/4p3/4PP2/8/PPPP2PP/RNBQKBNR b KQkq - 0 2" fleches="f4e5"
Puis vient le siècle des défenseurs. Les maîtres apprennent à rendre le pion au bon moment, et le gambit se fait plus rare. Il ne disparaît pas pour autant : en 1960, à Leningrad, **Boris Spassky**, futur champion du monde, bat **David Bronstein** avec le Gambit du roi. Trois ans plus tard, la position finale de cette partie apparaît, à peine modifiée, dans un film de James Bond.
:::

::: position fen="rnbqkbnr/pppp1ppp/8/8/4Pp2/5N2/PPPP2PP/RNBQKB1R b KQkq - 1 3"
Aujourd'hui, les ordinateurs ont rendu leur verdict : les Noirs peuvent se défendre. Mais au plus haut niveau, quelques joueurs le sortent encore, pour surprendre. Et à tous les autres niveaux, le Gambit du roi reste un examen : celui qui le joue doit attaquer avec précision, celui qui le reçoit doit savoir quand rendre le pion.
:::

::: qcm reponse="c"
Quelle partie du Gambit du roi s'est retrouvée, à peine modifiée, dans un film de James Bond ?
- [a] L'Immortelle d'Anderssen
- [b] Une partie de Morphy à Paris, contre un duc et un comte
- [c] Spassky contre Bronstein, 1960
> Trois ans après la partie, sa position finale apparaissait à l'écran.
:::

# Théorie

::: position fen="rnbqkbnr/pppp1ppp/8/4p3/4PP2/8/PPPP2PP/RNBQKBNR b KQkq - 0 2" avant="e2e4 e7e5 f2f4" fleches="f4e5,e1h4"
**Ce que veut 2.f4.** Le pion f s'offre pour détourner le pion e5. Si les Noirs le prennent, les Blancs jouent d4 et ont deux pions au [[centre]], puis ouvrent la [[colonne]] f vers f7. Le prix est connu : la [[diagonale]] e1-h4 s'est ouverte devant le roi blanc, et la dame noire peut venir donner [[échec]] en h4.
:::

::: position fen="rnbqkbnr/pppp1ppp/8/8/4Pp2/5N2/PPPP2PP/RNBQKB1R b KQkq - 1 3" avant="e2e4 e7e5 f2f4 e5f4 g1f3" fleches="f3h4"
**Le gambit accepté.** Après 2…exf4, les Blancs jouent presque toujours **3.Cf3** : le cavalier garde h4 et empêche l'échec de la dame. Les Noirs choisissent alors entre deux idées. Garder le pion avec **3…g5**, au prix d'une [[aile roi]] affaiblie. Ou le rendre avec **3…d5**, pour se développer librement.
:::

::: position fen="rnbqk1nr/pppp1ppp/8/2b1p3/4PP2/8/PPPP2PP/RNBQKBNR w KQkq - 1 3" avant="e2e4 e7e5 f2f4 f8c5" suite="g1f3 d7d6" fleches="c5g1"
**Le gambit refusé.** Avec **2…Fc5**, les Noirs ne prennent pas, et leur fou se poste sur la diagonale a7-g1. Il interdit le petit [[roque]] blanc, car le roi ne peut pas passer par une case attaquée ni arriver sur l'une d'elles. Et il rend la prise 3.fxe5 dangereuse : la dame noire attend son tour en h4. Les Blancs se développent d'ordinaire par 3.Cf3, qui attaque e5 ; les Noirs le défendent avec un pion, **3…d6**, qui ouvre aussi la route du fou c8.

**La méthode**, avec les Noirs :
1. contre 2.f4, ne prends que si tu sais quoi faire ensuite ;
2. si tu prends et que les Blancs jouent Cf3, garde le pion avec …g5 ou rends-le avec …d5 ;
3. dans tous les cas, regarde la diagonale h4-e1 : tant que le roi blanc est en e1, l'échec en h4 peut tout changer.
:::

::: qcm reponse="b"
Pourquoi les Blancs jouent-ils 3.Cf3 après 2…exf4 ?
- [a] Pour attaquer e5
- [b] Pour garder la case h4
- [c] Pour préparer le grand roque, plus sûr ici
> Sans Cf3, …Dh4+ chasserait le roi blanc.
:::

# Démonstration

::: ligne fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" coups="e2e4 e7e5 f2f4 e5f4 g1f3 g7g5 h2h4 g5g4 f3e5"
Toute la ligne, coup par coup, jusqu'au gambit Kieseritzky. Avance avec ▶ et lis chaque commentaire.
- Le pion prend le centre.
- Les Noirs répondent au centre.
- Les Blancs offrent un pion pour ouvrir la colonne f et chasser le pion e5. Les moteurs le jugent un peu risqué, mais il est très riche.
- Les Noirs acceptent le [[gambit]].
- Le cavalier se développe et garde h4 : la dame noire ne pourra pas y donner échec.
- Les Noirs protègent le pion f4 avec un second pion.
- Les Blancs attaquent la chaîne g5-f4 par le côté.
- Le pion avance en attaquant le cavalier.
- Le cavalier saute au centre : c'est le gambit Kieseritzky. Il vise g4 et f7.
:::

::: position fen="rnbqkbnr/pppp1p1p/8/4N3/4PppP/8/PPPP2P1/RNBQKB1R b KQkq - 1 5" avant="e2e4 e7e5 f2f4 e5f4 g1f3 g7g5 h2h4 g5g4 f3e5" fleches="e5g4,e5f7"
**Garder le pion : 3…g5.** Les Noirs protègent f4 avec un second pion. Les Blancs attaquent cette chaîne par le côté : **4.h4 g4 5.Ce5**. C'est le gambit **Kieseritzky**. Le cavalier e5 vise g4 et f7, et les Blancs regagneront souvent un pion. Les Noirs ont des pions avancés et des cases faibles, mais un pion de plus pour l'instant.
:::

::: position fen="rnbqkb1r/ppp2ppp/5n2/3P4/5p2/5N2/PPPP2PP/RNBQKB1R w KQkq - 1 5" avant="e2e4 e7e5 f2f4 e5f4 g1f3 d7d5 e4d5 g8f6" eval="="
**Rendre le pion : 3…d5.** Après 4.exd5 Cf6, les Noirs ont rendu un pion du centre pour développer leurs pièces sans perdre de [[temps]]. Ils récupéreront souvent le pion d5, et le pion f4 gêne le fou c1 blanc. La position est égale : c'est la réponse moderne, simple et solide.
:::

::: position fen="rnbqkbnr/pppp1p1p/8/8/2B1Ppp1/5N2/PPPP2PP/RNBQ1RK1 b kq - 1 5" avant="e2e4 e7e5 f2f4 e5f4 g1f3 g7g5 f1c4 g5g4 e1g1" suite="g4f3 d1f3" fleches="c4f7"
**Le romantisme à l'état pur.** Dans le gambit Muzio, après 3…g5 4.Fc4 g4, les Blancs roquent et laissent prendre leur cavalier f3 : 5.O-O gxf3 6.Dxf3. Ils ont une pièce de moins, mais la colonne f et la diagonale du fou visent f7. Ce sont des positions où il faut calculer chaque coup ; un défenseur précis peut garder sa pièce.
:::

::: qcm reponse="a" fen="rnbqkb1r/ppp2ppp/5n2/3P4/5p2/5N2/PPPP2PP/RNBQKB1R w KQkq - 1 5"
Pourquoi 3…d5 est-il une réponse simple au gambit accepté ?
- [a] Les Noirs rendent le pion pour se développer
- [b] Les Noirs gagnent un deuxième pion
- [c] Les Noirs empêchent les Blancs de roquer
> Le pion f4 reste noir pour l'instant, et les pièces noires sortent librement.
:::

# Exercices

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e5 f2f4 e5f4 g1f3 d7d5 e4d5 g8f6" moteur="ouverture"
Tu as les Noirs. Accepte le Gambit du roi, puis rends le pion à la manière moderne pour te développer.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e5 f2f4 e5f4 g1f3 g7g5 h2h4 g5g4 f3e5 g8f6" moteur="ouverture"
Tu as les Noirs. Garde le pion avec …g5, puis, quand le cavalier blanc arrive en e5, développe-toi en attaquant e4.
:::

::: qcm reponse="c"
Dans le gambit refusé par 2…Fc5, pourquoi le roi blanc ne peut-il pas faire le petit roque ?
- [a] Parce que la tour h1 est attaquée par le fou noir
- [b] Parce que le pion f2 a bougé
- [c] Le fou c5 contrôle g1
> Un roi ne peut pas roquer vers une case attaquée.
:::

::: qcm reponse="a"
Que prépare 4.h4 contre 3…g5 ?
- [a] Attaquer la chaîne g5-f4
- [b] Faire le grand roque pour lancer les pions de l'aile roi
- [c] Mater en h7
> Le pion g5 doit avancer ou être pris ; la chaîne se fragilise.
:::

# Pièges

::: position fen="rnbqk1nr/pppp1ppp/8/2b1P3/4P3/8/PPPP2PP/RNBQKBNR b KQkq - 0 3" avant="e2e4 e7e5 f2f4 f8c5 f4e5" suite="d8h4 g2g3 h4e4" fleches="d8h4,h4e4,e4h1" eval="-+"
**La prise trop rapide.** Contre 2…Fc5, les Blancs prennent le pion e5 sans se méfier : **3.fxe5??**. Le pion f2 a disparu, et la diagonale h4-e1 est grande ouverte. **3…Dh4+ 4.g3 Dxe4+** : la dame donne échec et attaque la tour h1. Les Blancs interposent leur dame, et **…Dxh1** gagne la tour.
:::

::: coup fen="rnbqk1nr/pppp1ppp/8/2b1P3/4P3/8/PPPP2PP/RNBQKBNR b KQkq - 0 3" solution="d8h4"
Tu as les Noirs. Les Blancs ont pris ton pion e5 au troisième coup. Montre-leur ce qu'ils ont ouvert.
> Indice : c'est ta dame qui joue, et elle donne échec.
:::

# Limites

::: position fen="rnbqkbnr/ppp2ppp/3p4/8/4Pp2/5N2/PPPP2PP/RNBQKB1R w KQkq - 0 4" avant="e2e4 e7e5 f2f4 e5f4 g1f3 d7d6"
**Un gambit n'est pas un cadeau gratuit.** En 1961, le jeune **Bobby Fischer** publie un article pour montrer que le Gambit du roi est réfuté, avec 3…d6, aujourd'hui appelée défense Fischer ; il le jouera pourtant plus tard, avec succès. Les deux attitudes ont raison à leur manière : un défenseur précis peut garder le pion ou le rendre avec profit, mais un défenseur imprécis se retrouve vite sous une attaque terrible.
:::

::: position fen="rnbqkbnr/ppp2ppp/8/3P4/4pP2/8/PPPP2PP/RNBQKBNR w KQkq - 0 4" avant="e2e4 e7e5 f2f4 d7d5 e4d5 e5e4" fleches="e4d3"
Les Noirs peuvent aussi répondre au gambit par un gambit : c'est le **[[contre-gambit]] Falkbeer**, 2…d5 3.exd5 e4. Le pion e4 gêne le [[développement]] blanc (le cavalier g1 n'a plus la case f3 aussi facilement), et les Noirs donnent un pion pour l'activité. Au jeu de l'audace, les deux camps peuvent jouer.
:::

::: qcm reponse="b"
Que fait le contre-gambit Falkbeer ?
- [a] Il défend e5 avec le pion d
- [b] Un contre-gambit : 2…d5
- [c] Il échange les dames tout de suite pour calmer le jeu
> Le pion e4 gêne les pièces blanches ; les Noirs donnent un pion pour l'activité.
:::

# Évaluation

::: coup fen="rnbqk1nr/ppp2ppp/8/2b1N3/4P3/8/PPPP2PP/RNBQKB1R b KQkq - 0 5" solution="d8h4"
Tu as les Noirs. Après 2…Fc5 3.Cf3 d6 4.fxe5 dxe5, les Blancs ont pris le pion e5 avec leur cavalier. Ils ont oublié leur diagonale.
:::

::: coup fen="rn1qk2r/ppp2ppp/8/2bP1b2/4nPP1/5N2/PPP1Q2P/RNB1KB1R b KQkq - 0 8" solution="e8g8"
Tu as les Noirs, dans le contre-gambit Falkbeer. Les Blancs attaquent ton fou f5 avec leur pion g. Ne le sauve pas : regarde plutôt la dame e2, devant son roi, et prépare l'arrivée de ta tour sur la colonne e.
> Indice : après 9.gxf5, …Te8 rend le cavalier e4 dangereux à chaque coup.
:::

::: coup fen="rnb1k1nr/pppp1ppp/1b6/8/2BPPpq1/5N2/PPP3PP/RNBQ1K1R w kq - 3 7" solution="c4f7"
Dans le gambit du fou (3.Fc4), la dame noire a donné échec en h4, puis s'est installée en g4, d'où elle vise le pion g2. Trouve le [[sacrifice]] qui crée une [[fourchette]].
> Indice : après Fxf7+ Rxf7, quelle case du cavalier f3 attaque à la fois le roi et la dame ?
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e5 f2f4 f8c5 g1f3 d7d6" moteur="ouverture"
Tu as les Noirs. Refuse le Gambit du roi avec ton fou, puis défends e5 avec un pion.
:::

::: qcm reponse="a"
Quel est le prix de 2.f4 pour les Blancs ?
- [a] La diagonale e1-h4 s'ouvre
- [b] Le fou c1 est enfermé
- [c] Le cavalier g1 ne peut plus sortir par f3
> D'où tous les pièges en …Dh4+.
:::

::: qcm reponse="c"
Dans le gambit Muzio, que donnent les Blancs ?
- [a] Un pion
- [b] Une tour
- [c] Une pièce, pour attaquer f7
> Après 5.O-O gxf3 6.Dxf3, la colonne f et le fou c4 visent f7.
:::

::: qcm reponse="b"
Qui a publié en 1961 un article contre le Gambit du roi, avant de le jouer lui-même ?
- [a] Boris Spassky
- [b] Bobby Fischer
- [c] David Bronstein
> Le futur champion du monde a changé d'avis sur l'échiquier.
:::

::: qcm reponse="a"
Contre 3.Cf3, quelles sont les deux grandes idées des Noirs ?
- [a] Garder le pion, ou le rendre
- [b] Roquer tout de suite, ou jouer …a6 pour gagner de l'espace
- [c] Échanger les dames, ou jouer …h6
> Défendre le pion d'avance ou l'échanger contre un développement libre.
:::

# À retenir

::: position fen="rnbqkbnr/pppp1ppp/8/4p3/4PP2/8/PPPP2PP/RNBQKBNR b KQkq - 0 2" avant="e2e4 e7e5 f2f4" fleches="f4e5,e1h4"
**Le Gambit du roi** : 2.f4 détourne le pion e5 pour jouer d4 et ouvrir la colonne f. Le prix : la diagonale e1-h4 devant le roi blanc.
:::

::: position fen="rnbqkbnr/pppp1ppp/8/8/4Pp2/5N2/PPPP2PP/RNBQKB1R b KQkq - 1 3" avant="e2e4 e7e5 f2f4 e5f4 g1f3" fleches="f3h4"
**Accepté** : 3.Cf3 garde h4. Les Noirs gardent le pion avec …g5 (et les Blancs attaquent la chaîne avec h4) ou le rendent avec …d5 pour se développer.
:::

::: position fen="rnbqk1nr/pppp1ppp/8/2b1p3/4PP2/8/PPPP2PP/RNBQKBNR w KQkq - 1 3" avant="e2e4 e7e5 f2f4 f8c5" fleches="c5g1,d8h4"
**Refusé** : 2…Fc5 interdit le petit roque et fait payer la prise fxe5 par …Dh4+, puis …Dxe4+, qui attaque le roi et la tour h1.
:::

::: position fen="rnbqkbnr/ppp2ppp/8/3P4/4pP2/8/PPPP2PP/RNBQKBNR w KQkq - 0 4" avant="e2e4 e7e5 f2f4 d7d5 e4d5 e5e4" fleches="e4d3"
**Au gambit, on peut répondre par un gambit** : le Falkbeer (2…d5, puis …e4) donne un pion pour gêner le développement blanc.
:::

# Bonus

::: coup fen="rnbqkbnr/ppp2ppp/8/3pP3/4P3/8/PPPP2PP/RNBQKBNR b KQkq - 0 3" solution="d8h4"
Tu as les Noirs. Contre 2…d5, les Blancs ont pris en e5 au lieu de prendre en d5. Tu connais ce schéma.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e5 f2f4 d7d5 e4d5 e5e4" moteur="ouverture"
Tu as les Noirs. Réponds au Gambit du roi par le contre-gambit Falkbeer.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e5 f2f4 e5f4 f1c4 g8f6" moteur="ouverture"
Tu as les Noirs. Contre le gambit du fou (3.Fc4), développe ton cavalier en attaquant e4 plutôt que de donner échec.
:::

::: coup fen="rnbqk1nr/pppp1ppp/8/2b1P3/4P3/8/PPPP2PP/RNBQKBNR b KQkq - 0 3" solution="d8h4 g2g3 h4e4"
Les Blancs ont pris en e5 sans réfléchir. Le roi blanc est exposé : trouve le bon échec, puis la suite.
> Indice : La diagonale h4-e1 vient de s'ouvrir.
:::

::: qcm reponse="c"
Dans le Kieseritzky (5.Ce5), que vise le cavalier blanc ?
- [a] La dame noire
- [b] Le pion e4
- [c] Le pion g4 et la case f7
> Les Blancs regagneront souvent le pion g4.
:::

::: qcm reponse="a"
Dans le piège du Falkbeer (8.g4? O-O!), pourquoi les Noirs laissent-ils prendre leur fou f5 ?
- [a] À cause du clouage par …Te8
- [b] Parce que le fou f5 ne vaut rien sur cette diagonale fermée
- [c] Parce qu'ils matent en un coup
> Le cavalier e4 pourra bouger en découvrant l'attaque de la tour sur la dame.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e5 f2f4 e5f4 g1f3 d7d6 d2d4 g7g5 h2h4 g5g4 f3g1 f8h6" moteur="ouverture"
Avec les Noirs, joue la défense Fischer : …d6 d'abord, puis …g5 pour garder le pion.
:::

::: qcm reponse="c"
Dans le piège 7.Fxf7+ Rxf7 8.Ce5+, que fait le cavalier ?
- [a] Il prend un pion
- [b] Il protège le roi blanc contre l'échec en h4
- [c] Une fourchette roi et dame
> Le fou a été sacrifié pour attirer le roi sur la case de la fourchette.
:::

::: qcm reponse="a"
Pourquoi le Gambit du roi est-il un « examen » pour les deux camps ?
- [a] Les deux camps doivent être précis
- [b] Parce qu'il mène toujours à la nulle
- [c] Parce qu'il est interdit en tournoi depuis le XXᵉ siècle
> Une erreur, d'un côté comme de l'autre, coûte cher très vite.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e5 f2f4 f8c5 g1f3 d7d6 c2c3 g8f6 f4e5 d6e5" moteur="ouverture"
Avec les Noirs, refuse le gambit : pose ton fou en c5, sur la diagonale du roi blanc, et garde e5.
:::

::: qcm reponse="c"
Pourquoi la prise 3.fxe5 est-elle plus dangereuse que 3.Cf3 contre 2…Fc5 ?
- [a] Parce qu'elle développe une pièce
- [b] Parce qu'elle gagne un pion trop tard
- [c] Elle ouvre la diagonale e1-h4
> 3.Cf3 garde h4 ; 3.fxe5 l'abandonne.
:::

::: qcm reponse="a"
Dans le Gambit du roi accepté, pourquoi les Noirs rendent-ils souvent le pion avec …d5 ?
- [a] Pour frapper le centre
- [b] Pour protéger le pion f4
- [c] Pour préparer le grand roque des Blancs, plus rapide ici
> Rendre un pion au bon moment vaut mieux que s'y accrocher.
:::
