import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { openSite, go, closeBrowser } from './helpers/browser.mjs';

after(closeBrowser);
const NAMES = ['triangle', 'cia', 'ppp', 'fisher', 'payoff', 'importer', 'loan', 'bop-sorter'];
const fixture = NAMES.map(n => `<figure class="widget" data-widget="${n}"></figure>`).join('');

async function openWidgets(width = 1280) {
  const { page, errors } = await openSite({ width });
  await page.evaluate(html => IFM.page('ch4-lop', html), fixture);
  await go(page, 'ch4-lop');
  return { page, errors };
}
const text = (page, name) => page.$eval(`#sec-ch4-lop figure[data-widget="${name}"]`, el => el.textContent);

test('all eight widgets mount with content and no errors', async () => {
  const { page, errors } = await openWidgets();
  for (const n of NAMES) {
    const kids = await page.$eval(`#sec-ch4-lop figure[data-widget="${n}"]`, el => el.children.length);
    assert.ok(kids > 0, n);
  }
  assert.deepEqual(errors, []);
  await page.close();
});

test('loan widget: Week 10 defaults show break-even RM4.4151 and USD loan RM4,982,000 at 4.70', async () => {
  const { page } = await openWidgets();
  const t = await text(page, 'loan');
  assert.match(t, /RM4\.4151/);
  assert.match(t, /RM4,982,000/);
  assert.match(t, /RM4,680,000/);
  await page.$eval('#sec-ch4-lop figure[data-widget="loan"] input[type="range"]', el => { el.value = '4.40'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  assert.match(await text(page, 'loan'), /USD loan is cheaper/);
  await page.close();
});

test('cia widget: Week 5 defaults show the USD18,000 difference; parity button removes it', async () => {
  const { page } = await openWidgets();
  assert.match(await text(page, 'cia'), /18,000/);
  await page.click('#sec-ch4-lop figure[data-widget="cia"] [data-w="parity"]');
  assert.match(await text(page, 'cia'), /No arbitrage/);
  await page.close();
});

test('fisher, importer and triangle widgets show the course figures', async () => {
  const { page } = await openWidgets();
  assert.match(await text(page, 'fisher'), /7\.12%/);
  const imp = await text(page, 'importer');
  assert.match(imp, /RM900,000/); assert.match(imp, /RM940,000/); assert.match(imp, /RM910,000/);
  assert.match(await text(page, 'triangle'), /4\.8400/);
  await page.close();
});

test('bop-sorter marks a correct and a wrong classification', async () => {
  const { page } = await openWidgets();
  const sel = '#sec-ch4-lop figure[data-widget="bop-sorter"]';
  await page.$eval(sel, el => {
    const rows = el.querySelectorAll('[data-row]');
    const set = (row, acc, side) => { row.querySelector('select[data-f="acc"]').value = acc; row.querySelector('select[data-f="side"]').value = side; };
    set(rows[0], 'current', 'credit'); // palm oil export
    set(rows[1], 'current', 'credit'); // machinery import: wrong side
  });
  await page.click(`${sel} [data-w="check"]`);
  const marks = await page.$$eval(`${sel} [data-row]`, rows => rows.slice(0, 2).map(r => r.className));
  assert.match(marks[0], /correct/); assert.match(marks[1], /wrong/);
  await page.close();
});

test('375px: no widget overflows its box', async () => {
  const { page } = await openWidgets(375);
  for (const n of NAMES) {
    const ok = await page.$eval(`#sec-ch4-lop figure[data-widget="${n}"]`, el => el.scrollWidth <= el.clientWidth + 1);
    assert.ok(ok, n);
  }
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 376));
  await page.close();
});
