---
id: n3-attaque-minorite
titre: L'attaque de minorité
ordre: 21
---
# Histoire

Chez La Fontaine, un moucheron déclare la guerre au lion. Il ne cherche pas à le terrasser : il pique, ici, puis là, et le roi des animaux s'épuise tout seul. Le vainqueur s'en va sonner sa victoire partout, et rencontre une araignée ; il faudra s'en souvenir. Aux échecs aussi, il arrive que le plus petit nombre attaque, et qu'il ait raison de le faire. Deux pions s'avancent contre trois. Ils ne veulent pas gagner : ils veulent abîmer. Quand ils auront disparu, l'adversaire gardera une faiblesse qui restera.

::: position fen="r1bqrnk1/pp3ppp/2pb1n2/3p2B1/1P1P4/2NBPN2/P1Q2PPP/1R3RK1 b - - 0 12" cases="a2,b4,a7,b7,c6"
Tu as découvert la structure de Carlsbad dans le module des structures types : pions blancs d4 et e3, pions noirs c6 et d5. Regarde l'aile dame. Les Blancs y ont deux pions, a2 et b4 ; les Noirs en ont trois, a7, b7 et c6. Les Blancs sont en minorité, et pourtant c'est leur pion b qui marche. Ce plan porte un nom qui sonne comme un paradoxe : l'[[attaque-de-minorite|attaque de minorité]].
:::

::: position fen="1r3rk1/pp3ppp/2nqpn2/3p4/3P2b1/1QPB1N2/PP1N1PPP/4RRK1 w - - 4 13" cases="a7,b7,a2,b2,c3"
L'idée voyage d'une ouverture à l'autre, et elle change parfois de camp. Dans cette Caro-Kann d'échange, ce sont les Noirs qui ont deux pions contre trois à l'aile dame, a7 et b7 contre a2, b2 et c3. Leur tour b8 annonce déjà la suite : …b5, puis …b4. Le petit nombre attaque, d'un côté de l'échiquier comme de l'autre.
:::

::: qcm reponse="a"
Pourquoi parle-t-on d'attaque « de minorité » ?
- [a] Parce que le camp qui attaque a moins de pions que l'adversaire sur cette aile
- [b] Parce qu'elle se joue avec un seul pion, sans aucune pièce pour l'aider
- [c] Parce qu'elle se joue surtout chez les jeunes joueurs
:::

# Théorie

::: position fen="r1bqrnk1/pp3ppp/2pb1n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 w - - 10 12" cases="c6" fleches="b2b4"
**Quoi.** À l'aile dame, les Blancs ont deux pions (a2, b2) contre trois (a7, b7, c6). Le plan : pousser b4, puis b5, pour venir toucher le pion c6. Les pièces sont déjà prêtes : la tour b1 est derrière le pion b, la dame c2 est sur la [[colonne-a-moitie-ouverte|colonne à moitié ouverte]] *c*, derrière le cavalier c3 ; quand ce cavalier partira (Ca4, puis c5), elle verra le pion c6. Le but n'est pas de faire un [[pion-passe|pion passé]] : deux pions contre trois n'en feront presque jamais. Le but, c'est de laisser aux Noirs un pion faible.
:::

::: position fen="r2qr1k1/3b1ppp/2pb1nn1/3p2B1/3P4/2NBPN2/2Q2PPP/1R3RK1 w - - 0 17" cases="c6,c5"
**Pourquoi (1) : le pion c6 devient faible.** Les pions a et b ont disparu des deux côtés, après b5 et l'échange en c6. Il reste un pion noir en c6, derrière d5. Aucun pion noir ne peut plus le protéger : il n'y a plus de pion b, et le pion d5 est devant lui, pas derrière. Il est sur la colonne *c*, où la dame c2 le visera dès que le cavalier c3 aura quitté la colonne. Et devant lui, la case c5 est devenue un [[trou]] : aucun pion noir ne pourra plus jamais la contrôler, et le pion d4 la garde pour les Blancs. Le matériel est égal. Les pions blancs ont disparu, mais ils ont laissé une cible qui restera là jusqu'en [[finale]].
:::

::: position fen="r1bqr1k1/1p3ppp/p2b1nn1/1P1p2B1/3P4/2NBPN2/2Q2PPP/1R3RK1 b - - 0 15" cases="d5,a6" eval="+="
**Pourquoi (2) : ou bien le pion d5 s'isole.** Les Noirs peuvent refuser de garder le pion c6 : ici, ils ont pris en b5 avec ce pion, et les Blancs ont repris avec le pion a. Le pion c a disparu. Le pion noir d5 n'a plus aucun voisin, ni en *c* ni en *e* : c'est un [[pion-isole|pion isolé]], que les Blancs pourront attaquer. Et le pion b5 attaque déjà le pion a6. Le matériel est égal, et Stockfish préfère les Blancs. Quoi que fassent les Noirs, l'attaque de minorité laisse une faiblesse : c6, ou d5.
:::

::: position fen="r1bqrnk1/1p3ppp/p1pb1n2/3p2B1/1P1P4/2NBPN2/P1Q2PPP/1R3RK1 w - - 0 13" cases="b5" fleches="a2a4"
**Comment.** La méthode, pas à pas :
1. **Prépare** : une tour derrière le pion b (en b1), la dame sur la colonne *c*.
2. **Pousse b4**, puis **soutiens b5**. Ici, les Noirs ont joué …a6 pour pouvoir répondre à b5 par …axb5. Les Blancs jouent donc a4 d'abord : après b5 et …axb5, ils reprendront avec le pion a, et la poussée gardera tout son effet.
3. **Pousse b5** quand la case est assez soutenue.
4. **Attaque la faiblesse** qui reste : les tours sur la colonne *c* contre c6, un cavalier dans le trou c5, ou toutes les pièces contre le pion isolé d5.
:::

::: position fen="r1bqrnk1/pp2bppp/2p5/3p2B1/3Pn3/2NBPN2/PPQ2PPP/1R3RK1 w - - 10 12" cases="e4" fleches="f6e4"
**Quand ça ne marche pas : le [[contre-jeu]] noir.** L'attaque de minorité est lente : b4, a4, b5, puis l'attaque de la faiblesse, cela fait beaucoup de temps. Pendant ce temps, les Noirs ne restent pas les bras croisés. Ici, leur cavalier a sauté en e4, au centre, où il gêne tout le camp blanc et propose d'échanger des pièces. D'autres fois, ils lancent leurs cavaliers et leur fou vers le roi blanc. Si leur jeu arrive le premier, la faiblesse en c6 ne sert plus à rien.
:::

::: qcm reponse="b" fen="r1bqrnk1/pp3ppp/2pb1n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 w - - 10 12"
Quel est le but de l'attaque de minorité ?
- [a] Créer un pion passé à l'aile dame, qui ira jusqu'à la promotion
- [b] Laisser aux Noirs un pion faible, en c6 ou en d5
- [c] Attaquer le roi noir
> Deux pions contre trois ne feront presque jamais de pion passé ; ils servent à abîmer la structure adverse.
:::

# Démonstration

::: ligne fen="r1bqrnk1/pp3ppp/2pb1n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 w - - 10 12" coups="b2b4 a7a6 a2a4 f8g6 b4b5 a6b5 a4b5 c8d7 b5c6 b7c6"
**L'attaque de minorité en dix demi-coups.** Une ligne d'école de la structure de Carlsbad. Avance coup par coup.
- Le pion b se met en route, soutenu par la tour b1.
- Les Noirs préparent la réponse : après b5, ils pourront prendre avec le pion a.
- Les Blancs avancent aussi leur pion a, pour pouvoir reprendre en b5 avec lui.
- Le cavalier noir part vers l'aile roi : les Noirs cherchent du contre-jeu de leur côté.
- Le pion touche c6. Les Noirs doivent choisir comment répondre.
- Les Noirs prennent avec le pion a : ainsi, leur pion c6 reste en place et le pion d5 garde son soutien.
- Le pion a reprend, et attaque à son tour le pion c6.
- Le fou vient protéger c6.
- Les Blancs échangent leur dernier pion de l'aile dame.
- Le pion b reprend. Il ne reste aux Noirs qu'un pion c6, faible, sur la colonne *c*.
:::

::: position fen="r2qr1k1/3b1ppp/2pb1nn1/3p2B1/3P4/2NBPN2/2Q2PPP/1R3RK1 w - - 0 17" cases="c6,c5"
**Le bilan.** Le matériel est égal. Les Blancs n'ont plus de pions à l'aile dame, mais le pion c6 est seul, sur la colonne *c*, et la case c5 attend une pièce blanche. Les Noirs, eux, ont la colonne *a* ouverte et des pièces actives : rien n'est encore gagné. La structure a parlé ; aux pièces de jouer, maintenant.
:::

::: qcm reponse="c" fen="r2qr1k1/3b1ppp/2pb1nn1/3p2B1/3P4/2NBPN2/2Q2PPP/1R3RK1 w - - 0 17"
Pourquoi le pion c6 est-il faible dans cette position ?
- [a] Parce qu'il est doublé, avec un autre pion noir juste derrière lui sur la colonne c
- [b] Parce qu'il est passé
- [c] Aucun pion noir ne peut plus le protéger, et il est sur la colonne c, où les pièces blanches le viseront
> Le pion b a disparu, et le pion d5 est devant lui : c6 ne peut compter que sur des pièces.
:::

# Exercices

::: coup fen="r1bqrnk1/pp3ppp/2pb1n2/3p2B1/3P4/2NBPN2/PPQ2PPP/R4RK1 w - - 9 12" solution="a1b1|f1b1" moteur="plan"
Prépare l'attaque de minorité : place une tour sur la colonne b, derrière ton pion b.
> Indice : l'une ou l'autre de tes tours peut y aller.
:::

::: coup fen="1r3rk1/pp3ppp/2nqpn2/3p4/3P2b1/PQPB1N2/1P1N1PPP/4RRK1 b - - 0 13" solution="b7b5" moteur="plan"
Tu as les Noirs. Lance ta propre attaque de minorité : pousse ton pion b de deux cases.
> Indice : ta tour b8 est déjà derrière lui.
:::

::: coup fen="r2qr1k1/3b1ppp/2pb1nn1/3p2B1/3P4/2NBPN2/2Q2PPP/1R3RK1 w - - 0 17" solution="c3a4" moteur="plan"
L'attaque de minorité a laissé un trou en c5. Mets ton cavalier c3 en route vers ce trou : sa première étape est la case a4.
:::

::: qcm reponse="d"
Avant de pousser b5, pourquoi les Blancs jouent-ils souvent a4 ?
- [a] Pour ouvrir la colonne a à leur dame
- [b] Pour protéger leur roi, qui pourrait un jour avoir besoin d'une case de fuite en a2
- [c] Parce que le pion a doit toujours avancer avant le pion b
- [d] Pour reprendre en b5 avec le pion a, si les Noirs prennent avec leur pion a
> Sans a4, après b5 et …axb5, le pion b5 ne pourrait plus être repris par un pion.
:::

::: qcm reponse="a"
Si les Noirs répondent à b5 en prenant avec leur pion c, quelle faiblesse leur reste-t-il ?
- [a] Un pion isolé en d5
- [b] Un pion arriéré en c6
- [c] Aucune
> Le pion c parti, d5 n'a plus de voisin ni en c ni en e : il est isolé.
:::

# Pièges

::: position fen="r1bqr1k1/1p3ppp/p1pb1nn1/3p2B1/PP1P4/2NBP3/2Q1NPPP/1R3RK1 w - - 1 14" cases="h2,e2" fleches="b4b5"
**Le roi oublié.** Ici, les Blancs ont développé leur cavalier en e2, pas en f3. Tout semble prêt pour b5. Mais regarde l'aile roi : le fou d6 vise h2, et aucun cavalier blanc ne garde plus ce pion. Les cavaliers noirs g6 et f6 sont tout près. Pendant que les Blancs regardent c6, les Noirs regardent leur roi.
:::

::: position fen="r1bqr1k1/1p3ppp/2pb1nn1/1P1p2B1/3P4/2NBP3/2Q1NPPP/1R3RK1 b - - 0 15" depart="r1bqr1k1/1p3ppp/p1pb1nn1/3p2B1/PP1P4/2NBP3/2Q1NPPP/1R3RK1 w - - 0 14" avant="b4b5 a6b5 a4b5" suite="d6h2" cases="h2" fleches="d6h2" eval="=+"
**Ce qui se passe.** Les Blancs ont poussé b5, et après …axb5 axb5, c'est aux Noirs de jouer. Le fou prend en h2 avec échec, et le roi blanc doit choisir entre perdre un pion et ouvrir son abri. Stockfish préfère maintenant les Noirs. Félicite les Blancs pour leur belle attaque à l'aile dame : elle a laissé tout le reste de l'échiquier sans surveillance.
:::

::: coup fen="r1bqr1k1/1p3ppp/2pb1nn1/1P1p2B1/3P4/2NBP3/2Q1NPPP/1R3RK1 b - - 0 15" solution="d6h2" moteur="plan"
Tu as les Noirs. Aucun cavalier blanc ne défend h2. Prends ce pion avec ton fou, avec échec.
:::

# Limites

::: position fen="r1bqrnk1/pp2bppp/2p5/3p2B1/3Pn3/2NBPN2/PPQ2PPP/1R3RK1 w - - 10 12" cases="e4,g5" fleches="e7g5"
**Le cavalier e4 et l'échange des fous.** Dans cette structure de Carlsbad, les Noirs n'ont pas attendu : leur cavalier est en e4, et leur fou e7 propose l'échange du fou g5. Chaque échange réduit le nombre de pièces qui pourront attaquer le futur pion faible, et le cavalier e4 vise c3 et l'aile roi. L'attaque de minorité reste possible, mais elle aura moins de force. Un plan lent laisse toujours du temps à l'adversaire.
:::

::: position fen="r1bqrnk1/1p2bppp/2p2n2/p2p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 w - - 0 12" suite="b2b4 a5b4" cases="a5,b4" fleches="a5b4" eval="="
**Le frein …a5.** Ici, les Noirs ont poussé leur pion a avant que b4 soit joué. Si les Blancs poussent b4 maintenant, …axb4 ouvre la colonne *a* et le pion b disparaît. Les Blancs devront d'abord jouer a3 pour soutenir b4, et cela coûte un temps. Stockfish juge la position égale. L'attaque de minorité n'est pas une recette automatique : l'adversaire aussi connaît le plan. Ce n'est pas non plus le seul plan des Blancs dans cette structure : quand leur cavalier est en e2, ils peuvent préparer e4, au centre, par le petit coup f3. Ici, le cavalier f3 barre la route au pion f.
:::

::: qcm reponse="c"
Quel est le principal danger de l'attaque de minorité pour celui qui la joue ?
- [a] Elle crée des pions doublés dans son propre camp
- [b] Elle perd toujours un pion, sans rien rapporter de plus que des cases à l'aile dame
- [c] Elle est lente : l'adversaire peut lancer son contre-jeu au centre ou à l'aile roi
> Plusieurs coups de pion avant le moindre gain : celui qui attaque doit garder un œil sur son roi.
:::

# Évaluation

::: coup fen="2bqr1k1/1p3ppp/2Pb1nn1/r2p2B1/3P4/2NBP3/2Q1NPP1/1R3R1K w - - 1 18" solution="c6b7"
Ton pion b est arrivé jusqu'en c6. Il n'a pas fini son travail : gagne du matériel.
> Indice : en b7, le pion attaquerait le fou c8 et menacerait d'aller à dame.
:::

::: coup fen="r1b1rnk1/ppq1bppp/2pn4/3p4/3P1B2/2NBPN1P/PPQ2PP1/1R3RK1 w - - 1 14" solution="c3d5"
Le pion d5 n'a qu'un défenseur, le pion c6. Gagne du matériel.
> Indice : si le pion c6 reprend, la colonne c s'ouvre entre les deux dames.
:::

::: coup fen="r2qr1k1/1p3ppp/2pb1nn1/1P1p2B1/3P2b1/2NBPNP1/2Q2P1P/1R3RK1 b - - 0 16" solution="g4f3"
Tu as les Noirs. Pendant que les Blancs attaquent à l'aile dame, tu joues à l'aile roi. Ils viennent de pousser g3, et les cases blanches autour de leur roi sont affaiblies. Trouve le coup décisif.
> Indice : un fou installé en f3 ne pourra plus être chassé par un pion.
:::

::: coup fen="2rqrnk1/pp3ppp/2pb1n2/1P1p2B1/3P2b1/2NBPN2/P3QPPP/1R3RK1 b - - 2 14" solution="f8e6"
Tu as les Noirs. La dame blanche est venue en e2, juste derrière le cavalier f3. Gagne du matériel.
> Indice : le cavalier f3 est cloué devant la dame : il ne défend plus vraiment le fou g5.
:::

::: qcm reponse="b"
Dans la structure de Carlsbad, sur quelle case un cavalier blanc profite-t-il le mieux de l'attaque de minorité ?
- [a] e5, en plein centre, où aucun pion noir ne peut l'atteindre
- [b] c5, le trou devant le pion c6
- [c] h5
> Après l'échange en c6, aucun pion noir ne peut plus contrôler c5 : le cavalier y est inattaquable par un pion.
:::

::: qcm reponse="d"
Les Noirs ont poussé …a5 avant que les Blancs jouent b4. Quelle est la réponse habituelle des Blancs ?
- [a] Pousser b4 tout de suite, et reprendre en b4 avec une pièce
- [b] Abandonner l'idée et jouer au centre
- [c] Pousser le pion a en a4, pour bloquer
- [d] Préparer b4 par a3
> Avec a3, le pion b4 sera soutenu : après …axb4, axb4, la poussée continue.
:::

::: qcm reponse="a"
Que deviennent les pions a et b des deux camps après une attaque de minorité réussie ?
- [a] Ils ont souvent tous été échangés, et il reste un pion noir faible en c6 ou en d5
- [b] Les Blancs ont un pion passé en b
- [c] Les Noirs ont trois pions contre un
> Les deux pions blancs se sont échangés : la récompense, c'est la faiblesse qui reste chez l'adversaire.
:::

::: qcm reponse="c"
Pendant l'attaque de minorité, où les Noirs cherchent-ils le plus souvent leur contre-jeu ?
- [a] À l'aile dame, en poussant eux aussi leurs pions a, b et c tous ensemble
- [b] Nulle part : ils doivent seulement défendre c6
- [c] Au centre et à l'aile roi, avec un cavalier en e4 ou des pièces vers le roi blanc
> Défendre seulement, c'est laisser l'attaque lente des Blancs arriver ; les Noirs contre-attaquent ailleurs.
:::

# À retenir

::: position fen="r1bqrnk1/pp3ppp/2pb1n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 w - - 10 12" fleches="b2b4"
**L'attaque de minorité.** Deux pions (a2, b2) attaquent trois (a7, b7, c6) : b4 puis b5, contre c6. Le but n'est pas un pion passé, mais une faiblesse dans le camp adverse.
:::

::: position fen="r2qr1k1/3b1ppp/2pb1nn1/3p2B1/3P4/2NBPN2/2Q2PPP/1R3RK1 w - - 0 17" cases="c6,c5"
**La faiblesse qui reste.** Après l'échange en c6 : un pion c6 que plus aucun pion ne protège, sur la colonne c, et un trou en c5. Si les Noirs prennent en b5 avec le pion c, c'est d5 qui s'isole.
:::

::: position fen="r1bqrnk1/1p3ppp/p1pb1n2/3p2B1/1P1P4/2NBPN2/P1Q2PPP/1R3RK1 w - - 0 13" fleches="a2a4"
**La méthode.** Tour en b1, b4, a4 si les Noirs ont joué …a6, puis b5. Ensuite, les pièces attaquent la faiblesse.
:::

::: position fen="r1bqrnk1/pp2bppp/2p5/3p2B1/3Pn3/2NBPN2/PPQ2PPP/1R3RK1 w - - 10 12" fleches="f6e4"
**Le contre-jeu.** Le plan est lent. Les Noirs répondent au centre et à l'aile roi (…Ce4, pièces vers le roi blanc), ou freinent par …a5.
:::

# Bonus

::: coup fen="1r3rk1/p4ppp/2nqpn2/1p1p4/3P2b1/P1PB1N2/1PQN1PPP/4RRK1 b - - 1 14" solution="a7a5" moteur="plan"
Tu as les Noirs, et ton attaque de minorité est lancée. Prépare …b4 : pousse ton pion a de deux cases.
:::

::: coup fen="r1bqrnk1/pp3ppp/2pb1n2/3p2B1/1P1P4/2NBPN2/P1Q2PPP/1R3RK1 b - - 0 12" solution="c8g4" moteur="plan"
Tu as les Noirs. Les Blancs ont lancé b4. Cherche ton contre-jeu du côté du roi blanc : place ton fou en g4, face au cavalier f3, qui défend d4 et le fou g5.
:::

::: coup fen="r1bqrnk1/1p3ppp/p1pb1n2/1P1p2B1/3P4/2NBPN2/P1Q2PPP/1R3RK1 b - - 0 13" solution="a6b5" moteur="plan"
Tu as les Noirs. Les Blancs ont poussé b5 trop tôt, sans le soutien de leur pion a. Prends avec ton pion a.
> Indice : le pion b5 ne pourra pas être repris par un pion.
:::

::: coup fen="2rqrnk1/pp3ppp/2pb1n2/1P1p2B1/3PP1b1/2NB1N2/P1Q2PPP/1R3RK1 b - - 0 14" solution="g4f3"
Tu as les Noirs. Les Blancs ont poussé e4 au lieu de poursuivre à l'aile dame. Trouve le coup qui leur fait regretter ce changement de plan.
:::

::: coup fen="r2qr1k1/3b1ppp/2pb1nn1/3p2B1/3P4/2NBPN2/2Q2PPP/1R3RK1 w - - 0 17" solution="f1c1" moteur="plan"
Place ta tour f1 sur la colonne c, derrière ta dame : les deux pièces viseront ensemble le pion c6 quand le cavalier c3 sera parti.
:::

::: coup fen="r1bqrnk1/pp2bppp/2p5/3p2B1/3Pn3/2NBPN2/PPQ2PPP/1R3RK1 w - - 10 12" solution="g5f4" moteur="plan"
Les Noirs proposent l'échange des fous. Garde le tien : recule-le en f4, d'où il vise la diagonale b8-h2.
:::

::: qcm reponse="b"
Dans quelle ouverture rencontre-t-on le plus souvent l'attaque de minorité des Blancs ?
- [a] La défense sicilienne
- [b] La variante d'échange du gambit dame refusé
- [c] La partie italienne, dans sa version tranquille
> Après cxd5 exd5, la structure de Carlsbad apparaît, et avec elle l'attaque de minorité.
:::

::: qcm reponse="c"
Pourquoi deux pions contre trois ne créent-ils presque jamais de pion passé ?
- [a] Parce que les pions de l'aile dame ne vont jamais à dame
- [b] Parce que la règle l'interdit
- [c] Il y a plus de pions adverses en face : chaque pion qui avance trouve un pion pour l'arrêter
> Un pion passé naît d'une majorité ; une minorité, elle, sert à créer des faiblesses.
:::

::: qcm reponse="a"
Les Noirs peuvent-ils, eux aussi, jouer une attaque de minorité ?
- [a] Oui, par exemple dans la Caro-Kann d'échange, avec …b5 et …b4
- [b] Non, elle est réservée aux Blancs
- [c] Seulement après avoir échangé les dames, quand les rois sont sortis
> Le plan dépend de la structure, pas de la couleur.
:::

::: qcm reponse="d"
Après b5 et l'échange en c6, quelle case devient un trou pour les Noirs ?
- [a] d6
- [b] e5
- [c] b6
- [d] c5
> Plus aucun pion noir ne peut contrôler c5 : il n'y a plus de pion b, et le pion d5 ne recule pas.
:::

::: qcm reponse="b"
Quel coup des Blancs prépare le mieux l'attaque de minorité, avant même b4 ?
- [a] h3, pour donner de l'air au roi
- [b] Une tour en b1, derrière le pion b
- [c] Le grand roque
> La tour derrière le pion b le soutiendra dans sa marche, et profitera de la colonne qui s'ouvrira.
:::

::: qcm reponse="c"
Les Noirs ont un pion isolé en d5 après …cxb5. Que font les Blancs ?
- [a] Ils poussent leur pion d pour l'échanger
- [b] Ils proposent l'échange de tous les pions de l'aile dame
- [c] Ils attaquent d5 avec leurs pièces, et bloquent la case devant lui
> Un pion isolé ne peut être protégé que par des pièces : on l'attaque, et on bloque la case devant lui.
:::
