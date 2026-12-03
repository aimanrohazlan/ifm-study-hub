IFM.page('ch3-bidask', String.raw`<header class="page-header"><span class="eyebrow">CH3 · LESSON 2 OF 7</span><h2>Bid–ask quotes and the spread</h2><p class="summary">Banks quote two prices. Think from the bank's side: it buys at the bid and sells at the ask, and the spread is its compensation.</p></header>

<section class="big-story">
<p>At the airport money changer the board shows two numbers for the US dollar. The lower one is what they pay <em>you</em> for your dollars; the higher one is what <em>you</em> pay for theirs. You always get the less favourable rate, and the difference, the <strong>spread</strong>, is the dealer's income for providing liquidity and bearing inventory risk.</p>
</section>

<section class="concept-tabs">
<div class="tabs" role="tablist"><button class="tab" data-tab="rule">The rule</button><button class="tab" data-tab="w">Worked example</button><button class="tab" data-tab="cross">Cross-rate spreads</button></div>
<div class="tab-panel" data-panel="rule">
<table><tr><th>Quote</th><th>Bank…</th><th>Customer…</th></tr>
<tr><td><strong>Bid</strong> (lower)</td><td>buys the base currency</td><td>sells the base currency</td></tr>
<tr><td><strong>Ask / offer</strong> (higher)</td><td>sells the base currency</td><td>buys the base currency</td></tr></table>
$$\text{Spread \%} = \frac{\text{ask} - \text{bid}}{\text{ask}} \times 100$$
<p>Spreads are wider for less liquid currencies, small retail amounts and volatile markets.</p>
</div>
<div class="tab-panel" data-panel="w">
<p>Bank quotes EUR/USD 1.2500 – 1.2600.</p>
<ul><li>Buy EUR1,000: use the <strong>ask</strong>, so pay USD<span class="num" data-check="1000*1.26" data-dp="2">1,260.00</span>.</li>
<li>Sell EUR1,000: use the <strong>bid</strong>, so receive USD<span class="num" data-check="1000*1.25" data-dp="2">1,250.00</span>.</li>
<li>Round-trip cost USD10; spread $= \frac{0.0100}{1.2600}$ = <span class="num" data-check="0.01/1.26*100" data-dp="2">0.79</span>%.</li></ul>
</div>
<div class="tab-panel" data-panel="cross"><p><span class="beyond" title="Not in your lecturer's slides. Source: textbook.">Beyond lecture slides · textbook</span></p>
<p>When a cross rate is built from two quotes that each carry a spread, the spreads compound: the cross-rate spread is <strong>wider</strong> than either direct spread. Example: the implied cross <strong>bid</strong> uses both bids along the route, and the cross <strong>ask</strong> uses both asks. This is one reason triangular arbitrage profits shrink once spreads are included.</p>
</div>
</section>

<figure class="diagram"><svg viewBox="0 0 640 150" role="img" aria-label="Bank buys at bid and sells at ask">
<g font-size="15" text-anchor="middle"><rect x="230" y="30" width="180" height="90" rx="14" fill="none" stroke="currentColor" stroke-width="2"/><text x="320" y="70" font-weight="700">BANK</text><text x="320" y="95">earns the spread</text>
<path d="M40 60 L226 60 M216 53 L228 60 L216 67" stroke="currentColor" stroke-width="3" fill="none"/><text x="130" y="48">you sell EUR → bid</text>
<path d="M414 95 L600 95 M590 88 L602 95 L590 102" stroke="currentColor" stroke-width="3" fill="none"/><text x="510" y="125">you buy EUR → ask</text></g></svg>
<figcaption>Customer sells at the bid, buys at the ask.</figcaption></figure>

<section class="scenarios">
<div class="scenario"><h4>A Malaysian student needs USD2,000; the bank quotes USD/MYR 4.4300 – 4.4700.</h4><button class="reveal">Show</button><div class="reveal-body">The student buys USD at the ask: 2,000 × 4.47 = RM<span class="num" data-check="2000*4.47" data-dp="2">8,940.00</span>.</div></div>
<div class="scenario"><h4>An exporter converts USD50,000 of receipts at the same quote.</h4><button class="reveal">Show</button><div class="reveal-body">It sells USD at the bid: 50,000 × 4.43 = RM<span class="num" data-check="50000*4.43" data-dp="2">221,500.00</span>.</div></div>
</section>

<section class="exam-lens">
<ul>
<li>State explicitly which rate you use and why ("the bank sells USD at its ask").</li>
<li>In arbitrage questions with bid–ask quotes, buy at the ask and sell at the bid at every step, or the profit is overstated.</li>
</ul>
</section>

<section class="quick-check">
<p>Quote GBP/USD 1.2690 – 1.2710. Spread as a % of the ask?</p>
<button class="reveal">Reveal</button><div class="reveal-body">$\frac{0.0020}{1.2710}$ = <span class="num" data-check="0.002/1.271*100" data-dp="2">0.16</span>%. Practise with <a data-drill="d2">Drill D2</a>.</div>
</section>`);
