# Niveau 2 — Les ouvertures, exercice « ligne » et histogramme du temps

Approuvé par l'utilisateur le 2026-12-07 (« Oui, vas-y »).

## Pourquoi

L'utilisateur a terminé le niveau 1 et vise un très bon niveau de club sur plusieurs années. Le niveau 2 doit être **long et profond** : les principes, puis l'étude de nombreuses ouvertures répandues (« s'il doit y avoir 20 modules, ce n'est pas grave »). Suivre son temps d'étude jour après jour est encourageant ; ça doit rester léger en code.

## 1. Histogramme du temps d'étude

- Les données existent déjà (`tempsParJour`, temps actif seulement). Seule manque la vue.
- Page Parcours, sous les statistiques : une barre par jour sur les **30 derniers jours**, une ligne pointillée à **1 h** (objectif du projet), le survol d'une barre donne la date et la durée.
- En dessous : **7 derniers jours**, **depuis le début**, **record** (meilleure journée).
- CSS pur, aucune bibliothèque. Fonctions pures testées dans `src/progression/temps.ts`.

## 2. Exercice « ligne » d'ouverture

- Un exercice `::: coup` sait déjà enchaîner plusieurs coups (l'app joue les coups pairs). On ajoute `moteur="ouverture"`.
- **Vérification Stockfish** : chaque coup de l'élève doit être **sain**, à **0,60 pion** au plus du meilleur coup ; pas d'exigence de coup unique (en ouverture, plusieurs coups sont bons). Les coups de l'adversaire ne sont pas vérifiés (un piège montre justement un mauvais coup).
- **Dans l'app** : un coup hors de la ligne reçoit « Ce n'est pas la ligne étudiée. Réessaie. » au lieu de « Ce n'est pas le coup attendu. ».
- Le Rappel reprend ces exercices comme les autres.

## 3. Niveau en construction

- Le niveau 2 est livré par parties. Tant qu'il n'est pas complet, `niveau.yaml` porte `enConstruction: true` et le niveau n'a **pas d'examen** (un examen partiel validerait tout le niveau d'un coup).
- Sur la carte : à la place du bouton d'examen, « Niveau en construction : la suite arrive. » ; « Continuer » s'arrête après le dernier module disponible.

## 4. Programme du niveau 2 (environ 32 modules, livrés par parties)

- **A — Les principes** : le centre ; le développement et les temps ; les pions dans l'ouverture ; cavaliers et fous ; dame et tours ; le roi, le roque et f7.
- **B — Ouvertures ouvertes (1.e4 e5)** : Italienne ; Deux cavaliers ; Espagnole ; Écossaise ; Gambit du roi ; Viennoise ; Petrov et Philidor.
- **C — Semi-ouvertes** : Sicilienne ; Française ; Caro-Kann ; Scandinave ; Pirc et Moderne ; Alekhine.
- **D — Fermées (1.d4 d5)** : Gambit dame refusé ; Gambit dame accepté ; Slave ; Système de Londres.
- **E — Indiennes** : Nimzo-indienne ; Est-indienne ; Grünfeld ; Hollandaise ; Benoni.
- **F — Flanc** : Anglaise ; Réti.
- **G — Répertoire** : choisir et réviser ses ouvertures ; les pièges célèbres. Puis l'examen de passage.

Chaque module suit les sept étapes et le guide (`contenu/GUIDE.md`) : Histoire épique, Théorie et Démonstration claires et imagées. Un module d'ouverture : idées, structure de pions et plans des deux camps ; ligne principale sur 8 à 12 coups, chaque coup expliqué ; pièges tendus et évités ; exercices « ligne ». Compréhension d'abord : la théorie plus profonde revient au niveau 3.

## Hors champ

- Pas de base de parties ni de livre d'ouvertures embarqué.
- Pas de commentaire coup par coup dans l'exercice « ligne » (la Démonstration explique).

## Approches écartées

- Bloc `::: ligne` séparé : doublonnerait `::: coup`, qui gère déjà les suites.
- Examen provisoire pour la partie A : il validerait tout le niveau d'un coup.
