/* Cluster B5 · Electricity supply (11 papers). */
EIF.registerCluster({
  id: "electricity", order: 5, code: "B5", name: "Electricity supply", papers: 11,
  blurb: "Solar home systems, mini-grids, renewable generation and storage.",
  examples: ["Solar home systems", "Mini-grids", "Small hydro or wind", "Battery storage"],
  keywords: ["solar home", "mini-grid", "minigrid", "grid", "electric", "power", "lighting", "lamp", "panel", "hydro", "wind", "battery", "kwh", "mwh", "pay-as-you-go"],
  research: { note: "The weakest cluster for evidence: 64% of studies are forecasts and only 9% use observed data. Nothing is paid without metered or pay-as-you-go data.", shareInUse: [60, 95], rangeSource: "Pay-as-you-go solar: 60–95% of systems active and paid up." },
  defaults: { mechanism: "substitution", unit: "household" },
  healthPaths: ["light"],
  prompts: {
    Q1: "e.g. Pay-as-you-go solar home systems with lights, phone charging and a radio.",
    Q4: "e.g. Families lit their homes with kerosene lamps and paid to charge phones in town.",
    Q6: "e.g. Every system reports daily use through its pay-as-you-go meter.",
    Q9: "e.g. Some families keep a kerosene lamp. Our survey asks how often they use it."
  },
  questions: [
    { id: "B5.1", role: "units", anchor: true, q: "How many systems or connections were active and paid up during the claim period?", help: "Active means switched on and not cut off for non-payment.", feeds: "A2.1 · A2.2" },
    { id: "B5.2", role: "generation", q: "How much electricity did they generate or deliver?", help: "Metered total for the claim period.", units: { MWh: 1, kWh: 0.001 }, feeds: "A2.3" },
    { id: "B5.3", role: "capacity", q: "What capacity is installed, and for how many hours a day is power available?", help: "Total kW across all systems. Used to check that the electricity figure is physically possible.", feeds: "AI check on B5.2" },
    { id: "B5.4", role: "fuelDisplaced", fuels: ["kerosene", "diesel", "genset", "grid"], q: "How much kerosene, diesel or grid electricity did that power replace?", help: "Total for the claim period. Add a row for each.", feeds: "A2.4 · Climate" },
    { id: "B5.5", role: "claimedGHG", q: "What greenhouse gas emissions did it avoid, and how did you calculate them?", help: "Your own figure. The fund recalculates it and uses the lower of the two.", feeds: "Climate (AI recomputes)" },
    { id: "B5.6", role: "people", withBiz: true, q: "How many people and businesses gained power, or more reliable power?", help: "People in the homes served, and businesses connected.", feeds: "Health (people only)" },
    { id: "B5.7", role: "waste", q: "How much panel and battery stock reaching end of life was collected or recycled?", help: "Tonnes sent to a licensed recycler.", units: { t: 1, kg: 0.001 }, wasteDefault: "ewaste", feeds: "Waste" },
    { id: "B5.8", role: "lifetime", q: "How long do panels and batteries last before replacement?", help: "Years for the shorter-lived part, usually the battery.", feeds: "A2.6" }
  ]
});
