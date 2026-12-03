IFM.page('ch6-subjective', String.raw`<header class="page-header"><span class="eyebrow">CH6 · SUBJECTIVE EXAM PREP</span><h2>Hedging and borrowing: exam-style questions</h2><p class="summary">Original questions in the style of the final, with model answers and marking guides in the format your lecturer uses in the BOP case study. Attempt each part on paper first, then reveal.</p></header>

<div class="callout"><p><strong>How to use this page.</strong> Cover the answer, write yours with full working and units, then compare against the marking guide. Marks go to the <em>method line</em>, the <em>figure</em> and the <em>interpretation sentence</em>.</p></div>

<div class="q-block">
<h3>Question 1 <span class="badge">20 marks</span></h3>
<p><strong>Kenari Electronics Berhad</strong> imports components from the United States. Today the spot rate is <strong>RM4.40/USD</strong>. One-year interest rates are <strong>3.5%</strong> in Malaysia and <strong>5.5%</strong> in the US. Expected inflation is <strong>3.0%</strong> in Malaysia and <strong>2.5%</strong> in the US, and Malaysian investors require a real return of <strong>2%</strong>. Kenari must pay an invoice denominated in USD of <strong>USD150,000</strong> in three months. The treasury forecasts a spot rate of <strong>RM4.55/USD</strong> at that time, and its bank offers a three-month forward at <strong>RM4.33/USD</strong>. Kenari also needs short-term funding of <strong>USD2,000,000</strong> (or the RM equivalent) for one year.</p>

<div class="part"><p><strong>(a)</strong> Calculate the theoretical one-year forward rate under covered interest rate parity and state whether the USD trades at a forward premium or discount. <span class="badge">4 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body">
<p>$F = S_0 \times \frac{1 + i_{MY}}{1 + i_{US}} = 4.40 \times \frac{1.035}{1.055}$ = RM<span class="num" data-check="fx.irpForward(4.40,0.035,0.055)" data-dp="4">4.3166</span>/USD.</p>
<p>Forward premium/discount $= \frac{F - S}{S}$ = <span class="num" data-check="fx.forwardPremium(fx.irpForward(4.40,0.035,0.055),4.40)*100" data-dp="2">-1.90</span>%: the USD trades at a <strong>forward discount</strong>, because the higher US interest rate is adjusted for by a lower forward price of the USD.</p>
<p class="muted"><strong>Marking guide:</strong> formula (1) + substitution and answer with units (1) + premium/discount calculation (1) + correct interpretation (1).</p></div></div>

<div class="part"><p><strong>(b)</strong> Using the exact relative PPP relationship, estimate the spot rate in one year. Give TWO reasons why the actual rate may deviate. <span class="badge">4 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body">
<p>$E(S_1) = 4.40 \times \frac{1.030}{1.025}$ = RM<span class="num" data-check="fx.pppExact(4.40,0.03,0.025)" data-dp="4">4.4215</span>/USD (approximate: RM<span class="num" data-check="fx.pppApprox(4.40,0.03,0.025)" data-dp="4">4.4220</span>). The ringgit is expected to depreciate slightly because Malaysian inflation is higher.</p>
<p>Deviations: (1) <strong>capital flows</strong> driven by interest-rate differentials and investor sentiment can dominate trade flows; (2) <strong>trade barriers and transport costs</strong> prevent goods arbitrage; also non-traded goods, different consumption baskets, and government (BNM) intervention.</p>
<p class="muted"><strong>Marking guide:</strong> exact formula and answer (2) + two reasons explained (1 + 1).</p></div></div>

<div class="part"><p><strong>(c)</strong> Using the Fisher effect, calculate the approximate and exact Malaysian nominal interest rates. <span class="badge">2 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body">
<p>Approximate: $i \approx r + \pi$ = 2% + 3% = <span class="num" data-check="fx.fisherApprox(0.02,0.03)*100" data-dp="2">5.00</span>%. Exact: $(1.02)(1.03) - 1$ = <span class="num" data-check="fx.fisherExact(0.02,0.03)*100" data-dp="2">5.06</span>%. The difference is the cross term $r \times \pi$.</p>
<p class="muted"><strong>Marking guide:</strong> approximate (1) + exact (1).</p></div></div>

<div class="part"><p><strong>(d)</strong> Determine the RM equivalent of the import payment using the current spot, the forecast spot and the forward rate. Advise Kenari, considering the advantages and limitations of the forward contract. <span class="badge">4 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body">
<table><tr><th>Basis</th><th>Working</th><th>RM equivalent</th></tr>
<tr><td>Current spot (benchmark)</td><td>150,000 × 4.40</td><td>RM<span class="num" data-check="150000*4.40" data-dp="0">660,000</span></td></tr>
<tr><td>Forecast spot (unhedged)</td><td>150,000 × 4.55</td><td>RM<span class="num" data-check="150000*4.55" data-dp="0">682,500</span></td></tr>
<tr><td>Forward (hedged)</td><td>150,000 × 4.33</td><td>RM<span class="num" data-check="150000*4.33" data-dp="0">649,500</span></td></tr></table>
<p>Kenari is short USD and faces transaction exposure. The forward locks in RM649,500, RM<span class="num" data-check="150000*(4.55-4.33)" data-dp="0">33,000</span> below the expected unhedged cost, with no upfront premium. Limitation: it is a binding obligation, so if the ringgit appreciates Kenari forgoes the gain (opportunity cost), and it carries counterparty risk. <strong>Recommendation:</strong> hedge with the forward.</p>
<p class="muted"><strong>Marking guide:</strong> three conversions (2) + advantage and limitation (1) + recommendation (1).</p></div></div>

<div class="part"><p><strong>(e)</strong> Kenari can borrow RM at 3.5% or USD in the Eurocurrency market at 5.5%. Calculate the RM repayment of each loan (USD loan at the forecast spot of RM4.55), the additional repayment cost, and the break-even future spot. Recommend a source of funds. <span class="badge">6 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body">
<p>RM loan: 2,000,000 × 4.40 = RM8,800,000; repay × 1.035 = RM<span class="num" data-check="fx.loanCosts({principalForeign:2e6,S0:4.40,iHome:0.035,iForeign:0.055,Sfuture:4.55}).domesticRepayHome" data-dp="0">9,108,000</span> (certain).</p>
<p>USD loan: 2,000,000 × 1.055 = USD2,110,000; × 4.55 = RM<span class="num" data-check="fx.loanCosts({principalForeign:2e6,S0:4.40,iHome:0.035,iForeign:0.055,Sfuture:4.55}).foreignRepayHome" data-dp="0">9,600,500</span> (exposed to exchange-rate risk).</p>
<p>Additional repayment cost = RM<span class="num" data-check="fx.loanCosts({principalForeign:2e6,S0:4.40,iHome:0.035,iForeign:0.055,Sfuture:4.55}).extraCost" data-dp="0">492,500</span>.</p>
<p>Break-even: $S^* = 4.40 \times \frac{1.035}{1.055}$ = RM<span class="num" data-check="fx.breakEvenSpot(4.40,0.035,0.055)" data-dp="4">4.3166</span>/USD. The forecast (4.55) is above $S^*$, so the expected ringgit depreciation adds to the USD loan's higher interest rate. <strong>Recommendation:</strong> borrow in RM: lower expected cost and no exchange-rate exposure.</p>
<p class="muted"><strong>Marking guide:</strong> RM loan (1) + USD loan in RM (1) + additional cost (1) + break-even (2) + recommendation with reason (1).</p></div></div>
</div>

<div class="q-block">
<h3>Question 2 <span class="badge">10 marks</span></h3><p><span class="beyond" title="Not in your lecturer's slides. Source: reported exam.">Beyond lecture slides · reported exam</span> Break-even borrowing spot.</p>
<p><strong>Seri Logistik Sdn Bhd</strong> needs USD500,000 of working capital. It can borrow ringgit at <strong>3.8%</strong> p.a. or US dollars at <strong>5.2%</strong> p.a. The spot rate is <strong>RM4.42/USD</strong>.</p>
<div class="part"><p><strong>(a)</strong> Calculate the future spot rate at which the two loans break even for (i) a one-year loan and (ii) a six-month loan. <span class="badge">5 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body">
<p>Set the RM repayments equal: $P S_0 (1 + i_{MY}t) = P (1 + i_{US}t) S^*$, so $S^* = S_0 \frac{1 + i_{MY}t}{1 + i_{US}t}$.</p>
<p>(i) One year: $4.42 \times \frac{1.038}{1.052}$ = RM<span class="num" data-check="fx.breakEvenSpot(4.42,0.038,0.052)" data-dp="4">4.3612</span>/USD.</p>
<p>(ii) Six months: $4.42 \times \frac{1.019}{1.026}$ = RM<span class="num" data-check="fx.breakEvenSpot(4.42,0.038,0.052,0.5)" data-dp="4">4.3898</span>/USD.</p>
<p class="muted"><strong>Marking guide:</strong> equality/derivation (1) + (i) (2) + (ii) with rates scaled by t (2).</p></div></div>
<div class="part"><p><strong>(b)</strong> The treasury forecasts RM4.30/USD in one year. Which loan should Seri Logistik choose, and what is the expected saving? <span class="badge">3 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body">
<p>4.30 is below the break-even 4.3612, so the <strong>USD loan</strong> has the lower expected cost: RM<span class="num" data-check="fx.loanCosts({principalForeign:500000,S0:4.42,iHome:0.038,iForeign:0.052,Sfuture:4.30}).foreignRepayHome" data-dp="0">2,261,800</span> vs RM<span class="num" data-check="fx.loanCosts({principalForeign:500000,S0:4.42,iHome:0.038,iForeign:0.052,Sfuture:4.30}).domesticRepayHome" data-dp="0">2,293,980</span>, an expected saving of RM<span class="num" data-check="-fx.loanCosts({principalForeign:500000,S0:4.42,iHome:0.038,iForeign:0.052,Sfuture:4.30}).extraCost" data-dp="0">32,180</span>.</p>
<p class="muted"><strong>Marking guide:</strong> comparison with S* (1) + both repayments (1) + saving (1).</p></div></div>
<div class="part"><p><strong>(c)</strong> Explain the risk of following this recommendation. <span class="badge">2 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body"><p>The saving relies on the ringgit appreciating to 4.30. The USD loan carries the <em>higher</em> interest rate (5.2% vs 3.8%), so it only wins if the ringgit appreciates to below the break-even RM4.3612/USD. If the spot at repayment ends anywhere above RM4.3612, including no change from RM4.42, the RM loan is cheaper. The company could hedge the repayment with a forward, but at the IRP rate that removes the expected saving.</p>
<p class="muted"><strong>Marking guide:</strong> exchange-rate exposure identified (1) + link to break-even / hedging trade-off (1).</p></div></div>
</div>

<div class="q-block">
<h3>Question 3 <span class="badge">6 marks</span></h3>
<p>Explain the concept of the <strong>Eurocurrency market</strong> in the context of short-term financing for multinational companies.</p>
<button class="reveal">Model answer</button><div class="reveal-body">
<p><strong>Definition (2):</strong> a Eurocurrency is a time deposit of a currency held in a bank outside the country that issues that currency, e.g. USD deposited in a Singapore bank (a Eurodollar). "Euro" refers to the external nature of the deposit, not the EU currency.</p>
<p><strong>Why MNCs use it (2):</strong> Eurobanks are free of reserve requirements and much domestic regulation, so the deposit–loan spread is narrower and rates are competitive. The market handles large wholesale amounts quickly.</p>
<p><strong>Instruments (1):</strong> Eurocredits (often syndicated, floating rate over a reference rate such as SOFR), Euronotes and Euro-commercial paper.</p>
<p><strong>Risk (1):</strong> borrowing in a foreign currency creates repayment exposure: if the home currency depreciates, the effective cost rises.</p></div>
</div>

<div class="q-block">
<h3>Question 4 <span class="badge">8 marks</span></h3>
<p>Discuss the importance of foreign exchange forecasting in managing the financial risks of an importing company.</p>
<button class="reveal">Model answer</button><div class="reveal-body">
<p>An importer with payables denominated in foreign currency is short that currency and faces <strong>transaction exposure</strong>: a depreciation of the home currency increases the home-currency cost of the payable (2).</p>
<ul><li><strong>Cash budgeting:</strong> estimating the RM required on the settlement date (1.5).</li>
<li><strong>Pricing and margins:</strong> setting selling prices that protect the margin against the expected import cost (1.5).</li>
<li><strong>Hedging decision:</strong> comparing the expected unhedged cost with the forward or option cost (1.5).</li>
<li><strong>Financing and evaluation:</strong> choosing the currency of borrowing, and separating management performance from currency effects (1.5).</li></ul></div>
</div>

<div class="q-block">
<h3>Question 5 <span class="badge">10 marks</span></h3>
<p>Discuss how interest-rate differentials and expected inflation between Malaysia and the US influence exchange-rate movements, and the implications for a Malaysian company's international borrowing decision.</p>
<button class="reveal">Model answer</button><div class="reveal-body">
<p><strong>Fisher effect (2):</strong> nominal interest rates reflect the real rate plus expected inflation, so a higher nominal rate generally signals higher expected inflation.</p>
<p><strong>PPP (2):</strong> the currency of the higher-inflation country is expected to depreciate by approximately the inflation differential.</p>
<p><strong>IFE (2):</strong> combining the two, the higher-interest currency is expected to depreciate by approximately the interest-rate differential, so borrowing in a low-interest currency tends to be offset by its expected appreciation.</p>
<p><strong>Implications (4):</strong> compare the expected future spot with the break-even spot $S_0(1+i_{MY})/(1+i_{US})$. A foreign-currency loan carries exchange-rate exposure, while a ringgit loan's cost is certain. Hedging the foreign loan forward under IRP equalises the costs. Match the currency of funding to the currency of revenue (natural hedge). Recommend accordingly.</p></div>
</div>`);
