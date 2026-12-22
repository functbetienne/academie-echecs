// Contenu de la présentation d'accueil : données pures, sans DOM.

export interface PointSlide {
  icone: string;
  titre: string;
  texte: string;
}

export interface Slide {
  /** Petite ligne dorée au-dessus du titre. */
  etiquette: string;
  titre: string;
  paragraphes: string[];
  points: PointSlide[];
  /** Affiche la légende « 🔒 fermé · ● ouvert · ✓ validé ». */
  legende: boolean;
  /** En italique, sous les paragraphes. */
  citation?: string;
  /** Platon à droite. */
  image: boolean;
}

export interface OptionsSlides {
  enLigne: boolean;
  pseudo?: string;
  /** Le test de niveau reste à faire : la présentation y mène. */
  testAFaire: boolean;
}

const vide = { paragraphes: [], points: [], legende: false, image: false };

export function libelleFin(o: OptionsSlides): string {
  return o.testAFaire ? 'Passer au test de niveau →' : 'Commencer →';
}

export function slides(o: OptionsSlides): Slide[] {
  return [
    {
      ...vide,
      etiquette: o.enLigne && o.pseudo ? `Bienvenue, ${o.pseudo}` : 'Bienvenue',
      titre: 'La meilleure académie du monde pour apprendre les échecs',
      paragraphes: [
        'Ou du moins, celle qui compte le devenir. En quelques écrans : ce que nous cherchons à faire, et comment tu vas t’y prendre.',
      ],
      citation: 'Platon montre le ciel des idées. Ici, on les fait descendre sur l’échiquier.',
      image: true,
    },
    {
      ...vide,
      etiquette: 'Notre manière d’enseigner',
      titre: 'Comprendre d’abord, retenir ensuite',
      points: [
        { icone: '💡', titre: 'Une idée à la fois', texte: 'Chaque leçon explique un seul principe, avec son histoire, avant de te le faire jouer.' },
        { icone: '♟', titre: 'Tout de suite sur l’échiquier', texte: 'Tu ne lis pas les échecs : tu les joues, exercice après exercice.' },
        {
          icone: '↻',
          titre: 'Revenir au bon moment',
          texte: 'Ce que tu rates revient vite ; ce que tu maîtrises revient de plus en plus tard. C’est la répétition espacée.',
        },
        {
          icone: '✓',
          titre: 'Vérifié par le moteur',
          texte: 'Chaque position est contrôlée par Stockfish : pas de solution fausse, pas de piège involontaire.',
        },
      ],
    },
    {
      ...vide,
      etiquette: 'Le parcours',
      titre: 'Des niveaux, des modules, des étapes',
      paragraphes: [
        'Chaque niveau regroupe des modules ; un examen le valide et ouvre le suivant. Les couleurs te disent où tu en es :',
        ...(o.enLigne && o.testAFaire
          ? [
              'Juste après cette présentation, un test de niveau mesure ce que tu sais déjà et ouvre directement les niveaux correspondants. Inutile de réapprendre la marche du cavalier si tu la connais.',
            ]
          : []),
      ],
      legende: true,
    },
    {
      ...vide,
      etiquette: 'Tes outils',
      titre: 'Autour du parcours',
      points: [
        { icone: '↻', titre: 'Révision', texte: 'Les exercices à reprendre, ratés en premier.' },
        { icone: '📊', titre: 'Bilan', texte: 'Tes forces et tes faiblesses, par thème, avec un entraînement ciblé.' },
        { icone: '★', titre: 'Mon répertoire', texte: 'Tes ouvertures, récitées de mémoire, et l’adversaire qui sort de la théorie.' },
        {
          icone: '♞',
          titre: 'Entraînement aux cases, À l’aveugle, Apparence',
          texte: 'Pour voir l’échiquier sans le regarder, et le voir à ton goût.',
        },
      ],
    },
    o.enLigne
      ? {
          ...vide,
          etiquette: 'Tu es testeur',
          titre: 'Ton avis construit l’académie',
          paragraphes: [
            'Une explication obscure, un exercice douteux, une idée : le bouton «\u00a0Signaler\u00a0», toujours présent, nous l’envoie directement, avec l’endroit où tu te trouves.',
            'Chaque retour est lu. Les plus utiles changent l’application dans les jours qui suivent.',
          ],
        }
      : {
          ...vide,
          etiquette: 'Tes retours',
          titre: 'Ton avis construit l’académie',
          paragraphes: [
            'Une explication obscure, un exercice douteux, une idée : le bouton «\u00a0Signaler\u00a0», toujours présent, la garde avec l’endroit où tu te trouves.',
          ],
        },
  ];
}
