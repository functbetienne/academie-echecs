---
id: n2-francaise
titre: La Française
ordre: 15
repertoire: true
---
# Histoire

De 1834 à 1836, Londres et Paris disputent un match par correspondance : les coups traversent la Manche par la poste. Sur le conseil de l'un d'eux, Chamouillet, les joueurs parisiens répondent à 1.e4 par un modeste **1…e6**. La défense garde le nom de ses défenseurs : la **Française**.

::: position fen="rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3" fleches="d5e4"
L'idée est simple et têtue : préparer …d5 avec un pion qui protège déjà d5. Les Noirs acceptent de rester un peu à l'étroit, à condition d'être solides. Au XXᵉ siècle, des champions patients comme **Mikhaïl Botvinnik** et **Viktor Kortchnoï** en font une forteresse d'où partent des contre-attaques redoutables.
:::

::: position fen="r1b1kbnr/pp3ppp/1qn1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R w KQkq - 3 6" fleches="c5d4,b6d4,c6d4"
La Française a un défaut célèbre : son fou c8 reste souvent enfermé derrière le pion e6. On l'appelle parfois « le [[mauvais fou]] de la Française ». Ses partisans répondent qu'un fou enfermé vaut mieux qu'un roi exposé, et ils ont souvent raison.
:::

::: qcm reponse="a"
D'où vient le nom de la défense Française ?
- [a] D'un match Londres-Paris, en 1834
- [b] D'un roi de France qui jouait aux échecs à Versailles, chaque soir
- [c] D'un tournoi joué à Paris en 1900
> Les joueurs parisiens y ont répondu 1…e6.
:::

# Théorie

::: position fen="rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3" avant="e2e4 e7e6 d2d4 d7d5" fleches="d5e4"
**Le pion d5 attaque e4.** Après 1…e6 2.d4 d5, les Blancs doivent décider quoi faire de leur pion e4. Ils ont trois choix : l'**avancer** (3.e5), le **protéger** (3.Cc3 ou 3.Cd2), ou l'**échanger** (3.exd5). Chaque choix donne une structure différente.
:::

::: position fen="r1b1kbnr/pp3ppp/1qn1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R w KQkq - 3 6" avant="e2e4 e7e6 d2d4 d7d5 e4e5 c7c5 c2c3 b8c6 g1f3 d8b6" fleches="c5d4,b6d4,c6d4"
**L'avance : la chaîne de pions.** Après 3.e5, les pions blancs forment une chaîne b2-c3-d4-e5. Les Noirs attaquent le **pied** de la chaîne, d4 : 3…c5, puis …Cc6 et …Db6. Trois pièces noires visent d4. Plus tard, …f6 attaquera la tête de la chaîne, en e5.
:::

::: position fen="rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq - 2 4" avant="e2e4 e7e6 d2d4 d7d5 b1c3 g8f6" fleches="f6e4"
**La défense du pion e4.** Après 3.Cc3, les Noirs ont plusieurs choix : 3…Fb4, la Winawer, qui cloue le cavalier ; 3…Cf6, la Classique, qui attaque e4 ; ou 3…dxe4, la Rubinstein, qui simplifie le [[centre]].

**La méthode**, avec les Noirs :
1. contre une chaîne de pions, attaque son pied, d4, avec …c5 ;
2. puis sa tête avec …f6, quand tes pièces sont prêtes ;
3. cherche une bonne case pour ton fou c8 : …Fd7, …b6 et …Fa6, ou l'échange de pions qui le libère.
:::

::: qcm reponse="c"
Dans l'avance (3.e5), où les Noirs attaquent-ils d'abord la chaîne de pions blancs ?
- [a] À la tête, en e5, avec …f6
- [b] Au milieu, avec …Fd7
- [c] Au pied, en d4, avec …c5
> La tête viendra plus tard, avec …f6.
:::

# Démonstration

::: ligne fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" coups="e2e4 e7e6 d2d4 d7d5 b1c3 f8b4 e4e5 c7c5 a2a3 b4c3 b2c3 g8e7 d1g4" camp="noirs"
Toute la ligne, coup par coup, jusqu'à la Winawer. Avance avec ▶ et lis chaque commentaire.
- Le pion prend le centre.
- Les Noirs préparent …d5.
- Les Blancs prennent tout le centre.
- Les Noirs attaquent e4.
- Le cavalier défend e4.
- Le fou cloue ce défenseur : c'est la Winawer.
- Les Blancs ferment le centre et prennent de l'espace.
- Les Noirs frappent aussitôt le pied de la [[chaine-de-pions|chaîne]], d4.
- Les Blancs posent la question au fou.
- Le fou s'échange contre le cavalier.
- Les pions blancs sont doublés, mais ils renforcent d4.
- Le cavalier se développe, à l'abri du pion e5.
- La dame attaque g7, que le fou noir ne défend plus.
:::

::: position fen="rnbqk2r/pp2nppp/4p3/2ppP3/3P2Q1/P1P5/2P2PPP/R1B1KBNR b KQkq - 2 7" avant="e2e4 e7e6 d2d4 d7d5 b1c3 f8b4 e4e5 c7c5 a2a3 b4c3 b2c3 g8e7 d1g4" eval="+="
**La Winawer : un pari sur la structure.** Après 3.Cc3 Fb4 4.e5 c5 5.a3 Fxc3+ 6.bxc3 Ce7 7.Dg4, les Noirs ont donné leur bon fou contre un cavalier, et les pions blancs sont doublés. En échange, la dame blanche menace g7, et les Blancs ont la [[paire de fous]]. Chaque camp a misé sur un avantage différent ; les Blancs sont un peu mieux.
:::

::: position fen="r1bqkb1r/ppp2ppp/4pn2/8/3P4/5N2/PPP2PPP/R1BQKB1R w KQkq - 0 7" avant="e2e4 e7e6 d2d4 d7d5 b1c3 d5e4 c3e4 b8d7 g1f3 g8f6 e4f6 d7f6"
**La Rubinstein : la paix, à un prix.** Après 3.Cc3 dxe4 4.Cxe4 Cd7 5.Cf3 Cgf6 6.Cxf6+ Cxf6, les Noirs ont rendu le centre. Leur position est solide, sans faiblesse ; les Blancs ont un pion d4 et un peu plus d'espace. Ceux qui choisissent cette ligne aiment les parties calmes et longues.
:::

::: position fen="r1bqk1nr/pp3ppp/2nb4/1Bpp4/3P4/5N2/PPPN1PPP/R1BQK2R w KQkq - 4 7"
**La Tarrasch et le pion isolé.** Avec 3.Cd2, les Blancs évitent le [[clouage]] …Fb4. Après 3…c5 4.exd5 exd5, les Noirs obtiennent souvent un [[pion-isole|pion isolé]] en d5 : une faiblesse à long terme, mais aussi un pion qui donne de l'espace et des cases actives à leurs pièces.
:::

::: qcm reponse="b" fen="rnbqk2r/pp2nppp/4p3/2ppP3/3P2Q1/P1P5/2P2PPP/R1B1KBNR b KQkq - 2 7"
Dans la Winawer, que menace la dame blanche en g4 ?
- [a] Le mat en f7
- [b] Le pion g7, puis la tour h8
- [c] Le cavalier e7, sans défense
> Le fou f8, parti en b4 puis échangé en c3, ne défend plus g7.
:::

# Exercices

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e6 d2d4 d7d5 e4e5 c7c5 c2c3 b8c6 g1f3 d8b6" moteur="ouverture"
Tu as les Noirs. Joue la Française contre l'avance : prépare …d5, puis attaque le pied de la chaîne, d4, avec ton pion c, ton cavalier et ta dame.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 e7e6 d2d4 d7d5 e4e5 c7c5 c2c3 b8c6 g1f3 d8b6 a2a3" moteur="ouverture"
Joue l'avance avec les Blancs : construis ta chaîne de pions, protège d4 avec ton pion c et ton cavalier, puis prépare b4.
:::

::: qcm reponse="a"
Pourquoi parle-t-on du « mauvais fou » de la Française ?
- [a] Le fou c8 reste enfermé
- [b] Parce que le fou f8 ne peut jamais bouger
- [c] Parce que les Noirs perdent toujours ce fou contre un cavalier
> Les Noirs cherchent à le libérer par …b6 et …Fa6, ou par un échange de pions.
:::

::: qcm reponse="b"
Avec quel coup les Noirs attaquent-ils la tête de la chaîne blanche, en e5 ?
- [a] …c5
- [b] …f6
- [c] …h5
> Ce coup arrive quand les pièces noires sont prêtes.
:::

# Pièges

::: position fen="r1b1kbnr/pp3ppp/1q2p3/3pP3/3n4/3B1N2/PP3PPP/RNBQK2R w KQkq - 0 8" avant="e2e4 e7e6 d2d4 d7d5 e4e5 c7c5 c2c3 b8c6 g1f3 d8b6 f1d3 c5d4 c3d4 c6d4" suite="f3d4 b6d4 d3b5" fleches="d3b5,b5e8"
**Le [[pion empoisonné]] de d4.** Dans l'avance, après 5…Db6 6.Fd3 cxd4 7.cxd4, le pion d4 semble ne tenir qu'à un fil. Les Noirs le prennent : **7…Cxd4?**. Après 8.Cxd4 Dxd4, la dame noire a bien gagné un pion, mais elle se trouve sur la même [[colonne]] que la dame blanche d1, et seul le fou d3 les sépare. Fb5+ s'écarte en donnant [[échec]] : le roi doit répondre, et la dame d4 tombe.
:::

::: qcm reponse="c"
Après 7…Cxd4? 8.Cxd4 Dxd4, comment les Blancs gagnent-ils la dame ?
- [a] Par Dxd4
- [b] Par Fe3, qui attaque la dame et développe le fou
- [c] Par Fb5+, à la découverte
> Le fou d3 s'écarte en donnant échec : la dame d1 voit alors d4.
:::

# Limites

::: position fen="rnb2rk1/pp1nqppp/4p3/2ppP3/3P1P2/2NB1N2/PPP3PP/R2QK2R b KQ - 1 9" fleches="d3h7"
**Le [[roque]] noir sous surveillance.** Dans la Française, le pion e5 chasse le cavalier f6, le meilleur défenseur du roque. Le fou d3 vise h7, le cavalier f3 peut sauter en g5, la dame rejoindre h5 : c'est le décor du **[[sacrifice grec]]**, Fxh7+. Les Noirs doivent compter ces pièces avant chaque coup.
:::

::: position fen="rnbqkbnr/ppp2ppp/8/3p4/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 0 4" avant="e2e4 e7e6 d2d4 d7d5 e4d5 e6d5" eval="="
**L'échange : la Française sans piment.** Après 3.exd5 exd5, la structure est symétrique, et le fou c8 noir est libéré. La position est égale, et souvent calme. Contre un joueur qui veut seulement annuler, les Noirs devront trouver eux-mêmes le moyen de créer des déséquilibres.
:::

::: qcm reponse="b"
Dans la Française, pourquoi le roque noir est-il souvent exposé au sacrifice grec ?
- [a] Parce que les Noirs ne roquent jamais
- [b] Le pion e5 chasse le défenseur de h7
- [c] Parce que la dame noire est en h8
> Sans le cavalier f6, h7 n'est défendu que par le roi.
:::

# Évaluation

::: coup fen="r1b1kbnr/pp3ppp/4p3/3pP3/3q4/3B4/PP3PPP/RNBQK2R w KQkq - 0 9" solution="d3b5"
La dame noire vient de prendre en d4. Elle est sur la même colonne que ta dame d1, et ton fou d3 est entre les deux.
:::

::: coup fen="r1b2rk1/pp1nqppp/2n1p3/2ppP3/3P1P2/2NB1N2/PPP3PP/R2QK2R w KQ - 2 10" solution="d3h7"
Le cavalier f6 a été chassé. Ton fou d3, ton cavalier f3 et ta dame peuvent tous rejoindre l'aile roi. Ouvre la porte.
:::

::: coup fen="r1b1kbnr/pp3ppp/1q2p3/3pP3/3P4/PnP2N2/5PPP/R1BQKB1R w KQkq - 0 10" solution="a1b1"
Le cavalier noir a pris en b3 : il attaque ta tour a1 et ton fou c1. Une seule case sauve tout.
:::

::: qcm reponse="a"
Quelles sont les trois façons de traiter le pion e4 après 1…e6 2.d4 d5 ?
- [a] L'avancer, le protéger ou l'échanger
- [b] Le sacrifier, le doubler ou l'isoler
- [c] Le roquer, le clouer ou le dévier
> 3.e5, 3.Cc3 ou 3.Cd2, 3.exd5.
:::

::: qcm reponse="c"
Dans la Winawer, que donnent les Noirs pour doubler les pions blancs ?
- [a] Leur dame
- [b] Un pion
- [c] Leur fou de cases noires
> Les Blancs ont la paire de fous et des cases noires affaiblies chez l'adversaire.
:::

::: qcm reponse="b"
Quel est l'atout d'un pion isolé en d5 dans la Tarrasch ?
- [a] Il ne peut jamais être attaqué
- [b] Il donne de l'espace aux pièces noires
- [c] Il se transformera bientôt en dame, faute de bloqueur
> Une faiblesse à long terme, un atout à court terme.
:::

::: qcm reponse="a"
Pourquoi 3.Cd2 (la Tarrasch) plutôt que 3.Cc3 ?
- [a] Pour éviter le clouage de la Winawer
- [b] Pour préparer le grand roque
- [c] Pour attaquer d5 tout de suite avec le cavalier
> Avec le cavalier en d2, le pion c peut venir en c3 et chasser le fou b4 : pas de Winawer.
:::

::: qcm reponse="c"
Quels champions ont fait de la Française une forteresse ?
- [a] Paul Morphy et Adolf Anderssen
- [b] Bobby Fischer et Garry Kasparov
- [c] Botvinnik et Kortchnoï
> Des joueurs patients, redoutables en contre-attaque.
:::

# À retenir

::: position fen="rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3" avant="e2e4 e7e6 d2d4 d7d5" fleches="d5e4"
**La Française** : 1…e6 prépare …d5. Les Blancs avancent, protègent ou échangent leur pion e4.
:::

::: position fen="r1b1kbnr/pp3ppp/1qn1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R w KQkq - 3 6" fleches="c5d4,f7f6"
**Contre une chaîne de pions** : attaque d'abord son pied, d4 (…c5), puis sa tête (…f6).
:::

::: position fen="r1b1kbnr/pp3ppp/1q2p3/3pP3/3n4/3B1N2/PP3PPP/RNBQK2R w KQkq - 0 8" fleches="d3b5"
**Le pion d4 n'est pas toujours gratuit** : une dame en d4, sur la colonne de la dame d1 que masque le fou d3, craint l'échec Fb5+.
:::

::: position fen="rnb2rk1/pp1nqppp/4p3/2ppP3/3P1P2/2NB1N2/PPP3PP/R2QK2R b KQ - 1 9" fleches="d3h7"
**Le sacrifice grec** guette le roque noir quand le cavalier f6 est chassé et que le fou d3 vise h7.
:::

# Bonus

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e6 d2d4 d7d5 b1c3 g8f6 e4e5 f6d7 f2f4 c7c5 g1f3 b8c6" moteur="ouverture"
Tu as les Noirs. Joue la Française classique : attaque e4 avec ton cavalier, recule-le quand le pion avance, puis frappe le pied de la chaîne, d4, et développe-toi.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e6 d2d4 d7d5 b1c3 d5e4 c3e4 b8d7 g1f3 g8f6 e4f6 d7f6" moteur="ouverture"
Tu as les Noirs. Joue la Rubinstein : rends le centre, développe tes cavaliers, et reprends calmement.
:::

::: coup fen="r1b1kbnr/pp3ppp/4p3/3pP3/3q4/3B4/PP3PPP/RNBQK2R w KQkq - 0 9" solution="d3b5"
La dame noire a mordu au pion d4. Fais-lui payer l'addition.
:::

::: qcm reponse="b"
Dans le sacrifice grec Fxh7+, que font ensuite le cavalier et la dame blancs ?
- [a] Le cavalier va en e5 et la dame en a4
- [b] Cg5+, puis la dame en h5
- [c] Ils restent à leur place pour défendre le roi
> Trois pièces blanches arrivent ensemble devant le roi noir.
:::

::: qcm reponse="a"
Dans la Winawer, pourquoi les [[pions doublés]] c2-c3 ne sont-ils pas qu'une faiblesse ?
- [a] Ils renforcent le centre
- [b] Parce qu'ils vont tous deux à dame
- [c] Parce qu'ils protègent le roi blanc contre les échecs
> Une faiblesse peut avoir un revers utile.
:::

::: qcm reponse="c"
Dans l'avance, pourquoi les Blancs jouent-ils c3 ?
- [a] Pour préparer Db3
- [b] Pour attaquer le pion c5
- [c] Pour protéger d4
> Trois pièces noires visent d4 : il faut le défendre.
:::

::: qcm reponse="b"
Dans la Rubinstein (3…dxe4), que cèdent les Noirs ?
- [a] Un pion
- [b] Le centre
- [c] Leur droit au roque
> Les Blancs gardent un peu plus d'espace.
:::

::: qcm reponse="a"
Dans l'échange (3.exd5 exd5), quel fou noir est libéré ?
- [a] Le fou c8
- [b] Le fou f8
- [c] Aucun
> La structure devient symétrique.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e6 d2d4 d7d5 e4e5 c7c5 c2c3 b8c6 g1f3 d8b6 f1e2 c5d4 c3d4 g8h6" moteur="ouverture"
Avec les Noirs, attaque la chaîne de l'avance : …c5, …Cc6 et …Db6 contre d4, puis le cavalier par h6 vers f5.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 e7e6 d2d4 d7d5 b1d2 c7c5 e4d5 e6d5 g1f3 b8c6 f1b5 f8d6 d4c5 d6c5 e1g1" moteur="ouverture"
Avec les Blancs, joue la Tarrasch (3.Cd2) : échange en d5, développe, cloue le cavalier c6, puis roque.
:::

::: qcm reponse="a"
Quand les Noirs jouent-ils …f6 contre la tête de la chaîne ?
- [a] Quand leurs pièces sont prêtes
- [b] Dès le troisième coup
- [c] Jamais
> Un coup trop tôt affaiblit le roi noir.
:::

::: coup fen="r1b1kbnr/pp3ppp/4p3/3pP3/3q4/3B4/PP3PPP/RNBQK2R w KQkq - 0 9" solution="d3b5"
Les Noirs ont gagné le pion d4 avec leur dame. Trouve l'échec qui la gagne.
> Indice : Un échec du fou peut libérer la route de ta dame d1.
:::
