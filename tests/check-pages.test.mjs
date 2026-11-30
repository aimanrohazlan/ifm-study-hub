import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const GOOD = String.raw`<header class="page-header"><span class="eyebrow">CH4 · LESSON 3 OF 7</span><h2>Covered interest arbitrage</h2><p class="summary">x</p></header>
<section class="big-story"><p>Story with $i_{MY}$ maths.</p></section>
<section class="concept-tabs"><div class="tabs" role="tablist"><button class="tab" data-tab="f">Formula</button><button class="tab" data-tab="w">Worked</button></div>
<div class="tab-panel" data-panel="f">$$F = S \times \frac{1+i_h}{1+i_f}$$</div>
<div class="tab-panel" data-panel="w"><p>F = <span class="num" data-check="fx.irpForward(4.50,0.04,0.06)" data-dp="4">4.4151</span>, see <a data-nav="ch4-irp">IRP</a> and <a data-drill="d6">drill</a>.</p></div></section>
<figure class="widget" data-widget="cia"></figure>
<section class="scenarios"><div class="scenario"><h4>A</h4><button class="reveal">Why?</button><div class="reveal-body">a</div></div><div class="scenario"><h4>B</h4><button class="reveal">Why?</button><div class="reveal-body">b</div></div></section>
<section class="exam-lens"><ul><li>x</li></ul></section>
<section class="quick-check"><p>Q</p><button class="reveal">Reveal</button><div class="reveal-body">A</div></section>`;

function run(html, id = 'ch4-cia') {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ifm-lint-'));
  fs.writeFileSync(path.join(dir, id + '.js'), `IFM.page('${id}', String.raw\`${html}\`);`);
  const r = spawnSync(process.execPath, ['tools/check-pages.mjs', '--dir', dir, '--page', id], { cwd: ROOT, encoding: 'utf8' });
  return { code: r.status, out: (r.stdout || '') + (r.stderr || '') };
}

test('a good lesson passes', () => {
  const r = run(GOOD);
  assert.equal(r.code, 0, r.out);
});

test('missing exam lens is reported', () => {
  const r = run(GOOD.replace(/<section class="exam-lens">.*?<\/section>/s, ''));
  assert.equal(r.code, 1); assert.match(r.out, /exam-lens/);
});

test('parts out of order are reported', () => {
  const lens = GOOD.match(/<section class="exam-lens">.*?<\/section>/s)[0];
  const r = run(GOOD.replace(lens, '').replace('<section class="big-story">', lens + '<section class="big-story">'));
  assert.equal(r.code, 1); assert.match(r.out, /order/);
});

test('wrong eyebrow is reported', () => {
  const r = run(GOOD.replace('LESSON 3 OF 7', 'LESSON 2 OF 7'));
  assert.equal(r.code, 1); assert.match(r.out, /LESSON/);
});

test('a checked number that disagrees with fx is reported', () => {
  const r = run(GOOD.replace('>4.4151<', '>4.4150<'));
  assert.equal(r.code, 1); assert.match(r.out, /data-check/);
});

test('unknown drill, nav target and widget are reported', () => {
  const r = run(GOOD.replace('data-drill="d6"', 'data-drill="d99"').replace('data-nav="ch4-irp"', 'data-nav="nope"').replace('data-widget="cia"', 'data-widget="zzz"'));
  assert.equal(r.code, 1); assert.match(r.out, /d99/); assert.match(r.out, /nope/); assert.match(r.out, /zzz/);
});

test('unbalanced $ math is reported', () => {
  const r = run(GOOD.replace('$i_{MY}$ maths', '$i_{MY} maths'));
  assert.equal(r.code, 1); assert.match(r.out, /math/);
});

test('a reveal without a following reveal-body is reported', () => {
  const r = run(GOOD.replace('<div class="reveal-body">a</div>', ''));
  assert.equal(r.code, 1); assert.match(r.out, /reveal/);
});

test('template-literal interpolation in a page file is reported', () => {
  const r = run(GOOD.replace('Story with', 'Story ${x} with'));
  assert.equal(r.code, 1); assert.match(r.out, /\$\{/);
});

test('a missing image file is reported', () => {
  const r = run(GOOD.replace('<section class="exam-lens">', '<figure class="slide"><img src="assets/img/nope.webp" alt="x"><figcaption>x <span class="src">Lecturer</span></figcaption></figure><section class="exam-lens">'));
  assert.equal(r.code, 1); assert.match(r.out, /nope\.webp/);
});

test('informal wording is reported (lecturer wants finance terminology)', () => {
  const r = run(GOOD.replace('Story with', 'The bill gets wiped out, a free lunch that removes the risk. Story with'));
  assert.equal(r.code, 1);
  assert.match(r.out, /terminology/);
  assert.match(r.out, /wiped out/);
});

test('terminology check skips elements marked data-lint-ignore (e.g. a glossary of phrases to avoid)', () => {
  const r = run(GOOD.replace('Story with', '<span data-lint-ignore>not "wiped out"</span> Story with'));
  assert.equal(r.code, 0, r.out);
});
