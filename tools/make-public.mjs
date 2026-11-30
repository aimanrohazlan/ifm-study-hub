#!/usr/bin/env node
/* Build the public copy of the hub WITHOUT lecturer slides or textbook figures (copyrighted,
   "not to be distributed"). Exports the committed tree (git archive HEAD), strips every
   <figure class="slide">, deletes assets/img, and writes it to a separate folder whose git
   history never contained the images.
   Usage: node tools/make-public.mjs [outDir]   (default ../ifm-study-hub-public) */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

/** Remove slide/textbook figures, then any study-grid left with nothing in it. */
export function stripSlides(html) {
  return html
    .replace(/<figure class="slide">[\s\S]*?<\/figure>\s*/g, '')
    .replace(/<div class="study-grid">\s*<\/div>\s*/g, '');
}

function main() {
  const ROOT = path.resolve(import.meta.dirname, '..');
  const out = path.resolve(process.argv[2] || path.join(ROOT, '..', 'ifm-study-hub-public'));
  fs.mkdirSync(out, { recursive: true });
  // Clear previous export but keep its .git so later publishes are ordinary commits.
  for (const e of fs.readdirSync(out)) if (e !== '.git') fs.rmSync(path.join(out, e), { recursive: true, force: true });
  const tar = path.join(out, '..', '.ifm-export.tar');
  execFileSync('git', ['-C', ROOT, 'archive', '--format=tar', '-o', tar, 'HEAD']);
  // Relative path: GNU tar reads "c:" in an absolute Windows path as a remote host name.
  execFileSync('tar', ['-xf', path.relative(out, tar).split(path.sep).join('/')], { cwd: out });
  fs.rmSync(tar);
  fs.rmSync(path.join(out, 'assets', 'img'), { recursive: true, force: true });
  const pagesDir = path.join(out, 'assets', 'pages');
  let n = 0;
  for (const f of fs.readdirSync(pagesDir)) {
    const p = path.join(pagesDir, f), src = fs.readFileSync(p, 'utf8'), stripped = stripSlides(src);
    if (stripped !== src) { fs.writeFileSync(p, stripped); n++; }
    if (/assets\/img\//.test(stripped)) throw new Error(`${f} still references assets/img`);
  }
  fs.appendFileSync(path.join(out, 'README.md'), '\n> **Public copy.** Lecture-slide and textbook figures are excluded (the lecturer\'s material is not for distribution). The full version with slides lives in the owner\'s local repository.\n');
  console.log(`Public copy written to ${out} (${n} pages had slide figures removed).`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
