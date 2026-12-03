/* Parse and check typed drill answers. Kinds: rate | money | pct (in percent units, 7.12 = 7.12%) | count | choice. */
(function () {
  // Letter-only boundaries: "RM4.41" has no \b between M and 4.
  const CODES = /(?<![A-Za-z])(?:RM|MYR|USD|US|SGD|S|EUR|GBP|AUD|A|CAD|C|NZD|NZ|JPY|CNY|CHF|SFR|KR|TND|THB|IDR|per|units?)(?![A-Za-z])/gi;

  function parse(str, kind) {
    let s = String(str == null ? '' : str).replace(/−/g, '-').trim(); // Unicode minus, as printed in the working
    if (!s) return { ok: false, message: 'Enter a number.' };
    let negative = false;
    if (/^\(.*\)$/.test(s)) { negative = true; s = s.slice(1, -1); }
    s = s.replace(/\/\s*[A-Za-z]{1,4}\b/g, '');      // "/USD" per-unit suffix
    s = s.replace(CODES, '').replace(/[$£€¥%,\s]/g, '');
    if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) return { ok: false, message: 'Enter a number, e.g. 4.4151.' };
    let value = Number(s);
    if (negative) value = -value;
    if (kind === 'count' && !Number.isInteger(value)) return { ok: false, message: 'Enter a whole number.' };
    return { ok: true, value };
  }

  function tolerance(kind, answer, step) {
    if (step && step.tol != null) return step.tol; // per-step override, e.g. arbitrage legs
    if (kind === 'rate') return 0.0005;
    if (kind === 'money') return Math.max(Math.abs(answer) * 0.001, 1);
    if (kind === 'pct') return 0.01;
    return 0;
  }

  function check(step, str) {
    if (step.kind === 'choice') return { correct: String(str) === String(step.answer) };
    const p = parse(str, step.kind);
    if (!p.ok) return { correct: false, message: p.message };
    const tol = tolerance(step.kind, step.answer, step) + 1e-9;
    const correct = Math.abs(p.value - step.answer) <= tol;
    if (!correct && step.kind === 'pct' && !/%/.test(String(str)) && Math.abs(p.value) < 1 &&
        Math.abs(step.answer) >= 1 && Math.abs(p.value * 100 - step.answer) <= tol) {
      return { correct: false, message: 'Enter as a percentage, e.g. 7.12 (not 0.0712).' };
    }
    return { correct };
  }

  const DP = { rate: 4, money: 2, pct: 2, count: 0 };
  /** Round the way a student writes the figure down. */
  const round = (value, kind) => Number(value.toFixed(DP[kind] ?? 4)) + 0;

  const api = { parse, check, round, tolerance };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else (globalThis.IFM = globalThis.IFM || {}).answer = api;
})();
