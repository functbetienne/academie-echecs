# Coups animés au niveau 3

Piste A (« seulement les suites déjà racontées par le texte »), choisie et validée par l'utilisateur le 2026-12-26.

## Pourquoi

Au niveau 3, 5 positions sur 425 sont animées, contre 286 sur 480 au niveau 2. Des pièges, des sacrifices et des échanges y sont racontés en toutes lettres, et l'élève doit les imaginer sur un échiquier immobile.

## Objectif

40 passages de plus, dans 21 modules, avec les attributs `depart`, `avant` et `suite` qui existent déjà (voir `contenu/GUIDE.md`). Aucun changement de code de l'application.

- `avant` (joué tout seul) quand le texte dit que le coup vient d'être joué ;
- `suite` (« Voir la suite ») quand le texte annonce ce qui va arriver ;
- les deux quand le passage raconte l'un puis l'autre.

La liste exacte est dans `tests/contenu/coups-animes-niveau-3.test.ts`.

## Règles

- Seulement des coups que le texte cite. Seule exception : le recul du fou chassé par …h6 puis …g5 (Fh4, Fg3), que l'idée sous-entend.
- On part de la position juste avant les coups cités, sauf quand le texte cite une ouverture entière depuis le premier coup (gambit Steinitz, défense Damiano, nimzo-indienne).
- L'animation ne dévoile pas ce que le texte tait : le piège de la chaîne s'arrête à …Dxd4.
- L'arche de Noé reste fixe : le texte ne dit pas où va la dame blanche.

## Non-objectifs

Animer des plans (piste B) ou toutes les flèches (piste C). Cinq modules ne changent donc pas : fou contre cavalier, paire de fous, pion isolé, pion passé, structures types.

## Approches

- **A. Les suites déjà racontées (choix de l'utilisateur).** Rien à inventer ; quelques modules n'ont rien de nouveau.
- **B. A, plus un plan animé par module.** Il faudrait choisir et vérifier les réponses de l'adversaire et adapter le texte.
- **C. Tout ce qui a une flèche ou un coup.** Une flèche montre souvent mieux une idée qu'une pièce qui bouge.

## Limite connue

Pour 17 passages, un exercice reprend la même position et commence par le même coup. Le texte donnait déjà ce coup.
