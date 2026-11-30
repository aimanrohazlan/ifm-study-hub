#!/usr/bin/env node
/* Content lint: layout contract, links, images, maths delimiters, checked numbers, MCQ banks.
   Usage: node tools/check-pages.mjs [--ch N] [--page id] [--dir pagesDir]   (no flags = whole site) */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { parse } from 'node-html-parser';

const ROOT = path.resolve(import.meta.dirname, '..');
const require = createRequire(import.meta.url);
const IFM = require(path.join(ROOT, 'assets/js/manifest.js'));
const fx = require(path.join(ROOT, 'assets/js/fx.js'));
const drills = require(path.join(ROOT, 'assets/js/drills-gen.js'));

const args = process.argv.slice(2);
const opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : null; };
const onlyCh = opt('ch') ? Number(opt('ch')) : null;
const onlyPage = opt('page');
const pagesDir = path.resolve(ROOT, opt('dir') || 'assets/pages');
const fullRun = onlyCh == null && !onlyPage;

const problems = [];
const report = (file, msg) => problems.push(`${file}: ${msg}`);

const pages = IFM.pages();
const ids = new Set(pages.map(p => p.id));
const drillIds = new Set(drills.list.map(d => d.id));
const widgetNames = new Set([...fs.readFileSync(path.join(ROOT, 'assets/js/widgets.js'), 'utf8').matchAll(/register\('([\w-]+)'/g)].map(m => m[1]));
const NO_FILE = p => p.kind === 'mcq' || p.id === 'mcq';

let targets = pages.filter(p => !NO_FILE(p));
if (onlyCh != null) targets = targets.filter(p => p.chapter === onlyCh);
if (onlyPage) targets = targets.filter(p => p.id === onlyPage);
if (onlyPage && !targets.length) report(onlyPage, 'not a page id in the manifest');

// ---------- page checks ----------
const ORDER = [
  ['page-header', 'header.page-header'], ['big-story', 'section.big-story'], ['concept-tabs', 'section.concept-tabs'],
  ['widget-or-diagram', 'figure.widget, figure.diagram'], ['scenarios', 'section.scenarios'], ['exam-lens', 'section.exam-lens'], ['quick-check', 'section.quick-check'],
];

function loadPage(p) {
  const file = path.join(pagesDir, p.id + '.js');
  const rel = path.relative(ROOT, file);
  if (!fs.existsSync(file)) { report(rel, 'missing page file'); return null; }
  const code = fs.readFileSync(file, 'utf8');
  if (code.includes('${')) report(rel, 'contains "${" (template-literal interpolation is not allowed in page files)');
  let got = null;
  try { vm.runInNewContext(code, { IFM: { page: (id, html) => { got = { id, html }; } } }, { filename: rel }); }
  catch (e) { report(rel, 'does not evaluate: ' + e.message); return null; }
  if (!got) { report(rel, 'never calls IFM.page'); return null; }
  if (got.id !== p.id) report(rel, `calls IFM.page('${got.id}') but the file is for '${p.id}'`);
  return { rel, html: got.html };
}

function checkMath(rel, html) {
  const text = parse(html).text;
  const noDisplay = text.replace(/\$\$[\s\S]*?\$\$/g, ' ');
  if ((noDisplay.match(/\$\$/g) || []).length) report(rel, 'unbalanced $$ display math');
  const singles = (noDisplay.match(/(?<!\\)\$/g) || []).length;
  if (singles % 2) report(rel, `unbalanced $ inline math (${singles} unescaped $ signs); write currency as USD, not $`);
  if (/\\\(|\\\[/.test(text)) report(rel, 'uses \\( or \\[ math delimiters; use $ and $$');
}

// Casual phrasings the lecturer marks down; each maps to the finance term to use instead.
const INFORMAL = [
  [/\bwiped? out\b/i, 'wiped out', 'offset / eroded'],
  [/\bfree lunch\b/i, 'free lunch', 'riskless (arbitrage) profit'],
  [/\bbills?\b/i, 'bill', 'payable / invoice'],
  [/\bremoves? the (risk|uncertainty)\b/i, 'removes the risk', 'eliminates / hedges the exposure'],
  [/\b(cheap|dear) in the\b/i, 'cheap/dear in the market', 'undervalued / overvalued'],
  [/\bstraight off\b/i, 'straight off', 'erodes'],
];
function checkTerminology(rel, html) {
  const root = parse(html);
  root.querySelectorAll('[data-lint-ignore]').forEach(el => el.remove()); // e.g. "phrases to avoid" glossaries
  const text = root.text;
  for (const [re, word, use] of INFORMAL) if (re.test(text)) report(rel, `terminology: "${word}" → use "${use}"`);
}

function checkLesson(rel, root, p) {
  const all = root.querySelectorAll('*');
  let last = -1;
  for (const [name, sel] of ORDER) {
    const el = root.querySelector(sel);
    if (!el) { report(rel, `missing ${name}`); continue; }
    const idx = all.indexOf(el);
    if (idx < last) report(rel, `${name} is out of order (expected: ${ORDER.map(o => o[0]).join(' → ')})`);
    last = Math.max(last, idx);
  }
  const eb = root.querySelector('.page-header .eyebrow');
  const want = `CH${p.chapter} · LESSON ${p.index} OF ${p.total}`;
  if (!eb || eb.text.trim() !== want) report(rel, `eyebrow should read "${want}" (LESSON index), found "${eb ? eb.text.trim() : 'none'}"`);
  const tabs = root.querySelectorAll('.concept-tabs .tab');
  if (tabs.length < 2 || tabs.length > 4) report(rel, `concept-tabs needs 2–4 tabs, found ${tabs.length}`);
  for (const t of tabs) if (!root.querySelector(`.tab-panel[data-panel="${t.getAttribute('data-tab')}"]`)) report(rel, `tab "${t.getAttribute('data-tab')}" has no matching tab-panel`);
  const sc = root.querySelectorAll('.scenarios .scenario').length;
  if (sc < 2 || sc > 3) report(rel, `scenarios needs 2–3 scenario cards, found ${sc}`);
}

function checkCommon(rel, root) {
  for (const b of root.querySelectorAll('.reveal')) {
    const nx = b.nextElementSibling;
    if (!nx || !nx.classList.contains('reveal-body')) report(rel, 'a .reveal button is not followed by a .reveal-body');
  }
  for (const a of root.querySelectorAll('[data-nav]')) if (!ids.has(a.getAttribute('data-nav'))) report(rel, `data-nav="${a.getAttribute('data-nav')}" is not a page`);
  for (const a of root.querySelectorAll('[data-drill]')) if (!drillIds.has(a.getAttribute('data-drill'))) report(rel, `data-drill="${a.getAttribute('data-drill')}" is not a drill`);
  for (const w of root.querySelectorAll('[data-widget]')) if (!widgetNames.has(w.getAttribute('data-widget'))) report(rel, `data-widget="${w.getAttribute('data-widget')}" is not a registered widget`);
  for (const img of root.querySelectorAll('img')) {
    const src = img.getAttribute('src') || '';
    if (!/^(https?:|data:)/.test(src) && !fs.existsSync(path.join(ROOT, src))) report(rel, `image not found: ${src}`);
    if (!img.getAttribute('alt')) report(rel, `image without alt text: ${src}`);
  }
  for (const f of root.querySelectorAll('figure.slide')) if (!f.querySelector('figcaption .src')) report(rel, 'figure.slide needs <figcaption> with a .src source label');
  for (const n of root.querySelectorAll('.num[data-check]')) {
    const expr = n.getAttribute('data-check'), dp = Number(n.getAttribute('data-dp') ?? 2);
    let val;
    try { val = Function('fx', `"use strict"; return (${expr});`)(fx); } catch (e) { report(rel, `data-check "${expr}" throws: ${e.message}`); continue; }
    const want = Number(Number(val).toFixed(dp));
    const shown = Number(n.text.replace(/−/g, '-').replace(/[^0-9.\-]/g, ''));
    if (!Number.isFinite(shown) || Math.abs(shown - want) > 1e-9) report(rel, `data-check "${expr}" = ${want.toFixed(dp)} but the page shows "${n.text.trim()}"`);
  }
}

for (const p of targets) {
  const pg = loadPage(p);
  if (!pg) continue;
  const root = parse(pg.html);
  checkMath(pg.rel, pg.html);
  checkTerminology(pg.rel, pg.html);
  if (p.kind === 'lesson') checkLesson(pg.rel, root, p);
  checkCommon(pg.rel, root);
}

// ---------- MCQ banks ----------
const bankChapters = fullRun ? IFM.manifest.chapters.map(c => c.n) : onlyCh != null ? [onlyCh] : [];
const seen = new Set();
for (const n of bankChapters) {
  const file = path.join(ROOT, `assets/data/mcq/ch${n}.js`), rel = path.relative(ROOT, file);
  if (!fs.existsSync(file)) { report(rel, 'missing MCQ bank'); continue; }
  let qs = null;
  try { vm.runInNewContext(fs.readFileSync(file, 'utf8'), { IFM: { mcqBank: (k, q) => { qs = q; if (k !== n) report(rel, `mcqBank(${k}) in the file for chapter ${n}`); } } }); }
  catch (e) { report(rel, 'does not evaluate: ' + e.message); continue; }
  if (!qs) { report(rel, 'never calls IFM.mcqBank'); continue; }
  if (qs.length < 10 || qs.length > 15) report(rel, `needs 10–15 questions, has ${qs.length}`);
  for (const q of qs) {
    if (seen.has(q.id)) report(rel, `duplicate question id ${q.id}`); seen.add(q.id);
    if (!Array.isArray(q.o) || q.o.length !== 4) report(rel, `${q.id}: needs exactly 4 options`);
    if (!(Number.isInteger(q.a) && q.a >= 0 && q.a < 4)) report(rel, `${q.id}: answer index must be 0–3`);
    if (!q.e || !String(q.e).trim()) report(rel, `${q.id}: missing explanation`);
    checkMath(rel + ' ' + q.id, [q.q, ...q.o, q.e].join(' '));
    checkTerminology(rel + ' ' + q.id, [q.q, ...q.o, q.e].join(' '));
  }
}

if (problems.length) { console.log(problems.join('\n')); console.log(`\n${problems.length} problem(s).`); process.exit(1); }
console.log(`OK: ${targets.length} page(s)${bankChapters.length ? `, ${bankChapters.length} MCQ bank(s)` : ''} checked.`);
