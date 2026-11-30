import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { openSite, go, closeBrowser } from './helpers/browser.mjs';

after(closeBrowser);

test('dashboard: stats, next-up follows the recommended order, continue points to the last lesson visited', async () => {
  const { page, errors } = await openSite();
  await page.evaluate(() => { IFM.store.reset(); });
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => document.querySelector('#sec-quick-start .dash'));
  assert.match(await page.$eval('#sec-quick-start .dash-stats', el => el.textContent), /0\s*\/\s*38/);
  assert.equal(await page.$eval('#sec-quick-start [data-dash="next"]', el => el.dataset.nav), 'ch6-case');
  assert.equal(await page.$('#sec-quick-start [data-dash="continue"]'), null);
  assert.equal(await page.$$eval('#sec-quick-start .dash-ch', els => els.length), 7);
  // learn the first CH6 lesson, visit a CH4 lesson, come back
  await page.evaluate(() => IFM.store.set('learned.ch6-case', true));
  await go(page, 'ch4-cia');
  await go(page, 'quick-start');
  assert.equal(await page.$eval('#sec-quick-start [data-dash="next"]', el => el.dataset.nav), 'ch6-why-forecast');
  assert.equal(await page.$eval('#sec-quick-start [data-dash="continue"]', el => el.dataset.nav), 'ch4-cia');
  assert.match(await page.$eval('#sec-quick-start .dash-stats', el => el.textContent), /1\s*\/\s*38/);
  assert.deepEqual(errors, []);
  await page.evaluate(() => IFM.store.reset());
  await page.close();
});

test('no duplicated label above page headers', async () => {
  const { page } = await openSite({ hash: 'formulas' });
  await page.waitForFunction(() => window.__rendered === 'formulas');
  const visibleCrumb = await page.evaluate(() => { const c = document.getElementById('crumbs'); return c && c.offsetParent !== null && c.textContent.trim(); });
  assert.ok(!visibleCrumb, `crumb still visible: ${visibleCrumb}`);
  await page.close();
});

test('phone: app bar shows the page title; lessons get a sticky bottom bar with prev / learned / next', async () => {
  const { page, errors } = await openSite({ width: 390, height: 844, hash: 'ch4-irp' });
  await page.waitForFunction(() => window.__rendered === 'ch4-irp');
  assert.match(await page.$eval('#appbar-title', el => el.textContent), /Interest rate parity/);
  const bar = await page.$eval('#lesson-bar', el => ({ shown: !el.hidden, pos: getComputedStyle(el).position, nav: [...el.querySelectorAll('[data-nav]')].map(a => a.dataset.nav) }));
  assert.ok(bar.shown); assert.equal(bar.pos, 'fixed'); assert.deepEqual(bar.nav, ['ch4-lop', 'ch4-cia']);
  await page.click('#lesson-bar [data-action="learned"]');
  assert.equal(await page.evaluate(() => IFM.store.get('learned.ch4-irp')), true);
  assert.equal(await page.$eval('#sec-ch4-irp .lesson-footer [data-action="learned"]', el => el.getAttribute('aria-pressed')), 'true');
  await go(page, 'formulas');
  assert.equal(await page.$eval('#lesson-bar', el => el.hidden), true);
  await page.evaluate(() => IFM.store.reset());
  assert.deepEqual(errors, []);
  await page.close();
});

test('desktop: no lesson bar, no app bar', async () => {
  const { page } = await openSite({ width: 1280, hash: 'ch4-irp' });
  await page.waitForFunction(() => window.__rendered === 'ch4-irp');
  assert.equal(await page.$eval('#lesson-bar', el => getComputedStyle(el).display), 'none');
  assert.equal(await page.$eval('#appbar', el => getComputedStyle(el).display), 'none');
  await page.close();
});

test('phone: main content uses the full screen width (app bar must not squeeze it)', async () => {
  const { page } = await openSite({ width: 390, height: 844, hash: 'ch4-irp' });
  await page.waitForFunction(() => window.__rendered === 'ch4-irp');
  const w = await page.$eval('#main', el => el.getBoundingClientRect().width);
  assert.ok(w >= 385, `main is only ${w}px wide`);
  await page.close();
});
