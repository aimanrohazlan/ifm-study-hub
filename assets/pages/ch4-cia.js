IFM.page('ch4-cia', String.raw`<header class="page-header"><span class="eyebrow">CH4 · LESSON 3 OF 7</span><h2>Covered interest arbitrage</h2><p class="summary">When the market forward rate differs from the IRP rate, borrow in one currency, invest in the other, and lock the conversion with a forward to earn a riskless profit (Study Focus 3).</p></header>

<section class="big-story">
<p>Interest rate parity is a "should". Covered interest arbitrage is what happens when it <em>doesn't</em> hold. If the forward rate is out of line, a trader can compare two <strong>covered</strong> routes for the same money: invest at home, or convert, invest abroad and sell the proceeds forward. Whichever route pays more, the trader borrows in the other currency and pockets the difference, with no exchange-rate risk because the forward locks the conversion.</p>
</section>

<section class="concept-tabs">
<div class="tabs" role="tablist"><button class="tab" data-tab="steps">Steps</button><button class="tab" data-tab="w5">Lecturer example</button><button class="tab" data-tab="nz">Both investors</button><button class="tab" data-tab="lim">Why it may fail</button></div>
<div class="tab-panel" data-panel="steps">
<ol><li>Compute the <strong>home route</strong>: $A(1 + i_h t)$.</li>
<li>Compute the <strong>covered foreign route</strong>: $\frac{A}{S}(1 + i_f t) \times F$.</li>
<li>The higher route is where you <strong>invest</strong>; <strong>borrow</strong> in the other currency.</li>
<li>Execute together: borrow → convert at spot → deposit → sell the proceeds forward → at maturity convert, repay the loan, keep the profit.</li>
<li>Profit = difference between the two routes (before transaction costs).</li></ol>
</div>
<div class="tab-panel" data-panel="w5">
<p>USD1,000,000; US 5%; UK 8%; spot USD1.80/GBP; 1-year forward USD1.78/GBP.</p>
<ul><li>US route: 1,000,000 × 1.05 = USD<span class="num" data-check="fx.cia({S:1.80,F:1.78,iHome:0.05,iForeign:0.08,amountHome:1e6}).homeValue" data-dp="0">1,050,000</span></li>
<li>UK covered route: 1,000,000 ÷ 1.80 × 1.08 × 1.78 = USD<span class="num" data-check="fx.cia({S:1.80,F:1.78,iHome:0.05,iForeign:0.08,amountHome:1e6}).foreignRouteValue" data-dp="0">1,068,000</span></li>
<li>Difference USD<span class="num" data-check="fx.cia({S:1.80,F:1.78,iHome:0.05,iForeign:0.08,amountHome:1e6}).profit" data-dp="0">18,000</span>: borrow USD at 5%, invest in GBP at 8%, sell GBP forward.</li></ul>
<p class="muted">IRP forward would be $1.80 \times \frac{1.05}{1.08}$ = USD<span class="num" data-check="fx.irpForward(1.80,0.05,0.08)" data-dp="4">1.7500</span>/GBP. The quoted 1.78 is too high, so GBP is overpriced forward: sell GBP forward.</p>
</div>
<div class="tab-panel" data-panel="nz">
<p>Past-paper style: NZ 6%, US 10%, spot USD0.50/NZD, forward USD0.54/NZD.</p>
<p><strong>US investor</strong> (USD1,000,000): 1,000,000 ÷ 0.50 = NZD2,000,000 × 1.06 × 0.54 = USD<span class="num" data-check="fx.cia({S:0.50,F:0.54,iHome:0.10,iForeign:0.06,amountHome:1e6}).foreignRouteValue" data-dp="0">1,144,800</span>: a covered yield of <span class="num" data-check="(fx.cia({S:0.50,F:0.54,iHome:0.10,iForeign:0.06,amountHome:1e6}).foreignRouteValue/1e6-1)*100" data-dp="2">14.48</span>% versus 10% at home. Covered investment in NZD pays.</p>
<p><strong>NZ investor</strong> (NZD1,000,000): → USD500,000 × 1.10 = USD550,000 ÷ 0.54 = NZD<span class="num" data-check="1e6*0.50*1.10/0.54" data-dp="2">1,018,518.52</span>: a yield of <span class="num" data-check="(0.50*1.10/0.54-1)*100" data-dp="2">1.85</span>% versus 6% at home. Investing in the US does not pay.</p>
<p>The <strong>US investor benefits</strong>: the NZD's forward premium (0.54 vs 0.50) adds to the NZ interest rather than offsetting it.</p>
</div>
<div class="tab-panel" data-panel="lim">
<ul><li><strong>Transaction costs</strong>: bid–ask spreads on spot and forward reduce the profit.</li>
<li><strong>Borrowing rates exceed lending rates</strong>: use the borrowing rate for the loan leg.</li>
<li><strong>Capital controls and taxes</strong> may restrict or tax the flows.</li>
<li><strong>Counterparty and political risk</strong> on deposits held abroad.</li></ul>
<p>Small deviations inside these costs are not exploitable: the textbook's "neutral band" around IRP.</p>
</div>
</section>

<figure class="widget" data-widget="cia"></figure>

<section class="scenarios">
<div class="scenario"><h4>The forward rate equals the IRP rate. What profit is available?</h4><button class="reveal">Show</button><div class="reveal-body">None. Both covered routes return the same amount; the forward premium/discount exactly adjusts for the interest differential.</div></div>
<div class="scenario"><h4>Covered route abroad pays less than home. What do you do?</h4><button class="reveal">Show</button><div class="reveal-body">Reverse the trade: borrow the <em>foreign</em> currency, convert to home, invest at the home rate, and buy the foreign currency forward to repay the loan.</div></div>
</section>

<section class="exam-lens">
<ul>
<li>Typical: "Construct and justify that covered arbitrage profits exist" (10–12 marks). Show both routes, state the direction (borrow X, invest Y), list the four transactions, give the profit.</li>
<li>Some questions say "use USD1,500,000 <em>or</em> £1,000,000": borrow the currency you are told to borrow. The profit appears in that currency.</li>
</ul>
</section>

<section class="quick-check">
<p>Spot USD1.25/GBP, 1-year forward USD1.24/GBP, US 4%, UK 5%. Is there covered arbitrage for USD1,000,000?</p>
<button class="reveal">Reveal</button><div class="reveal-body">UK route: 1,000,000 ÷ 1.25 × 1.05 × 1.24 = USD<span class="num" data-check="fx.cia({S:1.25,F:1.24,iHome:0.04,iForeign:0.05,amountHome:1e6}).foreignRouteValue" data-dp="0">1,041,600</span> vs US USD1,040,000: borrow USD, invest in GBP, profit USD<span class="num" data-check="fx.cia({S:1.25,F:1.24,iHome:0.04,iForeign:0.05,amountHome:1e6}).profit" data-dp="0">1,600</span> before costs. Practise with <a data-drill="d6">Drill D6</a>.</div>
</section>`);
