/* IFM core: namespace, safe persistent store, page registry, flat page list. */
(function () {
  const root = typeof module !== 'undefined' && module.exports ? {} : (globalThis.IFM = globalThis.IFM || {});
  const IFM = root;

  const KEY = 'ifm-study-hub-v1';
  const defaults = () => ({ learned: {}, visited: {}, mcqMiss: {}, drills: {}, focus: {}, theme: null, last: null });

  IFM.store = {
    // Only touch localStorage in a browser (Node 26 warns on its experimental global).
    _storage: typeof window !== 'undefined' ? (() => { try { return window.localStorage; } catch (e) { return null; } })() : null,
    _mem: null,
    load() {
      if (this._mem) return this._mem;
      let data = null;
      try { data = JSON.parse(this._storage.getItem(KEY) || 'null'); } catch (e) { data = null; }
      const base = defaults();
      if (data && typeof data === 'object') for (const k of Object.keys(base)) if (k in data) base[k] = data[k];
      this._mem = base;
      return base;
    },
    save() {
      try { this._storage.setItem(KEY, JSON.stringify(this.load())); } catch (e) { /* storage unavailable: keep in memory */ }
    },
    reset() {
      this._mem = defaults();
      try { this._storage.removeItem(KEY); } catch (e) { /* ignore */ }
    },
    get(path) {
      return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), this.load());
    },
    set(path, value) {
      const parts = path.split('.');
      let o = this.load();
      for (const k of parts.slice(0, -1)) { if (o[k] == null || typeof o[k] !== 'object') o[k] = {}; o = o[k]; }
      if (value === undefined) delete o[parts[parts.length - 1]]; else o[parts[parts.length - 1]] = value;
      this.save();
    },
  };

  /** Page-render hooks: fn(sectionEl, pageMeta, rawHash). Any script may register, in any order. */
  IFM._hooks = [];
  IFM.onPage = fn => IFM._hooks.push(fn);

  const html = {}, waiters = {};
  /** Called by every assets/pages/<id>.js file. */
  IFM.page = function (id, markup) {
    html[id] = markup;
    if (waiters[id]) { waiters[id].forEach(fn => fn(markup)); delete waiters[id]; }
  };
  IFM.pageHtml = id => html[id];
  IFM._awaitPage = id => new Promise(res => {
    if (html[id] !== undefined) return res(html[id]);
    (waiters[id] = waiters[id] || []).push(res);
  });

  /** Flat list of every page in sidebar order. */
  IFM.pages = function () {
    const m = IFM.manifest, out = [];
    m.exam.forEach(e => out.push({ id: e.id, title: e.title, kind: 'exam', chapter: null, index: null, total: null }));
    m.chapters.forEach(ch => {
      ch.lessons.forEach((l, i) => out.push({ id: l.id, title: l.title, kind: 'lesson', chapter: ch.n, index: i + 1, total: ch.lessons.length }));
      out.push({ id: `ch${ch.n}-notes`, title: 'Full notes', kind: 'notes', chapter: ch.n, index: null, total: null });
      out.push({ id: `ch${ch.n}-subjective`, title: 'Subjective exam prep', kind: 'subjective', chapter: ch.n, index: null, total: null });
      out.push({ id: `ch${ch.n}-mcq`, title: 'MCQ check', kind: 'mcq', chapter: ch.n, index: null, total: null });
    });
    return out;
  };
  IFM.chapter = n => IFM.manifest.chapters.find(c => c.n === Number(n));

  if (typeof module !== 'undefined' && module.exports) module.exports = IFM;
})();
