# « Joue ce plan » : conception

**But :** mener un plan pendant dix coups, face à un adversaire qui répond.

- Après une position de « Que jouerais-tu ? », un bouton « Joue ce plan » ouvre la fenêtre de partie sur la même position, avec un objectif visible et un compteur de coups. Pas de reprise de coup ; « Recommencer » est toujours possible.
- **Deux jugements séparés.** L'objectif se vérifie sur l'échiquier (`src/plans/theme.ts`) : colonne sans pion à soi, pion passé, ou case tenue par une pièce après le dixième coup. La position est « saine » si elle a perdu un pion d'évaluation au plus depuis le départ (Stockfish, profondeur 12 ; évaluations bornées à ±10 pions).
- La partie s'arrête dès que l'objectif est atteint et que l'adversaire a répondu ; « tenir » dure toujours dix coups.
- **Rien n'est conservé** : ni format de sauvegarde modifié, ni entrée en Révision.

**Essai : 5 positions** (attaque de minorité, roques opposés, pion isolé, majorité, pion passé). Chacun de ces buts a été atteint dans au moins 3 parties simulées sur 4, l'adversaire jouant des coups proches du meilleur. Les autres positions attendent l'avis de l'utilisateur.

**Limites :** un objectif simple ne mesure pas toute la qualité d'un plan ; certains thèmes (initiative, prophylaxie) n'ont pas de but vérifiable aussi simplement ; il faut d'abord répondre à la position pour voir le bouton.
