/* Every page on the site. Single source for the sidebar, prev/next, progress and the content lint. */
(function () {
  const IFM = typeof module !== 'undefined' && module.exports ? require('./core.js') : globalThis.IFM;

  IFM.manifest = {
    exam: [
      { id: 'quick-start', title: 'Dashboard' },
      { id: 'focus-map', title: 'Study focus map' },
      { id: 'final-shape', title: 'What the final looks like' },
      { id: 'refresher', title: 'Confirmed: currency risk refresher' },
      { id: 'mock-1', title: 'Mock exam 1' },
      { id: 'mock-2', title: 'Mock exam 2' },
      { id: 'mock-3', title: 'Mock exam 3' },
      { id: 'pp-may23', title: 'Past paper answers: May 2023' },
      { id: 'pp-may24', title: 'Past paper answers: May 2024' },
      { id: 'pp-may25', title: 'Past paper answers: May 2025' },
      { id: 'pp-sep25', title: 'Past paper answers: Sept 2025' },
      { id: 'drills', title: 'Calculation drills' },
      { id: 'formulas', title: 'Formula sheet' },
      { id: 'cheat-sheet', title: 'Cheat sheet' },
      { id: 'confusions', title: 'Dangerous confusions' },
      { id: 'mcq', title: 'MCQ check (all chapters)' },
      { id: 'strategy', title: 'Exam strategy & answer templates' },
    ],
    chapters: [
      { n: 1, title: 'MNC overview', color: '#2563eb', lessons: [
        { id: 'ch1-mnc', title: 'What an MNC is' },
        { id: 'ch1-motives', title: 'Why go international' },
        { id: 'ch1-entry', title: 'Ways to enter foreign markets' },
        { id: 'ch1-risks', title: 'Risks and firm value' },
      ] },
      { n: 2, title: 'International flow of funds', color: '#0891b2', lessons: [
        { id: 'ch2-bop', title: 'BOP and double entry' },
        { id: 'ch2-accounts', title: 'The four BOP accounts' },
        { id: 'ch2-current', title: 'Current account and the J-curve' },
        { id: 'ch2-policy', title: "Rates, inflation and BNM's tools" },
        { id: 'ch2-flows', title: 'Flow of funds between countries' },
      ] },
      { n: 3, title: 'FX & international markets', color: '#7c3aed', lessons: [
        { id: 'ch3-quotes', title: 'Reading a quote' },
        { id: 'ch3-bidask', title: 'Bid–ask and the spread' },
        { id: 'ch3-market', title: 'Market, participants and transactions' },
        { id: 'ch3-cross', title: 'Cross rates' },
        { id: 'ch3-arbitrage', title: 'Locational and triangular arbitrage' },
        { id: 'ch3-money', title: 'Eurocurrency and the money market' },
        { id: 'ch3-bonds-equity', title: 'Bond and equity markets' },
      ] },
      { n: 4, title: 'International parity', color: '#059669', lessons: [
        { id: 'ch4-lop', title: 'Law of one price' },
        { id: 'ch4-irp', title: 'Interest rate parity' },
        { id: 'ch4-cia', title: 'Covered interest arbitrage' },
        { id: 'ch4-ppp', title: 'Purchasing power parity' },
        { id: 'ch4-ppp-deviations', title: 'Why PPP fails' },
        { id: 'ch4-fisher', title: 'Fisher and the IFE' },
        { id: 'ch4-triangle', title: 'The parity triangle' },
      ] },
      { n: 5, title: 'Forecasting & derivatives', color: '#d97706', lessons: [
        { id: 'ch5-forecasting', title: 'Forecasting approaches' },
        { id: 'ch5-futures', title: 'Forwards vs futures' },
        { id: 'ch5-options', title: 'Currency options' },
        { id: 'ch5-choosing', title: 'Choosing the hedge' },
      ] },
      { n: 6, title: 'Hedging & borrowing (Week 10 case)', color: '#dc2626', lessons: [
        { id: 'ch6-case', title: 'The Week 10 case' },
        { id: 'ch6-why-forecast', title: 'Why an importer forecasts' },
        { id: 'ch6-import', title: 'Spot vs forecast vs forward' },
        { id: 'ch6-eurocurrency', title: 'Eurocurrency financing' },
        { id: 'ch6-loan', title: 'Foreign loan repayment' },
        { id: 'ch6-breakeven', title: 'Break-even borrowing spot' },
        { id: 'ch6-decision', title: 'The borrowing decision' },
      ] },
      { n: 7, title: 'Past-paper extras', color: '#475569', lessons: [
        { id: 'ch7-exposure', title: 'Transaction, economic, translation exposure' },
        { id: 'ch7-country-risk', title: 'Country risk in capital budgeting' },
      ] },
    ],
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = IFM;
})();
