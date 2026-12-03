IFM.page('ch4-fisher', String.raw`<header class="page-header"><span class="eyebrow">CH4 · LESSON 6 OF 7</span><h2>The Fisher effect and the International Fisher Effect</h2><p class="summary">Nominal interest rates compensate for expected inflation (Fisher), so interest-rate differentials signal expected exchange-rate movements (IFE) (Study Focus 7, 8 and 9).</p></header>

<section class="big-story">
<p>A lender who wants a 3% real return and expects 4% inflation won't accept 3%. By the end of the year 4% of the money's purchasing power is gone. So the lender asks for about <strong>7%</strong>. That is the Fisher effect: <strong>nominal rate ≈ real rate + expected inflation</strong>.</p>
<p>Take it across borders. If real rates are similar everywhere, a country with a higher interest rate must have higher expected inflation, and by PPP its currency should depreciate. That is the <strong>International Fisher Effect</strong>.</p>
</section>

<section class="concept-tabs">
<div class="tabs" role="tablist"><button class="tab" data-tab="fe">Fisher effect</button><button class="tab" data-tab="ex">Approx vs exact</button><button class="tab" data-tab="ife">IFE</button><button class="tab" data-tab="pp">Past-paper style</button></div>
<div class="tab-panel" data-panel="fe">
$$1 + i = (1 + r)(1 + \pi^e)$$
<p>$i$ = nominal rate, $r$ = real rate, $\pi^e$ = expected inflation. Real rate from nominal: $r = \frac{1 + i}{1 + \pi^e} - 1$.</p>
</div>
<div class="tab-panel" data-panel="ex">
<p><strong>Approximate:</strong> $i \approx r + \pi^e$. <strong>Exact:</strong> $i = (1 + r)(1 + \pi^e) - 1$.</p>
<table><tr><th>Case</th><th>Approximate</th><th>Exact</th></tr>
<tr><td>Week 5: r 2%, π 3%</td><td><span class="num" data-check="fx.fisherApprox(0.02,0.03)*100" data-dp="2">5.00</span>%</td><td><span class="num" data-check="fx.fisherExact(0.02,0.03)*100" data-dp="2">5.06</span>%</td></tr>
<tr><td>Week 10: r 3%, π 4%</td><td><span class="num" data-check="fx.fisherApprox(0.03,0.04)*100" data-dp="2">7.00</span>%</td><td><span class="num" data-check="fx.fisherExact(0.03,0.04)*100" data-dp="2">7.12</span>%</td></tr></table>
<p>The gap is the cross term $r \times \pi^e$. It matters more when rates are high.</p>
<p>With a common real rate of 3%, Malaysia (π 4%) needs <span class="num" data-check="fx.fisherExact(0.03,0.04)*100" data-dp="2">7.12</span>% and the US (π 2%) needs <span class="num" data-check="fx.fisherExact(0.03,0.02)*100" data-dp="2">5.06</span>%. A 2 percentage point inflation gap gives a <span class="num" data-check="(fx.fisherExact(0.03,0.04)-fx.fisherExact(0.03,0.02))*100" data-dp="2">2.06</span> percentage point nominal rate gap. In practice nominal rates also carry sovereign and liquidity risk premiums, so the link holds only approximately.</p>
</div>
<div class="tab-panel" data-panel="ife">
$$\frac{E(S_1) - S_0}{S_0} = \frac{1 + i_{home}}{1 + i_{foreign}} - 1 \approx i_{home} - i_{foreign}$$
<p>The <strong>higher-interest currency is expected to depreciate</strong> by approximately the interest-rate differential, which offsets its higher interest. Week 10: $\frac{1.04}{1.06} - 1$ = <span class="num" data-check="fx.ifeChange(0.04,0.06)*100" data-dp="2">-1.89</span>%: the USD is expected to depreciate to about RM4.4151.</p>
</div>
<div class="tab-panel" data-panel="pp">
<p><strong>PPP:</strong> US (home) inflation 2%, UK 5%: GBP expected change $\frac{1.02}{1.05} - 1$ = <span class="num" data-check="fx.ifeChange(0.02,0.05)*100" data-dp="2">-2.86</span>%: the pound depreciates.</p>
<p><strong>IFE:</strong> Japan 1%, Australia 4%: from the AUD holder's view the yen is expected to <strong>appreciate</strong> by $\frac{1.04}{1.01} - 1$ = <span class="num" data-check="(1.04/1.01-1)*100" data-dp="2">2.97</span>% against the AUD.</p>
</div>
</section>

<figure class="widget" data-widget="fisher"></figure>

<section class="scenarios">
<div class="scenario"><h4>Nominal rate 6%, expected inflation 2%. Exact real rate?</h4><button class="reveal">Show</button><div class="reveal-body">$\frac{1.06}{1.02} - 1$ = <span class="num" data-check="fx.realRate(0.06,0.02)*100" data-dp="2">3.92</span>% (approximate 4%).</div></div>
<div class="scenario"><h4>Why does the IFE often fail in the short run?</h4><button class="reveal">Show</button><div class="reveal-body">Real rates differ across countries, and capital flows chase higher yields (the carry trade), so high-interest currencies can <em>appreciate</em> for long periods.</div></div>
</section>

<section class="exam-lens">
<ul>
<li>SF7–8: "nominal and real interest rates based on the Fisher effect" and "approximate and exact nominal interest rates". Give both and label them.</li>
<li>SF9: link expected inflation differentials, nominal interest differentials and anticipated exchange-rate movements in one chain: Fisher → PPP → IFE.</li>
</ul>
</section>

<section class="quick-check">
<p>Real rate 2.5%, expected inflation 3.5%. Approximate and exact nominal rates?</p>
<button class="reveal">Reveal</button><div class="reveal-body">Approximate <span class="num" data-check="fx.fisherApprox(0.025,0.035)*100" data-dp="2">6.00</span>%; exact $(1.025)(1.035) - 1$ = <span class="num" data-check="fx.fisherExact(0.025,0.035)*100" data-dp="2">6.09</span>%. Practise with <a data-drill="d9">Drill D9</a> and <a data-drill="d10">Drill D10</a>.</div>
</section>`);
