IFM.page('ch5-options', String.raw`<header class="page-header"><span class="eyebrow">CH5 · LESSON 3 OF 4</span><h2>Currency options</h2><p class="summary">A call gives the right to buy, a put the right to sell, at the strike price. The buyer pays a premium for the right; the writer receives it and takes the obligation.</p></header>

<section class="big-story">
<p>A forward locks you in whether the market moves for you or against you. An <strong>option</strong> is like insurance: pay a premium today, and you are protected if the rate moves against you, but you can walk away and use the better market rate if it moves in your favour. That flexibility is what the premium buys.</p>
</section>

<section class="concept-tabs">
<div class="tabs" role="tablist"><button class="tab" data-tab="t">Terms</button><button class="tab" data-tab="f">Payoff formulas</button><button class="tab" data-tab="w">Worked examples</button><button class="tab" data-tab="prem">What drives the premium</button></div>
<div class="tab-panel" data-panel="t">
<table><tr><th></th><th>Call</th><th>Put</th></tr>
<tr><td>Buyer (long)</td><td>Right to <strong>buy</strong> the currency at the strike</td><td>Right to <strong>sell</strong> the currency at the strike</td></tr>
<tr><td>Writer (short) <span class="beyond" title="Not in your lecturer's slides. Source: past papers.">Beyond lecture slides · past papers</span></td><td>Obligation to sell if exercised</td><td>Obligation to buy if exercised</td></tr>
<tr><td>Exercised when</td><td>spot &gt; strike (in the money)</td><td>spot &lt; strike</td></tr></table>
<p>American options can be exercised any time before expiry; European only at expiry.</p>
</div>
<div class="tab-panel" data-panel="f">
$$\text{Call intrinsic} = \max(S - K, 0) \qquad \text{Put intrinsic} = \max(K - S, 0)$$
$$\text{Buyer net} = \text{intrinsic} - \text{premium} \qquad \text{Writer net} = \text{premium} - \text{intrinsic}$$
<p>Break-even spot: call = K + premium; put = K − premium. The buyer's maximum loss is the premium; the writer's maximum gain is the premium.</p>
</div>
<div class="tab-panel" data-panel="w">
<p><strong>Week 6:</strong> USD call, K RM4.25, premium RM0.05, spot at expiry RM4.40: exercise; intrinsic 0.15; net RM<span class="num" data-check="fx.optionOutcome({type:'call',side:'buyer',K:4.25,premium:0.05,spot:4.40}).netPerUnit" data-dp="2">0.10</span>/USD.</p>
<p><strong>Mr Raj:</strong> GBP call, premium USD0.02, K 1.45, spot 1.46, 31,250 units: net (0.01 − 0.02) × 31,250 = USD<span class="num" data-check="fx.optionOutcome({type:'call',side:'buyer',K:1.45,premium:0.02,spot:1.46,units:31250}).total" data-dp="2">-312.50</span>. He exercises (to recover part of the premium) but still makes a net loss.</p>
<p><strong>GoLive:</strong> CNY call, K RM0.66, premium 0.02, spot 0.70, 1,000 units: exercise; net RM<span class="num" data-check="fx.optionOutcome({type:'call',side:'buyer',K:0.66,premium:0.02,spot:0.70,units:1000}).total" data-dp="2">20.00</span>.</p>
<p><strong>Writer of an AUD put:</strong> K RM3.05, premium 0.15, spot 3.10, 1,000 units: the buyer does not exercise (spot &gt; strike), so the writer keeps RM<span class="num" data-check="fx.optionOutcome({type:'put',side:'writer',K:3.05,premium:0.15,spot:3.10,units:1000}).total" data-dp="2">150.00</span>.</p>
</div>
<div class="tab-panel" data-panel="prem"><p><span class="beyond" title="Not in your lecturer's slides. Source: past papers.">Beyond lecture slides · past papers</span></p>
<table><tr><th>Factor (call premium)</th><th>Relationship</th></tr>
<tr><td>Spot price relative to strike</td><td>Higher spot vs strike → higher call premium</td></tr>
<tr><td>Time to expiry</td><td>Longer → higher premium (more chance to end in the money)</td></tr>
<tr><td>Volatility of the currency</td><td>Higher → higher premium</td></tr>
<tr><td>Interest-rate differential</td><td>Affects the forward value of the currency</td></tr></table>
<p>For puts, a lower spot relative to the strike raises the premium; time and volatility work the same way.</p>
</div>
</section>

<figure class="widget" data-widget="payoff"></figure>

<section class="scenarios">
<div class="scenario"><h4>A company writes a Thai baht put: K RM0.12, premium RM0.02, 10,000 units; spot ends at RM0.17.</h4><button class="reveal">Show</button><div class="reveal-body">Spot &gt; strike, so the buyer will not exercise. The writer keeps the premium: RM<span class="num" data-check="fx.optionOutcome({type:'put',side:'writer',K:0.12,premium:0.02,spot:0.17,units:10000}).total" data-dp="2">200.00</span>.</div></div>
<div class="scenario"><h4>IRP holds; 3-month rates US 1%, Canada 4%; expected inflation US 5%, Canada 2%; CAD call K USD0.64, premium 0.02; spot 0.65. Profit on CAD100,000 if PPP holds?</h4><button class="reveal">Show</button><div class="reveal-body">Expected spot = 0.65 × 1.05/1.02 = USD<span class="num" data-check="fx.pppExact(0.65,0.05,0.02)" data-dp="4">0.6691</span>. Net = (0.6691 − 0.64 − 0.02) × 100,000 ≈ USD<span class="num" data-check="fx.optionOutcome({type:'call',side:'buyer',K:0.64,premium:0.02,spot:fx.pppExact(0.65,0.05,0.02),units:100000}).total" data-dp="2">911.76</span>. (The interest rates are distractors once PPP gives the expected spot.)</div></div>
</section>

<section class="exam-lens">
<ul><li>"Construct a graph for the call/put option": axes (spot at expiry, profit per unit), the strike, the flat line at −premium (buyer), the break-even, and the kink. Label the writer's profile as the mirror image if asked.</li>
<li>"Determine the action if the spot is X": compare with the strike, state exercise or not, then compute net profit per unit and in total.</li></ul>
</section>

<section class="quick-check">
<p>GBP put: K USD1.30, premium USD0.03, spot USD1.24, 62,500 units. Buyer's net profit?</p>
<button class="reveal">Reveal</button><div class="reveal-body">Exercise; intrinsic 0.06; net 0.03 × 62,500 = USD<span class="num" data-check="fx.optionOutcome({type:'put',side:'buyer',K:1.30,premium:0.03,spot:1.24,units:62500}).total" data-dp="2">1,875.00</span>. Practise with <a data-drill="d12">Drill D12</a>.</div>
</section>`);
