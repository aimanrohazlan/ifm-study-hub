IFM.page('ch4-lop', String.raw`<header class="page-header"><span class="eyebrow">CH4 · LESSON 1 OF 7</span><h2>The law of one price and arbitrage</h2><p class="summary">Identical goods or assets should cost the same once converted into one currency. Arbitrage is what enforces it, and every parity relationship in this chapter is an application of that idea.</p></header>

<section class="big-story">
<p>A laptop sells for <strong>RM4,400</strong> in Kuala Lumpur and <strong>USD1,000</strong> in New York, with the ringgit at <strong>RM4.50/USD</strong>. Converted, the New York price is RM4,500. A trader who buys in KL and sells in New York earns RM<span class="num" data-check="1000*4.50-4400" data-dp="0">100</span> per laptop, ignoring costs.</p>
<p>If many traders do this, demand pushes the KL price up, supply pushes the New York price down, and buying ringgit to pay for KL laptops pushes the ringgit up. The gap closes. That self-correcting process is <strong>arbitrage</strong>, and the price relationship it enforces is the <strong>law of one price</strong>.</p>
</section>

<section class="concept-tabs">
<div class="tabs" role="tablist"><button class="tab" data-tab="lop">Law of one price</button><button class="tab" data-tab="arb">Arbitrage</button><button class="tab" data-tab="map">Where it leads</button></div>
<div class="tab-panel" data-panel="lop">
<p><strong>Law of one price:</strong> in competitive markets, free of transport costs and trade barriers, identical goods (or assets) sell for the same price when expressed in a common currency.</p>
$$P_{MY} = S \times P_{US} \quad\Rightarrow\quad S = \frac{P_{MY}}{P_{US}}$$
<p>Laptop example: implied rate = 4,400 ÷ 1,000 = RM<span class="num" data-check="4400/1000" data-dp="4">4.4000</span>/USD, versus a market rate of RM4.50: the ringgit is undervalued against this good.</p>
</div>
<div class="tab-panel" data-panel="arb">
<p><strong>Arbitrage:</strong> buying and selling the same asset simultaneously in different markets to earn a <strong>riskless profit</strong> from a price discrepancy, using no capital of one's own (or borrowed funds).</p>
<ul><li><strong>Locational:</strong> one currency quoted differently by two banks.</li>
<li><strong>Triangular:</strong> three currencies whose cross rate is inconsistent (CH3).</li>
<li><strong>Covered interest:</strong> interest rates and forward rates inconsistent with IRP (Lesson 3).</li></ul>
<p>Arbitrage activity itself adjusts prices until the opportunity disappears. That is why parity conditions should hold, apart from transaction costs.</p>
</div>
<div class="tab-panel" data-panel="map">
<table><tr><th>Applied to…</th><th>Gives</th></tr>
<tr><td>Deposits and forward contracts</td><td>Interest rate parity (IRP)</td></tr>
<tr><td>Baskets of goods</td><td>Purchasing power parity (PPP)</td></tr>
<tr><td>Real returns across countries</td><td>Fisher effect and International Fisher Effect</td></tr></table>
</div>
</section>

<figure class="diagram"><svg viewBox="0 0 640 170" role="img" aria-label="Arbitrage closes a price gap between two markets">
<g font-size="15" text-anchor="middle">
<rect x="20" y="40" width="200" height="90" rx="14" fill="none" stroke="currentColor" stroke-width="2"/><text x="120" y="72" font-weight="700">Kuala Lumpur</text><text x="120" y="96">RM4,400</text><text x="120" y="116">buy here (cheaper)</text>
<rect x="420" y="40" width="200" height="90" rx="14" fill="none" stroke="currentColor" stroke-width="2"/><text x="520" y="72" font-weight="700">New York</text><text x="520" y="96">USD1,000 = RM4,500</text><text x="520" y="116">sell here (dearer)</text>
<path d="M224 85 L414 85 M404 77 L416 85 L404 93" stroke="currentColor" stroke-width="3" fill="none"/><text x="320" y="72">arbitrage flow</text><text x="320" y="110">prices converge</text></g></svg>
<figcaption>Buying where the price is lower and selling where it is higher eliminates the gap.</figcaption></figure>

<section class="scenarios">
<div class="scenario"><h4>Shipping a laptop costs RM150. Is there still an arbitrage opportunity?</h4><button class="reveal">Show</button><div class="reveal-body">No. The RM100 price gap is smaller than the RM150 transaction cost, so the discrepancy persists. This is one reason the law of one price fails for goods.</div></div>
<div class="scenario"><h4>Why does the law of one price hold better for gold than for haircuts?</h4><button class="reveal">Show</button><div class="reveal-body">Gold is standardised and cheap to transport, so arbitrage is easy. Haircuts are non-tradable services, so no arbitrage can align their prices.</div></div>
</section>

<section class="exam-lens">
<ul>
<li>"Explain the law of one price" and "Explain arbitrage": 5 marks each in past papers. Give a definition, a numerical illustration, and the self-correcting mechanism.</li>
<li>Use the terms <em>riskless profit</em>, <em>price discrepancy</em>, <em>simultaneous purchase and sale</em>.</li>
</ul>
</section>

<section class="quick-check">
<p>Gold is USD2,000/oz in New York and RM9,300/oz in KL; spot is RM4.60/USD. Where do you buy?</p>
<button class="reveal">Reveal</button><div class="reveal-body">New York gold in RM = 2,000 × 4.60 = RM<span class="num" data-check="2000*4.60" data-dp="0">9,200</span> &lt; RM9,300, so buy in New York and sell in KL: RM100 per ounce before transaction costs.</div>
</section>`);
