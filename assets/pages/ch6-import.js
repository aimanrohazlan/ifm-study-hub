IFM.page('ch6-import', String.raw`<header class="page-header"><span class="eyebrow">CH6 · LESSON 3 OF 7</span><h2>Spot vs forecast vs forward: the importer's three numbers</h2><p class="summary">Convert the USD payable at each rate, compare, then judge the forward contract's advantages and limitations (Study Focus 11 and 12).</p></header>

<section class="big-story">
<p>The finance team writes three numbers on the whiteboard. <strong>Today's spot</strong>: the RM equivalent if the payable were settled now. <strong>The forecast</strong>: what it will probably cost if they do nothing. <strong>The forward</strong>: what it <em>will</em> cost if they sign with the bank today.</p>
<p>Only the forward is contractually locked in. The question is whether that certainty is worth its opportunity cost.</p>
</section>

<section class="concept-tabs">
<div class="tabs" role="tablist"><button class="tab" data-tab="f">Formula</button><button class="tab" data-tab="w">Worked example</button><button class="tab" data-tab="pc">Forward: pros and limits</button></div>
<div class="tab-panel" data-panel="f">
$$\text{RM cost} = \text{USD amount} \times \text{rate (RM per USD)}$$
<ul><li><strong>Spot today</strong>: a budget benchmark only. That rate isn't available on the payment date.</li>
<li><strong>Forecast spot</strong>: the expected cost if unhedged. It is uncertain.</li>
<li><strong>Forward rate</strong>: the locked-in cost. It is certain.</li></ul>
</div>
<div class="tab-panel" data-panel="w">
<p>USD200,000 payable in 3 months; spot RM4.50, forecast RM4.70, forward RM4.55.</p>
<table><tr><th>Rate</th><th>Working</th><th>RM cost</th></tr>
<tr><td>Spot (benchmark)</td><td>200,000 × 4.50</td><td>RM<span class="num" data-check="fx.importerCosts(200000,{spot:4.50,forecast:4.70,forward:4.55}).spot" data-dp="0">900,000</span></td></tr>
<tr><td>Forecast (unhedged)</td><td>200,000 × 4.70</td><td>RM<span class="num" data-check="fx.importerCosts(200000,{spot:4.50,forecast:4.70,forward:4.55}).forecast" data-dp="0">940,000</span></td></tr>
<tr><td>Forward (hedged)</td><td>200,000 × 4.55</td><td>RM<span class="num" data-check="fx.importerCosts(200000,{spot:4.50,forecast:4.70,forward:4.55}).forward" data-dp="0">910,000</span></td></tr></table>
<p>The forward is expected to save RM<span class="num" data-check="200000*(4.70-4.55)" data-dp="0">30,000</span> against the forecast <em>and</em> eliminates the transaction exposure by locking in the RM cost, so the importer should hedge.</p>
<div class="callout"><h4>Same case, second version: forecast RM4.65</h4><p>The currency risk refresher deck (<a href="#refresher" data-nav="refresher">confirmed for the final</a>) uses the same payable, spot and forward but a forecast spot of RM4.65. Unhedged cost: 200,000 × 4.65 = RM<span class="num" data-check="fx.importerCosts(200000,{spot:4.50,forecast:4.65,forward:4.55}).forecast" data-dp="0">930,000</span>. Hedged cost is still RM<span class="num" data-check="fx.importerCosts(200000,{spot:4.50,forecast:4.65,forward:4.55}).forward" data-dp="0">910,000</span>, so the forward is expected to save RM<span class="num" data-check="200000*(4.65-4.55)" data-dp="0">20,000</span>. The decision is the same: hedge whenever the forward rate is below the forecast spot. Read the forecast from the question; do not assume 4.70.</p></div>
</div>
<div class="tab-panel" data-panel="pc">
<table><tr><th>Advantages</th><th>Limitations</th></tr>
<tr><td>Locks the RM cost: budget certainty</td><td>It is an <strong>obligation</strong>; the importer must buy at RM4.55 even if spot falls</td></tr>
<tr><td>No upfront premium (unlike an option)</td><td>Opportunity cost if the ringgit strengthens</td></tr>
<tr><td>Tailored amount and date with the bank</td><td>Counterparty/credit risk; the bank may require a credit line</td></tr>
<tr><td>Protects the margin on goods already priced</td><td>Hard to unwind if the shipment is cancelled or delayed</td></tr></table>
</div>
</section>

<figure class="widget" data-widget="importer"></figure>

<section class="scenarios">
<div class="scenario"><h4>The importer hedged at RM4.55 and spot ends at RM4.40. Was the hedge a mistake?</h4><button class="reveal">Show</button><div class="reveal-body">It paid RM<span class="num" data-check="200000*(4.55-4.40)" data-dp="0">30,000</span> more than unhedged would have, which is the <strong>opportunity cost</strong>. But a hedge buys certainty, not profit. The decision was right on the information available.</div></div>
<div class="scenario"><h4>Spot ends at RM4.90. What did the forward save?</h4><button class="reveal">Show</button><div class="reveal-body">200,000 × (4.90 − 4.55) = RM<span class="num" data-check="200000*(4.90-4.55)" data-dp="0">70,000</span> compared with staying unhedged.</div></div>
<div class="scenario"><h4>"Let's just use RM900,000 in the budget." Fine?</h4><button class="reveal">Show</button><div class="reveal-body">No. RM4.50 is today's rate and won't be available in 3 months unless the company pays now (or uses a money-market hedge). Budget at the forward rate (certain) or the forecast (uncertain).</div></div>
</section>

<section class="exam-lens">
<ul>
<li>"Determine the currency equivalent of the import payment using the current spot, the forecasted future spot and the forward rate": three lines of working, each with RM and units.</li>
<li>"Evaluate the importer's exposure, considering the advantages and limitations of a forward contract": state that the importer is short USD, give 2–3 advantages and 2–3 limitations, then make a recommendation.</li>
<li>An option alternative: a USD <strong>call</strong> caps the cost but needs a premium. See <a data-nav="ch5-choosing">Choosing the hedge</a>.</li>
</ul>
</section>

<section class="quick-check">
<p>USD80,000 payable. Forecast RM4.62, forward RM4.66. Which is cheaper, and would a risk-averse importer still hedge?</p>
<button class="reveal">Reveal</button><div class="reveal-body">Forecast RM<span class="num" data-check="80000*4.62" data-dp="0">369,600</span> vs forward RM<span class="num" data-check="80000*4.66" data-dp="0">372,800</span>. Unhedged is expected to be RM3,200 cheaper, but that's only a forecast. A risk-averse importer may pay that small premium for certainty. Practise with <a data-drill="d11">Drill D11</a>.</div>
</section>`);
