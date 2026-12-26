/** Construit public/contenu/catalogue.json à partir du dossier contenu/. */
import { mkdirSync, readdirSync, readFileSync, writeFileSync, existsSync, copyFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';
import type { Catalogue, GroupeModules, Niveau } from '../../src/contenu/types';
import { creerMoteur, type Moteur } from '../moteur/stockfish';
import { verifierCatalogue, type Analyseur, type Cache } from '../moteur/verifier';
import { appliquerCouts } from '../moteur/plans';
import { analyserExamen, analyserGlossaire, analyserModule, analyserPlans, ErreurContenu } from './analyser';

export function construire(dossierContenu: string): Catalogue {
  const fichierGlossaire = join(dossierContenu, 'glossaire.md');
  const glossaire = existsSync(fichierGlossaire) ? analyserGlossaire(readFileSync(fichierGlossaire, 'utf8')) : {};
  const cles = new Set(Object.keys(glossaire));

  const dossiersNiveaux = readdirSync(dossierContenu, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^niveau-\d+$/.test(d.name))
    .map((d) => ({ nom: d.name, numero: Number(d.name.slice('niveau-'.length)) }))
    .sort((a, b) => a.numero - b.numero);

  const niveaux: Niveau[] = [];
  const idsVus = new Set<string>();
  for (const { nom, numero } of dossiersNiveaux) {
    const dossier = join(dossierContenu, nom);
    const meta = (parseYaml(readFileSync(join(dossier, 'niveau.yaml'), 'utf8')) ?? {}) as { titre?: string; enConstruction?: boolean; ordreLibre?: boolean; groupes?: unknown };
    if (!meta.titre) throw new ErreurContenu(`${nom}/niveau.yaml : titre manquant`);
    const modules = readdirSync(dossier)
      .filter((f) => f.endsWith('.md') && f !== 'examen.md' && f !== 'plans.md')
      .map((f) => analyserModule(readFileSync(join(dossier, f), 'utf8'), numero, cles, `${nom}/${f}`))
      .sort((a, b) => a.ordre - b.ordre);
    for (const m of modules) {
      if (idsVus.has(m.id)) throw new ErreurContenu(`identifiant de module en double : ${m.id}`);
      idsVus.add(m.id);
    }
    const groupes = verifierGroupes(meta.groupes, modules.map((m) => m.id), nom);
    const fichierPlans = join(dossier, 'plans.md');
    const plans = existsSync(fichierPlans)
      ? analyserPlans(readFileSync(fichierPlans, 'utf8'), cles, new Set(modules.map((m) => m.id)), `${nom}/plans.md`)
      : undefined;
    const options = { ...(plans ? { plans } : {}), ...(meta.ordreLibre === true ? { ordreLibre: true } : {}), ...(groupes ? { groupes } : {}) };
    const fichierExamen = join(dossier, 'examen.md');
    if (meta.enConstruction === true) {
      // Livré par parties : pas d'examen tant que le niveau n'est pas complet.
      if (existsSync(fichierExamen)) throw new ErreurContenu(`${nom} : un niveau en construction n'a pas d'examen`);
      niveaux.push({ numero, titre: meta.titre, modules, enConstruction: true, ...options });
      continue;
    }
    if (!existsSync(fichierExamen)) throw new ErreurContenu(`${nom} : examen.md manquant`);
    const examen = analyserExamen(readFileSync(fichierExamen, 'utf8'), numero, cles, `${nom}/examen.md`);
    niveaux.push({ numero, titre: meta.titre, modules, examen, ...options });
  }
  return { niveaux, glossaire };
}

/** Groupes de `niveau.yaml` : un module oublié disparaîtrait de la page du niveau, donc chacun doit y être une seule fois. */
export function verifierGroupes(groupes: unknown, ids: string[], source: string): GroupeModules[] | undefined {
  if (groupes === undefined) return undefined;
  const erreur = (m: string) => new ErreurContenu(`${source}/niveau.yaml : ${m}`);
  if (!Array.isArray(groupes)) throw erreur('« groupes » doit être une liste');
  const restants = new Set(ids);
  const resultat = (groupes as Partial<GroupeModules>[]).map((g) => {
    if (typeof g?.titre !== 'string' || !g.titre) throw erreur('groupe sans titre');
    if (!Array.isArray(g.modules) || !g.modules.length) throw erreur(`groupe « ${g.titre} » sans module`);
    for (const id of g.modules) if (!restants.delete(id)) throw erreur(`groupe « ${g.titre} » : module inconnu ou en double « ${id} »`);
    return { titre: g.titre, modules: g.modules };
  });
  if (restants.size) throw erreur(`aucun groupe pour ${[...restants].map((id) => `« ${id} »`).join(', ')}`);
  return resultat;
}

/** Cache JSON lisible : clés triées, une entrée par ligne (diffs git propres). */
function ecrireCache(fichier: string, cache: Cache) {
  const lignes = Object.keys(cache)
    .sort()
    .map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(cache[k])}`);
  writeFileSync(fichier, lignes.length ? `{\n${lignes.join(',\n')}\n}\n` : '{}\n');
}

async function principal(racine: string, sansMoteur: boolean): Promise<number> {
  const catalogue = construire(join(racine, 'contenu'));

  const fichierCache = join(racine, 'contenu', 'verifications.json');
  const cache: Cache = existsSync(fichierCache) ? JSON.parse(readFileSync(fichierCache, 'utf8')) : {};
  let analysesConnues = cache;
  if (sansMoteur) {
    console.log('Vérification moteur ignorée (--sans-moteur).');
  } else {
    // Le moteur ne démarre qu'à la première position absente du cache.
    let moteur = null as Promise<Moteur> | null;
    const analyser: Analyseur = async (fen, o) => (await (moteur ??= creerMoteur())).analyser(fen, o);
    let resultat;
    try {
      resultat = await verifierCatalogue(catalogue, analyser, cache);
    } finally {
      if (moteur) (await moteur).terminer();
    }
    const { problemes, analyses } = resultat;
    ecrireCache(fichierCache, resultat.cache);
    analysesConnues = resultat.cache;
    console.log(`Vérification moteur : ${analyses} analyse(s), ${problemes.length} problème(s).`);
    if (problemes.length) {
      for (const p of problemes) console.error(`✗ ${p.ou}${p.id ? ` [${p.id}]` : ''} ${p.fen}\n  ${p.raison}`);
      console.error('Catalogue non écrit : corrige le contenu puis relance.');
      return 1;
    }
  }

  const sansCout = appliquerCouts(catalogue, analysesConnues);
  if (sansCout.length) console.warn(`Coût des coups inconnu pour ${sansCout.join(', ')} : lance « npm run contenu ».`);

  const sortie = join(racine, 'public', 'contenu');
  mkdirSync(sortie, { recursive: true });
  writeFileSync(join(sortie, 'catalogue.json'), JSON.stringify(catalogue));
  copierMoteur(racine);
  const nbModules = catalogue.niveaux.reduce((n, niv) => n + niv.modules.length, 0);
  console.log(`Catalogue construit : ${catalogue.niveaux.length} niveau(x), ${nbModules} module(s).`);
  return 0;
}

/** Stockfish « lite » à un seul thread, pour jouer dans le navigateur : le .wasm porte le nom du .js. */
export function copierMoteur(racine: string): void {
  const source = join(racine, 'node_modules', 'stockfish');
  const sortie = join(racine, 'public', 'moteur');
  mkdirSync(sortie, { recursive: true });
  copyFileSync(join(source, 'bin', 'stockfish-19-lite-single.js'), join(sortie, 'stockfish.js'));
  copyFileSync(join(source, 'bin', 'stockfish-19-lite-single.wasm'), join(sortie, 'stockfish.wasm'));
  copyFileSync(join(source, 'Copying.txt'), join(sortie, 'Copying.txt'));
}

const estPrincipal = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (estPrincipal) {
  const racine = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
  principal(racine, process.argv.includes('--sans-moteur')).then(
    (code) => process.exit(code),
    (e) => {
      console.error(e instanceof ErreurContenu ? `Erreur de contenu : ${e.message}` : e);
      process.exit(1);
    },
  );
}
