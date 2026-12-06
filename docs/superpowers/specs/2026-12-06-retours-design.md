# Retours depuis l'interface — design

## Intention

L'élève (l'utilisateur) signale directement dans l'app tout ce qui peut améliorer son expérience : une explication trop légère, un exercice ambigu, un bug, une gêne d'affichage, une idée. Chaque retour est enregistré avec son contexte exact dans un compte rendu. Quand il écrit à Claude « compte rendu disponible », Claude lit les retours non traités, fait les ajustements et rend compte de ce qu'il a changé.

## Objectifs

- Signaler en deux clics, sans quitter la page ni décrire où l'on est.
- Un compte rendu lisible par l'utilisateur et par Claude : `sauvegarde/retours.md`.
- Un cycle de traitement clair : chaque retour est « à traiter » puis « traité » avec ce qui a été fait.

## Non-objectifs

- Aucun envoi hors de l'ordinateur ; pas de compte, pas de service externe.
- Pas de capture d'écran (Claude reproduit l'écran à partir de la route et de la taille de fenêtre).
- Pas de correction automatique : rien ne change tant que l'utilisateur n'a pas dit « compte rendu disponible ».

## Anti-objectifs

- Un formulaire long ou des catégories obligatoires : un seul champ de texte libre.
- Un retour perdu parce que le serveur était arrêté.

## Approches considérées

- **A. Bouton général + bouton par passage, fichier Markdown écrit par le serveur local (choisie).** Le serveur `serveur.py` écrit déjà dans `sauvegarde/` ; une route de plus suffit.
- B. Retours gardés dans le navigateur et exportés à la main : un geste de plus à chaque fois, écartée.
- C. Retours mêlés à `progression.json` : mélange deux usages et complique la fusion, écartée.

## Décisions de l'utilisateur

- Retours de toute sorte (contenu, exercices, interface, bugs, idées).
- Un bouton par passage **et** un bouton général sur chaque page.
- Déclencheur du traitement : la phrase « compte rendu disponible ».

## Le comment

### Dans l'app

- **Bouton général** « Signaler » toujours visible (coin de l'écran) sur toutes les vues : carte, leçon, examen, bonus, rappel, bibliothèque ouverte ou non.
- **Bouton par passage** : petite icône discrète sur chaque paragraphe-position et chaque exercice des vues de leçon ; il pré-remplit le contexte du bloc.
- **Fenêtre de retour** : un champ de texte, « Envoyer », « Annuler ». Échap ferme. Confirmation brève « Merci, c'est noté ». Les raccourcis clavier de l'app (D pour la bibliothèque…) sont ignorés pendant la saisie.
- **Contexte ajouté automatiquement** : date, route (`#/…`), titres du niveau, module et étape, identifiant du bloc et son extrait de texte (s'il y en a un), FEN du bloc et FEN actuellement sur l'échiquier, état de l'exercice (non résolu, réussi, raté), taille de la fenêtre.
- **Hors ligne** : si l'envoi échoue, le retour est gardé dans le navigateur et renvoyé au prochain chargement ou au prochain envoi réussi ; jamais perdu, jamais envoyé deux fois (identifiant unique par retour).

### Côté serveur

- `POST /api/retours` (JSON) : valide la forme, puis **ajoute** une section à `sauvegarde/retours.md` (création si absent), en écriture atomique. Taille du texte bornée (ex. 5 000 caractères). Un identifiant déjà présent n'est pas réécrit.
- Format d'une section :

  ```markdown
  ## R-20261206-153012-ab12 — à traiter
  - Date : 2026-12-06 15:30
  - Où : Niveau 1 › Le cavalier › Théorie (`#/module/n1-cavalier/theorie`)
  - Bloc : n1-cavalier/theorie/3 — « Il aime les avant-postes… »
  - Position du bloc : `<fen>` · Échiquier : `<fen>`
  - Fenêtre : 1280×800

  > Texte de l'utilisateur
  ```

### Traitement par Claude (« compte rendu disponible »)

1. Lire les sections « à traiter » de `sauvegarde/retours.md`.
2. Les regrouper, corriger (contenu vérifié par Stockfish et relu, code en TDD), lancer tests et build.
3. Passer chaque section à « traité » avec une ligne « Fait : … » (ou « Pas changé : raison »), puis résumer à l'utilisateur ce qui a changé. Les questions éventuelles à l'utilisateur sont en gras, à la fin.
4. Une mémoire Claude garde la signification de la phrase « compte rendu disponible » pour les conversations futures.

## Laissé au constructeur

- Le style exact des boutons et de la fenêtre (dans celui de l'app).
- Le libellé exact des textes de l'interface.
