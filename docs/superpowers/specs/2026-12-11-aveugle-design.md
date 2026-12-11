# Jouer à l'aveugle — design (approuvé le 2026-12-11)

## Intention

Apprendre à voir la position dans sa tête : c'est ce qui permet de calculer plusieurs coups à l'avance.

## Approches

1. Partie à l'aveugle seule, à trois degrés.
2. **Retenue** : la même chose, précédée d'un échauffement de visualisation (questions générées).

## Règles

- **Page « 🙈 À l'aveugle »**, ouverte depuis le parcours, avec deux parties : Échauffement et Partie.
- **Échauffement** : séries de 10 questions à choix, générées :
  - « Après 1.e4 e5 2.Cf3…, qu'y a-t-il en c6 ? » — suites prises dans les lignes d'ouverture du catalogue (vérifiées par Stockfish), coupées à 4–10 demi-coups ;
  - « Un cavalier en b1 : en combien de coups au minimum atteint-il e5 ? » ;
  - « c1 et h6 sont-elles sur la même diagonale ? ».
  Score et record mémorisés (localStorage). Les questions sont lues si la voix est active.
- **Partie contre Stockfish**, niveau au choix (même réglage que « Continuer contre Stockfish »), camp au choix, trois degrés :
  1. **Pièces cachées** : échiquier vide cliquable (case de départ, puis d'arrivée ; un clic sur une autre de ses pièces change de pièce ; un clic sur une case sans pièce à soi est signalé ; promotion en dame) ;
  2. **Texte seul** : on tape ses coups (`Cf3`, `exd5`, `O-O`, `cavalier f3`, `e2e4`…) ; la liste des coups reste visible ;
  3. **Voix seule** : la liste est masquée ; les coups de Stockfish sont annoncés à voix haute (et écrits seulement pour le dernier si la voix n'est pas disponible), « Répéter le dernier coup ».
- **Coup refusé** : explication (« Aucun cavalier ne peut aller en d5 », « Deux tours peuvent aller en d1 : précise, par exemple Tad1 ») ; la partie continue.
- **Aides** comptées : « Voir l'échiquier 5 secondes », « Où sont mes pièces ? ».
- **Fin** : l'échiquier réapparaît avec la partie ; résumé (coups joués, aides, coups refusés).

## Structure

- `src/aveugle/saisie.ts` : lecture d'un coup tapé en français.
- `src/aveugle/visualisation.ts` : génération des questions (hasard injecté pour les tests).
- `src/aveugle/vue-aveugle.ts` : la page.
