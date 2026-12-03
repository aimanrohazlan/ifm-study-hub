IFM.page('ch6-breakeven', String.raw`<header class="page-header"><span class="eyebrow">CH6 · LESSON 6 OF 7</span><h2>Break-even borrowing spot: when do both loans cost the same?</h2><p class="summary"><span class="beyond" title="Not in your lecturer's slides. Source: reported exam.">Beyond lecture slides · reported exam</span> Given the MYR and USD borrowing rates and today's spot, find the future spot at which the two loans cost the same in ringgit, then use it to choose the loan. This question type was reported from this semester's exam.</p></header>

<section class="big-story">
<p>A classmate's question this semester: <em>"Given MYR and USD borrowing rates, calculate the spot rate at which they break even."</em> Instead of guessing the future exchange rate, you work backwards: <strong>at what spot rate on the repayment date would the RM loan and the USD loan cost exactly the same?</strong></p>
<p>That threshold is the <strong>break-even spot, $S^*$</strong>. Compare any forecast with it and the decision follows at once.</p>
</section>

<section class="concept-tabs">
<div class="tabs" role="tablist"><button class="tab" data-tab="d">Derivation</button><button class="tab" data-tab="w">Worked example</button><button class="tab" data-tab="r">Decision rule</button><button class="tab" data-tab="irp">Link to IRP</button></div>
<div class="tab-panel" data-panel="d">
<p>Set the two RM repayments equal and solve for the future spot:</p>
$$P \times S_0 \times (1 + i_{MY}t) = P \times (1 + i_{US}t) \times S^*$$
$$S^* = S_0 \times \frac{1 + i_{MY}t}{1 + i_{US}t}$$
<p>The principal $P$ cancels, so the break-even doesn't depend on the loan size.</p>
</div>
<div class="tab-panel" data-panel="w">
<p><strong>Week 10 numbers:</strong> $S_0$ = 4.50, $i_{MY}$ = 4%, $i_{US}$ = 6%: $S^* = 4.50 \times \frac{1.04}{1.06}$ = RM<span class="num" data-check="fx.breakEvenSpot(4.50,0.04,0.06)" data-dp="4">4.4151</span>/USD.</p>
<p><strong>Six-month variant:</strong> $S_0$ = 4.40, MYR 3.5% p.a., USD 5% p.a., 6 months: $S^* = 4.40 \times \frac{1 + 0.035 \times 0.5}{1 + 0.05 \times 0.5}$ = RM<span class="num" data-check="fx.breakEvenSpot(4.40,0.035,0.05,0.5)" data-dp="4">4.3678</span>/USD.</p>
</div>
<div class="tab-panel" data-panel="r">
<table><tr><th>Expected spot at repayment</th><th>Lower-cost loan</th><th>Why</th></tr>
<tr><td>Above $S^*$ (ringgit weaker than $S^*$)</td><td>RM loan</td><td>The ringgit depreciation more than offsets the USD interest advantage, or adds to its disadvantage</td></tr>
<tr><td>Below $S^*$ (ringgit stronger)</td><td>USD loan</td><td>The ringgit appreciation reduces the RM cost of repaying USD</td></tr>
<tr><td>Equal to $S^*$</td><td>Indifferent</td><td>Both cost the same in RM</td></tr></table>
<p>Week 10: forecast 4.70 &gt; 4.4151, so the <strong>RM loan</strong> has the lower cost.</p>
</div>
<div class="tab-panel" data-panel="irp">
<p>$S^*$ uses exactly the same formula as the <strong>covered IRP forward rate</strong>. Two consequences:</p>
<ul><li>If the firm borrows USD and <strong>hedges</strong> the repayment with a forward at the IRP rate, the RM cost equals the RM loan exactly. Covered borrowing earns no riskless saving.</li>
<li>Under the <strong>International Fisher Effect</strong>, the market's expected future spot equals $S^*$, so in expectation neither loan is cheaper. Any advantage comes only from a forecast that disagrees with the market.</li></ul>
</div>
</section>

<figure class="widget" data-widget="loan"></figure>

<section class="scenarios">
<div class="scenario"><h4>MYR 3.8%, USD 5.2%, spot RM4.42. Break-even?</h4><button class="reveal">Show</button><div class="reveal-body">$S^* = 4.42 \times \frac{1.038}{1.052}$ = RM<span class="num" data-check="fx.breakEvenSpot(4.42,0.038,0.052)" data-dp="4">4.3612</span>/USD. The USD loan only has a lower cost if the ringgit <em>appreciates</em> below this level.</div></div>
<div class="scenario"><h4>Same rates, forecast RM4.30, USD500,000 needed.</h4><button class="reveal">Show</button><div class="reveal-body">4.30 &lt; 4.3612, so the <strong>USD loan</strong> has the lower cost: RM<span class="num" data-check="fx.loanCosts({principalForeign:500000,S0:4.42,iHome:0.038,iForeign:0.052,Sfuture:4.30}).foreignRepayHome" data-dp="0">2,261,800</span> vs RM<span class="num" data-check="fx.loanCosts({principalForeign:500000,S0:4.42,iHome:0.038,iForeign:0.052,Sfuture:4.30}).domesticRepayHome" data-dp="0">2,293,980</span>, a saving of RM<span class="num" data-check="-fx.loanCosts({principalForeign:500000,S0:4.42,iHome:0.038,iForeign:0.052,Sfuture:4.30}).extraCost" data-dp="0">32,180</span>, provided the forecast is realised.</div></div>
<div class="scenario"><h4>What USD rate would make RM4.47 the break-even (S₀ 4.50, MYR 4%)?</h4><button class="reveal">Show</button><div class="reveal-body">Solve $4.50 \times 1.04 = 4.47 \times (1 + i_{US})$: $i_{US}$ = <span class="num" data-check="fx.breakEvenForeignRate(4.50,4.47,0.04)*100" data-dp="2">4.70</span>%.</div></div>
</section>

<section class="exam-lens">
<ul>
<li>Write the equality first (both loans in RM), then solve. The derivation itself earns method marks.</li>
<li>Give $S^*$ to 4 decimal places with units (RM/USD), then <strong>interpret</strong>: "If the spot at repayment ends above RM__/USD, the RM loan has the lower cost." When the USD rate is higher than the RM rate, $S^*$ lies <em>below</em> today's spot, so the USD loan only wins if the ringgit appreciates.</li>
<li>For terms shorter than a year, scale per-annum rates by $t$ before dividing.</li>
</ul>
</section>

<section class="quick-check">
<p>Spot RM4.60, MYR rate 3%, USD rate 4.5% (one year). Break-even spot, and which loan if you forecast RM4.58?</p>
<button class="reveal">Reveal</button><div class="reveal-body">$S^* = 4.60 \times \frac{1.03}{1.045}$ = RM<span class="num" data-check="fx.breakEvenSpot(4.60,0.03,0.045)" data-dp="4">4.5340</span>/USD. Forecast 4.58 is above it, so the <strong>RM loan</strong> has the lower cost. Practise with <a data-drill="d16">Drill D16</a>.</div>
</section>`);
