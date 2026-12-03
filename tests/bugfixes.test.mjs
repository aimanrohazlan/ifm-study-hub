import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { openSite, go, closeBrowser } from './helpers/browser.mjs';
after(closeBrowser);

test('mock timer follows real elapsed time, not tick count (background tabs throttle timers)', async () => {
  const { page } = await openSite({ hash: 'mock-1' });
  await page.waitForFunction(() => document.querySelector('#sec-mock-1 .mock-timer'));
  await page.click('#sec-mock-1 [data-mock="start"]');
  await page.evaluate(() => { const real = Date.now; const t0 = real(); Date.now = () => t0 + (real() - t0) + 3600 * 1000; });
  await new Promise(r => setTimeout(r, 1300));
  assert.match(await page.$eval('#sec-mock-1 .mock-timer', el => el.textContent.trim()), /^1:59:5\d$|^2:00:00$/);
  await page.close();
});

test('a page script that loads but never registers resolves to failure instead of Loading forever', async () => {
  const { page, errors } = await openSite();
  // '../js/fx' loads a real script (fx.js) that never calls IFM.page: the loader must give up, not hang.
  const result = await page.evaluate(() => Promise.race([
    IFM.load('../js/fx').then(v => (v === null ? 'failed' : 'html')),
    new Promise(r => setTimeout(() => r('hung'), 3000)),
  ]));
  assert.equal(result, 'failed');
  assert.deepEqual(errors, []);
  await page.close();
});

test('works offline: maths still renders with the CDN and Google Fonts blocked', async () => {
  const { page, errors } = await openSite({ hash: 'ch4-irp', block: ['cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'] });
  await page.waitForFunction(() => window.__rendered === 'ch4-irp');
  assert.ok(await page.$$eval('#sec-ch4-irp .katex', els => els.length) > 0, 'no KaTeX output');
  assert.deepEqual(errors, []);
  await page.close();
});
