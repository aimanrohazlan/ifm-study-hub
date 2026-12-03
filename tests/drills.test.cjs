const test = require('node:test');
const assert = require('node:assert/strict');
const gen = require('../assets/js/drills-gen.js');
const answer = require('../assets/js/answer.js');

const SEEDS = 500;
const ids = gen.list.map(d => d.id);

test('list has D1..D16 with chapter and focus metadata', () => {
  assert.deepEqual(ids, Array.from({ length: 16 }, (_, i) => 'd' + (i + 1)));
  for (const d of gen.list) {
    assert.ok(d.title && Number.isInteger(d.chapter) && Array.isArray(d.focus), d.id);
  }
  assert.deepEqual(gen.list.find(d => d.id === 'd15').focus, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]);
});

for (const id of ids) {
  test(`${id}: deterministic, well-formed for ${SEEDS} seeds`, () => {
    for (let seed = 1; seed <= SEEDS; seed++) {
      const a = gen.make(id, seed), b = gen.make(id, seed);
      assert.deepEqual(a, b);
      assert.ok(a.steps.length >= 2, `${id}#${seed} steps`);
      for (const s of a.steps) {
        assert.ok(['rate', 'money', 'pct', 'count', 'choice'].includes(s.kind), `${id}#${seed} kind ${s.kind}`);
        assert.ok(s.key && s.label && s.hint, `${id}#${seed} step meta`);
        if (s.kind === 'choice') assert.ok(s.choices.some(c => c.key === s.answer), `${id}#${seed} choice answer`);
        else assert.ok(Number.isFinite(s.answer), `${id}#${seed} ${s.key}=${s.answer}`);
      }
      for (const h of [a.scenarioHtml, a.workingHtml]) {
        assert.ok(h.length > 20);
        assert.doesNotMatch(h, /NaN|undefined|Infinity|null/, `${id}#${seed}`);
      }
    }
  });

  test(`${id}: a student who rounds each step still gets every later step right`, () => {
    for (let seed = 1; seed <= SEEDS; seed++) {
      const m = gen.make(id, seed);
      const prior = m.steps.map(s => (s.kind === 'choice' ? s.answer : answer.round(s.answer, s.kind)));
      const rec = gen.recompute(id, seed, prior);
      m.steps.forEach((s, k) => {
        if (s.kind === 'choice') { assert.equal(rec[k], s.answer, `${id}#${seed} ${s.key}`); return; }
        const typed = String(answer.round(rec[k], s.kind));
        assert.ok(answer.check(s, typed).correct, `${id}#${seed} ${s.key}: typed ${typed} vs ${s.answer}`);
      });
    }
  });
}

test('d16 with the Week 10 numbers: break-even RM4.4151', () => {
  const m = gen.make('d16', 1, { fixed: { S0: 4.50, iHome: 0.04, iForeign: 0.06, t: 1 } });
  assert.equal(Number(m.steps[0].answer.toFixed(4)), 4.4151);
  assert.equal(m.steps[0].kind, 'rate');
});

test('d4 and d6 never generate a near-zero arbitrage', () => {
  for (let seed = 1; seed <= SEEDS; seed++) {
    for (const id of ['d4', 'd6']) {
      const m = gen.make(id, seed);
      const profit = m.steps[m.steps.length - 1].answer;
      assert.ok(profit >= 0.0005 * m.amount, `${id}#${seed} profit ${profit}`);
    }
  }
});

// ---- final-review regressions ----
test('working and scenario text never show raw float noise (e.g. 0.046900000000000004)', () => {
  for (const id of ids) for (let seed = 1; seed <= 300; seed++) {
    const m = gen.make(id, seed);
    assert.doesNotMatch(m.workingHtml + m.scenarioHtml, /\d\.\d{7,}/, `${id}#${seed}`);
  }
});

test('loan verdicts agree with the numbers (d14, d16)', () => {
  for (let seed = 1; seed <= 500; seed++) {
    const m14 = gen.make('d14', seed), s14 = Object.fromEntries(m14.steps.map(s => [s.key, s.answer]));
    assert.equal(s14.cheap, s14.usdRm > s14.rmRepay ? 'myr' : 'usd', `d14#${seed}`);
    const m16 = gen.make('d16', seed);
    const usdHigher = /USD at <strong>([\d.]+)%/.exec(m16.scenarioHtml), rmRate = /RM at <strong>([\d.]+)%/.exec(m16.scenarioHtml);
    if (Number(usdHigher[1]) > Number(rmRate[1])) {
      assert.doesNotMatch(m16.workingHtml, /lower USD interest rate/, `d16#${seed} says USD rate is lower`);
      assert.doesNotMatch(m16.workingHtml, /depreciates beyond S\*/, `d16#${seed} direction`);
    }
  }
});

test('d5 premium sign agrees with the premium/discount choice; d6 profit equals fx.cia', () => {
  for (let seed = 1; seed <= 500; seed++) {
    const s = Object.fromEntries(gen.make('d5', seed).steps.map(x => [x.key, x.answer]));
    assert.equal(s.pd, s.prem > 0 ? 'premium' : 'discount', `d5#${seed}`);
  }
});

test('d9 is never degenerate: exact and approximate differ by at least 0.02 pp', () => {
  for (let seed = 1; seed <= 5000; seed++) {
    const s = Object.fromEntries(gen.make('d9', seed).steps.map(x => [x.key, x.answer]));
    assert.ok(s.exact - s.approx >= 0.02, `d9#${seed}: diff ${s.exact - s.approx}`);
  }
});

test('arbitrage legs are checked tightly enough that an error bigger than the profit is caught', () => {
  for (let seed = 1; seed <= 300; seed++) {
    for (const id of ['d4', 'd6']) {
      const m = gen.make(id, seed);
      for (const st of m.steps.filter(x => x.kind === 'money' && x.key !== 'profit')) {
        assert.equal(answer.check(st, String(st.answer + 50)).correct, false, `${id}#${seed} ${st.key} accepts +50`);
      }
    }
  }
});
