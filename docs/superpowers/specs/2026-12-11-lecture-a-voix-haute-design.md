# Lecture à voix haute — design

> **Retirée le 2026-12-22** : jugée inutile pour l'instant, mais l'idée est gardée pour plus tard. Le code complet (lecteur, réglages, traducteur de notation et ses tests) se retrouve dans le commit 14c2010 ; la page À l'aveugle l'utilisait aussi (degré « voix seule », remplacé par « sans liste »).


## Intention

L'élève peut écouter les leçons au lieu de les lire : on regarde l'échiquier pendant que la voix raconte. C'est facultatif, hors ligne et gratuit.

## Ce qui est décidé (approuvé le 2026-12-11)

- Un bouton **🔊** dans l'en-tête des leçons, désactivé par défaut. Une fois activé, la voix lit le passage actif ; quand l'élève avance, elle passe au suivant. La touche **L** lit ou arrête.
- **Ce qui est lu** : le texte des étapes, la question et les choix des QCM (puis l'explication une fois la réponse donnée), la consigne des exercices, et le commentaire de chaque coup d'une ligne commentée quand on avance avec ▶.
- **Ce qui n'est pas lu** : l'indice tant qu'il n'est pas demandé, et la correction avant la réponse.
- **Les réglages** : la voix (toutes les voix françaises du système, avec Premium puis Améliorée en tête) et la vitesse. Ils sont mémorisés dans `localStorage`.
- **La prononciation adaptée aux échecs** : « 3.Cf3 » se lit « trois, cavalier f3 » ; « …Dxd5+ » se lit « dame prend d5, échec » ; « O-O » se lit « petit roque » ; « XVIIIᵉ » se lit « 18ᵉ » ; les symboles (★ ↻ ▶ …) et les « ! » et « ? » collés aux coups sont retirés.
- **La technique** : Web Speech API (`speechSynthesis`), avec les voix du Mac. Aucun service externe.

## Approches

- **Voix du système via le navigateur** (retenue) : gratuite, hors ligne, avec la qualité des voix Premium installées.
- **Fichiers audio produits par un service de synthèse** (écartée) : facturés au caractère (environ 640 000 caractères), à régénérer à chaque correction, et l'application deviendrait lourde.

## Structure

- `src/voix/prononciation.ts` : `prononcer(texte)`, une fonction pure testée.
- `src/voix/voix.ts` : `choisirVoix`, `decouperPhrases` (fonctions pures testées), plus un lecteur au-dessus de `speechSynthesis` qui découpe le texte en phrases (Chrome coupe les énoncés longs) et garde les réglages.
- `src/lecon/vue-lecon.ts` : les contrôles dans l'en-tête et la lecture à l'activation d'un passage.

**Le groupe lu à l'activation d'un passage** : les blocs de texte sans position qui le précèdent depuis le passage actif précédent, puis le passage lui-même. Les blocs de texte qui suivent le dernier passage sont lus avec la fin.

## Laissé au constructeur

La mise en page exacte des réglages, les libellés des vitesses, et la gestion des voix qui n'arrivent qu'après coup (`voiceschanged`).

## Hors champ

Le surlignage mot à mot et la dictée des coups pour jouer à l'aveugle, qui viendra avec l'idée 3 et réutilisera `prononcer`.
