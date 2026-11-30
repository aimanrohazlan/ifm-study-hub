IFM.page('formulas', String.raw`<header class="page-header"><span class="eyebrow">EXAM PREP</span><h2>Formula sheet</h2><p class="summary">Every formula on the course, with units and a one-line meaning. Use recall mode to test yourself: formulas are blurred until you tap them.</p></header>

<div class="ff-tools"><input id="ff-search" type="search" placeholder="Search, e.g. fisher, forward, loan" aria-label="Search formulas"><button type="button" class="secondary" data-ff="recall" aria-pressed="false">Recall mode: off</button></div>
<p class="muted">Convention: $S$, $F$ = home currency per 1 foreign unit (RM/USD). Rates as decimals. For terms shorter than a year, use $i \times t$.</p>

<table>
<tr><th>Topic</th><th>Formula</th><th>Meaning</th><th>Drill</th></tr>
<tr class="ff-row"><td>Percentage change in a quote</td><td class="ff-formula">$\frac{\text{new} - \text{old}}{\text{old}} \times 100$</td><td>Positive = base currency appreciated</td><td><a data-drill="d1">D1</a></td></tr>
<tr class="ff-row"><td>Direct ↔ indirect quote</td><td class="ff-formula">$\text{indirect} = 1 / \text{direct}$</td><td>Reciprocals; depends on perspective</td><td><a data-drill="d1">D1</a></td></tr>
<tr class="ff-row"><td>Bid–ask spread</td><td class="ff-formula">$\frac{\text{ask} - \text{bid}}{\text{ask}} \times 100$</td><td>Customer buys at ask, sells at bid</td><td><a data-drill="d2">D2</a></td></tr>
<tr class="ff-row"><td>Cross rate</td><td class="ff-formula">$\frac{\text{MYR}}{\text{EUR}} = \frac{\text{USD}}{\text{EUR}} \times \frac{\text{MYR}}{\text{USD}}$</td><td>Make the common currency cancel</td><td><a data-drill="d3">D3</a></td></tr>
<tr class="ff-row"><td>Triangular arbitrage</td><td class="ff-formula">$\text{profit} = \text{end amount} - \text{start amount}$ after 3 conversions</td><td>Exists when quoted cross ≠ implied cross</td><td><a data-drill="d4">D4</a></td></tr>
<tr class="ff-row"><td>Covered IRP forward</td><td class="ff-formula">$F = S \times \frac{1 + i_{home}t}{1 + i_{foreign}t}$</td><td>Higher-rate currency at a forward discount</td><td><a data-drill="d5">D5</a></td></tr>
<tr class="ff-row"><td>Forward premium / discount</td><td class="ff-formula">$\frac{F - S}{S} \times 100$</td><td>≈ interest-rate differential</td><td><a data-drill="d5">D5</a></td></tr>
<tr class="ff-row"><td>Covered interest arbitrage</td><td class="ff-formula">Compare $A(1 + i_h t)$ with $\frac{A}{S}(1 + i_f t)F$</td><td>Invest in the higher covered route; borrow the other</td><td><a data-drill="d6">D6</a></td></tr>
<tr class="ff-row"><td>Absolute PPP / Big Mac</td><td class="ff-formula">$S_{PPP} = P_{home} / P_{foreign}$; valuation $= \frac{S_{PPP} - S}{S}$</td><td>Negative → home currency undervalued</td><td><a data-drill="d8">D8</a></td></tr>
<tr class="ff-row"><td>Relative PPP (exact)</td><td class="ff-formula">$E(S_1) = S_0\frac{1 + \pi_h}{1 + \pi_f}$</td><td>Higher-inflation currency depreciates</td><td><a data-drill="d7">D7</a></td></tr>
<tr class="ff-row"><td>Relative PPP (approximate)</td><td class="ff-formula">$E(S_1) \approx S_0(1 + \pi_h - \pi_f)$</td><td>Quick estimate</td><td><a data-drill="d7">D7</a></td></tr>
<tr class="ff-row"><td>Fisher effect (exact)</td><td class="ff-formula">$i = (1 + r)(1 + \pi) - 1$</td><td>Nominal from real + expected inflation</td><td><a data-drill="d9">D9</a></td></tr>
<tr class="ff-row"><td>Fisher effect (approximate)</td><td class="ff-formula">$i \approx r + \pi$</td><td>Ignores the cross term $r\pi$</td><td><a data-drill="d9">D9</a></td></tr>
<tr class="ff-row"><td>Real rate (Fisher)</td><td class="ff-formula">$r = \frac{1 + i}{1 + \pi} - 1$</td><td>Inflation-adjusted return</td><td><a data-drill="d9">D9</a></td></tr>
<tr class="ff-row"><td>International Fisher Effect</td><td class="ff-formula">$\frac{E(S_1) - S_0}{S_0} = \frac{1 + i_h}{1 + i_f} - 1$</td><td>Higher-rate currency expected to depreciate</td><td><a data-drill="d10">D10</a></td></tr>
<tr class="ff-row"><td>Importer payment</td><td class="ff-formula">$\text{RM} = \text{USD} \times \text{rate}$ (spot / forecast / forward)</td><td>Only the forward is locked in</td><td><a data-drill="d11">D11</a></td></tr>
<tr class="ff-row"><td>Option intrinsic value</td><td class="ff-formula">Call $\max(S - K, 0)$; put $\max(K - S, 0)$</td><td>Exercise only if positive</td><td><a data-drill="d12">D12</a></td></tr>
<tr class="ff-row"><td>Option net profit</td><td class="ff-formula">Buyer: intrinsic − premium; writer: premium − intrinsic</td><td>Break-even: call K + p, put K − p</td><td><a data-drill="d12">D12</a></td></tr>
<tr class="ff-row"><td>Number of contracts</td><td class="ff-formula">$\lceil \text{exposure} / \text{contract size} \rceil$</td><td>Round up for full cover</td><td><a data-drill="d13">D13</a></td></tr>
<tr class="ff-row"><td>RM loan repayment</td><td class="ff-formula">$P \times S_0 \times (1 + i_{MY}t)$</td><td>Certain RM cost</td><td><a data-drill="d14">D14</a></td></tr>
<tr class="ff-row"><td>Foreign loan repayment in RM</td><td class="ff-formula">$P \times (1 + i_{US}t) \times S_1$</td><td>Exposed to exchange-rate risk</td><td><a data-drill="d14">D14</a></td></tr>
<tr class="ff-row"><td>Effective cost of foreign loan</td><td class="ff-formula">$(1 + i_f)\frac{S_1}{S_0} - 1$</td><td>Interest + currency change</td><td><a data-drill="d14">D14</a></td></tr>
<tr class="ff-row"><td>Break-even borrowing spot</td><td class="ff-formula">$S^* = S_0 \times \frac{1 + i_{MY}t}{1 + i_{US}t}$</td><td>Expected spot above $S^*$ → borrow RM</td><td><a data-drill="d16">D16</a></td></tr>
<tr class="ff-row"><td>Break-even foreign rate</td><td class="ff-formula">$i_f = \left(\frac{S_0(1 + i_h t)}{S^*} - 1\right) / t$</td><td>Rate that makes a given spot the break-even</td><td><a data-drill="d16">D16</a></td></tr>
<tr class="ff-row"><td>MNC valuation</td><td class="ff-formula">$V = \sum_t \frac{\sum_j E(CF_{j,t})E(S_{j,t})}{(1 + k)^t}$</td><td>Adverse conditions lower CF, raise k</td><td>·</td></tr>
<tr class="ff-row"><td>BOP identity</td><td class="ff-formula">$BCA + BKA + BFA + BRA = 0$</td><td>Current-account deficit financed by financial/capital surplus or reserves</td><td>·</td></tr>
</table>`);
