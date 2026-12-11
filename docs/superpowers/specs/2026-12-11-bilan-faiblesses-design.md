# Bilan des faiblesses — design (approuvé le 2026-12-11)

## Intention

Dire à l'élève *quoi* travailler, pas seulement *où* : réussite par thème tactique, par module et par type d'exercice, avec un entraînement ciblé en un clic.

## Approches

1. Bilan par module et par type d'exercice seulement (données déjà présentes).
2. **Retenue** : la même chose, plus des thèmes tactiques détectés automatiquement à la construction du catalogue.

## Règles

- **Thèmes** (`src/contenu/themes.ts`, appliqué par `scripts/contenu/analyser.ts`) : mat, fourchette, clouage (sur le roi, la dame, ou d'une pièce mineure sur une tour), attaque à la découverte, promotion, gain de matériel, attaque d'une pièce plus forte, finale, ligne d'ouverture, autre. Détection prudente ; un mat efface fourchette, clouage et découverte, qui n'en sont que le moyen. Les QCM n'ont pas de thème.
- **Bilan** (`src/bilan/bilan.ts`) : exercices faits, réussis au dernier essai, acquis (palier 3 et plus) ; thèmes les plus fragiles d'abord (hors ouverture et autre) ; 5 modules fragiles (le plus de ratés, puis la plus forte proportion) ; réussite par type.
- **Retravailler / S'entraîner** : série de 10 — ratés, puis réussites fragiles (palier 1 ou 2), puis jamais faits, puis le reste. Un thème pioche dans tous les modules déjà ouverts.
- **Accès** : bouton « 📊 Bilan » sur le parcours dès qu'un exercice a été fait. Routes `#/bilan`, `#/retravail/module/<id>`, `#/retravail/theme/<thème>`.
