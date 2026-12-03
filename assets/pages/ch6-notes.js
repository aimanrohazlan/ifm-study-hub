IFM.page('ch6-notes', String.raw`<header class="page-header"><span class="eyebrow">CH6 · FULL NOTES</span><h2>Hedging and borrowing: the Week 10 case in one page</h2><p class="summary">Condensed notes for reading and printing. Every formula, every figure from the case, and the reasoning that turns them into decisions.</p></header>

<div class="card">
<h3>1. The case inputs</h3>
<p>Spot $S_0$ = RM4.50/USD · $i_{MY}$ = 4%, $i_{US}$ = 6% · $\pi_{MY}$ = 4%, $\pi_{US}$ = 2% · real rate 3% · USD200,000 payable in 3 months · forecast RM4.70 · forward RM4.55 · USD1,000,000 funding for one year.</p>
</div>

<div class="card">
<h3>2. Parity results (Study Focus 1–9)</h3>
<table><tr><th>Relationship</th><th>Formula</th><th>Week 10 result</th></tr>
<tr><td>Covered IRP forward</td><td>$F = S_0\frac{1+i_{MY}}{1+i_{US}}$</td><td>RM<span class="num" data-check="fx.irpForward(4.50,0.04,0.06)" data-dp="4">4.4151</span>: USD at a forward discount (higher US rate)</td></tr>
<tr><td>Relative PPP (exact)</td><td>$E(S_1) = S_0\frac{1+\pi_{MY}}{1+\pi_{US}}$</td><td>RM<span class="num" data-check="fx.pppExact(4.50,0.04,0.02)" data-dp="4">4.5882</span>: ringgit expected to depreciate</td></tr>
<tr><td>Fisher (exact)</td><td>$(1+r)(1+\pi) - 1$</td><td><span class="num" data-check="fx.fisherExact(0.03,0.04)*100" data-dp="2">7.12</span>% (approximate 7.00%)</td></tr>
<tr><td>IFE</td><td>$\frac{1+i_{MY}}{1+i_{US}} - 1$</td><td><span class="num" data-check="fx.ifeChange(0.04,0.06)*100" data-dp="2">-1.89</span>% expected change in the USD</td></tr></table>
<p><strong>Why PPP deviates:</strong> capital flows, trade barriers and transport costs, non-traded goods, different consumption baskets, government intervention.</p>
</div>

<div class="card">
<h3>3. The importer (Study Focus 10–12)</h3>
<ul><li><strong>Exposure:</strong> a payable denominated in USD makes the importer short USD (transaction exposure). Ringgit depreciation raises the RM cost.</li>
<li><strong>Why forecast:</strong> cash budgeting, pricing and margins, the hedging decision, the financing currency, performance evaluation.</li>
<li><strong>RM equivalents:</strong> spot RM900,000 (benchmark only) · forecast RM940,000 (uncertain) · forward RM910,000 (locked in).</li>
<li><strong>Forward advantages:</strong> certainty, no premium, tailored amount and date. <strong>Limitations:</strong> binding obligation, opportunity cost if the ringgit appreciates, counterparty risk, inflexible if the shipment changes.</li></ul>
</div>

<div class="card">
<h3>4. Eurocurrency financing (Study Focus 13)</h3>
<p>A deposit or loan of a currency in a bank outside its issuing country (e.g. USD in Singapore = Eurodollar). It offers competitive rates because there are no reserve requirements and lighter regulation. Instruments: Eurocredits (syndicated, floating over SOFR/SONIA/€STR), Euronotes (3–6 months, underwritten), Euro-CP (1–6 months, dealer-placed). Risk: foreign-currency repayment exposure.</p>
</div>

<div class="card">
<h3>5. Loans and break-even (Study Focus 14–15)</h3>
<p>RM loan $= P S_0(1+i_{MY})$ = RM<span class="num" data-check="1e6*4.50*1.04" data-dp="0">4,680,000</span> (certain). USD loan $= P(1+i_{US})S_1$ = RM<span class="num" data-check="1e6*1.06*4.70" data-dp="0">4,982,000</span> at 4.70. Additional cost RM<span class="num" data-check="1e6*1.06*4.70-1e6*4.50*1.04" data-dp="0">302,000</span> = interest effect RM90,000 + currency effect RM212,000. Effective RM cost of the USD loan <span class="num" data-check="(1.06*4.70/4.50-1)*100" data-dp="2">10.71</span>%.</p>
<p><strong>Break-even:</strong> <span class="beyond" title="Not in your lecturer's slides. Source: reported exam.">Beyond lecture slides · reported exam</span> $S^* = S_0\frac{1+i_{MY}t}{1+i_{US}t}$ = RM4.4151 (the same formula as the IRP forward). Expected spot above $S^*$ → RM loan; below → USD loan. Under the IFE the expected spot equals $S^*$, so neither loan is cheaper in expectation; hedging the USD loan forward makes it cost the same as the RM loan.</p>
<p><strong>CFO checklist:</strong> nominal rates are misleading on their own; inflation anchors the long run; hedges buy certainty, not profit; match funding to revenue.</p>
</div>`);
