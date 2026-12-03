import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { openSite, go, closeBrowser } from './helpers/browser.mjs';

after(closeBrowser);

test('dashboard: stats, next-up follows the recommended order, continue points to the last lesson visited', async () => {
  const { page, errors } = await openSite();
  await page.evaluate(() => { IFM.store.reset(); });
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => document.querySelector('#sec-quick-start .dash'));
  assert.match(await page.$eval('#sec-quick-start .dash-stats', el => el.textContent), /0\s*\/\s*36/);
  assert.equal(await page.$eval('#sec-quick-start [data-dash="next"]', el => el.dataset.nav), 'ch6-case');
  assert.equal(await page.$('#sec-quick-start [data-dash="continue"]'), null);
  assert.equal(await page.$$eval('#sec-quick-start .dash-ch', els => els.length), 7);
  // learn the first CH6 lesson, visit a CH4 lesson, come back
  await page.evaluate(() => IFM.store.set('learned.ch6-case', true));
  await go(page, 'ch4-cia');
  await go(page, 'quick-start');
  assert.equal(await page.$eval('#sec-quick-start [data-dash="next"]', el => el.dataset.nav), 'ch6-why-forecast');
  assert.equal(await page.$eval('#sec-quick-start [data-dash="continue"]', el => el.dataset.nav), 'ch4-cia');
  assert.match(await page.$eval('#sec-quick-start .dash-stats', el => el.textContent), /1\s*\/\s*36/);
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

const fabBox = page => page.$eval('#sidebar-fab', el => { const r = el.getBoundingClientRect(); return { right: innerWidth - r.right, bottom: innerHeight - r.bottom, pos: getComputedStyle(el).position }; });
const sidebarRight = page => page.$eval('#sidebar', el => el.getBoundingClientRect().right);

test('desktop: bottom-right button hides and shows the sidebar and stays put while scrolling', async () => {
  const { page, errors } = await openSite({ width: 1280, height: 800, hash: 'ch4-cia' });
  await page.waitForFunction(() => window.__rendered === 'ch4-cia');
  let b = await fabBox(page);
  assert.equal(b.pos, 'fixed'); assert.ok(b.right <= 30 && b.bottom <= 30, JSON.stringify(b));
  assert.ok(await sidebarRight(page) > 0);
  await page.click('#sidebar-fab');
  await page.waitForFunction(() => document.getElementById('sidebar').getBoundingClientRect().right <= 0);
  assert.equal(await page.$eval('#main', el => parseFloat(getComputedStyle(el).marginLeft)), 0);
  await page.evaluate(() => window.scrollTo(0, 1500));
  b = await fabBox(page);
  assert.ok(b.right <= 30 && b.bottom <= 30, 'button moved after scrolling: ' + JSON.stringify(b));
  await page.click('#sidebar-fab');
  await page.waitForFunction(() => document.getElementById('sidebar').getBoundingClientRect().right > 0);
  assert.deepEqual(errors, []);
  await page.close();
});

test('phone: bottom-right button opens and closes the menu and sits above the lesson bar', async () => {
  const { page } = await openSite({ width: 390, height: 844, hash: 'ch4-cia' });
  await page.waitForFunction(() => window.__rendered === 'ch4-cia');
  const fabTop = await page.$eval('#sidebar-fab', el => el.getBoundingClientRect().bottom);
  const barTop = await page.$eval('#lesson-bar', el => el.getBoundingClientRect().top);
  assert.ok(fabTop <= barTop, `button (${fabTop}) overlaps lesson bar (${barTop})`);
  await page.click('#sidebar-fab');
  assert.equal(await page.$eval('#sidebar', el => el.classList.contains('open')), true);
  await page.click('#sidebar-fab');
  assert.equal(await page.$eval('#sidebar', el => el.classList.contains('open')), false);
  await page.close();
});

test('bottom-right button tells screen readers what it will do (label + aria-expanded)', async () => {
  const fab = page => page.$eval('#sidebar-fab', el => [el.getAttribute('aria-label'), el.getAttribute('aria-expanded')]);
  const phone = await openSite({ width: 390, height: 844, hash: 'ch4-cia' });
  await phone.page.waitForFunction(() => window.__rendered === 'ch4-cia');
  assert.deepEqual(await fab(phone.page), ['Open menu', 'false']);
  await phone.page.click('#sidebar-fab');
  assert.deepEqual(await fab(phone.page), ['Close menu', 'true']);
  await phone.page.close();
  const desk = await openSite({ width: 1280, height: 800, hash: 'ch4-cia' });
  await desk.page.waitForFunction(() => window.__rendered === 'ch4-cia');
  assert.deepEqual(await fab(desk.page), ['Hide sidebar', 'true']);
  await desk.page.click('#sidebar-fab');
  assert.deepEqual(await fab(desk.page), ['Show sidebar', 'false']);
  await desk.page.close();
});

test('chapter-coloured buttons keep white text at 4.5:1 or better, light and dark', async () => {
  const { page } = await openSite({ width: 1280, height: 800, hash: 'quick-start' });
  await page.waitForFunction(() => window.__rendered === 'quick-start');
  for (const theme of ['light', 'dark']) {
    const worst = await page.evaluate(theme => {
      document.documentElement.dataset.theme = theme;
      const lum = col => { const k = col.startsWith('color(') ? 1 : 255; const c = col.match(/[\d.]+/g).slice(0, 3).map(v => v / k).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
      const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
      const probe = document.createElement('div'); document.body.append(probe);
      let worst = 99;
      for (const ch of [1, 2, 3, 4, 5, 6, 7].map(IFM.chapter)) {
        probe.style.cssText = '--c:' + ch.color + ';color:var(--c-ink);background:var(--c-fill)';
        const cs = getComputedStyle(probe), panel = getComputedStyle(document.body).getPropertyValue('--panel').trim();
        worst = Math.min(worst, ratio(cs.backgroundColor, 'rgb(255,255,255)'));
        const tmp = document.createElement('span'); tmp.style.color = panel; document.body.append(tmp);
        worst = Math.min(worst, ratio(cs.color, getComputedStyle(tmp).color)); tmp.remove();
      }
      probe.remove();
      return worst;
    }, theme);
    assert.ok(worst >= 4.5, theme + ' worst contrast ' + worst.toFixed(2));
  }
  await page.close();
});
