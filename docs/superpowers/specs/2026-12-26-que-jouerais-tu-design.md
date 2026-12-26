# Que jouerais-tu ? — design court

Choisi par l'utilisateur le 2026-12-26 (« Oui, vas-y »).

## Intention
Au niveau 3, la consigne nomme l'idée du coup. L'élève apprend à exécuter un plan, rarement à le trouver. Ici, aucun indice de thème : il choisit un plan, puis joue le coup qui le lance.

## Ce qui est décidé
- Entrée « Que jouerais-tu ? » dans « Pratiquer », ouverte à tous. Série de 5 positions mélangées ; le module d'origine reste caché jusqu'à la réponse.
- Trois plans par position : « bon », « jouable » (accepté aussi) ou « non ». Le verdict vient après le coup.
  - Le coup lance un plan bon ou jouable : réussi.
  - Le coup est sain (0,60 pion au plus) mais sert une autre idée : nouvel essai, sans pénalité.
  - Le coup coûte plus de 0,60 pion, ou le plan ne convient pas : nouvel essai, position à revoir.
- D'abord les positions jamais faites (modules terminés en premier), puis les ratées, puis les plus proches de leur échéance.
- Réussites et échecs entrent dans la Révision, avec les paliers existants. Le format de sauvegarde ne change pas.
- Positions nouvelles, une par module du niveau 3. Essai avec 5 positions, puis les 21 autres après l'accord de l'utilisateur (26 en tout, le 2026-12-26).

## Vérification
Stockfish évalue tous les coups légaux (profondeur 16), à la construction. Un plan bon ou jouable : chaque coup à 0,60 pion au plus du meilleur ; au moins un coup du bon plan à 0,30 au plus. Un plan « non » : chaque coup cité coûte plus de 0,60. Un plan valable ne peut donc pas être refusé par erreur de jugement.

## Approches
1. Retirer les consignes des exercices actuels : rapide, mais les positions sont déjà vues et un coup sain peut ne suivre aucun plan.
2. **Choisir un plan, puis un coup (retenue).**
3. Juger, planifier, puis jouer : plus complet, mais long.

## Hors périmètre
Leçons, évaluations, examens, déverrouillage, analyse des parties. Les trois défauts relevés le même jour (chiffres des rangées, solution en UCI, erreurs d'examen) sont un chantier à part.
