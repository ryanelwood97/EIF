/* Cluster B1 · Water, sanitation and waste (59 papers in the research). */
EIF.registerCluster({
  id: "water", order: 1, code: "B1", name: "Water, sanitation and waste", papers: 59,
  blurb: "Water filters and treatment, toilets, biogas digesters, waste collection and recycling.",
  examples: ["Household water filters", "Biogas digesters", "Toilets and sludge treatment", "Waste collection and recycling"],
  keywords: ["water", "filter", "toilet", "sanitation", "latrine", "biogas", "digester", "manure", "waste", "recycl", "sludge", "sewage", "compost", "plastic", "chlorin"],
  research: { note: "The largest cluster in the research (59 papers), but only 22% of studies have independent data. Reviewers push for unannounced spot checks.", shareInUse: [50, 95], rangeSource: "Rosa et al. (2014): 50–90% of filters in daily use; Yasmin & Grundmann (2019): 91% of biogas plants still working." },
  defaults: { mechanism: "capture", unit: "household" },
  healthPaths: ["water", "smoke"],
  prompts: {
    Q1: "e.g. We build biogas digesters for farm families. Cow dung goes in, and the gas replaces firewood for cooking.",
    Q4: "e.g. Families boiled water from an unprotected spring over firewood; now they filter it.",
    Q6: "e.g. Our staff visit every unit once a year; a university tested water quality in 200 homes against 200 without a filter.",
    Q9: "e.g. Some families also drink untreated water. We measure how often in spot checks and lower our count."
  },
  questions: [
    { id: "B1.1", role: "units", anchor: true, q: "How many filters, toilets, digesters or treatment sites were in working use at the end of the claim period?", help: "Count only units that work and are used, not units sold.", feeds: "A2.1 · A2.2" },
    { id: "B1.2", role: "water", waterKind: "drinking", q: "How much water did they treat or supply?", help: "Total for the claim period. Leave as not applicable for digesters or waste projects.", units: { "m³": 1, "L": 0.001, "ML": 1000 }, feeds: "Water" },
    { id: "B1.3", role: "contamination", q: "By how much did contamination fall in the water people drink?", help: "From water tests, the share of faecal bacteria removed.", feeds: "A2.4 · Health" },
    { id: "B1.4", role: "waste", q: "How much waste or wastewater did they collect, treat or recycle?", help: "Count only waste that would otherwise have been dumped, burned or left to rot.", units: { t: 1, kg: 0.001, "m³": 1 }, feeds: "Waste" },
    { id: "B1.5", role: "fuelDisplaced", fuels: ["wood", "charcoal", "dung", "kerosene", "lpg"], q: "How much fuel did users stop burning, for example for boiling water or by cooking with biogas?", help: "Total for all users in the claim period. Add a row for each fuel.", feeds: "A2.4 · Climate" },
    { id: "B1.6", role: "biogas", q: "How much biogas did the system produce, and how much energy is that?", help: "From gas meters or logbooks. Used to check that the fuel saving is physically possible.", feeds: "AI check on B1.5" },
    { id: "B1.7", role: "claimedGHG", q: "What greenhouse gas emissions did it avoid, and how did you calculate them?", help: "Your own figure. The fund also calculates it from your fuel answers and uses the lower of the two.", feeds: "Climate (AI recomputes)" },
    { id: "B1.8", role: "people", q: "How many people use the water or sanitation service?", help: "People in the households or institutions served.", feeds: "Health" },
    { id: "B1.9", role: "survival", q: "What share of units installed two or more years ago still work?", help: "From service visits or meter data.", feeds: "A2.6" }
  ]
});
