/* Interactive widgets. Mounted on figure.widget[data-widget="name"] after each page render. All maths via IFM.fx. */
(function () {
  const IFM = window.IFM;
  const fx = IFM.fx;
  const F = () => IFM.drillGen.format;
  const registry = {};
  IFM.widgets = { register(name, mount) { registry[name] = mount; }, names: () => Object.keys(registry) };

  // ---------- helpers ----------
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let uid = 0;
  /** Labelled numeric field. kind: 'num' | 'pct' (shown in %, value returned as decimal). */
  function field(key, label, value, { step = 'any', suffix = '', min, max } = {}) {
    const id = 'w' + (++uid);
    return `<label class="wf" for="${id}"><span>${esc(label)}</span><span class="wf-in"><input id="${id}" data-k="${key}" type="number" step="${step}" value="${value}"${min != null ? ` min="${min}"` : ''}${max != null ? ` max="${max}"` : ''}>${suffix ? `<em>${esc(suffix)}</em>` : ''}</span></label>`;
  }
  function slider(key, label, value, min, max, step) {
    const id = 'w' + (++uid);
    return `<label class="wf wf-range" for="${id}"><span>${esc(label)} <b data-show="${key}">${value}</b></span><input id="${id}" data-k="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;
  }
  function select(key, label, opts, value) {
    const id = 'w' + (++uid);
    return `<label class="wf" for="${id}"><span>${esc(label)}</span><select id="${id}" data-k="${key}">${opts.map(([v, t]) => `<option value="${v}"${v === value ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
  }
  /** Read inputs; keys listed in pctKeys are divided by 100. */
  function read(el, pctKeys = []) {
    const v = {};
    el.querySelectorAll('[data-k]').forEach(i => { v[i.dataset.k] = i.type === 'number' || i.type === 'range' ? Number(i.value) : i.value; });
    pctKeys.forEach(k => { v[k] = v[k] / 100; });
    el.querySelectorAll('[data-show]').forEach(b => { const i = el.querySelector(`[data-k="${b.dataset.show}"]`); if (i) b.textContent = i.value; });
    return v;
  }
  function wire(el, html, update) {
    el.innerHTML = html;
    el.addEventListener('input', update);
    el.addEventListener('change', update);
    update();
  }
  const out = (el, html) => { el.querySelector('.w-out').innerHTML = html; };
  const ok = v => Object.values(v).every(x => typeof x !== 'number' || Number.isFinite(x));

  // ---------- triangle ----------
  IFM.widgets.register('triangle', el => {
    wire(el, `<div class="w-title">Triangular arbitrage: follow the money round the loop</div><div class="w-grid">` +
      field('a', 'USD/MYR (RM per USD)', 4.40, { step: 0.0001 }) + field('b', 'EUR/USD (USD per EUR)', 1.10, { step: 0.0001 }) +
      field('c', 'EUR/MYR quoted (RM per EUR)', 4.90, { step: 0.0001 }) + field('amt', 'Start with RM', 1000000, { step: 1000 }) +
      `</div><div class="w-out"></div>`, () => {
      const v = read(el); if (!ok(v) || v.a <= 0 || v.b <= 0 || v.c <= 0) return;
      const t = fx.triangular([{ base: 'USD', quote: 'MYR', rate: v.a }, { base: 'EUR', quote: 'USD', rate: v.b }, { base: 'EUR', quote: 'MYR', rate: v.c }], 'MYR', v.amt);
      const route = t.route.length ? t.route : ['MYR', 'USD', 'EUR', 'MYR'];
      const pos = { MYR: [150, 30], USD: [40, 200], EUR: [260, 200] };
      const arrow = (x, y) => `<line x1="${pos[x][0]}" y1="${pos[x][1]}" x2="${pos[y][0]}" y2="${pos[y][1]}" class="${t.route.length ? 'live' : 'dead'}" marker-end="url(#ah${uid})"/>`;
      const legs = t.route.length ? t.legs : [];
      out(el, `<svg viewBox="0 0 300 235" class="w-svg w-tri" role="img" aria-label="Arbitrage triangle"><defs><marker id="ah${uid}" viewBox="0 0 10 10" refX="22" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z"/></marker></defs>` +
        arrow(route[0], route[1]) + arrow(route[1], route[2]) + arrow(route[2], route[3]) +
        Object.entries(pos).map(([c, [x, y]]) => `<circle cx="${x}" cy="${y}" r="20"/><text x="${x}" y="${y + 5}" text-anchor="middle">${c}</text>`).join('') + `</svg>` +
        `<p>Implied EUR/MYR from the two USD quotes: <strong>${(v.a * v.b).toFixed(4)}</strong> vs quoted <strong>${v.c.toFixed(4)}</strong>.</p>` +
        (t.route.length ? `<ol class="working">${t.route.slice(1).map((c, i) => `<li>${route[i]} → ${c}: <strong>${F().money(legs[i + 1], c === 'MYR' ? 'RM' : c)}</strong></li>`).join('')}</ol><p class="verdict">Profit <strong>${F().money(t.profit, 'RM')}</strong> via ${t.route.join(' → ')}.</p>`
          : `<p class="verdict">No arbitrage: the quoted cross matches the implied cross.</p>`));
    });
  });

  // ---------- cia ----------
  IFM.widgets.register('cia', el => {
    wire(el, `<div class="w-title">Covered interest arbitrage: compare the two covered routes</div><div class="w-grid">` +
      field('S', 'Spot (USD per GBP)', 1.80, { step: 0.0001 }) + field('F', 'Forward (USD per GBP)', 1.78, { step: 0.0001 }) +
      field('iH', 'US interest', 5, { step: 0.01, suffix: '%' }) + field('iF', 'UK interest', 8, { step: 0.01, suffix: '%' }) +
      field('t', 'Term (years)', 1, { step: 0.25, min: 0.25 }) + field('amt', 'Amount (USD)', 1000000, { step: 1000 }) +
      `</div><button type="button" class="secondary" data-w="parity">Set forward to IRP parity</button><div class="w-out"></div>`, update);
    function update() {
      const v = read(el, ['iH', 'iF']); if (!ok(v) || v.S <= 0) return;
      const c = fx.cia({ S: v.S, F: v.F, iHome: v.iH, iForeign: v.iF, amountHome: v.amt, t: v.t });
      out(el, `<div class="w-bars">${bar('US deposit', c.homeValue, 'USD', Math.max(c.homeValue, c.foreignRouteValue))}${bar('UK deposit, covered', c.foreignRouteValue, 'USD', Math.max(c.homeValue, c.foreignRouteValue))}</div>` +
        `<p>IRP forward would be <strong>${fx.irpForward(v.S, v.iH, v.iF, v.t).toFixed(4)}</strong>; quoted ${v.F.toFixed(4)}.</p>` +
        (c.direction === 'none' ? `<p class="verdict">No arbitrage: both covered routes return the same.</p>`
          : `<p class="verdict">${c.direction === 'invest-foreign' ? 'Borrow USD, invest in GBP, sell GBP forward' : 'Borrow GBP, invest in USD, buy GBP forward'}. Profit <strong>${F().money(c.profit, 'USD')}</strong> before costs.</p>`));
    }
    el.addEventListener('click', e => {
      if (!e.target.closest('[data-w="parity"]')) return;
      const v = read(el, ['iH', 'iF']);
      el.querySelector('[data-k="F"]').value = fx.irpForward(v.S, v.iH, v.iF, v.t).toFixed(6);
      update();
    });
  });
  function bar(label, value, ccy, max) {
    const w = Math.max(4, Math.min(100, value / max * 100));
    return `<div class="w-bar"><span class="w-bar-l">${esc(label)}</span><span class="w-bar-track"><span style="width:${w.toFixed(1)}%"></span></span><span class="w-bar-v">${F().money(value, ccy)}</span></div>`;
  }

  // ---------- ppp ----------
  IFM.widgets.register('ppp', el => {
    wire(el, `<div class="w-title">Relative PPP: inflation gaps move the exchange rate</div><div class="w-grid">` +
      field('S', 'Spot (RM per USD)', 4.50, { step: 0.0001 }) + slider('iH', 'Malaysia inflation %', 4, 0, 15, 0.1) + slider('iF', 'US inflation %', 2, 0, 15, 0.1) + slider('n', 'Years', 1, 1, 5, 1) +
      `</div><div class="w-out"></div>`, () => {
      const v = read(el, ['iH', 'iF']); if (!ok(v)) return;
      let s = v.S; const path = [s];
      for (let k = 0; k < v.n; k++) { s = fx.pppExact(s, v.iH, v.iF); path.push(s); }
      const approx = fx.pppApprox(v.S, v.iH, v.iF, v.n);
      const lo = Math.min(...path), hi = Math.max(...path), span = hi - lo || 1;
      const pts = path.map((y, i) => `${20 + i * (260 / Math.max(1, v.n))},${150 - (y - lo) / span * 120}`).join(' ');
      out(el, `<svg viewBox="0 0 300 170" class="w-svg" role="img" aria-label="Expected spot path"><polyline points="${pts}" class="live" fill="none"/>${path.map((y, i) => `<circle cx="${20 + i * (260 / Math.max(1, v.n))}" cy="${150 - (y - lo) / span * 120}" r="4"/>`).join('')}</svg>` +
        `<p>Expected spot after ${v.n} year${v.n > 1 ? 's' : ''}: exact <strong>${F().rate(s, 'RM', 'USD')}</strong>, approximate ${F().rate(approx, 'RM', 'USD')}.</p>` +
        `<p class="verdict">${v.iH === v.iF ? 'Equal inflation: no change expected.' : v.iH > v.iF ? 'Malaysia has higher inflation, so the ringgit is expected to depreciate.' : 'The US has higher inflation, so the USD is expected to depreciate.'}</p>`);
    });
  });

  // ---------- fisher ----------
  IFM.widgets.register('fisher', el => {
    wire(el, `<div class="w-title">Fisher effect: real rate + expected inflation</div><div class="w-grid">` +
      slider('r', 'Real rate %', 3, 0, 8, 0.1) + slider('inf', 'Expected inflation %', 4, 0, 15, 0.1) + `</div><div class="w-out"></div>`, () => {
      const v = read(el, ['r', 'inf']); if (!ok(v)) return;
      const ex = fx.fisherExact(v.r, v.inf), ap = fx.fisherApprox(v.r, v.inf), max = Math.max(ex, 0.01);
      out(el, `<div class="w-stack"><span class="seg real" style="flex:${v.r / max}">real ${F().pc(v.r)}</span><span class="seg inf" style="flex:${v.inf / max}">inflation ${F().pc(v.inf)}</span><span class="seg cross" style="flex:${Math.max(0, (ex - ap) / max)}"></span></div>` +
        `<p>Approximate: <strong>${F().pc(ap)}</strong>. Exact: <strong>${F().pc(ex)}</strong>. The gap of ${F().num((ex - ap) * 100, 2)} pp is the r × π cross term.</p>`);
    });
  });

  // ---------- payoff ----------
  IFM.widgets.register('payoff', el => {
    wire(el, `<div class="w-title">Option payoff at expiry (per unit)</div><div class="w-grid">` +
      select('type', 'Option', [['call', 'Call'], ['put', 'Put']], 'call') + select('side', 'Position', [['buyer', 'Buyer (long)'], ['writer', 'Writer (short)']], 'buyer') +
      field('K', 'Strike (RM per USD)', 4.25, { step: 0.0001 }) + field('prem', 'Premium per unit', 0.05, { step: 0.001 }) + `</div><div class="w-out"></div>`, () => {
      const v = read(el); if (!ok(v) || v.K <= 0) return;
      const lo = v.K * 0.9, hi = v.K * 1.1, N = 60;
      const pts = [];
      for (let i = 0; i <= N; i++) { const s = lo + (hi - lo) * i / N; pts.push([s, fx.optionOutcome({ type: v.type, side: v.side, K: v.K, premium: v.prem, spot: s }).netPerUnit]); }
      const ys = pts.map(p => p[1]), ymin = Math.min(...ys, -v.prem * 1.5), ymax = Math.max(...ys, v.prem * 1.5);
      const X = s => 30 + (s - lo) / (hi - lo) * 260, Y = y => 140 - (y - ymin) / (ymax - ymin) * 120;
      const be = v.type === 'call' ? v.K + v.prem : v.K - v.prem;
      const capped = (v.side === 'buyer') ? `Max loss = premium ${v.prem.toFixed(3)}; gain ${v.type === 'call' ? 'unlimited as spot rises' : `up to ${(v.K - v.prem).toFixed(4)} if spot falls to zero`}.` : `Max gain = premium ${v.prem.toFixed(3)}; loss ${v.type === 'call' ? 'unlimited as spot rises' : `up to ${(v.K - v.prem).toFixed(4)}`}.`;
      out(el, `<svg viewBox="0 0 300 160" class="w-svg" role="img" aria-label="Payoff diagram"><line x1="30" x2="290" y1="${Y(0)}" y2="${Y(0)}" class="axis"/><line x1="${X(v.K)}" x2="${X(v.K)}" y1="15" y2="145" class="guide"/>` +
        `<polyline points="${pts.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ')}" class="live" fill="none"/>` +
        `<circle cx="${X(be)}" cy="${Y(0)}" r="4"/><text x="${X(v.K)}" y="156" text-anchor="middle">K ${v.K.toFixed(2)}</text><text x="${X(be)}" y="${Y(0) - 8}" text-anchor="middle">BE ${be.toFixed(4)}</text></svg>` +
        `<p>Break-even spot <strong>${be.toFixed(4)}</strong>. ${capped}</p>`);
    });
  });

  // ---------- importer ----------
  IFM.widgets.register('importer', el => {
    wire(el, `<div class="w-title">Importer: what will the USD payable cost in RM?</div><div class="w-grid">` +
      field('usd', 'Payable (USD)', 200000, { step: 1000 }) + field('spot', 'Spot today', 4.50, { step: 0.0001 }) +
      field('forecast', 'Forecast spot', 4.70, { step: 0.0001 }) + field('forward', 'Forward rate', 4.55, { step: 0.0001 }) + `</div><div class="w-out"></div>`, () => {
      const v = read(el); if (!ok(v)) return;
      const c = fx.importerCosts(v.usd, v), max = Math.max(c.spot, c.forecast, c.forward);
      out(el, `<div class="w-bars">${bar('At spot (benchmark only)', c.spot, 'RM', max)}${bar('Unhedged, at forecast', c.forecast, 'RM', max)}${bar('Forward (locked)', c.forward, 'RM', max)}</div>` +
        `<p class="verdict">${c.forward < c.forecast ? `The forward is expected to save <strong>${F().money(c.forecast - c.forward, 'RM')}</strong> and eliminates the transaction exposure.` : `The forecast is cheaper by <strong>${F().money(c.forward - c.forecast, 'RM')}</strong>, but it is only a forecast: staying unhedged keeps the risk.`}</p>`);
    });
  });

  // ---------- loan ----------
  IFM.widgets.register('loan', el => {
    wire(el, `<div class="w-title">RM loan vs USD (Eurocurrency) loan</div><div class="w-grid">` +
      field('P', 'Funding needed (USD)', 1000000, { step: 10000 }) + field('S0', 'Spot today (RM/USD)', 4.50, { step: 0.0001 }) +
      field('iH', 'RM borrowing rate', 4, { step: 0.01, suffix: '%' }) + field('iF', 'USD borrowing rate', 6, { step: 0.01, suffix: '%' }) +
      slider('Sf', 'Spot when you repay (RM/USD)', 4.70, 3.80, 5.20, 0.01) + `</div><div class="w-out"></div>`, () => {
      const v = read(el, ['iH', 'iF']); if (!ok(v)) return;
      const l = fx.loanCosts({ principalForeign: v.P, S0: v.S0, iHome: v.iH, iForeign: v.iF, Sfuture: v.Sf });
      const be = fx.breakEvenSpot(v.S0, v.iH, v.iF), max = Math.max(l.domesticRepayHome, l.foreignRepayHome);
      out(el, `<div class="w-bars">${bar('RM loan (certain)', l.domesticRepayHome, 'RM', max)}${bar(`USD loan at RM${v.Sf.toFixed(2)}`, l.foreignRepayHome, 'RM', max)}</div>` +
        `<p>Break-even spot: <strong>${F().rate(be, 'RM', 'USD')}</strong>. Above it the USD loan costs more; below it, less.</p>` +
        `<p class="verdict">${Math.abs(l.extraCost) < 1 ? 'Both loans cost the same.' : l.extraCost > 0 ? `RM loan is cheaper by <strong>${F().money(l.extraCost, 'RM')}</strong>.` : `USD loan is cheaper by <strong>${F().money(-l.extraCost, 'RM')}</strong>, but its RM cost is uncertain.`}</p>`);
    });
  });

  // ---------- bop-sorter ----------
  const BOP = [
    ['Malaysia exports RM10m of palm oil', 'current', 'credit'],
    ['A Malaysian firm imports machinery from Germany', 'current', 'debit'],
    ['A Japanese tourist spends RM5,000 in Kuala Lumpur', 'current', 'credit'],
    ['Dividends paid to foreign shareholders of a Malaysian company', 'current', 'debit'],
    ['A Malaysian investor buys shares in a US company', 'financial', 'debit'],
    ['A foreign company buys 60% of a Malaysian manufacturer (FDI)', 'financial', 'credit'],
    ['A Malaysian firm sells a broadcasting licence to a foreign firm', 'capital', 'credit'],
    ['BNM sells USD from its reserves to support the ringgit', 'reserves', 'credit'],
  ];
  IFM.widgets.register('bop-sorter', el => {
    const accs = [['', 'Account…'], ['current', 'Current'], ['capital', 'Capital'], ['financial', 'Financial'], ['reserves', 'Official reserves']];
    const sides = [['', 'Entry…'], ['credit', 'Credit (+)'], ['debit', 'Debit (−)']];
    el.innerHTML = `<div class="w-title">Sort each transaction into its BOP account and side (from Malaysia's view)</div>` +
      BOP.map(([t], i) => `<div class="bop-row" data-row="${i}"><span class="bop-t">${esc(t)}</span>` +
        `<select data-f="acc" aria-label="Account for: ${esc(t)}">${accs.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select>` +
        `<select data-f="side" aria-label="Credit or debit for: ${esc(t)}">${sides.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select><span class="bop-mark" aria-live="polite"></span></div>`).join('') +
      `<button type="button" class="primary" data-w="check">Check</button> <span class="bop-score"></span>`;
    el.addEventListener('click', e => {
      if (!e.target.closest('[data-w="check"]')) return;
      let n = 0;
      el.querySelectorAll('[data-row]').forEach(row => {
        const [, acc, side] = BOP[+row.dataset.row];
        const good = row.querySelector('[data-f="acc"]').value === acc && row.querySelector('[data-f="side"]').value === side;
        if (good) n++;
        row.className = 'bop-row ' + (good ? 'correct' : 'wrong');
        row.querySelector('.bop-mark').textContent = good ? '✓' : `✗ ${acc}, ${side}`;
      });
      el.querySelector('.bop-score').textContent = `${n} / ${BOP.length} correct`;
    });
  });

  // ---------- mount ----------
  IFM.onPage(sec => {
    sec.querySelectorAll('figure.widget[data-widget]').forEach(el => {
      if (el.dataset.mounted) return;
      const m = registry[el.dataset.widget];
      if (!m) { el.innerHTML = `<p class="muted">Unknown widget “${esc(el.dataset.widget)}”.</p>`; return; }
      el.dataset.mounted = '1';
      m(el);
    });
  });
})();
