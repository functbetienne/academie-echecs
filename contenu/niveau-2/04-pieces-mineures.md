---
id: n2-pieces-mineures
titre: Cavaliers et fous
ordre: 4
---
# Histoire

À la fin du XIXᵉ siècle, deux hommes se disputent le trône des échecs, et leur querelle a la forme d'un duel entre deux pièces : le fou et le cavalier. D'un côté, **Wilhelm Steinitz**, premier champion du monde officiel, savant obstiné, qui enseigne la valeur des deux fous : deux longues lances qui finissent par percer n'importe quelle défense.

::: position fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" cases="b1,g1,c1,f1,b8,g8,c8,f8"
De l'autre, le Russe **Mikhaïl Tchigorine**, artiste imprévisible, qui préfère ses cavaliers bondissants aux fous trop sages. Les deux hommes s'affrontent pour le titre en 1889 puis en 1892, à La Havane. Steinitz l'emporte deux fois, mais Tchigorine laisse une école entière de joueurs russes amoureux des positions vivantes et des cavaliers rusés.

Qui avait raison ? Les deux, bien sûr, et c'est tout l'art de l'ouverture : savoir où chaque [[pièce mineure]] sera la plus utile, et quand l'échanger contre l'autre.
:::

::: qcm reponse="a"
Quelle pièce Steinitz défendait-il avec le plus d'ardeur ?
- [a] La paire de fous
- [b] Le cavalier, plus agile au centre
- [c] La dame
> Pour Steinitz, deux fous finissent par percer n'importe quelle défense ; Tchigorine, lui, préférait les cavaliers.
:::

# Théorie

::: position fen="r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3" avant="e2e4 e7e5 g1f3 b8c6 f1c4" cases="f3,c6,c4"
**Les cavaliers d'abord, souvent.** Un cavalier sait tout de suite où aller : f3 et c3 (f6 et c6 pour les Noirs), d'où il vise le [[centre]]. Un fou, lui, a plusieurs [[diagonale|diagonales]] possibles, et la meilleure dépend des pions. On sort donc souvent les cavaliers en premier, puis on choisit la diagonale des fous quand la structure se dessine. Ici, dans l'Italienne, le cavalier blanc (Cf3) et le cavalier noir (…Cc6) sont sortis avant que le fou blanc ne choisisse c4, d'où il vise f7.
:::

::: position fen="rnbqkbnr/ppp1pppp/8/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq - 1 2" avant="d2d4 d7d5 b1c3" cases="c3,c2"
**Le cavalier et le pion c.** Dans les ouvertures avec 1.d4, le pion c veut frapper d5 par c4. Si le cavalier vient en c3 trop tôt, il se pose juste devant lui et le bloque. D'où une habitude des maîtres : **c4 avant Cc3**. Ce n'est pas une faute grave, mais c'est un plan qui disparaît.
:::

::: position fen="r1bqkbnr/pppp1ppp/2n5/4p3/4P3/3B1N2/PPPP1PPP/RNBQK2R b KQkq - 3 3" cases="d3,d2,c1"
**Le fou et ses propres pions.** Un fou en d3 devant un pion encore en d2 est un mauvais voisin : le pion d ne peut plus avancer, et le fou c1 reste enfermé derrière lui. Un fou se place sur une diagonale **ouverte**, sans boucher la route de ses propres pions du centre. Les cases préférées du fou f1 : c4 (vers f7), b5 (contre le cavalier c6), e2 (modeste mais sûre) ou g2 après g3.
:::

::: position fen="rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq - 3 4" avant="d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5" suite="f8e7" fleches="g5f6,f6d8"
**Le [[clouage]] dans l'ouverture.** Après 1.d4 d5 2.c4 e6 3.Cc3 Cf6 4.Fg5, le fou cloue le cavalier f6 sur la dame d8. C'est un clouage **relatif** : le cavalier a le droit de bouger, mais la dame serait prise. Les Noirs le défont simplement par **…Fe7**, qui s'interpose et prépare le [[roque]]. Contre un clouage **absolu** (sur le roi), comme Fb4 contre un cavalier c3, aucune pièce clouée ne peut bouger.

**La méthode**, pour les pièces mineures :
1. sors un ou deux cavaliers vers le centre (f3, c3 ou f6, c6) ;
2. place tes fous sur des diagonales ouvertes, sans bloquer tes pions du centre ;
3. avec 1.d4, joue souvent c4 avant Cc3 ;
4. ne laisse pas un clouage sans réponse : défais-le (…Fe7) ou chasse le fou (…h6).
:::

::: qcm reponse="b"
Pourquoi un fou en d3 est-il mal placé quand le pion d est encore en d2 ?
- [a] Il peut être pris par un pion
- [b] Il bloque le pion d, et donc le fou c1
- [c] Il ne contrôle aucune case du centre, ni de l'aile roi
> Le pion d2 ne peut plus avancer, et le fou c1 reste enfermé.
:::

# Démonstration

::: position fen="rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq - 3 4" avant="d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5" suite="f8e7" eval="="
Le [[Gambit]] dame montre l'ordre idéal : **1.d4 d5 2.c4** (le pion c frappe avant que le cavalier ne le bloque), **2…e6 3.Cc3 Cf6 4.Fg5**. Le fou blanc cloue le cavalier, qui défend d5. La position reste égale : les Noirs répondent …Fe7, roquent, et le clouage n'est plus qu'un souvenir.
:::

::: position fen="rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5" suite="f3e5 g4d1 c4f7 e8e7 c3d5" fleches="g4d1,f3e5"
Mais un clouage relatif n'est qu'une promesse. Ici, le fou g4 cloue le cavalier f3 sur la dame d1, et les Noirs se croient tranquilles. **5.Cxe5!** : le cavalier quitte la case et abandonne sa dame. Si les Noirs la prennent par **5…Fxd1?**, la suite est foudroyante : **6.Fxf7+ Re7 7.Cd5#**.
:::

::: position fen="rn1q1bnr/ppp1kB1p/3p2p1/3NN3/4P3/8/PPPP1PPP/R1BbK2R b KQ - 2 7" cases="e7" eval="#"
Voici le **mat de Légal**, du nom d'un joueur français du XVIIIᵉ siècle, maître de Philidor au café de la Régence. Le roi noir est mat par trois pièces mineures, pendant que le fou noir contemple, en d1, la dame qu'il vient de gagner. Moralité : un clouage relatif ne cloue que celui qui veut bien l'être.
:::

::: qcm reponse="c"
Pourquoi 5.Cxe5 est-il possible alors que le cavalier f3 est cloué ?
- [a] Parce que le fou g4 ne cloue rien
- [b] Parce que le cavalier peut sauter par-dessus le clouage
- [c] Le clouage était relatif : le cavalier pouvait bouger
> Un clouage sur la dame est relatif ; quitter la case est légal, et ici c'est même gagnant.
:::

# Exercices

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5" moteur="ouverture"
Joue le Gambit dame dans le bon ordre : le pion c avant le cavalier, puis le fou qui cloue.
> Indice : d4, c4, Cc3, Fg5.
:::

::: coup fen="rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq - 3 4" solution="f8e7|b8d7" moteur="ouverture"
Tu as les Noirs. Ton cavalier f6 est cloué sur ta dame. Défais le clouage en développant une pièce.
> Indice : un fou qui s'interpose, ou un cavalier qui protège.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 e7e5 g1f3 b8c6 f1b5" moteur="ouverture"
Joue l'Espagnole : le cavalier attaque e5, puis le fou vient en b5 viser le cavalier qui le défend.
:::

::: coup fen="r2qkbnr/ppp2ppp/2np4/4N3/2B1P3/2N4P/PPPP1PP1/R1BbK2R w KQkq - 0 7" solution="c4f7 e8e7 c3d5"
Les Noirs ont pris ta dame avec une satisfaction bien compréhensible. Félicite-les à ta façon : mat en 2.
> Indice : le schéma de Légal.
:::

::: qcm reponse="a"
Dans les ouvertures avec 1.d4, pourquoi joue-t-on souvent c4 avant Cc3 ?
- [a] Pour libérer le pion c
- [b] Parce que Cc3 est illégal tant que le pion c n'a pas avancé
- [c] Pour protéger le roi
> Le pion c frappe le centre ; le cavalier vient ensuite derrière lui.
:::

::: qcm reponse="c"
Quelle est la différence entre un clouage absolu et un clouage relatif ?
- [a] Aucune
- [b] Le clouage absolu ne dure qu'un coup
- [c] Absolu : sur le roi, la pièce ne peut pas bouger
> Le relatif peut être rompu, parfois avec profit, comme dans le mat de Légal.
:::

# Pièges

::: position fen="r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 6" avant="d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 b8d7 c4d5 e6d5 c3d5" suite="f6d5 g5d8 f8b4 d1d2 b4d2 e1d2 e8d8" cases="d5,f6"
**Le piège de l'Éléphant.** Dans le Gambit dame, après 4.Fg5 Cbd7 5.cxd5 exd5, les Blancs croient gagner un pion par **6.Cxd5??**, puisque le cavalier f6 est cloué. Mais ce clouage-là est relatif, et les Noirs le rompent : **6…Cxd5!** 7.Fxd8 Fb4+! 8.Dd2 Fxd2+ 9.Rxd2 Rxd8. Les Noirs ont rendu leur dame, repris la dame blanche, et gardent une pièce de plus.
:::

::: position fen="r1bk3r/pppn1ppp/8/3n4/3P4/8/PP1KPPPP/R4BNR w - - 0 10" eval="-+"
Bilan : les Noirs ont un cavalier de plus. Le clouage qui devait rapporter un pion a coûté une pièce. Ce piège attrape encore des joueurs à tous les niveaux.
:::

::: coup fen="r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 6" solution="f6d5"
Tu as les Noirs. Les Blancs ont pris ton pion d5, confiants dans leur clouage. Montre-leur ce que vaut un clouage relatif.
> Indice : laisse ta dame : un [[échec]] du fou f8 rattrapera tout.
:::

# Limites

::: position fen="r1bqkbnr/1pp2ppp/p1p5/4p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 5" avant="e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5c6 d7c6" eval="="
**Donner un fou n'est pas une faute.** Dans l'Espagnole, [[variante]] d'échange (3…a6 4.Fxc6 dxc6), les Blancs rendent la [[paire de fous]] à leur adversaire. En échange, ils abîment ses pions : les pions c doublés pèseront en [[finale]], où les Blancs auront une majorité utile à l'aile roi. La position reste égale, et des champions du monde l'ont jouée.
:::

::: position fen="rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4" avant="d2d4 g8f6 c2c4 e7e6 b1c3 f8b4" fleches="b4c3"
Dans la Nimzo-indienne (1.d4 Cf6 2.c4 e6 3.Cc3 Fb4), le fou b4 cloue le cavalier c3 sur le roi. Les Noirs sont même **prêts** à donner leur fou b4 contre le cavalier c3 : ils doublent les pions blancs et contrôlent e4. Les règles disent « garde tes fous » ; les grandes ouvertures disent « sauf si tu reçois mieux en échange ».
:::

::: qcm reponse="b"
Pourquoi les Blancs peuvent-ils jouer 4.Fxc6 dans l'Espagnole ?
- [a] Pour gagner un pion tout de suite
- [b] Pour doubler les pions noirs
- [c] Parce que le fou ne pouvait plus reculer sur une case sûre
> On rend la paire de fous contre une [[structure de pions]] abîmée.
:::

# Évaluation

::: coup fen="r1bqkb1r/ppppnppp/5n2/1B2N3/4P3/3P4/PPP2PPP/RNBQK2R b KQkq - 0 5" solution="c7c6"
Tu as les Noirs. Les Blancs ont pris le pion e5 en laissant leur fou b5 sans retraite sûre. Gagne une pièce.
> Indice : chasse le fou ; …Da5+ donnera échec en attaquant aussi le cavalier e5.
:::

::: coup fen="r1b1k2r/ppppqppp/2n5/4n3/1PP2B2/5N2/1P1NPPPP/R2QKB1R b KQkq - 0 8" solution="e5d3"
Tu as les Noirs. Les Blancs ont pris ton fou b4, laissant leur roi entouré de ses propres pièces. Mat en 1.
:::

::: coup fen="rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 6" solution="c4f7 e8e7 c3d5"
Les Noirs ont pris ta dame. Mat en 2.
:::

::: qcm reponse="a"
Où le cavalier g1 est-il le mieux placé dans la plupart des ouvertures ?
- [a] En f3, d'où il vise d4 et e5
- [b] En h3
- [c] En e2, devant le fou
> En f3, il vise le centre et protège le roi après le petit roque.
:::

::: qcm reponse="c"
Comment les Noirs répondent-ils simplement au clouage 4.Fg5 dans le Gambit dame ?
- [a] Par …Dd7
- [b] Par …g5, qui chasse aussitôt le fou
- [c] Par …Fe7
> Le fou défait le clouage tout en se développant.
:::

::: qcm reponse="b"
Dans le piège de l'Éléphant, pourquoi 6.Cxd5?? perd-il une pièce ?
- [a] Parce que le cavalier d5 est pris par un pion
- [b] À cause de 6…Cxd5 7.Fxd8 Fb4+
- [c] Parce que le roi blanc est mat
> Le clouage était relatif : la dame se rend, l'échec du fou la reprend.
:::

::: qcm reponse="a"
Pourquoi sort-on souvent les cavaliers avant les fous ?
- [a] La bonne case d'un fou dépend des pions
- [b] Parce que les fous ne peuvent pas sortir avant le roque, d'après la règle
- [c] Parce que les cavaliers valent plus
> On garde le choix des fous pour plus tard, quand la structure se dessine.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1" solution="g8f6 c2c4 e7e6 b1c3 f8b4" moteur="ouverture"
Tu as les Noirs. Joue la Nimzo-indienne : cavalier, pion e, puis le fou qui cloue le cavalier c3 sur le roi.
:::

# À retenir

::: position fen="r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3" cases="f3,c6,c4"
**Les cavaliers d'abord, souvent** : f3 et c3 visent le centre ; le fou choisit sa diagonale quand la structure se dessine.
:::

::: position fen="r1bqkbnr/pppp1ppp/2n5/4p3/4P3/3B1N2/PPPP1PPP/RNBQK2R b KQkq - 3 3" cases="d3,d2,c1"
**Un fou sur une diagonale ouverte**, jamais devant ses propres pions du centre. Avec 1.d4, c4 avant Cc3 : le cavalier ne bloque pas le pion c.
:::

::: position fen="rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq - 3 4" fleches="g5f6,f6d8"
**Le clouage** : absolu sur le roi (la pièce ne bouge pas), relatif sur une autre pièce (elle peut bouger, à ses risques). On le défait vite, par exemple par …Fe7.
:::

::: position fen="rn1q1bnr/ppp1kB1p/3p2p1/3NN3/4P3/8/PPPP1PPP/R1BbK2R b KQ - 2 7" cases="e7"
**Un clouage relatif peut se rompre** : le mat de Légal et le piège de l'Éléphant montrent qu'abandonner sa dame peut gagner.
:::

# Bonus

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5c6 d7c6" moteur="ouverture"
Joue la variante d'échange de l'Espagnole : donne ton fou pour abîmer les pions noirs.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="g1f3 g8f6 g2g3 g7g6 f1g2 f8g7" moteur="ouverture"
Un cavalier, puis un [[fianchetto]] : place ton fou sur la grande diagonale.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e5 g1f3 b8c6 f1c4 g8f6" moteur="ouverture"
Tu as les Noirs. Réponds à l'Italienne en sortant tes deux cavaliers : les Deux cavaliers.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1" solution="d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7" moteur="ouverture"
Tu as les Noirs. Défends le Gambit dame, puis défais le clouage du fou g5.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 e7e5 g1f3 b8c6 b1c3 g8f6 f1b5 f8b4 e1g1 e8g8 d2d3" moteur="ouverture"
Avec les Blancs, joue les Quatre cavaliers : les cavaliers d'abord, puis le fou, puis le roque.
:::

::: coup fen="rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 6" solution="c4f7 e8e7 c3d5"
Le fou noir vient de prendre ta dame. Les trois pièces mineures qui te restent suffisent.
> Indice : Commence par un échec en f7.
:::

::: qcm reponse="b"
Le fou b4 cloue le cavalier c3 sur le roi e1. Quel genre de clouage est-ce ?
- [a] Relatif
- [b] Absolu
- [c] Ce n'est pas un clouage
> Sur le roi, le clouage est absolu : le cavalier ne peut pas bouger.
:::

::: qcm reponse="a"
Quelle case vise le fou blanc en c4, dans l'Italienne ?
- [a] f7
- [b] h7
- [c] a7
> f7, protégé seulement par le roi au début de la partie.
:::

::: qcm reponse="c"
Pourquoi un cavalier en h3 est-il souvent mal placé ?
- [a] Il est en prise
- [b] Il bloque la tour sur la première rangée
- [c] Au bord, il contrôle moins de cases
> Cavalier au bord : moins de cases, et loin du centre.
:::

::: qcm reponse="b"
Dans la Nimzo-indienne, que gagnent les Noirs en échangeant leur fou b4 contre le cavalier c3 ?
- [a] Un pion
- [b] Des pions blancs doublés et le contrôle de e4
- [c] Le roque immédiat
> Ils rendent la paire de fous contre une structure abîmée.
:::

::: qcm reponse="a"
Quel fou est enfermé si le fou f1 se place en d3 devant le pion d2 ?
- [a] Le fou c1
- [b] Le fou f8
- [c] Aucun
> Le pion d2 bloqué enferme le fou c1 derrière lui.
:::

::: qcm reponse="c"
Que fait le fou g5 après 1.d4 d5 2.c4 e6 3.Cc3 Cf6 4.Fg5 ?
- [a] Il menace le mat
- [b] Il attaque le pion d5 directement, en le prenant au coup suivant
- [c] Il cloue le cavalier f6 sur la dame
> Clouage relatif : le cavalier défend moins bien d5.
:::
