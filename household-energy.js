/* Cluster B2 · Household energy end-use (30 papers). */
EIF.registerCluster({
  id: "household", order: 2, code: "B2", name: "Household energy end-use", papers: 30,
  blurb: "Cookstoves, clean cooking fuels, electric cooking and efficient household appliances.",
  examples: ["Improved cookstoves", "LPG or ethanol cooking", "Electric pressure cookers", "Efficient appliances"],
  keywords: ["stove", "cook", "kitchen", "lpg", "ethanol", "pellet", "charcoal", "appliance", "fridge", "fan", "pressure cooker", "induction"],
  research: { note: "The strongest cluster for evidence (57% observed, 47% independent), but only 10% of studies monitor use over time.", shareInUse: [30, 80], rangeSource: "Cookstove studies: 49% still in use after three years in Senegal; most programmes report 30–80%." },
  defaults: { mechanism: "efficiency", unit: "household" },
  healthPaths: ["smoke"],
  prompts: {
    Q1: "e.g. A clay-lined wood stove for rural families that uses about a third less firewood.",
    Q4: "e.g. Families cooked on an open three-stone fire inside the kitchen.",
    Q6: "e.g. Researchers weighed firewood in 300 homes with our stove and 300 without, and revisit every six months.",
    Q9: "e.g. Many families still use the open fire for some meals. We record this on each visit."
  },
  questions: [
    { id: "B2.1", role: "units", anchor: true, q: "How many stoves, cookers or appliances were in regular use during the claim period?", help: "Regular use means most meals or most days, not just owned.", feeds: "A2.1 · A2.2" },
    { id: "B2.2", role: "energyUsed", perUnit: true, fuels: ["wood", "charcoal", "lpg", "kerosene", "grid", "solar"], q: "What fuel or energy does your product run on, and how much does a household use in a year?", help: "If it burns the same fuel as before (an efficient wood stove, say), the saving below already counts it.", feeds: "A2.3 · A2.4" },
    { id: "B2.3", role: "fuelDisplaced", fuels: ["wood", "charcoal", "dung", "kerosene", "lpg", "grid"], q: "How much wood, charcoal, kerosene or electricity did your users save in total?", help: "Total for all users in the claim period. Add a row for each fuel.", feeds: "A2.4 · Climate" },
    { id: "B2.4", role: "claimedGHG", q: "What greenhouse gas emissions did that avoid, and how did you calculate them?", help: "Your own figure. The fund recalculates it from your fuel answers and uses the lower of the two.", feeds: "Climate (AI recomputes)" },
    { id: "B2.5", role: "smoke", q: "How much did indoor smoke fall where it was measured?", help: "Percentage fall in PM2.5 or carbon monoxide in kitchens.", feeds: "Health" },
    { id: "B2.6", role: "people", q: "How many people live in the households you serve?", help: "Everyone who breathes the kitchen air, not just the cook.", feeds: "Health" },
    { id: "B2.7", role: "reported", q: "How much time or money do households save on fuel?", help: "Kept for reporting. It earns no impact units.", unitText: "hours a week, or $ a month", feeds: "Reported, not paid" },
    { id: "B2.8", role: "lifetime", withPct: true, q: "How long does a unit last, and what share sold two or more years ago is still used?", help: "Years before it wears out, and the share still in regular use.", feeds: "A2.6" }
  ]
});
