/* Exam-prep page behaviour: Study Focus checklist and formula-sheet search / recall mode. */
(function () {
  const IFM = window.IFM;

  function focusMap(sec) {
    const boxes = [...sec.querySelectorAll('input[data-focus]')];
    const count = sec.querySelector('.focus-count');
    const update = () => {
      const n = boxes.filter(b => b.checked).length;
      if (count) count.textContent = `${n} / ${boxes.length} points I'm confident about`;
      boxes.forEach(b => b.closest('tr').classList.toggle('done', b.checked));
    };
    boxes.forEach(b => { b.checked = !!IFM.store.get('focus.' + b.dataset.focus); });
    const table = sec.querySelector('.focus-table');
    if (table && !table._wired) {
      table.addEventListener('change', e => {
        const b = e.target.closest('input[data-focus]');
        if (!b) return;
        IFM.store.set('focus.' + b.dataset.focus, b.checked || undefined);
        update();
      });
      table._wired = true;
    }
    update();
  }

  function formulas(sec) {
    const input = sec.querySelector('#ff-search');
    if (!input || input._wired) return;
    input._wired = true;
    const root = input.closest('.page-section');
    const rows = [...sec.querySelectorAll('.ff-row')];
    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      rows.forEach(r => { r.hidden = q && !r.textContent.toLowerCase().includes(q); });
    });
    // Bind to elements that are recreated with the page content (the section itself persists across Reset).
    input.parentElement.addEventListener('click', e => {
      const t = e.target.closest('[data-ff="recall"]');
      if (!t) return;
      const on = t.getAttribute('aria-pressed') !== 'true';
      t.setAttribute('aria-pressed', on);
      t.textContent = on ? 'Recall mode: on' : 'Recall mode: off';
      root.querySelectorAll('.ff-formula').forEach(c => c.classList.toggle('masked', on));
    });
    rows[0].closest('table').addEventListener('click', e => {
      const cell = e.target.closest('.ff-formula.masked');
      if (cell) cell.classList.remove('masked');
    });
  }

  /** Mock exam controls: 3-hour countdown (not persisted) and show/hide all answers. */
  function mock(sec) {
    const bar = sec.querySelector('.mock-bar');
    if (!bar || bar._wired) return;
    bar._wired = true;
    const FULL = 3 * 3600;
    let left = FULL, timer = null, deadline = 0; // deadline: background tabs throttle intervals, so count real time
    const out = sec.querySelector('.mock-timer');
    const fmt = s => `${Math.floor(s / 3600)}:${String(Math.floor(s % 3600 / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    const show = () => { out.textContent = fmt(left); out.classList.toggle('low', left <= 15 * 60); };
    const stop = () => { if (timer) clearInterval(timer); timer = null; };
    const tick = () => { left = Math.max(0, Math.round((deadline - Date.now()) / 1000)); show(); if (!left) stop(); };
    show();
    bar.addEventListener('click', e => {
      const b = e.target.closest('[data-mock]');
      if (!b) return;
      const a = b.dataset.mock;
      if (a === 'start' && !timer && left) { deadline = Date.now() + left * 1000; timer = setInterval(tick, 500); }
      if (a === 'pause' && timer) { tick(); stop(); }
      if (a === 'reset') { stop(); left = FULL; show(); }
      if (a === 'show' || a === 'hide') sec.querySelectorAll('details.answer').forEach(d => { d.open = a === 'show'; });
      if (a === 'show') IFM.renderMath(sec);
    });
    window.addEventListener('hashchange', () => { if (!location.hash.startsWith('#' + sec.dataset.page)) stop(); });
  }

  /** Home dashboard: progress ring, continue / next-up, stats, per-chapter progress, shortcuts. Re-rendered on every visit. */
  function dashboard(sec) {
    const root = sec.querySelector('.dashboard-root');
    if (!root) return;
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const st = IFM.store, learned = st.get('learned') || {};
    const lessons = IFM.pages().filter(p => p.kind === 'lesson');
    const done = lessons.filter(l => learned[l.id]).length, pct = Math.round(done / lessons.length * 100);
    const ordered = IFM.studyOrder.flatMap(n => lessons.filter(l => l.chapter === n));
    const next = ordered.find(l => !learned[l.id]);
    const lastId = st.get('last'), last = lastId && IFM.byId(lastId);
    const focusN = Object.values(st.get('focus') || {}).filter(Boolean).length;
    const drills = st.get('drills') || {};
    const attempts = Object.values(drills).reduce((s, d) => s + (d.attempts || 0), 0);
    const misses = Object.keys(st.get('mcqMiss') || {}).length;
    const R = 44, C = 2 * Math.PI * R;
    const ring = `<svg viewBox="0 0 110 110" class="dash-ring" role="img" aria-label="${pct}% of lessons learned"><circle cx="55" cy="55" r="${R}" class="ring-bg"/><circle cx="55" cy="55" r="${R}" class="ring-fg" stroke-dasharray="${(C * pct / 100).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 55 55)"/><text x="55" y="61" text-anchor="middle">${pct}%</text></svg>`;
    const action = (kind, p, label) => `<a href="#${p.id}" class="dash-action ${kind}" data-nav="${p.id}" data-dash="${kind}" style="--c:${IFM.chapter(p.chapter).color}"><span class="da-label">${label}</span><span class="da-title">${esc(p.title)}</span><span class="da-meta">CH${p.chapter} · ${esc(IFM.chapter(p.chapter).title)}</span></a>`;
    const chCards = IFM.studyOrder.map(n => {
      const ch = IFM.chapter(n), ls = lessons.filter(l => l.chapter === n), d = ls.filter(l => learned[l.id]).length;
      const target = ls.find(l => !learned[l.id]) || ls[0];
      return `<a href="#${target.id}" class="dash-ch" data-nav="${target.id}" style="--c:${ch.color}"><span class="dc-n">CH${n}</span><span class="dc-t">${esc(ch.title)}</span><span class="dc-c">${d} / ${ls.length}</span><span class="dc-bar"><span style="width:${Math.round(d / ls.length * 100)}%"></span></span></a>`;
    }).join('');
    root.innerHTML = `<div class="dash">
      <div class="dash-top">${ring}<div class="dash-actions">${last && last.kind === 'lesson' && last.id !== (next && next.id) ? action('continue', last, 'Continue where you left off') : ''}${next ? action('next', next, last ? 'Next up' : 'Start here') : '<div class="dash-action done"><span class="da-label">All lessons learned</span><span class="da-title">Time for a mock exam</span></div>'}</div></div>
      <div class="dash-stats">
        <div class="ds"><b>${done} / ${lessons.length}</b><span>lessons learned</span></div>
        <a class="ds" href="#focus-map" data-nav="focus-map"><b>${focusN} / 15</b><span>focus points confident</span></a>
        <a class="ds" href="#drills" data-nav="drills"><b>${attempts}</b><span>drills attempted</span></a>
        <a class="ds" href="#mcq" data-nav="mcq"><b>${misses}</b><span>MCQs to retry</span></a>
      </div>
      <h3 class="dash-h">Chapters <span class="muted">in recommended order</span></h3>
      <div class="dash-chs">${chCards}</div>
      <h3 class="dash-h">Shortcuts</h3>
      <div class="dash-quick"><a href="#refresher" data-nav="refresher">Confirmed: currency risk refresher</a><a href="#drills:d15" data-drill="d15">Week 10 chained drill</a><a href="#drills:d16" data-drill="d16">Break-even borrowing drill</a><a href="#mock-1" data-nav="mock-1">Mock exam 1</a><a href="#formulas" data-nav="formulas">Formula sheet</a><a href="#final-shape" data-nav="final-shape">What the final looks like</a></div>
    </div>`;
  }

  IFM.onPage((sec, p) => {
    if (p.id === 'quick-start') dashboard(sec);
    if (p.id === 'focus-map') focusMap(sec);
    if (p.id === 'formulas') formulas(sec);
    if (p.id.startsWith('mock-') || p.id.startsWith('pp-')) mock(sec);
  });
})();
