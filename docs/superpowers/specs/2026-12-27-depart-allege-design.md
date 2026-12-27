# Un départ plus léger : trois portes et un test court

*Date : 2026-12-27 · Statut : validée par l'utilisateur ; construite sur la branche `depart-allege`*

## Pourquoi

Le 27 décembre, aucun compte du site n'avait terminé le test, validé une étape ou enregistré un exercice. Deux comptes semblent partis juste après la présentation, là où s'ouvre le test. Échantillon minuscule : c'est un indice, pas une preuve. Avant de jouer, il fallait passer cinq écrans, puis un test de 14 à 38 questions, perdu si on s'arrêtait.

## Objectifs

- Jouer, ou commencer une leçon, un clic après avoir choisi son pseudo.
- Un test de 2 à 15 questions, qui s'arrête dès que le résultat est acquis et reprend où on l'a laissé.
- Savoir quelle porte chacun a choisie et où il s'est arrêté.

## Non-objectifs

Mesurer l'audience ou les visiteurs sans compte, version mobile, changer les leçons.

## Anti-objectifs

- Enfermer quelqu'un dans son choix : tous les niveaux restent ouverts, et les portes restent accessibles.
- Montrer les portes à quelqu'un qui a déjà commencé.
- Perdre une progression existante.

## Approches

| Approche | Avantage | Limite | Retenue |
|---|---|---|---|
| **Trois portes, puis test court pour ceux qui jouent** | On joue presque tout de suite | On se fie à ce que chacun dit de lui | **oui** |
| Raccourcir seulement le test | Moins de travail | Cinq écrans et un test avant de jouer | non |
| Supprimer le test | Le plus simple | Un bon joueur cherche seul son niveau | non |

## Les écrans

1. **Les portes** (`#/bienvenue`), à la place de la présentation automatique, pour qui n'a encore rien fait :
   - « Je découvre les échecs » : première leçon du niveau 0 ;
   - « Je connais les règles » : première leçon du niveau 1 ;
   - « Je joue déjà » : le test court ;
   - plus discrets : « Voir la présentation » et « Aller à l'accueil ».
2. **Le test court** (`#/positionnement`) : 5 questions au plus par niveau, tirées de l'examen, à partir du niveau 1. Quatre bonnes réponses et le niveau est réussi ; deux erreurs et le test s'arrête. Réussir le niveau 1 valide aussi le niveau 0. Rater le niveau 1 fait commencer au niveau 1.
3. **Le résultat** : le niveau de départ et un bouton vers la première leçon.
4. **L'accueil** : « Reprendre le test · niveau 1, question 4 » tant qu'il n'est pas fini. « Continuer » suit la porte choisie : d'abord ce niveau et les suivants, puis ceux d'avant.
5. **« Jouer »** : tant que la force de Stockfish n'a jamais été choisie et qu'aucune partie n'a été jouée, un bouton propose de la régler avec les 6 positions qui étaient dans le test (`#/reglage`). Facultatif.

## Règles

- La progression gagne un champ facultatif `depart` : date, porte, et test en cours (niveau, questions tirées, réponses). La copie la plus récente l'emporte à la fusion, dans `fusion.ts` comme dans `serveur.py`.
- Des questions qui n'existent plus après une mise à jour : le niveau en cours du test est tiré de nouveau.
- Le rappel automatique ne s'ouvre que si l'élève a validé au moins une étape du module précédent. Sinon, « Je connais les règles » commencerait par le rappel d'une leçon jamais lue. Le rappel reste ouvert à la main.
- `npm run testeurs` montre la porte choisie et la question atteinte. La page de confidentialité le dit.

## Décisions prises en construisant

- Les portes existent aussi dans la version locale : un seul chemin à entretenir.
- La présentation n'est plus montrée d'office. `presentationVue` n'est plus écrit, mais reste conservé dans les anciennes progressions.
- Cinq questions donnent un résultat moins fiable que huit. C'est accepté : on peut toujours changer de niveau.
