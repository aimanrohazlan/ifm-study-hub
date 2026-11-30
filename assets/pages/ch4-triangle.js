IFM.page('ch4-triangle', String.raw`<header class="page-header"><span class="eyebrow">CH4 · LESSON 7 OF 7</span><h2>The parity triangle: how it all connects</h2><p class="summary">Interest rates, inflation and exchange rates are linked by IRP, PPP, the Fisher effect and the IFE. When they align, no riskless profit exists, which is why "borrow cheap, invest high" fails.</p></header>

<section class="big-story">
<p>A junior analyst says: <em>"Borrow yen at 1%, invest in Brazilian real at 10%, and use a forward to convert back. That's 9% with no risk."</em> It sounds clever. It isn't. Under interest rate parity the real trades at a forward discount of about 8%, so the "locked-in" profit disappears. To earn the 9% you'd have to leave the position <strong>uncovered</strong>, and then it isn't riskless.</p>
</section>

<section class="concept-tabs">
<div class="tabs" role="tablist"><button class="tab" data-tab="map">The links</button><button class="tab" data-tab="flaw">The analyst's flaw</button><button class="tab" data-tab="carry">Carry trade</button></div>
<div class="tab-panel" data-panel="map">
<table><tr><th>Link</th><th>Connects</th><th>Statement</th></tr>
<tr><td>IRP</td><td>interest differential ↔ forward premium</td><td>$\frac{F - S}{S} \approx i_h - i_f$</td></tr>
<tr><td>PPP</td><td>inflation differential ↔ expected spot change</td><td>$\frac{E(S_1) - S}{S} \approx \pi_h - \pi_f$</td></tr>
<tr><td>Fisher effect</td><td>interest differential ↔ inflation differential</td><td>$i_h - i_f \approx \pi_h - \pi_f$</td></tr>
<tr><td>IFE</td><td>interest differential ↔ expected spot change</td><td>$\frac{E(S_1) - S}{S} \approx i_h - i_f$</td></tr>
<tr><td>Forward as unbiased predictor</td><td>forward premium ↔ expected spot change</td><td>$F \approx E(S_1)$</td></tr></table>
</div>
<div class="tab-panel" data-panel="flaw">
<p>Japan 1%, Brazil 10%. IRP forward premium on the BRL (in JPY terms):</p>
$$\frac{F - S}{S} = \frac{1.01}{1.10} - 1$$
<p>= <span class="num" data-check="(1.01/1.10-1)*100" data-dp="2">-8.18</span>%.</p>
<ul><li><strong>Mechanism:</strong> the forward rate is priced from the interest differential; the higher-yield BRL is sold forward at a discount that adjusts for the extra 9%.</li>
<li><strong>Covered result:</strong> borrow JPY at 1%, convert, invest at 10%, sell BRL forward at the discount, and the net return ≈ 0 after repaying the yen.</li>
<li><strong>Arbitrage process:</strong> if the forward were mispriced, arbitrageurs' spot purchases and forward sales of BRL would move the rates back to parity.</li>
<li><strong>Conclusion:</strong> a 9% <em>riskless</em> profit contradicts IRP. Unhedged, it is a speculative carry trade exposed to BRL depreciation.</li></ul>
</div>
<div class="tab-panel" data-panel="carry">
<p><strong>Currency carry trade:</strong> borrow a low-interest currency, invest in a high-interest one, <em>without</em> covering the exchange risk. It profits only if the high-yield currency doesn't depreciate as much as the IFE predicts. Historically it can earn for long periods and then lose heavily in a crisis.</p>
</div>
</section>

<figure class="diagram"><svg viewBox="0 0 640 260" role="img" aria-label="Parity triangle: interest differential, inflation differential, exchange rate movement">
<g font-size="15" text-anchor="middle">
<rect x="230" y="10" width="180" height="50" rx="10" fill="none" stroke="currentColor" stroke-width="2"/><text x="320" y="41" font-weight="700">Interest differential</text>
<rect x="20" y="195" width="200" height="50" rx="10" fill="none" stroke="currentColor" stroke-width="2"/><text x="120" y="226" font-weight="700">Inflation differential</text>
<rect x="420" y="195" width="200" height="50" rx="10" fill="none" stroke="currentColor" stroke-width="2"/><text x="520" y="226" font-weight="700">Exchange-rate change</text>
<line x1="280" y1="62" x2="150" y2="192" stroke="currentColor" stroke-width="3"/><line x1="360" y1="62" x2="490" y2="192" stroke="currentColor" stroke-width="3"/><line x1="222" y1="220" x2="418" y2="220" stroke="currentColor" stroke-width="3"/>
<text x="170" y="120">Fisher effect</text><text x="480" y="120">IFE / IRP</text><text x="320" y="210">Relative PPP</text></g></svg>
<figcaption>Every corner is linked; move one and the others adjust.</figcaption></figure>

<section class="scenarios">
<div class="scenario"><h4>All parity conditions hold. What is the expected gain from borrowing in the low-rate currency?</h4><button class="reveal">Show</button><div class="reveal-body">Zero: the expected appreciation of the low-rate currency offsets the interest saving exactly (IFE).</div></div>
<div class="scenario"><h4>Which parity is an arbitrage condition, and which are only expectations?</h4><button class="reveal">Show</button><div class="reveal-body">Covered IRP is enforced by riskless arbitrage. PPP, the IFE and forward-as-predictor rely on expectations and hold only on average, in the long run.</div></div>
</section>

<section class="exam-lens">
<ul>
<li>"Explain the mechanism of international parity conditions linking exchange rates, price levels and interest rates" (10 marks): define each link, then show how one shock (e.g. higher Malaysian inflation) flows through all of them.</li>
<li>"Examine the flaw of the analyst's no-risk strategy using IRP" (10 marks): use the IRP mechanism, forward pricing and the arbitrage process, plus the numerical forward discount.</li>
</ul>
</section>

<section class="quick-check">
<p>One line: why can't covered interest arbitrage exploit a simple interest-rate differential?</p>
<button class="reveal">Reveal</button><div class="reveal-body">Because under IRP the forward premium/discount adjusts for the interest-rate differential, so the covered returns are equal and the differential yields no riskless profit.</div>
</section>`);
