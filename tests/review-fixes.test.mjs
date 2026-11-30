import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { openSite, go, closeBrowser, ROOT } from './helpers/browser.mjs';
after(closeBrowser);

test('no page teaches the borrowing decision in the wrong direction', () => {
  const wrong = [/USD loan's lower interest rate/i, /Despite its lower nominal interest rate/i, /ringgit (instead )?depreciates beyond RM4\.(3612|4009)/i, /If the ringgit depreciates beyond RM__/i];
  for (const f of ['ch6-case', 'ch6-subjective', 'ch6-breakeven', 'mock-1']) {
    const t = fs.readFileSync(`${ROOT}/assets/pages/${f}.js`, 'utf8');
    for (const re of wrong) assert.doesNotMatch(t, re, `${f}: ${re}`);
  }
});

test('drill inputs allow a minus sign on phone keypads', async () => {
  const { page } = await openSite({ hash: 'drills:d12:5' });
  await page.waitForFunction(() => document.querySelector('#sec-drills .step input'));
  assert.notEqual(await page.$eval('#sec-drills .step input', el => el.getAttribute('inputmode')), 'decimal');
  await page.close();
});

test('malformed hash shows Page not found instead of a blank page', async () => {
  const { page, errors } = await openSite({ hash: '%E0%A4%A' });
  await page.waitForFunction(() => window.__rendered !== undefined && window.__rendered !== null);
  assert.match(await page.$eval('#page-missing', el => el.hidden ? '' : el.textContent), /Page not found/);
  assert.deepEqual(errors, []);
  await page.close();
});

test('after Reset progress, formula search and mock timer still work', async () => {
  const { page } = await openSite({ hash: 'formulas' });
  await page.waitForFunction(() => document.querySelectorAll('#sec-formulas .ff-row').length > 10);
  await go(page, 'mock-1');
  await page.click('[data-action="reset"]'); await page.click('[data-action="reset"]');
  await go(page, 'formulas');
  await page.waitForFunction(() => document.querySelectorAll('#sec-formulas .ff-row').length > 10);
  await page.type('#sec-formulas #ff-search', 'fisher');
  assert.ok(await page.$$eval('#sec-formulas .ff-row', rs => rs.filter(r => r.hidden).length > 10));
  await go(page, 'mock-1');
  await page.waitForFunction(() => document.querySelector('#sec-mock-1 .mock-timer'));
  await page.click('#sec-mock-1 [data-mock="start"]');
  await new Promise(r => setTimeout(r, 1300));
  assert.notEqual(await page.$eval('#sec-mock-1 .mock-timer', el => el.textContent.trim()), '3:00:00');
  await page.close();
});
