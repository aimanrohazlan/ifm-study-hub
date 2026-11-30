import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { openSite, closeBrowser } from './helpers/browser.mjs';

after(closeBrowser);

for (const id of ['mock-1', 'mock-2', 'mock-3']) {
  test(`${id}: 5 questions totalling 100 marks; Show all opens every answer`, async () => {
    const { page, errors } = await openSite({ hash: id });
    await page.waitForFunction(i => document.querySelector(`#sec-${i} [data-mock="show"]`), {}, id);
    const marks = await page.$$eval(`#sec-${id} .q-block`, qs => qs.map(q => Number(q.dataset.marks)));
    assert.deepEqual(marks, [20, 20, 20, 20, 20]);
    const partSum = await page.$$eval(`#sec-${id} .q-block`, qs => qs.map(q => [...q.querySelectorAll('.part')].reduce((s, p) => s + Number(p.dataset.marks), 0)));
    assert.deepEqual(partSum, [20, 20, 20, 20, 20]);
    await page.click(`#sec-${id} [data-mock="show"]`);
    assert.ok(await page.$$eval(`#sec-${id} details.answer`, ds => ds.length >= 10 && ds.every(d => d.open)));
    await page.click(`#sec-${id} [data-mock="hide"]`);
    assert.ok(await page.$$eval(`#sec-${id} details.answer`, ds => ds.every(d => !d.open)));
    assert.deepEqual(errors, []);
    await page.close();
  });
}

test('mock timer starts at 3:00:00 and counts down', async () => {
  const { page } = await openSite({ hash: 'mock-1' });
  await page.waitForFunction(() => document.querySelector('#sec-mock-1 .mock-timer'));
  assert.equal(await page.$eval('#sec-mock-1 .mock-timer', el => el.textContent.trim()), '3:00:00');
  await page.click('#sec-mock-1 [data-mock="start"]');
  await new Promise(r => setTimeout(r, 2200));
  assert.match(await page.$eval('#sec-mock-1 .mock-timer', el => el.textContent.trim()), /^2:59:5\d$/);
  await page.click('#sec-mock-1 [data-mock="reset"]');
  assert.equal(await page.$eval('#sec-mock-1 .mock-timer', el => el.textContent.trim()), '3:00:00');
  await page.close();
});
