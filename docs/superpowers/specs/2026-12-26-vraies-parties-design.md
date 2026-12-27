# « Mes vraies parties » : rapporter une partie jouée ailleurs

*Date : 2026-12-26 · Statut : validée ; étape 1 en ligne ; étape 2 dans `main` ; étape 3 construite sur la branche `pseudo`*

## Pourquoi

L'Académie doit envoyer l'élève jouer contre de vraies personnes, en ligne ou autour d'un échiquier, pendant sa formation. Il rapporte ensuite sa partie et repart avec un retour, un conseil et des exercices. Plus tard, ces parties nourriront l'étude de son style (mise de côté le 2026-12-26).

## Objectifs

- Inviter à jouer ailleurs, sans jamais bloquer le parcours.
- Rapporter une partie en moins d'une minute quand on a son texte.
- Chercher ses erreurs avant de voir la réponse, comme dans « Jouer ».
- Un seul conseil par partie, vérifiable et relié à un travail concret.
- Dès cinq parties : des habitudes, avec les parties en preuve.

## Non-objectifs

Jouer en ligne depuis l'Académie, classement, parties en cours, variantes (Chess960…), analyse de l'adversaire, étude du style, version mobile.

## Anti-objectifs (échec même si « ça marche »)

- Affirmer une cause non vérifiée, ou coller une étiquette à l'élève.
- Aider pendant une partie en cours : la page demande une partie **terminée**.
- Garder le nom de l'adversaire, ou contacter un site sans que l'élève l'ait demandé.
- Perdre une partie ou une progression existante.

## Approches

1. **Page à part (choix de l'utilisateur).** Un carnet : ses parties et ses habitudes au même endroit. Un écran de plus.
2. **Dans « Jouer », habitudes dans le Bilan.** Moins de travail, mais mélange les parties contre Stockfish et les vraies. Choisie d'abord, puis écartée.
3. **Retour immédiat sans rien garder.** Incompatible avec les habitudes.

L'analyse, les moments clés et la Révision restent partagés avec « Jouer » : même code, deux pages.

## Les écrans

Maquettes cliquables : `.superpowers/maquettes/vraies-parties/` (dossier non versionné). Le carnet occupe toute la page ; ailleurs, échiquier à gauche et panneau à droite, comme dans « Jouer ». Adresse : `#/parties`, puis `#/parties/<id>`. Carte à l'accueil : « Mes vraies parties — Rapporte une partie jouée ailleurs ».

1. **Le carnet.** L'invitation, « Rapporter une partie », les habitudes, et la liste des parties, chacune avec un petit échiquier de son moment le plus coûteux : date, couleur, résultat, moments à revoir, « Revoir ». « Retirer cette partie » (avec confirmation) est sur l'écran du retour. « Voir les parties » surligne celles qui prouvent une habitude.
2. **Rapporter.** Deux entrées : « Coller le texte » ou « Rejouer les coups ». Ensuite, l'élève confirme sa couleur, le résultat et la date, préremplis si le texte les donne. Les noms du texte s'affichent pour l'aider à choisir sa couleur, puis sont oubliés.
3. **La question.** « Où penses-tu que la partie a basculé ? » Il clique sur un coup, ou passe. Stockfish analyse pendant ce temps.
4. **Les moments clés.** L'écran actuel : trois au plus, à retrouver soi-même. Après la réponse, une phrase dit pourquoi : ce que le meilleur coup faisait, sinon ce que l'erreur permettait, sinon la meilleure réponse adverse. Rien si aucun fait n'est sûr. Valable aussi dans « Jouer ».
5. **Le retour.** Sa réponse comparée au moment le plus coûteux, le conseil, le lien vers la leçon ou les exercices, la partie entière cliquable.

## Les règles

### L'invitation
- Sur l'écran de réussite de l'examen, à partir du niveau 1, et en permanence en haut du carnet : « Joue trois parties d'au moins dix minutes, en ligne, avec un proche ou dans un club. Rapporte celle qui t'a le plus appris. »
- Liens neutres vers Chess.com et Lichess, dans un nouvel onglet. Aucun partenariat, aucune obligation.

### Lire une partie
- Format PGN, avec ou sans en-têtes, commentaires et variantes (ignorés), pendule (gardée si aucun temps ne manque). Notation anglaise ou française (R, D, T, F, C).
- Refus clairs : plusieurs parties à la fois, variante ou position de départ différente (à vérifier dans les en-têtes : la bibliothèque accepte le Chess960 sans prévenir), coup illégal (« Je ne comprends pas le coup 14 : … »), moins de cinq coups de l'élève.
- La même partie rapportée deux fois n'est gardée qu'une fois ; la page ouvre l'existante.
- « Rejouer les coups » : l'élève joue les deux camps, peut annuler un coup, et retrouve son brouillon dans ce navigateur s'il quitte la page.
- Résultat : celui de l'échiquier s'il est certain (mat, pat), sinon celui du texte, sinon l'élève le donne.

### L'analyse
Règles de « Jouer » inchangées : profondeur 14, perte d'au moins 1,5 pion, mats courts, trois moments au plus, chacun confirmé. Dix secondes au plus par position (une position essayée en demandait 67), aussi dans « Jouer ». Pour confirmer un moment, les cinq meilleurs coups sont comparés, puis dix, puis vingt tant qu'ils sont tous bons ; le coup joué est évalué à part s'il n'en fait pas partie. Les textes ne disent plus « Stockfish a gagné » mais « ton adversaire ».

### La bascule
Comparée au moment le plus coûteux, à un coup près : « C'est bien là » ou « Le plus coûteux était plutôt au coup 17 ». Sans moment clé : « Je ne vois aucune erreur nette de ta part. » Elle n'entre pas en Révision.

### Le conseil : le premier qui se vérifie
1. **Mat** manqué, ou permis dans une position qui n'était pas déjà perdue → exercices de mats.
2. **Pièce perdue** : après un moment clé, l'adversaire a pris une pièce, et au moins deux points de plus que l'élève, dans les deux échanges suivants (un cavalier contre un pion fait deux points). Le moment doit avoir coûté au moins un demi-pion par point perdu : sinon, la pièce est tombée à cause d'un coup suivant → exercices de gain de matériel.
3. **Moment par moment, du plus coûteux au moins coûteux**, le coup manqué puis la réplique :
   - *Mauvaise reprise* : l'élève a pris sur la bonne case, mais avec une autre pièce que la meilleure → Révision.
   - *Thème sûr* dans le meilleur coup manqué : prise d'une pièce non défendue ou plus forte, prise gagnante une fois toutes les reprises comptées, fourchette, clouage nouveau devant une pièce plus forte que le cloueur, promotion, pièce attaquée que rien ne sauve → exercices de ce thème. Une fourchette ou un clouage par une pièce que l'adversaire peut prendre ne compte pas. La découverte est écartée : trop souvent accessoire.
   - *Réplique gagnante* : la meilleure réponse adverse prenait une pièce, punissait un sacrifice à perte, ou attaquait une pièce que rien ne sauvait → exercices de gain de matériel ou de fourchette.
4. **Roi au centre** : pas de roque, roi encore sur la colonne d ou e après le 12ᵉ coup, dames présentes, et un moment clé ensuite → leçon sur le roi.
5. **Ouverture** : au moins trois coups d'une ligne enseignée ont été suivis, l'élève en sort le premier, et un moment clé tombe dans les dix premiers coups → leçon de cette ouverture.
6. **Petit fait**, au moment le plus coûteux, si le meilleur coup n'était ni un échec ni une prise : la réplique prenait un pion sans y perdre, donnait échec, ou attaquait une pièce plus forte.
7. **Sinon**, avec des moments : en finale (plus de dame, 13 points de pièces au plus par camp), exercices de finales ; ailleurs, « les échecs et les prises » si le meilleur coup en était un, sinon « ce que ton adversaire menace », et la Révision. Sans moment : « Aucune erreur nette », sans félicitation inventée.

**Les exercices du conseil.** Série par thème : les exercices déjà faits, les modules ouverts du niveau de l'élève et les niveaux d'en dessous, les plus proches d'abord. S'il y en a moins de trois : le reste de son niveau, même verrouillé, puis les niveaux suivants un par un. En sortant, l'élève revient à sa partie, ou au carnet s'il venait d'une habitude.

**Perte annoncée.** Une réplique ne « prend une pièce » que si l'élève ne récupère rien ailleurs, et si le moment a coûté au moins un demi-pion par point annoncé. Une réplique qui prend un pion et attaque deux pièces est dite pour ce qu'elle est : une double attaque.

**La partie perdue peu à peu.** Sans moment clé, et si la partie n'est pas gagnée, on cherche la période où la position s'est le plus dégradée : deux coups de l'élève au moins, deux pions de baisse au moins, évaluations bornées à trois pions d'écart, la période la plus courte à baisse égale. Le conseil dit la période et son coup le plus coûteux, si la vérification le confirme (plus d'un demi-pion ; deux coups essayés au plus), avec la raison quand elle se vérifie sur l'échiquier. Ce coup n'est pas un moment clé : il n'entre ni dans la Révision ni dans les habitudes. Une partie analysée avant cet ajout garde l'ancien texte.

La réplique est celle que Stockfish calcule déjà pendant l'analyse : elle est gardée avec le moment (`replique`, facultative) et ne coûte aucun calcul de plus. « Rien ne sauvait la pièce » est vérifié en essayant toutes les réponses légales et en comptant chaque échange jusqu'au bout.

Le conseil dit un fait (« au coup 17… »), jamais une cause supposée. Il ne mène qu'à des modules et exercices déjà ouverts ; sinon, il s'affiche sans lien.

### Les habitudes (deuxième étape)
- À partir de cinq parties revues, sur les dix plus récentes. Avant, la page dit combien il en manque.
- Observées, une fois au plus par partie : mat manqué ou permis ; pièce laissée à la portée de l'adversaire (prise, ou qui pouvait l'être) ; pièce à gagner, fourchette, clouage ou promotion manqués ; phase du moment le plus coûteux (dix premiers coups, ou finale : 13 points de pièces au plus par camp, sans les pions) ; roi encore au centre au 12ᵉ coup avec les dames.
- Affichée si elle apparaît dans au moins trois parties **et** 40 % d'entre elles. Le milieu de partie n'est jamais annoncé : c'est là que tombent la plupart des erreurs de tout le monde.
- Résultats par couleur : quatre parties au moins de chaque côté, et un demi-point d'écart par partie. C'est un compte, sans exercice proposé.
- Trois habitudes au plus, la plus fréquente d'abord, chacune avec un chiffre, les parties en preuve et un exercice.
- Texte : « Dans 3 de tes 5 dernières parties revues, ton erreur la plus coûteuse arrive en finale. » Si rien ne ressort, la page le dit.
- Recalculées à chaque visite : rien de plus à enregistrer. Une partie analysée avant l'ajout des répliques montre moins de faits.
- Mesuré sur 74 analyses de parties publiques : aucun fait n'apparaît dans plus de 30 % des parties, et trois groupes de dix sur sept montrent une ou deux habitudes.

### Le pseudo (troisième étape, branche `pseudo`)
- L'élève tape son pseudo Chess.com ou Lichess et choisit parmi ses 20 dernières parties standard terminées. Aucun mot de passe.
- C'est la première des trois entrées. La couleur, le résultat et la date sont connus : la partie choisie s'ouvre aussitôt, sans page de vérification.
- Jusqu'à cinq parties se cochent d'un coup : elles entrent dans le carnet, où Stockfish les prépare une à une. Quitter le carnet le met en pause. Une partie prête ne montre ni sa position clé ni ses moments tant que l'élève n'a pas cherché la bascule, et ne compte pas encore dans ses habitudes.
- Chess.com range les parties par mois : on remonte six mois joués au plus. Survoler une partie montre sa position finale.
- Vérifié le 2026-12-26 et le 2026-12-27 : les deux services répondent sans compte et autorisent la lecture depuis une autre page web.
- Le navigateur contacte le site directement, seulement au clic. Le pseudo reste dans ce navigateur.
- À autoriser dans `public/_headers` (`connect-src`) : `https://api.chess.com` et `https://lichess.org`. Page de confidentialité complétée.
- Site indisponible ou pseudo inconnu : message clair, et « Coller le texte » reste possible.

## Ce qui est gardé

- Nouveau champ facultatif `vraiesParties` : identifiant tiré des coups et de la couleur, date, couleur, coups, résultat, réponse à la bascule, moments, glissade (facultative : début, fin, évaluations et coup le plus coûteux), évaluation après chaque coup, cadence du site et temps restant à la pendule de l'élève (facultatifs, pour le futur portrait de style). Ni noms, ni pseudo, ni texte d'origine. Les parties contre Stockfish ne changent pas.
- 50 parties au plus, les dernières rapportées. Quand le carnet est plein, l'écran d'ajout nomme la partie qui en sortira. Environ 2 Ko chacune.
- Une partie retirée laisse une marque sans ses coups, pour qu'une autre copie de la progression ne la fasse pas revenir. La rapporter de nouveau l'annule. Ses erreurs quittent aussi la Révision, sauf si la même position vient d'une autre partie. Cette règle s'applique aussi à la fusion : sinon, l'autre copie ramènerait les erreurs.
- Révision : 60 erreurs au lieu de 30, communes aux deux sortes de parties.
- Mêmes règles de fusion et de nettoyage dans `parties.ts` et `serveur.py`. Les anciennes progressions s'ouvrent sans changement.
- La page de confidentialité mentionne les parties rapportées.

## Contraintes

Ordinateur seulement ; français, tutoiement, « dame », apostrophe ’, aucun mot violent ; aucune nouvelle dépendance ; un seul Stockfish pour la page ; calculs de développement : 2 cœurs, `nice -n 15` ; clavier et lecteurs d'écran comme dans « Jouer ».

## Ordre de construction

1. L'invitation, le carnet, coller ou rejouer, le retour et le conseil.
2. Les habitudes.
3. Le pseudo.

Une branche par étape, tests avant code, essai par l'utilisateur, puis fusion sur son accord. Rien en ligne sans « oui, publie ».

## Comment on saura que c'est juste

- Lecture : une dizaine de textes réels et abîmés (Chess.com, Lichess, notation française, Chess960, deux parties, coup illégal).
- Conseil : au moins une partie par règle, et une partie sans erreur. Sur 20 parties publiques, relire chaque conseil à la main ; un seul conseil faux bloque l'étape.
- Sauvegarde : fusion de deux copies, retrait, ancienne progression, limite de 50.
- Navigateur : le parcours complet par les deux entrées.

## Limites connues

- Stockfish voit qu'un coup est mauvais, pas pourquoi il a été joué.
- Trois moments par partie : une petite faute répétée peut passer inaperçue.
- Le niveau « finales » n'est pas encore écrit : l'habitude « finale » mène aux exercices de finales existants.

## Laissé au constructeur

Détails visuels, découpage interne, formulation des messages. Mes choix, à corriger au besoin : 50 parties, 60 erreurs, cinq coups au minimum, seuils des habitudes, ordre des conseils.
