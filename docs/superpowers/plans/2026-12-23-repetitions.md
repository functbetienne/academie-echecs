# Répétitions Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a « Répétitions » exercise to Mon répertoire that chains line recitations in a series (Toutes / Mes ★ / Une seule) with automatic sequencing, progress, stop and a final summary.

**Architecture:** A DOM-free module `src/repertoire/repetitions.ts` owns the series state (queue, retries, streak, which recitation counts for spaced repetition, progress text, summary) and is unit-tested. `vue-repertoire.ts` extracts its existing recitation loop into a reusable `reciterLigne` function used by both « Réciter » and the new series runner.

**Tech Stack:** TypeScript, Vite, Vitest (node environment), chess.js.

**Spec:** docs/superpowers/specs/2026-12-23-repetitions-design.md

## Global Constraints

- All UI text in French; write « dame », never « reine »; no violent words.
- Only the first recitation of each opening within a series calls `surExercice` (spaced repetition).
- « Une seule » ends after 3 consecutive faultless recitations; a fault resets the streak to 0.
- « Toutes » / « Mes ★ »: order of `ouverturesProposees` (★ first, then due); a line with ≥1 fault is re-queued at the end until recited faultlessly.
- After building online, rebuild local dist with `npx vite build`.
- Test on the copy `.superpowers/verif-app` (port 8766), never the real `sauvegarde/`.

## Review Focus

1. « Mes ★ » with no starred opening: the option must be disabled with an explanation, never start an empty series.
2. « Arrêter » mid-line, or leaving the page mid-series: no further `surExercice`, no stray timers moving the board (the `generation` guard must cover the auto-advance pause).
3. A line failed several times in « Toutes »: counted once for spacing (as failed), re-queued each time, appears in the summary with its pass count.
4. « Une seule » with a fault on the 3rd pass: streak back to 0, progress shows ○○○, the series continues.
5. Recitation behaviour inside a series identical to « Réciter » (retry, hint, solution, playable deviation).

---

### Task 1: Series logic

**Files:**
- Create: `src/repertoire/repetitions.ts`
- Test: `tests/repertoire/repetitions.test.ts`

**Interfaces:**
- Produces:
  ```ts
  export type Serie = 'toutes' | 'etoiles' | 'une';
  export const SANS_FAUTE_REQUIS = 3;
  export interface EtatSerie {
    serie: Serie;
    file: string[];                      // module ids still to recite, head = next
    total: number;                       // distinct openings in the series
    passages: Record<string, number>;    // recitations done per id
    reussiesDuPremierCoup: string[];     // ids faultless on their first pass
    enchaines: number;                   // 'une': current faultless streak
  }
  export function demarrerSerie(serie: Serie, proposees: { id: string; marquee: boolean }[], choisie: string): EtatSerie | null; // null if empty (e.g. 'etoiles' without ★)
  export function prochaine(e: EtatSerie): string | null;
  export function enregistrerPassage(e: EtatSerie, id: string, reussi: boolean): { etat: EtatSerie; compteEspacement: boolean };
  export function avancement(e: EtatSerie): string;   // 'toutes'/'etoiles': "3 sur 9" (validated distinct openings, then total); 'une': "✓✓○"
  export function bilan(e: EtatSerie): { duPremierCoup: string[]; plusieurs: { id: string; passages: number }[] };
  ```
  Pure functions; `enregistrerPassage` returns a new state (no mutation of the argument).

- [ ] **Step 1: Write the failing tests** in `tests/repertoire/repetitions.test.ts`:
  - `demarrerSerie('toutes', [a★,b,c], 'b')` → `file` `['a','b','c']`, `total` 3.
  - `demarrerSerie('etoiles', [a★,b,c★], 'b')` → `file` `['a','c']`; with no ★ → `null`.
  - `demarrerSerie('une', [a,b], 'b')` → `file` `['b']`, `total` 1.
  - toutes: pass `a` faulty → `compteEspacement` true, `file` `['b','c','a']`; pass `a` again faultless → `compteEspacement` false, `a` removed; `bilan` → `plusieurs` `[{id:'a',passages:2}]`, `duPremierCoup` excludes `a`.
  - toutes: `avancement` is `"0 sur 3"` at start, `"1 sur 3"` after one faultless pass; `prochaine` is `null` once all passed.
  - une: three faultless passes → `prochaine` null, `avancement` `"✓✓✓"`; pass 1 ok, pass 2 faulty → `enchaines` 0, `avancement` `"○○○"`, `prochaine` `'b'`; only the very first pass has `compteEspacement` true.
  - the input state is unchanged after `enregistrerPassage` (deep-equal to a clone taken before).

- [ ] **Step 2: Run** `npx vitest run tests/repertoire/repetitions.test.ts` — Expected: FAIL (module not found).

- [ ] **Step 3: Implement** `src/repertoire/repetitions.ts` per the interface. `compteEspacement` = `passages[id]` was 0 before this pass. For 'une': on success `enchaines+1`, the id stays at the head until `enchaines === SANS_FAUTE_REQUIS` (then `file` empties); on fault `enchaines = 0`.

- [ ] **Step 4: Run** the same command — Expected: PASS. Then `npx vitest run && npx tsc --noEmit -p .` — Expected: all pass.

- [ ] **Step 5: Commit**
  ```bash
  git add src/repertoire/repetitions.ts tests/repertoire/repetitions.test.ts
  git commit -m "Répétitions : logique des séries"
  ```

### Task 2: Series in the page, and the slide

**Files:**
- Modify: `src/repertoire/vue-repertoire.ts`
- Modify: `src/style.css` (progress line only, if needed)
- Modify: `src/presentation/slides.ts`, `tests/presentation/slides.test.ts`

**Interfaces:**
- Consumes: everything Task 1 produces; existing `ouverturesProposees`, `ligneDe`, `idRepertoire`, `groupe`.
- Internal: extract from `jouer` an `async function reciterLigne(l: Ligne, zoneMessages): Promise<{ fautes: number; ecarts: number } | null>` (null = interrupted by `generation`), used by « Réciter » (unchanged behaviour and texts) and by the series.

- [ ] **Step 1: Slide test first.** In `tests/presentation/slides.test.ts` add: slide 4 (index 3) has a point titled « Mon répertoire » whose `texte` contains « Répétitions ». Run `npx vitest run tests/presentation` — Expected: FAIL.

- [ ] **Step 2:** In `slides.ts`, set that point's text to `'Tes ouvertures, à réciter, ou en boucle avec Répétitions.'`. Run again — Expected: PASS.

- [ ] **Step 3: Page.** In `reglages()`:
  - `Mode` gains `'repetitions'`; the « Exercice » group gets a third option `['repetitions', 'Répétitions']`.
  - When `repetitions` is selected, show a second group « Série » with `toutes` « Toutes », `etoiles` « Mes ★ », `une` « Une seule » (default `toutes`). If no proposée is marquee, the « Mes ★ » button is `disabled` and the help text says « Marque une ouverture d'une ★ pour la réviser ici. » when hovered/explained in the help line.
  - Help text for repetitions: « Les lignes s'enchaînent ; une ligne ratée revient en fin de série. Seule la première récitation de chaque ouverture compte pour ses révisions. » ; for `une`: « La même ligne jusqu'à trois récitations sans faute d'affilée. »
  - The « Ouverture » select stays visible (used by « Une seule », harmless otherwise).

- [ ] **Step 4: Series runner** `async function serie(etat: EtatSerie, proposees)`:
  - header `h2` « Répétitions », a progress line (`avancement`), the current opening title, and the same statut/message/coups elements as `jouer`; button « Arrêter » (→ `afficherBilan`).
  - loop: `id = prochaine(etat)`; null → bilan. Show the line's start position, `reciterLigne`; null → return. `enregistrerPassage`; if `compteEspacement` → `o.surExercice(idRepertoire(id), fautes === 0)`. Show a one-line result (« Sans faute. » / « N faute(s) : elle reviendra en fin de série. » ; for `une` « … on repart de zéro. »), `await pause(1500)`, check `vivant()`, continue.
  - bilan: « Série terminée » (or « Série arrêtée »), « Du premier coup : … » with opening titles, « Plusieurs passages : Titre (×N), … », buttons « Recommencer la série » and « Changer d'exercice » (→ `reglages`).

- [ ] **Step 5: Verify** `npx vitest run && npx tsc --noEmit -p .` — Expected: all pass.

- [ ] **Step 6: Check by eye** on the test app: `npx vite build --outDir .superpowers/verif-app/dist --emptyOutDir`, open http://localhost:8766/#/repertoire. Check: « Réciter » unchanged; Toutes enchaîne with « 1 sur N »; a deliberate fault re-queues the line; Arrêter shows the summary and nothing moves afterwards; « Une seule » shows ✓✓○ and resets on a fault; « Mes ★ » disabled with no ★. Then `npx vite build` for the local dist.

- [ ] **Step 7: Commit**
  ```bash
  git add src/repertoire/vue-repertoire.ts src/style.css src/presentation/slides.ts tests/presentation/slides.test.ts
  git commit -m "Répétitions : séries dans Mon répertoire, et mention dans la présentation"
  ```
