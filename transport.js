/* Cluster B4 · Transport and industry (21 papers). */
EIF.registerCluster({
  id: "transport", order: 4, code: "B4", name: "Transport and industry", papers: 21,
  blurb: "Electric vehicles, efficient motors and machines, cleaner industrial heat and production.",
  examples: ["Electric motorcycles", "Electric buses or three-wheelers", "Efficient motors", "Clean industrial heat"],
  keywords: ["vehicle", "motorcycle", "boda", "bike", "bus", "truck", "electric", "ev", "battery", "charging", "motor", "factory", "kiln", "boiler", "industr", "brick"],
  research: { note: "Over half the research is forecasts (52% ex-ante) and only 19% uses observed data. Questions ask for logged distance or output, not estimates.", shareInUse: [70, 95], rangeSource: "Electric two-wheeler fleets: 70–95% of vehicles active in a typical month." },
  defaults: { mechanism: "substitution", unit: "household" },
  healthPaths: ["pm25"],
  prompts: {
    Q1: "e.g. Electric motorcycle taxis leased to riders, with battery swapping stations.",
    Q4: "e.g. Riders used petrol motorcycles averaging about 3 litres per 100 km.",
    Q6: "e.g. GPS on every bike logs distance; swap stations meter electricity.",
    Q9: "e.g. Some riders keep a petrol bike for long trips. We ask them each month."
  },
  questions: [
    { id: "B4.1", role: "units", anchor: true, q: "How many vehicles, machines or plants were operating during the claim period?", help: "Active at least once a month, not just sold.", feeds: "A2.1 · A2.2" },
    { id: "B4.2", role: "activity", q: "How far did the vehicles travel, or how much did the machines or plants produce?", help: "Total distance in km, or tonnes of output.", units: { km: 1, "tonnes of output": 1 }, feeds: "A2.3" },
    { id: "B4.3", role: "fuelDisplaced", fuels: ["petrol", "diesel", "coal", "lpg", "kerosene"], q: "How much petrol, diesel or other fossil fuel did they replace?", help: "Total for the claim period. Add a row for each fuel.", feeds: "A2.4 · Climate" },
    { id: "B4.4", role: "energyUsed", fuels: ["grid", "solar", "genset"], q: "How much electricity or other energy did they use, and where did it come from?", help: "Charging or running energy. Grid and generator power is subtracted from the saving.", feeds: "A2.5 (subtracted)" },
    { id: "B4.5", role: "claimedGHG", q: "What greenhouse gas emissions did they avoid, and how did you calculate them?", help: "Your own figure. The fund recalculates it and uses the lower of the two.", feeds: "Climate (AI recomputes)" },
    { id: "B4.6", role: "pollution", q: "How much did local exhaust pollution fall?", help: "Kilograms of fine particles (PM2.5) a year.", feeds: "Health" },
    { id: "B4.7", role: "waste", q: "How much material, scrap or battery stock was reused or recycled?", help: "Tonnes collected and sent to a licensed recycler.", units: { t: 1, kg: 0.001 }, wasteDefault: "ewaste", feeds: "Waste" },
    { id: "B4.8", role: "lifetime", withPct: true, pctLabel: "% of used batteries collected", q: "How long do the vehicles, machines and batteries last, and what happens to batteries at the end?", help: "Years of service, and the share of used batteries collected for recycling.", feeds: "A2.6 · A5.3" }
  ]
});
