// Shared headless-Chrome helper for smoke tests. Uses the installed Chrome (no bundled browser download).
import puppeteer from 'puppeteer-core';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

export const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
export const ROOT = path.resolve(import.meta.dirname, '..', '..');
export const siteUrl = (hash = '', file = 'index.html') => pathToFileURL(path.join(ROOT, file)).href + (hash ? '#' + hash : '');

let shared = null;
export async function browser() {
  if (!shared) shared = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--allow-file-access-from-files', '--no-first-run'] });
  return shared;
}
export async function closeBrowser() { if (shared) { await shared.close(); shared = null; } }

/** Open the site (or a fixture file) in a fresh page. errors[] collects console errors and uncaught page errors. */
export async function openSite({ width = 1280, height = 900, hash = '', file = 'index.html', block = [] } = {}) {
  const b = await browser();
  const page = await b.newPage();
  await page.setViewport({ width, height });
  const errors = [];
  page.on('console', m => { if (m.type() === 'error' && !/favicon|net::ERR_FILE_NOT_FOUND|Failed to load resource/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push(String(e)));
  if (block.length) {
    await page.setRequestInterception(true);
    page.on('request', r => (block.some(b => r.url().includes(b)) ? r.abort() : r.continue()));
  }
  await page.goto(siteUrl(hash, file), { waitUntil: 'load' });
  await page.waitForFunction(() => window.IFM && window.IFM.ready === true, { timeout: 10000 });
  return { page, errors };
}

/** Navigate via hash and wait until the router reports the page rendered. */
export async function go(page, hash) {
  await page.evaluate(h => { window.__rendered = null; location.hash = h; }, hash);
  await page.waitForFunction(h => window.__rendered === h.split(':')[0], { timeout: 10000 }, hash);
}
