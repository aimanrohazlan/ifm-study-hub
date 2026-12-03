const test = require('node:test');
const assert = require('node:assert/strict');
const IFM = require('../assets/js/manifest.js'); // manifest.js loads core.js and returns IFM

function memoryStorage(initial) {
  const m = new Map(Object.entries(initial || {}));
  return { getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k), _m: m };
}
function fresh(storage) {
  IFM.store._storage = storage;
  IFM.store._mem = null;
  return IFM.store;
}

test('store survives a storage that throws (private mode)', () => {
  const s = fresh({ getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); }, removeItem() { throw new Error('blocked'); } });
  const st = s.load();
  assert.deepEqual(Object.keys(st).sort(), ['drills', 'focus', 'last', 'learned', 'mcqMiss', 'theme', 'visited']);
  assert.doesNotThrow(() => s.set('learned.ch4-cia', true));
  assert.equal(s.get('learned.ch4-cia'), true);
});

test('store falls back to defaults on corrupted JSON', () => {
  const s = fresh(memoryStorage({ 'ifm-study-hub-v1': '{not json' }));
  assert.deepEqual(s.load().learned, {});
});

test('store persists nested values under ifm-study-hub-v1', () => {
  const mem = memoryStorage();
  fresh(mem).set('drills.d4.best', 3);
  assert.ok(mem._m.has('ifm-study-hub-v1'));
  assert.equal(fresh(mem).get('drills.d4.best'), 3);
});

test('store.reset clears state', () => {
  const mem = memoryStorage();
  const s = fresh(mem);
  s.set('focus.3', true);
  s.reset();
  assert.equal(fresh(mem).get('focus.3'), undefined);
});

test('pages(): 36 lessons, 21 chapter pages, 17 exam pages, unique ids', () => {
  const p = IFM.pages();
  assert.equal(p.filter(x => x.kind === 'lesson').length, 36);
  assert.equal(p.filter(x => ['notes', 'subjective', 'mcq'].includes(x.kind)).length, 21);
  assert.equal(p.filter(x => x.kind === 'exam').length, 17);
  assert.equal(new Set(p.map(x => x.id)).size, p.length);
});

test('pages(): ch4-cia is lesson 3 of 7 in chapter 4', () => {
  const c = IFM.pages().find(x => x.id === 'ch4-cia');
  assert.equal(c.chapter, 4);
  assert.equal(c.index, 3);
  assert.equal(c.total, 7);
});

test('pages(): exam ids are exactly as specified', () => {
  assert.deepEqual(IFM.pages().filter(x => x.kind === 'exam').map(x => x.id), [
    'quick-start', 'focus-map', 'final-shape', 'refresher', 'mock-1', 'mock-2', 'mock-3', 'pp-may23', 'pp-may24', 'pp-may25', 'pp-sep25', 'drills',
    'formulas', 'cheat-sheet', 'confusions', 'mcq', 'strategy',
  ]);
});

test('IFM.page registers html and resolves a waiting loader', async () => {
  const waiting = IFM._awaitPage('x-test');
  IFM.page('x-test', '<p>hi</p>');
  assert.equal(await waiting, '<p>hi</p>');
  assert.equal(IFM.pageHtml('x-test'), '<p>hi</p>');
});
