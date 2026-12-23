# Coups animés dans les passages — conception courte

**Origine :** retour R-20261223-220418-zzrs (piège de l'Éléphant). L'utilisateur veut voir l'échiquier jouer lentement les coups cités, pour suivre l'ouverture et la leçon. Il a validé l'animation automatique avec « Voir la suite ».

## Intention

Quand un passage cite une suite de coups (« après 4.Fg5 Cbd7 5.cxd5 exd5, les Blancs jouent 6.Cxd5?? »), l'échiquier ne saute plus directement à la position finale : il la *joue*, coup par coup, à une vitesse qu'on peut suivre. Les coups qui viennent après la position (« 6…Cxd5! 7.Fxd8 Fb4+! ») se jouent sur demande.

- **Objectif :** comprendre une ouverture en la voyant se construire. Cela touche environ 250 passages, presque tous au niveau 2.
- **Non-objectifs :** pas d'arbre de variantes, pas de commentaire coup par coup (c'est le rôle des blocs `::: ligne`), pas de son.
- **Anti-objectifs :**
  - une animation qui empêche de lire ou de cliquer ailleurs ;
  - une position finale différente de celle vérifiée par Stockfish ;
  - des coups inventés qui ne figurent pas dans le texte.

## Approches envisagées

1. **Coups décrits dans le bloc position (retenue).** Trois attributs facultatifs sur `::: position` : `depart`, `avant` et `suite`.
   - La FEN reste la position vérifiée. Les flèches, les cases et l'évaluation s'appliquent toujours à elle.
   - L'analyseur vérifie que les coups sont légaux et que `avant` aboutit bien à la FEN.
2. **Lecture des coups dans le texte, au moment de l'affichage.** Aucun fichier à modifier, mais c'est fragile : « le pion e5 » ressemble à un coup, et la position de départ est inconnue. Écartée.
3. **Transformer les passages en blocs `::: ligne`.** Cela casserait la prose et imposerait un commentaire par coup. Écartée.

## Format

```
::: position fen="…" depart="…" avant="d1d5 …" suite="f6d5 g5d8 …" cases="d5,f6"
```

- `depart` (facultatif) : la FEN d'où partent les coups `avant`. Par défaut, c'est la position initiale.
- `avant` (facultatif) : les coups en UCI qui mènent de `depart` à `fen`.
  - Le dernier coup doit aboutir exactement à `fen`. La comparaison porte sur le placement, le trait et les roques.
  - Sinon, l'analyseur lève une erreur.
- `suite` (facultatif) : les coups en UCI joués depuis `fen`, comme le texte les cite. Chacun doit être légal.
- L'analyseur calcule pour chaque coup la notation française (`6.Cxd5`, `6…Cxd5`) et la position atteinte, comme pour `::: ligne`.

## Comportement dans la leçon

- **Quand un passage avec `avant` devient actif** (au défilement ou au clic) :
  1. l'échiquier montre `depart` ;
  2. il joue les coups un par un ;
  3. il s'arrête sur `fen`, puis affiche les flèches et les cases.
  - La légende sous l'échiquier affiche le coup en cours (« 5…exd5 »).
- **Boutons sous le passage :**
  - « ↻ Revoir les coups » rejoue `avant` ;
  - « ▶ Voir la suite » joue `suite`, puis devient « ↺ Revenir à la position ».
- **Interruption :** activer un autre bloc arrête l'animation en cours. Un clic sur « Revoir » ou « Voir la suite » relance proprement.
- **Vitesse :** un réglage dans *Apparence*, « Vitesse des coups animés ».
  - Choix : Lente (1,3 s par coup), Moyenne (0,85 s), Rapide (0,45 s), Sans animation.
  - Défaut : Lente, à la demande de l'utilisateur.
  - « Sans animation » affiche directement `fen`, comme aujourd'hui. Les boutons restent, et la suite s'affiche d'un coup.
- **Mouvement réduit :** si le système demande moins de mouvement et que l'élève n'a rien choisi, le défaut devient « Sans animation ».

## Ce qui est laissé au constructeur

- **Remplissage des passages :** un script propose `depart`, `avant` et `suite` en lisant les suites numérotées du texte, puis vérifie que `avant` aboutit à la FEN. Ce qu'il ne trouve pas est complété à la main avec chess.js. Les attributs ne contiennent que des coups cités par le texte, ou la ligne d'ouverture que le texte nomme.
- **GUIDE.md :** documenter les trois attributs pour les prochains lots.

## Révision du 23 décembre (retour de l'utilisateur : « ralentir, et pouvoir passer chaque coup un à un »)

- **Vitesses :**
  - Lente : 1,8 s par coup, glissement 0,65 s.
  - Moyenne : 1,2 s par coup, glissement 0,45 s.
  - Rapide : 0,65 s par coup, glissement 0,3 s.
  - Coup par coup : rien ne se joue seul, l'échiquier attend ▶.
  - Sans animation.
- **Boutons ◀ ▶ sous chaque passage animé :** ils parcourent tout le chemin (départ, coups « avant », position, suite) et arrêtent la lecture automatique.
- **Fluidité :**
  - la dernière pièce finit de glisser avant que les flèches apparaissent (elles s'ajoutent sans redessiner l'échiquier) ;
  - dans la bande, un coup qui sort se replie, et les autres glissent au lieu de sauter.
