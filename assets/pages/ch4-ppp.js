IFM.page('ch4-ppp', String.raw`<header class="page-header"><span class="eyebrow">CH4 · LESSON 4 OF 7</span><h2>Purchasing power parity</h2><p class="summary">Absolute PPP compares price levels (the Big Mac index); relative PPP says exchange rates adjust for inflation differentials (Study Focus 4 and 5).</p></header>

<section class="big-story">
<p>If Malaysian prices rise 4% a year and American prices 2%, a ringgit buys less each year relative to a dollar. For a basket of goods to keep costing the same in both countries, the ringgit must <strong>depreciate</strong> by roughly the 2% inflation differential. That is <strong>relative PPP</strong>: exchange rates adjust to offset differences in inflation, so purchasing power stays at parity.</p>
</section>

<section class="concept-tabs">
<div class="tabs" role="tablist"><button class="tab" data-tab="abs">Absolute PPP</button><button class="tab" data-tab="rel">Relative PPP</button><button class="tab" data-tab="w">Worked examples</button><button class="tab" data-tab="cross">Cross-currency</button></div>
<div class="tab-panel" data-panel="abs">
$$S = \frac{P_{MY}}{P_{US}}$$
<p>The exchange rate equals the ratio of price levels of the same basket. <strong>Big Mac index:</strong> <span class="beyond" title="Not in your lecturer's slides. Source: past papers.">Beyond lecture slides · past papers</span> if the implied PPP rate is RM3.60/USD but the market rate is RM4.40/USD:</p>
$$\frac{3.60 - 4.40}{4.40} = -18.18\%$$
<p>(<span class="num" data-check="fx.bigMacValuation(3.60,4.40)*100" data-dp="2">-18.18</span>%): the ringgit is <strong>undervalued</strong> against the USD by about 18%. A Big Mac is cheaper in Malaysia after conversion at the market rate.</p>
</div>
<div class="tab-panel" data-panel="rel">
$$E(S_1) = S_0 \times \frac{1 + \pi_{home}}{1 + \pi_{foreign}} \quad\text{(exact)}$$
$$E(S_1) \approx S_0 \times (1 + \pi_{home} - \pi_{foreign}) \quad\text{(approximate)}$$
<p>The currency with <strong>higher inflation depreciates</strong>, by approximately the inflation differential.</p>
</div>
<div class="tab-panel" data-panel="w">
<p><strong>Lecturer (Week 5):</strong> S = RM4.20, Malaysia 3%, US 1%. Approximate: 4.20 × 1.02 = RM<span class="num" data-check="fx.pppApprox(4.20,0.03,0.01)" data-dp="4">4.2840</span>; exact: 4.20 × 1.03/1.01 = RM<span class="num" data-check="fx.pppExact(4.20,0.03,0.01)" data-dp="4">4.2832</span>.</p>
<p><strong>Week 10:</strong> S = RM4.50, Malaysia 4%, US 2%: exact RM<span class="num" data-check="fx.pppExact(4.50,0.04,0.02)" data-dp="4">4.5882</span>/USD.</p>
<p><strong>Past-paper style:</strong> one year ago S = RM4.20; US inflation was 5% <em>higher</em> than Malaysia's. Relative PPP: the USD should depreciate about 5%, to 4.20 × 0.95 = RM<span class="num" data-check="4.20*(1-0.05)" data-dp="4">3.9900</span>. The actual rate is RM4.23, about <span class="num" data-check="(4.23/(4.20*0.95)-1)*100" data-dp="2">6.02</span>% above the PPP rate, so <strong>relative PPP did not hold</strong>.</p>
</div>
<div class="tab-panel" data-panel="cross">
<p>Past-paper style: the pound is USD1.80 and the Swiss franc is GBP0.30. The franc in USD = 0.30 × 1.80 = USD<span class="num" data-check="1.80*0.30" data-dp="4">0.5400</span>. With US inflation 1% and Swiss inflation 5%, PPP expects the franc in one year at</p>
$$0.54 \times \frac{1.01}{1.05}$$
<p>= USD<span class="num" data-check="fx.pppExact(1.80*0.30,0.01,0.05)" data-dp="4">0.5194</span>/CHF. The franc depreciates because Swiss inflation is higher. The UK figures and the interest rates in the question are distractors.</p>
</div>
</section>

<figure class="widget" data-widget="ppp"></figure>

<section class="scenarios">
<div class="scenario"><h4>Malaysia 2%, US 3% inflation, spot RM4.40. Direction?</h4><button class="reveal">Show</button><div class="reveal-body">The USD (higher inflation) depreciates: $E(S_1) = 4.40 \times \frac{1.02}{1.03}$ = RM<span class="num" data-check="fx.pppExact(4.40,0.02,0.03)" data-dp="4">4.3573</span>/USD, a ringgit appreciation.</div></div>
<div class="scenario"><h4>What general forecast does PPP give for currencies of high-inflation countries?</h4><button class="reveal">Show</button><div class="reveal-body">They are expected to <strong>depreciate</strong> against low-inflation currencies, approximately by the inflation differential, because their purchasing power is falling faster.</div></div>
</section>

<section class="exam-lens">
<ul>
<li>SF4–5: "inflation differentials and exchange-rate movements" and "the exact relative PPP relationship". Show both approximate and exact if unsure which is wanted, and label them.</li>
<li>Big Mac questions: compute the implied PPP rate, then the over/undervaluation, then <em>evaluate</em> PPP (it ignores non-traded inputs and local taxes).</li>
<li>"Two methods to test PPP": (1) compare the exchange-rate changes with inflation differentials over time (a regression); (2) compare prices of identical baskets or goods (e.g. Big Mac) across countries.</li>
</ul>
</section>

<section class="quick-check">
<p>Spot RM4.60/USD; Malaysian inflation 3.5%, US 2.5%. Exact expected spot in one year?</p>
<button class="reveal">Reveal</button><div class="reveal-body">$4.60 \times \frac{1.035}{1.025}$ = RM<span class="num" data-check="fx.pppExact(4.60,0.035,0.025)" data-dp="4">4.6449</span>/USD. Practise with <a data-drill="d7">Drill D7</a> and <a data-drill="d8">Drill D8</a>.</div>
</section>`);
