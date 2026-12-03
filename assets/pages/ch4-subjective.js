IFM.page('ch4-subjective', String.raw`<header class="page-header"><span class="eyebrow">CH4 · SUBJECTIVE EXAM PREP</span><h2>International parity: exam-style questions</h2><p class="summary">Original questions modelled on the parity questions that appear in every past paper. Write your answer first, then compare with the model answer and marking guide.</p></header>

<div class="q-block">
<h3>Question 1 <span class="badge">20 marks</span></h3><p><span class="beyond" title="Not in your lecturer's slides. Source: past papers.">Beyond lecture slides · past papers</span> Big Mac index.</p>
<p>The implied purchasing power parity exchange rate from the Big Mac index is <strong>RM3.70/USD</strong>, while the market rate is <strong>RM4.45/USD</strong>.</p>
<div class="part"><p><strong>(a)</strong> Assess whether the ringgit is undervalued or overvalued against the USD, with supporting calculations. <span class="badge">6 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body">
<p>Valuation of the ringgit $= \frac{\text{PPP rate} - \text{market rate}}{\text{market rate}} = \frac{3.70 - 4.45}{4.45}$ = <span class="num" data-check="fx.bigMacValuation(3.70,4.45)*100" data-dp="2">-16.85</span>%.</p>
<p>The market requires RM4.45 per USD, but equal purchasing power implies only RM3.70. A Big Mac is therefore cheaper in Malaysia after conversion: the ringgit is <strong>undervalued by about 16.85%</strong> against the USD. Under PPP the ringgit should appreciate over the long run.</p>
<p class="muted"><strong>Marking guide:</strong> formula (1) + calculation (2) + correct conclusion (1) + explanation of what undervaluation means (2).</p></div></div>
<div class="part"><p><strong>(b)</strong> Evaluate PPP, as used by the Big Mac index, as a tool for assessing currency valuation. <span class="badge">6 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body">
<p><strong>Strengths:</strong> the Big Mac is a standardised good sold in many countries, so it is an intuitive, low-cost application of the law of one price, and it is useful for long-run valuation and living-standard comparisons.</p>
<p><strong>Limitations:</strong> the burger contains non-tradable inputs (rent, labour) whose prices differ with income levels; local taxes, tariffs and competition differ; and short-run exchange rates are driven by capital flows and interest rates rather than goods prices. Lower-income countries tend to look systematically "undervalued".</p>
<p><strong>Conclusion:</strong> a useful long-run indicator, not a reliable short-run forecast.</p>
<p class="muted"><strong>Marking guide:</strong> two strengths (2) + three limitations (3) + balanced conclusion (1).</p></div></div>
<div class="part"><p><strong>(c)</strong> One year ago the spot rate was RM4.30/USD. Over the year Malaysian inflation has been 3% higher than US inflation. (i) Estimate the current spot rate using relative PPP. (ii) The actual rate is RM4.45. Discuss whether it is aligned with relative PPP. <span class="badge">8 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body">
<p>(i) The ringgit should depreciate by approximately the 3% inflation differential: 4.30 × 1.03 = RM<span class="num" data-check="4.30*1.03" data-dp="4">4.4290</span>/USD.</p>
<p>(ii) The actual RM4.45 is <span class="num" data-check="(4.45/(4.30*1.03)-1)*100" data-dp="2">0.47</span>% above the PPP rate, so the ringgit is slightly weaker than PPP predicts, but the deviation is small: relative PPP <strong>broadly holds</strong> over this year. The remaining gap can be explained by capital outflows, interest-rate differentials, or BNM intervention.</p>
<p class="muted"><strong>Marking guide:</strong> (i) method and answer (4); (ii) comparison and % gap (2) + conclusion with reasons (2).</p></div></div>
</div>

<div class="q-block">
<h3>Question 2 <span class="badge">20 marks</span></h3>
<p>A US investor observes: spot <strong>USD0.7400/CAD</strong>; 90-day forward <strong>USD0.7450/CAD</strong>; 90-day interest rates (per annum) <strong>2.5%</strong> in the US and <strong>4.0%</strong> in Canada.</p>
<div class="part"><p><strong>(a)</strong> Explain the mechanism of covered interest rate parity. <span class="badge">5 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body"><p>Covered IRP states that the forward premium or discount adjusts for the interest-rate differential, so that hedged (covered) returns are equal across currencies: $F = S\frac{1 + i_{US}t}{1 + i_{CA}t}$. If the forward deviates, arbitrageurs borrow in one currency, invest in the other, and cover with a forward. Their spot and forward trades move $S$ and $F$ until parity is restored, so no riskless profit remains.</p>
<p class="muted"><strong>Marking guide:</strong> statement (1) + formula (1) + arbitrage mechanism (2) + equilibrium result (1).</p></div></div>
<div class="part"><p><strong>(b)</strong> Determine whether covered interest arbitrage is possible and, if so, how the US investor should execute it. <span class="badge">5 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body">
<p>IRP forward $= 0.74 \times \frac{1 + 0.025 \times 0.25}{1 + 0.04 \times 0.25}$ = USD<span class="num" data-check="fx.irpForward(0.74,0.025,0.04,0.25)" data-dp="4">0.7373</span>/CAD. The quoted forward (0.7450) is <strong>above</strong> parity: the CAD is overpriced forward.</p>
<p>Execution: (1) borrow USD at 2.5% p.a.; (2) convert to CAD at spot 0.7400; (3) deposit CAD at 4.0% p.a. for 90 days; (4) sell the CAD maturity value forward at 0.7450; (5) at maturity convert and repay the USD loan.</p>
<p class="muted"><strong>Marking guide:</strong> parity comparison (2) + correct direction (1) + four-step execution (2).</p></div></div>
<div class="part"><p><strong>(c)</strong> Evaluate the profit and percentage return on USD1,000,000. <span class="badge">5 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body">
<p>CAD bought: 1,000,000 ÷ 0.74 = CAD<span class="num" data-check="1e6/0.74" data-dp="2">1,351,351.35</span>. At maturity: × 1.01 = CAD<span class="num" data-check="1e6/0.74*1.01" data-dp="2">1,364,864.86</span>. Converted forward: × 0.745 = USD<span class="num" data-check="fx.cia({S:0.74,F:0.745,iHome:0.025,iForeign:0.04,amountHome:1e6,t:0.25}).foreignRouteValue" data-dp="2">1,016,824.32</span>.</p>
<p>USD loan repayment: 1,000,000 × 1.00625 = USD<span class="num" data-check="fx.cia({S:0.74,F:0.745,iHome:0.025,iForeign:0.04,amountHome:1e6,t:0.25}).homeValue" data-dp="2">1,006,250.00</span>. Profit = USD<span class="num" data-check="fx.cia({S:0.74,F:0.745,iHome:0.025,iForeign:0.04,amountHome:1e6,t:0.25}).profit" data-dp="2">10,574.32</span>.</p>
<p>Covered 90-day return on the invested funds = <span class="num" data-check="(fx.cia({S:0.74,F:0.745,iHome:0.025,iForeign:0.04,amountHome:1e6,t:0.25}).foreignRouteValue/1e6-1)*100" data-dp="2">1.68</span>% (about 6.73% annualised) versus 0.625% for 90 days in the US.</p>
<p class="muted"><strong>Marking guide:</strong> conversion and deposit (2) + forward conversion (1) + profit (1) + percentage return (1).</p></div></div>
<div class="part"><p><strong>(d)</strong> Explain why such profits may not be realised in practice. <span class="badge">5 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body"><p>Bid–ask spreads on spot and forward transactions; borrowing rates exceed deposit rates; capital controls or withholding taxes; counterparty and default risk; and the speed of arbitrage, as many traders acting at once quickly restore parity.</p>
<p class="muted"><strong>Marking guide:</strong> one mark per well-explained factor, up to 5.</p></div></div>
</div>

<div class="q-block">
<h3>Question 3 <span class="badge">10 marks</span></h3>
<p>Malaysian investors require a real return of <strong>2.5%</strong> and expect inflation of <strong>3%</strong>. The US nominal one-year rate is <strong>5%</strong>. Spot is <strong>RM4.45/USD</strong>.</p>
<div class="part"><p><strong>(a)</strong> Calculate the approximate and exact Malaysian nominal interest rates. <span class="badge">4 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body"><p>Approximate: 2.5% + 3% = <span class="num" data-check="fx.fisherApprox(0.025,0.03)*100" data-dp="2">5.50</span>%. Exact: (1.025)(1.03) − 1 = <span class="num" data-check="fx.fisherExact(0.025,0.03)*100" data-dp="3">5.575</span>%.</p>
<p class="muted"><strong>Marking guide:</strong> formula and answer for each (2 + 2).</p></div></div>
<div class="part"><p><strong>(b)</strong> Using the International Fisher Effect, determine the expected movement of the USD and the expected spot rate in one year. <span class="badge">6 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body">
<p>Expected change in the USD $= \frac{1.05575}{1.05} - 1$ = <span class="num" data-check="fx.ifeChange(fx.fisherExact(0.025,0.03),0.05)*100" data-dp="2">0.55</span>%. The USD is expected to <strong>appreciate</strong> slightly because Malaysia's nominal rate is higher, reflecting its higher expected inflation.</p>
<p>Expected spot = 4.45 × 1.005476 = RM<span class="num" data-check="4.45*(1+fx.ifeChange(fx.fisherExact(0.025,0.03),0.05))" data-dp="4">4.4744</span>/USD.</p>
<p class="muted"><strong>Marking guide:</strong> IFE formula (2) + direction with reason (2) + expected spot (2).</p></div></div>
</div>

<div class="q-block">
<h3>Question 4 <span class="badge">10 marks</span></h3>
<p>An analyst proposes borrowing Japanese yen at <strong>0.5%</strong> and investing in Australian dollar deposits at <strong>4.5%</strong>, using a one-year forward to convert the AUD back into JPY, claiming "a riskless 4% profit". Examine the flaw using interest rate parity.</p>
<button class="reveal">Model answer</button><div class="reveal-body">
<p><strong>IRP mechanism (3):</strong> covered returns must be equal across currencies, so the forward rate adjusts for the interest-rate differential.</p>
<p><strong>Forward pricing (3):</strong> the AUD forward discount against the JPY $= \frac{1.005}{1.045} - 1$ = <span class="num" data-check="(1.005/1.045-1)*100" data-dp="2">-3.83</span>%. Converting the AUD proceeds at this forward rate offsets the 4% interest advantage, so the covered return ≈ 0.5%, the same as the yen borrowing cost.</p>
<p><strong>Arbitrage process (2):</strong> if the forward discount were smaller, arbitrageurs would borrow JPY, buy AUD spot and sell AUD forward, pushing the spot AUD up and the forward AUD down until the profit disappeared.</p>
<p><strong>Conclusion (2):</strong> the 4% is only available <em>unhedged</em>, as a carry trade exposed to AUD depreciation, so it is not riskless.</p></div>
</div>`);
