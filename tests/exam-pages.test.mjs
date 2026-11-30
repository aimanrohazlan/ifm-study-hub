import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { openSite, closeBrowser } from './helpers/browser.mjs';

after(closeBrowser);

test('focus map: 15 points, ticking one persists across reload and updates the counter', async () => {
  const { page, errors } = await openSite({ hash: 'focus-map' });
  await page.waitForFunction(() => document.querySelectorAll('#sec-focus-map input[data-focus]').length === 15);
  await page.evaluate(() => IFM.store.set('focus', {}));
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => document.querySelectorAll('#sec-focus-map input[data-focus]').length === 15);
  await page.click('#sec-focus-map input[data-focus="3"]');
  assert.match(await page.$eval('#sec-focus-map .focus-count', el => el.textContent), /1 \/ 15/);
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => document.querySelector('#sec-focus-map input[data-focus="3"]'));
  assert.equal(await page.$eval('#sec-focus-map input[data-focus="3"]', el => el.checked), true);
  assert.match(await page.$eval('#sec-focus-map .focus-count', el => el.textContent), /1 \/ 15/);
  assert.deepEqual(errors, []);
  await page.evaluate(() => IFM.store.set('focus', {}));
  await page.close();
});

test('formula sheet: search filters rows; recall mode hides formulas until tapped', async () => {
  const { page, errors } = await openSite({ hash: 'formulas' });
  await page.waitForFunction(() => document.querySelectorAll('#sec-formulas .ff-row').length >= 15);
  await page.type('#sec-formulas #ff-search', 'fisher');
  const vis = await page.$$eval('#sec-formulas .ff-row', rows => rows.filter(r => !r.hidden).map(r => r.textContent.toLowerCase()));
  assert.ok(vis.length >= 2);
  assert.ok(vis.every(t => t.includes('fisher')));
  await page.click('#sec-formulas [data-ff="recall"]');
  const cell = '#sec-formulas .ff-row:not([hidden]) .ff-formula';
  assert.equal(await page.$eval(cell, el => getComputedStyle(el).filter.includes('blur') || el.classList.contains('masked')), true);
  await page.click(cell);
  assert.equal(await page.$eval(cell, el => el.classList.contains('masked')), false);
  assert.deepEqual(errors, []);
  await page.close();
});
