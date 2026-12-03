IFM.page('ch6-loan', String.raw`<header class="page-header"><span class="eyebrow">CH6 · LESSON 5 OF 7</span><h2>Foreign loan repayment: the full ringgit cost</h2><p class="summary">Convert a foreign-currency loan's principal plus interest back into ringgit at the spot rate prevailing on repayment, then compare it with the domestic loan (Study Focus 14).</p></header>

<section class="big-story">
<p>A USD loan at 6% or a ringgit loan at 4%? On interest alone the ringgit loan already wins. But firms are often tempted the other way, by a <em>lower</em> foreign rate. Either way, the nominal rate is only half the story.</p>
<p>A loan <strong>denominated in USD</strong> must be repaid in USD. Its ringgit cost depends on the exchange rate <strong>on the repayment date</strong>, so the true cost is interest <em>plus</em> the change in the exchange rate.</p>
</section>

<section class="concept-tabs">
<div class="tabs" role="tablist"><button class="tab" data-tab="f">Formula</button><button class="tab" data-tab="w">Worked example</button><button class="tab" data-tab="split">Where the extra cost comes from</button><button class="tab" data-tab="eff">Effective rate</button></div>
<div class="tab-panel" data-panel="f">
$$\text{RM loan repayment} = P_{USD} \times S_0 \times (1 + i_{MY})$$
$$\text{USD loan repayment in RM} = P_{USD} \times (1 + i_{US}) \times S_1$$
<p>$S_0$ = spot today (RM/USD), $S_1$ = spot when the loan is repaid (forecast or actual). For a term shorter than a year, use $i \times t$.</p>
</div>
<div class="tab-panel" data-panel="w">
<p>Funding need USD1,000,000 for one year; $S_0$ = RM4.50; $i_{MY}$ = 4%; $i_{US}$ = 6%; forecast $S_1$ = RM4.70.</p>
<table><tr><th>Loan</th><th>Working</th><th>RM repayment</th></tr>
<tr><td>RM loan</td><td>1,000,000 × 4.50 = RM4,500,000; × 1.04</td><td>RM<span class="num" data-check="fx.loanCosts({principalForeign:1e6,S0:4.50,iHome:0.04,iForeign:0.06,Sfuture:4.70}).domesticRepayHome" data-dp="0">4,680,000</span> (certain)</td></tr>
<tr><td>USD loan</td><td>1,000,000 × 1.06 = USD1,060,000; × 4.70</td><td>RM<span class="num" data-check="fx.loanCosts({principalForeign:1e6,S0:4.50,iHome:0.04,iForeign:0.06,Sfuture:4.70}).foreignRepayHome" data-dp="0">4,982,000</span> (exposed to FX risk)</td></tr></table>
<p><strong>Additional repayment cost</strong> of the USD loan: RM<span class="num" data-check="fx.loanCosts({principalForeign:1e6,S0:4.50,iHome:0.04,iForeign:0.06,Sfuture:4.70}).extraCost" data-dp="0">302,000</span>.</p>
<div class="callout"><h4>Same loan, second version: forecast RM4.65</h4><p>The currency risk refresher deck (<a href="#refresher" data-nav="refresher">confirmed for the final</a>) repeats this comparison with a forecast spot of RM4.65. USD loan: 1,060,000 × 4.65 = RM<span class="num" data-check="fx.loanCosts({principalForeign:1e6,S0:4.50,iHome:0.04,iForeign:0.06,Sfuture:4.65}).foreignRepayHome" data-dp="0">4,929,000</span>, against RM4,680,000 for the RM loan, an additional repayment cost of RM<span class="num" data-check="fx.loanCosts({principalForeign:1e6,S0:4.50,iHome:0.04,iForeign:0.06,Sfuture:4.65}).extraCost" data-dp="0">249,000</span>. The RM loan is still cheaper: never choose a funding currency on nominal interest rates alone; compare the expected cost denominated in the home currency.</p></div>
</div>
<div class="tab-panel" data-panel="split">
<table><tr><th>Component</th><th>Working</th><th>RM</th></tr>
<tr><td>Interest differential (at unchanged spot)</td><td>1,060,000 × 4.50 − 4,680,000</td><td><span class="num" data-check="1060000*4.50-4680000" data-dp="0">90,000</span></td></tr>
<tr><td>Currency effect (ringgit depreciation)</td><td>1,060,000 × (4.70 − 4.50)</td><td><span class="num" data-check="1060000*(4.70-4.50)" data-dp="0">212,000</span></td></tr>
<tr><th>Total additional cost</th><th></th><th><span class="num" data-check="1060000*4.70-4680000" data-dp="0">302,000</span></th></tr></table>
<p>Separating the two makes your evaluation sharper: most of the extra cost comes from the <strong>exchange-rate movement</strong>, not the interest rate.</p>
</div>
<div class="tab-panel" data-panel="eff">
<p>Effective RM cost of borrowing USD:</p>
$$r_{eff} = (1 + i_{US}) \times \frac{S_1}{S_0} - 1 = 1.06 \times \frac{4.70}{4.50} - 1$$
<p>= <span class="num" data-check="(1.06*4.70/4.50-1)*100" data-dp="2">10.71</span>%, against a certain 4% on the RM loan. Comparing effective rates is a neat way to justify the recommendation.</p>
</div>
</section>

<figure class="widget" data-widget="loan"></figure>

<section class="scenarios">
<div class="scenario"><h4>The ringgit instead appreciates to RM4.40 by repayment.</h4><button class="reveal">Show</button><div class="reveal-body">USD loan = 1,060,000 × 4.40 = RM<span class="num" data-check="1060000*4.40" data-dp="0">4,664,000</span>, which is RM<span class="num" data-check="4680000-1060000*4.40" data-dp="0">16,000</span> below the RM loan. The appreciation more than offsets the higher USD interest rate, but nobody could guarantee it in advance.</div></div>
<div class="scenario"><h4>The firm has USD export revenue. Does that change the advice?</h4><button class="reveal">Show</button><div class="reveal-body">Yes. USD receivables can settle the USD loan directly, a <strong>natural hedge</strong> (matching the currency of funding to the currency of revenue), so the currency effect largely offsets.</div></div>
</section>

<section class="exam-lens">
<ul>
<li>"Calculate the <strong>currency loan repayment</strong> with interest using the spot rate and the <strong>additional loan repayment cost</strong>." Show both loans in RM, then the difference.</li>
<li>Label which cost is certain (RM loan) and which is exposed to exchange-rate risk (USD loan).</li>
<li>Split the extra cost into the interest differential and the currency effect for evaluation marks.</li>
</ul>
</section>

<section class="quick-check">
<p>USD500,000 for one year: RM rate 3.5%, USD rate 5%, spot RM4.40, forecast RM4.48. Additional cost of the USD loan?</p>
<button class="reveal">Reveal</button><div class="reveal-body">RM loan 500,000 × 4.40 × 1.035 = RM<span class="num" data-check="500000*4.40*1.035" data-dp="0">2,277,000</span>. USD loan 525,000 × 4.48 = RM<span class="num" data-check="500000*1.05*4.48" data-dp="0">2,352,000</span>. Additional cost RM<span class="num" data-check="500000*1.05*4.48-500000*4.40*1.035" data-dp="0">75,000</span>. Practise with <a data-drill="d14">Drill D14</a>.</div>
</section>`);
