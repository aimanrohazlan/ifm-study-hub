// Anchor figures from the course materials (spec §10). If any of these drift, the site teaches a wrong number.
const test = require('node:test');
const assert = require('node:assert/strict');
const fx = require('../assets/js/fx.js');

const r = (x, dp) => Number(x.toFixed(dp)) + 0; // +0 turns -0 into 0

test('Week 5 IRP: 4.20 x 1.03/1.05 = RM4.1200/USD', () => {
  assert.equal(r(fx.irpForward(4.20, 0.03, 0.05), 4), 4.12);
});

test('Week 5 CIA example: UK route USD1,068,000 vs US USD1,050,000', () => {
  const c = fx.cia({ S: 1.80, F: 1.78, iHome: 0.05, iForeign: 0.08, amountHome: 1e6 });
  assert.equal(r(c.foreignRouteValue, 2), 1068000);
  assert.equal(r(c.homeValue, 2), 1050000);
  assert.equal(c.direction, 'invest-foreign');
  assert.equal(r(c.profit, 2), 18000);
});

test('Week 5 Fisher: approx 5%, exact 5.06%', () => {
  assert.equal(r(fx.fisherApprox(0.02, 0.03), 4), 0.05);
  assert.equal(r(fx.fisherExact(0.02, 0.03), 4), 0.0506);
});

test('Week 10 parities: F 4.4151, PPP 4.5882, Fisher 7.12%', () => {
  assert.equal(r(fx.irpForward(4.50, 0.04, 0.06), 4), 4.4151);
  assert.equal(r(fx.pppExact(4.50, 0.04, 0.02), 4), 4.5882);
  assert.equal(r(fx.fisherExact(0.03, 0.04), 4), 0.0712);
});

test('Week 10 importer: RM900,000 / 940,000 / 910,000', () => {
  const c = fx.importerCosts(200000, { spot: 4.50, forecast: 4.70, forward: 4.55 });
  assert.equal(r(c.spot, 2), 900000);
  assert.equal(r(c.forecast, 2), 940000);
  assert.equal(r(c.forward, 2), 910000);
});

test('Week 10 loans: RM4,680,000 vs RM4,982,000 (+RM302,000)', () => {
  const l = fx.loanCosts({ principalForeign: 1e6, S0: 4.50, iHome: 0.04, iForeign: 0.06, Sfuture: 4.70 });
  assert.equal(r(l.domesticRepayHome, 2), 4680000);
  assert.equal(r(l.foreignRepayForeign, 2), 1060000);
  assert.equal(r(l.foreignRepayHome, 2), 4982000);
  assert.equal(r(l.extraCost, 2), 302000);
});

test('Break-even borrowing spot 4.4151 makes both loans cost the same', () => {
  const s = fx.breakEvenSpot(4.50, 0.04, 0.06);
  assert.equal(r(s, 4), 4.4151);
  const l = fx.loanCosts({ principalForeign: 1e6, S0: 4.50, iHome: 0.04, iForeign: 0.06, Sfuture: s });
  assert.ok(Math.abs(l.extraCost) <= 1);
});

test('Excel PPP approx: RM4.284/USD', () => {
  assert.equal(r(fx.pppApprox(4.20, 0.03, 0.01), 4), 4.284);
});

test('Big Mac: PPP RM3.60 vs market RM4.40 = -18.18% (ringgit undervalued)', () => {
  assert.equal(r(fx.bigMacValuation(3.60, 4.40), 4), -0.1818);
});

test('Week 3 case: EUR/USD 1.1800 -> 1.2042 = +2.05%', () => {
  assert.equal(r(fx.pctChange(1.18, 1.2042), 4), 0.0205);
});

test('Past-paper call: 31,250 units, K 1.45, premium 0.02, spot 1.46 -> -USD312.50', () => {
  const o = fx.optionOutcome({ type: 'call', side: 'buyer', K: 1.45, premium: 0.02, spot: 1.46, units: 31250 });
  assert.equal(r(o.total, 2), -312.5);
});

test('Week 6 USD call: K 4.25, premium 0.05, spot 4.40 -> net RM0.10/USD', () => {
  const o = fx.optionOutcome({ type: 'call', side: 'buyer', K: 4.25, premium: 0.05, spot: 4.40 });
  assert.equal(r(o.netPerUnit, 4), 0.1);
});
