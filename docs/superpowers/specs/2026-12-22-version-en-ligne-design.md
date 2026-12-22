# Version en ligne pour les testeurs — design (à valider)

## Intention

Faire tester l'académie par d'autres personnes, sur ordinateur, en recevant leurs retours directement, et permettre à chacun de commencer à son niveau et de retrouver sa progression.

## Décisions de l'utilisateur

- **Ordinateur seulement** : pas de version mobile pour l'instant.
- **Un lien en ligne**, rien à installer.
- **Identification par pseudo seul** ; un pseudo déjà pris ne peut plus être choisi par quelqu'un d'autre.
- **Test de positionnement** au départ : connaissances et niveau de jeu face à l'ordinateur.
- La lecture à voix haute est retirée (idée gardée pour plus tard).

## Approches pour l'hébergement

1. **Retenue (proposition)** : un hébergement statique gratuit (Cloudflare Pages) pour l'application, et une petite fonction en ligne (Cloudflare Worker, avec un stockage clé-valeur) pour les pseudos, la progression et les retours. Gratuit à l'échelle de quelques dizaines de testeurs, rien à maintenir.
2. Netlify (Functions + Blobs) : équivalent ; choix de préférence.
3. Un petit serveur loué (VPS) avec `serveur.py` adapté : plus de contrôle, mais un serveur à entretenir et à sécuriser.

## Parcours d'un testeur

1. **Accueil** : présentation en deux phrases, puis « Choisis ton pseudo ». Une phrase indique que la progression et les retours sont enregistrés pour améliorer l'application.
2. **Pseudo** : 3 à 20 caractères (lettres, chiffres, tiret) ; refusé s'il est déjà pris. Le navigateur garde le pseudo et un jeton secret créé à ce moment-là : sur cet ordinateur, plus rien à taper.
3. **Test de positionnement** (environ 15 minutes, passable plus tard) :
   - *Connaissances* : environ 8 questions tirées de l'examen du niveau 0 ; au-dessus du seuil de l'examen, on passe au niveau 1, puis au niveau 2 ; sinon le test s'arrête.
   - *Jeu face à l'ordinateur* : quelques positions à jouer contre Stockfish (gagner du matériel, mater, finale simple), de difficulté croissante ; le résultat règle le niveau de Stockfish proposé par défaut.
   - Chaque niveau réussi est marqué « validé par le test » : le niveau suivant s'ouvre, les modules sautés restent ouverts.
4. **Ensuite** : l'application comme aujourd'hui. La progression est enregistrée dans le navigateur et copiée en ligne sous le pseudo ; les retours (« Signaler », plus un « Retour général ») partent en ligne avec le pseudo.

## Côté Etienne

- `npm run retours` : récupère les nouveaux retours et les ajoute à `sauvegarde/retours.md` (le flux « compte rendu disponible » ne change pas).
- `npm run testeurs` : tableau des testeurs (pseudo, niveau de départ, avancement, exercices les plus ratés).
- `npm run publier` : construit et met en ligne l'application.
- Une clé d'administration, gardée sur le Mac, protège la lecture des retours et des progressions.

## Conséquence du pseudo seul

Le jeton secret relie un pseudo à un navigateur. Un testeur qui change d'ordinateur ou efface les données de son navigateur ne peut pas reprendre seul son pseudo : il en choisit un nouveau, ou Etienne libère l'ancien (`npm run testeurs -- liberer <pseudo>`), et sa progression en ligne lui est rendue à la prochaine connexion avec ce pseudo.

## Licences et code source

Stockfish, chessground et les pièces cburnett sont sous GPL : diffuser l'application oblige à rendre son code source disponible. Le code de l'application passe sous GPL-3.0 (fichier `LICENSE`), il est publié (dépôt public, sans `sauvegarde/`), et une page « Licences et code source » dans l'application liste chaque composant avec sa licence et un lien vers son code.

## Hors périmètre

Version mobile, comptes avec mot de passe, voix, niveau 3.

## Laissé au constructeur

Le format exact du stockage en ligne, la limite anti-abus (nombre d'envois par minute et par pseudo), le choix précis des questions et des positions du test.
