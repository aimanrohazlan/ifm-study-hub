IFM.page('ch3-cross', String.raw`<header class="page-header"><span class="eyebrow">CH3 · LESSON 4 OF 7</span><h2>Cross rates</h2><p class="summary">Derive the exchange rate between two currencies from their rates against a common currency, usually the USD, by making the common currency cancel.</p></header>

<section class="big-story">
<p>Most currencies trade against the US dollar, not directly against each other. To know how many ringgit a euro costs, go <strong>through the dollar</strong>: euros to dollars, dollars to ringgit. The dollar is the bridge and cancels out of the units.</p>
</section>

<section class="concept-tabs">
<div class="tabs" role="tablist"><button class="tab" data-tab="m">Method</button><button class="tab" data-tab="w">Worked examples</button><button class="tab" data-tab="d">Divide or multiply?</button></div>
<div class="tab-panel" data-panel="m">
$$\frac{\text{MYR}}{\text{EUR}} = \frac{\text{USD}}{\text{EUR}} \times \frac{\text{MYR}}{\text{USD}}$$
<p>Write each rate with its units as a fraction, then arrange them so the common currency cancels.</p>
</div>
<div class="tab-panel" data-panel="w">
<p>USD/MYR = 4.40 and EUR/USD = 1.10: EUR1 = USD1.10 × RM4.40 = RM<span class="num" data-check="1.10*4.40" data-dp="4">4.8400</span>, so EUR/MYR = 4.84.</p>
<p>USD/MYR = 4.50 and GBP/USD = 1.25: GBP/MYR = 1.25 × 4.50 = RM<span class="num" data-check="1.25*4.50" data-dp="4">5.6250</span>; GBP500 = RM<span class="num" data-check="500*1.25*4.50" data-dp="2">2,812.50</span>.</p>
</div>
<div class="tab-panel" data-panel="d">
<p>If both rates are quoted <strong>per USD</strong> (e.g. MYR per USD and SGD per USD), <strong>divide</strong>: SGD/MYR = (MYR per USD) ÷ (SGD per USD).</p>
<p>Example: USD/MYR 4.40, USD/SGD 1.35: SGD1 = 4.40 ÷ 1.35 = RM<span class="num" data-check="4.40/1.35" data-dp="4">3.2593</span>.</p>
</div>
</section>

<figure class="diagram"><svg viewBox="0 0 640 130" role="img" aria-label="Cross rate through the US dollar">
<g font-size="16" text-anchor="middle"><circle cx="100" cy="65" r="40" fill="none" stroke="currentColor" stroke-width="2"/><text x="100" y="71" font-weight="700">EUR</text>
<circle cx="320" cy="65" r="40" fill="none" stroke="currentColor" stroke-width="2"/><text x="320" y="71" font-weight="700">USD</text>
<circle cx="540" cy="65" r="40" fill="none" stroke="currentColor" stroke-width="2"/><text x="540" y="71" font-weight="700">MYR</text>
<path d="M142 65 L276 65 M266 58 L278 65 L266 72 M362 65 L496 65 M486 58 L498 65 L486 72" stroke="currentColor" stroke-width="3" fill="none"/>
<text x="210" y="50" font-size="13">× 1.10</text><text x="430" y="50" font-size="13">× 4.40</text></g></svg>
<figcaption>EUR → USD → MYR: 1.10 × 4.40 = 4.84.</figcaption></figure>

<section class="scenarios">
<div class="scenario"><h4>USD/MYR 4.45, AUD/USD 0.66. RM value of AUD20,000?</h4><button class="reveal">Show</button><div class="reveal-body">AUD/MYR = 0.66 × 4.45 = 2.937; AUD20,000 = RM<span class="num" data-check="20000*0.66*4.45" data-dp="2">58,740.00</span>.</div></div>
<div class="scenario"><h4>Why do cross rates matter for arbitrage?</h4><button class="reveal">Show</button><div class="reveal-body">If a bank's quoted cross rate differs from the implied cross rate, triangular arbitrage is possible (next lesson).</div></div>
</section>

<section class="exam-lens">
<ul>
<li>"Explain the implied cross rate" (5 marks): show the unit cancellation explicitly. Examiners award marks for the method line.</li>
<li>Keep 4 decimal places for rates, 2 for money.</li>
</ul>
</section>

<section class="quick-check">
<p>USD/JPY 150.00, USD/MYR 4.50. How many ringgit per 100 yen?</p>
<button class="reveal">Reveal</button><div class="reveal-body">RM per JPY = 4.50 ÷ 150 = 0.03; per 100 yen = RM<span class="num" data-check="4.50/150*100" data-dp="2">3.00</span>. Practise with <a data-drill="d3">Drill D3</a>.</div>
</section>`);
