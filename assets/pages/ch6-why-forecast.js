IFM.page('ch6-why-forecast', String.raw`<header class="page-header"><span class="eyebrow">CH6 · LESSON 2 OF 7</span><h2>Why an importer forecasts the exchange rate</h2><p class="summary">An importer who owes foreign currency later is "short" that currency. Forecasting turns that risk into numbers the company can budget, price and hedge against (Study Focus 10).</p></header>

<section class="big-story">
<p>The goods arrive today; the invoice, <strong>denominated in USD</strong> (USD200,000), is settled in three months. The USD amount is fixed, but its <em>ringgit</em> equivalent is not. If the ringgit weakens from RM4.50 to RM4.70 before payday, the same payable costs RM<span class="num" data-check="200000*(4.70-4.50)" data-dp="0">40,000</span> more, which erodes the profit margin.</p>
<p>A forecast doesn't remove that risk. It tells the company <strong>how big the risk is</strong>, so it can set prices, plan cash and decide whether paying for a hedge is worth it.</p>
</section>

<section class="concept-tabs">
<div class="tabs" role="tablist"><button class="tab" data-tab="exp">The exposure</button><button class="tab" data-tab="why">Why forecast</button><button class="tab" data-tab="how">How to forecast</button></div>
<div class="tab-panel" data-panel="exp">
<p>An importer with a foreign-currency payable is <strong>short the foreign currency</strong>: it must buy USD later at an unknown price.</p>
<ul><li>Ringgit <strong>depreciates</strong> (RM per USD rises) → the payable costs more RM → an adverse movement for the importer.</li>
<li>Ringgit <strong>appreciates</strong> (RM per USD falls) → the payable costs less RM → a favourable movement for the importer.</li></ul>
<p>This is <strong>transaction exposure</strong>: a contracted foreign-currency cash flow whose home-currency value can change before settlement.</p>
</div>
<div class="tab-panel" data-panel="why">
<table><tr><th>Purpose</th><th>What the forecast is used for</th></tr>
<tr><td>Cash budgeting</td><td>How much RM to set aside for the payment date.</td></tr>
<tr><td>Pricing and margins</td><td>Set selling prices so the margin survives the expected RM cost of imports.</td></tr>
<tr><td>Hedging decision</td><td>Compare the expected unhedged cost with the forward (or option) cost and decide whether to lock it in.</td></tr>
<tr><td>Financing</td><td>Decide whether to borrow in RM or USD to fund working capital.</td></tr>
<tr><td>Performance evaluation</td><td>Separate managers' results from currency luck when comparing budget with actual.</td></tr></table>
</div>
<div class="tab-panel" data-panel="how">
<ul>
<li><strong>Efficient-market approach.</strong> Current prices already reflect available information, so the forward rate (or today's spot) is the best forecast.</li>
<li><strong>Fundamental approach.</strong> Use economic drivers: inflation differentials (PPP), interest differentials (IFE), growth and the balance of payments.</li>
<li><strong>Technical approach.</strong> Look for patterns in past prices, such as moving averages or head-and-shoulders.</li>
</ul>
<p>Every approach can be wrong, which is exactly why the hedge decision matters. More in <a data-nav="ch5-forecasting">Forecasting approaches</a>.</p>
</div>
</section>

<figure class="diagram"><svg viewBox="0 0 640 170" role="img" aria-label="Timeline from goods received today to payment in month three">
<g font-size="15" text-anchor="middle">
<line x1="60" y1="85" x2="580" y2="85" stroke="currentColor" stroke-width="3" stroke-dasharray="10 8"/>
<circle cx="60" cy="85" r="10" fill="currentColor"/><circle cx="580" cy="85" r="10" fill="currentColor"/>
<text x="60" y="50" font-weight="700">TODAY</text><text x="60" y="122">goods received</text><text x="60" y="142">spot RM4.50/USD</text>
<text x="580" y="50" font-weight="700">MONTH 3</text><text x="580" y="122">pay USD200,000</text><text x="580" y="142">spot = ?</text>
<text x="320" y="70">exposure window: the importer is short USD</text>
<text x="320" y="122">weaker RM → higher RM cost</text></g></svg>
<figcaption>The risk lives in the gap between the invoice date and the payment date.</figcaption></figure>

<section class="scenarios">
<div class="scenario"><h4>The ringgit strengthens to RM4.40 instead. Was forecasting pointless?</h4><button class="reveal">Show</button><div class="reveal-body">No. The ringgit cost falls to RM<span class="num" data-check="200000*4.40" data-dp="0">880,000</span>, but the company didn't know that in advance. The forecast's job was to size the risk and support the hedge decision, not to be exactly right.</div></div>
<div class="scenario"><h4>An importer prices its goods in RM using today's spot. What could go wrong?</h4><button class="reveal">Show</button><div class="reveal-body">If the ringgit depreciates before settlement, the RM cost of imports rises while selling prices are already fixed, so the profit margin is eroded. Forecasting (or hedging) protects the pricing decision.</div></div>
</section>

<section class="exam-lens">
<ul>
<li>Typical wording: "Explain the <strong>importance of foreign exchange forecasting</strong> in managing the financial risks of an importing company." Give 3–4 purposes, each tied to the importer.</li>
<li>Name the exposure: the importer is <strong>short USD</strong> and faces <strong>transaction exposure</strong>.</li>
<li>A strong answer says forecasts are uncertain, which is why they feed into the decision on whether to hedge.</li>
</ul>
</section>

<section class="quick-check">
<p>A Malaysian importer owes USD300,000 in 90 days. Spot is RM4.45; the forecast is RM4.60. By how much does the expected RM cost rise?</p>
<button class="reveal">Reveal</button><div class="reveal-body">USD300,000 × (4.60 − 4.45) = RM<span class="num" data-check="300000*(4.60-4.45)" data-dp="0">45,000</span>. Practise with <a data-drill="d11">Drill D11</a>.</div>
</section>`);
