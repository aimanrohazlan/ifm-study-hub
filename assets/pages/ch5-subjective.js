IFM.page('ch5-subjective', String.raw`<header class="page-header"><span class="eyebrow">CH5 · SUBJECTIVE EXAM PREP</span><h2>Forecasting and derivatives: exam-style questions</h2><p class="summary">Derivatives appear in every past paper: forward vs futures comparisons, call vs put, premium factors, option profits and futures hedges.</p></header>

<div class="q-block">
<h3>Question 1 <span class="badge">20 marks</span></h3>
<p>MNCs use currency derivatives to hedge exposure to exchange-rate fluctuations, while speculators use them to take positions on expected movements.</p>
<div class="part"><p><strong>(a)</strong> Explain THREE differences between forward and futures contracts. <span class="badge">6 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body"><p>(1) <strong>Trading platform:</strong> forwards are negotiated OTC with a bank; futures trade on an organised exchange. (2) <strong>Contract terms:</strong> forwards are tailored in amount and maturity; futures have standardised sizes and delivery dates. (3) <strong>Settlement:</strong> forwards settle at maturity, usually by delivery; futures are marked to market daily through a clearing house and are usually closed out before delivery. (Also: counterparty risk vs clearing-house guarantee; margin requirements.)</p>
<p class="muted"><strong>Marking guide:</strong> 2 marks per difference (1 forward + 1 futures).</p></div></div>
<div class="part"><p><strong>(b)</strong> Differentiate a currency call option from a currency put option. <span class="badge">4 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body"><p>A <strong>call</strong> gives the buyer the right, but not the obligation, to <em>buy</em> a currency at the strike price within or at expiry; it is used to hedge payables and is exercised when spot &gt; strike. A <strong>put</strong> gives the right to <em>sell</em> a currency at the strike; it hedges receivables and is exercised when spot &lt; strike. Both require an upfront premium.</p></div></div>
<div class="part"><p><span class="beyond" title="Not in your lecturer's slides. Source: past papers.">Beyond lecture slides · past papers</span> <strong>(c)</strong> Explain THREE factors that affect currency call option premiums and the relationship for each. <span class="badge">6 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body"><p>(1) <strong>Spot price relative to strike:</strong> the higher the spot relative to the strike, the higher the call premium (more intrinsic value). (2) <strong>Time to expiration:</strong> the longer the period, the higher the premium (more time to move in the money). (3) <strong>Volatility of the currency:</strong> greater volatility raises the probability of a large favourable move, so the premium is higher.</p></div></div>
<div class="part"><p><strong>(d)</strong> An investor buys a EUR call: premium USD0.015, strike USD1.08, spot at exercise USD1.105, 62,500 units. Calculate the net profit. <span class="badge">4 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body"><p>Spot &gt; strike: exercise. Intrinsic = 1.105 − 1.08 = 0.025; net = 0.025 − 0.015 = 0.010 per EUR; total = USD<span class="num" data-check="fx.optionOutcome({type:'call',side:'buyer',K:1.08,premium:0.015,spot:1.105,units:62500}).total" data-dp="2">625.00</span>.</p>
<p class="muted"><strong>Marking guide:</strong> exercise decision (1) + intrinsic (1) + net per unit (1) + total (1).</p></div></div>
</div>

<div class="q-block">
<h3>Question 2 <span class="badge">20 marks</span></h3>
<p>A US-based company expects to receive <strong>GBP1,000,000</strong> in three months. The three-month GBP futures price is <strong>USD1.2700</strong>.</p>
<div class="part"><p><strong>(a)</strong> Explain the risk facing the company. <span class="badge">5 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body"><p>The company has <strong>transaction exposure</strong> on a GBP-denominated receivable: if the pound depreciates against the USD before receipt, it will convert into fewer dollars, reducing revenue and cash flow.</p></div></div>
<div class="part"><p><strong>(b)</strong> Should the company buy or sell GBP futures? <span class="badge">5 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body"><p><strong>Sell</strong> GBP futures (a short position) covering GBP1,000,000: <span class="num" data-check="fx.contractsNeeded(1e6,62500)" data-dp="0">16</span> contracts of GBP62,500. A short futures position gains when the pound falls, offsetting the lower USD value of the receivable.</p></div></div>
<div class="part"><p><strong>(c)</strong> Explain how this locks in the exchange rate, with a numerical illustration. <span class="badge">10 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body">
<p><strong>If the pound falls to USD1.2400:</strong> the spot receipt is USD<span class="num" data-check="1e6*1.24" data-dp="0">1,240,000</span>; the futures gain is (1.2700 − 1.2400) × 1,000,000 = USD<span class="num" data-check="(1.27-1.24)*1e6" data-dp="0">30,000</span>; total USD<span class="num" data-check="1e6*1.24+(1.27-1.24)*1e6" data-dp="0">1,270,000</span>.</p>
<p><strong>If the pound rises to USD1.3000:</strong> the spot receipt is USD1,300,000; the futures loss is USD30,000; total USD<span class="num" data-check="1e6*1.30-(1.30-1.27)*1e6" data-dp="0">1,270,000</span>.</p>
<p>Either way the company effectively receives USD1.27 per pound: the gain or loss on the futures, settled daily through marking to market, offsets the change in the receivable's value. The cost is giving up any gain from a stronger pound; there are margin requirements, and basis risk if the futures date differs from the receipt date.</p>
<p class="muted"><strong>Marking guide:</strong> mechanism (3) + two numerical scenarios (2 + 2) + locked-in rate (1) + limitations (2).</p></div></div>
</div>

<div class="q-block">
<h3>Question 3 <span class="badge">10 marks</span></h3>
<p>A Malaysian manufacturer imports raw materials from China. It is considering a 30 September call option on CNY1,000 at a strike of <strong>RM0.66/CNY</strong> with a premium of <strong>RM0.02</strong> per unit.</p>
<div class="part"><p><strong>(a)</strong> Describe the payoff graph of this call option for the buyer. <span class="badge">5 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body"><p>Horizontal axis: spot at expiry (RM/CNY); vertical axis: net profit per unit. For spot ≤ 0.66 the line is flat at −0.02 (the premium lost; option not exercised). Above 0.66 the line rises one-for-one, crossing zero at the <strong>break-even 0.68</strong> (strike + premium). Maximum loss = premium; profit unlimited as spot rises.</p></div></div>
<div class="part"><p><strong>(b)</strong> Determine the action and result if the spot on 30 September is RM0.70/CNY. <span class="badge">5 marks</span></p>
<button class="reveal">Model answer</button><div class="reveal-body"><p>Spot 0.70 &gt; strike 0.66: <strong>exercise</strong> and buy CNY at 0.66. Net profit = (0.70 − 0.66 − 0.02) × 1,000 = RM<span class="num" data-check="fx.optionOutcome({type:'call',side:'buyer',K:0.66,premium:0.02,spot:0.70,units:1000}).total" data-dp="2">20.00</span>. The effective cost of the CNY is 0.66 + 0.02 = RM0.68 per CNY instead of RM0.70.</p></div></div>
</div>`);
