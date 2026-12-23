---
id: n2-espagnole
titre: L'Espagnole
ordre: 9
repertoire: true
---
# Histoire

En 1561, à Alcalá de Henares, un prêtre espagnol publie un livre sur l'art des échecs. Il s'appelle **Ruy López de Segura**, et il y recommande un coup de fou étrange : 3.Fb5, qui ne vise ni f7 ni le roi, mais un simple cavalier. Quatre siècles plus tard, l'ouverture porte encore son nom en anglais (la *Ruy Lopez*), et c'est l'une des plus jouées du monde.

::: position fen="r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3" fleches="b5c6,c6e5"
Pourquoi un tel succès ? Parce que l'Espagnole ne menace presque rien, et qu'elle gêne presque tout. Le fou b5 attaque le défenseur de e5 ; la pression est lente, mais elle ne s'arrête jamais. De Steinitz à Kasparov, la plupart des champions du monde en ont fait une arme. C'est la grande classique des ouvertures ouvertes.
:::

::: position fen="r1bq1rk1/4bppp/p1p5/1p1nR3/8/1BP5/PP1P1PPP/RNBQ2K1 w - - 0 12" fleches="d5f4,c8g4"
Les Noirs, eux, ont passé des siècles à chercher comment s'en libérer. En 1918, à New York, l'Américain **Frank Marshall** sort contre Capablanca une contre-attaque qu'il aurait, dit-on, gardée en réserve : il sacrifie un pion pour lancer ses pièces vers le roi blanc. Capablanca trouve la défense et gagne. Mais l'**attaque Marshall** a survécu à cette défaite : on la joue toujours au plus haut niveau.
:::

::: qcm reponse="a"
Qui a recommandé 3.Fb5 dans un livre publié en 1561 ?
- [a] Ruy López de Segura
- [b] Gioachino Greco
- [c] Frank Marshall
> D'où le nom anglais de l'ouverture, *Ruy Lopez*.
:::

# Théorie

::: position fen="r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3" avant="e2e4 e7e5 g1f3 b8c6 f1b5" fleches="b5c6,f3e5"
**Attaquer le défenseur.** Le cavalier f3 attaque e5 ; le cavalier c6 le défend. Avec 3.Fb5, le fou attaque ce défenseur. Si le cavalier c6 disparaissait, e5 tomberait. C'est le principe de l'Espagnole : ne pas attaquer la cible, mais ce qui la protège.
:::

::: position fen="r1b1kbnr/1pp2ppp/p1p5/4N3/3qP3/8/PPPP1PPP/RNBQK2R w KQkq - 1 6" avant="e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5c6 d7c6 f3e5 d8d4" fleches="d4e5,d4e4"
**Pas encore une menace.** Tout de suite, Fxc6 suivi de Cxe5 ne gagne rien. Après 3…a6 4.Fxc6 dxc6 5.Cxe5?, la dame noire répond **5…Dd4!** : elle attaque le cavalier e5 et le pion e4, que plus rien ne défend. Les Noirs récupèrent leur pion. La pression du fou b5 est réelle, mais elle n'est pas encore une menace.
:::

::: position fen="r1bq1rk1/1pppbppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQR1K1 w - - 6 7" avant="e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 e8g8" suite="a4c6 d7c6 f3e5" fleches="a4c6,f3e5" eval="+="
**Avec Te1, la menace devient réelle.** Une fois e4 protégé par la tour, Fxc6 puis Cxe5 gagne vraiment un pion : la dame noire n'a plus de fourchette sur e4. Ici, les Noirs ont [[roqué]] trop tôt (6…O-O?) ; après **7.Fxc6 dxc6 8.Cxe5**, les Blancs ont un pion de plus. C'est pourquoi les Noirs chassent le fou au bon moment avec …b5, ou défendent e5 avec …d6.
:::

::: position fen="r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1 b - - 0 9" fleches="c3d4"
**Les plans de l'Espagnole fermée.** Les Blancs préparent d4 avec c3, pour avoir deux pions au [[centre]] ; h3 interdit …Fg4, qui clouerait le cavalier f3 ; le cavalier b1 fera le voyage d2-f1-g3. Les Noirs gagnent de l'espace à l'aile dame, chassent le fou b3 avec …Ca5, et préparent …c5.

**La méthode**, avec les Blancs :
1. attaque le défenseur de e5, mais ne prends en c6 que si e4 est protégé ;
2. roque, place la tour en e1, puis prépare d4 avec c3 ;
3. joue h3 avant d4, pour que le fou noir ne puisse pas venir en g4.
:::

::: qcm reponse="b"
Pourquoi 4.Fxc6 dxc6 5.Cxe5? ne gagne-t-il pas de pion ?
- [a] Parce que le cavalier e5 est cloué sur le roi par le fou
- [b] À cause de 5…Dd4
- [c] Parce que les Noirs peuvent roquer
> Sans tour en e1, le pion e4 n'est pas défendu.
:::

# Démonstration

::: ligne fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" coups="e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 d7d6 c2c3 e8g8 h2h3"
Toute la ligne principale, coup par coup. Avance avec ▶ et lis chaque commentaire.
- Le pion prend le centre.
- Les Noirs répondent au centre.
- Le cavalier attaque e5.
- Le cavalier noir le défend.
- Le fou attaque le cavalier c6, le défenseur de e5.
- Les Noirs posent aussitôt la question au fou.
- Le fou garde le contact avec c6.
- Les Noirs attaquent e4.
- Le roi se met à l'abri ; si les Noirs prennent e4, une tour en e1 regagnera le pion.
- Les Noirs préparent leur roque.
- La tour protège e4. Maintenant, Fxc6 puis Cxe5 menace vraiment de gagner e5.
- Les Noirs chassent le fou loin de c6.
- Le fou recule, et depuis b3 il vise toujours f7.
- Le pion protège e5 pour de bon.
- Les Blancs préparent d4, et gardent la case c2 pour leur fou.
- Le roi noir est à l'abri.
- Coup discret : il interdit …Fg4, qui clouerait le cavalier f3 avant la poussée d4.
:::

::: position fen="r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1 b - - 0 9" avant="e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 d7d6 c2c3 e8g8 h2h3" eval="="
**La ligne principale.** Après 3…a6 4.Fa4 Cf6 5.O-O Fe7 6.Te1, la menace sur e5 est réelle : **6…b5 7.Fb3 d6** chassent le fou puis défendent e5. **8.c3 O-O 9.h3** : les Blancs préparent d4 sans laisser venir le fou noir en g4. La position est égale. Elle est aussi très riche : on y joue depuis plus d'un siècle sans en avoir fait le tour.
:::

::: position fen="r1bq1rk1/4bppp/p2p1n2/npp1p3/3PP3/2P2N1P/PPB2PP1/RNBQR1K1 b - - 0 11" avant="e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 d7d6 c2c3 e8g8 h2h3 c6a5 b3c2 c7c5 d2d4" fleches="a5b3,c5d4"
Une suite classique : **9…Ca5 10.Fc2 c5 11.d4**. Le cavalier a chassé le fou b3 pour l'éloigner de f7 et ouvrir la route du pion c. Les Noirs attaquent maintenant d4 ; les Blancs tiennent le centre et préparent une attaque à l'aile roi. Chaque camp a son aile.
:::

::: position fen="r1bq1rk1/4bppp/p1p5/1p1nR3/8/1BP5/PP1P1PPP/RNBQ2K1 w - - 0 12" avant="e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 e8g8 c2c3 d7d5 e4d5 f6d5 f3e5 c6e5 e1e5 c7c6" eval="="
**L'attaque Marshall.** Au lieu de 7…d6, les Noirs jouent 7…O-O 8.c3 **d5!?** et, après 9.exd5 Cxd5 10.Cxe5 Cxe5 11.Txe5 c6, ils ont un pion de moins. En échange, leurs pièces sortent vite et visent le roi blanc : …Fd6, …Dh4, …Fg4. La position est égale ; les Blancs doivent se défendre avec précision.
:::

::: qcm reponse="c" fen="r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1 b - - 0 9"
Dans l'Espagnole fermée, pourquoi les Blancs jouent-ils 9.h3 ?
- [a] Pour attaquer le roi noir sur l'aile roi
- [b] Pour sortir la tour h1
- [c] Pour interdire …Fg4
> Le fou g4 clouerait le cavalier f3 et gênerait la poussée d4.
:::

# Exercices

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 d7d6 c2c3 e8g8 h2h3" moteur="ouverture"
Joue l'Espagnole fermée avec les Blancs, jusqu'au coup qui interdit …Fg4.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 d7d6 c2c3 e8g8" moteur="ouverture"
Tu as les Noirs. Défends e5 au bon moment : chasse le fou quand la menace devient réelle, puis roque.
:::

::: coup fen="r1bqkb1r/pppp1ppp/2n5/1n2N3/8/8/PPPP1PPP/RNBQR1K1 w kq - 0 7" solution="e5c6"
Dans la défense Berlinoise, les Noirs ont pris le fou b5 avec leur cavalier, sans regarder la [[colonne]] e. Gagne du matériel.
> Indice : le cavalier e5 cache la tour e1, et la dame noire est en d8.
:::

::: qcm reponse="a"
Quand Fxc6 puis Cxe5 devient-il une vraie menace ?
- [a] Quand le pion e4 est protégé
- [b] Dès le troisième coup, pour gagner le pion e5
- [c] Jamais
> Sans défense de e4, …Dd4 attaque e5 et e4 et regagne le pion.
:::

::: qcm reponse="b"
Pourquoi les Noirs jouent-ils …Ca5 dans l'Espagnole fermée ?
- [a] Pour attaquer le roi blanc
- [b] Pour chasser le fou de la diagonale
- [c] Pour défendre e5
> Après …Ca5 et …c5, les Noirs gagnent de l'espace à l'aile dame.
:::

# Pièges

::: position fen="r2qkbnr/1pp2pp1/p1p5/4N3/4P1p1/8/PPPP1PP1/RNBQ1RK1 b kq - 0 8" avant="e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5c6 d7c6 e1g1 c8g4 h2h3 h7h5 h3g4 h5g4 f3e5" fleches="d8h4" eval="-+"
**La [[colonne ouverte]].** Dans l'Espagnole d'échange (4.Fxc6 dxc6), les Noirs jouent 5…Fg4 6.h3 **h5!**. Si les Blancs prennent le fou (7.hxg4? hxg4), la colonne h s'ouvre devant leur roi. Le cavalier f3 est attaqué ; s'il prend un pion avec **8.Cxe5??**, la dame noire arrive en h4 et le roi blanc n'a plus d'abri : les Noirs matent en quelques coups.
:::

::: coup fen="r2qkbnr/1pp2pp1/p1p5/4N3/4P1p1/8/PPPP1PP1/RNBQ1RK1 b kq - 0 8" solution="d8h4"
Tu as les Noirs. Les Blancs ont pris ton fou, puis le pion e5. Ta tour h8 regarde déjà le roi blanc. Lance l'attaque de mat.
> Indice : la dame rejoint la tour sur la colonne h.
:::

# Limites

::: position fen="r2qkb1r/2p2ppp/p1n1b3/1p1pP3/4n3/1B3N2/PPP2PPP/RNBQ1RK1 w kq - 1 9" avant="e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f6e4 d2d4 b7b5 a4b3 d7d5 d4e5 c8e6" eval="="
**On peut aussi prendre e4.** Dans l'Espagnole ouverte, les Noirs jouent 5…Cxe4 : ils prennent le pion dès que le roi blanc a roqué. Après 6.d4 b5 7.Fb3 d5 8.dxe5 Fe6, ils ont rendu le pion, mais leurs pièces sont actives et leur cavalier e4 est bien placé. La position est égale. La pression lente du fou b5 n'oblige pas à se défendre lentement.
:::

::: position fen="r1bqkbnr/pppp2pp/2n5/1B2pp2/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4" avant="e2e4 e7e5 g1f3 b8c6 f1b5 f7f5" fleches="f5e4"
Le **[[gambit]] Schliemann** (3…f5) va plus loin : les Noirs attaquent e4 tout de suite avec un pion de l'aile roi. C'est risqué, car le roi noir s'affaiblit, mais la défense a ses partisans. Contre une [[ouverture]] lente, une réponse rapide reste toujours possible ; elle demande simplement de connaître ses coups.
:::

::: qcm reponse="c"
Dans l'Espagnole ouverte, que font les Noirs au cinquième coup ?
- [a] Ils roquent
- [b] Ils jouent …d6 pour soutenir e5
- [c] Ils prennent le pion e4
> Ils rendent ensuite le pion, mais gagnent de l'activité.
:::

# Évaluation

::: coup fen="3r1rk1/ppp1bppp/8/4N3/4n3/8/PPP2PPP/R1B1R1K1 w - - 0 13" solution="e5d3"
Le piège de Tarrasch. Dans la défense Steinitz (3…d6), les Noirs ont roqué trop tôt ; après une série d'échanges, leur cavalier e4 est cloué contre le fou e7 sur la colonne e. Attention : 13.Txe4? perd, car …Td1+ mate sur la dernière [[rangée]]. Trouve le coup qui ferme la colonne d et prépare f3.
:::

::: coup fen="5rk1/ppp3pp/8/2nr1pB1/8/5P2/PPP3PP/R3R1K1 w - - 2 17" solution="g5e7"
Toujours le piège de Tarrasch, quelques coups plus loin. Gagne la [[qualite|qualité]].
> Indice : le fou attaque la tour f8, et la tour d5 ne la défend pas.
:::

::: coup fen="r1bqkbnr/p1p3pp/2p5/1B6/4p3/8/PPPP1PPP/R1BQK2R w KQkq - 0 8" solution="b5c6"
Dans le gambit Schliemann, les Noirs ont repris ton cavalier c6 avec le pion b. Trouve la [[fourchette]].
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 e8g8 c2c3 d7d5" moteur="ouverture"
Tu as les Noirs. Prépare l'attaque Marshall : roque avant …d6, puis frappe au centre avec ton pion d.
:::

::: qcm reponse="a"
Quel est le principe de 3.Fb5 ?
- [a] Attaquer le défenseur de e5
- [b] Attaquer f7
- [c] Préparer le grand roque
> On n'attaque pas la cible, mais ce qui la protège.
:::

::: qcm reponse="b"
Dans l'Espagnole fermée, pourquoi le fou blanc va-t-il en b3 ?
- [a] Parce que c'est sa case de départ
- [b] Il y vise encore f7
- [c] Pour protéger le pion c3 contre le cavalier
> Le fou recule sans quitter la [[diagonale]] de f7.
:::

::: qcm reponse="c"
Que donnent les Noirs dans l'attaque Marshall ?
- [a] Une tour
- [b] Leur fou de cases blanches
- [c] Un pion
> …Fd6, …Dh4, …Fg4 : l'attaque se joue sur l'aile roi.
:::

::: qcm reponse="a"
Contre qui Marshall a-t-il joué son attaque pour la première fois, en 1918 ?
- [a] Capablanca
- [b] Lasker
- [c] Morphy
> L'attaque a survécu à cette défaite et se joue encore.
:::

# À retenir

::: position fen="r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3" avant="e2e4 e7e5 g1f3 b8c6 f1b5" fleches="b5c6,f3e5"
**L'Espagnole** : 3.Fb5 attaque le défenseur de e5. La pression est lente : tant que e4 n'est pas protégé, Fxc6 puis Cxe5 ne gagne rien, car …Dd4 attaque e5 et e4.
:::

::: position fen="r1bq1rk1/1pppbppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQR1K1 w - - 6 7" fleches="a4c6,f3e5"
**Après Te1**, la menace devient réelle. Les Noirs répondent au bon moment par …b5 (le fou recule en b3) et …d6, qui défend e5.
:::

::: position fen="r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1 b - - 0 9" fleches="c3d4"
**L'Espagnole fermée** : c3 prépare d4, h3 interdit …Fg4, le cavalier b1 part vers g3. Les Noirs chassent le fou avec …Ca5 et jouent …c5 à l'aile dame.
:::

::: position fen="r1bq1rk1/4bppp/p1p5/1p1nR3/8/1BP5/PP1P1PPP/RNBQ2K1 w - - 0 12"
**Les réponses actives** : l'Espagnole ouverte (5…Cxe4) et l'attaque Marshall (8…d5) rendent ou donnent un pion pour l'activité. Une pression lente n'oblige pas à se défendre lentement.
:::

# Bonus

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5c6 d7c6 e1g1" moteur="ouverture"
Joue l'Espagnole d'échange : prends en c6, puis roque avant de toucher au pion e5.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f6e4 d2d4 b7b5 a4b3 d7d5 d4e5 c8e6" moteur="ouverture"
Tu as les Noirs. Joue l'Espagnole ouverte : prends e4, chasse le fou, puis défends ton cavalier avec ton pion d.
:::

::: coup fen="r1bq1rk1/1pppbppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQR1K1 w - - 6 7" solution="a4c6 d7c6 f3e5" moteur="ouverture"
Les Noirs ont roqué avant de défendre e5. Ton pion e4 est protégé par la tour : gagne un pion.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e5 g1f3 b8c6 f1b5 a7a6 b5c6 d7c6 e1g1 c8g4 h2h3 h7h5" moteur="ouverture"
Tu as les Noirs contre l'Espagnole d'échange. Développe ton fou en g4, et si les Blancs le chassent, offre-le.
:::

::: qcm reponse="b"
Dans le piège 5…Fg4 6.h3 h5!, pourquoi 7.hxg4? est-il dangereux pour les Blancs ?
- [a] Parce que les Noirs gagnent une tour
- [b] La colonne h s'ouvre vers le roi
- [c] Parce que le fou g4 était protégé
> Après 7…hxg4, le cavalier f3 est attaqué et la colonne h mène droit au roi.
:::

::: qcm reponse="a"
Pourquoi, dans le piège de Tarrasch, 13.Txe4? perd-il ?
- [a] À cause du mat …Td1+
- [b] Parce que la tour est clouée
- [c] Parce que le cavalier e4 est protégé par le pion d5
> Le roi blanc n'a pas de case de fuite : 13.Cd3 ferme d'abord la colonne d.
:::

::: qcm reponse="c"
Quelle est l'idée du gambit Schliemann (3…f5) ?
- [a] Défendre e5 avec le pion f
- [b] Préparer le petit roque
- [c] Attaquer e4 tout de suite
> Une réponse rapide à une ouverture lente.
:::

::: qcm reponse="b"
Pourquoi le roi blanc doit-il roquer avant de prendre en e5 dans l'Espagnole d'échange ?
- [a] Parce que la tour h1 protège e5
- [b] Te1 défendra bientôt e4
- [c] Parce que le roque attaque la dame noire sur la colonne f
> Sans protection de e4, …Dd4 regagne le pion.
:::

::: qcm reponse="a"
Dans la défense Berlinoise, pourquoi 6…Cxb5?? perd-il ?
- [a] À cause de 7.Cxc6+ à la découverte
- [b] Parce que le cavalier b5 est cloué
- [c] Parce que les Blancs matent en f7
> Un [[attaque-a-la-decouverte|échec à la découverte]] : le roi doit parer, et la dame tombe.
:::

::: qcm reponse="c"
Que fait le cavalier b1 dans l'Espagnole fermée ?
- [a] Il va en c3, puis d5
- [b] Il reste en b1 jusqu'à la finale pour protéger a2
- [c] Il passe par d2 et f1, vers g3
> Le même voyage que dans le *Giuoco Pianissimo*.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" solution="e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5c6 d7c6 e1g1 f7f6 d2d4 e5d4 f3d4 c6c5 d4b3 d8d1 f1d1" moteur="ouverture"
Avec les Blancs, joue l'Espagnole d'échange : prends en c6, roque, puis ouvre le centre avec d4.
:::

::: coup fen="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" solution="e7e5 g1f3 b8c6 f1b5 g8f6 e1g1 f6e4 d2d4 e4d6 b5c6 d7c6 d4e5 d6f5 d1d8 e8d8" moteur="ouverture"
Avec les Noirs, joue la Berlinoise : prends en e4, recule le cavalier, puis accepte l'échange des dames.
:::
