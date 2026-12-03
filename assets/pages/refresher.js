IFM.page('refresher', String.raw`<header class="page-header"><span class="eyebrow">EXAM PREP · CONFIRMED FOR THE FINAL</span><h2>Currency risk refresher: every slide worked</h2><p class="summary">The lecturer has confirmed this 13-slide deck is examined in the final. It runs one Malaysian case through five frameworks: CIRP, relative PPP, the Fisher effect, forward hedging and Eurocurrency borrowing. Data used throughout: spot RM4.50/USD, $i_{RM}$ = 4%, $i_{USD}$ = 6%, expected inflation RM 4% and US 2%, real rate 3%, forecast spot RM4.65.</p></header>

<div class="callout warn"><h4>Watch the forecast spot</h4><p>This deck forecasts the future spot at <strong>RM4.65</strong>. The Week 10 guide uses RM4.70 for the same case. Always take the forecast from the question; the method is identical, only the figures change.</p></div>

<div class="card">
<h3>1 · Covered interest rate parity (slides 3–4)</h3>
$$F = S \times \frac{1 + i_{RM}}{1 + i_{USD}} = 4.50 \times \frac{1.04}{1.06}$$
<p>Forward rate = RM<span class="num" data-check="fx.irpForward(4.50,0.04,0.06)" data-dp="4">4.4151</span>/USD. Forward discount on the USD = $(4.4151 / 4.50 - 1) \times 100$ = <span class="num" data-check="fx.forwardPremium(fx.irpForward(4.50,0.04,0.06),4.50)*100" data-dp="2">-1.89</span>%.</p>
<table><tr><th>Path for RM4.50</th><th>Working</th><th>Ends with</th></tr>
<tr><td>Domestic deposit</td><td>RM4.50 × 1.04</td><td>RM<span class="num" data-check="4.50*1.04" data-dp="2">4.68</span></td></tr>
<tr><td>Foreign deposit, hedged</td><td>RM4.50 → USD1.00; × 1.06 = USD1.06; sold forward × 4.4151</td><td>RM<span class="num" data-check="1.06*fx.irpForward(4.50,0.04,0.06)" data-dp="2">4.68</span></td></tr></table>
<p><strong>Core premise:</strong> a domestic deposit and a fully hedged foreign-currency deposit yield the same home-currency return. The higher USD interest (6% against 4%) is exactly offset by the 1.89% forward discount, so there is no covered interest arbitrage.</p>
</div>

<div class="card">
<h3>2 · Relative purchasing power parity (slides 5–6)</h3>
<p>The currency with <strong>higher inflation is expected to depreciate</strong> by roughly the inflation differential.</p>
$$E(S_1) = S_0 \times \frac{1 + \pi_{RM}}{1 + \pi_{US}} = 4.50 \times \frac{1.04}{1.02}$$
<p>Expected spot = RM<span class="num" data-check="fx.pppExact(4.50,0.04,0.02)" data-dp="4">4.5882</span>/USD. Expected change = $(4.5882 / 4.50 - 1) \times 100$ = +<span class="num" data-check="(fx.pppExact(4.50,0.04,0.02)/4.50-1)*100" data-dp="2">1.96</span>%: the USD appreciates, so the <strong>ringgit depreciates</strong>.</p>
<p><strong>Why observed rates deviate from RPPP</strong> (a favourite theory part):</p>
<ol><li><strong>Capital flow shocks:</strong> interest-rate and monetary-policy shifts dominate goods-price signals in the short run.</li>
<li><strong>Market friction:</strong> trade barriers, transport costs and non-traded goods prevent perfect cross-border price arbitrage.</li>
<li><strong>Externalities:</strong> government intervention, speculative sentiment and differing consumption baskets.</li></ol>
<p>RPPP is a long-run equilibrium benchmark, not a guaranteed short-run forecast.</p>
</div>

<div class="card">
<h3>3 · The Fisher effect (slides 7–8)</h3>
<p>The nominal rate compensates for the real return and for expected inflation. Exact: $(1 + i) = (1 + r)(1 + \pi^e)$. Approximate: $i \approx r + \pi^e$.</p>
<table><tr><th>Real rate 3%</th><th>Exact</th><th>Approximate</th></tr>
<tr><td>Malaysia (π 4%)</td><td>(1.03 × 1.04) − 1 = <span class="num" data-check="fx.fisherExact(0.03,0.04)*100" data-dp="2">7.12</span>%</td><td>3 + 4 = <span class="num" data-check="fx.fisherApprox(0.03,0.04)*100" data-dp="0">7</span>%</td></tr>
<tr><td>United States (π 2%)</td><td>(1.03 × 1.02) − 1 = <span class="num" data-check="fx.fisherExact(0.03,0.02)*100" data-dp="2">5.06</span>%</td><td>3 + 2 = <span class="num" data-check="fx.fisherApprox(0.03,0.02)*100" data-dp="0">5</span>%</td></tr></table>
<p>A 2 percentage point inflation gap gives a <span class="num" data-check="(fx.fisherExact(0.03,0.04)-fx.fisherExact(0.03,0.02))*100" data-dp="2">2.06</span> percentage point nominal rate gap. Through the <strong>international Fisher effect</strong>, Malaysia's higher nominal rate signals expected ringgit depreciation.</p>
<p><strong>Required assumptions:</strong> comparable real returns in both countries, no capital controls, and no material sovereign or liquidity risk premium. <strong>The caveat:</strong> nominal rates do not reflect inflation alone; a risk premium wedge sits on top. Interest differentials inform expectations but do not guarantee actual spot changes: parity relations are approximate equilibrium conditions.</p>
</div>

<div class="card">
<h3>4 · Forward hedging an import payable (slides 9–10)</h3>
<p>Exposure: a <strong>USD200,000 payable in 3 months</strong> (short USD). The risk is that the ringgit depreciates. Spot RM4.50, forecast spot RM4.65, 3-month forward RM4.55.</p>
<table><tr><th>Basis</th><th>Working</th><th>RM cost</th></tr>
<tr><td>Spot (benchmark only, not a settlement option)</td><td>200,000 × 4.50</td><td>RM<span class="num" data-check="fx.importerCosts(200000,{spot:4.50,forecast:4.65,forward:4.55}).spot" data-dp="0">900,000</span></td></tr>
<tr><td>Unhedged, at forecast spot</td><td>200,000 × 4.65</td><td>RM<span class="num" data-check="fx.importerCosts(200000,{spot:4.50,forecast:4.65,forward:4.55}).forecast" data-dp="0">930,000</span></td></tr>
<tr><td>Forward hedge (locked)</td><td>200,000 × 4.55</td><td>RM<span class="num" data-check="fx.importerCosts(200000,{spot:4.50,forecast:4.65,forward:4.55}).forward" data-dp="0">910,000</span></td></tr></table>
<p>Forward hedging gives an expected saving of RM<span class="num" data-check="200000*(4.65-4.55)" data-dp="0">20,000</span> against the unhedged forecast cost, and it eliminates the transaction exposure.</p>
<table><tr><th></th><th>Hedged via forward</th><th>Unhedged (floating)</th></tr>
<tr><td>Advantages</td><td>Budget certainty for pricing and planning; no upfront premium (unlike an option); full protection against severe ringgit depreciation.</td><td>Flexibility; a lower actual cost if the forecast overestimates the ringgit depreciation.</td></tr>
<tr><td>Limitations</td><td>An irrevocable contractual obligation; forgoes the benefit if the ringgit appreciates unexpectedly (e.g. spot falls to RM4.40).</td><td>Leaves margins fully exposed to currency risk; makes cash-flow budgeting speculative.</td></tr></table>
<p><strong>Takeaway:</strong> the forward suits a risk-averse firm that wants cash-flow certainty. It is a defensive tool, not a speculative one.</p>
<div class="scenario"><h4>Spot ends at RM4.40. Was the hedge a mistake?</h4><button class="reveal">Show</button><div class="reveal-body">With hindsight it cost RM<span class="num" data-check="200000*(4.55-4.40)" data-dp="0">30,000</span> more than staying unhedged (910,000 against 880,000). That is the opportunity cost of certainty, not a mistake: the decision was made on the information available, and the hedge removed the risk of a much larger loss.</div></div>
</div>

<div class="card">
<h3>5 · Eurocurrency borrowing (slides 11–12)</h3>
<p><strong>Eurocurrency</strong> is any currency deposited in a bank outside its country of issue, e.g. USD deposited in a London or Singapore bank is a <strong>Eurodollar</strong>. It has nothing to do with the euro or with Europe. It gives MNCs competitive, large-scale cross-border funding, but a borrower whose revenues are denominated in another currency keeps the full foreign-currency repayment exposure.</p>
<p>Funding need: RM4,500,000 (= USD1,000,000 at spot 4.50) for one year. Forecast spot RM4.65.</p>
<table><tr><th>Option</th><th>Working</th><th>Total RM cost</th></tr>
<tr><td>A · RM loan at 4%</td><td>RM4,500,000 × 1.04</td><td>RM<span class="num" data-check="fx.loanCosts({principalForeign:1e6,S0:4.50,iHome:0.04,iForeign:0.06,Sfuture:4.65}).domesticRepayHome" data-dp="0">4,680,000</span> (certain)</td></tr>
<tr><td>B · USD loan at 6%, unhedged</td><td>USD1,000,000 × 1.06 = USD1,060,000; × 4.65</td><td>RM<span class="num" data-check="fx.loanCosts({principalForeign:1e6,S0:4.50,iHome:0.04,iForeign:0.06,Sfuture:4.65}).foreignRepayHome" data-dp="0">4,929,000</span> (exposed)</td></tr></table>
<p>The unhedged USD loan is expected to cost RM<span class="num" data-check="fx.loanCosts({principalForeign:1e6,S0:4.50,iHome:0.04,iForeign:0.06,Sfuture:4.65}).extraCost" data-dp="0">249,000</span> more. <strong>Never choose a funding currency on nominal interest rates alone;</strong> compare the expected cost denominated in the base currency. Recommend the RM loan.</p>
</div>

<div class="card">
<h3>The synthesis (slides 2 and 13)</h3>
<p>The structural frameworks (CIRP, RPPP, Fisher) drive corporate strategy (forward hedging, Eurocurrency borrowing). The three parities form a triangle: <strong>CIRP</strong> links interest rates to forward rates through arbitrage; <strong>RPPP</strong> links expected inflation to spot-rate changes; the <strong>Fisher effect</strong> links expected inflation to nominal interest rates. In perfectly efficient markets all roads lead to parity; in reality, financial managers use these frameworks to spot deviations and decide when to hedge.</p>
<p>Full lessons: <a href="#ch4-irp" data-nav="ch4-irp">IRP</a> · <a href="#ch4-ppp" data-nav="ch4-ppp">PPP</a> · <a href="#ch4-fisher" data-nav="ch4-fisher">Fisher</a> · <a href="#ch6-import" data-nav="ch6-import">Importer hedge</a> · <a href="#ch6-loan" data-nav="ch6-loan">Loan choice</a> · <a href="#ch6-eurocurrency" data-nav="ch6-eurocurrency">Eurocurrency</a></p>
</div>
`);
