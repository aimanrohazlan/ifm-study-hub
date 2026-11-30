# IFM Study Hub

Revision site for **GEB3043 / GFB3043 International Financial Management**: guided lessons for 7 chapters, 16 calculation drills with fresh numbers and step-by-step checking, MCQ checks, 3 mock exams with marking guides, and exam-prep pages.

It is a static site with no build step. Open `index.html` directly in a browser, or host it on GitHub Pages.

## Use it locally

Open `index.html` in Chrome or Edge. Progress (learned lessons, drill streaks, MCQ misses, study-focus ticks) is saved in the browser's localStorage.

## Publish on GitHub Pages

1. Create a GitHub repository and push this folder to it (branch `main`).
2. In the repository's **Settings → Pages**, set the source to **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. The site appears at `https://<your-username>.github.io/<repo-name>/`.

## Structure

```
index.html                 shell (sidebar + page sections)
assets/js/fx.js            all finance maths (tested); used by drills, widgets and content checks
assets/js/drills-gen.js    16 drill generators (seeded, deterministic)
assets/js/answer.js        answer parsing and tolerance checks
assets/js/app.js           routing, lazy page loading, progress, theme
assets/js/widgets.js       8 interactive widgets
assets/js/mcq.js           MCQ runner; banks in assets/data/mcq/
assets/js/exam-tools.js    focus map, formula search, mock timer
assets/pages/<id>.js       one file per page, loaded only when opened
assets/img/                rendered lecture slides and textbook figures
tools/                     content checker and slide renderers
tests/                     node:test suites (unit + headless Chrome)
docs/                      design spec and implementation plan
```

## Development

Requirements: Node 20+ and Google Chrome (used headless by the tests).

```bash
npm install          # dev tools: puppeteer-core, pdfjs-dist, node-html-parser
npm test             # unit tests + browser tests
npm run check        # content checker: layout, links, images, finance terminology, every worked number
npm run slides       # re-render lecture PDFs to assets/img/slides (from ../Study Materials)
```

Textbook figures: `C:\ProgramData\anaconda3\python.exe -I tools/extract_pptx_media.py` (needs Pillow).

### Content rules (enforced by `npm run check`)

- Every guided lesson follows: header → big story → concept tabs → widget or diagram → 2–3 scenarios → exam lens → quick check.
- Every worked number is written as `<span class="num" data-check="fx...." data-dp="4">…</span>` and is recalculated from `fx.js`.
- Use formal finance terminology (e.g. "denominated in", "adjusted for", "offset", "eliminates the exposure").
- Write currency as `USD`, not `$` (KaTeX uses `$` for maths).

> **Public copy.** Lecture-slide and textbook figures are excluded (the lecturer's material is not for distribution). The full version with slides lives in the owner's local repository.
