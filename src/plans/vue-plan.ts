/** Le bloc « Que jouerais-tu ? » : trois plans, un coup sur l'échiquier commun, puis les explications. */
import type { BlocPlan, PlanPropose } from '../contenu/types';
import type { Echiquier } from '../echiquier/echiquier';
import { ordreDesChoix } from '../exercices/qcm';
import { sanFrancais } from '../jeu/analyse';
import { ouvrirPartie } from '../jeu/vue-partie';
import { juger, texteCoutCoup } from './plans';

export interface OptionsVuePlan {
  echiquier: Echiquier;
  legende: HTMLElement;
  /** (Re)prend l'échiquier pour ce bloc, puis appelle `lancer`. */
  reprendre: () => void;
  surFaute: () => void;
  /** Position terminée (une seule fois). */
  surResolu: () => void;
  surSuivant: () => void;
  lecon: { titre: string; hash: string } | null;
}

export interface VuePlan {
  element: HTMLElement;
  /** Affiche la position et attend un coup si un plan est choisi ; `perime` devient vrai quand l'échiquier sert ailleurs. */
  lancer: (perime: () => boolean) => Promise<void>;
}

const NOMS_VALEUR = { bon: 'Bon plan', jouable: 'Jouable', non: 'À écarter' } as const;
/** Essais manqués avant de proposer la réponse. */
const ESSAIS_AVANT_REPONSE = 2;
const attendre = (ms: number) => new Promise((r) => setTimeout(r, ms));

function el<K extends keyof HTMLElementTagNameMap>(tag: K, classe = '', html = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  e.innerHTML = html;
  return e;
}

export function creerVuePlan(b: BlocPlan, o: OptionsVuePlan): VuePlan {
  const blancs = b.fen.split(' ')[1] === 'w';
  let choisi: string | null = null;
  let coupFinal: string | null = null;
  let essais = 0;

  const s = el('section', 'bloc bloc-exercice bloc-plan');
  const choix = el('div', 'qcm-choix');
  choix.setAttribute('role', 'group');
  choix.setAttribute('aria-label', 'Plans proposés');
  const consigne = el('p', 'plan-consigne');
  const retour = el('div', 'bloc-retour');
  retour.setAttribute('aria-live', 'polite');
  const actions = el('div', 'bloc-actions');
  const reponse = el('button', 'bouton bloc-masque', 'Voir la réponse');
  reponse.type = 'button';
  actions.appendChild(reponse);
  const bilan = el('div', 'plan-bilan bloc-masque');
  s.append(
    el('div', 'bloc-etiquette', 'Que jouerais-tu ?'),
    el('span', 'statut-exercice'),
    el('p', '', `Tu as les ${blancs ? 'Blancs' : 'Noirs'}. Quel est ton plan ?`),
    choix, consigne, retour, actions, bilan,
  );

  const boutons = new Map<string, HTMLButtonElement>();
  const majChoix = () => {
    for (const [id, x] of boutons) x.setAttribute('aria-pressed', String(id === choisi));
    consigne.textContent = coupFinal ? '' : choisi ? 'Maintenant, joue le premier coup de ce plan sur l’échiquier.' : 'Choisis un plan, puis joue ton coup.';
  };
  for (const p of ordreDesChoix(b.plans)) {
    const x = el('button', '', p.html);
    x.type = 'button';
    x.addEventListener('click', () => {
      choisi = p.id;
      dire('', '');
      majChoix();
      o.reprendre();
    });
    boutons.set(p.id, x);
    choix.appendChild(x);
  }

  const dire = (classe: string, html: string) => {
    retour.className = `bloc-retour ${classe}`;
    retour.innerHTML = html;
  };

  const montrerBilan = () => {
    const ligne = (p: PlanPropose) => {
      const coups = p.coups.map((u) => sanFrancais(b.fen, u)).join(' ou ');
      return el('div', `plan-raison plan-${p.valeur}`, `<p class="plan-raison-titre"><strong>${NOMS_VALEUR[p.valeur]}</strong> · ${p.html} <span class="plan-coups">${coups}</span></p><p>${p.pourquoiHtml}</p>`);
    };
    const ordre = ['bon', 'jouable', 'non'];
    bilan.replaceChildren(...[...b.plans].sort((x, y) => ordre.indexOf(x.valeur) - ordre.indexOf(y.valeur)).map(ligne));
    const suite = el('div', 'bloc-actions');
    const suivant = el('button', 'bouton bouton-principal', 'Continuer →');
    suivant.type = 'button';
    suivant.addEventListener('click', o.surSuivant);
    suite.appendChild(suivant);
    if (b.objectif) {
      const jouer = el('button', 'bouton', 'Joue ce plan');
      jouer.type = 'button';
      jouer.addEventListener('click', () => ouvrirPartie(b.fen, blancs ? 'white' : 'black', b.objectif));
      suite.appendChild(jouer);
    }
    if (o.lecon) {
      const a = el('a', 'bouton');
      a.href = o.lecon.hash;
      a.textContent = `La leçon : ${o.lecon.titre}`;
      suite.appendChild(a);
    }
    bilan.appendChild(suite);
    bilan.classList.remove('bloc-masque');
  };

  const conclure = (coup: string) => {
    coupFinal = coup;
    for (const x of boutons.values()) x.disabled = true;
    for (const p of b.plans) boutons.get(p.id)!.classList.toggle('choix-juste', p.valeur !== 'non');
    reponse.classList.add('bloc-masque');
    o.legende.textContent = '';
    majChoix();
    montrerBilan();
    o.surResolu();
  };

  const manque = () => {
    if (++essais >= ESSAIS_AVANT_REPONSE) reponse.classList.remove('bloc-masque');
  };

  reponse.addEventListener('click', () => {
    const bon = b.plans.find((p) => p.valeur === 'bon')!;
    const coup = bon.coups[0]; // le plus parlant, cité en premier par l'auteur
    o.surFaute();
    choisi = bon.id;
    dire('', `Réponse : ${bon.html} Premier coup : ${sanFrancais(b.fen, coup)}.`);
    conclure(coup);
    o.reprendre();
  });

  async function lancer(perime: () => boolean): Promise<void> {
    const afficher = () => o.echiquier.afficher({ fen: b.fen }, blancs ? 'white' : 'black');
    afficher();
    if (coupFinal) {
      o.legende.textContent = '';
      o.echiquier.jouer(coupFinal);
      return;
    }
    o.legende.textContent = blancs ? 'Les Blancs jouent.' : 'Les Noirs jouent.';
    while (choisi) {
      const plan = b.plans.find((p) => p.id === choisi)!;
      const uci = await o.echiquier.attendreCoup();
      if (perime()) return;
      const san = sanFrancais(b.fen, uci);
      const verdict = juger(b, plan.id, uci);
      if (verdict.type === 'lance') {
        o.echiquier.signaler('juste');
        dire('retour-juste', plan.valeur === 'bon' ? `Oui : ${san} lance le bon plan.` : `Oui : ${san} lance un plan jouable. Un autre est plus naturel ici.`);
        conclure(uci);
        return;
      }
      manque();
      if (verdict.type === 'autre-idee') {
        dire('', `${san} est un bon coup, mais il sert une autre idée. Quel coup lance ton plan ? Cet essai ne compte pas.`);
        await attendre(700);
        if (perime()) return;
        afficher();
        continue;
      }
      o.surFaute();
      o.echiquier.signaler('faux');
      if (verdict.type === 'couteux') dire('retour-faux', `${san} : ${texteCoutCoup(verdict.cout).replace('Ce', 'ce')} Cherche un autre coup pour ce plan.`);
      else {
        dire('retour-faux', `Ce plan ne convient pas ici. ${plan.pourquoiHtml} Choisis-en un autre.`);
        const x = boutons.get(plan.id)!;
        x.disabled = true;
        x.classList.add('choix-faux');
        choisi = null;
        majChoix();
      }
      await attendre(400);
      if (perime()) return;
    }
  }

  majChoix();
  return { element: s, lancer };
}
