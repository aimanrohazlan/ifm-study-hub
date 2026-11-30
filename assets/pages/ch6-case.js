IFM.page('ch6-case', String.raw`<header class="page-header"><span class="eyebrow">CH6 · LESSON 1 OF 7</span><h2>The Week 10 case: one company, every focus point</h2><p class="summary">Your lecturer's Week 10 guide is one running RM/USD case. Its steps line up with all 15 Study Focus points, so the final is very likely to ask a chained question built the same way.</p></header>

<section class="big-story">
<p>Picture a Malaysian company in December. It has a <strong>USD200,000</strong> payable, denominated in US dollars, owed to an American supplier in three months, and it needs about <strong>USD1 million</strong> of short-term funding for a year. The ringgit is at <strong>RM4.50/USD</strong>.</p>
<p>The finance manager has to answer three questions in order: <em>What do interest rates and inflation say about where the ringgit is heading?</em> <em>What will the USD-denominated payable cost in ringgit, and should we hedge it?</em> <em>Should we borrow in ringgit or in dollars?</em> That chain, from <strong>theory → forecast → decision</strong>, is the whole of Week 10.</p>
</section>

<section class="concept-tabs">
<div class="tabs" role="tablist"><button class="tab" data-tab="nums">The numbers</button><button class="tab" data-tab="chain">The chain</button><button class="tab" data-tab="focus">Focus-point map</button></div>
<div class="tab-panel" data-panel="nums">
<table><tr><th>Input</th><th>Value</th><th>Used for</th></tr>
<tr><td>Spot today, $S_0$</td><td>RM4.50/USD</td><td>everything</td></tr>
<tr><td>Interest rate: Malaysia / US</td><td>4% / 6% p.a.</td><td>IRP forward, break-even, loans</td></tr>
<tr><td>Expected inflation: Malaysia / US</td><td>4% / 2%</td><td>relative PPP</td></tr>
<tr><td>Real interest rate (Malaysia)</td><td>3%</td><td>Fisher effect</td></tr>
<tr><td>USD payable</td><td>USD200,000 in 3 months</td><td>importer decision</td></tr>
<tr><td>Forecast spot in 3 months</td><td>RM4.70/USD</td><td>unhedged cost, loan cost</td></tr>
<tr><td>Bank forward rate</td><td>RM4.55/USD</td><td>hedged cost</td></tr>
<tr><td>Funding need</td><td>USD1,000,000 equivalent, 1 year</td><td>RM vs Eurocurrency loan</td></tr></table>
</div>
<div class="tab-panel" data-panel="chain">
<ol>
<li><strong>Theory.</strong> Covered IRP gives the forward: $F = 4.50 \times \frac{1.04}{1.06}$ = RM<span class="num" data-check="fx.irpForward(4.50,0.04,0.06)" data-dp="4">4.4151</span>/USD. Relative PPP gives the expected spot: $4.50 \times \frac{1.04}{1.02}$ = RM<span class="num" data-check="fx.pppExact(4.50,0.04,0.02)" data-dp="4">4.5882</span>/USD. Fisher gives the nominal rate: $(1.03)(1.04) - 1$ = <span class="num" data-check="fx.fisherExact(0.03,0.04)*100" data-dp="2">7.12</span>%.</li>
<li><strong>Forecast.</strong> The importer is short USD. At the forecast RM4.70 the payable costs RM<span class="num" data-check="200000*4.70" data-dp="0">940,000</span>; the forward locks RM<span class="num" data-check="200000*4.55" data-dp="0">910,000</span>.</li>
<li><strong>Decision.</strong> An RM loan repays RM<span class="num" data-check="fx.loanCosts({principalForeign:1e6,S0:4.50,iHome:0.04,iForeign:0.06,Sfuture:4.70}).domesticRepayHome" data-dp="0">4,680,000</span>; a USD loan repaid at RM4.70 costs RM<span class="num" data-check="fx.loanCosts({principalForeign:1e6,S0:4.50,iHome:0.04,iForeign:0.06,Sfuture:4.70}).foreignRepayHome" data-dp="0">4,982,000</span>. The USD loan costs RM<span class="num" data-check="fx.loanCosts({principalForeign:1e6,S0:4.50,iHome:0.04,iForeign:0.06,Sfuture:4.70}).extraCost" data-dp="0">302,000</span> more: it carries the <em>higher</em> interest rate (6% vs 4%), and the expected ringgit depreciation adds a currency loss on top.</li>
</ol>
</div>
<div class="tab-panel" data-panel="focus">
<table><tr><th>Step</th><th>Study Focus points</th><th>Lesson</th></tr>
<tr><td>IRP forward, premium/discount, covered returns</td><td>1, 2, 3</td><td><a data-nav="ch4-irp">Interest rate parity</a>, <a data-nav="ch4-cia">CIA</a></td></tr>
<tr><td>Relative PPP, exact formula, why it deviates</td><td>4, 5, 6</td><td><a data-nav="ch4-ppp">PPP</a>, <a data-nav="ch4-ppp-deviations">Why PPP fails</a></td></tr>
<tr><td>Fisher: real vs nominal, approx vs exact, IFE</td><td>7, 8, 9</td><td><a data-nav="ch4-fisher">Fisher and the IFE</a></td></tr>
<tr><td>Why the importer forecasts</td><td>10</td><td><a data-nav="ch6-why-forecast">Lesson 2</a></td></tr>
<tr><td>Spot vs forecast vs forward; forward pros and limits</td><td>11, 12</td><td><a data-nav="ch6-import">Lesson 3</a></td></tr>
<tr><td>Eurocurrency short-term financing</td><td>13</td><td><a data-nav="ch6-eurocurrency">Lesson 4</a></td></tr>
<tr><td>Loan repayment cost; break-even spot</td><td>14</td><td><a data-nav="ch6-loan">Lesson 5</a>, <a data-nav="ch6-breakeven">Lesson 6</a></td></tr>
<tr><td>Borrowing decision from interest and inflation gaps</td><td>15</td><td><a data-nav="ch6-decision">Lesson 7</a></td></tr></table>
</div>
</section>

<figure class="diagram"><svg viewBox="0 0 640 150" role="img" aria-label="Theory, forecast, decision roadmap">
<g font-size="15" text-anchor="middle">
<rect x="10" y="25" width="180" height="100" rx="14" fill="none" stroke="currentColor" stroke-width="2"/><text x="100" y="62" font-weight="700">THEORY</text><text x="100" y="86">IRP · PPP · Fisher</text><text x="100" y="106">what the markets imply</text>
<rect x="230" y="25" width="180" height="100" rx="14" fill="none" stroke="currentColor" stroke-width="2"/><text x="320" y="62" font-weight="700">FORECAST</text><text x="320" y="86">expected spot</text><text x="320" y="106">vs forward rate</text>
<rect x="450" y="25" width="180" height="100" rx="14" fill="none" stroke="currentColor" stroke-width="2"/><text x="540" y="62" font-weight="700">DECISION</text><text x="540" y="86">hedge the payable?</text><text x="540" y="106">RM or USD loan?</text>
<path d="M192 75 L226 75 M218 68 L228 75 L218 82 M412 75 L446 75 M438 68 L448 75 L438 82" stroke="currentColor" stroke-width="3" fill="none"/></g></svg>
<figcaption>Week 10 in one picture: each box feeds the next.</figcaption></figure>

<section class="scenarios">
<div class="scenario"><h4>The examiner changes the Malaysian interest rate to 5%. Which answers change?</h4><button class="reveal">Show</button><div class="reveal-body">The IRP forward, the RM loan repayment and the break-even spot (all use $i_{MY}$). PPP and the import costs don't change. Fisher only changes if they also change the real rate or inflation.</div></div>
<div class="scenario"><h4>Which figures are certain, and which are forecasts?</h4><button class="reveal">Show</button><div class="reveal-body">Certain: the forward cost (RM910,000) and the RM loan repayment (RM4,680,000). Forecasts: the unhedged cost (RM940,000) and the USD loan cost (RM4,982,000), which both depend on the future spot.</div></div>
<div class="scenario"><h4>The IRP forward and the loan break-even spot come out identical. Coincidence?</h4><button class="reveal">Show</button><div class="reveal-body">No. Both are $S_0 \times \frac{1+i_{MY}}{1+i_{US}}$. Borrowing USD and locking the repayment with a forward costs exactly the same as borrowing RM: covered IRP again. See <a data-nav="ch6-breakeven">Lesson 6</a>.</div></div>
</section>

<section class="exam-lens">
<ul>
<li>Expect <strong>one scenario with several parts</strong> worth 20 marks: a forward or PPP calculation, an importer comparison, an explanation of forwards or Eurocurrency, then a borrowing decision.</li>
<li>Write the formula, substitute, give units (RM/USD) and <strong>finish each part with a one-line interpretation</strong>. That line usually carries a mark.</li>
<li>Use 4 decimal places for exchange rates and say whether you used the exact or approximate formula.</li>
</ul>
</section>

<section class="quick-check">
<p>Without looking: which <strong>two</strong> Week 10 numbers are equal, and why?</p>
<button class="reveal">Reveal</button><div class="reveal-body">The covered IRP forward and the loan break-even spot, both RM4.4151/USD: same formula $S_0(1+i_{MY})/(1+i_{US})$. Then practise the whole chain in <a data-drill="d15">Drill D15</a>.</div>
</section>`);
