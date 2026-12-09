---
id: n0-echec-mat
titre: Échec, mat et nulle
ordre: 4
---
# Histoire

Trois mots résonnent à travers les siècles : « échec et mat ». Ils viennent du persan *shāh māt*. *Shāh* veut dire « roi » ; pour *māt*, les spécialistes hésitent entre « le roi est mort » et « le roi est sans ressource, pris au piège ». Dans les deux cas, le verdict est le même : le roi ne peut plus s'échapper.

::: position fen="4R1k1/5ppp/8/8/8/8/8/6K1 b - - 0 1" cases="g8" eval="#"
Le mot *échec*, le cri qui annonce l'attaque du roi, a donné son nom au jeu tout entier : les *échecs*.
:::

::: position fen="7k/5Q2/6K1/8/8/8/8/8 b - - 0 1" cases="h8" eval="="
Le **pat**, lui, a longtemps été une énigme : selon les pays et les époques, il a compté comme une victoire, comme une défaite ou comme une nulle. Il a fallu attendre le XIXᵉ siècle pour que tous les joueurs s'accordent : le pat est nulle.
:::

::: qcm reponse="b"
D'où vient l'expression « échec et mat » ?
- [a] Du latin
- [b] Du persan *shāh māt*
- [c] Du sanskrit *chaturanga*
> *Shāh* signifie « roi » en persan ; le jeu lui-même tire son nom de ce cri.
:::

# Théorie

::: position fen="4k3/8/8/8/8/8/8/K3R3 b - - 0 1" cases="e8" fleches="e1e8"
Le roi est **en [[echec]]** quand une pièce adverse l'attaque. On ne peut jamais laisser son roi en échec, ni jouer un coup qui le mettrait en échec.
:::

Il y a **trois façons** de parer un échec : **fuir** avec le roi, **prendre** la pièce qui attaque, ou **interposer** une pièce entre les deux. Contre un cavalier, on ne peut pas interposer : il saute.

::: position fen="4r1k1/8/8/8/8/1b6/3P1P2/4K3 w - - 0 1" cases="f1" fleches="e8e1"
**Fuir.** Le roi blanc est en échec. d1 est contrôlé par le fou b3, d2 et f2 sont occupés par ses pions, e2 est sur la [[colonne]] de la tour : il ne lui reste que f1.
:::

::: position fen="6k1/5ppp/8/8/8/8/5PPP/3Rr1K1 w - - 0 1" fleches="d1e1"
**Prendre.** La tour noire donne échec au roi g1, qui ne peut pas bouger. Mais la tour blanche peut la prendre : **Txe1**.
:::

::: position fen="6k1/5ppp/8/8/8/8/4BPPP/1r4K1 w - - 0 1" fleches="e2f1"
**Interposer.** Ici, le fou e2 vient se placer en f1, entre la tour et le roi, protégé par son roi.
:::

::: position fen="4R1k1/5ppp/8/8/8/8/8/6K1 b - - 0 1" cases="g8" eval="#"
Quand le roi est en échec et qu'**aucune** des trois parades n'existe, il est **[[echec-et-mat|échec et mat]]** : la partie est finie. Le roi n'est jamais pris, on s'arrête au mat. Ici, les pions noirs, gardes trop zélés, enferment leur propre roi.
:::

::: position fen="7k/5Q2/6K1/8/8/8/8/8 b - - 0 1" cases="h8,g8,g7,h7" eval="="
Le **[[pat]]** est tout autre : le camp au [[trait]] n'est **pas en échec**, mais n'a **aucun coup légal**. Le roi noir n'est pas attaqué, mais chacune de ses cases l'est. C'est **nulle**, même avec une dame de moins : le vainqueur certain repart avec un demi-point.
:::

::: qcm reponse="c"
Quelles sont les trois façons de parer un échec ?
- [a] Fuir, roquer, prendre
- [b] Prendre, interposer, abandonner une pièce
- [c] Fuir, prendre, interposer
> Le [[roque]] est interdit quand on est en échec.
:::

# Démonstration

Toutes les parties ne finissent pas par un mat. Une partie est **[[nulle]]** dans ces cas :
- **pat** ;
- **accord** entre les deux joueurs ;
- **triple répétition** : la même position revient trois fois (la nulle se réclame à l'arbitre) ;
- **règle des 50 coups** : 50 coups de chaque camp sans prise ni mouvement de pion (là aussi, on la réclame) ;
- **matériel insuffisant** : aucun camp ne peut plus mater.

::: position fen="8/8/4k3/8/8/2B5/8/4K3 w - - 0 1" eval="="
Roi et fou contre roi : impossible de mater, même avec la meilleure volonté du monde. C'est nulle. Même chose avec roi et cavalier contre roi.
:::

Pour savoir si un échange est bon, on utilise la **[[valeur-des-pieces|valeur des pièces]]** : pion **1**, cavalier **3**, fou **3**, tour **5**, dame **9**. Le roi n'a pas de valeur, car il n'a pas de prix : sans lui, plus de partie.

D'où viennent ces nombres ? De l'expérience des joueurs, et surtout du **nombre de cases** qu'une pièce contrôle : au [[centre]], un cavalier en contrôle 8, un fou 13, une tour 14, une dame 27. Ce sont des repères, pas des lois : une pièce bien placée vaut plus que son chiffre, une pièce enfermée moins.

**Comment juger un échange** : additionne ce que tu prends, retire ce que tu donnes. Donner un fou (3) pour une tour (5), c'est +2.

::: position fen="6k1/6pp/5p2/4r3/8/2B5/5PPP/6K1 w - - 0 1" fleches="c3e5" eval="="
Sur le papier, les Noirs ont une tour (5) contre un fou (3). Pourtant la position est **égale** : **Fxe5** échange le fou contre la tour, et après …fxe5, le matériel est le même des deux côtés. Donner 3 pour prendre 5 rapporte 2 points : ici, cela rétablit l'égalité.
:::

::: position fen="6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1" fleches="e1e8"
Un dernier schéma à connaître dès maintenant : le **[[mat-du-couloir|mat du couloir]]**. Les pions g7, f7, h7 enferment le roi noir sur sa [[rangée]]. **Te8** est mat.
:::

::: coup fen="6k1/6pp/5p2/4r3/8/2B5/5PPP/6K1 w - - 0 1" solution="c3e5"
À toi : rétablis l'équilibre matériel.
> Indice : un fou vaut 3, une tour vaut 5.
:::

# Exercices

::: coup fen="4r1k1/8/8/8/8/1b6/3P1P2/4K3 w - - 0 1" solution="e1f1"
Ton roi est en échec. Pare-le.
> Indice : c'est ton roi qui joue : un coup calme, sans prise ni échec.
:::

::: coup fen="6k1/5ppp/8/8/8/8/5PPP/3Rr1K1 w - - 0 1" solution="d1e1"
Ton roi est en échec et ne peut pas bouger. Pare l'échec.
> Indice : c'est ta tour qui joue, et elle prend.
:::

::: coup fen="6k1/5ppp/8/8/8/8/4BPPP/1r4K1 w - - 0 1" solution="e2f1"
Pare l'échec sans perdre de pièce.
> Indice : quelle case, entre la tour et ton roi, est protégée par ton roi ?
:::

::: coup fen="6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1" solution="e1e8"
Mat en 1.
> Indice : c'est ta tour qui joue, et elle donne échec.
:::

::: coup fen="6k1/5ppp/8/8/8/8/5PPP/3Q2K1 w - - 0 1" solution="d1d8"
Mat en 1.
> Indice : c'est ta dame qui joue, et elle donne échec.
:::

::: coup fen="2k5/7R/8/8/8/8/8/R5K1 w - - 0 1" solution="a1a8"
Mat en 1 avec les deux tours.
> Indice : la tour h7 ferme déjà la 7ᵉ rangée.
:::

::: coup fen="k7/8/1K6/8/8/8/7Q/8 w - - 0 1" solution="h2h8"
Mat en 1.
> Indice : c'est ta dame qui joue, et elle donne échec.
:::

::: coup fen="r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4" solution="h5f7"
Mat en 1. Ce schéma s'appelle le « [[mat-du-berger|mat du berger]] ».
> Indice : la case f7 n'est défendue que par le roi.
:::

::: coup fen="6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1" solution="g5f7"
Mat en 1 avec le cavalier.
> Indice : le roi noir est étouffé par ses propres pièces ([[mat-etouffe|mat étouffé]]).
:::

::: coup fen="3r2k1/8/8/8/8/8/5PPP/6K1 b - - 0 1" solution="d8d1"
Tu as les Noirs. Mat en 1.
> Indice : c'est ta tour qui joue, et elle donne échec.
:::

# Pièges

::: position fen="7k/8/6K1/8/8/8/8/5Q2 w - - 0 1" cases="h8"
Le grand piège quand on gagne : **pater** l'adversaire. Ici, la dame a mille coups, mais **Df7??** laisserait le roi noir sans coup légal et sans échec : nulle !
:::

::: position fen="7k/5Q2/6K1/8/8/8/8/8 b - - 0 1" eval="="
Voilà le résultat de Df7 : pat. Toute l'avance de la dame est perdue. Avant chaque coup, demande-toi : **l'adversaire aura-t-il encore un coup à jouer ?**
:::

::: coup fen="7k/8/6K1/8/8/8/8/5Q2 w - - 0 1" solution="f1f8"
Mate le roi noir, sans le pater.
> Indice : la dame doit donner échec.
:::

# Limites

::: position fen="8/8/4k3/8/8/2N5/8/4K3 w - - 0 1" eval="="
Le mat a ses limites : avec un roi et un seul cavalier, ou un roi et un seul fou, on ne peut **jamais** mater un roi seul. Même un roi et deux cavaliers ne peuvent pas forcer le mat. Avoir plus de matériel ne suffit pas toujours.
:::

::: qcm reponse="a" fen="8/8/4k3/8/8/2N5/8/4K3 w - - 0 1"
Que vaut cette position ?
- [a] Nulle : un cavalier seul ne peut pas mater
- [b] Gagnante pour les Blancs, qui ont une pièce de plus
- [c] Pat : les Noirs ne peuvent plus bouger
> Roi et cavalier contre roi : matériel insuffisant, la partie est nulle.
:::

# Évaluation

::: qcm reponse="b" fen="7k/5Q2/6K1/8/8/8/8/8 b - - 0 1"
Les Noirs ont le trait. Quelle est la situation ?
- [a] Échec et mat
- [b] Pat : nulle
- [c] Rien de spécial
> Le roi noir n'est pas en échec mais n'a aucun coup légal.
:::

::: qcm reponse="a" fen="4R1k1/5ppp/8/8/8/8/8/6K1 b - - 0 1"
Les Noirs ont le trait. Quelle est la situation ?
- [a] Échec et mat
- [b] Pat
- [c] Échec, mais le roi peut fuir
> Le roi est attaqué par la tour et toutes ses cases sont bloquées par ses pions.
:::

::: qcm reponse="c" fen="4k3/8/8/8/8/8/8/K3R3 b - - 0 1"
Les Noirs ont le trait. Quelle est la situation ?
- [a] Échec et mat
- [b] Pat
- [c] Échec : le roi peut fuir
> Le roi e8 est attaqué, mais d7, d8, f7 et f8 sont libres.
:::

::: qcm reponse="b"
Combien vaut une tour ?
- [a] 3
- [b] 5
- [c] 9
> Pion 1, cavalier et fou 3, tour 5, dame 9.
:::

::: qcm reponse="c"
Laquelle de ces fins n'est **pas** une nulle ?
- [a] Le pat
- [b] La triple répétition
- [c] Le mat
> Le mat termine la partie par une victoire.
:::

::: coup fen="1k6/ppp5/8/8/8/8/PPP5/1K1rR3 w - - 0 1" solution="e1d1"
Pare l'échec.
:::

::: coup fen="5k2/R7/8/8/8/8/8/1K5R w - - 0 1" solution="h1h8"
Mat en 1.
:::

::: coup fen="k7/8/1K6/8/8/8/8/2Q5 w - - 0 1" solution="c1c8"
Mat en 1 — attention au pat.
:::

# À retenir

::: position fen="6k1/5ppp/8/8/8/8/5PPP/3Rr1K1 w - - 0 1" fleches="d1e1"
**Trois façons de parer un [[echec]] : fuir, prendre, interposer.** Ici, le roi g1 ne peut pas fuir, mais la tour blanche prend la tour qui attaque : **Txe1**. Contre un cavalier, on ne peut pas interposer : il saute.
:::

::: position fen="4R1k1/5ppp/8/8/8/8/8/6K1 b - - 0 1" cases="g8" eval="#"
**[[echec-et-mat|Échec et mat]] : le roi est en échec et aucune des trois parades n'existe.** La partie s'arrête là, on ne prend jamais le roi. Ici, ses propres pions l'enferment sur sa rangée : c'est le [[mat-du-couloir|mat du couloir]].
:::

::: position fen="7k/5Q2/6K1/8/8/8/8/8 b - - 0 1" cases="h8,g8,g7,h7" eval="="
**Le [[pat]] n'est pas un mat.** Le camp au trait n'est **pas** en échec mais n'a aucun coup légal : la partie est [[nulle]], même avec une dame de moins. Avant de serrer le roi adverse, vérifie toujours qu'il lui reste un coup.
:::

::: position fen="6k1/6pp/5p2/4r3/8/2B5/5PPP/6K1 w - - 0 1" fleches="c3e5" eval="="
**La [[valeur-des-pieces|valeur des pièces]] : pion 1, cavalier 3, fou 3, tour 5, dame 9.** Pour juger un échange, additionne ce que tu prends et retire ce que tu donnes. Ici, les Noirs ont une tour (5) contre un fou (3). **Fxe5** donne 3 pour prendre 5 : après …fxe5, le matériel est le même, la position est égale.
:::

::: position fen="8/8/4k3/8/8/2B5/8/4K3 w - - 0 1" eval="="
**Les autres nulles.** Accord, triple répétition, règle des 50 coups, et matériel insuffisant : roi et fou, ou roi et cavalier, ne peuvent pas mater un roi seul.
:::

# Bonus

::: reperage mode="couleur" nombre="12"
Révision de l'échiquier : claire ou foncée, de tête.
:::

::: coup fen="6k1/5ppp/8/8/8/8/5PPP/3Q2K1 w - - 0 1" solution="d1d8"
Mat en 1.
:::

::: coup fen="k7/8/1K6/8/8/8/7Q/8 w - - 0 1" solution="h2h8"
Mat en 1.
:::

::: coup fen="r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4" solution="h5f7"
Mat en 1.
:::

::: coup fen="6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1" solution="g5f7"
Mat en 1.
:::

::: coup fen="3r2k1/8/8/8/8/8/5PPP/6K1 b - - 0 1" solution="d8d1"
Les Noirs jouent et matent en 1.
:::

::: coup fen="4r1k1/8/8/8/8/1b6/3P1P2/4K3 w - - 0 1" solution="e1f1"
Pare l'échec.
:::

::: coup fen="6k1/5ppp/8/8/8/8/4BPPP/1r4K1 w - - 0 1" solution="e2f1"
Pare l'échec en interposant une pièce.
:::

::: coup fen="6k1/6pp/5p2/4r3/8/2B5/5PPP/6K1 w - - 0 1" solution="c3e5"
Gagne du matériel.
:::

::: qcm reponse="a"
Combien vaut un fou, comparé à un cavalier ?
- [a] À peu près autant : 3 chacun
- [b] Deux fois plus
- [c] Deux fois moins
> Fou et cavalier sont les « [[piece-mineure|pièces mineures]] » : environ 3 pions chacun.
:::

::: qcm reponse="b"
Que dit la règle des 50 coups ?
- [a] Une partie ne peut pas dépasser 50 coups
- [b] 50 coups de chaque camp sans prise ni coup de pion : nulle
- [c] Après 50 coups, on compte le matériel
> Elle empêche de jouer éternellement une position où rien ne progresse.
:::

::: qcm reponse="c"
Peut-on interposer une pièce contre l'échec d'un cavalier ?
- [a] Oui, toujours
- [b] Oui, si la case est libre
- [c] Non, le cavalier saute
> Contre un cavalier, il faut fuir ou le prendre.
:::

::: qcm reponse="a"
Roi et deux cavaliers contre roi seul : que se passe-t-il ?
- [a] Le mat ne peut pas être forcé
- [b] Le mat est facile
- [c] La partie est perdue pour les deux cavaliers
> Le défenseur peut toujours éviter le mat ; on ne gagne que s'il se trompe.
:::
