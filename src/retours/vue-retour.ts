/*
 * Bouton « Signaler » toujours visible et fenêtre de retour.
 * Le contexte (page, passage, échiquier, fenêtre) est joint automatiquement.
 */
import { creerEnvoiRetours, creerIdRetour, type Retour } from './retours';

/** Contexte d'un passage précis, fourni par le bouton de signalement du bloc. */
export interface ContexteBloc {
  bloc: string;
  extrait?: string;
  fenBloc?: string;
  fenEchiquier?: string;
  exercice?: string;
}

const TEXTE_MAX = 5000;

export function installerRetours(
  racine: HTMLElement,
  o: {
    envoi: ReturnType<typeof creerEnvoiRetours>;
    decrire: () => { ou: string; route: string };
    echiquier: () => string | undefined;
  },
): { ouvrir(ctx?: ContexteBloc): void } {
  const bouton = document.createElement('button');
  bouton.type = 'button';
  bouton.className = 'bouton-retour-general';
  bouton.textContent = 'Signaler';
  bouton.title = 'Signaler un problème ou une idée';
  bouton.setAttribute('aria-label', 'Signaler un problème ou une idée');

  const fenetre = document.createElement('dialog');
  fenetre.className = 'fenetre-retour';
  fenetre.innerHTML = `
    <form method="dialog">
      <h2>Ton retour</h2>
      <p class="fenetre-retour-contexte"></p>
      <textarea maxlength="${TEXTE_MAX}" rows="6" placeholder="Ce qui t'a gêné, ce qui manque, une idée…"></textarea>
      <div class="bloc-actions">
        <button type="submit" class="bouton bouton-principal" value="envoyer" disabled>Envoyer</button>
        <button type="button" class="bouton" data-role="annuler">Annuler</button>
      </div>
    </form>`;
  const contexte = fenetre.querySelector<HTMLElement>('.fenetre-retour-contexte')!;
  const saisie = fenetre.querySelector('textarea')!;
  const envoyer = fenetre.querySelector<HTMLButtonElement>('button[value="envoyer"]')!;
  const annuler = fenetre.querySelector<HTMLButtonElement>('[data-role="annuler"]')!;

  const avis = document.createElement('div');
  avis.className = 'avis-retour';
  avis.setAttribute('role', 'status');

  document.body.append(bouton, fenetre, avis);
  void racine;

  let enCours: { ou: string; route: string; bloc?: ContexteBloc; fenEchiquier?: string } | null = null;
  let minuterie: ReturnType<typeof setTimeout> | undefined;

  const montrerAvis = (message: string) => {
    avis.textContent = message;
    avis.classList.add('visible');
    clearTimeout(minuterie);
    minuterie = setTimeout(() => avis.classList.remove('visible'), 3500);
  };

  function ouvrir(ctx?: ContexteBloc) {
    const { ou, route } = o.decrire();
    enCours = { ou, route, bloc: ctx, fenEchiquier: ctx?.fenEchiquier ?? o.echiquier() };
    contexte.textContent = ctx ? `${ou} · ${ctx.bloc}` : ou;
    saisie.value = '';
    envoyer.disabled = true;
    fenetre.showModal();
    saisie.focus();
  }

  bouton.addEventListener('click', () => ouvrir());
  saisie.addEventListener('input', () => (envoyer.disabled = !saisie.value.trim()));
  annuler.addEventListener('click', () => fenetre.close());
  // Les raccourcis de l'app (D, Échap du glossaire) ne doivent pas réagir pendant la saisie.
  fenetre.addEventListener('keydown', (e) => {
    e.stopPropagation();
    if (e.key === 'Escape') {
      e.preventDefault();
      fenetre.close();
    }
  });
  fenetre.addEventListener('click', (e) => {
    if (e.target === fenetre) fenetre.close(); // clic sur le fond
  });

  fenetre.querySelector('form')!.addEventListener('submit', (e) => {
    e.preventDefault();
    const texte = saisie.value.trim();
    if (!texte || !enCours) return;
    const { ou, route, bloc, fenEchiquier } = enCours;
    const maintenant = new Date();
    const deux = (x: number) => String(x).padStart(2, '0');
    const r: Retour = {
      id: creerIdRetour(maintenant),
      texte,
      // Heure locale, lisible dans le compte rendu : « 2026-12-06 15:30 ».
      date: `${maintenant.getFullYear()}-${deux(maintenant.getMonth() + 1)}-${deux(maintenant.getDate())} ${deux(maintenant.getHours())}:${deux(maintenant.getMinutes())}`,
      ou,
      route,
      fenetre: `${window.innerWidth}×${window.innerHeight}`,
    };
    if (bloc) {
      r.bloc = bloc.bloc;
      if (bloc.extrait) r.extrait = bloc.extrait;
      if (bloc.fenBloc) r.fenBloc = bloc.fenBloc;
      if (bloc.exercice) r.exercice = bloc.exercice;
    }
    if (fenEchiquier) r.fenEchiquier = fenEchiquier;
    fenetre.close();
    enCours = null;
    void o.envoi.envoyer(r).then((etat) =>
      montrerAvis(etat === 'envoye' ? 'Merci, c’est noté.' : 'Gardé : il partira dès que le serveur répond.'),
    );
  });

  return { ouvrir };
}
