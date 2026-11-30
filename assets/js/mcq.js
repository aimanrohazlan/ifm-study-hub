/* MCQ runner. Banks live in assets/data/mcq/ch<N>.js and call IFM.mcqBank(N, [...]). For understanding only. */
(function () {
  const IFM = window.IFM;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const banks = {}, loading = {};

  IFM.mcqBank = (n, qs) => { banks[n] = qs.map(q => ({ ...q, ch: n })); };
  function loadBank(n) {
    if (banks[n]) return Promise.resolve(banks[n]);
    if (!loading[n]) loading[n] = new Promise(res => {
      const s = document.createElement('script');
      s.src = `assets/data/mcq/ch${n}.js`;
      s.onload = () => res(banks[n] || []);
      s.onerror = () => { banks[n] = []; res([]); };
      document.head.append(s);
    });
    return loading[n];
  }
  IFM.mcq = {
    bank: n => banks[n] || [],
    find: id => Object.values(banks).flat().find(q => q.id === id),
  };

  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function setup(root) {
    const all = root.dataset.ch === 'all';
    const chs = IFM.manifest.chapters;
    root.innerHTML = `<div class="mcq-card mcq-setup">` +
      (all ? `<label class="wf">Chapter<select data-mcq="chapter"><option value="all">All chapters</option>${chs.map(c => `<option value="${c.n}">CH${c.n} · ${esc(c.title)}</option>`).join('')}</select></label>` : '') +
      `<label class="wf">Questions<select data-mcq="count"><option value="10">10</option><option value="20">20</option><option value="all">All</option></select></label>` +
      `<label class="wf-check"><input type="checkbox" data-mcq="shuffle" checked> Shuffle</label>` +
      `<button type="button" class="primary" data-mcq="start">Start</button>` +
      `<p class="muted small">${Object.keys(IFM.store.get('mcqMiss') || {}).length} question(s) currently marked as missed.</p></div>`;
  }

  async function pool(root) {
    const sel = root.querySelector('[data-mcq="chapter"]');
    const chs = root.dataset.ch === 'all' ? (sel && sel.value !== 'all' ? [+sel.value] : IFM.manifest.chapters.map(c => c.n)) : [+root.dataset.ch];
    return (await Promise.all(chs.map(loadBank))).flat();
  }

  function start(root, qs) {
    if (!qs.length) { root.innerHTML = `<div class="mcq-card"><p>No questions here yet.</p><button type="button" class="secondary" data-mcq="restart">Back</button></div>`; return; }
    root._run = { qs, i: 0, right: 0, missed: [] };
    show(root);
  }

  function show(root) {
    const r = root._run, q = r.qs[r.i];
    root.innerHTML = `<div class="mcq-card" data-qid="${esc(q.id)}"><div class="mcq-meta"><span>CH${q.ch}</span><span>${r.i + 1} of ${r.qs.length}</span></div>` +
      `<div class="mcq-q">${q.q}</div><div class="mcq-opts">${q.o.map((o, k) => `<button type="button" class="mcq-opt" data-opt="${k}"><b>${'ABCD'[k]}</b> ${o}</button>`).join('')}</div>` +
      `<div class="mcq-feedback" aria-live="polite"></div></div>`;
    IFM.renderMath(root);
  }

  function answer(root, k) {
    const r = root._run, q = r.qs[r.i], cardEl = root.querySelector('.mcq-card');
    if (cardEl.dataset.answered) return;
    cardEl.dataset.answered = '1';
    const good = k === q.a;
    if (good) { r.right++; IFM.store.set('mcqMiss.' + q.id, undefined); } else { r.missed.push(q); IFM.store.set('mcqMiss.' + q.id, true); }
    root.querySelectorAll('.mcq-opt').forEach(b => {
      const i = +b.dataset.opt; b.disabled = true;
      if (i === q.a) b.classList.add('right'); else if (i === k) b.classList.add('wrong');
    });
    const fb = root.querySelector('.mcq-feedback');
    fb.className = 'mcq-feedback ' + (good ? 'good' : 'bad');
    fb.innerHTML = `<strong>${good ? '✓ Correct.' : `✗ Not quite. Answer: ${'ABCD'[q.a]}.`}</strong> ${q.e}` +
      `<div><button type="button" class="primary" data-mcq="next">${r.i + 1 === r.qs.length ? 'See result' : 'Next question →'}</button></div>`;
    IFM.renderMath(fb);
  }

  function result(root) {
    const r = root._run, pct = Math.round(r.right / r.qs.length * 100);
    root.innerHTML = `<div class="mcq-card mcq-result"><div class="mcq-score">${pct}%</div><p><strong>${r.right} / ${r.qs.length}</strong> correct.</p>` +
      (r.missed.length ? `<p>Missed:</p><ul>${r.missed.map(q => `<li>${q.q}</li>`).join('')}</ul>` : '<p>No mistakes. Try a bigger set.</p>') +
      `<div class="drill-actions">${r.missed.length ? '<button type="button" class="primary" data-mcq="retry">Retry missed</button>' : ''}<button type="button" class="secondary" data-mcq="restart">New set</button></div></div>`;
    IFM.renderMath(root);
  }

  async function onClick(e) {
    const root = e.currentTarget;
    const opt = e.target.closest('[data-opt]');
    if (opt) return answer(root, +opt.dataset.opt);
    const act = e.target.closest('[data-mcq]');
    if (!act) return;
    const a = act.dataset.mcq;
    if (a === 'start') {
      const count = root.querySelector('[data-mcq="count"]').value, doShuffle = root.querySelector('[data-mcq="shuffle"]').checked;
      let qs = await pool(root);
      if (doShuffle) qs = shuffle(qs);
      start(root, count === 'all' ? qs : qs.slice(0, +count));
    } else if (a === 'next') {
      const r = root._run; r.i++;
      r.i < r.qs.length ? show(root) : result(root);
    } else if (a === 'retry') {
      const missed = root._run.missed;
      start(root, missed.filter(q => IFM.store.get('mcqMiss.' + q.id)));
    } else if (a === 'restart') setup(root);
  }

  IFM.onPage((sec, p) => {
    const root = sec.querySelector('.mcq-root');
    if (!root || root._wired) return;
    root._wired = true;
    root.addEventListener('click', onClick);
    setup(root);
    if (root.dataset.ch !== 'all') loadBank(+root.dataset.ch);
  });
})();
