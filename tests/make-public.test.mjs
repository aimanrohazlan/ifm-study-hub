import test from 'node:test';
import assert from 'node:assert/strict';
import { stripSlides } from '../tools/make-public.mjs';

test('stripSlides removes slide figures and the grids they leave empty, keeps everything else', () => {
  const html = '<p>a</p><div class="study-grid">\n<figure class="slide"><img src="assets/img/slides/w10/02.webp" alt="x"><figcaption>c <span class="src">L</span></figcaption></figure>\n<figure class="slide"><img src="assets/img/eun/ch06/s29-1.webp" alt="y"><figcaption>d</figcaption></figure>\n</div><figure class="widget" data-widget="loan"></figure><figure class="slide"><img src="assets/img/slides/w01/05.webp" alt="z"><figcaption>e</figcaption></figure><p>b</p>';
  const out = stripSlides(html);
  assert.doesNotMatch(out, /assets\/img|figure class="slide"|study-grid/);
  assert.match(out, /<p>a<\/p>/); assert.match(out, /data-widget="loan"/); assert.match(out, /<p>b<\/p>/);
});
