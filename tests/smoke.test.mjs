import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { openSite, go, closeBrowser } from './helpers/browser.mjs';

after(closeBrowser);

test('home loads Quick start with no errors', async () => {
  const { page, errors } = await openSite();
  await page.waitForFunction(() => window.__rendered === 'quick-start');
  assert.ok(await page.$eval('#sec-quick-start', el => !el.hidden && el.textContent.trim().length > 0));
  assert.ok(await page.$eval('#sidebar', el => el.querySelectorAll('a[data-nav]').length > 40));
  assert.deepEqual(errors, []);
  await page.close();
});

test('unknown hash shows "Page not found" and the sidebar still works', async () => {
  const { page, errors } = await openSite({ hash: 'nonexistent' });
  await page.waitForFunction(() => window.__rendered === 'nonexistent');
  assert.match(await page.$eval('#page-missing', el => el.textContent), /Page not found/);
  await go(page, 'quick-start');
  assert.ok(await page.$eval('#sec-quick-start', el => !el.hidden));
  assert.deepEqual(errors, []);
  await page.close();
});

test('a page whose file is missing shows "Could not load this page." without uncaught errors', async () => {
  const { page, errors } = await openSite({ block: ['assets/pages/ch4-cia.js'] });
  await go(page, 'ch4-cia');
  assert.match(await page.$eval('#sec-ch4-cia', el => el.textContent), /Could not load this page\./);
  assert.deepEqual(errors, []);
  await page.close();
});

test('375px: no horizontal scroll and the menu button opens the sidebar', async () => {
  const { page, errors } = await openSite({ width: 375, height: 800 });
  await page.waitForFunction(() => window.__rendered === 'quick-start');
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 376));
  assert.equal(await page.$eval('#sidebar', el => el.classList.contains('open')), false);
  await page.click('#menu-btn');
  assert.equal(await page.$eval('#sidebar', el => el.classList.contains('open')), true);
  assert.deepEqual(errors, []);
  await page.close();
});

test('theme toggle sets data-theme="dark" and survives reload', async () => {
  const { page } = await openSite();
  await page.click('[data-action="theme"]');
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'dark');
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => window.IFM && window.IFM.ready);
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'dark');
  await page.click('[data-action="theme"]');
  await page.close();
});

test('lesson footer: prev/next from manifest and Mark as learned updates progress', async () => {
  const { page } = await openSite();
  await page.evaluate(() => IFM.page('ch4-irp', '<header class="page-header"><h2>IRP</h2></header><p>test</p>'));
  await go(page, 'ch4-irp');
  const nav = await page.$$eval('#sec-ch4-irp .lesson-footer [data-nav]', els => els.map(e => e.dataset.nav));
  assert.deepEqual(nav, ['ch4-lop', 'ch4-cia']);
  const before = await page.$eval('#overall-progress', el => el.textContent);
  await page.click('#sec-ch4-irp [data-action="learned"]');
  const afterText = await page.$eval('#overall-progress', el => el.textContent);
  assert.notEqual(before, afterText);
  assert.match(afterText, /1 \/ 38/);
  await page.click('#sec-ch4-irp [data-action="learned"]');
  await page.close();
});
