/* Cluster B3 · Agriculture and land (28 papers). */
EIF.registerCluster({
  id: "agriculture", order: 3, code: "B3", name: "Agriculture and land", papers: 28,
  blurb: "Solar irrigation, agroforestry, restoration, soil carbon and lower-input farming.",
  examples: ["Solar irrigation pumps", "Agroforestry", "Land restoration", "Soil carbon and fertiliser cuts"],
  keywords: ["farm", "crop", "irrigat", "pump", "tree", "forest", "soil", "land", "fertili", "agri", "graz", "seed", "harvest"],
  research: { note: "Good on comparison groups (43%) and monitoring (36%), but no study quantified integrity risks such as over-pumping.", shareInUse: [70, 98], rangeSource: "Solar pump and tree-planting programmes: 70–98% still working or alive after two years." },
  defaults: { mechanism: "substitution", unit: "community" },
  healthPaths: [],
  prompts: {
    Q1: "e.g. Shared solar pumps that replace diesel pumps for rice irrigation, rented by the hour.",
    Q4: "e.g. Farmers rented diesel pumps by the hour during the dry season.",
    Q6: "e.g. Pay-as-you-go meters log every pumping hour; we compare with farms still on diesel.",
    Q9: "e.g. Free solar power can lead to more pumping. We log water use and cap hours in dry months."
  },
  questions: [
    { id: "B3.1", role: "units", kinds: ["pumps or machines", "farms", "hectares"], anchor: true, q: "How many pumps, farms or hectares does the technology cover?", help: "Count what is working or under the practice today.", feeds: "A2.1" },
    { id: "B3.2", role: "fuelDisplaced", fuels: ["diesel", "petrol", "grid", "kerosene"], q: "How much diesel, petrol or grid electricity did it replace?", help: "Total for the claim period. Add a row for each fuel.", feeds: "A2.4 · Climate" },
    { id: "B3.3", role: "irrigation", q: "How much water was used for irrigation, and how did that change?", help: "Total pumped, and the change against before (negative means less water).", feeds: "Water" },
    { id: "B3.4", role: "land", q: "How much land was restored, replanted or brought under better management?", help: "Hectares, and what kind of change.", feeds: "Land" },
    { id: "B3.5", role: "carbonStock", q: "How much carbon is stored in the trees or soil on that land each year, and how was it measured?", help: "Tonnes of CO₂e per hectare per year, from soil samples, tree measurements or a named model.", feeds: "Climate" },
    { id: "B3.6", role: "fertiliser", q: "How did the use of chemical fertiliser change?", help: "Kilograms of nitrogen per hectare per year. Negative means less.", feeds: "Climate (N₂O)" },
    { id: "B3.7", role: "claimedGHG", q: "What greenhouse gas emissions did it avoid or remove in total, and how did you calculate them?", help: "Your own figure. The fund recalculates it and uses the lower of the two.", feeds: "Climate (AI recomputes)" },
    { id: "B3.8", role: "survival", q: "What share of trees planted are still alive, or pumps still running, after two years?", help: "From field counts or meter data.", feeds: "A2.2 · A2.6" },
    { id: "B3.9", role: "reported", q: "How did crop yield or farm income change?", help: "Kept for reporting. It earns no impact units.", unitText: "% change, or tonnes per hectare", feeds: "Reported, not paid" }
  ]
});
