# Accueil et pages de niveau

Piste A (« une page par niveau ») et accueil en deux colonnes, choisis par l'utilisateur le 2026-12-25 sur maquettes (`.superpowers/maquettes/accueil/`). Design à valider.

## Pourquoi

L'accueil affiche les 69 modules avec toutes leurs étapes : 12 écrans de haut et 653 boutons en 1280×800. Les modules validés prennent autant de place que ceux à faire, et les sept outils se ressemblent. D'autres niveaux vont s'ajouter (les finales, puis au moins un niveau après).

## Objectifs

- En arrivant, l'élève voit sans chercher quoi continuer, où il en est et quoi pratiquer.
- L'accueil reste sous 2 écrans en 1280×800, quel que soit le nombre de niveaux (jusqu'à 7).
- Chaque niveau a sa page, où chaque module tient sur une ligne et s'ouvre au clic.

## Non-objectifs

Nouveau contenu, sauvegarde, règles de déverrouillage, examens, présentation d'accueil, version mobile, contenu des niveaux 4 et suivants. Les pages des outils ne changent pas, sauf le nom de leur bouton de retour.

## Anti-objectifs (échec même si « ça marche »)

- Rendre une fonction actuelle introuvable : étapes, examen, Rappel, Exercices +, Répertoire, test de positionnement.
- Perdre sa place : en quittant une leçon, l'élève doit retrouver son module, ouvert.
- Annoncer des niveaux qui n'existent pas encore.

## Approches

- **A. Une page par niveau (choix de l'utilisateur).** Reste court quel que soit le nombre de niveaux ; un clic de plus pour un module précis.
- **B. Tout sur l'accueil, replié.** Plus rapide à faire, mais redevient long dès qu'on ouvre un grand niveau.
- **C. Accueil et page Parcours séparés.** Accueil le plus simple, mais le chemin disparaît et la page Parcours reste longue.

## L'accueil (`#/`)

**En-tête** inchangé : titre, devise, état de la sauvegarde. Un message éventuel s'affiche dessous.

**Colonne gauche**
1. Le bouton « Continuer », ou « Commencer » si aucune étape n'est validée. Même destination qu'aujourd'hui.
2. En ligne, tant qu'il n'est pas fait : « 🎯 Test de positionnement », juste dessous.
3. « Le parcours » : une carte par niveau. Elle montre le numéro, le titre et l'état :
   - « ✓ Terminé » si le niveau est validé, avec le nombre de modules ;
   - « En cours » si au moins une étape est validée, avec « 13 modules sur 32 » et une jauge des étapes ;
   - « À découvrir » sinon, avec le nombre de modules.

   La carte du niveau où mène « Continuer » est soulignée. Un clic ouvre la page du niveau.

**Colonne droite**
1. « Pratiquer » : la Révision, mise en avant avec le nombre d'exercices à reprendre ; sinon « Prochaine révision demain », ou rien si rien n'est prévu. Puis Jouer une partie (ou Reprendre la partie), Mon répertoire (si des ouvertures sont proposées ; le nombre à revoir ne compte que les ★ ou les ouvertures déjà récitées), Entraînement aux cases et À l'aveugle, avec une courte description.
2. « Ton étude », dès qu'il y a du temps d'étude : temps du jour, jours de suite, étapes validées, graphique des 30 jours. Le Bilan suit, dès qu'un exercice a été fait.

**Pied** : Apparence, Présentation, Licences, Mentions légales, et le rappel de la touche D.

Sous 900 px de large, la colonne droite passe sous la gauche.

## La page d'un niveau (`#/niveau/<numéro>`)

- Retour « ← Accueil », titre, « 13 modules sur 32 », et « dans l'ordre que tu veux » pour les niveaux en ordre libre.
- « Continuer ce niveau » (ou « Commencer ce niveau ») mène à la première étape non validée du niveau, puis à l'examen quand tous les modules sont validés. Absent si le niveau est validé.
- Le conseil aux débutants, aujourd'hui avant le niveau 2, passe en haut des pages des niveaux 2 et suivants, avec la même condition.
- Les modules sont réunis en groupes titrés quand le niveau en définit, sinon en une seule liste.
- Une ligne par module : ✓ s'il est validé, 🔒 s'il est verrouillé, titre, ★ s'il est au répertoire, avancement « 4 sur 7 » s'il est commencé. Ouverte, elle montre les étapes, puis Répertoire, Rappel et Exercices +, aux mêmes conditions qu'aujourd'hui.
- Un module est ouvert à l'arrivée : celui qu'on vient de quitter, sinon le prochain à faire dans ce niveau.
- L'examen est en bas de page. Un niveau en construction garde son message actuel.
- Un numéro inconnu ramène à l'accueil.

## Les groupes

Ils sont définis dans `niveau.yaml` et repris des programmes déjà validés (specs des niveaux 2 et 3). La construction du contenu échoue si un module manque, est en double ou n'existe pas.

- **Niveau 2 :** Les principes · Ouvertures ouvertes · Semi-ouvertes · Fermées · Indiennes · Flanc · Répertoire et pièges.
- **Niveau 3 :** Évaluer et planifier · Les pièces · Les structures de pions · Les plans.
- **Niveaux 0 et 1 :** pas de groupes (5 et 6 modules).

« Continuer » suit toujours l'ordre actuel des modules. « Choisir son répertoire » s'affiche donc dans le dernier groupe alors que « Continuer » le propose plus tôt : c'est voulu.

## Revenir en arrière

- Quitter une étape, un examen, un Rappel ou des Exercices + ramène à la page du niveau, le module ouvert et à l'écran. Le bouton s'appelle « ← Niveau 2 ».
- Quitter un outil ramène à l'accueil. Le bouton s'appelle « ← Accueil » au lieu de « ← Parcours ».
- Les anciennes adresses (`#/module/…`, `#/examen/…`) continuent de marcher.
- Dans les retours des testeurs, l'accueil s'appelle « Accueil » et la page d'un niveau « Niveau 2 ».

## Contraintes

Français, tutoiement, « dame », apostrophe ’, thèmes clair et sombre, clavier, lecteurs d'écran, 1024×768 et 1280×800. Aucune dépendance nouvelle. Le nombre de niveaux n'est jamais écrit en dur.

## Mes choix, à corriger si besoin

- En fin de leçon, « Continuer » reste dans le niveau commencé tant qu'il y reste quelque chose à faire, puis suit le parcours.
- « Ton étude » apparaît après une minute d'étude.
- Les niveaux à venir ne sont pas affichés tant qu'ils n'existent pas.
- « 231 étapes sur 480 » quitte le haut de page pour « Ton étude ».
- Apparence passe en pied de page.
- Le test de positionnement reste sous « Commencer » pour les nouveaux testeurs.
