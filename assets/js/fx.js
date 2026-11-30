/* IFM finance core. Pure functions, shared by drills, widgets, content number-checks and tests.
   Conventions: rates are decimals (4% = 0.04). S and F are HOME currency per 1 FOREIGN unit.
   t is the term in years; interest over the term is simple: 1 + i*t. */
(function () {
  const growth = (i, t = 1) => 1 + i * t;

  const pctChange = (oldRate, newRate) => (newRate - oldRate) / oldRate;
  const reciprocal = (rate) => 1 / rate;
  /** Units of B per 1 A, given home-per-A and home-per-B. */
  const crossRate = (homePerA, homePerB) => homePerA / homePerB;

  const irpForward = (S, iHome, iForeign, t = 1) => S * growth(iHome, t) / growth(iForeign, t);
  const forwardPremium = (F, S) => (F - S) / S;

  /** Covered interest arbitrage. Profit is in home currency and never negative. */
  function cia({ S, F, iHome, iForeign, amountHome, t = 1 }) {
    const homeValue = amountHome * growth(iHome, t);
    const foreignRouteValue = (amountHome / S) * growth(iForeign, t) * F;
    const diff = foreignRouteValue - homeValue;
    let direction = 'none';
    if (diff > 0.005) direction = 'invest-foreign';
    else if (diff < -0.005) direction = 'invest-home';
    return { direction, homeValue, foreignRouteValue, profit: Math.abs(diff) };
  }

  const pppExact = (S, infHome, infForeign, t = 1) => S * growth(infHome, t) / growth(infForeign, t);
  const pppApprox = (S, infHome, infForeign, t = 1) => S * (1 + (infHome - infForeign) * t);
  /** Negative => home currency undervalued against the foreign currency. */
  const bigMacValuation = (pppRate, marketRate) => (pppRate - marketRate) / marketRate;

  const fisherExact = (r, inf) => (1 + r) * (1 + inf) - 1;
  const fisherApprox = (r, inf) => r + inf;
  const realRate = (i, inf) => (1 + i) / (1 + inf) - 1;
  /** Expected % change in the home price of the foreign currency (exact IFE). */
  const ifeChange = (iHome, iForeign) => (1 + iHome) / (1 + iForeign) - 1;

  /** quotes: [{base, quote, rate}] meaning 1 base = rate quote. Exactly 3 currencies.
      impliedCross = value of quotes[2] implied by quotes[0] and quotes[1]. */
  function triangular(quotes, start, amount) {
    const convert = (amt, from, to) => {
      for (const q of quotes) {
        if (q.base === from && q.quote === to) return amt * q.rate;
        if (q.base === to && q.quote === from) return amt / q.rate;
      }
      throw new Error('No quote for ' + from + '/' + to);
    };
    const ccys = [...new Set(quotes.flatMap(q => [q.base, q.quote]))];
    if (ccys.length !== 3 || !ccys.includes(start)) throw new Error('triangular needs 3 currencies including start');
    const [a, b] = ccys.filter(c => c !== start);
    const run = (x, y) => {
      const legs = [amount];
      legs.push(convert(legs[0], start, x));
      legs.push(convert(legs[1], x, y));
      legs.push(convert(legs[2], y, start));
      return { route: [start, x, y, start], legs, profit: legs[3] - amount };
    };
    const one = run(a, b), two = run(b, a);
    const best = one.profit >= two.profit ? one : two;
    const target = quotes[2];
    const bridge = ccys.find(c => c !== target.base && c !== target.quote);
    // Route 1 target.base through the bridge currency using only quotes[0] and quotes[1].
    const viaBridge = (amt, from, to) => {
      for (const q of quotes.slice(0, 2)) {
        if (q.base === from && q.quote === to) return amt * q.rate;
        if (q.base === to && q.quote === from) return amt / q.rate;
      }
      throw new Error('No quote for ' + from + '/' + to);
    };
    const impliedCross = viaBridge(viaBridge(1, target.base, bridge), bridge, target.quote);
    if (best.profit <= 0.005) return { route: [], legs: [], profit: 0, impliedCross };
    return { ...best, impliedCross };
  }

  /** Writer's outcome is the mirror of the buyer's. */
  function optionOutcome({ type, side, K, premium, spot, units = 1 }) {
    const intrinsic = type === 'call' ? Math.max(spot - K, 0) : Math.max(K - spot, 0);
    const exercise = intrinsic > 0;
    const buyerNet = intrinsic - premium;
    const netPerUnit = side === 'writer' ? -buyerNet : buyerNet;
    return { exercise, intrinsic, netPerUnit, total: netPerUnit * units };
  }

  const contractsNeeded = (exposure, contractSize) => Math.ceil(exposure / contractSize - 1e-9);

  const importerCosts = (amountFx, { spot, forecast, forward }) => ({
    spot: amountFx * spot, forecast: amountFx * forecast, forward: amountFx * forward,
  });

  function loanCosts({ principalForeign, S0, iHome, iForeign, Sfuture, t = 1 }) {
    const domesticRepayHome = principalForeign * S0 * growth(iHome, t);
    const foreignRepayForeign = principalForeign * growth(iForeign, t);
    const foreignRepayHome = foreignRepayForeign * Sfuture;
    return { domesticRepayHome, foreignRepayForeign, foreignRepayHome, extraCost: foreignRepayHome - domesticRepayHome };
  }

  const breakEvenSpot = (S0, iHome, iForeign, t = 1) => S0 * growth(iHome, t) / growth(iForeign, t);
  const breakEvenForeignRate = (S0, Sstar, iHome, t = 1) => (S0 * growth(iHome, t) / Sstar - 1) / t;

  /** mulberry32 seeded RNG. */
  function rng(seed) {
    let s = (Number(seed) >>> 0) || 1;
    const next = () => {
      s = (s + 0x6D2B79F5) >>> 0;
      let x = s;
      x = Math.imul(x ^ (x >>> 15), x | 1);
      x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
    const range = (min, max, dp) => {
      const f = Math.pow(10, dp);
      const lo = Math.ceil(min * f), hi = Math.floor(max * f);
      return (lo + Math.floor(next() * (hi - lo + 1))) / f;
    };
    const int = (min, max) => min + Math.floor(next() * (max - min + 1));
    const pick = (arr) => arr[Math.floor(next() * arr.length)];
    return { next, range, int, pick };
  }

  const api = {
    pctChange, reciprocal, crossRate, irpForward, forwardPremium, cia, pppExact, pppApprox,
    bigMacValuation, fisherExact, fisherApprox, realRate, ifeChange, triangular, optionOutcome,
    contractsNeeded, importerCosts, loanCosts, breakEvenSpot, breakEvenForeignRate, rng,
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else (globalThis.IFM = globalThis.IFM || {}).fx = api;
})();
