# Jouer ses parties : la partie complète et son analyse

*Date : 2026-12-25 · Statut : à valider par l'utilisateur*

## Pourquoi

L'Académie a 69 modules et environ 2 270 exercices, mais aucun endroit où jouer une partie normale depuis l'accueil. L'élève ne peut donc pas appliquer ce qu'il apprend, ni travailler ses propres erreurs. Après une partie, il doit **chercher** ce qu'il aurait pu jouer, comme dans le reste de l'Académie, plutôt que lire un rapport.

## Objectifs

- Une page « Jouer » : partie complète contre Stockfish, qu'on peut quitter et reprendre.
- Après la partie, trois moments clés au plus, montrés un par un (version A des maquettes).
- Les moments clés reviennent dans la Révision, selon la répétition espacée existante.
- Parties et erreurs enregistrées avec la progression, en local comme en ligne.

## Non-objectifs

Pendule, classement, import de parties, adversaires à caractère, parties d'application des modules, refonte de l'accueil (un seul bouton s'ajoute). La fenêtre « Jouer la suite contre Stockfish », le répertoire, le mode À l'aveugle, le Bilan et la présentation ne changent pas.

## Anti-objectifs (échec même si « ça marche »)

- Refuser un coup juste.
- Inventer une explication ou une erreur : l'application affiche seulement ce qu'elle a vérifié.
- Perdre une partie ou une progression.
- Faire tourner plus d'un Stockfish à la fois.

## Approches

- **1. Page à part, tout dans la progression (choix de l'utilisateur).** Tout se retrouve après une coupure ou sur un autre ordinateur ; la sauvegarde doit être adaptée des deux côtés.
- **2. Agrandir la fenêtre actuelle.** Plus rapide, mais elle se ferme au changement de page et convient mal à une longue partie.
- **3. Page à part, tout dans le navigateur.** Aucun changement de serveur, mais les erreurs se perdent si le navigateur efface ses données.

## Les écrans

Maquettes : `.superpowers/maquettes/jouer/` (dossier non versionné). Échiquier à gauche, panneau à droite, à la même place sur tous les écrans.

1. **Avant.** Couleur (Blancs, Noirs, Au hasard), force de Stockfish (les cinq actuelles ; dernier réglage retenu, ou celui du test de niveau), « Commencer la partie ». S'il y a une partie en cours, « Reprendre la partie » prend sa place. Dessous, les dernières parties avec « Revoir ».
2. **Pendant.** Ni pendule, ni évaluation, ni indice. Statut, liste des coups en notation française, « Reprendre mon coup », « Abandonner » (avec confirmation).
3. **Analyse.** Barre d'avancement, puis les moments un par un : le coup joué (flèche), ce qu'il coûte, la suite de la partie, « Trouve mieux sur l'échiquier », « Indice », « Voir la réponse », puis « Moment suivant ».
4. **Fin.** Résultat, nombre de moments, partie entière cliquable coup par coup, « Nouvelle partie », « Revoir les moments ».

Sur l'accueil, un bouton « ♞ Jouer une partie » (ou « ♞ Reprendre la partie ») juste sous « Continuer ».

## Les règles

### Partie
- Une seule partie en cours. Elle est enregistrée à partir du premier coup de l'élève.
- Un coup repris est gardé pour l'analyse (20 au plus par partie, les derniers).

### Moment clé
Évaluations du point de vue de l'élève, à profondeur 14, plafonnées à ±10 pions pour mesurer une perte. Un coup est un moment clé dans l'un de ces cas :
- **Mat permis** : il permet un mat en 3 coups ou moins, alors qu'aucun mat n'était forcé contre l'élève.
- **Mat raté** : l'élève avait un mat en 3 coups ou moins, et n'en a plus aucun.
- **Perte** : il coûte au moins 1,5 pion, l'élève n'était pas déjà perdu (plus de −3) et n'est plus nettement gagnant (moins de +3).

Les trois plus coûteux sont gardés et montrés dans l'ordre de la partie. Chacun est confirmé par une seconde analyse portant sur **tous** les coups légaux ; s'il ne se confirme pas, il est écarté. S'il n'y en a aucun : « Aucune erreur nette dans cette partie. »

Une fin de partie nulle (pat, répétition, cinquante coups, matériel insuffisant) vaut 0, quoi qu'en dise l'évaluation de la position.

### Coups acceptés
Tout coup à un demi-pion au plus du meilleur. Si le meilleur mène à un mat forcé, tout coup qui garde un mat forcé.

### Textes
- Coût : « Ce coup permet le mat. », « Tu avais un mat en N. », ou « Ce coup coûte environ N pions. »
- Suite : les trois demi-coups joués ensuite. Pour un coup repris : « Tu avais repris ce coup. »
- L'indice entoure la case de départ du meilleur coup. Il n'explique rien.
- **Lien :** sur l'écran de fin, si un thème sûr est reconnu (mat, fourchette, clouage, découverte, promotion), « S'entraîner : fourchettes → » mène à la page d'exercices par thème, qui existe déjà. C'est plus fiable qu'un lien vers une leçon, car aucun tableau ne relie aujourd'hui thèmes et leçons.

### Révision
- Un moment entre en Révision quand l'élève y répond. Trouvé du premier coup sans indice : il revient dans 3 jours. Sinon, il est à reprendre tout de suite.
- La même erreur dans une autre partie ne crée pas de doublon : l'exercice existant reçoit le nouveau résultat.
- 30 erreurs au plus. Au-delà, les acquises (palier 3, comme dans le Bilan) partent d'abord, la plus ancienne en premier ; s'il n'y en a pas, les plus récentes n'entrent pas et restent visibles dans la partie.
- Revoir une partie déjà revue ne change pas la Révision.

### Sauvegarde
- 20 parties terminées au plus, les plus récentes, et une partie en cours.
- Fusion de deux copies : pour chaque partie, la version modifiée en dernier ; pour les erreurs, l'union, puis la limite de 30. Même règle dans `fusion.ts` et `serveur.py`.
- Limite en ligne : 1 Mo au lieu de 256 Ko.
- À la fermeture de la page, les navigateurs refusent l'envoi garanti (`keepalive`) au-delà de 64 Ko. Au-delà de 60 000 octets, l'envoi part donc sans cette garantie ; la copie du navigateur assure le reste, comme aujourd'hui.
- La page de confidentialité mentionne les parties jouées.

## Contraintes

- Ordinateur seulement ; textes en français, tutoiement, « dame » et jamais « reine », aucun mot violent.
- Un seul Stockfish pour toute la page. Aucun ne reste actif quand on la quitte.
- Calcul de développement : 2 cœurs au total, `nice -n 15`.
- Aucune nouvelle dépendance.
- Clavier et lecteurs d'écran : statuts annoncés (`aria-live`), boutons étiquetés, focus placé au changement d'écran. Jouer un coup se fait à la souris, comme partout dans l'application.

## Mesures

Stockfish « lite », sur le Mac de l'utilisateur, un seul moteur : de 0,03 à 0,1 s par position à profondeur 14 en milieu de partie ; 2 à 4 s pour analyser tous les coups légaux d'une position. Une partie de 40 coups devrait donc demander moins de 30 s. À mesurer dans le navigateur avant la fusion.

## Laissé au constructeur

Détails visuels dans l'esprit des maquettes, découpage interne des vues, formulation des messages d'erreur.
