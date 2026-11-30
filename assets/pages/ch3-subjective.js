IFM.page('ch3-subjective', String.raw`<header class="page-header"><span class="eyebrow">CH3 · SUBJECTIVE EXAM PREP</span><h2>FX market and arbitrage: exam-style questions</h2><p class="summary">Original questions in the style of recent finals: quote interpretation, triangular arbitrage, participants and transactions.</p></header>

<div class="q-block">
<h3>Question 1 <span class="badge">20 marks</span></h3>
<p>A US firm, <strong>Atlas Instruments</strong>, must pay a German supplier <strong>EUR2,400</strong>. Today EUR/USD = <strong>1.0950</strong>; last month it was <strong>1.1240</strong>.</p>
<div class="part"><p><strong>(a)</strong> Interpret the quote EUR/USD = 1.0950. <span class="badge">5 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body"><p>EUR is the base currency and USD the quote currency: EUR1 = USD1.0950. For a US resident this is a <strong>direct quote</strong> (domestic currency per unit of foreign currency); the indirect quote is 1 ÷ 1.0950 = EUR<span class="num" data-check="1/1.095" data-dp="4">0.9132</span> per USD.</p>
<p class="muted"><strong>Marking guide:</strong> base/quote (2) + meaning in words (1) + direct/indirect with reciprocal (2).</p></div></div>
<div class="part"><p><strong>(b)</strong> How many USD must Atlas sell to buy EUR2,400? <span class="badge">5 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body"><p>USD required = EUR2,400 × USD1.0950/EUR = USD<span class="num" data-check="2400*1.095" data-dp="2">2,628.00</span>.</p>
<p class="muted"><strong>Marking guide:</strong> correct operation with units (3) + answer (2).</p></div></div>
<div class="part"><p><strong>(c)</strong> Calculate the percentage change in the value of the EUR against the USD. <span class="badge">5 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body"><p>$\frac{1.0950 - 1.1240}{1.1240} \times 100$ = <span class="num" data-check="fx.pctChange(1.124,1.095)*100" data-dp="2">-2.58</span>%.</p>
<p class="muted"><strong>Marking guide:</strong> formula with the old rate as denominator (2) + substitution (1) + answer (2).</p></div></div>
<div class="part"><p><strong>(d)</strong> Evaluate whether this is an appreciation or depreciation of the EUR, and its effect on Atlas. <span class="badge">5 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body"><p>The EUR has <strong>depreciated</strong> by 2.58% against the USD (each euro now buys fewer dollars); equivalently the USD has appreciated. Atlas's USD cost of the EUR-denominated payable falls, from USD<span class="num" data-check="2400*1.124" data-dp="2">2,697.60</span> to USD2,628.00, which benefits the importer.</p>
<p class="muted"><strong>Marking guide:</strong> correct conclusion (2) + reasoning (1) + business implication with figures (2).</p></div></div>
</div>

<div class="q-block">
<h3>Question 2 <span class="badge">20 marks</span></h3>
<p>A trader with <strong>USD1,000,000</strong> observes: SGD in USD = <strong>0.7450</strong>; AUD in USD = <strong>0.6580</strong>; SGD in AUD = <strong>1.1400</strong>.</p>
<div class="part"><p><strong>(a)</strong> Define triangular arbitrage, including the conditions under which it can occur. <span class="badge">6 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body"><p>Triangular arbitrage is the simultaneous exchange of three currencies to earn a riskless profit when the <strong>quoted cross rate differs from the implied cross rate</strong> derived from the two other quotes. Conditions: three currencies with an inconsistent cross quote; trades executed simultaneously at known prices; and the discrepancy exceeds bid–ask spreads and transaction costs. Arbitrage activity then restores consistency.</p>
<p class="muted"><strong>Marking guide:</strong> definition (2) + three conditions (3) + equilibrating effect (1).</p></div></div>
<div class="part"><p><strong>(b)</strong> Identify the TWO main types of FX market participants, with one example each. <span class="badge">6 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body"><p><strong>Interbank (wholesale) participants:</strong> large commercial and investment banks, non-bank dealers and FX brokers that make markets, e.g. Maybank's treasury trading with JPMorgan. <strong>Client (retail) participants:</strong> MNCs, importers and exporters, money managers and individuals, plus central banks intervening, e.g. a Malaysian exporter converting USD receipts through its bank, or BNM selling reserves.</p>
<p class="muted"><strong>Marking guide:</strong> each type defined (2 + 2) + an example each (1 + 1).</p></div></div>
<div class="part"><p><strong>(c)</strong> Construct a triangular arbitrage strategy and calculate the profit. <span class="badge">8 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body">
<p>Implied SGD/AUD = 0.7450 ÷ 0.6580 = AUD<span class="num" data-check="0.7450/0.6580" data-dp="4">1.1322</span> per SGD, versus 1.1400 quoted: the SGD is <strong>overvalued in the cross market</strong>, so sell SGD for AUD there.</p>
<table><tr><th>Step</th><th>Working</th><th>Amount</th></tr>
<tr><td>1. Buy SGD with USD</td><td>1,000,000 ÷ 0.7450</td><td>SGD<span class="num" data-check="fx.triangular([{base:'SGD',quote:'USD',rate:0.7450},{base:'AUD',quote:'USD',rate:0.6580},{base:'SGD',quote:'AUD',rate:1.1400}],'USD',1e6).legs[1]" data-dp="2">1,342,281.88</span></td></tr>
<tr><td>2. Sell SGD for AUD</td><td>× 1.1400</td><td>AUD<span class="num" data-check="fx.triangular([{base:'SGD',quote:'USD',rate:0.7450},{base:'AUD',quote:'USD',rate:0.6580},{base:'SGD',quote:'AUD',rate:1.1400}],'USD',1e6).legs[2]" data-dp="2">1,530,201.34</span></td></tr>
<tr><td>3. Sell AUD for USD</td><td>× 0.6580</td><td>USD<span class="num" data-check="fx.triangular([{base:'SGD',quote:'USD',rate:0.7450},{base:'AUD',quote:'USD',rate:0.6580},{base:'SGD',quote:'AUD',rate:1.1400}],'USD',1e6).legs[3]" data-dp="2">1,006,872.48</span></td></tr></table>
<p>Profit = USD<span class="num" data-check="fx.triangular([{base:'SGD',quote:'USD',rate:0.7450},{base:'AUD',quote:'USD',rate:0.6580},{base:'SGD',quote:'AUD',rate:1.1400}],'USD',1e6).profit" data-dp="2">6,872.48</span> before transaction costs. Selling SGD in the cross market pushes its AUD price down toward 1.1322.</p>
<p class="muted"><strong>Marking guide:</strong> implied cross and comparison (2) + direction (1) + three legs (3) + profit (1) + equilibrium comment (1).</p></div></div>
</div>

<div class="q-block">
<h3>Question 3 <span class="badge">10 marks</span></h3>
<div class="part"><p><strong>(a)</strong> Outline THREE types of foreign exchange transactions based on delivery timing. <span class="badge">3 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body"><p><strong>Spot:</strong> near-immediate delivery (normally two business days). <strong>Forward:</strong> rate agreed today for delivery on a specified future date. <strong>Swap:</strong> a simultaneous spot and forward transaction in opposite directions.</p></div></div>
<div class="part"><p><strong>(b)</strong> Discuss the differences between direct and indirect quotations, with examples. <span class="badge">5 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body"><p>A <strong>direct</strong> quote states the price of one unit of foreign currency in domestic currency (for a Malaysian, RM4.45 per USD). An <strong>indirect</strong> quote states the price of one unit of domestic currency in foreign currency (USD<span class="num" data-check="1/4.45" data-dp="4">0.2247</span> per RM). They are reciprocals, and the classification depends on the observer's home country: RM4.45/USD is direct in Malaysia but indirect in the US.</p></div></div>
<div class="part"><p><strong>(c)</strong> State the bid–ask rule from the customer's perspective. <span class="badge">2 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body"><p>The customer buys the base currency at the bank's ask (offer) and sells it at the bank's bid; the spread is the dealer's compensation.</p></div></div>
</div>`);
