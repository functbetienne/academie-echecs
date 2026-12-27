import { creerEnvoiRetours, decrireOu } from './retours/retours';
import { EN_LIGNE, fetchIdentifie, lireIdentite, progressionGardee, verifierIdentite, type Identite } from './en-ligne/identite';
import { afficherAccueil } from './en-ligne/vue-accueil';
import { afficherRefus } from './en-ligne/vue-refus';
import { cleDePseudo } from './en-ligne/api';
import { installerRetours } from './retours/vue-retour';
import './style.css';
import { creerNavigation } from './app/navigation';
import { analyserRoute, versHash, type Route } from './app/routeur';
import { estExercice, type Bloc, type Catalogue, type IdEtape } from './contenu/types';
import { installerGlossaire } from './lecon/glossaire';
import { afficherSequence } from './lecon/vue-lecon';
import { afficherEntrainement } from './exercices/vue-entrainement';
import { annonceRevision, aReviser, exercicesARevoir, exercicesSupplementaires, finDeRevision, revusAujourdhui } from './revision/revision';
import { serieRetravail } from './bilan/bilan';
import { afficherBilan } from './bilan/vue-bilan';
import { serieDePlans } from './plans/plans';
import { afficherAveugle } from './aveugle/vue-aveugle';
import { afficherRepertoire } from './repertoire/vue-repertoire';
import { afficherApparence, appliquerApparence } from './apparence/vue-apparence';
import { aCommence, choisirPorte } from './depart/depart';
import { afficherDepart } from './depart/vue-depart';
import { afficherPositionnement, afficherReglage } from './positionnement/vue-positionnement';
import { libelleFin, slides } from './presentation/slides';
import { afficherPresentation } from './presentation/vue-presentation';
import { afficherLicences } from './licences/vue-licences';
import { afficherConfidentialite } from './licences/vue-confidentialite';
import { afficherJouer } from './jeu/vue-jouer';
import type { Cible } from './parties/conseil';
import { invitation } from './parties/invitation';
import { afficherParties, libelleTheme } from './parties/vue-parties';
import { CLE_NIVEAU } from './jeu/vue-partie';
import { NOMS_THEMES } from './contenu/themes';
import { libelleProchaine, suiteApres } from './parcours/parcours';
import { afficherNiveau } from './parcours/vue-niveau';
import { afficherCarte, majIndicateurSauvegarde } from './parcours/vue-carte';
import { CLE_CACHE, creerStockage } from './progression/stockage';
import { ajouterTemps, minuteurEtude } from './progression/temps';
import type { Progression } from './progression/types';
import {
  basculerRepertoire,
  enregistrerExercice,
  enregistrerTentative,
  etatEtape,
  etatExamen,
  etatModule,
  marquerRappelVu,
} from './progression/verrou';
import { destinationApresRappel, exercicesDuRappel, modulePrecedent, rappelAutomatique } from './rappel/rappel';

const racine = document.getElementById('app')!;
appliquerApparence();

function melanger<T>(t: T[]): T[] {
  const r = [...t];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

async function demarrer(identite: Identite | null) {
  const reseau: typeof fetch = identite ? fetchIdentifie(window.fetch.bind(window), identite) : window.fetch.bind(window);
  const reponse = await fetch('./contenu/catalogue.json');
  const catalogue = (await reponse.json()) as Catalogue;
  /** Ce navigateur est-il toujours à ce testeur ? Un autre onglet a pu effacer ses données ou changer de pseudo. */
  const toujoursLui = () => lireIdentite(window.localStorage)?.jeton === identite?.jeton;
  const stockage = creerStockage({
    fetch: reseau,
    cache: window.localStorage,
    // En ligne : quota d'écritures, la progression part au plus toutes les 2 minutes, et à la fermeture.
    ...(EN_LIGNE ? { delaiMs: 120_000, espacer: true } : {}),
    ...(identite ? { actif: toujoursLui } : {}),
  });
  let progression: Progression = await stockage.charger();
  let nettoyer: (() => void) | null = null;
  let message: string | undefined;
  /** Le module de la dernière leçon : la page du niveau le rouvre. Oublié en repassant par l'accueil. */
  let dernierModule: string | undefined;

  installerGlossaire(racine, catalogue.glossaire);
  stockage.surChangementEtat(majIndicateurSauvegarde);
  if (EN_LIGNE) {
    window.addEventListener('pagehide', () => stockage.envoyerMaintenant());
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') stockage.envoyerMaintenant();
    });
  }

  const enregistrer = (p: Progression) => {
    progression = stockage.enregistrer(p);
  };
  // Deux onglets : ce que l'autre vient d'écrire rejoint la copie de celui-ci.
  window.addEventListener('storage', (e) => {
    if (identite && !toujoursLui()) window.location.reload();
    else if (e.key === CLE_CACHE) {
      const avant = progression;
      progression = stockage.rejoindre(avant);
      // Le temps d'étude change sans cesse : il ne compte pas.
      const visible = (p: Progression) => JSON.stringify([p.etapes, p.examens, p.repertoire]);
      if (visible(progression) !== visible(avant)) affichagePerime = true;
    }
  });
  /** L'autre onglet a changé ce que montrent l'accueil et les niveaux : on les redessine au retour sur celui-ci. */
  let affichagePerime = false;
  const rafraichir = () => {
    if (!affichagePerime || document.visibilityState === 'hidden') return;
    affichagePerime = false;
    if (['carte', 'niveau'].includes(analyserRoute(location.hash).vue)) afficher();
  };
  window.addEventListener('focus', rafraichir);
  document.addEventListener('visibilitychange', rafraichir);

  minuteurEtude((s) => enregistrer(ajouterTemps(progression, s, new Date())));

  const { aller, rediriger } = creerNavigation({
    hash: () => location.hash,
    ajouter: (h) => (location.hash = h),
    remplacer: (h) => history.replaceState(null, '', h),
    afficher: () => afficher(),
  });

  const refuser = () => {
    const p = libelleProchaine(catalogue, progression);
    message = p ? `Cette étape est encore verrouillée. Termine d’abord : ${p.titre}.` : 'Cette étape est verrouillée.';
    rediriger({ vue: 'carte' });
  };

  const trouverModule = (id: string) => {
    for (const n of catalogue.niveaux) {
      const m = n.modules.find((x) => x.id === id);
      if (m) return { niveau: n, module: m };
    }
    return null;
  };

  const surExercice = (id: string, reussi: boolean) => enregistrer(enregistrerExercice(progression, id, reussi, new Date()));

  /** Théorie du module si elle est ouverte, sinon sa première étape. */
  const leconDuPlan = (id: string) => {
    const module = trouverModule(id)?.module;
    if (!module || etatModule(catalogue, progression, id) === 'verrouille') return null;
    const etape: IdEtape = etatEtape(catalogue, progression, id, 'theorie') === 'verrouille' ? module.etapes[0].id : 'theorie';
    return { titre: module.titre, hash: versHash({ vue: 'etape', moduleId: id, etape }) };
  };

  /** Le travail où mène le conseil d'une vraie partie ; null s'il n'est pas encore ouvert. */
  const travailDuConseil = (cible: Cible, depuis = 'carnet') => {
    if (!cible) return null;
    if ('revision' in cible)
      return exercicesARevoir(catalogue, progression, new Date()).length ? { libelle: 'Ouvrir ma Révision →', ouvrir: () => aller({ vue: 'revision' }) } : null;
    if ('theme' in cible)
      return serieRetravail(catalogue, progression, cible, new Date()).length
        ? { libelle: libelleTheme(cible.theme), ouvrir: () => aller({ vue: 'retravail', cible, partie: depuis }) }
        : null;
    const lecon = cible.modules.map(leconDuPlan).find((l) => l !== null);
    return lecon ? { libelle: `Relire : ${lecon.titre.replace(/'/g, '’')} →`, ouvrir: () => aller(analyserRoute(lecon.hash)) } : null;
  };

  const envoiRetours = creerEnvoiRetours({ fetch: reseau, cache: window.localStorage });
  void envoiRetours.renvoyerEnAttente();
  let fenAffichee: (() => string) | null = null;
  const surEchiquier = (f: (() => string) | null) => (fenAffichee = f);
  const retours = installerRetours(racine, {
    envoi: envoiRetours,
    decrire: () => ({ ou: decrireOu(catalogue, analyserRoute(location.hash)), route: location.hash || '#/' }),
    echiquier: () => fenAffichee?.(),
  });

  const allerSuivante = (niveau: number) => {
    const p = suiteApres(catalogue, progression, niveau);
    aller(p ? p.route : { vue: 'carte' });
  };

  function afficher() {
    nettoyer?.();
    nettoyer = null;
    const route = analyserRoute(location.hash);
    document.title = 'Académie d’échecs';
    if (route.vue !== 'niveau') dernierModule = 'moduleId' in route ? route.moduleId : undefined;

    if (route.vue === 'carte') {
      afficherCarte(racine, {
        catalogue,
        progression,
        etatSauvegarde: stockage.etat(),
        testPositionnement: EN_LIGNE,
        message,
        surOuvrir: aller,
      });
      message = undefined;
      window.scrollTo(0, 0);
      return;
    }

    if (route.vue === 'niveau') {
      const niveau = catalogue.niveaux.find((n) => n.numero === route.niveau);
      if (!niveau) return rediriger({ vue: 'carte' });
      document.title = `Niveau ${niveau.numero} — ${niveau.titre}`;
      afficherNiveau(racine, {
        catalogue,
        progression,
        niveau: niveau.numero,
        moduleOuvert: dernierModule,
        surOuvrir: aller,
        surRepertoire: (moduleId) => {
          enregistrer(basculerRepertoire(progression, moduleId, new Date()));
          return (progression.repertoire ?? []).includes(moduleId);
        },
        surQuitter: () => aller({ vue: 'carte' }),
      });
      return;
    }

    if (route.vue === 'revision') {
      const blocs = exercicesARevoir(catalogue, progression, new Date());
      if (!blocs.length) {
        message = 'Rien à réviser pour l’instant : chaque exercice revient ici à son échéance, de plus en plus espacée.';
        return rediriger({ vue: 'carte' });
      }
      document.title = 'Révision';
      nettoyer = afficherSequence(racine, {
        titre: 'Révision',
        sousTitre: annonceRevision(aReviser(catalogue, progression, new Date()), revusAujourdhui(progression, new Date())).page,
        filAriane: 'Révision',
        blocs,
        mode: 'revision',
        surTermine: () => {},
        surQuitter: () => aller({ vue: 'carte' }),
        // Une nouvelle sélection, recalculée avec les résultats qu'on vient d'obtenir.
        surSuivante: () => afficher(),
        finDeSerie: () => finDeRevision(aReviser(catalogue, progression, new Date()), revusAujourdhui(progression, new Date())),
        surExercice: (id, reussi) => enregistrer(enregistrerExercice(progression, id, reussi, new Date(), true)),
        surSignaler: retours.ouvrir,
        surEchiquier,
        leconDuPlan,
      });
      return;
    }

    if (route.vue === 'plans') {
      const blocs = serieDePlans(catalogue, progression, new Date(), melanger);
      if (!blocs.length) return rediriger({ vue: 'carte' });
      document.title = 'Que jouerais-tu ?';
      nettoyer = afficherSequence(racine, {
        titre: 'Que jouerais-tu ?',
        filAriane: 'Que jouerais-tu ?',
        blocs,
        mode: 'plans',
        surTermine: () => {},
        surQuitter: () => aller({ vue: 'carte' }),
        surSuivante: () => afficher(),
        surExercice,
        surSignaler: retours.ouvrir,
        surEchiquier,
        leconDuPlan,
      });
      return;
    }

    if (route.vue === 'bilan') {
      document.title = 'Bilan';
      nettoyer = afficherBilan(racine, catalogue, progression, {
        surQuitter: () => aller({ vue: 'carte' }),
        surRetravailler: (cible) => aller({ vue: 'retravail', cible }),
      });
      return;
    }

    if (route.vue === 'retravail') {
      const { cible, partie } = route;
      const origine: Route = !partie ? { vue: 'bilan' } : partie === 'carnet' ? { vue: 'parties' } : { vue: 'parties', partie };
      const nomOrigine = !partie ? 'Bilan' : partie === 'carnet' ? 'Mon carnet' : 'Ma partie';
      const blocs = serieRetravail(catalogue, progression, cible, new Date());
      const titre =
        'module' in cible
          ? `Retravailler : ${catalogue.niveaux.flatMap((n) => n.modules).find((m) => m.id === cible.module)?.titre ?? cible.module}`
          : `S’entraîner : ${NOMS_THEMES[cible.theme].toLowerCase()}`;
      if (!blocs.length) {
        message = 'Aucun exercice disponible pour cet entraînement.';
        return rediriger(origine);
      }
      document.title = titre;
      nettoyer = afficherSequence(racine, {
        titre,
        filAriane: partie ? 'Mes vraies parties' : 'Bilan',
        blocs,
        mode: 'revision',
        surTermine: () => {},
        surQuitter: () => aller(origine),
        retour: nomOrigine,
        surSuivante: () => afficher(),
        surExercice,
        surSignaler: retours.ouvrir,
        surEchiquier,
      });
      return;
    }

    if (route.vue === 'positionnement') {
      if (!progression.depart?.test) {
        // Un test fini ne se refait pas ; sinon, venir ici, c'est choisir la porte « Je joue déjà ».
        if (progression.positionnement) return rediriger({ vue: 'carte' });
        enregistrer(choisirPorte(progression, 'joue', new Date()));
      }
      nettoyer = afficherPositionnement(racine, catalogue, {
        progression: () => progression,
        enregistrer,
        surOuvrir: aller,
      });
      return;
    }

    if (route.vue === 'reglage') {
      const jouer = () => aller({ vue: 'jouer' });
      nettoyer = afficherReglage(racine, catalogue, {
        surQuitter: jouer,
        surFin: (niveau) => {
          localStorage.setItem(CLE_NIVEAU, String(niveau));
          jouer();
        },
      });
      return;
    }

    if (route.vue === 'bienvenue') {
      afficherDepart(racine, {
        pseudo: identite?.pseudo,
        surPresentation: () => aller({ vue: 'presentation' }),
        surPorte: (porte) => {
          enregistrer(choisirPorte(progression, porte, new Date()));
          const lecon = porte === 'accueil' ? null : libelleProchaine(catalogue, progression);
          aller(porte === 'joue' ? { vue: 'positionnement' } : (lecon?.route ?? { vue: 'carte' }));
        },
      });
      return;
    }

    if (route.vue === 'presentation') {
      const o = { enLigne: EN_LIGNE, pseudo: identite?.pseudo, departAFaire: !aCommence(progression) };
      nettoyer = afficherPresentation(racine, {
        slides: slides(o),
        libelleFin: libelleFin(o),
        surFin: () => {
          aller({ vue: o.departAFaire ? 'bienvenue' : 'carte' });
        },
      });
      return;
    }

    if (route.vue === 'licences') {
      nettoyer = afficherLicences(racine, { surQuitter: () => aller({ vue: 'carte' }) });
      return;
    }

    if (route.vue === 'confidentialite') {
      nettoyer = afficherConfidentialite(racine, { surQuitter: () => aller({ vue: 'carte' }), identite });
      return;
    }

    if (route.vue === 'apparence') {
      nettoyer = afficherApparence(racine, { surQuitter: () => aller({ vue: 'carte' }) });
      return;
    }

    if (route.vue === 'repertoire') {
      nettoyer = afficherRepertoire(racine, catalogue, () => progression, { surQuitter: () => aller({ vue: 'carte' }), surExercice });
      return;
    }

    if (route.vue === 'jouer') {
      nettoyer = afficherJouer(racine, {
        progression: () => progression,
        enregistrer,
        partie: route.partie,
        // Sans « hashchange » : l'écran est déjà le bon.
        surPartie: (partie) => history.replaceState(null, '', versHash({ vue: 'jouer', partie })),
        surQuitter: () => aller({ vue: 'carte' }),
        surTheme: (theme) => aller({ vue: 'retravail', cible: { theme } }),
        surReglage: () => aller({ vue: 'reglage' }),
        surEchiquier,
      });
      return;
    }

    if (route.vue === 'parties') {
      nettoyer = afficherParties(racine, {
        progression: () => progression,
        enregistrer,
        partie: route.partie,
        surPartie: (partie) => history.replaceState(null, '', versHash({ vue: 'parties', partie })),
        surQuitter: () => aller({ vue: 'carte' }),
        ouvertures: () =>
          catalogue.niveaux.flatMap((n) => n.modules).filter((m) => m.repertoire && etatModule(catalogue, progression, m.id) !== 'verrouille'),
        travail: travailDuConseil,
        surEchiquier,
      });
      return;
    }

    if (route.vue === 'aveugle') {
      nettoyer = afficherAveugle(racine, catalogue, { surQuitter: () => aller({ vue: 'carte' }) });
      return;
    }

    if (route.vue === 'entrainement') {
      nettoyer = afficherEntrainement(racine, { surQuitter: () => aller({ vue: 'carte' }) });
      return;
    }

    if (route.vue === 'etape') {
      const t = trouverModule(route.moduleId);
      const etape = t?.module.etapes.find((e) => e.id === route.etape);
      if (!t || !etape) return rediriger({ vue: 'carte' });
      if (etatEtape(catalogue, progression, route.moduleId, route.etape) === 'verrouille') return refuser();
      if (rappelAutomatique(catalogue, progression, route.moduleId))
        return rediriger({ vue: 'rappel', moduleId: route.moduleId, etape: route.etape });
      const { niveau, module } = t;
      // Après une Évaluation ratée, on relit la Théorie ; à défaut, la première étape.
      const aRelire: IdEtape = (module.etapes.find((e) => e.id === 'theorie') ?? module.etapes[0]).id;
      document.title = `${etape.titre} — ${module.titre}`;
      nettoyer = afficherSequence(racine, {
        titre: etape.titre === 'Évaluation' ? `Évaluation — ${module.titre}` : etape.titre,
        filAriane: `Niveau ${niveau.numero} · ${niveau.titre} › ${module.titre} › ${etape.titre}`,
        blocs: etape.blocs,
        mode: etape.id === 'evaluation' ? 'evaluation' : 'etape',
        surTermine: (score) =>
          enregistrer(enregistrerTentative(progression, { moduleId: module.id, etape: etape.id }, score, new Date())),
        surQuitter: () => aller({ vue: 'niveau', niveau: niveau.numero }),
        retour: `Niveau ${niveau.numero}`,
        surSuivante: () => allerSuivante(niveau.numero),
        surRevoir: aRelire !== etape.id ? () => aller({ vue: 'etape', moduleId: module.id, etape: aRelire }) : undefined,
        // L'Histoire n'entre pas dans la Révision : ses questions ne font que vérifier la lecture.
        erreursRevues: etape.id !== 'histoire',
        surBonus: module.bonus.length ? () => aller({ vue: 'bonus', moduleId: module.id }) : undefined,
        surExercice,
        surSignaler: retours.ouvrir,
        surEchiquier,
      });
      return;
    }

    if (route.vue === 'examen') {
      const niveau = catalogue.niveaux.find((n) => n.numero === route.niveau);
      if (!niveau?.examen) return rediriger({ vue: 'carte' });
      const examen = niveau.examen;
      if (etatExamen(catalogue, progression, niveau.numero) === 'verrouille') return refuser();
      document.title = examen.titre;
      nettoyer = afficherSequence(racine, {
        titre: examen.titre,
        filAriane: `Niveau ${niveau.numero} · ${niveau.titre} › Examen de passage`,
        blocs: examen.blocs,
        mode: 'examen',
        surTermine: (score) => enregistrer(enregistrerTentative(progression, { niveau: niveau.numero }, score, new Date())),
        surQuitter: () => aller({ vue: 'niveau', niveau: niveau.numero }),
        retour: `Niveau ${niveau.numero}`,
        surSuivante: () => allerSuivante(niveau.numero),
        ...(niveau.numero >= 1 && { apresReussite: () => invitation('Et maintenant, va jouer', () => aller({ vue: 'parties' })) }),
        surExercice,
        surSignaler: retours.ouvrir,
        surEchiquier,
      });
      return;
    }

    if (route.vue === 'bonus') {
      const t = trouverModule(route.moduleId);
      if (!t || !t.module.bonus.length) return rediriger({ vue: 'carte' });
      if (etatModule(catalogue, progression, route.moduleId) === 'verrouille') return refuser();
      const blocs: Bloc[] = exercicesSupplementaires(t.module, progression, melanger);
      nettoyer = afficherSequence(racine, {
        titre: `Exercices supplémentaires — ${t.module.titre}`,
        filAriane: `Niveau ${t.niveau.numero} · ${t.niveau.titre} › ${t.module.titre} › Exercices supplémentaires`,
        blocs,
        mode: 'bonus',
        surTermine: () => {},
        surQuitter: () => aller({ vue: 'niveau', niveau: t.niveau.numero }),
        retour: `Niveau ${t.niveau.numero}`,
        surExercice,
        surSignaler: retours.ouvrir,
        surEchiquier,
      });
      return;
    }

    if (route.vue === 'rappel') {
      const t = trouverModule(route.moduleId);
      if (!t) return rediriger({ vue: 'carte' });
      if (etatModule(catalogue, progression, route.moduleId) === 'verrouille') return refuser();
      const ensuite = () => aller(destinationApresRappel(catalogue, progression, route.moduleId, route.etape));
      const precedent = modulePrecedent(catalogue, route.moduleId);
      if (!precedent || !precedent.aRetenir.length) return ensuite();
      // Marqué vu dès l'affichage : quelle que soit la sortie, il ne reviendra pas tout seul.
      enregistrer(marquerRappelVu(progression, route.moduleId, new Date()));
      document.title = `Rappel — ${precedent.titre}`;
      nettoyer = afficherSequence(racine, {
        titre: `Rappel — ${precedent.titre}`,
        filAriane: `Niveau ${t.niveau.numero} · ${t.niveau.titre} › ${t.module.titre} › Rappel`,
        blocs: [...precedent.aRetenir, ...exercicesDuRappel(catalogue, precedent, progression)],
        mode: 'rappel',
        surTermine: () => {},
        surQuitter: () => aller({ vue: 'niveau', niveau: t.niveau.numero }),
        retour: `Niveau ${t.niveau.numero}`,
        surSuivante: ensuite,
        surPasser: ensuite,
        surExercice,
        surSignaler: retours.ouvrir,
        surEchiquier,
      });
    }
  }

  window.addEventListener('hashchange', afficher);
  // Tant qu'il n'a rien commencé : les trois portes.
  if (!aCommence(progression)) aller({ vue: 'bienvenue' });
  else afficher();
}

/** En ligne : un pseudo reconnu par le serveur avant tout ; en local, rien ne change. */
async function identifier(): Promise<Identite | null> {
  if (!EN_LIGNE) return null;
  const connue = lireIdentite(window.localStorage);
  const reconnue = async () => (await verifierIdentite(window.fetch.bind(window), connue!)) !== 'refuse';
  if (connue && (await reconnue())) return connue;
  /** La progression gardée ici suit l'élève sous un autre pseudo, s'il l'a demandé. */
  let reprendre = false;
  if (connue) {
    // L'ancien pseudo n'est remplacé qu'à la création du nouveau : recharger la page ramène ici.
    const autrePseudo = await new Promise<boolean>((resoudre) => {
      const fermer = afficherRefus(racine, {
        pseudo: connue.pseudo,
        progression: progressionGardee(window.localStorage),
        reessayer: async () => {
          if (!(await reconnue())) return false;
          fermer();
          resoudre(false);
          return true;
        },
        surAutrePseudo: (r) => {
          reprendre = r;
          fermer();
          resoudre(true);
        },
      });
    });
    if (!autrePseudo) return connue;
  }
  // Avant d'avoir un pseudo, on peut lire la page des données et des droits (lien de l'accueil), puis revenir.
  return new Promise((resoudre) => {
    const montrerPage = () => {
      const fermerPage = afficherConfidentialite(racine, {
        identite: null,
        libelleRetour: '← Retour',
        surQuitter: () => {
          fermerPage();
          history.replaceState(null, '', window.location.pathname + window.location.search);
          montrerAccueil();
        },
      });
    };
    const montrerAccueil = () => {
      const surHash = () => {
        if (analyserRoute(window.location.hash).vue !== 'confidentialite') return;
        window.removeEventListener('hashchange', surHash);
        fermer();
        montrerPage();
      };
      window.addEventListener('hashchange', surHash);
      const fermer = afficherAccueil(racine, {
        surIdentite: (i) => {
          window.removeEventListener('hashchange', surHash);
          fermer();
          // Un autre pseudo sur ce navigateur n'hérite de la progression précédente que si l'élève l'a voulu.
          if (connue && !reprendre && cleDePseudo(connue.pseudo) !== cleDePseudo(i.pseudo)) window.localStorage.removeItem('academie.progression');
          resoudre(i);
        },
      });
    };
    if (analyserRoute(window.location.hash).vue === 'confidentialite') montrerPage();
    else montrerAccueil();
  });
}

identifier().then(demarrer).catch((e) => {
  console.error(e);
  racine.innerHTML =
    '<main class="carte"><h1>Impossible de charger l’Académie</h1><p>Relance l’app avec « Académie.command ». Si le problème persiste, reconstruis-la avec <code>npm run build</code>.</p></main>';
});
