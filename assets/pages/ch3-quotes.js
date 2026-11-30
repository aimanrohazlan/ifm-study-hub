IFM.page('ch3-quotes', String.raw`<header class="page-header"><span class="eyebrow">CH3 · LESSON 1 OF 7</span><h2>Reading an exchange-rate quote</h2><p class="summary">Identify the base and quote currencies, switch between direct and indirect quotes, and measure appreciation or depreciation. Most FX calculations go wrong at this first step.</p></header>

<section class="big-story">
<p><strong>EUR/USD = 1.2042</strong> looks like a fraction, but it is a price: <strong>one euro costs 1.2042 US dollars</strong>. The first currency (the <em>base</em>) is the thing being priced; the second (the <em>quote</em> currency) is what you pay. Read every quote as "1 base = ___ quote" before doing anything else, and most errors disappear.</p>
</section>

<section class="concept-tabs">
<div class="tabs" role="tablist"><button class="tab" data-tab="read">Base and quote</button><button class="tab" data-tab="di">Direct vs indirect</button><button class="tab" data-tab="pct">Appreciation</button></div>
<div class="tab-panel" data-panel="read">
<p><strong>EUR/USD = 1.2042</strong>: base EUR, quote USD, so EUR1 = USD1.2042.</p>
<p>A US company buying EUR750 pays 750 × 1.2042 = USD<span class="num" data-check="750*1.2042" data-dp="2">903.15</span>.</p>
<p class="muted">Past papers sometimes write the pair the other way round ("USD/EUR = 1.2042", base EUR). State your interpretation explicitly: "I read this as EUR1 = USD1.2042".</p>
</div>
<div class="tab-panel" data-panel="di">
<p><strong>Direct quote:</strong> the price of one unit of <em>foreign</em> currency in <em>domestic</em> currency. For a Malaysian: RM4.40 per USD.</p>
<p><strong>Indirect quote:</strong> the price of one unit of <em>domestic</em> currency in <em>foreign</em> currency: USD0.2273 per RM (= 1 ÷ 4.40).</p>
<p>The two are <strong>reciprocals</strong>. Whether a quote is "direct" depends on whose perspective you take: RM4.40/USD is direct for a Malaysian and indirect for an American.</p>
</div>
<div class="tab-panel" data-panel="pct">
$$\%\Delta = \frac{\text{new} - \text{old}}{\text{old}} \times 100$$
<p>EUR/USD moved from 1.1800 to 1.2042: $\frac{1.2042 - 1.1800}{1.1800}$ = <span class="num" data-check="fx.pctChange(1.18,1.2042)*100" data-dp="2">2.05</span>%. Each euro buys more dollars, so the <strong>EUR appreciated</strong> against the USD (and the USD depreciated).</p>
<p>Rule: the base currency appreciates when the quote <strong>rises</strong>. Always use the old rate as the denominator.</p>
</div>
</section>

<figure class="diagram"><svg viewBox="0 0 640 140" role="img" aria-label="Reading EUR/USD 1.2042 as 1 euro equals 1.2042 dollars">
<g font-size="20" text-anchor="middle"><text x="200" y="60" font-weight="700">EUR</text><text x="260" y="60">/</text><text x="320" y="60" font-weight="700">USD</text><text x="420" y="60">= 1.2042</text>
<g font-size="14"><text x="200" y="100">base: priced</text><text x="320" y="100">quote: you pay</text><text x="430" y="100">EUR1 = USD1.2042</text></g></g></svg>
<figcaption>Rewrite every quote as "1 base = x quote".</figcaption></figure>

<section class="scenarios">
<div class="scenario"><h4>USD/MYR rises from 4.20 to 4.50. Which currency strengthened?</h4><button class="reveal">Show</button><div class="reveal-body">The USD (base): it buys more ringgit. The ringgit depreciated. Change $= \frac{4.50 - 4.20}{4.20}$ = <span class="num" data-check="fx.pctChange(4.20,4.50)*100" data-dp="2">7.14</span>% for the USD.</div></div>
<div class="scenario"><h4>What is the indirect quote for a Malaysian if USD/MYR = 4.45?</h4><button class="reveal">Show</button><div class="reveal-body">USD<span class="num" data-check="1/4.45" data-dp="4">0.2247</span> per RM (1 ÷ 4.45).</div></div>
</section>

<section class="exam-lens">
<ul>
<li>Sept 2025 Q1 was entirely this: interpret the quote (5), USD needed for EUR750 (5), % change (5), appreciation or depreciation (5).</li>
<li>Write units on every line, use the previous rate as the denominator, and end with the business implication (a stronger EUR raises the US importer's USD cost).</li>
<li>"Discuss the differences between direct and indirect quotations with examples" (5 marks): definitions, reciprocal relationship, perspective, one example each.</li>
</ul>
</section>

<section class="quick-check">
<p>GBP/USD falls from 1.3000 to 1.2675. % change, and which currency depreciated?</p>
<button class="reveal">Reveal</button><div class="reveal-body"><span class="num" data-check="fx.pctChange(1.30,1.2675)*100" data-dp="2">-2.50</span>%: the GBP depreciated against the USD. Practise with <a data-drill="d1">Drill D1</a>.</div>
</section>`);
