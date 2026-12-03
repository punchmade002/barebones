// Extra exam-style written questions for Economics chapters with few notes questions.
// Requires economics-notes.js to be loaded first. Calculation answers are laid out in steps.
(function () {
  if (typeof COURSE_DATA === "undefined") return;

  function q(marks, prompt, model) {
    return { type: "short", marks: marks, prompt: prompt, model: model };
  }

  var ADDITIONS = {
    "econ3-s1": [
      q(8, "Sample data: in Year 1 a country's real GDP was €200bn and its greenhouse gas emissions were 60 million tonnes. In Year 5 real GDP was €250bn and emissions were 62.5 million tonnes. (a) Calculate carbon intensity in each year, showing your working. (b) Calculate the percentage change in total emissions. (c) Explain whether the country has become more environmentally sustainable.",
        "(a) Step 1 (formula): carbon intensity = emissions ÷ real GDP.\nStep 2 (Year 1): 60 ÷ 200 = 0.30 million tonnes per € billion.\nStep 3 (Year 5): 62.5 ÷ 250 = 0.25 million tonnes per € billion, a fall of 16.7%.\n(b) Step 1 (formula): percentage change = (new − old) ÷ old × 100.\nStep 2 (answer): (62.5 − 60) ÷ 60 × 100 = +4.2%.\n(c) Each euro of output now causes fewer emissions, so production is cleaner. But total emissions still rose by 4.2%, because output grew faster than carbon intensity fell. The pressure on the environment is higher, so the country is not yet more sustainable in total terms. In Ireland the EPA reports emissions."),
    ],
    "econ3-s2": [
      q(8, "Explain what is meant by the circular economy, and outline two challenges Ireland faces in moving towards one.",
        "The circular economy moves away from a 'take, make, waste' pattern. Products are designed to last and are repaired, reused and recycled, so waste becomes an input to production. It is more than recycling, because it also covers design, reuse and repair.\nChallenge 1, consumer attitudes: many consumers do not see their own part in creating waste and may resist paying the full cost of disposal or of longer-lasting products.\nChallenge 2, infrastructure: facilities for composting, recycling and waste disposal must be built and run, which costs the State and local authorities money.\nOther valid challenges: business methods of production, distribution and sales must change and may cost more, and the constant pursuit of growth can conflict with a lower-waste economy."),
    ],
    "econ4-s1": [
      q(9, "A heatwave causes demand for electric fans to rise sharply. Explain how the signalling, rationing and incentive functions of the price mechanism restore equilibrium in this market.",
        "At the old price, quantity demanded now exceeds quantity supplied, so there is a shortage and the price of fans rises.\nSignalling: the rising price tells producers and retailers that fans are scarce and in demand.\nRationing: the higher price shares out the limited supply of fans to the buyers most willing and able to pay, so some buyers decide to do without or wait.\nIncentive: the higher price and profit reward firms for supplying more fans, so quantity supplied rises, while consumers are encouraged to economise.\nResult: quantity demanded falls and quantity supplied rises until the shortage closes at a new, higher equilibrium price and quantity. No central planner was needed."),
    ],
    "econ4-s2": [
      q(10, "Sample data for a rental market: demand Qd = 3,000 − 2P and supply Qs = 2P − 1,000, where P is the monthly rent in euro. Population growth then raises demand by 400 homes at every rent. (a) Calculate the equilibrium rent and quantity before and after the change, showing your working. (b) Explain the result with the aid of a labelled diagram.",
        "(a) Step 1 (before, set Qd = Qs): 3,000 − 2P = 2P − 1,000, so 4P = 4,000 and P = €1,000.\nStep 2 (quantity): Q = 2(1,000) − 1,000 = 1,000 homes.\nStep 3 (after, new demand Qd = 3,400 − 2P): 3,400 − 2P = 2P − 1,000, so 4P = 4,400 and P = €1,100.\nStep 4 (quantity): Q = 2(1,100) − 1,000 = 1,200 homes.\nStep 5 (change): rent rises by €100 a month (10%) and quantity rises by 200 homes.\n(b) Diagram: rent (€ per month) on the vertical axis, quantity of rented homes on the horizontal axis. The demand curve shifts right from D1 to D2 along an unchanged supply curve S. Equilibrium moves from P1 = €1,000, Q1 = 1,000 to P2 = €1,100, Q2 = 1,200. At the old rent there was a shortage, so rent rose until the market cleared. The less supply responds, the more of the change shows up in rent rather than quantity."),
    ],
    "econ10-s1": [
      q(10, "Sample data for vaccinations: marginal private benefit P = 60 − Q, supply (marginal cost) P = 20 + Q, and an external benefit of €8 per unit, so marginal social benefit P = 68 − Q. (a) Calculate the market quantity and the socially efficient quantity, showing your working. (b) Explain, with a labelled diagram, why the free market under-provides this good.",
        "(a) Step 1 (market, MPB = supply): 60 − Q = 20 + Q, so 2Q = 40 and Q_m = 20, with P_m = €40.\nStep 2 (social optimum, MSB = supply): 68 − Q = 20 + Q, so 2Q = 48 and Q* = 24, with P* = €44.\nStep 3 (gap): the market under-provides by 24 − 20 = 4 units.\n(b) Diagram: price / cost (€) on the vertical axis, quantity on the horizontal axis. Draw demand D (= MPB), a higher MSB curve €8 above it, and the supply curve. Mark Q_m where D meets supply and Q* where MSB meets supply, to the right of Q_m. Shade the gap as under-consumption.\nExplanation: buyers consider only their own private benefit and ignore the external benefit to others, such as less spread of disease. So the market settles at Q_m, below the quantity that is best for society."),
    ],
    "econ10-s2": [
      q(10, "Sample data: two factories must together cut pollution by 20 tonnes. Firm A can cut pollution at €20 a tonne and Firm B at €60 a tonne. (a) Calculate the total cost if a regulation makes each firm cut 10 tonnes. (b) Under a tradable permit scheme the permit price is €40 a tonne, so Firm A cuts 20 tonnes and sells 10 permits to Firm B. Calculate the total cost of the cut. (c) Evaluate tradable permits as a way of reducing pollution.",
        "(a) Step 1 (Firm A): 10 × €20 = €200.\nStep 2 (Firm B): 10 × €60 = €600.\nStep 3 (total): €200 + €600 = €800.\n(b) Step 1 (cost of cutting): Firm A cuts all 20 tonnes at 20 × €20 = €400; Firm B cuts none.\nStep 2 (permits): Firm B pays Firm A 10 × €40 = €400, a transfer between the firms, not a cost to society.\nStep 3 (answer): the same 20-tonne cut costs €400 instead of €800.\n(c) Advantages: the cap fixes the total amount of pollution, and the permit price rewards the firm that can cut most cheaply, so the cut is made at the lowest cost. The EU Emissions Trading System works this way. Disadvantages: the cap is hard to set and monitor, the permit price can fluctuate, free allocation can reward existing polluters, and the scheme is complicated to run."),
    ],
    "econ17-s2": [
      q(10, "Explain the global minimum corporate tax rate that Ireland has signed up to, and discuss its likely effect on Ireland's ability to attract foreign direct investment.",
        "Ireland signed up to an OECD plan to reform global tax rules. Large multinational groups with annual revenue of €750 million or more currently pay a minimum effective rate of 15%, while other companies stay on the 12.5% standard rate. The EU and the OECD pushed it to stop countries competing by cutting corporation tax and to limit profit shifting.\nLikely effect: it narrows Ireland's tax advantage over other locations, so it may reduce the incentive for some firms to locate or shift profits here.\nCounter-point: Ireland still offers skills, access to the EU single market, the English language, clusters of similar firms and stability, so the effect depends on how much weight firms place on tax. In the short run it also raises the tax collected from the biggest groups."),
      q(9, "An Irish food company buys a factory in the United States. Explain three ways this outward foreign direct investment could benefit the company or the Irish economy.",
        "1. It spreads risk: the company relies less on the Irish and European markets, so a downturn at home hurts it less.\n2. Profits sent home: profits earned in the US and returned to Ireland raise Irish GNP and GNI* (though not GDP) and improve the balance of payments.\n3. It avoids trade barriers: producing inside the US market means the company's goods are not hit by tariffs on imports from Ireland.\nOther valid points: the company gains skills and technology from abroad, strengthens trade and investment links, and gains economies of scale that improve its competitiveness."),
    ],
  };

  Object.keys(ADDITIONS).forEach(function (outcomeId) {
    COURSE_DATA.chapters.some(function (chapter) {
      var outcome = (chapter.learningOutcomes || []).find(function (item) { return item.id === outcomeId; });
      if (!outcome) return false;
      outcome.questions = (outcome.questions || []).concat(ADDITIONS[outcomeId]);
      return true;
    });
  });
})();
