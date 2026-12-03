IFM.page('ch4-notes', String.raw`<header class="page-header"><span class="eyebrow">CH4 · FULL NOTES</span><h2>International parity relationships</h2><p class="summary">All formulas and key points in one printable page. Quotes are home currency per 1 foreign unit unless stated.</p></header>

<div class="card"><h3>Law of one price and arbitrage</h3>
<p>Identical goods or assets cost the same in a common currency: $P_h = S \times P_f$. Arbitrage, the simultaneous purchase and sale of the same asset in different markets for a riskless profit, enforces it. Applied to deposits and forwards → IRP; to baskets of goods → PPP; to real returns → Fisher/IFE.</p></div>

<div class="card"><h3>Interest rate parity (covered)</h3>
<p>$F = S\frac{1 + i_h t}{1 + i_f t}$; premium $= \frac{F - S}{S} \approx i_h - i_f$. The higher-interest currency trades at a forward discount. Examples: 4.20 × 1.03/1.05 = RM4.1200; 4.50 × 1.04/1.06 = RM<span class="num" data-check="fx.irpForward(4.50,0.04,0.06)" data-dp="4">4.4151</span> (−1.89%).</p></div>

<div class="card"><h3>Covered interest arbitrage</h3>
<p>Compare $A(1 + i_h t)$ with $\frac{A}{S}(1 + i_f t)F$. Invest where the covered return is higher; borrow the other currency; cover with a forward. Week 5: USD1,068,000 vs USD1,050,000 → profit USD18,000 (borrow USD, invest GBP). Limits: bid–ask spreads, borrowing vs lending rates, capital controls, taxes, counterparty risk.</p></div>

<div class="card"><h3>Purchasing power parity</h3>
<p><strong>Absolute:</strong> $S = P_h / P_f$; <span class="beyond" title="Not in your lecturer's slides. Source: past papers.">Beyond lecture slides · past papers</span> Big Mac: valuation $= \frac{\text{PPP} - \text{market}}{\text{market}}$ (negative → home currency undervalued). <strong>Relative:</strong> $E(S_1) = S_0\frac{1 + \pi_h}{1 + \pi_f}$ (exact) ≈ $S_0(1 + \pi_h - \pi_f)$. The higher-inflation currency depreciates. Week 10: RM<span class="num" data-check="fx.pppExact(4.50,0.04,0.02)" data-dp="4">4.5882</span>.</p>
<p><strong>Deviations:</strong> transport costs, trade barriers, non-tradables, different baskets, capital flows, intervention, expectations. PPP holds better in the long run and under high inflation. <strong>Tests:</strong> regress exchange-rate changes on inflation differentials; compare identical baskets across countries.</p></div>

<div class="card"><h3>Fisher effect and IFE</h3>
<p>$1 + i = (1 + r)(1 + \pi^e)$; approximate $i \approx r + \pi^e$; real $r = \frac{1 + i}{1 + \pi} - 1$. 2% + 3% → 5% / 5.06%; 3% + 4% → 7% / 7.12%. <strong>IFE:</strong> expected change $= \frac{1 + i_h}{1 + i_f} - 1 \approx i_h - i_f$: the higher-interest currency is expected to depreciate.</p></div>

<div class="card"><h3>The parity triangle</h3>
<p>Fisher links interest and inflation differentials; PPP links inflation differentials and exchange-rate changes; the IFE (and IRP) links interest differentials and exchange-rate changes. Only covered IRP is an arbitrage condition; the others hold in expectation. "Borrow low, invest high, cover forward" earns nothing extra; unhedged it is a carry trade.</p></div>`);
