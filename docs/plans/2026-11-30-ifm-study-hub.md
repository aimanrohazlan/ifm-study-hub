# IFM Study Hub Implementation Plan

> **Current state (updated 2026-12-03).** This document records the original design and is kept for history. Where it differs, the site and its tests are authoritative:
> - **Lecturer slides only.** The final exam is set from the lecturer's slides, so the textbook (Eun, Resnick & Chuluun) slides, figures and textbook-only lessons were removed. The site has **36 lessons**, not 38.
> - **CH7 "Past-paper extras" is kept.** Its two lessons cover topics that appear in past papers.
> - **"Beyond lecture slides" labels.** Any lesson, section or drill whose content is not in the lecturer's slides carries an amber badge saying where it comes from (past papers or a reported exam question). `tests/beyond.test.cjs` checks these labels.
> - **Styling.** All CSS is in `assets/css/main.css` (`ui-v2.css` was merged into it). Lesson blocks use a full tinted border instead of a coloured side or top stripe. Chapter-coloured text and fills use the contrast-safe `--c-ink` and `--c-fill` tokens.
> - **Offline maths.** KaTeX is vendored in `assets/vendor/katex/`, so it no longer loads from a CDN.
> - **Public copy.** The site published on GitHub Pages is built by `tools/make-public.mjs` and contains no lecturer slide images.


> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A static, lazily-loaded revision site for IFM (GEB3043/GFB3043) with chapter lessons in a fixed layout, step-checked calculation drills, MCQ checks, mock exams and slide figures.

**Architecture:** Classic (non-module) scripts so the site works from `file://` and GitHub Pages. `index.html` is a shell. `manifest.js` declares every page. `app.js` lazy-injects `assets/pages/<id>.js` on navigation. All finance maths lives in one pure file (`fx.js`), shared by drills, widgets, content number-checks and tests, so every number on the site comes from the same tested functions.

**Tech Stack:** HTML/CSS/vanilla JS (ES2020), KaTeX 0.16.9 (CDN), Node 26 `node:test` for tests, `puppeteer-core` + `pdfjs-dist` (dev only) driving the installed Chrome for slide rendering and smoke tests, Anaconda Python + Pillow for `.pptx` figure extraction.

**Spec:** `docs/specs/2026-11-30-ifm-study-hub-design.md` (read it first; this plan argues from it).

## Global Constraints

- Static site, no build step for the site itself; must work opened from `file://` and from GitHub Pages.
- Every rate on the site shows its units (e.g. `RM4.4151/USD`). Quote convention in code: `S` = home currency per 1 foreign.
- No code copied from `agentarrow96.github.io/Machine-Learning-UTP` (unlicensed); match its structure/feel only. The student's own ML hub (`aimanrohazlan.github.io/ml-study-hub`) may be reused.
- Teaching text in our own words; slide images are supporting figures with a source caption, never the whole lesson.
- Past papers are never reproduced verbatim on the site; mocks and subjective questions are original.
- One localStorage key: `ifm-study-hub-v1`.
- KaTeX delimiters: `$...$` inline, `$$...$$` display.
- Drill tolerances: rate ±0.0005; money ±max(0.1% of answer, 1 unit); percentage ±0.01 percentage points; count exact.
- Must work at 375px viewport width with no horizontal page scroll.
- Machine-side constraint: Windows Application Control blocks native `.node`/DLL add-ons from temp and user dirs. Use only pure-JS npm packages plus the installed Chrome at `C:\Program Files\Google\Chrome\Application\chrome.exe`. Python tools run with `C:\ProgramData\anaconda3\python.exe -I` (has Pillow; stdlib `zipfile`).

## Review Focus

1. **Answer formats a student will actually type**: `RM 4.4151`, `4,682,000`, `7.12%`, `7.12`, ` 4.4151 `. All are accepted where valid. For a percentage step, `0.0712` is rejected with the message "enter as a percentage, e.g. 7.12". Test in Task 3.
2. **Rounding intermediate steps**: a student who rounds rates to 4 d.p. and money to 2 d.p. at each step must still get later steps marked correct. Test in Task 3 (every generator, 500 seeds).
3. **Broken or missing storage**: private mode (localStorage throws) or corrupted JSON → site works, progress is just not kept. Test in Task 2.
4. **Bad deep links**: `#nonexistent` or a page file that fails to load → a visible "Page not found" / "Could not load" message plus the sidebar still works, not a blank page. Test in Task 4 smoke test.
5. **Phone width**: wide tables, KaTeX display maths and widgets at 375px must not cause horizontal page scroll. Tables scroll inside `.table-wrap`, and display maths shrinks to fit. Test in Task 4 smoke test (run over every page in Task 13).

---

## File Structure

```
ifm-study-hub/
  index.html                      shell: sidebar mount, page sections, CDN tags
  package.json                    devDeps: puppeteer-core, pdfjs-dist; scripts: test, slides, check
  .gitignore                      node_modules/, tools/out/
  assets/css/main.css             all styles (layout, lesson parts, drills, widgets, print, dark theme)
  assets/js/core.js               IFM namespace, safe store, page registry
  assets/js/manifest.js           every page id/title/chapter (single source for nav + prev/next + lint)
  assets/js/fx.js                 pure finance functions + seeded RNG (UMD: browser global IFM.fx, Node module)
  assets/js/drills-gen.js         pure drill generators (UMD: IFM.drillGen, Node module)
  assets/js/answer.js             parseAnswer/checkStep (UMD)
  assets/js/drills-ui.js          drill runner UI
  assets/js/widgets.js            interactive widgets, mounted via data-widget
  assets/js/mcq.js                MCQ runner + lazy bank loader
  assets/js/app.js                routing, lazy load, nav, progress, theme, tabs/reveal, figures, KaTeX
  assets/data/mcq/ch<N>.js        IFM.mcqBank(N, [...])
  assets/pages/<id>.js            IFM.page('<id>', String.raw`...html...`)
  assets/img/slides/<deck>/<NN>.webp   rendered lecturer PDF pages
  assets/img/eun/ch<NN>/s<NN>-<k>.<ext> textbook pptx figures
  tools/render-slides.mjs         PDF pages -> webp via Chrome + pdf.js
  tools/extract_pptx_media.py     pptx embedded figures -> assets/img/eun
  tools/check-pages.mjs           content lint (layout contract, links, images, number checks)
  tests/*.test.cjs / *.test.mjs   node:test suites
```

### Page IDs (fixed; manifest in Task 2 uses exactly these)

Exam prep (`group: 'exam'`): `quick-start` Quick start · `focus-map` Study focus map · `final-shape` What the final looks like · `mock-1` Mock exam 1 · `mock-2` Mock exam 2 · `mock-3` Mock exam 3 · `drills` Calculation drills · `formulas` Formula sheet · `cheat-sheet` Cheat sheet · `confusions` Dangerous confusions · `mcq` MCQ check (all chapters) · `strategy` Exam strategy & answer templates

Chapters (`n`, `title`, `color`, lessons):
- 1 MNC overview `#2563eb`: `ch1-mnc` What an MNC is · `ch1-motives` Why go international · `ch1-entry` Ways to enter foreign markets · `ch1-risks` Risks and firm value · `ch1-governance` Governance and the agency problem
- 2 Flow of funds & monetary system `#0891b2`: `ch2-bop` BOP and double entry · `ch2-accounts` The four BOP accounts · `ch2-current` Current account and the J-curve · `ch2-policy` Rates, inflation and BNM's tools · `ch2-flows` Flow of funds between countries · `ch2-system` Monetary system and currency crises
- 3 FX & international markets `#7c3aed`: `ch3-quotes` Reading a quote · `ch3-bidask` Bid–ask and the spread · `ch3-market` Market, participants and transactions · `ch3-cross` Cross rates · `ch3-arbitrage` Locational and triangular arbitrage · `ch3-money` Eurocurrency and international banking · `ch3-bonds-equity` Bond and equity markets
- 4 International parity `#059669`: `ch4-lop` Law of one price · `ch4-irp` Interest rate parity · `ch4-cia` Covered interest arbitrage · `ch4-ppp` Purchasing power parity · `ch4-ppp-deviations` Why PPP fails · `ch4-fisher` Fisher and the IFE · `ch4-triangle` The parity triangle
- 5 Forecasting & derivatives `#d97706`: `ch5-forecasting` Forecasting approaches · `ch5-futures` Forwards vs futures · `ch5-options` Currency options · `ch5-choosing` Choosing the hedge
- 6 Hedging & borrowing (Week 10 case) `#dc2626`: `ch6-case` The Week 10 case · `ch6-why-forecast` Why an importer forecasts · `ch6-import` Spot vs forecast vs forward · `ch6-eurocurrency` Eurocurrency financing · `ch6-loan` Foreign loan repayment · `ch6-breakeven` Break-even borrowing spot · `ch6-decision` The borrowing decision
- 7 Past-paper extras `#475569`: `ch7-exposure` Transaction, economic, translation exposure · `ch7-country-risk` Country risk in capital budgeting

Every chapter also has `ch<N>-notes` Full notes, `ch<N>-subjective` Subjective exam prep, `ch<N>-mcq` MCQ check (the MCQ page has no page file; `app.js` renders the runner filtered to N).

### Lesson markup contract (CSS, lint and app rely on these exact classes)

A guided lesson page contains, in this order:
1. `<header class="page-header"><span class="eyebrow">CH4 · LESSON 3 OF 7</span><h2>…</h2><p class="summary">…</p></header>`
2. `<section class="big-story">…</section>`
3. `<section class="concept-tabs"><div class="tabs" role="tablist"><button class="tab" data-tab="KEY">…</button>…</div><div class="tab-panel" data-panel="KEY">…</div>…</section>` (2–4 tabs)
4. `<figure class="widget" data-widget="NAME"></figure>` **or** `<figure class="diagram">…inline svg…</figure>`
5. `<section class="scenarios">` with 2–3 `<div class="scenario"><h4>…</h4><button class="reveal">…</button><div class="reveal-body">…</div></div>`
6. `<section class="exam-lens">…</section>`
7. `<section class="quick-check">…<button class="reveal">…</button><div class="reveal-body">…</div></section>`

Prev/next and "Mark as learned" are added by `app.js` from the manifest, not written in pages.

Slide figure: `<figure class="slide"><img src="assets/img/slides/w05/07.webp" alt="…" loading="lazy"><figcaption>… <span class="src">Lecturer · Week 5–6, slide 7</span></figcaption></figure>`

Checked number (any worked figure in content): `<span class="num" data-check="fx.irpForward(4.50,0.04,0.06)" data-dp="4">4.4151</span>`. The lint evaluates the expression with `fx` in scope, rounds it to `data-dp`, and compares it with the text after stripping commas and currency symbols.

Links: `<a data-nav="ch4-cia">…</a>` to pages; `<a data-drill="d6">…</a>` to drills.

---

### Task 1: Repo scaffold and pure finance functions (`fx.js`)

**Files:**
- Create: `package.json`, `.gitignore`, `assets/js/fx.js`
- Test: `tests/fx.test.cjs`, `tests/anchors.test.cjs`

**Interfaces:**
- Produces (all rates as decimals; `S`/`F` = home per 1 foreign; `t` = years, default 1, simple interest `1 + i*t`):
  - `pctChange(oldRate, newRate) -> number` (decimal)
  - `reciprocal(rate) -> number`
  - `crossRate(homePerA, homePerB) -> number` (B per A = homePerA / homePerB)
  - `irpForward(S, iHome, iForeign, t=1) -> number`
  - `forwardPremium(F, S) -> number` ((F−S)/S)
  - `cia({S, F, iHome, iForeign, amountHome, t=1}) -> {direction: 'invest-foreign'|'invest-home'|'none', homeValue, foreignRouteValue, profit}`. `invest-foreign` = borrow home, invest abroad covered; profit is always in home currency and ≥ 0; `none` when |profit| < 0.005.
  - `pppExact(S, infHome, infForeign, t=1)`, `pppApprox(S, infHome, infForeign, t=1)`
  - `bigMacValuation(pppRate, marketRate) -> number` ((ppp − market)/market; negative ⇒ home currency undervalued)
  - `fisherExact(r, inf)`, `fisherApprox(r, inf)`, `realRate(i, inf)`
  - `ifeChange(iHome, iForeign) -> number` (expected % change of the foreign currency's home price, exact)
  - `triangular(quotes, start, amount) -> {route: string[], legs: number[], profit: number, impliedCross: number}`, where `quotes` = `[{base, quote, rate}]` (1 base = rate quote), 3 currencies. Evaluate both loop directions, return the more profitable; `profit ≤ 0` both ways ⇒ `route: []`.
  - `optionOutcome({type:'call'|'put', side:'buyer'|'writer', K, premium, spot, units=1}) -> {exercise: boolean, intrinsic, netPerUnit, total}` (writer = negative of buyer)
  - `contractsNeeded(exposure, contractSize) -> integer` (ceil)
  - `importerCosts(amountFx, {spot, forecast, forward}) -> {spot, forecast, forward}` (home amounts)
  - `loanCosts({principalForeign, S0, iHome, iForeign, Sfuture, t=1}) -> {domesticRepayHome, foreignRepayForeign, foreignRepayHome, extraCost}`
  - `breakEvenSpot(S0, iHome, iForeign, t=1) -> number`
  - `breakEvenForeignRate(S0, Sstar, iHome, t=1) -> number`
  - `rng(seed) -> {next(): number in [0,1), range(min, max, dp), int(min, max), pick(arr)}` (mulberry32)
- UMD footer: `if (typeof module !== 'undefined') module.exports = api; else (globalThis.IFM = globalThis.IFM || {}).fx = api;`

- [ ] **Step 1:** `git init` in `c:\dev\IFM\ifm-study-hub`; create `package.json` (`"private": true`, `"scripts": {"test": "node --test tests/", "check": "node tools/check-pages.mjs", "slides": "node tools/render-slides.mjs"}`) and `.gitignore` (`node_modules/`, `tools/out/`).
- [ ] **Step 2: Write the failing anchor tests** in `tests/anchors.test.cjs` (spec §10), each to the stated d.p.:
  - `irpForward(4.20, 0.03, 0.05)` → 4.1200 (4dp)
  - `cia({S:1.80, F:1.78, iHome:0.05, iForeign:0.08, amountHome:1e6})`: `foreignRouteValue` 1,068,000, `homeValue` 1,050,000, `direction` `'invest-foreign'`, `profit` 18,000
  - `fisherApprox(0.02,0.03)` → 0.05; `fisherExact(0.02,0.03)` → 0.0506 (4dp)
  - `irpForward(4.50,0.04,0.06)` → 4.4151; `pppExact(4.50,0.04,0.02)` → 4.5882; `fisherExact(0.03,0.04)` → 0.0712
  - `importerCosts(200000,{spot:4.50,forecast:4.70,forward:4.55})` → 900,000 / 940,000 / 910,000
  - `loanCosts({principalForeign:1e6,S0:4.50,iHome:0.04,iForeign:0.06,Sfuture:4.70})` → 4,680,000 / 1,060,000 / 4,982,000 / 302,000
  - `breakEvenSpot(4.50,0.04,0.06)` → 4.4151; `loanCosts(... Sfuture: breakEvenSpot(...))`.`extraCost` → 0 (±1)
  - `pppApprox(4.20,0.03,0.01)` → 4.284
  - `bigMacValuation(3.60, 4.40)` → −0.1818 (4dp)
  - `pctChange(1.1800, 1.2042)` → 0.0205 (4dp)
  - `optionOutcome({type:'call',side:'buyer',K:1.45,premium:0.02,spot:1.46,units:31250}).total` → −312.50
  - `optionOutcome({type:'call',side:'buyer',K:4.25,premium:0.05,spot:4.40}).netPerUnit` → 0.10
- [ ] **Step 3:** Write `tests/fx.test.cjs`: `triangular` returns `route: []` for consistent quotes (`USD/MYR 4.40, EUR/USD 1.10, EUR/MYR 4.84`) and a positive-profit route starting and ending at `start` when EUR/MYR is 4.90; `cia` profit equals 0 (±0.01) at `F = irpForward(...)`; `cia` with F below parity returns `'invest-home'` with profit > 0; `realRate(fisherExact(r,inf), inf)` ≈ r; `rng(42)` yields an identical sequence on two instances; `contractsNeeded(10e6,125000)` → 80; `contractsNeeded(1e6,62500)` → 16; `breakEvenForeignRate(4.50, 4.4151, 0.04)` ≈ 0.06 (4dp).
- [ ] **Step 4:** Run `npm test`. Expected: FAIL (module not found).
- [ ] **Step 5:** Implement `assets/js/fx.js` to the interfaces above.
- [ ] **Step 6:** Run `npm test`. Expected: all pass.
- [ ] **Step 7:** Commit `feat: finance core (fx.js) with course anchor tests`.

### Task 2: Core namespace, safe store, manifest

**Files:**
- Create: `assets/js/core.js`, `assets/js/manifest.js`
- Test: `tests/core.test.cjs`

**Interfaces:**
- Consumes: none.
- Produces:
  - `IFM.store`: `load() -> state`, `save()`, `reset()`, `get(path)`, `set(path, value)`, where `state = {learned:{}, visited:{}, mcqMiss:{}, drills:{}, focus:{}, theme:null}`, stored under the localStorage key `ifm-study-hub-v1`. `IFM.store._storage` is injectable for tests (defaults to `globalThis.localStorage`).
  - `IFM.page(id, html)`: registers page HTML; resolves the pending loader promise for `id`.
  - `IFM.manifest = {exam: [{id, title}], chapters: [{n, title, color, lessons: [{id, title}]}]}`, with exactly the IDs in "Page IDs" above.
  - `IFM.pages() -> [{id, title, kind: 'exam'|'lesson'|'notes'|'subjective'|'mcq', chapter: n|null, index, total}]`: flat, in sidebar order; `index/total` = lesson position within its chapter.
  - Both files UMD like `fx.js` (`module.exports = IFM` under Node).

- [ ] **Step 1: Write failing tests** `tests/core.test.cjs`:
  - `store` with a storage whose `getItem` throws → `load()` returns default state, `save()` doesn't throw.
  - storage containing `"{not json"` → default state.
  - `set('drills.d4.best', 3)` then a fresh `load()` from the same fake storage → `get('drills.d4.best') === 3`.
  - `IFM.pages()` has 38 lessons, 7×3 chapter pages, 12 exam pages; IDs are unique; `ch4-cia` has `index 3, total 7`.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement. **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: core store and page manifest`.

### Task 3: Answer checking and drill generators

**Files:**
- Create: `assets/js/answer.js`, `assets/js/drills-gen.js`
- Test: `tests/answer.test.cjs`, `tests/drills.test.cjs`

**Interfaces:**
- Consumes: `fx` (Task 1).
- Produces:
  - `IFM.answer.parse(str, kind) -> {ok: boolean, value?: number, message?: string}`, where `kind ∈ 'rate'|'money'|'pct'|'count'`. Strips `RM`, `USD`, `$`, `£`, `€`, ISO codes, commas, spaces, trailing `%`. For `pct`, a bare value with |v| < 1 and no `%` → `{ok:false, message:'Enter as a percentage, e.g. 7.12'}`.
  - `IFM.answer.check(step, str) -> {correct: boolean, message?: string}`. Tolerances are as in Global Constraints. `choice` steps compare the selected key.
  - `IFM.drillGen.list -> [{id, title, chapter, focus: number[]}]` for D1–D16 (spec §6.2 table; D15 = Week 10 chain, D16 = break-even borrowing spot).
  - `IFM.drillGen.make(id, seed, opts = {}) -> {id, seed,` (`opts.fixed` overrides generated inputs by name, for tests; `IFM.drillGen.recompute(id, seed, roundedPrior, opts) -> number[]` returns each numeric step's answer recomputed from the given rounded prior answers) scenarioHtml, steps: [{key, label, kind, answer, choices?: [{key, label}], unit, hint}], workingHtml}`. `answer` is a number (or a choice key). `workingHtml` contains KaTeX and units on every line, and ends with an interpretation sentence.
  - Number ranges: RM/USD 4.10–4.80 (4dp); other pairs realistic (e.g. USD/GBP 1.20–1.40, SGD/USD 0.70–0.80); rates 1–10% (2dp in %); amounts multiples of 10,000 between 50,000 and 5,000,000; option units 31,250/62,500/1,000/10,000; D16 includes 6-month variants (`t = 0.5`, rates quoted p.a.).
  - Degenerate guards: D4/D6 regenerate until |profit| ≥ 0.05% of the amount; D12 regenerate if |spot − K| < 0.005.

- [ ] **Step 1: Write failing tests** `tests/answer.test.cjs`:
  - `parse('RM 4.4151','rate').value === 4.4151`; `parse('4,682,000','money').value === 4682000`; `parse('7.12%','pct').value === 7.12`; `parse('7.12','pct').value === 7.12`; `parse('0.0712','pct').ok === false` and its message matches `/percentage/`.
  - `check({kind:'rate',answer:4.4151},'4.4155').correct === true`; `'4.4160'` → false.
  - `check({kind:'money',answer:4982000},'4,985,000').correct === true` (0.06%); `'4,990,000'` → false.
- [ ] **Step 2: Write failing tests** `tests/drills.test.cjs`, for every id in `list` and seeds 1..500:
  - `make(id, seed)` is deterministic (same seed → deep-equal output).
  - Every step `answer` is finite or a valid choice key; `scenarioHtml`/`workingHtml` are non-empty; no `NaN`/`undefined`/`Infinity` in either HTML.
  - **Rounding robustness (Review Focus 2):** recompute each numeric step from the previous steps' answers rounded (rate 4dp, money 2dp, pct 2dp) using the generator's exported `recompute(id, seed, roundedPrior)`. The final step must pass `check` against the true answer.
  - `make('d16', 1, {fixed: {S0: 4.50, iHome: 0.04, iForeign: 0.06, t: 1}})` → break-even step answer 4.4151.
- [ ] **Step 3:** Run → FAIL. **Step 4:** Implement `answer.js`, then `drills-gen.js` (each generator calls `fx`; no maths outside `fx` except formatting). Export `recompute` alongside `make`. **Step 5:** Run → PASS.
- [ ] **Step 6:** Commit `feat: answer checker and 16 drill generators`.

### Task 4: Shell, app router, lazy loading, layout CSS, smoke test

**Files:**
- Create: `index.html`, `assets/js/app.js`, `assets/css/main.css`, `tests/smoke.test.mjs`, `tests/helpers/browser.mjs`
- Create placeholder pages: `assets/pages/quick-start.js` (temporary one-paragraph content; replaced in Task 12)

**Interfaces:**
- Consumes: `IFM.manifest`, `IFM.pages()`, `IFM.store`, `IFM.page`.
- Produces:
  - Routing: `location.hash` = `#<pageId>` or `#drills:<drillId>:<seed>`; empty hash → `quick-start`.
  - `IFM.go(id)`, `IFM.load(id) -> Promise<HTMLElement>`: injects `<script src="assets/pages/<id>.js">` once. On error it shows "Could not load this page." Unknown id → "Page not found" with a link to Quick start.
  - `IFM.onPage(fn)`: hooks called with the section element after every render (used by drills-ui, widgets, mcq).
  - After render: KaTeX auto-render, display-maths fit-to-width, tab and reveal wiring (`aria-expanded`), `data-nav`/`data-drill` links, slide figure tap → full-screen overlay, `visited` marked. Lessons get an appended footer: "Mark as learned" toggle + prev/next from `IFM.pages()`.
  - Sidebar: brand, overall progress (learned lessons / 38), exam group, collapsible chapters (current one open), footer buttons theme/print/reset (reset asks to confirm by pressing twice). Mobile (<900px): slide-out menu button + scrim.
  - Idle preload of remaining pages after first paint (`requestIdleCallback` fallback `setTimeout`).
  - CSS: dark slate sidebar (`#0f172a`), light content (`#f8fafc`), chapter accent via `--c` from manifest colour, styles for every class in the markup contract, `.table-wrap{overflow-x:auto}`, `[data-theme=dark]` variables, print styles that hide the sidebar.
  - `tests/helpers/browser.mjs`: `openSite({width}) -> {page, browser, errors[]}` using `puppeteer-core` with the Chrome path from Global Constraints and `file://` URL of `index.html`; `errors` collects console errors and page errors.

- [ ] **Step 1:** `npm i -D puppeteer-core` (pure JS; uses the installed Chrome).
- [ ] **Step 2: Write failing smoke test** `tests/smoke.test.mjs`:
  - Loading `index.html` → `#sec-quick-start` visible, no `errors`.
  - `#nonexistent` → text "Page not found" visible, sidebar still has links.
  - Navigating to `ch4-cia` (no page file yet) → "Could not load this page." and no uncaught error.
  - At width 375: `document.documentElement.scrollWidth <= 376`; menu button opens the sidebar.
  - Theme toggle sets `data-theme="dark"` on `<html>` and survives reload.
- [ ] **Step 3:** Run `node --test tests/smoke.test.mjs` → FAIL. **Step 4:** Implement. **Step 5:** Run → PASS. Also open `index.html` in Chrome and click through the sidebar by hand.
- [ ] **Step 6:** Commit `feat: shell, router, lazy page loading, base styles`.

### Task 5: Drill runner UI and drills page

**Files:**
- Create: `assets/js/drills-ui.js`, `assets/pages/drills.js`
- Modify: `assets/css/main.css` (drill styles), `index.html` (script tags)
- Test: extend `tests/smoke.test.mjs`

**Interfaces:**
- Consumes: `IFM.drillGen`, `IFM.answer`, `IFM.store`, `IFM.onPage`, `fx`.
- Produces: the `drills` page lists drills grouped by chapter with badges (`attempts`, `best streak` from `store.drills[id]`). Opening a drill sets hash `#drills:<id>:<seed>`. The runner shows the scenario, a step list (number inputs with unit suffix / choice buttons), per-step Check with ✓/✗ (icon + text, not colour only), Hint, Show working, New numbers, and a seed display. A completed drill updates `attempts`, `correct`, `streak`, `best`. `data-drill="dN"` links anywhere open that drill.

- [ ] **Step 1: Write failing smoke tests:** open `#drills:d16:42`. Read the expected break-even value via `page.evaluate(() => IFM.drillGen.make('d16',42).steps[0].answer)`, type it formatted as `RM x.xxxx`, click Check → `.step.correct` count 1. Type a wrong value in the next step → `.step.wrong` contains text "Not quite". Reload the same hash → identical scenario text. "New numbers" changes the seed in the hash.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement. **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: drill runner and drills page`.

### Task 6: Widgets

**Files:**
- Create: `assets/js/widgets.js`
- Modify: `assets/css/main.css`, `index.html`
- Test: `tests/widgets.test.mjs`, `tests/fixtures/widgets.html` (a page with one `<figure class="widget" data-widget=...>` per widget)

**Interfaces:**
- Consumes: `fx`, `IFM.onPage`.
- Produces: `IFM.widgets.register(name, mount(el))`; auto-mount on every `figure.widget[data-widget]` after render. Names and behaviour (all numbers via `fx`, all outputs with units, all inputs labelled):
  - `triangle`: three quote inputs + start amount → implied vs quoted cross, loop drawn as SVG triangle with leg amounts, profit or "no arbitrage".
  - `cia`: S, F, iHome, iForeign, t → both routes' values, direction, profit; a "set F to parity" button.
  - `ppp`: S, two inflation sliders, years → expected spot (exact and approx), which currency depreciates.
  - `fisher`: r and inflation sliders → stacked bars, approx vs exact.
  - `payoff`: call/put, buyer/writer, K, premium → SVG payoff line, breakeven marker, max gain/loss labels.
  - `importer`: USD amount, spot, forecast, forward → three bars in RM, cheapest marked, saving vs forecast.
  - `loan`: principal (USD), S0, iMYR, iUSD, future-spot slider → both loan costs in RM, break-even line marked on the slider, which loan is cheaper.
  - `bop-sorter`: 8 transactions; student assigns account + credit/debit via selects; Check marks each.

- [ ] **Step 1: Write failing test** `tests/widgets.test.mjs`: load fixture, every widget mounts (non-empty, no errors). `loan` with defaults 1,000,000 / 4.50 / 4% / 6% shows text `RM4.4151` as break-even, and slider at 4.70 shows `RM4,982,000`. `cia` default (1.80/1.78/5%/8%) shows `18,000`. At 375px each widget's `scrollWidth <= clientWidth + 1`.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement. **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: eight interactive widgets`.

### Task 7: MCQ runner

**Files:**
- Create: `assets/js/mcq.js`, `assets/data/mcq/ch1.js` (3 seed questions; filled fully in content tasks)
- Test: `tests/mcq.test.mjs`

**Interfaces:**
- Consumes: `IFM.store`, `IFM.onPage`.
- Produces: `IFM.mcqBank(n, questions)` where `question = {id: 'ch1-q01', q, o: [4 strings], a: index, e: explanation}`. Banks load lazily (`assets/data/mcq/ch<N>.js`). `ch<N>-mcq` pages and the `mcq` page render the runner: chapter filter (all page only), count (10/20/all), shuffle, one question at a time, instant feedback with explanation, results screen, "Retry missed" (from `store.mcqMiss`), no timer.

- [ ] **Step 1: Write failing test:** open `#ch1-mcq`, answer all 3 seed questions wrongly → results shows 0/3 and "Retry missed" is present. Retry shows 3 questions. Answer correctly → `mcqMiss` empty in storage.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement. **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: MCQ runner with retry-missed`.

### Task 8: Content lint (`check-pages.mjs`)

**Files:**
- Create: `tools/check-pages.mjs`
- Test: `tests/check-pages.test.mjs`, `tests/fixtures/pages/` (good and bad sample pages)

**Interfaces:**
- Consumes: `manifest.js`, `fx.js`, `drills-gen.js`, `widgets.js` registry names (parse with a regex `register\('([\w-]+)'`), MCQ banks.
- Produces: CLI `node tools/check-pages.mjs [--ch N] [--page id] [--dir path]` → exit 0 when clean, else prints `file: problem` lines and exits 1. Checks:
  1. Every manifest page (except `mcq` and `ch<N>-mcq`, which the MCQ runner renders) has `assets/pages/<id>.js` (with `--ch`, only that chapter + its notes/subjective).
  2. The file calls `IFM.page('<id>', String.raw\`…\`)` with a matching id, contains no `${`, and evaluates without error in a VM with a stub `IFM`.
  3. Lessons: all 7 contract parts present in order; eyebrow text equals `CH<n> · LESSON <index> OF <total>`; 2–4 tabs with matching `data-tab`/`data-panel`; 2–3 scenarios; every `.reveal` followed by `.reveal-body`.
  4. `$`/`$$` balanced per text node; `\(` `\[` not used.
  5. `data-nav` targets exist in the manifest; `data-drill` ids exist in `drillGen.list`; `data-widget` names are registered; every `img src` file exists; every slide `<figure>` has a `figcaption .src`.
  6. Every `.num[data-check]` evaluates (with `fx` in scope) and equals its displayed text at `data-dp`.
  7. MCQ banks: ids unique, `o.length === 4`, `0 ≤ a < 4`, non-empty `e`; 10–15 questions per chapter when `--ch` is given or on a full run.

- [ ] **Step 1: Write failing tests** running the CLI on fixtures: a good lesson → exit 0; missing exam-lens → error mentions `exam-lens`; wrong eyebrow → mentions `LESSON`; `.num` showing `4.4150` for `fx.irpForward(4.50,0.04,0.06)` at dp 4 → mentions `data-check`; unknown `data-drill="d99"` → mentions `d99`; unbalanced `$` → mentions `math`.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement. **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: content lint for layout, links, images and numbers`.

### Task 9: Slide and figure pipeline

**Files:**
- Create: `tools/render-slides.mjs`, `tools/extract_pptx_media.py`, `tools/decks.json`
- Output: `assets/img/slides/<deck>/<NN>.webp`, `assets/img/eun/ch<NN>/s<NN>-<k>.<ext>`, `tools/out/slide-index.json`

**Interfaces:**
- Produces:
  - `tools/decks.json` maps deck ids to source files in `../Study Materials/`: `w01` Week 1, `w02` Week 2, `w02-task` Group Task, `w02-tut` Tutorial Answer, `w03-fx` Week 3 Foreign Exchange Market, `w03-mkts` Week 3 The Market for FX, `w0506` Weeks 5–6, `w10` Week 10 visual guide, `case-bop` Case Study BOP.
  - `npm run slides` renders every page of every deck at 1200px width to WebP (quality 80) via `puppeteer-core` + `pdfjs-dist` (`npm i -D pdfjs-dist`), loaded into a Chrome page. Skips files that already exist unless `--force`.
  - `tools/out/slide-index.json`: `[{deck, page, file, text}]` (text via `pdftotext -layout`, which is available in Git Bash). Content authors use it to pick slides.
  - `extract_pptx_media.py` (run: `C:\ProgramData\anaconda3\python.exe -I tools/extract_pptx_media.py`): for each `Eun_*Ch<NN>*.pptx`, map `ppt/media/*` to slide numbers via `ppt/slides/_rels/slide<N>.xml.rels`. Skip images < 20 KB (logos/icons). Convert to WebP ≤ 1200px with Pillow. Append `{deck: 'eun-ch<NN>', slide, file, title}` (title = first `<a:t>` of the slide) to `tools/out/slide-index.json`.

- [ ] **Step 1:** Implement both tools.
- [ ] **Step 2:** Run `npm run slides`. Expected: `assets/img/slides/w10/` has 15 files, `w0506/` 29, `case-bop/` 6; no errors. Open three images and confirm they're readable.
- [ ] **Step 3:** Run the pptx script. Expected: `assets/img/eun/ch06/` and `ch07/` contain exhibit images (e.g. Exhibit 6.9 parity diagram, call/put profit profiles); `slide-index.json` lists them.
- [ ] **Step 4:** Check total `assets/img` size (`du -sh`). If > 40 MB, re-run at quality 70.
- [ ] **Step 5:** Commit `feat: slide rendering and textbook figure extraction` (images included; `tools/out/` ignored).

### Tasks 10–16: Chapter content (one task per chapter, same shape)

Order (highest exam value first): **Task 10 = CH6, Task 11 = CH4, Task 12 = CH3, Task 13 = CH5, Task 14 = CH2, Task 15 = CH1, Task 16 = CH7.**

**Files (per chapter N):**
- Create: `assets/pages/ch<N>-<slug>.js` for each lesson in the Page IDs list, `assets/pages/ch<N>-notes.js`, `assets/pages/ch<N>-subjective.js`, `assets/data/mcq/ch<N>.js`
- Test: `node tools/check-pages.mjs --ch N` and the smoke test

**Interfaces:**
- Consumes: markup contract, `fx` (for `data-check`), widget names (Task 6), drill ids (Task 3), slide images (Task 9, chosen via `tools/out/slide-index.json`).
- Sources per chapter: spec §4.2 lists the topics and source files for each lesson. Read them with `pdftotext -layout "<file>" -` for PDFs, the slide index for pptx text, `Case Study BOP.pdf` for answer style, and the Excel workbook for Weeks 5–6 numbers. Past papers in `c:\dev\IFM\Past Year\` inform the subjective questions (rewrite, never copy).

**Per-chapter requirements:**
- Each lesson follows the markup contract. The big story uses a Malaysian example where natural. Concept tabs cover the formula (if any), step-by-step and a worked example. Every worked number is a `.num[data-check]`. There are 2–3 scenarios, an exam lens with command words and typical marks, and a quick check.
- Widget placement: `bop-sorter` → `ch2-accounts`; `triangle` → `ch3-arbitrage`; `cia` → `ch4-cia`; `ppp` → `ch4-ppp`; `fisher` → `ch4-fisher`; `payoff` → `ch5-options`; `importer` → `ch6-import`; `loan` → `ch6-loan` and `ch6-breakeven`. Other lessons use an inline-SVG diagram (e.g. parity triangle in `ch4-triangle`, J-curve in `ch2-current`, hedge decision tree in `ch5-choosing`).
- Each calculation lesson links to its drill(s) (`data-drill`), per spec §6.2.
- 1–3 slide figures per lesson where a slide genuinely helps (lecturer slides first, textbook exhibits second).
- `ch<N>-notes`: the whole chapter in condensed reading form (all formulas, definitions, lists), printable.
- `ch<N>-subjective`: 5–8 past-paper-style questions (scenario + parts with marks), each with a model answer and a marking guide in the `Case Study BOP.pdf` style. CH6 must include a full Week-10-style chained question covering SF 10–15 and a break-even borrowing spot question.
- MCQ bank: 10–15 questions, each with an explanation.
- CH7 lessons carry a visible note: "Not in your lecturer's slides; appeared in past papers."

**Steps (per chapter):**
- [ ] **Step 1:** Run `node tools/check-pages.mjs --ch N` → FAIL (pages missing).
- [ ] **Step 2:** Write the lesson pages.
- [ ] **Step 3:** Write the notes and subjective pages and the MCQ bank.
- [ ] **Step 4:** Run `node tools/check-pages.mjs --ch N` → exit 0. Run `npm test` → all pass.
- [ ] **Step 5:** Open each new page in Chrome at desktop width and at 375px. Confirm tabs, reveals, widget and KaTeX work.
- [ ] **Step 6:** Commit `content: chapter N lessons, notes, subjective prep, MCQs`.

### Task 17: Exam-prep pages

**Files:**
- Create: `assets/pages/{quick-start,focus-map,final-shape,formulas,cheat-sheet,confusions,strategy}.js` (replace the Task 4 placeholder)
- Modify: `assets/js/app.js` (focus-map checkbox wiring and formulas search/recall toggle via `IFM.onPage`)
- Test: `node tools/check-pages.mjs --page <id>` for each; extend the smoke test.

**Content decisions:**
- `quick-start`: the recommended order for the final days (CH6 → drills D15/D16/D11/D14 → CH4 → mocks → rest), how drills, mocks and progress work.
- `focus-map`: 15 rows, the exact text of each Study Focus point (from `c:\dev\IFM\Study Focus for Final Exam.txt`), its lesson links and drill links (SF→drill mapping per spec §6.2), and a checkbox saved in `store.focus[n]` with an "n / 15 confident" counter.
- `final-shape`: format (3 h, 5 × 20, answer all; typical part split); topic-frequency table (rows = topics, columns = May 2023, May 2024, May 2025, Sept 2025) built from reading the 4 papers. Mark May 2024 as partly readable. Add an "Also reported this semester: break-even borrowing spot" row, a command-words table, and the Week 10 / Study Focus callout.
- `formulas`: every formula from `fx.js` with units, a one-line meaning and a drill link. Search box filters rows; a "Recall mode" toggle hides the formula cells until each is tapped.
- `cheat-sheet`: one dense card per chapter.
- `confusions`: at least the 9 pairs listed in spec §8.3, each as "X vs Y → how to tell → mini example".
- `strategy`: answer templates for triangular arbitrage, CIA, PPP verdict, option decision, importer hedge advice, loan decision, BOP "effect → channel → policy".

- [ ] **Step 1:** Run the lint for these ids → FAIL. **Step 2:** Write pages and wiring. **Step 3:** Smoke test: tick focus point 3, reload, still ticked, counter shows "1 / 15". Formulas search "fisher" shows only Fisher rows. **Step 4:** Lint + `npm test` → pass.
- [ ] **Step 5:** Commit `content: exam-prep pages`.

### Task 18: Mock exams

**Files:**
- Create: `assets/pages/mock-1.js`, `mock-2.js`, `mock-3.js`
- Modify: `assets/js/app.js` (mock timer + show/hide all, via `IFM.onPage` on pages whose id starts with `mock-`)
- Test: lint + smoke test

**Content decisions:**
- Each mock: Q1 BOP/flow of funds/MNC theory · Q2 derivatives · Q3 quotes or triangular arbitrage · Q4 parities · Q5 Week-10-style chained case (one mock's Q5 centres on the break-even borrowing spot). Each Q = 20 marks, split into parts with marks shown. All scenarios and numbers are original; at least one Malaysian company per paper.
- Each part: a `<details class="answer">` model answer with a marking guide; every computed figure is a `.num[data-check]`.
- Page controls: Show all / Hide all answers; optional 3:00:00 countdown (start/pause/reset; state not persisted).

- [ ] **Step 1:** Lint → FAIL. **Step 2:** Write mocks and controls. **Step 3:** Smoke test: "Show all" opens every `details.answer`; the timer starts at 3:00:00 and decrements. **Step 4:** Lint (full run, no flags) + `npm test` → pass.
- [ ] **Step 5:** Commit `content: three mock exams with marking guides`.

### Task 19: Full-site verification and publish prep

**Files:**
- Modify: `tests/smoke.test.mjs` (all-pages loop)
- Create: `README.md` (how to run tests, regenerate slides, deploy)

- [ ] **Step 1:** Add the all-pages smoke test: for every id in `IFM.pages()`, at widths 1280 and 375, check no console/page errors, page content non-empty, no "Could not load", `scrollWidth <= width + 1`, and that if the page text contains `$`, at least one `.katex` element exists.
- [ ] **Step 2:** Run `npm test` and `npm run check` → all pass.
- [ ] **Step 3:** Manual pass in Chrome: work through D15 and D16 end to end, one mock with answers, the `loan` widget, dark mode, print preview of a notes page.
- [ ] **Step 4:** Write `README.md` (GitHub Pages: push the repo, enable Pages on `main` / root).
- [ ] **Step 5:** Commit `chore: full-site smoke test and README`. Do **not** create a GitHub repo or push. Ask the student first.
