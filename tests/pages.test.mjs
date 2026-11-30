// Every page whose file exists (plus runner-rendered pages) renders cleanly at desktop and phone widths.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { openSite, go, closeBrowser, ROOT } from './helpers/browser.mjs';

after(closeBrowser);
const IFM = createRequire(import.meta.url)(path.join(ROOT, 'assets/js/manifest.js'));
const ids = IFM.pages()
  .filter(p => p.kind === 'mcq' || p.id === 'mcq' || fs.existsSync(path.join(ROOT, 'assets/pages', p.id + '.js')))
  .map(p => p.id);

for (const width of [1280, 375]) {
  test(`all ${ids.length} available pages render at ${width}px`, async () => {
    const { page, errors } = await openSite({ width, height: 900 });
    const problems = [];
    for (const id of ids) {
      await go(page, id);
      const r = await page.evaluate(id => {
        const sec = document.getElementById('sec-' + id);
        const txt = sec.textContent;
        return {
          empty: txt.trim().length < 40,
          failed: /Could not load this page/.test(txt),
          needsMath: /\$/.test(sec.innerHTML.replace(/<annotation[\s\S]*?<\/annotation>/g, '')),
          katex: sec.querySelectorAll('.katex').length,
          katexErr: sec.querySelectorAll('.katex-error').length,
          overflow: document.documentElement.scrollWidth - window.innerWidth,
        };
      }, id);
      if (r.empty) problems.push(`${id}: empty`);
      if (r.failed) problems.push(`${id}: failed to load`);
      if (r.needsMath) problems.push(`${id}: unrendered $ math remains`);
      if (r.katexErr) problems.push(`${id}: ${r.katexErr} KaTeX error(s)`);
      if (r.overflow > 1) problems.push(`${id}: horizontal overflow ${r.overflow}px`);
    }
    assert.deepEqual(problems, []);
    assert.deepEqual(errors, []);
    await page.close();
  });
}
