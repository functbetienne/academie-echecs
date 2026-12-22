# Répétitions dans Mon répertoire — design court

## Intention
Enchaîner les lignes d'ouverture sans revenir aux réglages, pour les graver par la répétition. Idée d'Étienne : « un endroit où faire les différentes ouvertures en boucle, la répétition est un excellent outil d'apprentissage ».

## Ce qui est décidé (approuvé le 2026-12-23)
- Troisième exercice de Mon répertoire, « Répétitions », à côté de « Réciter la ligne » et « Surprise ! ».
- Trois séries au choix :
  - **Toutes** : chaque ouverture ouverte passe une fois, dans l'ordre de `ouverturesProposees` (★ puis à revoir). Une ligne ratée (au moins une faute) revient en fin de série, jusqu'à ce qu'elle passe sans faute.
  - **Mes ★** : pareil, limité aux ouvertures marquées. Indisponible (option désactivée, avec explication) s'il n'y a aucune ★.
  - **Une seule** : l'ouverture choisie dans le menu, en boucle, jusqu'à trois récitations sans faute d'affilée ; une faute remet le compteur à zéro.
- Chaque ligne se récite exactement comme dans « Réciter » (réessaie, indice, solution ; écart jouable signalé).
- **Répétition espacée** : seule la première récitation de chaque ouverture dans une série compte (`surExercice`). Les passages suivants ne changent pas l'échéance.
- Enchaînement automatique après une courte pause (environ 1,5 s, le temps de lire le résultat).
- En haut : l'avancement (« 4 sur 9 » ; « ✓✓○ » pour Une seule) et un bouton « Arrêter ».
- À la fin (ou sur Arrêter) : un bilan — lignes réussies du premier coup, lignes qui ont demandé plusieurs passages (avec le nombre).
- La slide « Les outils » de la présentation mentionne Répétitions dans la ligne « Mon répertoire ».

## Approches envisagées
1. **Logique de série pure + réutilisation de la récitation existante (retenue)** : un module `repetitions.ts` sans DOM (file d'attente, compteur, bilan, qui compte pour l'espacement), testé ; la vue factorise la boucle de récitation actuelle en une fonction réutilisée par Réciter et par Répétitions.
2. Page séparée `#/repetitions` : plus isolée, mais duplique l'échiquier et les réglages ; écartée.
3. Simple bouton « Ligne suivante » après Réciter : moins de code, mais pas de série ni de bilan ; ne répond pas à l'idée.

## Hors périmètre
- Plusieurs lignes par ouverture (le catalogue n'en a qu'une).
- Mémoriser une série interrompue entre deux visites.

## Laissé au constructeur
Libellés exacts du bilan, mise en page de l'avancement, durée exacte de la pause.
