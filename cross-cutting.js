/* Cluster B6 · Cross-cutting or other (2 papers). Asks first which
   outcome the technology mainly changes, because no single measure fits. */
EIF.registerCluster({
  id: "cross", order: 6, code: "B6", name: "Cross-cutting or other", papers: 2,
  blurb: "Cold chains, digital monitoring and anything that spans clusters or fits none.",
  examples: ["Solar cold rooms", "Food-loss reduction", "Monitoring platforms", "Mixed-technology programmes"],
  keywords: ["cold", "refrigerat", "storage", "food loss", "spoil", "platform", "digital", "monitor", "sensor"],
  research: { note: "Only 2 papers in the research, so there are no research ranges yet. Every claim is checked case by case.", shareInUse: [50, 95], rangeSource: "No research range yet; broad defaults used." },
  defaults: { mechanism: "substitution", unit: "community" },
  healthPaths: ["pm25"],
  prompts: {
    Q1: "e.g. Solar-powered cold rooms at fruit and vegetable markets, rented by the crate.",
    Q4: "e.g. Traders sold produce the same day or lost it; some used diesel-powered cold stores.",
    Q6: "e.g. Every crate is weighed in and out; temperature loggers report every hour.",
    Q9: "e.g. Food kept cold might have been sold anyway. We compare with markets without a cold room."
  },
  questions: [
    { id: "B6.1", role: "mainOutcome", anchorAfter: true, q: "What is the main environmental outcome your technology changes?", help: "Pick the one you can measure best. The next question asks for its amount.", feeds: "A3.1 · picks the pot" },
    { id: "B6.2", role: "units", anchor: true, q: "How many units, sites or customers are active?", help: "Count only what is working and used.", feeds: "A2.1 · A2.2" },
    { id: "B6.3", role: "outcomeAmount", q: "How much did that outcome change during the claim period?", help: "In the unit shown for your main outcome.", feeds: "The pot chosen in B6.1" },
    { id: "B6.4", role: "energyBoth", fuels: ["diesel", "petrol", "kerosene", "grid", "genset", "solar", "lpg", "wood", "charcoal"], q: "How much energy or fuel does the technology use, and how much does it replace?", help: "Two lists: what it uses, and what it replaces. The difference counts.", feeds: "A2.5 · Climate" },
    { id: "B6.5", role: "waste", q: "How much waste, loss or spoilage did it avoid?", help: "Skip this if you already counted it as your main outcome above.", units: { t: 1, kg: 0.001 }, wasteDefault: "food", feeds: "Waste" },
    { id: "B6.6", role: "claimedGHG", q: "What greenhouse gas emissions did it avoid, and how did you calculate them?", help: "Your own figure. The fund recalculates it and uses the lower of the two.", feeds: "Climate (AI recomputes)" },
    { id: "B6.7", role: "reported", q: "How many people or businesses benefit?", help: "Kept for reporting. It earns no impact units.", unitText: "people or businesses", feeds: "Reported, not paid" },
    { id: "B6.8", role: "lifetime", withPct: true, q: "How long does the equipment last, and what share is still working after two years?", help: "Years of service, and the share still working.", feeds: "A2.6" }
  ]
});
