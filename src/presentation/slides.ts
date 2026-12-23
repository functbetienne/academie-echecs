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
      titre: 'Bienvenue à l’Académie',
      paragraphes: ['Une école d’échecs encore en construction. Voici comment elle fonctionne.'],
      image: true,
    },
    {
      ...vide,
      etiquette: 'Notre façon d’apprendre',
      titre: 'Comprendre, puis s’exercer',
      points: [
        { icone: '💡', titre: 'Une idée à la fois', texte: 'Chaque leçon explique un seul principe.' },
        { icone: '♟', titre: 'Sur l’échiquier', texte: 'Tu l’appliques tout de suite.' },
        { icone: '↻', titre: 'Au bon moment', texte: 'Ce que tu rates revient vite, le reste plus tard.' },
        { icone: '✓', titre: 'Vérifié', texte: 'Stockfish contrôle chaque position.' },
      ],
    },
    {
      ...vide,
      etiquette: 'Le parcours',
      titre: 'Des niveaux, dans l’ordre ou non',
      paragraphes: [
        'Suis le parcours pas à pas, ou commence au niveau de ton choix. Un examen valide chaque niveau.',
        'Tu débutes ? Commence par L’échiquier : dès le niveau 2, les explications nomment les cases (e4, f3…).',
        ...(o.enLigne && o.testAFaire ? ['Un court test de niveau t’évite de refaire ce que tu sais déjà.'] : []),
      ],
      legende: true,
    },
    {
      ...vide,
      etiquette: 'Les outils',
      titre: 'Pour s’entraîner autrement',
      points: [
        { icone: '↻', titre: 'Révision', texte: 'Les exercices à reprendre.' },
        { icone: '📊', titre: 'Bilan', texte: 'Tes points forts et tes points faibles.' },
        { icone: '★', titre: 'Mon répertoire', texte: 'Tes ouvertures, à réciter, ou en boucle avec Répétitions.' },
        { icone: '♞', titre: 'Cases, À l’aveugle, Apparence', texte: 'Voir l’échiquier, et le régler à ton goût.' },
      ],
    },
    o.enLigne
      ? {
          ...vide,
          etiquette: 'Tu es testeur',
          titre: 'Tes retours nous aident',
          paragraphes: [
            'L’Académie a encore des défauts. Le bouton «\u00a0Signaler\u00a0» nous les fait connaître, avec l’endroit où tu te trouves. Merci pour ton aide.',
          ],
        }
      : {
          ...vide,
          etiquette: 'Tes retours',
          titre: 'Tes retours nous aident',
          paragraphes: ['Le bouton «\u00a0Signaler\u00a0» note un problème ou une idée, avec l’endroit où tu te trouves.'],
        },
  ];
}
