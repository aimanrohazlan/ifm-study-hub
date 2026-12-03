/* Drill generators. Pure: (id, seed) -> scenario, steps with answers, worked solution.
   Each step's calc(p, a) may use earlier answers a[key]; recompute() feeds a student's rounded answers
   through the same calcs, so later steps stay correct for a student who rounds as they go.
   All maths goes through fx. Percent steps are in percent units (7.12 = 7.12%). */
(function () {
  const isNode = typeof module !== 'undefined' && module.exports;
  const fx = isNode ? require('./fx.js') : globalThis.IFM.fx;

  // ---------- formatting ----------
  function num(x, dp) {
    const neg = x < 0 && Number(Math.abs(x).toFixed(dp)) !== 0;
    const [i, f] = Math.abs(x).toFixed(dp).split('.');
    return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
  }
  const money = (x, ccy) => (x < 0 ? '−' : '') + ccy + num(Math.abs(x), 2);
  const rate = (x, home, foreign) => `${home}${x.toFixed(4)}/${foreign}`;
  /** A rate as a clean decimal for working lines (0.0469, never 0.046900000000000004). */
  const dec = x => String(Number(Number(x).toFixed(6)));
  const pc = (dec, dp = 2) => num(dec * 100, dp) + '%';
  const pcIn = (pct) => num(pct, 2) + '%';
  const termLabel = t => (t === 1 ? '1-year' : t === 0.5 ? '6-month' : '3-month');
  const tNote = t => (t === 1 ? '' : ` (rates are per annum, so use $i \\times ${t}$ for the ${termLabel(t)} term)`);
  const working = (lines, verdict) =>
    `<ol class="working">${lines.map(l => `<li>${l}</li>`).join('')}</ol>` + (verdict ? `<p class="verdict">${verdict}</p>` : '');

  // ---------- registry ----------
  const defs = {}, list = [];
  function def(d) { defs[d.id] = d; list.push({ id: d.id, title: d.title, chapter: d.chapter, focus: d.focus, ...(d.beyond ? { beyond: d.beyond } : {}) }); }

  /** Draw inputs until accept(p) holds (bounded). */
  function draw(R, build, accept) {
    for (let k = 0; k < 200; k++) { const p = build(R); if (!accept || accept(p)) return p; }
    throw new Error('drill generator could not satisfy its guard');
  }
  const pctRate = (R, lo, hi) => R.range(lo, hi, 2) / 100; // e.g. 4.25% -> 0.0425
  const myrUsd = R => R.range(4.10, 4.80, 4);

  // ---------- D1 quote reading ----------
  def({
    id: 'd1', title: 'Reading a quote and % change', chapter: 3, focus: [],
    inputs: R => {
      const old = R.range(1.05, 1.25, 4);
      const d = R.range(0.5, 4, 2) / 100 * (R.next() < 0.5 ? -1 : 1);
      return { old, now: Number((old * (1 + d)).toFixed(4)), eur: R.int(10, 200) * 50 };
    },
    steps: p => [
      { key: 'recip', label: 'Indirect quote: EUR per USD at today\'s rate', kind: 'rate', unit: 'EUR/USD',
        hint: 'The indirect quote is the reciprocal: 1 ÷ (USD per EUR).', calc: p => fx.reciprocal(p.now) },
      { key: 'cost', label: `USD needed to buy EUR${num(p.eur, 0)}`, kind: 'money', unit: 'USD',
        hint: 'EUR amount × USD per EUR.', calc: p => p.eur * p.now },
      { key: 'chg', label: '% change in the value of the EUR against the USD', kind: 'pct', unit: '%',
        hint: '(new − old) ÷ old × 100, with the OLD rate as the denominator.', calc: p => fx.pctChange(p.old, p.now) * 100 },
      { key: 'dir', label: 'So the EUR has…', kind: 'choice', hint: 'More USD per EUR means the EUR buys more.',
        choices: [{ key: 'app', label: 'Appreciated against the USD' }, { key: 'dep', label: 'Depreciated against the USD' }],
        calc: p => (p.now > p.old ? 'app' : 'dep') },
    ],
    scenario: p => `<p>A US company must pay a German supplier <strong>EUR${num(p.eur, 0)}</strong>. Last month the quote was EUR/USD = <strong>${p.old.toFixed(4)}</strong>. Today it is EUR/USD = <strong>${p.now.toFixed(4)}</strong> (USD per 1 EUR).</p>`,
    working: (p, a) => working([
      `Indirect quote $= 1 \\div ${p.now.toFixed(4)} = ${a.recip.toFixed(4)}$ EUR per USD.`,
      `USD needed $= ${num(p.eur, 0)} \\times ${p.now.toFixed(4)} = $ <strong>${money(a.cost, 'USD')}</strong>.`,
      `% change $= \\dfrac{${p.now.toFixed(4)} - ${p.old.toFixed(4)}}{${p.old.toFixed(4)}} \\times 100 = $ <strong>${pcIn(a.chg)}</strong>.`,
    ], `The EUR has <strong>${a.dir === 'app' ? 'appreciated' : 'depreciated'}</strong> against the USD, so the US firm's USD cost of the payment ${a.dir === 'app' ? 'rises' : 'falls'}.`),
  });

  // ---------- D2 bid-ask ----------
  def({
    id: 'd2', title: 'Bid–ask: which rate do you get?', chapter: 3, focus: [],
    inputs: R => {
      const mid = myrUsd(R), spread = R.range(0.008, 0.02, 4);
      const bid = Number((mid - spread / 2).toFixed(4));
      return { bid, ask: Number((bid + spread).toFixed(4)), buy: R.int(10, 200) * 1000, sell: R.int(10, 200) * 1000 };
    },
    steps: p => [
      { key: 'which', label: `You want to BUY USD${num(p.buy, 0)} from the bank. Which rate applies?`, kind: 'choice',
        hint: 'Think from the bank\'s side: the bank SELLS to you at its ask.',
        choices: [{ key: 'bid', label: `Bid (RM${p.bid.toFixed(4)})` }, { key: 'ask', label: `Ask (RM${p.ask.toFixed(4)})` }], calc: () => 'ask' },
      { key: 'pay', label: `RM you pay for USD${num(p.buy, 0)}`, kind: 'money', unit: 'RM', hint: 'USD amount × ask.', calc: p => p.buy * p.ask },
      { key: 'get', label: `RM you receive for selling USD${num(p.sell, 0)}`, kind: 'money', unit: 'RM', hint: 'USD amount × bid.', calc: p => p.sell * p.bid },
      { key: 'spr', label: 'Bid–ask spread as a % of the ask', kind: 'pct', unit: '%', hint: '(ask − bid) ÷ ask × 100.', calc: p => (p.ask - p.bid) / p.ask * 100 },
    ],
    scenario: p => `<p>A Malaysian bank quotes USD/MYR <strong>${p.bid.toFixed(4)} – ${p.ask.toFixed(4)}</strong> (RM per USD, bid – ask).</p>`,
    working: (p, a) => working([
      `Buying USD from the bank: the bank sells at its <strong>ask</strong>, RM${p.ask.toFixed(4)}.`,
      `Pay $= ${num(p.buy, 0)} \\times ${p.ask.toFixed(4)} = $ <strong>${money(a.pay, 'RM')}</strong>.`,
      `Selling USD to the bank: the bank buys at its <strong>bid</strong>. Receive $= ${num(p.sell, 0)} \\times ${p.bid.toFixed(4)} = $ <strong>${money(a.get, 'RM')}</strong>.`,
      `Spread $= \\dfrac{${p.ask.toFixed(4)} - ${p.bid.toFixed(4)}}{${p.ask.toFixed(4)}} \\times 100 = $ <strong>${pcIn(a.spr)}</strong>.`,
    ], 'The customer always gets the rate that is worse for them: buy at the ask, sell at the bid.'),
  });

  // ---------- D3 cross rate ----------
  const CROSS = [{ c: 'GBP', lo: 1.20, hi: 1.40 }, { c: 'EUR', lo: 1.05, hi: 1.20 }, { c: 'AUD', lo: 0.62, hi: 0.72 }, { c: 'SGD', lo: 0.72, hi: 0.79 }];
  def({
    id: 'd3', title: 'Cross rates', chapter: 3, focus: [],
    inputs: R => { const x = R.pick(CROSS); return { c: x.c, xUsd: R.range(x.lo, x.hi, 4), usdMyr: myrUsd(R), amt: R.int(10, 1000) * 50 }; },
    steps: p => [
      { key: 'cross', label: `${p.c}/MYR cross rate (RM per ${p.c})`, kind: 'rate', unit: `RM/${p.c}`,
        hint: `(USD per ${p.c}) × (RM per USD): the USD cancels.`, calc: p => fx.crossRate(p.xUsd * p.usdMyr, 1) },
      { key: 'rm', label: `RM value of ${p.c}${num(p.amt, 0)}`, kind: 'money', unit: 'RM', hint: 'Amount × cross rate.', calc: (p, a) => p.amt * a.cross },
    ],
    scenario: p => `<p>USD/MYR = <strong>${p.usdMyr.toFixed(4)}</strong> (RM per USD) and ${p.c}/USD = <strong>${p.xUsd.toFixed(4)}</strong> (USD per ${p.c}).</p>`,
    working: (p, a) => working([
      `$1\\ ${p.c} = ${p.xUsd.toFixed(4)}\\ \\text{USD} \\times ${p.usdMyr.toFixed(4)}\\ \\text{RM/USD} = $ <strong>${rate(a.cross, 'RM', p.c)}</strong>.`,
      `${p.c}${num(p.amt, 0)} $\\times ${a.cross.toFixed(4)} = $ <strong>${money(a.rm, 'RM')}</strong>.`,
    ], 'Write the units on every line so the common currency visibly cancels.'),
  });

  // ---------- D4 triangular arbitrage ----------
  const TRI = [{ c: 'MYR', lo: 4.10, hi: 4.80 }, { c: 'SGD', lo: 1.30, hi: 1.40 }, { c: 'AUD', lo: 1.40, hi: 1.60 }, { c: 'EUR', lo: 0.85, hi: 0.95 }, { c: 'CAD', lo: 1.30, hi: 1.40 }];
  function triQuotes(p) {
    return [{ base: 'USD', quote: p.A, rate: p.a }, { base: 'USD', quote: p.B, rate: p.b }, { base: p.A, quote: p.B, rate: p.ab }];
  }
  function triConvert(p, amt, from, to) {
    for (const q of triQuotes(p)) {
      if (q.base === from && q.quote === to) return amt * q.rate;
      if (q.base === to && q.quote === from) return amt / q.rate;
    }
  }
  def({
    id: 'd4', title: 'Triangular arbitrage', chapter: 3, focus: [],
    inputs: R => draw(R, R => {
      const i = R.int(0, TRI.length - 1); let j = R.int(0, TRI.length - 2); if (j >= i) j++;
      const A = TRI[i], B = TRI[j], a = R.range(A.lo, A.hi, 4), b = R.range(B.lo, B.hi, 4);
      const d = R.range(0.3, 2, 2) / 100 * (R.next() < 0.5 ? -1 : 1);
      const p = { A: A.c, B: B.c, a, b, ab: Number((b / a * (1 + d)).toFixed(4)), amount: 1000000 };
      p.tri = fx.triangular(triQuotes(p), 'USD', p.amount);
      return p;
    }, p => p.tri.profit >= 0.0005 * p.amount),
    steps: p => {
      const [, X, Y] = p.tri.route;
      return [
        { key: 'implied', label: `Implied ${p.A}/${p.B} cross rate (${p.B} per ${p.A}) from the two USD quotes`, kind: 'rate', unit: `${p.B}/${p.A}`,
          hint: `(${p.B} per USD) ÷ (${p.A} per USD).`, calc: p => p.tri.impliedCross },
        { key: 'route', label: 'Which loop makes money?', kind: 'choice', hint: 'Buy the currency where it is undervalued and sell it where it is overvalued: compare the quoted cross rate with the implied cross rate.',
          choices: [{ key: p.A + p.B, label: `USD → ${p.A} → ${p.B} → USD` }, { key: p.B + p.A, label: `USD → ${p.B} → ${p.A} → USD` }],
          calc: () => X + Y },
        { key: 'leg1', label: `Leg 1: USD${num(p.amount, 0)} → ${X}`, kind: 'money', tol: 1, unit: X, hint: `Use the USD/${X} quote.`, calc: p => triConvert(p, p.amount, 'USD', X) },
        { key: 'leg2', label: `Leg 2: ${X} → ${Y}`, kind: 'money', tol: 1, unit: Y, hint: `Use the ${p.A}/${p.B} quote; multiply or divide so the units cancel.`, calc: (p, a) => triConvert(p, a.leg1, X, Y) },
        { key: 'leg3', label: `Leg 3: ${Y} → USD`, kind: 'money', tol: 1, unit: 'USD', hint: `Use the USD/${Y} quote.`, calc: (p, a) => triConvert(p, a.leg2, Y, 'USD') },
        { key: 'profit', label: 'Arbitrage profit', kind: 'money', unit: 'USD', hint: 'Final USD − starting USD.', calc: (p, a) => a.leg3 - p.amount },
      ];
    },
    scenario: p => `<p>You have <strong>USD${num(p.amount, 0)}</strong>. Banks quote:</p><ul><li>USD/${p.A} = <strong>${p.a.toFixed(4)}</strong> (${p.A} per USD)</li><li>USD/${p.B} = <strong>${p.b.toFixed(4)}</strong> (${p.B} per USD)</li><li>${p.A}/${p.B} = <strong>${p.ab.toFixed(4)}</strong> (${p.B} per ${p.A})</li></ul>`,
    working: (p, a) => {
      const [, X, Y] = p.tri.route;
      return working([
        `Implied cross $= ${p.b.toFixed(4)} \\div ${p.a.toFixed(4)} = ${a.implied.toFixed(4)}$ ${p.B} per ${p.A}; quoted ${p.ab.toFixed(4)}. ${p.ab > a.implied ? `${p.A} is overvalued in the cross market, so sell ${p.A} there.` : `${p.A} is undervalued in the cross market, so buy ${p.A} there.`}`,
        `USD${num(p.amount, 0)} → <strong>${money(a.leg1, X)}</strong>`,
        `${X} → <strong>${money(a.leg2, Y)}</strong>`,
        `${Y} → <strong>${money(a.leg3, 'USD')}</strong>`,
        `Profit $= ${num(a.leg3, 2)} - ${num(p.amount, 0)} = $ <strong>${money(a.profit, 'USD')}</strong>`,
      ], `Route USD → ${X} → ${Y} → USD. Arbitrage like this pushes the quoted cross back towards ${a.implied.toFixed(4)}.`);
    },
  });

  // ---------- D5 IRP forward ----------
  def({
    id: 'd5', title: 'IRP forward rate', chapter: 4, focus: [1, 2],
    inputs: R => draw(R, R => ({ S: myrUsd(R), iH: pctRate(R, 1, 6), iF: pctRate(R, 1, 6), t: R.pick([1, 1, 0.5, 0.25]) }), p => Math.abs(p.iH - p.iF) >= 0.005),
    steps: p => [
      { key: 'F', label: `${termLabel(p.t)} forward rate under IRP`, kind: 'rate', unit: 'RM/USD',
        hint: 'F = S × (1 + i_MY·t) ÷ (1 + i_US·t).', calc: p => fx.irpForward(p.S, p.iH, p.iF, p.t) },
      { key: 'prem', label: 'Forward premium (+) or discount (−) on the USD, %', kind: 'pct', unit: '%',
        hint: '(F − S) ÷ S × 100.', calc: (p, a) => fx.forwardPremium(a.F, p.S) * 100 },
      { key: 'pd', label: 'The USD trades at a forward…', kind: 'choice', hint: 'The higher-interest currency trades at a forward discount.',
        choices: [{ key: 'premium', label: 'Premium' }, { key: 'discount', label: 'Discount' }], calc: p => (p.iH > p.iF ? 'premium' : 'discount') },
    ],
    scenario: p => `<p>Spot is <strong>${rate(p.S, 'RM', 'USD')}</strong>. The Malaysian interest rate is <strong>${pc(p.iH)}</strong> p.a. and the US rate is <strong>${pc(p.iF)}</strong> p.a. Find the ${termLabel(p.t)} forward rate${tNote(p.t)}.</p>`,
    working: (p, a) => working([
      `$F = ${p.S.toFixed(4)} \\times \\dfrac{1 + ${dec(p.iH)}${p.t === 1 ? '' : ' \\times ' + p.t}}{1 + ${dec(p.iF)}${p.t === 1 ? '' : ' \\times ' + p.t}} = $ <strong>${rate(a.F, 'RM', 'USD')}</strong>`,
      `Premium $= \\dfrac{${a.F.toFixed(4)} - ${p.S.toFixed(4)}}{${p.S.toFixed(4)}} \\times 100 = $ <strong>${pcIn(a.prem)}</strong>`,
    ], `The USD trades at a forward <strong>${a.pd}</strong> because its interest rate is ${p.iF > p.iH ? 'higher' : 'lower'}: the forward premium/discount adjusts for the interest differential, so no riskless covered profit exists.`),
  });

  // ---------- D6 covered interest arbitrage ----------
  const CIA = [{ c: 'GBP', lo: 1.20, hi: 1.40 }, { c: 'CAD', lo: 0.70, hi: 0.80 }, { c: 'NZD', lo: 0.55, hi: 0.65 }, { c: 'AUD', lo: 0.62, hi: 0.72 }];
  def({
    id: 'd6', title: 'Covered interest arbitrage', chapter: 4, focus: [3],
    inputs: R => draw(R, R => {
      const x = R.pick(CIA), S = R.range(x.lo, x.hi, 4), iH = pctRate(R, 1, 8), iF = pctRate(R, 1, 8), t = R.pick([1, 1, 0.5, 0.25]);
      const d = R.range(0.4, 2, 2) / 100 * (R.next() < 0.5 ? -1 : 1);
      const p = { c: x.c, S, iH, iF, t, F: Number((fx.irpForward(S, iH, iF, t) * (1 + d)).toFixed(4)), amount: 1000000 };
      p.res = fx.cia({ S: p.S, F: p.F, iHome: iH, iForeign: iF, amountHome: p.amount, t });
      return p;
    }, p => p.res.profit >= 0.0005 * p.amount && p.res.direction !== 'none'),
    steps: p => [
      { key: 'home', label: `Invest USD${num(p.amount, 0)} in the US: value at maturity`, kind: 'money', tol: 1, unit: 'USD', hint: 'Amount × (1 + i_US·t).', calc: p => p.amount * (1 + p.iH * p.t) },
      { key: 'fc', label: `Convert USD${num(p.amount, 0)} to ${p.c} at spot`, kind: 'money', tol: 1, unit: p.c, hint: `Amount ÷ (USD per ${p.c}).`, calc: p => p.amount / p.S },
      { key: 'fcm', label: `${p.c} deposit at maturity`, kind: 'money', tol: 1, unit: p.c, hint: `${p.c} × (1 + i_${p.c}·t).`, calc: (p, a) => a.fc * (1 + p.iF * p.t) },
      { key: 'back', label: 'Convert back at the forward rate', kind: 'money', tol: 1, unit: 'USD', hint: `${p.c} × forward (USD per ${p.c}).`, calc: (p, a) => a.fcm * p.F },
      { key: 'dir', label: 'So the arbitrageur should…', kind: 'choice', hint: 'Borrow in the currency whose covered route earns less; invest in the one that earns more.',
        choices: [{ key: 'foreign', label: `Borrow USD, invest in ${p.c} (covered)` }, { key: 'home', label: `Borrow ${p.c}, invest in USD (covered)` }],
        calc: p => (p.res.direction === 'invest-foreign' ? 'foreign' : 'home') },
      { key: 'profit', label: 'Covered arbitrage profit per USD1,000,000', kind: 'money', unit: 'USD', hint: 'Difference between the two covered routes.', calc: (p, a) => Math.abs(a.back - a.home) },
    ],
    scenario: p => `<p>A US investor sees: spot <strong>${rate(p.S, 'USD', p.c)}</strong>, ${termLabel(p.t)} forward <strong>${rate(p.F, 'USD', p.c)}</strong>, US interest <strong>${pc(p.iH)}</strong> p.a., ${p.c} interest <strong>${pc(p.iF)}</strong> p.a.${tNote(p.t)}. The investor can borrow or invest USD${num(p.amount, 0)} (or the ${p.c} equivalent).</p>`,
    working: (p, a) => working([
      `US route: $${num(p.amount, 0)} \\times (1 + ${dec(p.iH)}${p.t === 1 ? '' : ' \\times ' + p.t}) = $ <strong>${money(a.home, 'USD')}</strong>`,
      `${num(p.amount, 0)} $\\div ${p.S.toFixed(4)} = $ <strong>${money(a.fc, p.c)}</strong>`,
      `$\\times (1 + ${dec(p.iF)}${p.t === 1 ? '' : ' \\times ' + p.t}) = $ <strong>${money(a.fcm, p.c)}</strong>`,
      `$\\times ${p.F.toFixed(4)} = $ <strong>${money(a.back, 'USD')}</strong> (covered ${p.c} route)`,
      `Difference $= $ <strong>${money(a.profit, 'USD')}</strong>`,
    ], a.dir === 'foreign'
      ? `The covered ${p.c} route earns more: <strong>borrow USD at ${pc(p.iH)}, convert to ${p.c}, invest at ${pc(p.iF)}, sell the ${p.c} forward</strong>. Repay the USD loan and keep ${money(a.profit, 'USD')}.`
      : `The US route earns more: <strong>borrow ${p.c}, convert to USD, invest at ${pc(p.iH)}, buy the ${p.c} forward</strong> to repay the ${p.c} loan; keep ${money(a.profit, 'USD')}.`),
  });

  // ---------- D7 relative PPP ----------
  def({
    id: 'd7', title: 'Relative PPP', chapter: 4, focus: [4, 5, 6],
    inputs: R => draw(R, R => {
      const S = myrUsd(R), iH = pctRate(R, 1, 8), iF = pctRate(R, 1, 5);
      const exact = fx.pppExact(S, iH, iF);
      const off = R.next() < 0.5 ? R.range(-0.15, 0.15, 2) : R.range(1, 4, 2) * (R.next() < 0.5 ? -1 : 1);
      return { S, iH, iF, actual: Number((exact * (1 + off / 100)).toFixed(4)) };
    }, p => Math.abs(p.iH - p.iF) >= 0.005),
    steps: p => [
      { key: 'approx', label: 'Expected spot in one year, approximate PPP', kind: 'rate', unit: 'RM/USD', hint: 'S × (1 + π_MY − π_US).', calc: p => fx.pppApprox(p.S, p.iH, p.iF) },
      { key: 'exact', label: 'Expected spot in one year, exact PPP', kind: 'rate', unit: 'RM/USD', hint: 'S × (1 + π_MY) ÷ (1 + π_US).', calc: p => fx.pppExact(p.S, p.iH, p.iF) },
      { key: 'chg', label: 'Expected % change in the USD (exact)', kind: 'pct', unit: '%', hint: '(expected − S) ÷ S × 100.', calc: (p, a) => fx.pctChange(p.S, a.exact) * 100 },
      { key: 'holds', label: `A year later the actual rate is ${rate(p.actual, 'RM', 'USD')}. Does PPP hold?`, kind: 'choice',
        hint: 'Within about ±0.5% of the PPP rate counts as holding.',
        choices: [{ key: 'holds', label: 'Roughly yes' }, { key: 'weaker', label: 'No: the ringgit is weaker than PPP predicts' }, { key: 'stronger', label: 'No: the ringgit is stronger than PPP predicts' }],
        calc: (p) => { const e = fx.pppExact(p.S, p.iH, p.iF); const g = (p.actual - e) / e; return Math.abs(g) <= 0.005 ? 'holds' : g > 0 ? 'weaker' : 'stronger'; } },
    ],
    scenario: p => `<p>Spot is <strong>${rate(p.S, 'RM', 'USD')}</strong>. Expected inflation is <strong>${pc(p.iH)}</strong> in Malaysia and <strong>${pc(p.iF)}</strong> in the US.</p>`,
    working: (p, a) => working([
      `Approx: $${p.S.toFixed(4)} \\times (1 + ${dec(p.iH)} - ${dec(p.iF)}) = $ <strong>${rate(a.approx, 'RM', 'USD')}</strong>`,
      `Exact: $${p.S.toFixed(4)} \\times \\dfrac{1 + ${dec(p.iH)}}{1 + ${dec(p.iF)}} = $ <strong>${rate(a.exact, 'RM', 'USD')}</strong>`,
      `Change $= $ <strong>${pcIn(a.chg)}</strong>: the ${p.iH > p.iF ? 'ringgit (higher inflation) is expected to depreciate' : 'USD (higher inflation) is expected to depreciate'}.`,
    ], a.holds === 'holds' ? `Actual ${p.actual.toFixed(4)} is close to ${a.exact.toFixed(4)}: PPP roughly holds.`
      : `Actual ${p.actual.toFixed(4)} vs PPP ${a.exact.toFixed(4)}: PPP does not hold. Possible reasons: capital flows and interest rates, trade barriers and transport costs, non-traded goods, government intervention, different consumption baskets.`),
  });

  // ---------- D8 Big Mac ----------
  def({
    id: 'd8', title: 'Big Mac index (absolute PPP)', beyond: 'past papers', chapter: 4, focus: [],
    inputs: R => draw(R, R => ({ pMY: R.range(11, 16, 2), pUS: R.range(4.5, 6, 2), S: myrUsd(R) }),
      p => Math.abs(p.pMY / p.pUS - p.S) / p.S >= 0.02),
    steps: p => [
      { key: 'ppp', label: 'Implied PPP exchange rate', kind: 'rate', unit: 'RM/USD', hint: 'Price in RM ÷ price in USD.', calc: p => p.pMY / p.pUS },
      { key: 'val', label: 'Over (+) / under (−) valuation of the ringgit, %', kind: 'pct', unit: '%', hint: '(PPP rate − market rate) ÷ market rate × 100.', calc: (p, a) => fx.bigMacValuation(a.ppp, p.S) * 100 },
      { key: 'uo', label: 'The ringgit is…', kind: 'choice', hint: 'If the Big Mac costs less in Malaysia after conversion at the market rate, the ringgit is undervalued.',
        choices: [{ key: 'under', label: 'Undervalued against the USD' }, { key: 'over', label: 'Overvalued against the USD' }], calc: p => (p.pMY / p.pUS < p.S ? 'under' : 'over') },
    ],
    scenario: p => `<p>A Big Mac costs <strong>RM${p.pMY.toFixed(2)}</strong> in Malaysia and <strong>USD${p.pUS.toFixed(2)}</strong> in the US. The market rate is <strong>${rate(p.S, 'RM', 'USD')}</strong>.</p>`,
    working: (p, a) => working([
      `PPP rate $= ${p.pMY.toFixed(2)} \\div ${p.pUS.toFixed(2)} = $ <strong>${rate(a.ppp, 'RM', 'USD')}</strong>`,
      `$\\dfrac{${a.ppp.toFixed(4)} - ${p.S.toFixed(4)}}{${p.S.toFixed(4)}} \\times 100 = $ <strong>${pcIn(a.val)}</strong>`,
    ], `The ringgit is <strong>${a.uo === 'under' ? 'undervalued' : 'overvalued'}</strong> by about ${num(Math.abs(a.val), 2)}% against the USD.`),
  });

  // ---------- D9 Fisher ----------
  def({
    id: 'd9', title: 'Fisher effect: approximate vs exact', chapter: 4, focus: [7, 8],
    inputs: R => draw(R, R => ({ r: pctRate(R, 0.5, 4), inf: pctRate(R, 1, 6), i2: pctRate(R, 3, 10), inf2: pctRate(R, 1, 6) }), p => p.i2 > p.inf2 + 0.005 && p.r * p.inf >= 0.0002), // r×π ≥ 0.02pp, or exact and approx are indistinguishable
    steps: p => [
      { key: 'approx', label: 'Approximate nominal rate', kind: 'pct', unit: '%', hint: 'i ≈ r + π.', calc: p => fx.fisherApprox(p.r, p.inf) * 100 },
      { key: 'exact', label: 'Exact nominal rate', kind: 'pct', unit: '%', hint: 'i = (1 + r)(1 + π) − 1.', calc: p => fx.fisherExact(p.r, p.inf) * 100 },
      { key: 'diff', label: 'Exact − approximate (percentage points)', kind: 'pct', unit: 'pp', hint: 'The cross term r × π.', calc: (p, a) => a.exact - a.approx },
      { key: 'real', label: `Another country: nominal ${pc(p.i2)}, expected inflation ${pc(p.inf2)}. Exact real rate?`, kind: 'pct', unit: '%', hint: 'r = (1 + i) ÷ (1 + π) − 1.', calc: p => fx.realRate(p.i2, p.inf2) * 100 },
    ],
    scenario: p => `<p>Investors require a real return of <strong>${pc(p.r)}</strong> and expect Malaysian inflation of <strong>${pc(p.inf)}</strong>.</p>`,
    working: (p, a) => working([
      `Approx: $${pc(p.r).replace('%', '\\%')} + ${pc(p.inf).replace('%', '\\%')} = $ <strong>${pcIn(a.approx)}</strong>`,
      `Exact: $(1 + ${dec(p.r)})(1 + ${dec(p.inf)}) - 1 = $ <strong>${pcIn(a.exact)}</strong>`,
      `Difference $= $ <strong>${num(a.diff, 2)} pp</strong> (the $r \\times \\pi$ term)`,
      `Real: $\\dfrac{1 + ${dec(p.i2)}}{1 + ${dec(p.inf2)}} - 1 = $ <strong>${pcIn(a.real)}</strong>`,
    ], 'Use the exact form when the question says "exact" or when rates are large; state which one you used.'),
  });

  // ---------- D10 IFE ----------
  def({
    id: 'd10', title: 'International Fisher effect', chapter: 4, focus: [9],
    inputs: R => draw(R, R => ({ S: myrUsd(R), iH: pctRate(R, 1, 8), iF: pctRate(R, 1, 8) }), p => Math.abs(p.iH - p.iF) >= 0.005),
    steps: p => [
      { key: 'chg', label: 'Expected % change in the USD against the RM', kind: 'pct', unit: '%', hint: '(1 + i_MY) ÷ (1 + i_US) − 1.', calc: p => fx.ifeChange(p.iH, p.iF) * 100 },
      { key: 'exp', label: 'Expected spot in one year', kind: 'rate', unit: 'RM/USD', hint: 'S × (1 + expected change).', calc: (p, a) => p.S * (1 + a.chg / 100) },
      { key: 'dir', label: 'The USD is expected to…', kind: 'choice', hint: 'Under the IFE the higher-interest currency depreciates.',
        choices: [{ key: 'app', label: 'Appreciate against the RM' }, { key: 'dep', label: 'Depreciate against the RM' }], calc: p => (p.iH > p.iF ? 'app' : 'dep') },
    ],
    scenario: p => `<p>Spot is <strong>${rate(p.S, 'RM', 'USD')}</strong>. One-year interest rates: Malaysia <strong>${pc(p.iH)}</strong>, US <strong>${pc(p.iF)}</strong>.</p>`,
    working: (p, a) => working([
      `$\\dfrac{1 + ${dec(p.iH)}}{1 + ${dec(p.iF)}} - 1 = $ <strong>${pcIn(a.chg)}</strong>`,
      `$${p.S.toFixed(4)} \\times (1 ${a.chg < 0 ? '-' : '+'} ${num(Math.abs(a.chg) / 100, 4)}) = $ <strong>${rate(a.exp, 'RM', 'USD')}</strong>`,
    ], `The IFE says interest gaps reflect expected inflation gaps, so the higher-interest currency (${p.iH > p.iF ? 'RM' : 'USD'}) is expected to weaken; the USD is expected to <strong>${a.dir === 'app' ? 'appreciate' : 'depreciate'}</strong>.`),
  });

  // ---------- D11 importer ----------
  def({
    id: 'd11', title: 'Importer: spot vs forecast vs forward', chapter: 6, focus: [10, 11, 12],
    inputs: R => draw(R, R => {
      const spot = myrUsd(R);
      return { usd: R.int(5, 100) * 10000, spot, forecast: Number((spot * (1 + R.range(-3, 6, 2) / 100)).toFixed(4)), forward: Number((spot * (1 + R.range(-2, 3, 2) / 100)).toFixed(4)) };
    }, p => Math.abs(p.forecast - p.forward) >= 0.01),
    steps: p => [
      { key: 'spot', label: 'RM cost at today\'s spot (budget benchmark)', kind: 'money', unit: 'RM', hint: 'USD × spot.', calc: p => p.usd * p.spot },
      { key: 'fc', label: 'RM cost if unhedged, at the forecast spot', kind: 'money', unit: 'RM', hint: 'USD × forecast.', calc: p => p.usd * p.forecast },
      { key: 'fw', label: 'RM cost with a forward contract', kind: 'money', unit: 'RM', hint: 'USD × forward rate.', calc: p => p.usd * p.forward },
      { key: 'best', label: 'On these numbers the importer should…', kind: 'choice', hint: 'Compare the forward cost with the expected unhedged cost.',
        choices: [{ key: 'forward', label: 'Hedge with the forward' }, { key: 'unhedged', label: 'Stay unhedged' }], calc: p => (p.forward < p.forecast ? 'forward' : 'unhedged') },
      { key: 'gap', label: 'RM difference between the forecast and forward costs', kind: 'money', unit: 'RM', hint: '|forecast cost − forward cost|.', calc: (p, a) => Math.abs(a.fc - a.fw) },
    ],
    scenario: p => `<p>A Malaysian importer must pay <strong>USD${num(p.usd, 0)}</strong> in 3 months. Spot today: <strong>${rate(p.spot, 'RM', 'USD')}</strong>. The finance team forecasts <strong>${rate(p.forecast, 'RM', 'USD')}</strong> in 3 months. A bank offers a 3-month forward at <strong>${rate(p.forward, 'RM', 'USD')}</strong>.</p>`,
    working: (p, a) => working([
      `Spot: $${num(p.usd, 0)} \\times ${p.spot.toFixed(4)} = $ <strong>${money(a.spot, 'RM')}</strong> (benchmark only, not available in 3 months)`,
      `Forecast: $\\times ${p.forecast.toFixed(4)} = $ <strong>${money(a.fc, 'RM')}</strong> (uncertain)`,
      `Forward: $\\times ${p.forward.toFixed(4)} = $ <strong>${money(a.fw, 'RM')}</strong> (locked in)`,
    ], a.best === 'forward'
      ? `The forward is expected to save ${money(a.gap, 'RM')} and eliminates the transaction exposure. Limitations: it is a binding obligation, so if the ringgit appreciates the importer forgoes the gain (opportunity cost); no upfront premium is payable.`
      : `The forecast is cheaper by ${money(a.gap, 'RM')}, but it is only a forecast: staying unhedged keeps the downside if the ringgit weakens. A risk-averse importer may still hedge for budget certainty.`),
  });

  // ---------- D12 options ----------
  const OPT = [
    { home: 'RM', c: 'CNY', lo: 0.60, hi: 0.70, units: [1000, 10000] },
    { home: 'USD', c: 'GBP', lo: 1.20, hi: 1.50, units: [31250, 62500] },
    { home: 'RM', c: 'AUD', lo: 2.90, hi: 3.20, units: [1000, 10000] },
    { home: 'USD', c: 'CAD', lo: 0.70, hi: 0.80, units: [50000, 100000] },
  ];
  def({
    id: 'd12', title: 'Option profit: call/put, buyer/writer', beyond: 'past papers', chapter: 5, focus: [],
    inputs: R => draw(R, R => {
      const x = R.pick(OPT), K = R.range(x.lo, x.hi, 4);
      return { home: x.home, c: x.c, K, premium: R.range(0.005, 0.05, 3), spot: Number((K * (1 + R.range(0.5, 6, 2) / 100 * (R.next() < 0.5 ? -1 : 1))).toFixed(4)),
        type: R.pick(['call', 'put']), side: R.pick(['buyer', 'writer']), units: R.pick(x.units) };
    }, p => Math.abs(p.spot - p.K) >= 0.005),
    steps: p => [
      { key: 'ex', label: 'Will the option be exercised at expiry?', kind: 'choice', hint: p.type === 'call' ? 'A call is exercised when spot > strike.' : 'A put is exercised when spot < strike.',
        choices: [{ key: 'yes', label: 'Yes' }, { key: 'no', label: 'No' }], calc: p => (fx.optionOutcome(p).exercise ? 'yes' : 'no') },
      { key: 'iv', label: 'Intrinsic value per unit', kind: 'rate', unit: `${p.home}/${p.c}`, hint: p.type === 'call' ? 'max(spot − strike, 0).' : 'max(strike − spot, 0).', calc: p => fx.optionOutcome(p).intrinsic },
      { key: 'net', label: `Net profit per unit for the ${p.side} (negative = loss)`, kind: 'rate', unit: `${p.home}/${p.c}`,
        hint: p.side === 'buyer' ? 'Intrinsic value − premium.' : 'Premium − intrinsic value.', calc: (p, a) => (p.side === 'buyer' ? a.iv - p.premium : p.premium - a.iv) },
      { key: 'tot', label: `Total net profit on ${num(p.units, 0)} units (negative = loss)`, kind: 'money', unit: p.home, hint: 'Net per unit × units.', calc: (p, a) => a.net * p.units },
    ],
    scenario: p => `<p>A ${p.c} <strong>${p.type}</strong> option has strike <strong>${rate(p.K, p.home, p.c)}</strong> and premium <strong>${p.home}${p.premium.toFixed(3)}</strong> per unit. One contract covers <strong>${num(p.units, 0)}</strong> units. At expiry the spot rate is <strong>${rate(p.spot, p.home, p.c)}</strong>. You are the option <strong>${p.side}</strong>.</p>`,
    working: (p, a) => working([
      `${p.type === 'call' ? `Spot ${p.spot.toFixed(4)} ${p.spot > p.K ? '>' : '<'} strike ${p.K.toFixed(4)}` : `Strike ${p.K.toFixed(4)} ${p.K > p.spot ? '>' : '<'} spot ${p.spot.toFixed(4)}`}, so the buyer ${a.ex === 'yes' ? 'exercises' : 'lets it lapse'}.`,
      `Intrinsic value $= $ <strong>${p.home}${a.iv.toFixed(4)}</strong> per unit`,
      `${p.side === 'buyer' ? `$${a.iv.toFixed(4)} - ${p.premium.toFixed(3)}$` : `$${p.premium.toFixed(3)} - ${a.iv.toFixed(4)}$`} $= $ <strong>${p.home}${num(a.net, 4)}</strong> per unit`,
      `$\\times ${num(p.units, 0)} = $ <strong>${money(a.tot, p.home)}</strong>`,
    ], `${p.side === 'buyer' ? 'The buyer\'s loss is capped at the premium.' : 'The writer keeps the premium but takes the buyer\'s gain as a loss.'} Option profit is a zero-sum game between buyer and writer.`),
  });

  // ---------- D13 number of contracts ----------
  const CON = [{ c: 'EUR', fut: 125000, opt: 62500, step: 10000 }, { c: 'GBP', fut: 62500, opt: 31250, step: 10000 }, { c: 'CAD', fut: 100000, opt: 50000, step: 10000 }, { c: 'JPY', fut: 12500000, opt: 6250000, step: 1000000 }, { c: 'AUD', fut: 100000, opt: 50000, step: 10000 }];
  def({
    id: 'd13', title: 'How many futures or option contracts?', beyond: 'past papers', chapter: 5, focus: [],
    inputs: R => { const x = R.pick(CON); return { ...x, exposure: R.int(5, 400) * x.step }; },
    steps: p => [
      { key: 'fut', label: `Futures contracts (size ${p.c}${num(p.fut, 0)})`, kind: 'count', unit: 'contracts', hint: 'Exposure ÷ contract size, rounded UP to fully cover.', calc: p => fx.contractsNeeded(p.exposure, p.fut) },
      { key: 'opt', label: `Option contracts (size ${p.c}${num(p.opt, 0)})`, kind: 'count', unit: 'contracts', hint: 'Exposure ÷ contract size, rounded UP.', calc: p => fx.contractsNeeded(p.exposure, p.opt) },
      { key: 'over', label: 'Amount over-hedged with futures', kind: 'money', unit: p.c, hint: 'Contracts × size − exposure.', calc: (p, a) => a.fut * p.fut - p.exposure },
    ],
    scenario: p => `<p>A company must pay <strong>${p.c}${num(p.exposure, 0)}</strong> in 90 days and wants to be fully protected.</p>`,
    working: (p, a) => working([
      `$${num(p.exposure, 0)} \\div ${num(p.fut, 0)} = ${num(p.exposure / p.fut, 2)}$ → <strong>${a.fut}</strong> futures`,
      `$${num(p.exposure, 0)} \\div ${num(p.opt, 0)} = ${num(p.exposure / p.opt, 2)}$ → <strong>${a.opt}</strong> options`,
      `Over-hedge $= ${a.fut} \\times ${num(p.fut, 0)} - ${num(p.exposure, 0)} = $ <strong>${money(a.over, p.c)}</strong>`,
    ], 'Standard contract sizes rarely match the exposure exactly: that mismatch is a limitation of exchange-traded hedges compared with a tailored forward.'),
  });

  // ---------- D14 foreign loan ----------
  def({
    id: 'd14', title: 'Foreign loan repayment cost', chapter: 6, focus: [13, 14, 15],
    inputs: R => draw(R, R => {
      const S0 = myrUsd(R);
      return { P: R.int(5, 50) * 100000, S0, iH: pctRate(R, 2, 7), iF: pctRate(R, 2, 8), forecast: Number((S0 * (1 + R.range(-5, 6, 2) / 100)).toFixed(4)) };
    }, p => Math.abs(fx.loanCosts({ principalForeign: p.P, S0: p.S0, iHome: p.iH, iForeign: p.iF, Sfuture: p.forecast }).extraCost) >= 0.002 * p.P * p.S0),
    steps: p => [
      { key: 'rmP', label: 'RM loan needed for the same funding', kind: 'money', unit: 'RM', hint: 'USD principal × spot.', calc: p => p.P * p.S0 },
      { key: 'rmRepay', label: 'RM loan: total repayment', kind: 'money', unit: 'RM', hint: 'RM principal × (1 + i_MY).', calc: (p, a) => a.rmP * (1 + p.iH) },
      { key: 'usdRepay', label: 'USD loan: total repayment in USD', kind: 'money', unit: 'USD', hint: 'USD principal × (1 + i_US).', calc: p => p.P * (1 + p.iF) },
      { key: 'usdRm', label: 'USD loan: repayment in RM at the forecast spot', kind: 'money', unit: 'RM', hint: 'USD repayment × forecast spot.', calc: (p, a) => a.usdRepay * p.forecast },
      { key: 'cheap', label: 'Which loan is cheaper on the forecast?', kind: 'choice', hint: 'Compare the two RM totals.',
        choices: [{ key: 'myr', label: 'RM loan' }, { key: 'usd', label: 'USD (Eurocurrency) loan' }],
        calc: p => (fx.loanCosts({ principalForeign: p.P, S0: p.S0, iHome: p.iH, iForeign: p.iF, Sfuture: p.forecast }).extraCost > 0 ? 'myr' : 'usd') },
      { key: 'gap', label: 'RM difference between the two loans', kind: 'money', unit: 'RM', hint: '|RM cost of USD loan − RM loan repayment|.', calc: (p, a) => Math.abs(a.usdRm - a.rmRepay) },
    ],
    scenario: p => `<p>A Malaysian MNC needs funding equivalent to <strong>USD${num(p.P, 0)}</strong> for one year. Spot: <strong>${rate(p.S0, 'RM', 'USD')}</strong>. It can borrow RM at <strong>${pc(p.iH)}</strong> or USD in the Eurocurrency market at <strong>${pc(p.iF)}</strong>. The forecast spot in one year is <strong>${rate(p.forecast, 'RM', 'USD')}</strong>.</p>`,
    working: (p, a) => working([
      `RM principal $= ${num(p.P, 0)} \\times ${p.S0.toFixed(4)} = $ <strong>${money(a.rmP, 'RM')}</strong>`,
      `RM repayment $= \\times (1 + ${dec(p.iH)}) = $ <strong>${money(a.rmRepay, 'RM')}</strong> (certain)`,
      `USD repayment $= ${num(p.P, 0)} \\times (1 + ${dec(p.iF)}) = $ <strong>${money(a.usdRepay, 'USD')}</strong>`,
      `In RM $= \\times ${p.forecast.toFixed(4)} = $ <strong>${money(a.usdRm, 'RM')}</strong> (subject to FX risk)`,
    ], `${a.cheap === 'myr' ? 'The RM loan' : 'The USD loan'} is cheaper by ${money(a.gap, 'RM')} on the forecast. Nominal interest rates alone are misleading: always convert the foreign repayment at the expected spot, and remember the USD loan's RM cost is uncertain.`),
  });

  // ---------- D15 Week 10 chained case ----------
  def({
    id: 'd15', title: 'Week 10 chained case (all 15 focus points)', chapter: 6, focus: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
    inputs: R => draw(R, R => {
      const S = myrUsd(R);
      return { S, iH: pctRate(R, 2, 6), iF: pctRate(R, 2, 7), infH: pctRate(R, 1, 5), infF: pctRate(R, 1, 5), r: pctRate(R, 1, 4),
        usd: R.int(10, 100) * 10000, forecast: Number((S * (1 + R.range(1, 6, 2) / 100)).toFixed(4)),
        forward: Number((S * (1 + R.range(-1, 2, 2) / 100)).toFixed(4)), P: 1000000 };
    }, p => Math.abs(p.iH - p.iF) >= 0.005 && Math.abs(p.infH - p.infF) >= 0.005 && Math.abs(p.forecast - p.forward) >= 0.01 &&
      Math.abs(p.forecast - fx.breakEvenSpot(p.S, p.iH, p.iF)) >= 0.01),
    steps: p => [
      { key: 'F', label: 'SF1–2: theoretical 1-year forward under covered IRP', kind: 'rate', unit: 'RM/USD', hint: 'F = S × (1 + i_MY) ÷ (1 + i_US).', calc: p => fx.irpForward(p.S, p.iH, p.iF) },
      { key: 'ppp', label: 'SF4–5: expected spot in 1 year under exact relative PPP', kind: 'rate', unit: 'RM/USD', hint: 'S × (1 + π_MY) ÷ (1 + π_US).', calc: p => fx.pppExact(p.S, p.infH, p.infF) },
      { key: 'nom', label: 'SF7–8: exact Malaysian nominal rate implied by Fisher', kind: 'pct', unit: '%', hint: '(1 + r)(1 + π_MY) − 1.', calc: p => fx.fisherExact(p.r, p.infH) * 100 },
      { key: 'fc', label: `SF11: RM cost of the USD${num(p.usd, 0)} payable at the forecast`, kind: 'money', unit: 'RM', hint: 'USD × forecast.', calc: p => p.usd * p.forecast },
      { key: 'fw', label: 'SF11: RM cost with the bank forward', kind: 'money', unit: 'RM', hint: 'USD × forward.', calc: p => p.usd * p.forward },
      { key: 'hedge', label: 'SF12: hedge the payable?', kind: 'choice', hint: 'Compare forward cost with expected unhedged cost; remember certainty.',
        choices: [{ key: 'forward', label: 'Yes, use the forward' }, { key: 'unhedged', label: 'No, stay unhedged' }], calc: p => (p.forward < p.forecast ? 'forward' : 'unhedged') },
      { key: 'rmLoan', label: 'SF14: RM loan repayment for USD1,000,000-equivalent', kind: 'money', unit: 'RM', hint: 'USD1m × S × (1 + i_MY).', calc: p => p.P * p.S * (1 + p.iH) },
      { key: 'usdLoan', label: 'SF14: USD (Eurocurrency) loan repayment in RM at the forecast', kind: 'money', unit: 'RM', hint: 'USD1m × (1 + i_US) × forecast.', calc: p => p.P * (1 + p.iF) * p.forecast },
      { key: 'be', label: 'SF15: break-even future spot that equalises the two loans', kind: 'rate', unit: 'RM/USD', hint: 'S × (1 + i_MY) ÷ (1 + i_US).', calc: p => fx.breakEvenSpot(p.S, p.iH, p.iF) },
      { key: 'loan', label: 'SF15: which loan should the company take?', kind: 'choice', hint: 'If the forecast spot is above the break-even, the USD loan costs more in RM.',
        choices: [{ key: 'myr', label: 'RM loan' }, { key: 'usd', label: 'USD loan' }], calc: p => (p.forecast > fx.breakEvenSpot(p.S, p.iH, p.iF) ? 'myr' : 'usd') },
    ],
    scenario: p => `<p>A Malaysian importer faces this one-year outlook. Spot <strong>${rate(p.S, 'RM', 'USD')}</strong>. Interest: Malaysia <strong>${pc(p.iH)}</strong>, US <strong>${pc(p.iF)}</strong>. Expected inflation: Malaysia <strong>${pc(p.infH)}</strong>, US <strong>${pc(p.infF)}</strong>. Required real rate in Malaysia <strong>${pc(p.r)}</strong>.</p><p>It must pay <strong>USD${num(p.usd, 0)}</strong> in 3 months; forecast spot then <strong>${rate(p.forecast, 'RM', 'USD')}</strong>, bank forward <strong>${rate(p.forward, 'RM', 'USD')}</strong>. It also needs USD1,000,000-equivalent short-term funding for one year (use the same forecast as the expected spot in one year).</p>`,
    working: (p, a) => working([
      `$F = ${p.S.toFixed(4)} \\times \\frac{1 + ${dec(p.iH)}}{1 + ${dec(p.iF)}} = $ <strong>${rate(a.F, 'RM', 'USD')}</strong>: the ${p.iF > p.iH ? 'USD (higher rate) at a forward discount' : 'USD (lower rate) at a forward premium'}.`,
      `PPP: $${p.S.toFixed(4)} \\times \\frac{1 + ${dec(p.infH)}}{1 + ${dec(p.infF)}} = $ <strong>${rate(a.ppp, 'RM', 'USD')}</strong>.`,
      `Fisher: $(1 + ${dec(p.r)})(1 + ${dec(p.infH)}) - 1 = $ <strong>${pcIn(a.nom)}</strong>.`,
      `Payable: forecast <strong>${money(a.fc, 'RM')}</strong> vs forward <strong>${money(a.fw, 'RM')}</strong>.`,
      `Loans: RM <strong>${money(a.rmLoan, 'RM')}</strong> (certain) vs USD <strong>${money(a.usdLoan, 'RM')}</strong> (at forecast).`,
      `Break-even $= ${p.S.toFixed(4)} \\times \\frac{1 + ${dec(p.iH)}}{1 + ${dec(p.iF)}} = $ <strong>${rate(a.be, 'RM', 'USD')}</strong> (same formula as the IRP forward).`,
    ], `${a.hedge === 'forward' ? 'Hedge with the forward: its RM cost is below the expected unhedged cost and it eliminates the transaction exposure.' : 'The forecast is cheaper than the forward, but staying unhedged keeps the FX risk; a risk-averse importer may still hedge.'} For funding, the forecast ${p.forecast.toFixed(4)} is ${a.loan === 'myr' ? 'above' : 'below'} the break-even ${a.be.toFixed(4)}, so the <strong>${a.loan === 'myr' ? 'RM' : 'USD'} loan</strong> is cheaper.`),
  });

  // ---------- D16 break-even borrowing spot ----------
  def({
    id: 'd16', title: 'Break-even spot for borrowing', beyond: 'reported exam', chapter: 6, focus: [14, 15],
    inputs: R => draw(R, R => {
      const S0 = myrUsd(R), t = R.pick([1, 1, 0.5]);
      const p = { S0, iHome: pctRate(R, 2, 7), iForeign: pctRate(R, 2, 8), t, P: R.int(10, 50) * 100000,
        forecast: Number((S0 * (1 + R.range(-5, 6, 2) / 100)).toFixed(4)), variantB: R.next() < 0.4 };
      return p;
    }, p => Math.abs(p.iHome - p.iForeign) >= 0.0025 && Math.abs(p.forecast - fx.breakEvenSpot(p.S0, p.iHome, p.iForeign, p.t)) >= 0.01 &&
      (!p.variantB || fx.breakEvenForeignRate(p.S0, p.forecast, p.iHome, p.t) >= 0.005)),
    steps: p => {
      const s = [
        { key: 'be', label: `Break-even spot in ${p.t === 1 ? 'one year' : '6 months'} (RM per USD)`, kind: 'rate', unit: 'RM/USD',
          hint: 'S* = S₀ × (1 + i_MY·t) ÷ (1 + i_US·t): the future spot at which both loans cost the same in RM.', calc: p => fx.breakEvenSpot(p.S0, p.iHome, p.iForeign, p.t) },
        { key: 'cheap', label: `With a forecast of ${rate(p.forecast, 'RM', 'USD')}, which loan is cheaper?`, kind: 'choice',
          hint: 'Forecast above S* → USD repayment costs more RM than the RM loan.',
          choices: [{ key: 'myr', label: 'RM loan' }, { key: 'usd', label: 'USD loan' }], calc: p => (p.forecast > fx.breakEvenSpot(p.S0, p.iHome, p.iForeign, p.t) ? 'myr' : 'usd') },
        { key: 'saving', label: `RM saved on USD${num(p.P, 0)}-equivalent by choosing the cheaper loan`, kind: 'money', unit: 'RM',
          hint: '|USD principal × (1 + i_US·t) × forecast − USD principal × S₀ × (1 + i_MY·t)|.',
          calc: p => Math.abs(fx.loanCosts({ principalForeign: p.P, S0: p.S0, iHome: p.iHome, iForeign: p.iForeign, Sfuture: p.forecast, t: p.t }).extraCost) },
      ];
      if (p.variantB) s.push({ key: 'rateB', label: `What USD borrowing rate (p.a.) would make ${rate(p.forecast, 'RM', 'USD')} the break-even?`, kind: 'pct', unit: '%',
        hint: 'Solve S₀(1 + i_MY·t) = forecast × (1 + i_US·t) for i_US.', calc: p => fx.breakEvenForeignRate(p.S0, p.forecast, p.iHome, p.t) * 100 });
      return s;
    },
    scenario: p => `<p>A Malaysian company can borrow for ${p.t === 1 ? 'one year' : 'six months'} in RM at <strong>${pc(p.iHome)}</strong> p.a. or in USD at <strong>${pc(p.iForeign)}</strong> p.a.${tNote(p.t)}. Spot today is <strong>${rate(p.S0, 'RM', 'USD')}</strong>.</p>`,
    working: (p, a) => working([
      `$S^* = ${p.S0.toFixed(4)} \\times \\dfrac{1 + ${dec(p.iHome)}${p.t === 1 ? '' : ' \\times ' + p.t}}{1 + ${dec(p.iForeign)}${p.t === 1 ? '' : ' \\times ' + p.t}} = $ <strong>${rate(a.be, 'RM', 'USD')}</strong>`,
      `Forecast ${p.forecast.toFixed(4)} is ${p.forecast > a.be ? 'above' : 'below'} $S^*$, so the <strong>${a.cheap === 'myr' ? 'RM' : 'USD'} loan</strong> is cheaper.`,
      `Saving $= $ <strong>${money(a.saving, 'RM')}</strong>`,
      ...(p.variantB ? [`$i_{US} = \\left(\\dfrac{${p.S0.toFixed(4)}(1 + ${dec(p.iHome)}${p.t === 1 ? '' : ' \\times ' + p.t})}{${p.forecast.toFixed(4)}} - 1\\right)${p.t === 1 ? '' : ' \\div ' + p.t} = $ <strong>${pcIn(a.rateB)}</strong>`] : []),
    ], (p.iForeign > p.iHome
      ? `The USD rate is higher, so the USD loan only has the lower cost if the ringgit appreciates to below S* = ${rate(a.be, 'RM', 'USD')}; any spot above S* favours the RM loan.`
      : `The USD rate is lower, but if the ringgit depreciates beyond S* = ${rate(a.be, 'RM', 'USD')} the interest saving is more than offset by the currency loss.`) +
      ' S* uses the same formula as the covered IRP forward, so hedging the USD loan forward makes it cost the same as the RM loan; under the International Fisher Effect the expected future spot also equals S*, so neither loan is cheaper in expectation.'),
  });

  // ---------- public API ----------
  function build(id, seed, opts) {
    const d = defs[id];
    if (!d) throw new Error('Unknown drill ' + id);
    const p = { ...d.inputs(fx.rng(seed)), ...((opts && opts.fixed) || {}) };
    return { d, p, stepDefs: d.steps(p) };
  }

  function make(id, seed, opts = {}) {
    const { d, p, stepDefs } = build(id, seed, opts);
    const a = {};
    const steps = stepDefs.map(s => {
      a[s.key] = s.calc(p, a);
      const out = { key: s.key, label: s.label, kind: s.kind, unit: s.unit || '', hint: s.hint, answer: a[s.key] };
      if (s.choices) out.choices = s.choices;
      if (s.tol != null) out.tol = s.tol;
      return out;
    });
    const res = { id, seed, scenarioHtml: d.scenario(p), steps, workingHtml: d.working(p, a) };
    if (p.amount !== undefined) res.amount = p.amount;
    return res;
  }

  /** Each step's answer recomputed from the given (e.g. rounded) answers to the earlier steps. */
  function recompute(id, seed, prior, opts = {}) {
    const { p, stepDefs } = build(id, seed, opts);
    return stepDefs.map((s, k) => {
      const a = {};
      stepDefs.slice(0, k).forEach((t, j) => { a[t.key] = prior[j]; });
      return s.calc(p, a);
    });
  }

  const api = { list, make, recompute, format: { num, money, rate, pc } };
  if (isNode) module.exports = api;
  else (globalThis.IFM = globalThis.IFM || {}).drillGen = api;
})();
