const test = require('node:test');
const assert = require('node:assert/strict');
const fx = require('../assets/js/fx.js');

const r = (x, dp) => Number(x.toFixed(dp)) + 0; // +0 turns -0 into 0

test('triangular: consistent quotes give no arbitrage', () => {
  const q = [
    { base: 'USD', quote: 'MYR', rate: 4.40 },
    { base: 'EUR', quote: 'USD', rate: 1.10 },
    { base: 'EUR', quote: 'MYR', rate: 4.84 },
  ];
  const t = fx.triangular(q, 'MYR', 1e6);
  assert.deepEqual(t.route, []);
  assert.equal(r(t.impliedCross, 4), 4.84);
});

test('triangular: EUR/MYR 4.90 gives a profitable loop that starts and ends in MYR', () => {
  const q = [
    { base: 'USD', quote: 'MYR', rate: 4.40 },
    { base: 'EUR', quote: 'USD', rate: 1.10 },
    { base: 'EUR', quote: 'MYR', rate: 4.90 },
  ];
  const t = fx.triangular(q, 'MYR', 1e6);
  assert.equal(t.route.length, 4);
  assert.equal(t.route[0], 'MYR');
  assert.equal(t.route[3], 'MYR');
  assert.equal(t.legs.length, 4);
  assert.ok(t.profit > 0);
  // Best loop: MYR -> USD -> EUR -> MYR (buy EUR cheaply via USD, sell at 4.90)
  assert.deepEqual(t.route, ['MYR', 'USD', 'EUR', 'MYR']);
  assert.equal(r(t.profit, 2), r(1e6 / 4.40 / 1.10 * 4.90 - 1e6, 2));
});

test('cia: profit is zero at the parity forward', () => {
  const F = fx.irpForward(4.50, 0.04, 0.06);
  const c = fx.cia({ S: 4.50, F, iHome: 0.04, iForeign: 0.06, amountHome: 1e6 });
  assert.ok(Math.abs(c.profit) < 0.01);
  assert.equal(c.direction, 'none');
});

test('cia: forward below parity favours investing at home (borrow foreign)', () => {
  const c = fx.cia({ S: 4.50, F: 4.30, iHome: 0.04, iForeign: 0.06, amountHome: 1e6 });
  assert.equal(c.direction, 'invest-home');
  assert.ok(c.profit > 0);
});

test('realRate inverts fisherExact', () => {
  assert.equal(r(fx.realRate(fx.fisherExact(0.03, 0.04), 0.04), 10), 0.03);
});

test('rng is deterministic per seed', () => {
  const a = fx.rng(42), b = fx.rng(42);
  for (let i = 0; i < 20; i++) assert.equal(a.next(), b.next());
  const c = fx.rng(42);
  const v = c.range(4.1, 4.8, 4);
  assert.ok(v >= 4.1 && v <= 4.8 && r(v, 4) === v);
});

test('contractsNeeded rounds up', () => {
  assert.equal(fx.contractsNeeded(10e6, 125000), 80);
  assert.equal(fx.contractsNeeded(1e6, 62500), 16);
  assert.equal(fx.contractsNeeded(1e6 + 1, 62500), 17);
});

test('breakEvenForeignRate inverts breakEvenSpot', () => {
  assert.equal(r(fx.breakEvenForeignRate(4.50, fx.breakEvenSpot(4.50, 0.04, 0.06), 0.04), 4), 0.06);
});

test('non-annual term uses simple interest i*t', () => {
  assert.equal(r(fx.irpForward(4.50, 0.04, 0.06, 0.5), 6), r(4.50 * 1.02 / 1.03, 6));
});

test('ifeChange: MY 4% vs US 6% -> USD expected to fall 1.8868%', () => {
  assert.equal(r(fx.ifeChange(0.04, 0.06), 6), r(1.04 / 1.06 - 1, 6));
});

test('optionOutcome: put buyer exercises when spot < strike; writer is mirror image', () => {
  const b = fx.optionOutcome({ type: 'put', side: 'buyer', K: 3.05, premium: 0.15, spot: 2.90, units: 1000 });
  assert.equal(b.exercise, true);
  assert.equal(r(b.intrinsic, 4), 0.15);
  assert.equal(r(b.total, 2), 0);
  const w = fx.optionOutcome({ type: 'put', side: 'writer', K: 3.05, premium: 0.15, spot: 3.10, units: 1000 });
  assert.equal(w.exercise, false);
  assert.equal(r(w.total, 2), 150);
});

test('crossRate and reciprocal', () => {
  assert.equal(r(fx.crossRate(4.50 * 1.25, 4.50), 4), 1.25);
  assert.equal(r(fx.reciprocal(4.0), 4), 0.25);
  assert.equal(r(fx.forwardPremium(4.4151, 4.5), 4), -0.0189);
});
