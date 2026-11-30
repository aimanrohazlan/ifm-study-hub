import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { openSite, closeBrowser } from './helpers/browser.mjs';

after(closeBrowser);
const card = '#sec-ch1-mcq .mcq-card';

async function answerAll(page, pickCorrect) {
  for (;;) {
    const qid = await page.$eval(card, el => el.dataset.qid || '');
    if (!qid) break;
    const q = await page.evaluate(id => IFM.mcq.find(id), qid);
    const pick = pickCorrect ? q.a : (q.a + 1) % 4;
    await page.click(`${card} [data-opt="${pick}"]`);
    await page.click(`${card} [data-mcq="next"]`);
  }
}

test('chapter MCQ: all wrong -> 0/3, retry missed shows 3, all right clears misses', async () => {
  const { page, errors } = await openSite({ hash: 'ch1-mcq' });
  await page.waitForFunction(() => document.querySelector('#sec-ch1-mcq [data-mcq="start"]'));
  await page.evaluate(() => IFM.store.set('mcqMiss', {}));
  await page.select('#sec-ch1-mcq select[data-mcq="count"]', 'all');
  await page.click('#sec-ch1-mcq [data-mcq="start"]');
  const total = await page.evaluate(() => IFM.mcq.bank(1).length);
  assert.ok(total >= 3);
  await answerAll(page, false);
  const res = await page.$eval(card, el => el.textContent);
  assert.match(res, new RegExp(`0 / ${total}`));
  assert.ok(await page.$(`${card} [data-mcq="retry"]`));
  await page.click(`${card} [data-mcq="retry"]`);
  assert.match(await page.$eval(card, el => el.textContent), new RegExp(`1 of ${total}`));
  await answerAll(page, true);
  assert.deepEqual(await page.evaluate(() => IFM.store.get('mcqMiss')), {});
  assert.deepEqual(errors, []);
  await page.close();
});

test('wrong answer shows the explanation and marks the correct option', async () => {
  const { page } = await openSite({ hash: 'ch1-mcq' });
  await page.waitForFunction(() => document.querySelector('#sec-ch1-mcq [data-mcq="start"]'));
  await page.click('#sec-ch1-mcq [data-mcq="start"]');
  const qid = await page.$eval(card, el => el.dataset.qid);
  const q = await page.evaluate(id => IFM.mcq.find(id), qid);
  await page.click(`${card} [data-opt="${(q.a + 1) % 4}"]`);
  assert.ok(await page.$eval(`${card} [data-opt="${q.a}"]`, el => el.classList.contains('right')));
  assert.match(await page.$eval(`${card} .mcq-feedback`, el => el.textContent), /Not quite/);
  assert.ok((await page.$eval(`${card} .mcq-feedback`, el => el.textContent)).includes(q.e.slice(0, 20)));
  await page.close();
});

test('all-chapters MCQ page renders with a chapter filter', async () => {
  const { page, errors } = await openSite({ hash: 'mcq' });
  await page.waitForFunction(() => document.querySelector('#sec-mcq select[data-mcq="chapter"]'));
  assert.ok(await page.$eval('#sec-mcq select[data-mcq="chapter"]', el => el.options.length >= 8));
  assert.deepEqual(errors, []);
  await page.close();
});
