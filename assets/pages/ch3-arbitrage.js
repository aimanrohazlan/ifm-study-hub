IFM.page('ch3-arbitrage', String.raw`<header class="page-header"><span class="eyebrow">CH3 · LESSON 5 OF 7</span><h2>Locational and triangular arbitrage</h2><p class="summary">When quotes are inconsistent across banks or across three currencies, route money through the mispriced quote for a riskless profit. Triangular arbitrage appears in almost every past paper.</p></header>

<section class="big-story">
<p>Three currencies, three quotes. Two of them imply what the third <em>should</em> be. If the bank quoting the third is out of line, you can start with one currency, go round the triangle, and come back with <strong>more than you started with</strong>, at no risk, because all three trades happen at once at known prices.</p>
</section>

<section class="concept-tabs">
<div class="tabs" role="tablist"><button class="tab" data-tab="steps">Steps</button><button class="tab" data-tab="w">Worked example</button><button class="tab" data-tab="pp">Past-paper style</button><button class="tab" data-tab="loc">Locational</button></div>
<div class="tab-panel" data-panel="steps">
<ol><li>Compute the <strong>implied cross rate</strong> from the two quotes that share a common currency.</li>
<li>Compare it with the <strong>quoted cross rate</strong>. If they differ, an opportunity exists (before costs).</li>
<li>Decide the direction: <strong>sell</strong> the currency where it is overvalued (quoted above implied), <strong>buy</strong> it where it is undervalued.</li>
<li>Go round the loop from your starting currency, converting at each quote; show the amount after every leg.</li>
<li>Profit = final amount − starting amount. Arbitrage activity then pushes the quoted cross back to the implied rate.</li></ol>
</div>
<div class="tab-panel" data-panel="w">
<p>USD/MYR 4.40; EUR/USD 1.10; quoted EUR/MYR 4.90. Implied EUR/MYR = 1.10 × 4.40 = <span class="num" data-check="1.10*4.40" data-dp="4">4.8400</span> &lt; 4.90, so the EUR is <strong>overvalued</strong> in the EUR/MYR market: sell EUR there.</p>
<table><tr><th>Leg</th><th>Working</th><th>Amount</th></tr>
<tr><td>1. RM → USD</td><td>1,000,000 ÷ 4.40</td><td>USD<span class="num" data-check="fx.triangular([{base:'USD',quote:'MYR',rate:4.40},{base:'EUR',quote:'USD',rate:1.10},{base:'EUR',quote:'MYR',rate:4.90}],'MYR',1e6).legs[1]" data-dp="2">227,272.73</span></td></tr>
<tr><td>2. USD → EUR</td><td>÷ 1.10</td><td>EUR<span class="num" data-check="fx.triangular([{base:'USD',quote:'MYR',rate:4.40},{base:'EUR',quote:'USD',rate:1.10},{base:'EUR',quote:'MYR',rate:4.90}],'MYR',1e6).legs[2]" data-dp="2">206,611.57</span></td></tr>
<tr><td>3. EUR → RM</td><td>× 4.90</td><td>RM<span class="num" data-check="fx.triangular([{base:'USD',quote:'MYR',rate:4.40},{base:'EUR',quote:'USD',rate:1.10},{base:'EUR',quote:'MYR',rate:4.90}],'MYR',1e6).legs[3]" data-dp="2">1,012,396.69</span></td></tr></table>
<p>Profit RM<span class="num" data-check="fx.triangular([{base:'USD',quote:'MYR',rate:4.40},{base:'EUR',quote:'USD',rate:1.10},{base:'EUR',quote:'MYR',rate:4.90}],'MYR',1e6).profit" data-dp="2">12,396.69</span>.</p>
</div>
<div class="tab-panel" data-panel="pp">
<p>A Malaysian analyst has RM50,000. In Malaysia: RM4.00/USD, RM3.20/AUD, RM0.80/CNY. In China: CNY4.05/AUD and CNY4.92/USD. In Australia: AUD1.25/USD.</p>
<ul><li>AUD/USD implied = 4.00 ÷ 3.20 = 1.25 = quoted, so that triangle is consistent.</li>
<li>CNY per AUD implied = 3.20 ÷ 0.80 = 4.00 vs 4.05 quoted: the AUD is overvalued in China. RM → AUD → CNY → RM gives RM<span class="num" data-check="fx.triangular([{base:'AUD',quote:'MYR',rate:3.20},{base:'CNY',quote:'MYR',rate:0.80},{base:'AUD',quote:'CNY',rate:4.05}],'MYR',50000).legs[3]" data-dp="2">50,625.00</span>, a profit of RM<span class="num" data-check="fx.triangular([{base:'AUD',quote:'MYR',rate:3.20},{base:'CNY',quote:'MYR',rate:0.80},{base:'AUD',quote:'CNY',rate:4.05}],'MYR',50000).profit" data-dp="2">625.00</span>.</li>
<li>CNY per USD implied = 4.00 ÷ 0.80 = 5.00 vs 4.92 quoted: the USD is undervalued in China. RM → CNY → USD → RM gives RM<span class="num" data-check="fx.triangular([{base:'USD',quote:'MYR',rate:4.00},{base:'CNY',quote:'MYR',rate:0.80},{base:'USD',quote:'CNY',rate:4.92}],'MYR',50000).legs[3]" data-dp="2">50,813.01</span>, a profit of RM<span class="num" data-check="fx.triangular([{base:'USD',quote:'MYR',rate:4.00},{base:'CNY',quote:'MYR',rate:0.80},{base:'USD',quote:'CNY',rate:4.92}],'MYR',50000).profit" data-dp="2">813.01</span>: the better opportunity.</li></ul>
</div>
<div class="tab-panel" data-panel="loc"><p><span class="beyond" title="Not in your lecturer's slides. Source: past papers.">Beyond lecture slides · past papers</span></p>
<p><strong>Locational arbitrage:</strong> two banks quote the same currency pair differently. Bank A: NZD 0.635–0.640 USD; Bank B: NZD 0.645–0.650 USD. Buy NZD at A's ask (0.640) and sell at B's bid (0.645): USD0.005 per NZD, or USD<span class="num" data-check="(0.645-0.640)*1e6" data-dp="0">5,000</span> per NZD1,000,000. Demand at A and supply at B realign the quotes.</p>
</div>
</section>

<figure class="widget" data-widget="triangle"></figure>

<section class="scenarios">
<div class="scenario"><h4>The quoted cross equals the implied cross. What do you report?</h4><button class="reveal">Show</button><div class="reveal-body">No triangular arbitrage opportunity: the quotes are internally consistent. Show the comparison as your evidence.</div></div>
<div class="scenario"><h4>You go round the loop the wrong way. What happens?</h4><button class="reveal">Show</button><div class="reveal-body">You end with <em>less</em> than you started. A negative result means reverse the direction: the profitable loop is always the opposite one.</div></div>
</section>

<section class="exam-lens">
<ul>
<li>"Define triangular arbitrage, including the conditions" (6 marks): three currencies; the quoted cross ≠ implied cross; simultaneous trades; riskless; bid–ask spreads and costs must not exceed the discrepancy.</li>
<li>"Construct the steps with USD1,000,000" (8 marks): implied cross, direction, three legs with amounts, profit, plus one line on how arbitrage restores equilibrium.</li>
</ul>
</section>

<section class="quick-check">
<p>USD/SGD 1.35, USD/MYR 4.50, quoted SGD/MYR 3.30. Overvalued currency in the cross market?</p>
<button class="reveal">Reveal</button><div class="reveal-body">Implied SGD/MYR = 4.50 ÷ 1.35 = <span class="num" data-check="4.50/1.35" data-dp="4">3.3333</span> &gt; 3.30, so the SGD is <strong>undervalued</strong> in the cross market (the MYR is overvalued). Buy SGD with MYR there: USD → MYR → SGD → USD. Practise with <a data-drill="d4">Drill D4</a>.</div>
</section>`);
