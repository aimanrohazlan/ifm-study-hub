const test = require('node:test');
const assert = require('node:assert/strict');
const answer = require('../assets/js/answer.js');

test('parse strips currency codes, symbols, commas, spaces and per-unit suffixes', () => {
  assert.equal(answer.parse('RM 4.4151', 'rate').value, 4.4151);
  assert.equal(answer.parse(' 4.4151 ', 'rate').value, 4.4151);
  assert.equal(answer.parse('RM4.4151/USD', 'rate').value, 4.4151);
  assert.equal(answer.parse('4,682,000', 'money').value, 4682000);
  assert.equal(answer.parse('USD 1,068,000.00', 'money').value, 1068000);
  assert.equal(answer.parse('$18,000', 'money').value, 18000);
  assert.equal(answer.parse('(312.50)', 'money').value, -312.5);
  assert.equal(answer.parse('-312.50', 'money').value, -312.5);
});

test('parse accepts percentages with or without the % sign', () => {
  assert.equal(answer.parse('7.12%', 'pct').value, 7.12);
  assert.equal(answer.parse('7.12', 'pct').value, 7.12);
  assert.equal(answer.parse('-1.89 %', 'pct').value, -1.89);
});

test('parse rejects non-numbers with a message', () => {
  const p = answer.parse('abc', 'rate');
  assert.equal(p.ok, false);
  assert.match(p.message, /number/i);
  assert.equal(answer.parse('', 'money').ok, false);
});

test('pct step typed as a decimal (0.0712 for 7.12%) is wrong with a hint to use percent', () => {
  const c = answer.check({ kind: 'pct', answer: 7.12 }, '0.0712');
  assert.equal(c.correct, false);
  assert.match(c.message, /percentage/i);
});

test('a genuinely small percentage typed without % is still accepted', () => {
  assert.equal(answer.check({ kind: 'pct', answer: 0.52 }, '0.52').correct, true);
});

test('rate tolerance is +/-0.0005', () => {
  assert.equal(answer.check({ kind: 'rate', answer: 4.4151 }, '4.4155').correct, true);
  assert.equal(answer.check({ kind: 'rate', answer: 4.4151 }, '4.4160').correct, false);
});

test('money tolerance is max(0.1%, 1 unit)', () => {
  assert.equal(answer.check({ kind: 'money', answer: 4982000 }, '4,985,000').correct, true);
  assert.equal(answer.check({ kind: 'money', answer: 4982000 }, '4,990,000').correct, false);
  assert.equal(answer.check({ kind: 'money', answer: 312.5 }, '313.4').correct, true);
  assert.equal(answer.check({ kind: 'money', answer: 312.5 }, '314').correct, false);
  assert.equal(answer.check({ kind: 'money', answer: -312.5 }, '-312.50').correct, true);
  assert.equal(answer.check({ kind: 'money', answer: -312.5 }, '312.50').correct, false);
});

test('pct tolerance is +/-0.01 percentage points', () => {
  assert.equal(answer.check({ kind: 'pct', answer: 7.12 }, '7.13').correct, true);
  assert.equal(answer.check({ kind: 'pct', answer: 7.12 }, '7.14').correct, false);
});

test('count must match exactly; choice compares keys', () => {
  assert.equal(answer.check({ kind: 'count', answer: 80 }, '80').correct, true);
  assert.equal(answer.check({ kind: 'count', answer: 80 }, '79').correct, false);
  assert.equal(answer.check({ kind: 'choice', answer: 'usd' }, 'usd').correct, true);
  assert.equal(answer.check({ kind: 'choice', answer: 'usd' }, 'myr').correct, false);
});

test('round(value, kind) rounds the way a student would write it', () => {
  assert.equal(answer.round(4.415094, 'rate'), 4.4151);
  assert.equal(answer.round(1068000.004, 'money'), 1068000);
  assert.equal(answer.round(7.1234, 'pct'), 7.12);
});

test('Unicode minus (as printed in the working) is accepted', () => {
  assert.equal(answer.parse('−312.50', 'money').value, -312.5);
  assert.equal(answer.parse('RM−1.89%', 'pct').value, -1.89);
});
