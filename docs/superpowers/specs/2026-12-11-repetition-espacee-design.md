# Répétition espacée — design (approuvé le 2026-12-11)

## Intention

Les exercices déjà faits reviennent au bon moment : souvent quand on les rate, de plus en plus rarement quand on les réussit.

## Règles

- **Paliers** : 0 (à revoir tout de suite), 1 (3 jours), 2 (1 semaine), 3 (3 semaines), 4 (2 mois), 5 (5 mois, palier maximum).
- **Réussite** (du premier coup, sans indice) : un nouvel exercice part au palier 1. Un exercice arrivé à échéance monte d'un palier. Une réussite avant l'échéance ne change rien, pour qu'on ne puisse pas bachoter les paliers.
- **Échec** : retour au palier 0, quel que soit le moment.
- **Ordre de la Révision** : les ratés (du plus ancien au plus récent), puis les exercices arrivés à échéance (les plus en retard d'abord), par séries de 10.
- **Parcours** : « ↻ Révision (N à reprendre) », ou « Prochaine révision demain / dans N jours » quand rien n'est dû.
- **Anciennes progressions** : un résultat sans palier vaut le palier 1 s'il était réussi, 0 s'il était raté, à partir de la date du dernier essai.

## Structure

- `src/progression/paliers.ts` : intervalles, `palierDe`, `echeance`, `apresEssai`.
- `enregistrerExercice` (`verrou.ts`) applique `apresEssai`.
- `src/revision/revision.ts` : ordre et nombre des exercices dus, et `prochaineRevision`.
- Le palier est stocké dans `ResultatExercice.palier` ; la fusion serveur/navigateur garde le résultat le plus récent, palier compris.
