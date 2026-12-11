# Mon répertoire contre le moteur — design (approuvé le 2026-12-11)

## Intention

Jouer ses ouvertures de mémoire, et savoir quoi faire quand l'adversaire en sort.

## Règles

- **Page « ★ Mon répertoire »** depuis le parcours, avec le nombre d'ouvertures à revoir (celles marquées ★ s'il y en a, sinon toutes celles déjà ouvertes).
- **Choix** : les ouvertures de répertoire ouvertes, les ★ d'abord, puis jamais récitées, puis dues, puis les autres.
- **Réciter la ligne** : l'application joue les coups adverses de la ligne de référence. Un coup différent est évalué par Stockfish (profondeur 10) : s'il ne perd pas plus de 60 centipions par rapport au coup du cours, il est « jouable » et la ligne reprend avec le coup du cours ; sinon il est annulé (indice au 2ᵉ essai, solution au 3ᵉ) et compte comme une faute. Sans faute, l'exercice `repertoire/<module>` monte d'un palier de répétition espacée ; avec faute, il revient au palier 0.
- **Surprise !** : l'adversaire quitte la ligne à un de ses coups tiré au hasard (jamais son premier), avec le meilleur coup hors ligne au niveau « Fort » (`searchmoves`). L'élève continue contre Stockfish au niveau choisi jusqu'à son 15ᵉ coup ; Stockfish évalue alors chaque coup de l'élève, donne un verdict (net avantage, léger avantage, équilibre, un peu moins bien, en difficulté) et le coup qui a coûté le plus (au moins un demi-pion).
- **Moteur** : `evaluer(fen, profondeur)` et `choisir(…, parmi)` ajoutés à l'adversaire du navigateur.

## Laissé de côté

Les variantes multiples (une seule ligne par ouverture).
