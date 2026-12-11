# Apparence de l'échiquier — design (approuvé le 2026-12-11)

## Intention

Choisir le damier et les pièces qui plaisent à l'œil, pour tous les échiquiers de l'application.

## Approches

1. **Retenue** : sans téléchargement. Damiers dessinés par l'application ; pièces cburnett recolorées.
2. Écartée par l'utilisateur : jeux de pièces téléchargés depuis Lichess.

## Règles

- **Page « 🎨 Apparence »** depuis le parcours, avec un aperçu (une Italienne avec une flèche et une case surlignée).
- **Damiers** : brun classique (par défaut), vert tournoi, bleu, gris ardoise, sable ; matières bois clair, noyer et marbre, dont la texture est générée en SVG (`feTurbulence`). Les coordonnées prennent les couleurs du damier.
- **Pièces** : classique, ivoire et ébène, bois (buis et palissandre, en dégradé) — les SVG de chessground.cburnett.css recolorés.
- **Application** : une feuille de style unique (`#apparence-echiquier`), injectée au démarrage et à chaque choix ; le damier uni de l'entraînement « claire ou foncée » reste prioritaire.
- **Mémoire** : `localStorage` (`academie-apparence`), propre à chaque navigateur.
