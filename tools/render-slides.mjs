#!/usr/bin/env node
/* Render every page of the lecturer PDFs to WebP with pdf.js inside the installed Chrome.
   Writes assets/img/slides/<deck>/<NN>.webp and merges page text into tools/out/slide-index.json.
   Usage: node tools/render-slides.mjs [--force] [--deck w10] */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const ROOT = path.resolve(import.meta.dirname, '..');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/decks.json'), 'utf8'));
const SRC = path.resolve(ROOT, cfg.source);
const args = process.argv.slice(2);
const force = args.includes('--force');
const onlyDeck = args.includes('--deck') ? args[args.indexOf('--deck') + 1] : null;
const WIDTH = 1200, QUALITY = Number(process.env.WEBP_QUALITY || 0.8);

// Tiny static server: /pdfjs/* -> node_modules/pdfjs-dist/build, /src/* -> study materials.
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  let file = null, type = 'application/octet-stream';
  if (url === '/') { res.writeHead(200, { 'content-type': 'text/html' }); return res.end('<!doctype html><title>render</title>'); }
  if (url.startsWith('/pdfjs/')) { file = path.join(ROOT, 'node_modules/pdfjs-dist/build', url.slice(7)); type = 'text/javascript'; }
  if (url.startsWith('/src/')) { file = path.join(SRC, url.slice(5)); type = 'application/pdf'; }
  if (!file || !file.startsWith(ROOT) && !file.startsWith(SRC) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': type }); fs.createReadStream(file).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage();
page.on('pageerror', e => console.error('page error:', e.message));
await page.goto(base + '/');
await page.addScriptTag({ type: 'module', content: `import * as lib from '/pdfjs/pdf.min.mjs'; lib.GlobalWorkerOptions.workerSrc = '/pdfjs/pdf.worker.min.mjs'; window.pdfjsLib = lib;` });
await page.waitForFunction(() => window.pdfjsLib);

const indexFile = path.join(ROOT, 'tools/out/slide-index.json');
fs.mkdirSync(path.dirname(indexFile), { recursive: true });
let index = fs.existsSync(indexFile) ? JSON.parse(fs.readFileSync(indexFile, 'utf8')) : [];

for (const [deck, name] of Object.entries(cfg.decks)) {
  if (onlyDeck && deck !== onlyDeck) continue;
  if (!fs.existsSync(path.join(SRC, name))) { console.error(`missing source for ${deck}: ${name}`); continue; }
  const outDir = path.join(ROOT, 'assets/img/slides', deck);
  fs.mkdirSync(outDir, { recursive: true });
  const n = await page.evaluate(async url => { window.__doc = await window.pdfjsLib.getDocument({ url }).promise; return window.__doc.numPages; }, '/src/' + encodeURIComponent(name));
  index = index.filter(e => e.deck !== deck);
  for (let i = 1; i <= n; i++) {
    const file = path.join(outDir, String(i).padStart(2, '0') + '.webp');
    const res = await page.evaluate(async (i, W, q, want) => {
      const pg = await window.__doc.getPage(i);
      const text = (await pg.getTextContent()).items.map(t => t.str).join(' ').replace(/\s+/g, ' ').trim();
      if (!want) return { text };
      const vp1 = pg.getViewport({ scale: 1 });
      const vp = pg.getViewport({ scale: W / vp1.width });
      const c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
      const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
      await pg.render({ canvasContext: ctx, viewport: vp }).promise;
      return { text, data: c.toDataURL('image/webp', q).split(',')[1] };
    }, i, WIDTH, QUALITY, force || !fs.existsSync(file));
    if (res.data) fs.writeFileSync(file, Buffer.from(res.data, 'base64'));
    index.push({ deck, page: i, file: path.relative(ROOT, file).replace(/\\/g, '/'), text: res.text.slice(0, 600) });
  }
  console.log(`${deck}: ${n} pages`);
}
fs.writeFileSync(indexFile, JSON.stringify(index, null, 1));
await browser.close();
server.close();
