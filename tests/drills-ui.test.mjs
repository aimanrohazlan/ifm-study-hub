import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { openSite, go, closeBrowser } from './helpers/browser.mjs';

after(closeBrowser);

test('drills page lists 16 drills grouped by chapter', async () => {
  const { page, errors } = await openSite({ hash: 'drills' });
  await page.waitForFunction(() => window.__rendered === 'drills' && document.querySelectorAll('.drill-card').length === 16);
  assert.ok(await page.$eval('#sec-drills', el => el.querySelectorAll('.drill-group').length >= 4));
  assert.deepEqual(errors, []);
  await page.close();
});

test('runner: correct answer typed with RM prefix is marked correct; wrong money is "Not quite"', async () => {
  const { page, errors } = await openSite({ hash: 'drills:d16:42' });
  await page.waitForFunction(() => document.querySelector('#sec-drills .drill .step'));
  const steps = await page.evaluate(() => IFM.drillGen.make('d16', 42).steps);
  await page.type('#sec-drills .step[data-k="0"] input', 'RM ' + steps[0].answer.toFixed(4));
  await page.click('#sec-drills .step[data-k="0"] [data-check]');
  assert.equal(await page.$$eval('#sec-drills .step.correct', els => els.length), 1);
  await page.type('#sec-drills .step[data-k="2"] input', String(Math.round(steps[2].answer * 1.5)));
  await page.click('#sec-drills .step[data-k="2"] [data-check]');
  assert.match(await page.$eval('#sec-drills .step[data-k="2"]', el => (el.classList.contains('wrong') ? el.textContent : '')), /Not quite/);
  assert.deepEqual(errors, []);
  await page.close();
});

test('runner: choice step, same seed reproduces the scenario, New numbers changes the seed', async () => {
  const { page } = await openSite({ hash: 'drills:d16:42' });
  await page.waitForFunction(() => document.querySelector('#sec-drills .drill .scenario-text'));
  const ans = await page.evaluate(() => IFM.drillGen.make('d16', 42).steps[1].answer);
  await page.click(`#sec-drills .step[data-k="1"] [data-choice="${ans}"]`);
  assert.ok(await page.$eval('#sec-drills .step[data-k="1"]', el => el.classList.contains('correct')));
  const text1 = await page.$eval('#sec-drills .scenario-text', el => el.textContent);
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => document.querySelector('#sec-drills .drill .scenario-text'));
  assert.equal(await page.$eval('#sec-drills .scenario-text', el => el.textContent), text1);
  await page.click('#sec-drills [data-drill-action="new"]');
  await page.waitForFunction(() => !location.hash.endsWith(':42'));
  assert.match(await page.evaluate(() => location.hash), /^#drills:d16:\d+$/);
  await page.close();
});

test('completing every step records an attempt and a streak', async () => {
  const { page } = await openSite({ hash: 'drills:d3:7' });
  await page.waitForFunction(() => document.querySelector('#sec-drills .drill .step'));
  const steps = await page.evaluate(() => IFM.drillGen.make('d3', 7).steps);
  for (let k = 0; k < steps.length; k++) {
    await page.type(`#sec-drills .step[data-k="${k}"] input`, String(steps[k].answer.toFixed(4)));
    await page.click(`#sec-drills .step[data-k="${k}"] [data-check]`);
  }
  const stat = await page.evaluate(() => IFM.store.get('drills.d3'));
  assert.equal(stat.attempts, 1);
  assert.equal(stat.correct, 1);
  assert.equal(stat.best, 1);
  assert.ok(await page.$eval('#sec-drills .drill-done', el => /All steps correct/.test(el.textContent)));
  await page.close();
});

test('data-drill links open the runner', async () => {
  const { page } = await openSite();
  await page.evaluate(() => IFM.page('ch4-irp', '<p><a data-drill="d5">Drill</a></p>'));
  await go(page, 'ch4-irp');
  await page.click('#sec-ch4-irp [data-drill="d5"]');
  await page.waitForFunction(() => /^#drills:d5/.test(location.hash) && document.querySelector('#sec-drills .drill .step'));
  await page.close();
});
