/** Construit public/contenu/catalogue.json à partir du dossier contenu/. */
import { mkdirSync, readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';
import type { Catalogue, Niveau } from '../../src/contenu/types';
import { analyserExamen, analyserGlossaire, analyserModule, ErreurContenu } from './analyser';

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
    const meta = (parseYaml(readFileSync(join(dossier, 'niveau.yaml'), 'utf8')) ?? {}) as { titre?: string };
    if (!meta.titre) throw new ErreurContenu(`${nom}/niveau.yaml : titre manquant`);
    const modules = readdirSync(dossier)
      .filter((f) => f.endsWith('.md') && f !== 'examen.md')
      .map((f) => analyserModule(readFileSync(join(dossier, f), 'utf8'), numero, cles, `${nom}/${f}`))
      .sort((a, b) => a.ordre - b.ordre);
    for (const m of modules) {
      if (idsVus.has(m.id)) throw new ErreurContenu(`identifiant de module en double : ${m.id}`);
      idsVus.add(m.id);
    }
    const fichierExamen = join(dossier, 'examen.md');
    if (!existsSync(fichierExamen)) throw new ErreurContenu(`${nom} : examen.md manquant`);
    const examen = analyserExamen(readFileSync(fichierExamen, 'utf8'), numero, cles, `${nom}/examen.md`);
    niveaux.push({ numero, titre: meta.titre, modules, examen });
  }
  return { niveaux, glossaire };
}

const estPrincipal = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (estPrincipal) {
  const racine = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
  try {
    const catalogue = construire(join(racine, 'contenu'));
    const sortie = join(racine, 'public', 'contenu');
    mkdirSync(sortie, { recursive: true });
    writeFileSync(join(sortie, 'catalogue.json'), JSON.stringify(catalogue));
    const nbModules = catalogue.niveaux.reduce((n, niv) => n + niv.modules.length, 0);
    console.log(`Catalogue construit : ${catalogue.niveaux.length} niveau(x), ${nbModules} module(s).`);
  } catch (e) {
    console.error(e instanceof ErreurContenu ? `Erreur de contenu : ${e.message}` : e);
    process.exit(1);
  }
}
