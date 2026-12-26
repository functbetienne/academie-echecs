# « Joue ce plan » : conception

**But :** mener un plan pendant dix coups, face à un adversaire qui répond.

- Après une position de « Que jouerais-tu ? », un bouton « Joue ce plan » ouvre la fenêtre de partie sur la même position, avec un objectif visible et un compteur de coups. Pas de reprise de coup ; « Recommencer » est toujours possible.
- **Deux jugements séparés.** L'objectif se vérifie sur l'échiquier (`src/plans/theme.ts`) : colonne sans pion à soi, pion passé, pièce présente sur une case après le dixième coup, ou pièce installée qui survit à la réponse. La position est « saine » si elle a perdu un pion d'évaluation au plus depuis le départ (Stockfish, profondeur 12 ; évaluations bornées à ±10 pions).
- La partie s'arrête dès que l'objectif est atteint et que l'adversaire a répondu ; « tenir » dure toujours dix coups.
- **Rien n'est conservé** : ni format de sauvegarde modifié, ni entrée en Révision.

**20 positions sur 26** ont un objectif. Chacun a été atteint dans au moins 3 parties simulées sur 4, l'adversaire jouant des coups proches du meilleur, et aucun n'est atteint dès le premier coup d'un des plans proposés (face à la meilleure réponse).

**Six positions n'en ont pas :** roi au milieu (il suffit de roquer), prophylaxie (le but est qu'il ne se passe rien) et initiative n'ont pas de but honnête à mesurer ; pions pendants, échanges et conversion dépendaient trop de l'adversaire dans les simulations.

**Limites :** un objectif simple ne mesure pas toute la qualité d'un plan ; certains thèmes (initiative, prophylaxie) n'ont pas de but vérifiable aussi simplement ; il faut d'abord répondre à la position pour voir le bouton.
