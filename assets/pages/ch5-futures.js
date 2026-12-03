IFM.page('ch5-futures', String.raw`<header class="page-header"><span class="eyebrow">CH5 · LESSON 2 OF 4</span><h2>Forwards vs futures</h2><p class="summary">Both lock in an exchange rate for a future date. A forward is a tailored OTC contract with a bank; a future is a standardised exchange-traded contract, marked to market daily. Past papers ask for this comparison almost every year.</p></header>

<section class="big-story">
<p>A Malaysian exporter expecting USD in three months can call its bank and agree a <strong>forward</strong> for exactly that amount and date. Or it can sell <strong>USD/MYR futures</strong> on Bursa Malaysia Derivatives: standard contract sizes and dates, a clearing house standing behind every trade, and gains and losses settled <em>every day</em>. Same purpose, different plumbing.</p>
</section>

<section class="concept-tabs">
<div class="tabs" role="tablist"><button class="tab" data-tab="cmp">Comparison</button><button class="tab" data-tab="std">Standard features</button><button class="tab" data-tab="hedge">Hedging with futures</button><button class="tab" data-tab="mtm">Marking to market</button></div>
<div class="tab-panel" data-panel="cmp">
<table><tr><th>Feature</th><th>Forward</th><th>Futures</th></tr>
<tr><td>Trading platform</td><td>OTC, negotiated with a bank</td><td>Organised exchange (e.g. CME, Bursa Malaysia Derivatives)</td></tr>
<tr><td>Contract terms</td><td>Tailored amount and date</td><td>Standardised size and delivery dates</td></tr>
<tr><td>Settlement</td><td>At maturity, usually by delivery</td><td>Marked to market daily; most closed out before delivery</td></tr>
<tr><td>Counterparty risk</td><td>Bank's credit risk</td><td>Clearing house guarantees; margins required</td></tr>
<tr><td>Flexibility / liquidity</td><td>Flexible but hard to unwind</td><td>Less flexible; easy to offset in a liquid market</td></tr>
<tr><td>Cost</td><td>Built into the bid–ask spread</td><td>Brokerage commission and margin deposits</td></tr></table>
</div>
<div class="tab-panel" data-panel="std"><p><span class="beyond" title="Not in your lecturer's slides. Source: past papers.">Beyond lecture slides · past papers</span></p>
<p>Exchange-set features: <strong>contract size</strong> (e.g. GBP62,500, EUR125,000), <strong>delivery months</strong> (March, June, September, December), <strong>delivery date</strong>, <strong>price quotation</strong> and minimum tick, <strong>margin requirements</strong> (initial and maintenance), daily <strong>price limits</strong> and trading hours, and the <strong>clearing house</strong> as counterparty to every trade.</p>
</div>
<div class="tab-panel" data-panel="hedge">
<ul><li><strong>Payable</strong> in foreign currency (importer): <strong>buy</strong> (go long) futures. Gains offset a rise in the foreign currency.</li>
<li><strong>Receivable</strong> (exporter): <strong>sell</strong> (go short) futures. Gains offset a fall in the foreign currency.</li></ul>
<p><span class="beyond" title="Not in your lecturer's slides. Source: past papers.">Beyond lecture slides · past papers</span> Contracts needed = exposure ÷ contract size, rounded up for full protection. EUR10,000,000 ÷ 125,000 = <span class="num" data-check="fx.contractsNeeded(10e6,125000)" data-dp="0">80</span> futures; with 62,500-unit options = <span class="num" data-check="fx.contractsNeeded(10e6,62500)" data-dp="0">160</span> options.</p>
</div>
<div class="tab-panel" data-panel="mtm"><p><span class="beyond" title="Not in your lecturer's slides. Source: past papers.">Beyond lecture slides · past papers</span> Margins and the clearing house go beyond the lecturer's "marked to market daily".</p>
<p>Each day the clearing house settles the change in the futures price to each margin account. A long GBP62,500 contract that settles at 1.2750 after 1.2700 gains USD<span class="num" data-check="62500*(1.2750-1.2700)" data-dp="2">312.50</span>, credited that day; the short side is debited the same amount. If a margin balance falls below the maintenance level, a <strong>margin call</strong> requires more funds.</p>
</div>
</section>

<figure class="diagram"><svg viewBox="0 0 640 160" role="img" aria-label="Forward is bilateral, futures go through a clearing house">
<g font-size="14" text-anchor="middle">
<rect x="10" y="50" width="120" height="50" rx="10" fill="none" stroke="currentColor" stroke-width="2"/><text x="70" y="80">Firm</text>
<rect x="190" y="50" width="120" height="50" rx="10" fill="none" stroke="currentColor" stroke-width="2"/><text x="250" y="80">Bank</text>
<line x1="132" y1="75" x2="188" y2="75" stroke="currentColor" stroke-width="3"/><text x="160" y="35">Forward (OTC)</text>
<rect x="350" y="50" width="80" height="50" rx="10" fill="none" stroke="currentColor" stroke-width="2"/><text x="390" y="80">Buyer</text>
<rect x="460" y="40" width="80" height="70" rx="10" fill="none" stroke="currentColor" stroke-width="3"/><text x="500" y="72">Clearing</text><text x="500" y="90">house</text>
<rect x="570" y="50" width="65" height="50" rx="10" fill="none" stroke="currentColor" stroke-width="2"/><text x="602" y="80">Seller</text>
<line x1="432" y1="75" x2="458" y2="75" stroke="currentColor" stroke-width="3"/><line x1="542" y1="75" x2="568" y2="75" stroke="currentColor" stroke-width="3"/><text x="495" y="35">Futures (exchange)</text>
<text x="495" y="135">daily marking to market</text></g></svg>
<figcaption>The clearing house removes bilateral counterparty risk.</figcaption></figure>

<section class="scenarios">
<div class="scenario"><h4>A US firm will receive GBP1,000,000 in 3 months. Buy or sell GBP futures?</h4><button class="reveal">Show</button><div class="reveal-body"><strong>Sell</strong> GBP futures (<span class="num" data-check="fx.contractsNeeded(1e6,62500)" data-dp="0">16</span> contracts of GBP62,500). If the pound falls, the futures gain offsets the lower USD value of the receipt, locking in roughly today's futures rate.</div></div>
<div class="scenario"><h4>A Malaysian importer owes USD250,000 on an odd date (17 May). Which instrument fits better?</h4><button class="reveal">Show</button><div class="reveal-body">A forward: it can be tailored to the exact amount and date, while futures only come in standard sizes and delivery months.</div></div>
</section>

<section class="exam-lens">
<ul><li>"Compare futures and forwards on trading platform, contract terms, settlement and flexibility" (8 marks): use the table, two marks per dimension.</li>
<li>"Explain how buying or selling futures locks in the rate" (10 marks): describe the position, then show that the futures gain or loss offsets the spot loss or gain.</li></ul>
</section>

<section class="quick-check">
<p>Texas Instruments must pay EUR10m in 90 days; futures are EUR125,000. How many contracts, and long or short?</p>
<button class="reveal">Reveal</button><div class="reveal-body"><span class="num" data-check="fx.contractsNeeded(10e6,125000)" data-dp="0">80</span> contracts, <strong>long</strong> (buy), because it has a payable. Practise with <a data-drill="d13">Drill D13</a>.</div>
</section>`);
