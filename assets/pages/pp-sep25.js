IFM.page('pp-sep25', String.raw`<header class="page-header"><span class="eyebrow">EXAM PREP · PAST PAPER ANSWERS</span><h2>Sept 2025 semester: worked answers</h2><p class="summary">Suggested answers to the GEB3043/GFB3043 final of 9 December 2025 (5 questions, 20 marks each). Each question is summarised in our own words with its data; check the wording against your copy of the paper. These are study answers, not the official marking scheme.</p></header>

<div class="mock-bar"><span class="mock-timer">3:00:00</span><button type="button" class="primary" data-mock="start">Start</button><button type="button" class="secondary" data-mock="pause">Pause</button><button type="button" class="secondary" data-mock="reset">Reset</button><button type="button" class="secondary" data-mock="show">Show all answers</button><button type="button" class="secondary" data-mock="hide">Hide all</button></div>

<div class="q-block" data-marks="20">
<h3>Question 1 · Reading an exchange rate quote <span class="badge">20 marks</span></h3>
<p>Base currency EUR, quote currency USD, quote 1.2042.</p>
<div class="part" data-marks="5"><p class="pq"><strong>(a)</strong> What does the quote 1.2042 mean? <span class="badge">5 marks</span></p>
<details class="answer"><summary>Answer</summary><p>One unit of the <strong>base currency (EUR)</strong> is worth 1.2042 units of the <strong>quote currency (USD)</strong>: EUR1 = USD1.2042. It is the price of the euro denominated in dollars. Read the other way, USD1 = 1/1.2042 = EUR<span class="num" data-check="1/1.2042" data-dp="4">0.8304</span>.</p></details></div>
<div class="part" data-marks="5"><p class="pq"><strong>(b)</strong> How many USD must you sell to buy EUR750? <span class="badge">5 marks</span></p>
<details class="answer"><summary>Answer</summary><p>750 × 1.2042 = <strong>USD<span class="num" data-check="750*1.2042" data-dp="2">903.15</span></strong>.</p></details></div>
<div class="part" data-marks="5"><p class="pq"><strong>(c)</strong> Percentage change in the EUR against the USD if the rate was 1.1800 last month. <span class="badge">5 marks</span></p>
<details class="answer"><summary>Answer</summary><p>% change = (new − old) / old = (1.2042 − 1.1800) / 1.1800 = <strong>+<span class="num" data-check="fx.pctChange(1.18,1.2042)*100" data-dp="2">2.05</span>%</strong>.</p></details></div>
<div class="part" data-marks="5"><p class="pq"><strong>(d)</strong> Is that an appreciation or a depreciation of the euro? <span class="badge">5 marks</span></p>
<details class="answer"><summary>Answer</summary><p>An <strong>appreciation of the euro</strong> by 2.05%: one euro now buys more dollars (1.2042 instead of 1.1800). Correspondingly the USD has depreciated against the euro, by 1.1800/1.2042 − 1 = <span class="num" data-check="(1.18/1.2042-1)*100" data-dp="2">-2.01</span>%.</p></details></div>
</div>

<div class="q-block" data-marks="20">
<h3>Question 2 · Hedging a GBP receivable with futures <span class="badge">20 marks</span></h3>
<p>A US company will receive GBP1,000,000 in three months.</p>
<div class="part" data-marks="5"><p class="pq"><strong>(a)</strong> The risk facing the company. <span class="badge">5 marks</span></p>
<details class="answer"><summary>Answer</summary><p><strong>Transaction exposure:</strong> the receivable is denominated in GBP but the company's functional currency is USD. If the <strong>GBP depreciates</strong> against the USD before payment, the GBP1,000,000 will convert into fewer dollars, reducing revenue and profit. Example: at USD1.30 the receivable is worth USD1,300,000; at USD1.25 only USD1,250,000.</p></details></div>
<div class="part" data-marks="5"><p class="pq"><strong>(b)</strong> Buy or sell GBP futures to hedge? <span class="badge">5 marks</span></p>
<details class="answer"><summary>Answer</summary><p><strong>Sell GBP futures</strong> (a short position) for three-month delivery, covering GBP1,000,000. The company will be long GBP when it receives payment, so it takes the opposite position in futures. If the GBP falls, the short futures position gains.</p></details></div>
<div class="part" data-marks="10"><p class="pq"><strong>(c)</strong> How the futures position locks in the exchange rate. <span class="badge">10 marks</span></p>
<details class="answer"><summary>Answer</summary><ul>
<li>Selling GBP futures today at a futures rate, say USD1.30, obliges the company to sell GBP at USD1.30 on the settlement date, whatever the spot rate is then.</li>
<li><strong>If the GBP falls</strong> to USD1.25: the receivable converted at spot gives USD1,250,000, but the short futures position gains (1.30 − 1.25) × 1,000,000 = USD<span class="num" data-check="(1.30-1.25)*1e6" data-dp="0">50,000</span>. Total = USD1,300,000.</li>
<li><strong>If the GBP rises</strong> to USD1.35: the receivable gives USD1,350,000, but the futures position loses USD50,000. Total = USD1,300,000.</li>
<li>Either way the company receives about USD1,300,000: gains and losses on the futures offset changes in the value of the receivable. With daily marking to market these gains and losses are settled each day through the margin account.</li>
<li>Number of contracts = exposure ÷ contract size (e.g. 1,000,000 ÷ 62,500 = <span class="num" data-check="Math.ceil(1e6/62500)" data-dp="0">16</span> CME pound contracts).</li>
<li>Trade-off: the company gives up any gain if the GBP appreciates, and a small basis risk remains if the futures maturity does not match the receipt date.</li></ul></details></div>
</div>

<div class="q-block" data-marks="20">
<h3>Question 3 · Triangular arbitrage <span class="badge">20 marks</span></h3>
<p>Bank A: USD/EUR = 1.0800. Bank B: EUR/GBP = 0.8500. Bank C: GBP/USD = 1.3000. USD1,000,000 available.</p>
<div class="callout warn"><p>Read the quotes in market convention, as in Question 1: <strong>EUR1 = USD1.08</strong>, <strong>EUR1 = GBP0.85</strong>, <strong>GBP1 = USD1.30</strong>. State this assumption in your answer.</p></div>
<div class="part" data-marks="5"><p class="pq"><strong>(a)</strong> Implied USD–GBP cross rate from the first two quotes. <span class="badge">5 marks</span></p>
<details class="answer"><summary>Answer</summary><p>USD per GBP = (USD per EUR) ÷ (GBP per EUR) = 1.08 / 0.85 = <strong>USD<span class="num" data-check="1.08/0.85" data-dp="4">1.2706</span></strong> per GBP.</p></details></div>
<div class="part" data-marks="5"><p class="pq"><strong>(b)</strong> What does the implied rate show against the direct GBP/USD rate? <span class="badge">5 marks</span></p>
<details class="answer"><summary>Answer</summary><p>Bank C quotes GBP1 = USD1.3000, above the implied USD1.2706. The <strong>GBP is overvalued at Bank C</strong> (or undervalued via EUR) by 1.30/1.2706 − 1 = <span class="num" data-check="(1.30/(1.08/0.85)-1)*100" data-dp="2">2.31</span>%. Since the quoted and implied cross rates differ, triangular arbitrage is possible: obtain GBP cheaply through EUR and sell it at Bank C.</p></details></div>
<div class="part" data-marks="10"><p class="pq"><strong>(c)</strong> Is there a triangular arbitrage opportunity? Show the sequence. <span class="badge">10 marks</span></p>
<details class="answer"><summary>Answer</summary><p><strong>Yes.</strong> Route: USD → EUR → GBP → USD.</p><ol>
<li>Bank A: sell USD for EUR: 1,000,000 / 1.08 = EUR<span class="num" data-check="1e6/1.08" data-dp="2">925,925.93</span>.</li>
<li>Bank B: sell EUR for GBP: 925,925.93 × 0.85 = GBP<span class="num" data-check="1e6/1.08*0.85" data-dp="2">787,037.04</span>.</li>
<li>Bank C: sell GBP for USD: 787,037.04 × 1.30 = USD<span class="num" data-check="1e6/1.08*0.85*1.30" data-dp="2">1,023,148.15</span>.</li></ol>
<p>Profit = <strong>USD<span class="num" data-check="1e6/1.08*0.85*1.30-1e6" data-dp="2">23,148.15</span></strong> (2.31%), before transaction costs. The reverse route (USD → GBP → EUR → USD) returns only USD<span class="num" data-check="1e6/1.30/0.85*1.08" data-dp="2">977,375.57</span>, a loss. As arbitrageurs sell GBP at Bank C and buy it at Bank B, the rates move back into line.</p></details></div>
</div>

<div class="q-block" data-marks="20">
<h3>Question 4 · PPP, the international Fisher effect and IRP <span class="badge">20 marks</span></h3>
<div class="part" data-marks="5"><p class="pq"><strong>(a)</strong> Inflation: US (home) 2%, UK (foreign) 5%. Expected change in the GBP under PPP. <span class="badge">5 marks</span></p>
<details class="answer"><summary>Answer</summary><p>$e_{GBP} = \frac{1 + I_{US}}{1 + I_{UK}} - 1 = \frac{1.02}{1.05} - 1$ = <strong><span class="num" data-check="(1.02/1.05-1)*100" data-dp="2">-2.86</span>%</strong> (approximately 2% − 5% = −3%).</p>
<p>The GBP should <strong>depreciate</strong> by about 2.86% against the USD, because higher UK inflation erodes its purchasing power: UK goods become less competitive, so demand for GBP falls.</p></details></div>
<div class="part" data-marks="5"><p class="pq"><strong>(b)</strong> Nominal interest: Japan 1%, Australia 4%. Expected change in the JPY against the AUD under the IFE. <span class="badge">5 marks</span></p>
<details class="answer"><summary>Answer</summary><p>Taking Australia as home: $e_{JPY} = \frac{1 + i_{AUD}}{1 + i_{JPY}} - 1 = \frac{1.04}{1.01} - 1$ = <strong>+<span class="num" data-check="(1.04/1.01-1)*100" data-dp="2">2.97</span>%</strong> (approximately 4% − 1% = 3%).</p>
<p>The JPY should <strong>appreciate</strong> by about 2.97% against the AUD. The higher Australian rate reflects higher expected inflation, so the AUD is expected to depreciate, offsetting its interest advantage. An investor earns the same in either currency once adjusted for the exchange rate change.</p></details></div>
<div class="part" data-marks="10"><p class="pq"><strong>(c)</strong> An analyst proposes borrowing JPY at 1%, investing in BRL at 10%, and selling BRL forward to "lock in a 9% risk-free profit". Examine the flaw using IRP. <span class="badge">10 marks</span></p>
<details class="answer"><summary>Answer</summary><ul>
<li><strong>Core mechanism of IRP:</strong> in equilibrium the forward premium or discount offsets the interest rate differential, so a covered (hedged) foreign investment earns the same as the home rate.</li>
<li><strong>Forward pricing:</strong> $F = S \times \frac{1 + i_{JPY}}{1 + i_{BRL}}$, so the BRL trades at a forward discount of 1.01/1.10 − 1 = <span class="num" data-check="(1.01/1.10-1)*100" data-dp="2">-8.18</span>% against the JPY.</li>
<li><strong>Result:</strong> borrow JPY100, convert to BRL at $S$, earn 10%, sell forward at $F$: you receive JPY100 × 1.10 × $F/S$ = JPY100 × 1.10 × 1.01/1.10 = JPY101. That exactly repays the JPY loan with 1% interest: <strong>zero profit</strong>, not 9%.</li>
<li><strong>Arbitrage process:</strong> if the forward discount were smaller than 8.18%, many traders would borrow JPY, buy BRL spot and sell BRL forward. This raises the BRL spot price and lowers its forward price (and pushes interest rates together) until the forward discount again equals the differential and the profit disappears.</li>
<li><strong>The flaw:</strong> the analyst compares nominal interest rates but ignores the forward discount. The 9% interest gain is offset by the BRL's forward discount, so the strategy is either riskless with no profit (covered) or profitable only if unhedged, which is then exposed to BRL depreciation and is not "no-risk".</li></ul></details></div>
</div>

<div class="q-block" data-marks="20">
<h3>Question 5 · Exposure and country risk in capital budgeting <span class="badge">20 marks</span></h3>
<div class="part" data-marks="4"><p class="pq"><strong>(a)(i)</strong> Transaction exposure. <span class="badge">4 marks</span></p>
<details class="answer"><summary>Answer</summary><p>The sensitivity of <strong>contractual foreign-currency cash flows</strong> (receivables, payables, loans) to exchange rate changes between the date of the contract and settlement. Relevant because it changes the actual home-currency cash received or paid, e.g. a Malaysian importer owing USD200,000 pays more ringgit if the ringgit depreciates. It is hedged with forwards, futures, money market hedges or options.</p></details></div>
<div class="part" data-marks="4"><p class="pq"><strong>(a)(ii)</strong> Economic exposure. <span class="badge">4 marks</span></p>
<details class="answer"><summary>Answer</summary><p>The sensitivity of the MNC's <strong>future cash flows and value</strong>, including non-contractual ones, to exchange rate movements. It covers effects on sales volumes, prices and costs, e.g. a stronger ringgit makes a purely local Malaysian firm's products dearer than imports, reducing its sales even with no foreign contracts. It is long term and managed by restructuring operations (sourcing, production location, financing in the same currency as revenues).</p></details></div>
<div class="part" data-marks="4"><p class="pq"><strong>(a)(iii)</strong> Translation exposure. <span class="badge">4 marks</span></p>
<details class="answer"><summary>Answer</summary><p>The exposure of the MNC's <strong>consolidated financial statements</strong> to exchange rate changes when foreign subsidiaries' accounts are translated into the parent's currency. A depreciation of the subsidiary's currency reduces reported earnings and asset values denominated in the parent's currency. It is an accounting effect with no direct cash flow, but it can influence share prices and debt covenants.</p></details></div>
<div class="part" data-marks="8"><p class="pq"><strong>(b)</strong> How country risk analysis can be incorporated into international capital budgeting. <span class="badge">8 marks</span></p>
<details class="answer"><summary>Answer</summary><ul>
<li><strong>Adjust the discount rate:</strong> add a country risk premium to the required return; riskier countries are discounted at a higher rate. Simple, but it applies the same adjustment to every cash flow.</li>
<li><strong>Adjust the cash flows:</strong> modify the estimated cash flows for specific risks, e.g. higher host-country taxes, blocked funds (delayed remittances), a lower salvage value after expropriation, or lower sales from consumer hostility.</li>
<li><strong>Probability (scenario) analysis:</strong> estimate the NPV under each scenario (e.g. a tax increase or blocked funds), weight by probabilities and compute the expected NPV and the probability of a negative NPV.</li>
<li><strong>Sensitivity analysis:</strong> test how the NPV changes with key country risk variables.</li></ul>
<p>Accept the project only if the risk-adjusted NPV remains positive.</p></details></div>
</div>
`);
