IFM.page('ch4-irp', String.raw`<header class="page-header"><span class="eyebrow">CH4 · LESSON 2 OF 7</span><h2>Interest rate parity: the theoretical forward rate</h2><p class="summary">Under covered IRP, the forward premium or discount adjusts for the interest-rate differential, so hedged returns are equal across currencies (Study Focus 1 and 2).</p></header>

<section class="big-story">
<p>A US dollar deposit pays 6%; a ringgit deposit pays 4%. Why doesn't everyone convert ringgit into dollars, earn 6% and convert back? Because the dollar is <strong>sold forward at a discount</strong>. The forward rate is set so that the extra 2% interest is <em>exactly offset</em> when the dollars are converted back.</p>
<p>That is interest rate parity: <strong>a higher interest rate does not guarantee a higher hedged return</strong>.</p>
</section>

<section class="concept-tabs">
<div class="tabs" role="tablist"><button class="tab" data-tab="f">Formula</button><button class="tab" data-tab="w">Worked examples</button><button class="tab" data-tab="pd">Premium or discount</button><button class="tab" data-tab="why">Why it holds</button></div>
<div class="tab-panel" data-panel="f">
<p>With $S$ and $F$ quoted as <strong>home currency per 1 foreign</strong> (e.g. RM per USD):</p>
$$F = S \times \frac{1 + i_{home}}{1 + i_{foreign}}$$
<p>For a term of $t$ years with rates quoted per annum, use $1 + i \times t$ in both brackets.</p>
<p class="muted">Always check the quote direction first. If the rate is quoted as foreign per home, swap the brackets.</p>
</div>
<div class="tab-panel" data-panel="w">
<p><strong>Lecturer (Week 5):</strong> S = RM4.20, Malaysia 3%, US 5%: $F = 4.20 \times \frac{1.03}{1.05}$ = RM<span class="num" data-check="fx.irpForward(4.20,0.03,0.05)" data-dp="4">4.1200</span>/USD.</p>
<p><strong>Week 10:</strong> S = RM4.50, 4% vs 6%: F = RM<span class="num" data-check="fx.irpForward(4.50,0.04,0.06)" data-dp="4">4.4151</span>/USD.</p>
<p><strong>Three-month:</strong> S = RM4.45, Malaysia 3.2% p.a., US 5.0% p.a.: $F = 4.45 \times \frac{1 + 0.032 \times 0.25}{1 + 0.05 \times 0.25}$ = RM<span class="num" data-check="fx.irpForward(4.45,0.032,0.05,0.25)" data-dp="4">4.4302</span>/USD.</p>
</div>
<div class="tab-panel" data-panel="pd">
$$\text{Forward premium/discount} = \frac{F - S}{S} \times 100\%$$
<p>Week 10: $\frac{4.4151 - 4.50}{4.50}$ = <span class="num" data-check="fx.forwardPremium(fx.irpForward(4.50,0.04,0.06),4.50)*100" data-dp="2">-1.89</span>%: the USD trades at a <strong>forward discount</strong>.</p>
<p><strong>Rule:</strong> the currency with the <strong>higher interest rate trades at a forward discount</strong>; the lower-rate currency trades at a forward premium. The size is approximately the interest-rate differential.</p>
</div>
<div class="tab-panel" data-panel="why">
<p>If $F$ were above the parity value, investors would borrow ringgit, convert to USD, invest at 6% and sell USD forward at the high $F$, earning a riskless profit. Their forward sales of USD push $F$ down, and their spot purchases of USD push $S$ up, until parity is restored. If $F$ were too low, the reverse happens. This is <a data-nav="ch4-cia">covered interest arbitrage</a>.</p>
</div>
</section>

<figure class="widget" data-widget="cia"></figure>

<section class="scenarios">
<div class="scenario"><h4>Malaysian rates rise above US rates. What happens to the USD forward?</h4><button class="reveal">Show</button><div class="reveal-body">The USD (now the lower-interest currency) trades at a forward <strong>premium</strong>: F &gt; S.</div></div>
<div class="scenario"><h4>Spot RM4.30, MY 3%, US 3%. F?</h4><button class="reveal">Show</button><div class="reveal-body">F = S = RM4.30. With no interest-rate differential there is no premium or discount.</div></div>
</section>

<section class="exam-lens">
<ul>
<li>"Calculate the theoretical forward exchange rate using covered interest rate parity" (SF2): formula, substitution, 4 d.p., units, then premium/discount and its interpretation.</li>
<li>"Demonstrate the interest rate parity theory" (4 marks): explain that hedged returns are equal and the forward adjusts for the interest differential, with a short numerical demonstration.</li>
</ul>
</section>

<section class="quick-check">
<p>Spot RM4.38/USD, Malaysia 2.75%, US 4.25%, one year. Forward rate, and premium or discount?</p>
<button class="reveal">Reveal</button><div class="reveal-body">$F = 4.38 \times \frac{1.0275}{1.0425}$ = RM<span class="num" data-check="fx.irpForward(4.38,0.0275,0.0425)" data-dp="4">4.3170</span>/USD: the USD is at a forward discount. Practise with <a data-drill="d5">Drill D5</a>.</div>
</section>`);
