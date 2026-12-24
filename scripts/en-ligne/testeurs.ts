/*
 * Suivi des testeurs de la version en ligne.
 *   npm run testeurs                    → tableau des testeurs et exercices les plus ratés
 *   npm run testeurs -- liberer <pseudo> → rend un pseudo de nouveau disponible (sa progression est gardée)
 * Configuration : sauvegarde/en-ligne.json = {"url": "https://…", "cleAdmin": "…"}
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { lignesTesteurs, plusRates, type Testeur } from '../../src/en-ligne/suivi';
import { niveauxDuTest } from '../../src/positionnement/positionnement';
import { construire } from '../contenu/construire';

function configuration(): { url: string; cle: string } {
  // ACADEMIE_SAUVEGARDE : autre dossier (essais sans toucher à la vraie sauvegarde).
  const dossier = process.env.ACADEMIE_SAUVEGARDE || join(import.meta.dirname, '..', '..', 'sauvegarde');
  const chemin = join(dossier, 'en-ligne.json');
  try {
    const c = JSON.parse(readFileSync(chemin, 'utf8')) as { url: string; cleAdmin: string };
    return { url: c.url.replace(/\/+$/, ''), cle: c.cleAdmin };
  } catch {
    console.error(`Configuration absente ou illisible : ${chemin}`);
    process.exit(1);
  }
}

async function main() {
  const { url, cle } = configuration();
  const auth = { Authorization: `Bearer ${cle}` };
  const [commande, pseudo] = process.argv.slice(2);

  if (commande === 'liberer') {
    if (!pseudo) {
      console.error('Usage : npm run testeurs -- liberer <pseudo>');
      process.exit(1);
    }
    const r = await fetch(`${url}/api/admin/liberer`, { method: 'POST', headers: { ...auth, 'Content-Type': 'application/json' }, body: JSON.stringify({ pseudo }) });
    console.log(r.status === 204 ? `« ${pseudo} » est de nouveau disponible.` : r.status === 404 ? `Pseudo inconnu : « ${pseudo} ».` : `Erreur ${r.status}.`);
    return;
  }

  const r = await fetch(`${url}/api/admin/testeurs`, { headers: auth });
  if (!r.ok) throw new Error(`Erreur ${r.status}`);
  const testeurs = (await r.json()) as Testeur[];
  const nbNiveaux = niveauxDuTest(construire(join(import.meta.dirname, '..', '..', 'contenu'))).length;
  console.log(`${testeurs.length} testeur${testeurs.length > 1 ? 's' : ''}\n`);
  console.table(
    lignesTesteurs(testeurs, nbNiveaux).map((l) => ({
      Pseudo: l.pseudo,
      'Inscrit le': l.inscrit,
      'Départ': l.depart,
      'Étapes validées': l.etapes,
      'Dernier passage': l.dernier,
    })),
  );
  const rates = plusRates(testeurs, 5);
  if (rates.length) {
    console.log('\nExercices les plus ratés :');
    for (const x of rates) console.log(`  ${x.id} — raté par ${x.rates} sur ${x.faits}`);
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
