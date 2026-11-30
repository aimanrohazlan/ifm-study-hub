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
    let left = FULL, timer = null;
    const out = sec.querySelector('.mock-timer');
    const fmt = s => `${Math.floor(s / 3600)}:${String(Math.floor(s % 3600 / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    const show = () => { out.textContent = fmt(left); out.classList.toggle('low', left <= 15 * 60); };
    const stop = () => { if (timer) clearInterval(timer); timer = null; };
    show();
    bar.addEventListener('click', e => {
      const b = e.target.closest('[data-mock]');
      if (!b) return;
      const a = b.dataset.mock;
      if (a === 'start' && !timer) timer = setInterval(() => { left = Math.max(0, left - 1); show(); if (!left) stop(); }, 1000);
      if (a === 'pause') stop();
      if (a === 'reset') { stop(); left = FULL; show(); }
      if (a === 'show' || a === 'hide') sec.querySelectorAll('details.answer').forEach(d => { d.open = a === 'show'; });
      if (a === 'show') IFM.renderMath(sec);
    });
    window.addEventListener('hashchange', () => { if (!location.hash.startsWith('#' + sec.dataset.page)) stop(); });
  }

  IFM.onPage((sec, p) => {
    if (p.id === 'focus-map') focusMap(sec);
    if (p.id === 'formulas') formulas(sec);
    if (p.id.startsWith('mock-')) mock(sec);
  });
})();
