/* Drill runner UI. Routes: #drills (list) and #drills:<id>:<seed> (runner). */
(function () {
  const IFM = window.IFM;
  const gen = IFM.drillGen, answer = IFM.answer;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const newSeed = () => 1 + Math.floor(Math.random() * 999999);

  function stats(id) { return IFM.store.get('drills.' + id) || { attempts: 0, correct: 0, streak: 0, best: 0 }; }

  function renderList(root) {
    const chapters = IFM.manifest.chapters;
    root.innerHTML = chapters.map(ch => {
      const ds = gen.list.filter(d => d.chapter === ch.n);
      if (!ds.length) return '';
      return `<section class="drill-group" style="--c:${ch.color}"><h3>CH${ch.n} · ${esc(ch.title)}</h3><div class="drill-grid">` + ds.map(d => {
        const s = stats(d.id);
        const sf = d.focus.length ? `<span class="badge">SF ${d.focus.length > 6 ? '1–15' : d.focus.join(', ')}</span>` : '';
        return `<div class="drill-card"><div class="drill-card-top"><span class="badge">${d.id.toUpperCase()}</span>${sf}${(d.beyond ? `<span class="beyond" title="Not in your lecturer's slides. Source: ${d.beyond}.">Beyond lecture slides · ${d.beyond}</span>` : '')}</div><h4>${esc(d.title)}</h4>` +
          `<p class="muted small">${s.attempts} attempt${s.attempts === 1 ? '' : 's'} · best streak ${s.best}</p>` +
          `<a class="primary" href="#drills:${d.id}:${newSeed()}">Start →</a></div>`;
      }).join('') + `</div></section>`;
    }).join('');
  }

  function stepHtml(s, k) {
    const body = s.kind === 'choice'
      ? `<div class="choices">${s.choices.map(c => `<button type="button" class="choice" data-choice="${esc(c.key)}">${esc(c.label)}</button>`).join('')}</div>`
      : `<div class="answer-row"><input type="text" inputmode="text" autocomplete="off" aria-label="${esc(s.label)}" placeholder="${s.kind === 'pct' ? 'e.g. 7.12' : s.kind === 'count' ? 'whole number' : 'your answer'}"><span class="unit">${esc(s.unit)}</span><button type="button" class="primary" data-check>Check</button></div>`;
    return `<li class="step" data-k="${k}"><div class="step-label">${esc(s.label)}</div>${body}<div class="step-foot"><button type="button" class="linkish" data-hint>Hint</button><span class="feedback" aria-live="polite"></span></div><div class="hint" hidden>${esc(s.hint)}</div></li>`;
  }

  function renderRunner(root, id, seed) {
    const d = gen.list.find(x => x.id === id);
    if (!d) { root.innerHTML = `<p>Unknown drill “${esc(id)}”. <a href="#drills">All drills</a></p>`; return; }
    const m = gen.make(id, seed);
    const ch = IFM.chapter(d.chapter);
    root.innerHTML = `<div class="drill" data-id="${id}" data-seed="${seed}" style="--c:${ch.color}">` +
      `<div class="drill-top"><a href="#drills" data-nav="drills">← All drills</a><span class="badge">${id.toUpperCase()} · question #${seed}</span></div>` +
      `<h3>${esc(d.title)}</h3>${(d.beyond ? `<span class="beyond" title="Not in your lecturer's slides. Source: ${d.beyond}.">Beyond lecture slides · ${d.beyond}</span>` : '')}<div class="scenario-text">${m.scenarioHtml}</div>` +
      `<ol class="steps">${m.steps.map(stepHtml).join('')}</ol>` +
      `<div class="drill-done" aria-live="polite"></div>` +
      `<div class="drill-actions"><button type="button" class="secondary" data-drill-action="working">Show working</button><button type="button" class="primary" data-drill-action="new">New numbers</button></div>` +
      `<div class="drill-working" hidden><h4>Worked solution</h4>${m.workingHtml}</div></div>`;
    root._drill = { id, seed, steps: m.steps, state: m.steps.map(() => ({ ok: false, wrong: false })), recorded: false };
    IFM.renderMath(root);
  }

  function mark(root, k, ok, message) {
    const li = root.querySelector(`.step[data-k="${k}"]`);
    const st = root._drill.state[k];
    li.classList.toggle('correct', ok); li.classList.toggle('wrong', !ok);
    li.querySelector('.feedback').textContent = ok ? '✓ Correct' : '✗ Not quite' + (message ? `: ${message}` : '. Try again or use the hint.');
    if (ok) st.ok = true; else st.wrong = true;
    if (root._drill.state.every(s => s.ok)) finish(root, true);
  }

  function finish(root, solved) {
    const dr = root._drill;
    if (dr.recorded) return;
    dr.recorded = true;
    const perfect = solved && dr.state.every(s => !s.wrong);
    const s = stats(dr.id);
    s.attempts += 1;
    if (perfect) { s.correct += 1; s.streak += 1; s.best = Math.max(s.best, s.streak); } else s.streak = 0;
    IFM.store.set('drills.' + dr.id, s);
    const done = root.querySelector('.drill-done');
    done.textContent = solved ? (perfect ? `All steps correct first time. Streak ${s.streak} (best ${s.best}).` : 'All steps correct. Try new numbers for a clean first-time run.') : 'Working shown. Try new numbers and solve it yourself.';
    done.className = 'drill-done ' + (perfect ? 'good' : '');
  }

  function onClick(e) {
    const root = e.target.closest('.drills-root');
    if (!root || !root._drill) return;
    const li = e.target.closest('.step');
    const dr = root._drill;
    if (e.target.closest('[data-check]') && li) {
      const k = +li.dataset.k;
      const r = answer.check(dr.steps[k], li.querySelector('input').value);
      mark(root, k, r.correct, r.message);
    } else if (e.target.closest('[data-choice]') && li) {
      const k = +li.dataset.k, key = e.target.closest('[data-choice]').dataset.choice;
      li.querySelectorAll('.choice').forEach(b => b.classList.toggle('picked', b.dataset.choice === key));
      mark(root, k, answer.check(dr.steps[k], key).correct);
    } else if (e.target.closest('[data-hint]') && li) {
      const h = li.querySelector('.hint'); h.hidden = !h.hidden;
    } else if (e.target.closest('[data-drill-action="working"]')) {
      const w = root.querySelector('.drill-working'); w.hidden = !w.hidden;
      if (!w.hidden) { IFM.renderMath(w); finish(root, false); }
    } else if (e.target.closest('[data-drill-action="new"]')) {
      location.hash = `drills:${dr.id}:${newSeed()}`;
    }
  }
  function onKey(e) {
    if (e.key === 'Enter' && e.target.matches('.drills-root .step input')) {
      e.preventDefault(); e.target.closest('.step').querySelector('[data-check]').click();
    }
  }

  IFM.onPage((sec, p, raw) => {
    if (p.id !== 'drills') return;
    const root = sec.querySelector('.drills-root');
    if (!root) return;
    if (!root._wired) { root.addEventListener('click', onClick); root.addEventListener('keydown', onKey); root._wired = true; }
    const [, id, seedStr] = raw.split(':');
    if (id) {
      const seed = Number(seedStr) > 0 ? Number(seedStr) : newSeed();
      if (!seedStr) { history.replaceState(null, '', `#drills:${id}:${seed}`); }
      renderRunner(root, id, seed);
    } else renderList(root);
  });
})();
