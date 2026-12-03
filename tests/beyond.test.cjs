// Topics not in the lecturer's slides must carry a "Beyond lecture slides" badge.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const gen = require('../assets/js/drills-gen.js');

const PAGES = ['ch1-motives', 'ch1-entry', 'ch1-risks', 'ch1-notes', 'ch1-subjective', 'ch2-flows', 'ch3-arbitrage', 'ch3-bidask',
  'ch3-market', 'ch3-money', 'ch3-bonds-equity', 'ch3-notes', 'ch4-ppp', 'ch4-notes', 'ch4-subjective', 'ch5-futures',
  'ch5-options', 'ch5-notes', 'ch5-subjective', 'ch6-breakeven', 'ch6-notes', 'ch6-subjective', 'mock-1', 'mock-2', 'mock-3'];

test('every page with beyond-slides content shows the badge', () => {
  for (const p of PAGES) {
    const s = fs.readFileSync(`assets/pages/${p}.js`, 'utf8');
    assert.match(s, /class="beyond"/, p);
  }
});

test('beyond-slides drills are flagged (D8 Big Mac, D12 option writer, D13 contracts, D16 break-even)', () => {
  const flagged = gen.list.filter(d => d.beyond).map(d => d.id);
  assert.deepEqual(flagged, ['d8', 'd12', 'd13', 'd16']);
});
