# Présentation d'accueil : design

## Intention

À l'arrivée, un nouvel utilisateur ne sait ni ce que l'académie cherche à faire, ni ce qu'elle propose. Quelques slides lui donnent le ton et la carte avant qu'il commence :
- l'accueil ;
- la vision pédagogique ;
- le parcours ;
- les outils ;
- les retours.

En ligne, ce sont des testeurs : la dernière slide leur montre comment nous écrire.

## Objectifs

- Montrer la présentation **une seule fois**, juste après le choix du pseudo (décision d'Étienne), avant le test de niveau.
- Pouvoir la passer à tout moment, et la revoir plus tard depuis le parcours.
- Donner une identité visuelle discrète : Platon, l'index levé, tiré de *L'École d'Athènes* de Raphaël. Le rendu retenu est la **gravure découpée** (essai G) : le relevé des traits de la fresque, limité à la silhouette de Platon, dans la couleur du site.

## Non-objectifs

- Pas de tutoriel interactif ni de visite guidée sur l'interface réelle.
- Pas d'animation lourde ni de vidéo.
- Pas de version mobile, l'application restant réservée à l'ordinateur.

## Anti-objectifs

- Un écran qu'on subit : trop long, impossible à passer, ou qui revient à chaque visite.
- Une image qui écrase le texte, ou des couleurs qui sortent de la palette du site.

## Approches envisagées pour l'image

| Approche | Avantage | Limite | Retenue |
|---|---|---|---|
| Dessin vectoriel tracé à la main | Net à toute taille | Rendu jugé trop sage | non |
| Relevé et trait net superposés (M) | Bon compromis | Moins vivant que G | non |
| **Relevé découpé à la silhouette (G)** | Rendu de gravure, vibrant | Taille fixe : il faut une image assez grande pour rester nette | **oui** |

Le relevé est calculé **une seule fois**, hors de l'application. Il est enregistré comme une image PNG ne contenant que de la transparence : `public/images/platon.png`, environ 600 × 1309 pixels. Le site la colore lui-même avec un masque CSS sur la couleur `--texte-2`, si bien qu'elle suit le thème clair ou sombre sans seconde image.

## Comportement

**Quand la présentation s'affiche :**
- **En ligne** : pour un pseudo nouveau, dans cet ordre : pseudo, présentation, test de niveau. Le test de niveau garde sa règle actuelle : il n'est proposé que si `progression.positionnement` est absent.
- **En local** : au premier lancement où elle n'a jamais été vue. Étienne la verra donc une fois sur sa progression actuelle.

**Comment s'en souvenir :** un nouveau champ `progression.presentationVue?: string` (date ISO) est écrit dès qu'on termine ou qu'on passe la présentation. Il est synchronisé en ligne comme le reste de la progression. Lors d'une fusion de progressions, la présentation reste vue si l'une des deux versions l'a vue.

**Pour la revoir :** un lien « Présentation » en pied de page du parcours, à côté de « Licences ». La revoir ne change rien au test de niveau.

**Navigation :**
- boutons « Suivant » et « Précédent » ;
- flèches ← et → du clavier ;
- Échap pour passer ;
- des points d'avancement en bas de chaque slide.

« Passer » est disponible sur chaque slide. À la fin, un bouton mène au test de niveau en ligne s'il n'est pas encore fait, sinon au parcours.

## Contenu des slides

Le texte de départ est celui de la maquette validée dans `.superpowers/maquettes/presentation/index.html`, avec les ajustements ci-dessous.

1. **Bienvenue, {pseudo}** (en local, simplement « Bienvenue »).
   - Titre : « La meilleure académie du monde pour apprendre les échecs ».
   - Sous le titre, une ligne d'ironie discrète.
   - La phrase sur Platon : « Platon montre le ciel des idées. Ici, on les fait descendre sur l'échiquier. »
   - Platon à droite, sans jamais toucher le texte.
2. **Notre manière d'enseigner** :
   - une idée à la fois ;
   - tout de suite sur l'échiquier ;
   - revenir au bon moment (la répétition espacée) ;
   - vérifié par le moteur (Stockfish).
3. **Le parcours** : niveaux, modules et étapes, avec la légende 🔒 ● ✓. En ligne seulement, la phrase sur le test de niveau qui suit.
4. **Tes outils** : Révision, Bilan, Mon répertoire, puis Entraînement aux cases, À l'aveugle et Apparence.
   - « Répétitions » ne sera ajouté qu'une fois la fonction livrée.
5. **Tes retours** : le bouton « Signaler », toujours présent, et ce que deviennent les retours.
   - En ligne, le ton s'adresse au testeur.
   - En local, la slide reste, mais plus courte.

Règles de rédaction : « dame », jamais « reine » ; aucun mot violent ; tutoiement, comme dans le reste du site.

## Découpage

- `src/presentation/slides.ts` : le contenu des slides, sous forme de données pures. Une fonction `slides(o: { enLigne: boolean; pseudo?: string; testAFaire: boolean })` renvoie la liste des slides.
- `src/presentation/presentation.ts` : la logique pure, avec deux fonctions :
  - `doitAfficherPresentation(p: Progression): boolean` ;
  - `marquerPresentationVue(p: Progression, quand: Date): Progression`.
- `src/presentation/vue-presentation.ts` : l'affichage et le clavier.
- `src/main.ts` :
  - une nouvelle route `{ vue: 'presentation' }` ;
  - au démarrage, la présentation passe avant le test de niveau ;
  - le lien en pied de parcours, dans `vue-carte.ts`.
- `src/progression/types.ts` et `fusion.ts` : le champ `presentationVue` et sa règle de fusion.
- `public/images/platon.png` et une ligne dans `vue-licences.ts`. Cette ligne indique : Raphaël, *L'École d'Athènes*, domaine public ; reproduction de Wikimedia Commons ; relevé fait pour l'académie.

## Tests

Tests Vitest :
- `doitAfficherPresentation` : vraie sans `presentationVue`, fausse avec ;
- `marquerPresentationVue` écrit la date ;
- la fusion garde la présentation vue si l'une des deux versions l'a vue ;
- `slides()` :
  - en ligne avec test à faire, le dernier bouton mène au test ;
  - en local, ni test ni mention de testeur ;
  - aucun texte ne contient « reine » ;
  - le pseudo apparaît sur la première slide.

Vérification à l'œil dans l'application de test (copie, port 8766) et dans la version en ligne de test, en thème clair et sombre.

## Laissé au constructeur

- L'organisation exacte du CSS.
- Le détail de l'accessibilité :
  - focus sur le bouton principal ;
  - `aria-live` sur le titre de la slide ;
  - respect de `prefers-reduced-motion` pour les transitions.
- La façon d'exporter `platon.png` depuis la maquette :
  - un bouton d'export temporaire dans la maquette ;
  - ou un petit script qui part de la reproduction Commons.

  La reproduction de 2,4 Mo n'entre pas dans le dépôt.
