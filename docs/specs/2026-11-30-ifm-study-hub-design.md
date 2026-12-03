# IFM Study Hub: Design

> **Current state (updated 2026-12-03).** This document records the original design and is kept for history. Where it differs, the site and its tests are authoritative:
> - **Lecturer slides only.** The final exam is set from the lecturer's slides, so the textbook (Eun, Resnick & Chuluun) slides, figures and textbook-only lessons were removed. The site has **36 lessons**, not 38.
> - **CH7 "Past-paper extras" is kept.** Its two lessons cover topics that appear in past papers.
> - **"Beyond lecture slides" labels.** Any lesson, section or drill whose content is not in the lecturer's slides carries an amber badge saying where it comes from (past papers or a reported exam question). `tests/beyond.test.cjs` checks these labels.
> - **Styling.** All CSS is in `assets/css/main.css` (`ui-v2.css` was merged into it). Lesson blocks use a full tinted border instead of a coloured side or top stripe. Chapter-coloured text and fills use the contrast-safe `--c-ink` and `--c-fill` tokens.
> - **Offline maths.** KaTeX is vendored in `assets/vendor/katex/`, so it no longer loads from a CDN.
> - **Public copy.** The site published on GitHub Pages is built by `tools/make-public.mjs` and contains no lecturer slide images.


**Date:** 2026-11-30
**Course:** GEB3043 / GFB3043 International Financial Management (UTP)
**Owner:** the student revising for the final exam (sole user, may share the link with classmates)

---

## 1. Intent

A static revision website for the IFM final exam. It teaches each chapter step by step, drills the calculations until they become automatic, and shows what the final paper will look like.

Why: the final is 5 compulsory structured questions of 20 marks each, over 3 hours, with no MCQ. Most marks come from **calculations with an interpretation** (arbitrage, parities, hedging, borrowing) and **short explanations** (BOP, MNC motives, forwards vs futures). The student has already built one hub for another subject (`aimanrohazlan.github.io/ml-study-hub`) and wants this one modelled on a richer reference site (`agentarrow96.github.io/Machine-Learning-UTP`, see the `#l6-trees` lesson).

### Key finding that shapes priorities
The lecturer's **Study Focus** list (15 points, `c:\dev\IFM\Study Focus for Final Exam.txt`) maps one-to-one onto the **Week 10 visual guide**. That guide is one running case: spot RM4.50/USD, i_MY 4% vs i_US 6%, inflation 4% vs 2%, real rate 3%, a USD200,000 import, a forecast of RM4.70 vs a forward of RM4.55, and an RM vs USD Eurocurrency loan. None of focus points 10–15 appear in any past paper. **The final is very likely to contain a Week-10-style chained case.** The hub must teach and drill that case hardest.

## 2. Goals, non-goals, anti-goals

**Goals**
1. Every chapter taught through lessons that follow one fixed layout (§5).
2. Calculation drills with fresh random numbers, checked step by step, with full working shown (§6).
3. MCQ checks per chapter, for understanding only (§7).
4. Mock exams in the real paper's format, plus a "what the final looks like" page derived from past papers (§8).
5. Pages load only when opened (§9).
6. Every one of the 15 Study Focus points is traceable to at least one lesson and one drill (§4.2).

**Non-goals**
- Reproducing past papers verbatim, or providing answers to them. They are used only as a pattern for the mocks.
- Video library, lecture-slide image galleries, "last updated" GitHub badge.
- Accounts, server, sync between devices.

**Anti-goals** (failure even if it technically works)
- **A wrong number anywhere.** A revision tool that teaches a wrong IRP direction or a wrong arbitrage profit is worse than none. All numbers must be machine-checked (§10).
- **Quote-direction confusion.** Mixing "RM per USD" and "USD per RM" silently. Every rate on the site shows units.
- **Slides instead of teaching.** Slide images are allowed (the student's decision) and are used as supporting figures with a source caption. The teaching text is still written in our own words. A lesson that is only a stack of slides has failed.
- **Copying agentarrow96's code.** That site has no licence. Match its *structure and feel* only; write the code fresh. Reusing the student's own ML hub code is fine.
- **A slow site.** It must stay quick on a phone.

## 3. Approaches considered

| | Approach | Trade-off | Decision |
|---|---|---|---|
| A | Build on the student's own ML hub engine (vanilla JS, KaTeX, localStorage). Restyle and restructure to the reference site's lesson layout. Add lazy page loading and a drill engine. | Fastest. Same deploy path (GitHub Pages). Inherits a plain-JS, no-build setup. | **Chosen** |
| B | Fresh rebuild (e.g. Vite + framework) | More flexible. Slower to build, no revision benefit, different look. | Rejected |
| C | A single Claude artifact page | Instant link. One huge page, hard to extend, can't sit beside the ML hub on GitHub Pages. | Rejected |

## 4. Information architecture

### 4.1 Sidebar

```
IFM · GEB3043/GFB3043
[progress bar  NN% done]

EXAM PREP
  Quick start
  Study focus map (15 points)
  What the final looks like
  Mock exams
  Calculation drills  ★
  Formula sheet
  Cheat sheet
  Dangerous confusions
  MCQ check (all chapters)
  Exam strategy & answer templates

CH1  MNC overview                ⌄
CH2  Flow of funds & monetary system ⌄
CH3  FX & international markets  ⌄
CH4  International parity        ⌄
CH5  Forecasting & derivatives   ⌄
CH6  Hedging & borrowing (Wk 10 case) ⌄
CH7  Past-paper extras           ⌄
```

Each chapter expands to its guided lessons, then three fixed entries: **Full notes**, **Subjective exam prep**, **MCQ check**.

Footer controls: theme toggle (light/dark), print current page, reset progress.

### 4.2 Chapters and lessons

All sources are in `c:\dev\IFM\Study Materials\`:
- **Lecturer slides** (PDF): Week 1, Week 2 (+ group task, tutorial answer), Week 3 ×2, Weeks 5–6, Week 10 visual guide (image-only PDF)
- **Lecturer case study**: `Case Study BOP.pdf`. This is an exam-style question with a guided solution and a suggested marking split. It is the model for how all model answers in the hub are written.
- **Lecturer Excel workbook** (Weeks 5–6): IRP, CIA, PPP, Fisher, import budget, forward hedge, USD call, option payoffs
- **Textbook slides** (Eun, Resnick & Chuluun 2026, `.pptx`): Ch1 Globalization & the MNF, Ch2 International monetary system, Ch3 BOP, Ch4 Corporate governance, Ch5 Market for FX, Ch6 Parity & forecasting, Ch7 Futures & options, Ch11 International banking & money market, Ch12 International bond market, Ch13 International equity markets

"PP" = appears in past papers. "SF n" = Study Focus point n. "Eun n" = textbook chapter n.

**CH1 MNC overview** (Week 1 slides; Eun 1, 4)
1. What an MNC is and what its financial manager decides; what's special about international finance (FX risk, political risk, market imperfections, expanded opportunity set); goal of shareholder-wealth maximisation (Eun 1)
2. Why firms go international: motives (markets, resources, cost, knowledge, diversification) and the strategic motives asked in PP (market-seeking, resource-seeking, efficiency-seeking, knowledge-seeking)
3. Ways to enter foreign markets: export, licensing, franchising, joint venture, acquisition, new subsidiary
4. Risks faced by MNCs; how conditions affect cash flows, required return and valuation (PP)
5. Corporate governance and the agency problem: why agency costs are larger for an MNC (PP), and remedies (board, incentive contracts, concentrated ownership, transparency, debt, activism, overseas listing, market for corporate control) (Eun 4)

**CH2 International flow of funds and the monetary system** (Week 2 slides, group task, tutorial answer, BOP case study; Eun 2, 3)
1. BOP: purpose, credit (+) vs debit (−), double entry
2. The four accounts: current (goods, services, primary, secondary income), capital, financial (FDI vs portfolio vs other), official reserves; statistical discrepancy; BOP identity
3. Current-account calculations, and how exchange rates affect trade, including the J-curve
4. Exchange rates, interest rates and inflation → BOP, and BNM's policy tools (OPR, SRR, FX intervention), using the case-study structure: **effect → BOP channel → policy tool** (PP May 2023, May 2025)
5. Flow-of-funds effects between two countries (capital flight and inflow, money supply, exchange rate, inflation, borrowing rates)
6. The international monetary system: gold standard → Bretton Woods → flexible rates; current exchange-rate arrangements (pegs, currency boards); fixed vs flexible; currency crises, especially the **Asian crisis** (causes driven by capital flows: PP May 2023) (Eun 2)

**CH3 FX market and international financial markets** (Week 3 slides ×2; Eun 5, 11, 12, 13)
1. Reading a quote: base/quote currency, direct vs indirect, reciprocals, % change, appreciation vs depreciation (PP Sept 2025 Q1 is exactly this)
2. Bid–ask, the spread, which rate a customer uses, and cross-rate bid–ask (Eun 5)
3. Market structure and participants (the PP "two main types" with an example each); spot, forward and swap transactions; components of FX trading; long/short positions
4. Cross rates
5. Arbitrage: locational and **triangular** (PP every paper: detect the inconsistency, route the money, compute the profit)
6. International money market and banking: **Eurocurrency** (SF 13), Eurocredits, Euronotes, Euro-CP, LIBOR to RFRs; types of international banking offices (Eun 11)
7. International bond and equity markets: foreign bonds vs Eurobonds, bond instrument types; cross-listing and ADRs (Eun 12, 13)

**CH4 International parity relationships** (Week 5–6 slides, Excel workbook, Week 10 guide; Eun 6)
1. Law of one price and arbitrage
2. Interest rate parity: forward rate, forward premium/discount (SF 1, 2)
3. Covered interest arbitrage: is there an opportunity, which way to borrow, profit (SF 3; PP)
4. PPP: absolute PPP and the Big Mac index (over/undervaluation); relative PPP, approximate and exact (SF 4, 5)
5. Why PPP deviates: transport costs, trade barriers, non-traded goods, capital flows, intervention, different baskets (SF 6)
6. Fisher effect (approximate and exact) and the International Fisher Effect (SF 7, 8, 9)
7. The unified parity triangle; why "borrow cheap, invest high, no risk" fails (PP Dec 2025)

**CH5 Exchange-rate forecasting and currency derivatives** (Week 6 slides, Excel workbook; Eun 6, 7)
1. Why companies forecast; efficient-market, fundamental and technical approaches; limits of forecasts
2. Forwards vs futures (platform, terms, settlement, flexibility, daily resettlement/marking to market); futures standard features; buying vs selling futures to hedge a payable or receivable (PP every paper)
3. Options: call vs put, buyer vs writer, intrinsic value, net profit, payoff graphs, factors affecting premiums (PP)
4. Choosing a hedge: importer vs exporter, forward vs call vs put, number of contracts

**CH6 Hedging and borrowing: the Week 10 case** (Week 10 visual guide). Highest priority.
1. The case setup and the parity triangle applied to RM/USD
2. Why an importer forecasts (SF 10)
3. Import payment at spot vs forecast vs forward (SF 11); forward contract pros and limits (SF 12)
4. Eurocurrency for short-term MNC financing (SF 13)
5. Foreign loan repayment: domestic vs USD loan, total RM cost (SF 14)
6. **Break-even future spot rate** for borrowing: the rate at which a USD loan costs the same in RM as an RM loan, $S^* = S_0 \times \frac{1+i_{MYR}}{1+i_{USD}}$. Compare it with the forecast to choose the loan. This is a question type reported from the current semester's exam.
7. The borrowing decision using interest and inflation differentials (IFE/PPP) (SF 15); the CFO checklist

**CH7 Past-paper extras** (asked in the past papers but not in the lecturer's slides). Shorter lessons, clearly labelled "not in your lecturer's slides; appeared in past papers".
1. Transaction, economic and translation exposure (PP Sept 2025 Q5)
2. Country risk and how it enters international capital budgeting; why a large NPV doesn't justify ignoring risk (PP May 2024 Q4–Q5, Sept 2025 Q5)

### 4.3 Study focus map page
A table of the 15 Study Focus points. Each row has links to its lesson(s) and drill(s) and a "confident" checkbox saved in localStorage. A progress count sits at the top.

## 5. Lesson layout (fixed for every guided lesson)

Modelled on the reference site's `#l6-trees`:

1. **Header**: eyebrow `CH4 · LESSON 3 OF 7`, a title, and a one-sentence summary.
2. **The big story**: a plain-English hook with a Malaysian example where possible (2–4 sentences).
3. **Concept tabs**: 2–4 tabs, e.g. *Formula* / *Step by step* / *Worked example* / *Common slip*. Use KaTeX for maths. Every rate shows its units.
4. **Widget**: an interactive figure where the topic has numbers (see §6.3). Concept-only lessons get a diagram (inline SVG) instead.
5. **Scenario cards**: 2–3 short situations. Each has a button that reveals the answer.
6. **Exam lens**: bullets on how this is examined, the command words used, and the marks.
7. **Quick check**: one question with a reveal.
8. **Prev / next** navigation.

Opening a lesson marks it as visited. A "Mark as learned" button sets it as learned, and that drives the progress bar.

Per chapter there are also:
- **Full notes**: everything in the chapter on one page, for printing and quick reading.
- **Subjective exam prep**: past-paper-*style* questions (rewritten, not verbatim) with model answers, mark allocation, and answer structure ("define → explain with example → apply to the case").
- **MCQ check**: see §7.

## 6. Calculation drills (new; neither reference site has this)

### 6.1 Behaviour
- The **Drills page** lists drill types grouped by chapter, each with a "best streak / attempts" badge.
- A drill **generates a scenario with random but realistic numbers** (e.g. RM/USD in 4.10–4.80; rates 1–10%; amounts rounded to the nearest 10,000).
- It shows a **step list**. The student types an answer per step and presses Check. Each step is marked ✓/✗ independently, so one early slip doesn't hide later understanding.
- **Hint** shows the formula for the current step. **Show working** reveals the full worked solution, laid out the way it should be written in the exam (units on every line, final interpretation sentence).
- **New numbers** regenerates. Attempts and correct counts per drill type are stored in localStorage.
- Tolerance: rates to 4 d.p. with ±0.0005 accepted; money within ±0.1% or ±1 unit, whichever is larger; percentages ±0.01 pp. Accept "4.4151", "RM4.4151" and "4,415.1" style inputs (strip currency symbols and commas).
- Where a step is a decision (e.g. "Which way do you borrow?", "Exercise the option?"), use buttons, not free text.
- Generators must avoid degenerate cases (zero arbitrage profit, a strike equal to spot), unless the drill is about that case.

### 6.2 Drill types (minimum set)

| # | Drill | Steps the student fills | SF |
|---|---|---|---|
| D1 | Quote reading and % change | Reciprocal; amount of foreign currency costs; % change; appreciated/depreciated | — |
| D2 | Bid–ask | Which rate; amount paid/received; spread | — |
| D3 | Cross rate | Implied cross; amount conversion | — |
| D4 | Triangular arbitrage | Implied cross vs quoted; direction (button); amounts after each of the 3 legs; profit | — |
| D5 | IRP forward rate | Growth factors; F; premium/discount %; which currency is at a discount | 1, 2 |
| D6 | Covered interest arbitrage | Home deposit value; foreign route hedged value; opportunity? (button); borrow which currency; profit | 3 |
| D7 | Relative PPP | Approximate expected spot; exact expected spot; % change; does the actual rate agree (button + reason) | 4, 5, 6 |
| D8 | Big Mac / absolute PPP | Implied PPP rate; over/undervaluation %; which currency | — |
| D9 | Fisher | Approximate nominal; exact nominal; difference; real rate given nominal | 7, 8 |
| D10 | IFE | Expected % change in the currency from the interest differential; direction | 9 |
| D11 | Importer payment | RM cost at spot, forecast and forward; best choice; RM saving vs forecast | 10, 11, 12 |
| D12 | Option profit | Exercise? (button); intrinsic value; net per unit; total for N units/contracts; buyer vs writer | — |
| D13 | Number of contracts | Futures/option contracts needed for an exposure | — |
| D14 | Foreign loan cost | Domestic loan RM repayment; foreign loan foreign-currency repayment; RM at forecast spot; extra cost or saving; which loan (button) | 13, 14, 15 |
| D16 | **Break-even spot for borrowing** | Given the MYR and USD borrowing rates and today's spot: break-even future spot $S^*$; given a forecast, which loan is cheaper (button); RM saving. Variants: solve for the break-even USD rate given $S^*$; non-annual terms (e.g. 6-month rates quoted p.a.) | 14, 15 |
| D15 | **Week 10 chained case** | One scenario, all of SF 1–15 in sequence (forward, PPP, Fisher, import, loan), ending with written-decision prompts that reveal model sentences | 1–15 |

### 6.3 Widgets (inside lessons; sliders/inputs that update live)
- **CH3**: cross-rate triangle (three quotes; shows the arbitrage loop and profit when inconsistent).
- **CH4**: IRP/CIA balance (spot, F, two rates; shows the hedged return each way and the arbitrage direction). PPP inflation slider (expected spot path). Fisher stack (real + inflation bars, approximate vs exact).
- **CH5**: option payoff graph builder (call/put, buyer/writer, strike, premium; draws the payoff line, breakeven and the max loss/gain region). Forward vs futures vs option comparison table.
- **CH6**: importer cost comparator (spot/forecast/forward bars for any USD amount). Loan cost comparator (RM vs USD loan with a future-spot slider, showing the break-even point).
- **CH2**: BOP sorter (drag/click transactions into accounts, then +/−).

## 7. MCQ checks
- About 10–15 questions per chapter, each with 4 options, the correct index and an explanation. These are for understanding only; the final has no MCQ.
- A per-chapter MCQ page, plus "MCQ check (all chapters)" with chapter filter, question count and shuffle. "Retry missed" re-asks only the questions answered wrong. No timer.
- Missed question IDs are stored in localStorage.

## 8. Exam-shape pages

### 8.1 What the final looks like
Derived from the 4 past papers in `c:\dev\IFM\Past Year\` (named by semester: **May 2023, May 2024, May 2025, Sept 2025**; the papers were sat in Aug 2023, Aug 2024, Aug 2025 and Dec 2025). May 2023, May 2025 and Sept 2025 have extractable text. May 2024 is a scanned layered PDF and only partly readable (known: Q3 parity mechanism + CIA with Canadian dollar, Q4–Q5 country risk/NPV). Note in the PDF "May 2023" an unrelated GEB2173 paper is appended after the IFM paper; ignore it.
- Format: 3 hours, 5 questions × 20 marks, answer all; typical split per question is a short theory part (4–6 marks), a calculation (6–10) and an evaluation (4–10).
- A **topic-frequency table**: rows = topics, columns = the 4 papers, ✓ where examined. This is a summary only, never reproduced question text.
- An "**also reported**" row for the break-even borrowing spot question (from a classmate, current semester).
- **Command words** and what each demands (define, explain, discuss, analyse, assess, evaluate, construct, justify).
- A callout on the Week 10 / Study Focus finding (§1).

### 8.2 Mock exams
- **Three original mock papers.** Each has 5 × 20 marks and follows the recurring pattern:
  - Q1: BOP or flow of funds or MNC theory
  - Q2: derivatives (forwards/futures/options)
  - Q3: FX quotes or triangular arbitrage
  - Q4: parities (IRP/CIA/PPP/Fisher)
  - Q5: a Week-10-style chained hedging-and-borrowing case
- Original scenarios and numbers (Malaysian companies, RM-based where natural).
- Each part has a **model answer with a marking guide** in the lecturer's style from `Case Study BOP.pdf` (e.g. "definition (2) + period (1) + double entry (1) + credit/debit (1)"), hidden by default behind "Show answer". The page has "show all / hide all" controls.
- An optional 3-hour countdown timer.

### 8.3 Other exam-prep pages
- **Quick start**: how to use the hub in the final days (order: Week 10 case, then drills, then mocks).
- **Formula sheet**: every formula with units, a one-line meaning and a link to its drill. Searchable, with a "hide formulas, recall mode" toggle.
- **Cheat sheet**: one dense summary per chapter.
- **Dangerous confusions**: e.g. direct vs indirect quotes; which rate is the base in % change; IRP vs IFE vs PPP; forward discount vs depreciation; bid vs ask from the customer's side; call vs put for importer vs exporter; forward vs futures; approximate vs exact formulas; payoff vs profit.
- **Exam strategy and answer templates**: how to set out arbitrage steps, CIA, PPP verdicts and "advise the company" paragraphs.

## 9. Technical design

- **Static site, no build step**, deployable to GitHub Pages as a new repo. Plain HTML/CSS/JS. KaTeX from CDN for maths. A Google Font is allowed.
- **Start from the student's ML hub code** (downloaded copies are in the session scratchpad and live at `aimanrohazlan.github.io/ml-study-hub/assets/...`). Restructure it into the lazy page model below. Do not copy code from agentarrow96.
- **Lazy loading:** `index.html` holds the shell (sidebar and an empty `<section data-page="id">` per page). Opening a page injects `<script src="assets/pages/<id>.js">`, which calls `IFM.page("<id>", html)`. Idle-time preloading of the remaining pages is allowed after first paint. Deep links use the URL hash (`#ch4-cia`).
- **Drill engine:** one `assets/js/drills.js` with a registry of generators. Each generator returns `{ scenarioHtml, steps:[{label, answer, kind:'number'|'choice', tolerance, unit, hint}], workingHtml }`. Generators are pure functions of a seeded RNG, so they are testable and a "seed" can be shown and shared.
- **Widgets:** `assets/js/widgets.js`, attached by `data-widget="name"` after a page loads.
- **State:** a single localStorage key (`ifm-study-hub-v1`) holding learned lessons, MCQ misses, drill stats, focus-map ticks, theme. Safe wrapper for private mode, as in the ML hub's `core.js`.
- **Slide images:** shown inside lessons as `<figure>` elements with a caption naming the source ("Lecturer · Week 5, slide 7" or "Eun Ch6 · Exhibit 6.9"), `loading="lazy"`, WebP, about 1200px wide. Tapping a figure opens it full screen. How they are produced:
  - **Lecturer PDFs:** a one-off build script (`tools/render-slides.mjs`) uses `puppeteer-core` driving the installed Chrome (`C:\Program Files\Google\Chrome\Application\chrome.exe`) with pdf.js to render each page to an image. Native-module tools are blocked on this machine by Windows Application Control, and there is no poppler or LibreOffice.
  - **Week 10 guide:** pages are already images. Extract them as done during research (PDF → JPEG layers), then convert to WebP.
  - **Textbook `.pptx`:** no renderer is available, so use only the embedded figures/exhibits from `ppt/media/` (map each to its slide via `ppt/slides/_rels`). Text-only textbook slides are not shown as images.
  - Only slides that support a lesson are included, not whole decks.
- **Look:** follows the reference site. Dark slate sidebar, light content area, a card-based lesson body, an accent colour per chapter, light/dark theme. Diagrams are inline SVG with a hand-drawn feel (handwriting font for labels is optional).
- **Mobile:** sidebar becomes a slide-out menu; widgets and tables must work at 375px width.
- **Accessibility:** buttons are real `<button>`s; reveal controls set `aria-expanded`; colour is never the only signal for ✓/✗.

## 10. Correctness and testing
- A **Node test script** (`tests/`) runs every drill generator over many seeds and checks each answer against an independent recalculation, plus invariants (e.g. IRP: covered returns equal at the parity forward; triangular: profit > 0 in the stated direction).
- Every worked example in lessons, mocks and the formula sheet is backed by a small fixture checked by the same script (or computed at runtime by the same functions the drills use).
- Sanity anchors from the course materials must reproduce exactly:
  - Week 5: F = 4.20 × 1.03/1.05 = **RM4.12/USD** (4.1200)
  - CIA example: **USD1,068,000** vs **USD1,050,000**
  - Fisher: approximate **5%**, exact **5.06%**
  - Week 10: F = 4.50 × 1.04/1.06 = **RM4.4151**; PPP = 4.50 × 1.04/1.02 = **RM4.5882**; Fisher exact **7.12%**; import **RM900,000 / 940,000 / 910,000**; loans **RM4,680,000** vs **RM4,982,000** (difference **RM302,000**); break-even borrowing spot = 4.50 × 1.04/1.06 = **RM4.4151** (the same number as the IRP forward, and the lesson should point this out: the forecast RM4.70 is above it, so the USD loan is dearer)
- Manual check in a desktop and a phone-width browser before publishing.

## 11. Decided vs left to the builder

**Decided (with the student):** chapter scope; the fixed lesson layout; past papers used only as a pattern for mocks; lazy page loading; calculation drills; MCQs for understanding only; build on the student's own ML hub engine; static GitHub Pages site.

**Decided later:** slide images are used (§9); the break-even borrowing spot gets its own lesson and drill (D16).

**My calls (the student can override):** CH7 "past-paper extras" chapter; textbook-only topics (monetary system, governance, banking, bonds, equity) get lessons but lighter treatment than the Study Focus topics; three mock papers; drill tolerance rules; RM/USD as the default currency pair in generated questions; folder `c:\dev\IFM\ifm-study-hub\`.

**Left to the builder:** exact colours and typography within the reference style; number of scenario cards per lesson (2–3); exact MCQ count per chapter (10–15); file split inside `assets/`; wording of all teaching text (accurate, plain English, Malaysian examples where natural).
