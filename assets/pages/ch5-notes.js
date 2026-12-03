IFM.page('ch5-notes', String.raw`<header class="page-header"><span class="eyebrow">CH5 · FULL NOTES</span><h2>Forecasting and currency derivatives</h2><p class="summary">Forecasting approaches, forwards, futures, options and hedge selection on one page.</p></header>

<div class="card"><h3>Forecasting</h3>
<p><strong>Why:</strong> budgeting, pricing, investment appraisal, hedging, financing. <strong>Efficient-market:</strong> the forward rate is the best predictor (random walk). <strong>Fundamental:</strong> PPP, IFE, growth, BOP and money supply models. <strong>Technical:</strong> chart patterns (moving-average crossovers, head-and-shoulders). Forecasts carry error, so material exposures are hedged.</p></div>

<div class="card"><h3>Forwards vs futures</h3>
<p>Forward: OTC, tailored, settles at maturity, bank credit risk, no upfront cost. Futures: exchange-traded, standardised (size, delivery months), marked to market daily, clearing house, margins, easy to offset. Payable → buy (long) futures; receivable → sell (short). <span class="beyond" title="Not in your lecturer's slides. Source: past papers.">Beyond lecture slides · past papers</span> Contracts = exposure ÷ size, rounded up (EUR10m ÷ 125,000 = 80).</p></div>

<div class="card"><h3>Options</h3>
<p>Call = right to buy; put = right to sell; buyer pays a premium; writer has the obligation. Call intrinsic = max(S − K, 0); put = max(K − S, 0); buyer net = intrinsic − premium; writer net = −buyer net. Break-even: call K + premium, put K − premium. <span class="beyond" title="Not in your lecturer's slides. Source: past papers.">Beyond lecture slides · past papers</span> Premium factors: spot vs strike, time to expiry, volatility, interest differential. Week 6: K 4.25, premium 0.05, spot 4.40 → net RM<span class="num" data-check="fx.optionOutcome({type:'call',side:'buyer',K:4.25,premium:0.05,spot:4.40}).netPerUnit" data-dp="2">0.10</span>/USD.</p></div>

<div class="card"><h3>Choosing the hedge</h3>
<p>Importer (payable): buy forward or buy a call. Exporter (receivable): sell forward or buy a put. Forward = certainty, no premium, obligation. Option = capped worst case, keeps the upside, costs a premium, suits uncertain exposures (tenders).</p></div>`);
