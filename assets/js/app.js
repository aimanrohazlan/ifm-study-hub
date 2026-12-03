/* App: sidebar, hash routing, lazy page loading, lesson enhancements, progress, theme. */
(function () {
  const IFM = window.IFM;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const pages = IFM.pages();
  const byId = Object.fromEntries(pages.map(p => [p.id, p]));
  const lessonIds = pages.filter(p => p.kind === 'lesson').map(p => p.id);
  const flow = pages.filter(p => p.kind !== 'exam'); // prev/next order through chapters
  const hooks = IFM._hooks;
  IFM.byId = id => byId[id];
  /** Study order recommended on Quick start: the Week 10 case first. */
  IFM.studyOrder = [6, 4, 3, 5, 2, 1, 7];

  // ---------- lazy loading ----------
  const loads = {};
  IFM.load = function (id) {
    if (IFM.pageHtml(id) !== undefined) return Promise.resolve(IFM.pageHtml(id));
    if (!loads[id]) {
      loads[id] = new Promise(resolve => {
        IFM._awaitPage(id).then(resolve);
        const s = document.createElement('script');
        s.src = 'assets/pages/' + id + '.js';
        s.onerror = () => { delete loads[id]; s.remove(); resolve(null); };
        // Loaded but never called IFM.page (script error or wrong id): fail visibly instead of Loading forever.
        s.onload = () => { if (IFM.pageHtml(id) === undefined) { delete loads[id]; resolve(null); } };
        document.head.append(s);
      });
    }
    return loads[id];
  };

  // ---------- sidebar ----------
  function buildSidebar() {
    const m = IFM.manifest;
    const link = p => `<a href="#${p.id}" data-nav="${p.id}">${esc(p.title)}</a>`;
    let h = `<div class="brand"><h1>IFM Study Hub</h1><p>GEB3043 / GFB3043 · Final exam prep</p><div class="progress" id="overall-progress" aria-live="polite"></div></div>`;
    h += `<nav class="nav" aria-label="Pages"><div class="nav-group"><div class="nav-label">EXAM PREP</div>${m.exam.map(link).join('')}</div>`;
    for (const ch of m.chapters) {
      const kids = pages.filter(p => p.chapter === ch.n);
      h += `<details class="nav-ch" data-ch="${ch.n}" style="--c:${ch.color}"><summary><span class="ch-n">CH${ch.n}</span> ${esc(ch.title)}</summary>` +
        kids.map(p => `<a href="#${p.id}" data-nav="${p.id}" class="k-${p.kind}">${esc(p.title)}</a>`).join('') + `</details>`;
    }
    h += `</nav><div class="side-foot"><button type="button" data-action="theme">◐ Theme</button><button type="button" data-action="print">Print page</button><button type="button" data-action="reset">↺ Reset progress</button></div>`;
    $('#sidebar').innerHTML = h;
    updateProgress();
  }

  function updateProgress() {
    const learned = IFM.store.get('learned') || {};
    const n = lessonIds.filter(id => learned[id]).length;
    const pct = Math.round(n / lessonIds.length * 100);
    $('#overall-progress').innerHTML = `<div class="bar"><span style="width:${pct}%"></span></div><span class="ptext">${n} / ${lessonIds.length} lessons learned</span>`;
    $$('#sidebar a[data-nav]').forEach(a => a.classList.toggle('learned', !!learned[a.dataset.nav]));
  }
  IFM.updateProgress = updateProgress;

  // ---------- sections ----------
  function buildSections() {
    $('#pages').innerHTML = pages.map(p => `<section class="page-section" id="sec-${p.id}" data-page="${p.id}" hidden></section>`).join('');
  }

  function appTitle(p) {
    return p.kind === 'lesson' || p.kind === 'exam' ? p.title : `CH${p.chapter} · ${p.title}`;
  }

  /** Sticky prev / learned / next bar for lessons (shown on phones by CSS). */
  function lessonBar(p) {
    const bar = $('#lesson-bar');
    if (!p || p.kind !== 'lesson') { bar.hidden = true; document.body.classList.remove('has-lesson-bar'); return; }
    const i = flow.findIndex(x => x.id === p.id), prev = flow[i - 1], next = flow[i + 1];
    const learned = !!IFM.store.get('learned.' + p.id);
    bar.innerHTML = (prev ? `<a href="#${prev.id}" data-nav="${prev.id}" class="lb-prev" aria-label="Previous: ${esc(prev.title)}">‹ Prev</a>` : '<span class="lb-prev"></span>') +
      `<button type="button" class="lb-learn" data-action="learned" data-page="${p.id}" aria-pressed="${learned}">${learned ? '✓ Learned' : 'Mark learned'}</button>` +
      (next ? `<a href="#${next.id}" data-nav="${next.id}" class="lb-next" aria-label="Next: ${esc(next.title)}">Next ›</a>` : '<span class="lb-next"></span>');
    bar.hidden = false;
    document.body.classList.add('has-lesson-bar');
  }
  /** Keep the footer button and the lesson-bar button in step. */
  function syncLearned(id) {
    const on = !!IFM.store.get('learned.' + id);
    $$('[data-action="learned"]').forEach(b => {
      const sec = b.closest('.page-section');
      const owner = b.dataset.page || (sec && sec.dataset.page);
      if (owner !== id) return;
      b.setAttribute('aria-pressed', on);
      b.textContent = on ? '✓ Learned' : (b.classList.contains('lb-learn') ? 'Mark learned' : 'Mark as learned');
    });
  }

  function lessonFooter(p) {
    const i = flow.findIndex(x => x.id === p.id);
    const prev = flow[i - 1], next = flow[i + 1];
    const learned = !!IFM.store.get('learned.' + p.id);
    return `<div class="lesson-footer"><button type="button" class="learn-btn" data-action="learned" aria-pressed="${learned}">${learned ? '✓ Learned' : 'Mark as learned'}</button>` +
      `<nav class="pager" aria-label="Previous and next">${prev ? `<a href="#${prev.id}" data-nav="${prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}` +
      `${next ? `<a href="#${next.id}" data-nav="${next.id}" class="next">Next: ${esc(next.title)} →</a>` : ''}</nav></div>`;
  }

  // ---------- enhancements ----------
  function renderMath(root) {
    if (typeof window.renderMathInElement === 'function') {
      window.renderMathInElement(root, {
        delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
        ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option', 'input'], throwOnError: false,
      });
    }
    fitMath(root);
  }
  function fitMath(root) {
    $$('.katex-display', root).forEach(d => {
      const k = d.querySelector('.katex'); if (!k || !d.clientWidth) return;
      k.style.fontSize = '';
      const ratio = d.clientWidth / k.scrollWidth;
      if (ratio < 1) k.style.fontSize = Math.max(0.55, ratio * 0.98).toFixed(3) + 'em';
    });
  }
  IFM.renderMath = renderMath;

  function enhance(root) {
    $$('.concept-tabs', root).forEach(box => {
      const tabs = $$('.tab', box);
      tabs.forEach((t, i) => { t.setAttribute('role', 'tab'); t.setAttribute('aria-selected', i === 0); t.classList.toggle('active', i === 0); });
      $$('.tab-panel', box).forEach((pn, i) => { pn.setAttribute('role', 'tabpanel'); pn.hidden = i !== 0; });
    });
    $$('.reveal', root).forEach(b => {
      const body = b.nextElementSibling;
      if (body && body.classList.contains('reveal-body')) { body.hidden = true; b.setAttribute('aria-expanded', 'false'); }
    });
    $$('table', root).forEach(t => {
      if (!t.parentElement.classList.contains('table-wrap')) { const w = document.createElement('div'); w.className = 'table-wrap'; t.replaceWith(w); w.append(t); }
    });
    renderMath(root);
  }
  IFM.enhance = enhance;

  // ---------- routing ----------
  let current = null;
  async function route() {
    let raw = location.hash.slice(1);
    try { raw = decodeURIComponent(raw); } catch (e) { /* malformed escape: keep the raw hash, show Page not found */ }
    const id = raw.split(':')[0] || 'quick-start';
    const p = byId[id];
    closeMenu();
    $$('.page-section').forEach(s => { s.hidden = true; });
    const missing = $('#page-missing');
    if (!p) {
      missing.hidden = false;
      missing.innerHTML = `<h2>Page not found</h2><p>There is no page called “${esc(id)}”.</p><p><a href="#quick-start" data-nav="quick-start">Go to the dashboard →</a></p>`;
      $('#appbar-title').textContent = 'Page not found';
      lessonBar(null);
      current = null;
      window.__rendered = id;
      return;
    }
    missing.hidden = true;
    current = id;
    const sec = $('#sec-' + id);
    sec.hidden = false;
    document.documentElement.style.setProperty('--c', p.chapter ? IFM.chapter(p.chapter).color : '#0f766e');
    $('#appbar-title').textContent = appTitle(p);
    document.title = p.title + ' · IFM Study Hub';
    lessonBar(p);
    if (p.kind === 'lesson') IFM.store.set('last', id);
    $$('#sidebar a[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === id));
    if (p.chapter) { const d = $(`#sidebar details[data-ch="${p.chapter}"]`); if (d) d.open = true; }

    if (!sec.dataset.loaded) {
      let html;
      if (p.kind === 'mcq') {
        html = `<header class="page-header"><span class="eyebrow">CH${p.chapter} · MCQ CHECK</span><h2>${esc(IFM.chapter(p.chapter).title)}: MCQ check</h2><p class="summary">For understanding only. The final has no MCQs.</p></header><div class="mcq-root" data-ch="${p.chapter}"></div>`;
      } else if (p.id === 'mcq') {
        html = `<header class="page-header"><span class="eyebrow">EXAM PREP</span><h2>MCQ check (all chapters)</h2><p class="summary">Quick understanding checks across the course. The final has no MCQs; use these to find gaps, then fix them with the lessons and drills.</p></header><div class="mcq-root" data-ch="all"></div>`;
      } else {
        sec.innerHTML = '<p class="page-loading">Loading…</p>';
        html = await IFM.load(id);
      }
      if (current !== id) return; // user navigated away meanwhile
      if (html == null) {
        sec.innerHTML = `<div class="page-error"><h2>${esc(p.title)}</h2><p>Could not load this page.</p></div>`;
        window.__rendered = id;
        return;
      }
      sec.innerHTML = html + (p.kind === 'lesson' ? lessonFooter(p) : '');
      sec.dataset.loaded = '1';
      enhance(sec);
    }
    IFM.store.set('visited.' + id, true);
    hooks.forEach(fn => { try { fn(sec, p, raw); } catch (e) { console.error(e); } });
    window.scrollTo(0, 0);
    window.__rendered = id;
  }
  IFM.go = id => { if (location.hash.slice(1) === id) route(); else location.hash = id; };

  // ---------- actions ----------
  const phone = window.matchMedia('(max-width: 900px)');
  /** Keep the bottom-right toggle's label and expanded state true to what the sidebar is doing now. */
  function syncFab() {
    const fab = $('#sidebar-fab');
    if (!fab) return;
    const shown = phone.matches ? $('#sidebar').classList.contains('open') : !document.body.classList.contains('sidebar-collapsed');
    fab.setAttribute('aria-expanded', String(shown));
    fab.setAttribute('aria-label', phone.matches ? (shown ? 'Close menu' : 'Open menu') : (shown ? 'Hide sidebar' : 'Show sidebar'));
  }
  phone.addEventListener('change', syncFab);
  function openMenu() { $('#sidebar').classList.add('open'); $('#scrim').hidden = false; $('#menu-btn').setAttribute('aria-expanded', 'true'); syncFab(); }
  function closeMenu() { $('#sidebar').classList.remove('open'); $('#scrim').hidden = true; $('#menu-btn').setAttribute('aria-expanded', 'false'); syncFab(); }

  let resetArmed = 0;
  const actions = {
    theme() {
      const dark = document.documentElement.dataset.theme !== 'dark';
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
      IFM.store.set('theme', dark ? 'dark' : 'light');
    },
    print() { window.print(); },
    reset(btn) {
      if (Date.now() - resetArmed > 3000) { resetArmed = Date.now(); btn.textContent = 'Press again to confirm'; setTimeout(() => { btn.textContent = '↺ Reset progress'; }, 3000); return; }
      const theme = IFM.store.get('theme');
      IFM.store.reset(); IFM.store.set('theme', theme);
      btn.textContent = '↺ Reset progress'; resetArmed = 0;
      $$('.page-section').forEach(s => { delete s.dataset.loaded; s.innerHTML = ''; });
      updateProgress(); route();
    },
    learned(btn) {
      const id = btn.dataset.page || btn.closest('.page-section').dataset.page;
      IFM.store.set('learned.' + id, !IFM.store.get('learned.' + id) || undefined);
      syncLearned(id);
      updateProgress();
    },
    menu() { $('#sidebar').classList.contains('open') ? closeMenu() : openMenu(); },
    // Phone: open/close the slide-out menu. Laptop: collapse/expand the fixed sidebar.
    'sidebar-toggle'() {
      if (phone.matches) { actions.menu(); return; }
      document.body.classList.toggle('sidebar-collapsed');
      syncFab();
    },
    'menu-close': closeMenu,
  };

  document.addEventListener('click', e => {
    const nav = e.target.closest('[data-nav]');
    if (nav) { e.preventDefault(); IFM.go(nav.dataset.nav); return; }
    const drill = e.target.closest('[data-drill]');
    if (drill) { e.preventDefault(); location.hash = 'drills:' + drill.dataset.drill; return; }
    const act = e.target.closest('[data-action]');
    if (act && actions[act.dataset.action]) { actions[act.dataset.action](act); return; }
    const tab = e.target.closest('.concept-tabs .tab');
    if (tab) {
      const box = tab.closest('.concept-tabs');
      $$('.tab', box).forEach(t => { const on = t === tab; t.classList.toggle('active', on); t.setAttribute('aria-selected', on); });
      $$('.tab-panel', box).forEach(pn => { pn.hidden = pn.dataset.panel !== tab.dataset.tab; if (!pn.hidden) fitMath(pn); });
      return;
    }
    const rev = e.target.closest('.reveal');
    if (rev) {
      const body = rev.nextElementSibling;
      if (body && body.classList.contains('reveal-body')) {
        body.hidden = !body.hidden; rev.setAttribute('aria-expanded', !body.hidden);
        if (!body.hidden) fitMath(body);
      }
      return;
    }
    const img = e.target.closest('figure.slide img');
    if (img) {
      const ov = $('#figure-overlay');
      ov.innerHTML = `<button type="button" class="overlay-close" aria-label="Close">Close ✕</button><img src="${img.getAttribute('src')}" alt="${esc(img.alt)}">`;
      ov.hidden = false; return;
    }
    if (e.target.closest('#figure-overlay')) { $('#figure-overlay').hidden = true; }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { $('#figure-overlay').hidden = true; closeMenu(); } });
  window.addEventListener('resize', () => { const s = $('.page-section:not([hidden])'); if (s) fitMath(s); });
  window.addEventListener('hashchange', route);

  // ---------- idle preload ----------
  function preload() {
    const ids = pages.filter(p => p.kind !== 'mcq' && p.id !== 'mcq').map(p => p.id);
    const idle = window.requestIdleCallback || (fn => setTimeout(fn, 200));
    const next = () => { const id = ids.shift(); if (id) IFM.load(id).then(() => idle(next)); };
    idle(next);
  }

  function init() {
    buildSidebar();
    buildSections();
    syncFab();
    IFM.ready = true;
    route().then(() => setTimeout(preload, 1500));
  }
  // Wait until every deferred script (KaTeX, drills, widgets, mcq) has run.
  if (document.readyState === 'complete') init(); else document.addEventListener('DOMContentLoaded', init);
})();
