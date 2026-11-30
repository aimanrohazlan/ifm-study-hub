IFM.page('ch6-decision', String.raw`<header class="page-header"><span class="eyebrow">CH6 · LESSON 7 OF 7</span><h2>The borrowing decision: interest gaps, inflation gaps and the exchange rate</h2><p class="summary">Use interest-rate and expected-inflation differentials to judge the likely exchange-rate movement, then decide where to borrow (Study Focus 15).</p></header>

<section class="big-story">
<p>The CFO asks one question: <em>"Should we borrow in ringgit or in dollars?"</em> The parity theories give the reasoning. Interest rates differ largely because expected inflation differs (Fisher). Inflation differences move exchange rates (PPP). So <strong>a low foreign interest rate usually comes with an expected appreciation of that currency</strong> (IFE), and that appreciation raises the RM cost of the loan.</p>
<p>Your job in the exam is to connect the three and then make a <strong>recommendation</strong>.</p>
</section>

<section class="concept-tabs">
<div class="tabs" role="tablist"><button class="tab" data-tab="p">What each theory says</button><button class="tab" data-tab="w">Week 10 numbers</button><button class="tab" data-tab="f">Decision framework</button></div>
<div class="tab-panel" data-panel="p">
<table><tr><th>Relationship</th><th>Statement</th><th>Implication for borrowing</th></tr>
<tr><td>Fisher effect</td><td>Nominal rate ≈ real rate + expected inflation</td><td>A high nominal rate signals high expected inflation</td></tr>
<tr><td>Relative PPP</td><td>The higher-inflation currency depreciates by about the inflation differential</td><td>That currency is expected to weaken</td></tr>
<tr><td>International Fisher Effect</td><td>The higher-interest currency depreciates by about the interest differential</td><td>Borrowing in a low-rate currency is offset by its expected appreciation</td></tr></table>
</div>
<div class="tab-panel" data-panel="w">
<ul>
<li>Interest: MY 4%, US 6%. The IFE expects the USD to change by $\frac{1.04}{1.06} - 1$ = <span class="num" data-check="fx.ifeChange(0.04,0.06)*100" data-dp="2">-1.89</span>%, to RM<span class="num" data-check="fx.breakEvenSpot(4.50,0.04,0.06)" data-dp="4">4.4151</span>.</li>
<li>Inflation: MY 4%, US 2%. PPP expects RM<span class="num" data-check="fx.pppExact(4.50,0.04,0.02)" data-dp="4">4.5882</span>, a ringgit <em>depreciation</em>.</li>
<li>The signals conflict because real rates differ: Malaysia $\frac{1.04}{1.04} - 1$ = <span class="num" data-check="fx.realRate(0.04,0.04)*100" data-dp="2">0.00</span>% vs US $\frac{1.06}{1.02} - 1$ = <span class="num" data-check="fx.realRate(0.06,0.02)*100" data-dp="2">3.92</span>%. The parity conditions don't all hold at once, which is why the company's own forecast (RM4.70) matters.</li>
<li>Both PPP (4.5882) and the forecast (4.70) exceed the break-even 4.4151, so <strong>borrow in RM</strong>.</li>
</ul>
</div>
<div class="tab-panel" data-panel="f">
<ol><li>Compute the break-even spot $S^*$.</li>
<li>Compare it with the expected spot (forecast, or the PPP/IFE expectation).</li>
<li>Weigh the risk: the RM loan cost is certain; the USD loan is exposed to ringgit depreciation.</li>
<li>Consider hedging: a forward on the USD repayment makes its cost equal the RM loan if IRP holds.</li>
<li>Match funding to revenue: if the firm earns USD, a USD loan is a natural hedge.</li>
<li>Recommend, with one sentence of justification.</li></ol>
</div>
</section>

<figure class="diagram"><svg viewBox="0 0 640 200" role="img" aria-label="Borrowing decision flow">
<g font-size="14" text-anchor="middle">
<rect x="10" y="70" width="150" height="60" rx="12" fill="none" stroke="currentColor" stroke-width="2"/><text x="85" y="96" font-weight="700">Compute S*</text><text x="85" y="116">S₀(1+i_MY)/(1+i_US)</text>
<rect x="210" y="70" width="170" height="60" rx="12" fill="none" stroke="currentColor" stroke-width="2"/><text x="295" y="96" font-weight="700">Expected spot vs S*</text><text x="295" y="116">forecast / PPP / IFE</text>
<rect x="440" y="10" width="190" height="60" rx="12" fill="none" stroke="currentColor" stroke-width="2"/><text x="535" y="36" font-weight="700">Above S*</text><text x="535" y="56">borrow RM (certain cost)</text>
<rect x="440" y="130" width="190" height="60" rx="12" fill="none" stroke="currentColor" stroke-width="2"/><text x="535" y="156" font-weight="700">Below S*</text><text x="535" y="176">USD loan, consider hedging</text>
<path d="M162 100 L206 100 M198 93 L208 100 L198 107 M382 90 L436 45 M382 110 L436 155" stroke="currentColor" stroke-width="3" fill="none"/></g></svg>
<figcaption>The whole decision in three moves.</figcaption></figure>

<section class="scenarios">
<div class="scenario"><h4>A Malaysian exporter earns USD. Its bank offers USD at 6% and RM at 4%.</h4><button class="reveal">Show</button><div class="reveal-body">A USD loan can still make sense: USD revenues settle the USD liability, creating a <strong>natural hedge</strong> that offsets the exchange-rate exposure.</div></div>
<div class="scenario"><h4>The bank quotes a 1-year forward of RM4.4151.</h4><button class="reveal">Show</button><div class="reveal-body">Borrowing USD and buying USD1,060,000 forward costs exactly RM4,680,000, the same as the RM loan. This is covered interest rate parity in action.</div></div>
<div class="scenario"><h4>Malaysian inflation is expected to rise sharply next year.</h4><button class="reveal">Show</button><div class="reveal-body">PPP implies further ringgit depreciation, which raises the RM cost of USD debt and strengthens the case for RM borrowing.</div></div>
</section>

<section class="exam-lens">
<ul>
<li>"Discuss the influence of interest-rate differentials and expected inflation on exchange-rate movements, and the implications for the company's international borrowing decision" (about 8–10 marks). Use: theory (Fisher, PPP, IFE) → apply the case numbers → $S^*$ vs expected spot → risk → recommendation.</li>
<li>Use the formal terms: <em>interest-rate differential</em>, <em>expected depreciation</em>, <em>exchange-rate exposure</em>, <em>offset</em>, <em>natural hedge</em>.</li>
</ul>
</section>

<section class="quick-check">
<p>One sentence: why is "the USD rate is lower, so borrow USD" a flawed argument?</p>
<button class="reveal">Reveal</button><div class="reveal-body">Because the interest-rate differential tends to be offset by the expected appreciation of the low-rate currency (IFE), so the effective RM cost of the foreign loan depends on the future spot, not the nominal rate alone.</div>
</section>`);
