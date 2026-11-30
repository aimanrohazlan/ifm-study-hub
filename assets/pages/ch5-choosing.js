IFM.page('ch5-choosing', String.raw`<header class="page-header"><span class="eyebrow">CH5 · LESSON 4 OF 4</span><h2>Choosing the hedge</h2><p class="summary">Match the instrument to the exposure: importers buy forwards or calls, exporters sell forwards or buy puts. Weigh certainty against flexibility and the option premium.</p></header>

<section class="big-story">
<p>Every hedge answers one question: <em>which way would a currency move hurt me?</em> An importer is hurt if the foreign currency appreciates, so it needs something that gains when that currency rises: a forward purchase or a <strong>call</strong>. An exporter is hurt if the foreign currency depreciates, so it needs something that gains when it falls: a forward sale or a <strong>put</strong>.</p>
</section>

<section class="concept-tabs">
<div class="tabs" role="tablist"><button class="tab" data-tab="m">Matching</button><button class="tab" data-tab="cmp">Forward vs option</button><button class="tab" data-tab="w">Worked example</button></div>
<div class="tab-panel" data-panel="m">
<table><tr><th>Exposure</th><th>Risk</th><th>Forward/futures</th><th>Option</th></tr>
<tr><td>Payable (importer)</td><td>Foreign currency appreciates</td><td>Buy forward / long futures</td><td>Buy a <strong>call</strong></td></tr>
<tr><td>Receivable (exporter)</td><td>Foreign currency depreciates</td><td>Sell forward / short futures</td><td>Buy a <strong>put</strong></td></tr></table>
</div>
<div class="tab-panel" data-panel="cmp">
<table><tr><th></th><th>Forward</th><th>Option (bought)</th></tr>
<tr><td>Upfront cost</td><td>None</td><td>Premium</td></tr>
<tr><td>Outcome</td><td>Fixed rate: certainty</td><td>Worst case capped; upside retained</td></tr>
<tr><td>Obligation</td><td>Must transact</td><td>Right, not obligation</td></tr>
<tr><td>Best when</td><td>The exposure is certain and the firm values budget certainty</td><td>The exposure is uncertain (e.g. a tender) or the firm wants upside</td></tr></table>
</div>
<div class="tab-panel" data-panel="w">
<p>An importer owes USD100,000. Forward RM4.25, or a USD call with K RM4.25 and premium RM0.05.</p>
<ul><li>Forward cost: RM<span class="num" data-check="100000*4.25" data-dp="0">425,000</span> whatever happens.</li>
<li>Call, worst case (spot above K): (4.25 + 0.05) × 100,000 = RM<span class="num" data-check="(4.25+0.05)*100000" data-dp="0">430,000</span>.</li>
<li>Call if spot ends at RM4.10 (lapse, buy at spot): (4.10 + 0.05) × 100,000 = RM<span class="num" data-check="(4.10+0.05)*100000" data-dp="0">415,000</span>, cheaper than the forward.</li></ul>
<p>The option costs RM5,000 more in the worst case but retains the benefit of a ringgit appreciation.</p>
</div>
</section>

<figure class="diagram"><svg viewBox="0 0 640 200" role="img" aria-label="Hedge decision tree">
<g font-size="14" text-anchor="middle">
<rect x="250" y="10" width="140" height="44" rx="10" fill="none" stroke="currentColor" stroke-width="2"/><text x="320" y="37" font-weight="700">Exposure?</text>
<rect x="60" y="85" width="190" height="44" rx="10" fill="none" stroke="currentColor" stroke-width="2"/><text x="155" y="112">Payable (importer)</text>
<rect x="390" y="85" width="190" height="44" rx="10" fill="none" stroke="currentColor" stroke-width="2"/><text x="485" y="112">Receivable (exporter)</text>
<rect x="10" y="150" width="130" height="40" rx="10" fill="none" stroke="currentColor" stroke-width="2"/><text x="75" y="175">buy forward</text>
<rect x="160" y="150" width="130" height="40" rx="10" fill="none" stroke="currentColor" stroke-width="2"/><text x="225" y="175">buy call</text>
<rect x="350" y="150" width="130" height="40" rx="10" fill="none" stroke="currentColor" stroke-width="2"/><text x="415" y="175">sell forward</text>
<rect x="500" y="150" width="130" height="40" rx="10" fill="none" stroke="currentColor" stroke-width="2"/><text x="565" y="175">buy put</text>
<path d="M290 56 L170 83 M350 56 L470 83 M130 131 L80 148 M180 131 L220 148 M460 131 L420 148 M510 131 L560 148" stroke="currentColor" stroke-width="2"/></g></svg>
<figcaption>Start from the exposure, not the instrument.</figcaption></figure>

<section class="scenarios">
<div class="scenario"><h4>A Malaysian firm exports to Indonesia and fears the rupiah will weaken. Put or call on IDR?</h4><button class="reveal">Show</button><div class="reveal-body">Buy a <strong>put</strong> on IDR (the right to sell IDR at the strike), protecting the RM value of its IDR receivables.</div></div>
<div class="scenario"><h4>A firm bidding for a contract in AUD may or may not win. Forward or option?</h4><button class="reveal">Show</button><div class="reveal-body">An option: if the bid fails there is no exposure, and the firm simply lets the option lapse, whereas a forward would leave an open obligation.</div></div>
</section>

<section class="exam-lens">
<ul><li>"Propose whether to buy put or call options" (4 marks): identify the exposure, the adverse movement, the instrument, and how it offsets the loss.</li>
<li>"Advantages and disadvantages of futures vs options" (5 marks): obligation vs right, premium vs margin, standardisation, upside retention.</li></ul>
</section>

<section class="quick-check">
<p>An exporter expects EUR receipts in 60 days and wants full certainty at no upfront cost. Instrument?</p>
<button class="reveal">Reveal</button><div class="reveal-body">Sell EUR forward (or sell EUR futures): certainty with no premium.</div>
</section>`);
