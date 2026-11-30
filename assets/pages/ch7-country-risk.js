IFM.page('ch7-country-risk', String.raw`<header class="page-header"><span class="eyebrow">CH7 · LESSON 2 OF 2</span><h2>Country risk in international capital budgeting</h2><p class="summary">How to assess country risk and build it into project evaluation, and why a large NPV doesn't justify ignoring risk. Asked in the May 2024 and Sept 2025 papers.</p></header>

<div class="callout warn"><p><strong>Not in your lecturer's slides; appeared in past papers.</strong></p></div>

<section class="big-story">
<p>A team presents a foreign project with a large NPV but admits they haven't accounted for risk. "Even a risk-adjusted NPV would still be positive," they argue. Maybe, but you can't know that without doing the analysis. Country risk changes both the <strong>cash flows</strong> you can expect to receive and the <strong>return</strong> you should require.</p>
</section>

<section class="concept-tabs">
<div class="tabs" role="tablist"><button class="tab" data-tab="f">Risk factors</button><button class="tab" data-tab="inc">Incorporating risk</button><button class="tab" data-tab="w">Worked example</button></div>
<div class="tab-panel" data-panel="f">
<p><strong>Political:</strong> host-government attitude, expropriation, blocked funds, currency inconvertibility, war and unrest, corruption, bureaucracy. <strong>Financial:</strong> GDP growth, inflation, interest and exchange rates, debt levels, BOP position.</p>
<p>Assessment techniques: checklists, the Delphi technique (expert opinion), quantitative models, inspection visits; combined into a country-risk rating.</p>
</div>
<div class="tab-panel" data-panel="inc">
<ol><li><strong>Adjust the discount rate:</strong> add a country-risk premium to $k$. It is simple but crude, and penalises later cash flows the most.</li>
<li><strong>Adjust the cash flows:</strong> model specific events (expropriation, blocked funds, tax changes) with probabilities and compute the expected NPV. This is more precise.</li>
<li><strong>Sensitivity and scenario analysis:</strong> show how NPV changes under adverse conditions.</li></ol>
<p>Then reject, accept, or restructure the project (local financing, joint venture, political risk insurance).</p>
</div>
<div class="tab-panel" data-panel="w">
<p>Initial outlay RM10m; RM4.5m a year for 3 years.</p>
<ul><li>At $k$ = 10%: NPV = RM<span class="num" data-check="-10e6+4.5e6/1.1+4.5e6/1.1**2+4.5e6/1.1**3" data-dp="0">1,190,834</span>.</li>
<li>With a country-risk premium ($k$ = 18%): NPV = RM<span class="num" data-check="-10e6+4.5e6/1.18+4.5e6/1.18**2+4.5e6/1.18**3" data-dp="0">-215,772</span>: <strong>reject</strong>.</li>
<li>Cash-flow adjustment: a 30% chance year-3 cash flow is expropriated, at $k$ = 10%: NPV = RM<span class="num" data-check="-10e6+4.5e6/1.1+4.5e6/1.1**2+0.7*4.5e6/1.1**3" data-dp="0">176,559</span>: still positive, but much thinner.</li></ul>
<p>The "large" NPV disappears or shrinks once risk is included, which is why the team's argument is unsound.</p>
</div>
</section>

<figure class="diagram"><svg viewBox="0 0 640 170" role="img" aria-label="Country risk enters capital budgeting through cash flows or the discount rate">
<g font-size="14" text-anchor="middle"><rect x="20" y="55" width="160" height="60" rx="12" fill="none" stroke="currentColor" stroke-width="2"/><text x="100" y="82" font-weight="700">Country risk</text><text x="100" y="100">assessment</text>
<rect x="240" y="15" width="180" height="55" rx="12" fill="none" stroke="currentColor" stroke-width="2"/><text x="330" y="40">adjust cash flows</text><text x="330" y="58">(event probabilities)</text>
<rect x="240" y="100" width="180" height="55" rx="12" fill="none" stroke="currentColor" stroke-width="2"/><text x="330" y="125">adjust discount rate</text><text x="330" y="143">(risk premium)</text>
<rect x="480" y="55" width="140" height="60" rx="12" fill="none" stroke="currentColor" stroke-width="3"/><text x="550" y="82" font-weight="700">Risk-adjusted</text><text x="550" y="100">NPV → decision</text>
<path d="M182 75 L238 45 M182 95 L238 125 M422 45 L478 75 M422 125 L478 95" stroke="currentColor" stroke-width="2"/></g></svg>
<figcaption>Two routes to a risk-adjusted NPV.</figcaption></figure>

<section class="scenarios">
<div class="scenario"><h4>The host government may block dividend remittances for 3 years. How do you model it?</h4><button class="reveal">Show</button><div class="reveal-body">Adjust the cash flows: delay the remittances (reinvested locally at the host rate) and discount them over the longer horizon, weighted by the probability of the block.</div></div>
<div class="scenario"><h4>Why is a flat risk premium crude?</h4><button class="reveal">Show</button><div class="reveal-body">It assumes risk grows evenly over time and doesn't reflect specific events, so it may over- or under-penalise particular cash flows.</div></div>
</section>

<section class="exam-lens">
<ul><li>"Discuss how country risk analysis can be incorporated into international capital budgeting" (8 marks): assess the risk → discount-rate or cash-flow adjustment → sensitivity → decision and mitigation.</li>
<li>"You have the final decision: accept or reject?": insist on a risk-adjusted NPV before accepting; explain why.</li></ul>
</section>

<section class="quick-check">
<p>Name two ways to incorporate country risk into an NPV analysis.</p>
<button class="reveal">Reveal</button><div class="reveal-body">Raise the discount rate with a risk premium, or adjust the expected cash flows for specific risk events (with probabilities).</div>
</section>`);
