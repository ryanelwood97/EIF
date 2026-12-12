/* =====================================================================
   EIF APPLICANT PORTAL · FUND SETTINGS
   Everything the fund team may want to tune lives here, not in the code.
   Figures marked "illustrative" are placeholders until the research team
   sets them. Applicants never see the outcome pots: they are back-end only.
   ===================================================================== */
window.EIF = window.EIF || {};
EIF.clusters = [];
EIF.registerCluster = function (c) { EIF.clusters.push(c); EIF.clusters.sort(function (a, b) { return a.order - b.order; }); };
EIF.cluster = function (id) { return EIF.clusters.find(function (c) { return c.id === id; }) || null; };

EIF.config = {
  version: "v6 · applicant portal",
  round: "2026 pilot round",
  claimPeriod: "the last 12 months",
  storageKey: "eif-v6",

  /* How an applicant marks each number. Feeds the evidence ladder. */
  ticks: [
    { id: "metered", label: "Metered", help: "Read from a meter or logger, or counted in full" },
    { id: "sampled", label: "Sampled", help: "Measured on a sample, such as spot checks or a survey" },
    { id: "estimated", label: "Estimated", help: "Calculated from assumptions or sales" }
  ],

  /* Evidence ladder and band (same rules as the research funnel). */
  band: { base: 50, floor: 5, minRungToPay: 2, observedShare: 0.66,
    cuts: { observed: 12, counterfactual: 10, monitoring: 10, independent: 8, integrity: 5 } },
  ladder: [
    { id: "headline", label: "Headline numbers", plain: "You report units in use and at least one outcome." },
    { id: "observed", label: "Observed data", plain: "Most numbers, including units in use, are metered or sampled, from primary data." },
    { id: "counterfactual", label: "Comparison group", plain: "You compare users with a randomised or matched group that did not get the technology." },
    { id: "monitoring", label: "Ongoing monitoring", plain: "Use is checked continuously or at regular intervals, not once." },
    { id: "independent", label: "Independent data", plain: "Someone other than your company collects or checks the data." },
    { id: "integrity", label: "Risks corrected", plain: "You measure risks such as stacking or rebound and correct your numbers for them." }
  ],

  /* Part A, Q7: what would have happened anyway → additionality. */
  additionality: [
    { id: "none", label: "Almost nobody (under 5%)", value: 1.0 },
    { id: "veryfew", label: "Very few (about 1 in 20)", value: 0.95 },
    { id: "few", label: "A few (about 1 in 10)", value: 0.9 },
    { id: "some", label: "Some (about 1 in 4)", value: 0.75 },
    { id: "many", label: "Many (about half)", value: 0.5 }
  ],

  /* Fuels and energy. co2 is tonnes CO2e per base unit. "nrb" fuels are
     multiplied by the country's share of wood not regrown (fNRB).
     cook = tonnes of firewood with the same cooking value, per base unit; used only for capacity checks. */
  fuels: {
    wood:     { label: "Firewood", base: "t", units: { kg: 0.001, t: 1 }, co2: 1.747, nrb: true, smoke: true, cook: 1 },
    charcoal: { label: "Charcoal", base: "t", units: { kg: 0.001, t: 1 }, co2: 1.747 * 6, nrb: true, smoke: true, cook: 2 },
    dung:     { label: "Dung cakes or crop residue", base: "t", units: { kg: 0.001, t: 1 }, co2: 0, smoke: true, cook: 0.6 },
    kerosene: { label: "Kerosene", base: "L", units: { L: 1, "m³": 1000 }, co2: 0.00252, smoke: true, cook: 0.005 },
    diesel:   { label: "Diesel", base: "L", units: { L: 1, "m³": 1000 }, co2: 0.00268 },
    petrol:   { label: "Petrol", base: "L", units: { L: 1, "m³": 1000 }, co2: 0.00231 },
    lpg:      { label: "LPG", base: "kg", units: { kg: 1, t: 1000 }, co2: 0.00298, cook: 0.008 },
    coal:     { label: "Coal", base: "kg", units: { kg: 1, t: 1000 }, co2: 0.0024, smoke: true },
    grid:     { label: "Grid electricity", base: "kWh", units: { kWh: 1, MWh: 1000 }, grid: true },
    genset:   { label: "Diesel generator power", base: "kWh", units: { kWh: 1, MWh: 1000 }, co2: 0.0008 },
    solar:    { label: "Solar or other renewable power", base: "kWh", units: { kWh: 1, MWh: 1000 }, co2: 0 }
  },

  /* Country factors (illustrative; replace with harmonised IFI grid factors
     and CDM fNRB values). grid = t CO2e per kWh. */
  countries: {
    "Bangladesh": { grid: 0.00057, fnrb: 0.5 }, "Ethiopia": { grid: 0.00002, fnrb: 0.6 }, "Ghana": { grid: 0.00038, fnrb: 0.5 },
    "India": { grid: 0.00071, fnrb: 0.5 }, "Kenya": { grid: 0.00012, fnrb: 0.6 }, "Malawi": { grid: 0.0001, fnrb: 0.6 },
    "Nepal": { grid: 0.00002, fnrb: 0.5 }, "Nigeria": { grid: 0.00042, fnrb: 0.5 }, "Pakistan": { grid: 0.00045, fnrb: 0.5 },
    "Rwanda": { grid: 0.0003, fnrb: 0.6 }, "Senegal": { grid: 0.00055, fnrb: 0.5 }, "Tanzania": { grid: 0.00038, fnrb: 0.6 },
    "Uganda": { grid: 0.0001, fnrb: 0.6 }, "Zambia": { grid: 0.00005, fnrb: 0.6 }, "Other EIF Zone country": { grid: 0.0005, fnrb: 0.5 }
  },

  /* Health defaults (illustrative). DALYs = healthy years of life. */
  health: {
    safeWater: 0.0016,      // per person a year with fully treated water, scaled by contamination removed
    cleanCooking: 0.0010,   // per person a year for a full switch from smoky fuel, scaled by smoke removed
    defaultSmokeCut: 0.5,   // used when smoke is not measured (stacking is common)
    cleanLight: 0.0004,     // per person a year when kerosene lamps are replaced
    pm25PerKg: 0.0005       // per kg of outdoor PM2.5 avoided
  },

  /* Local harm weights: a big quantity of low-harm material counts for less. */
  wasteTypes: {
    municipal: { label: "Mixed household or municipal waste", w: 1.0 }, food: { label: "Food or organic waste", w: 0.8 },
    sludge: { label: "Faecal sludge or wastewater", w: 1.0 }, manure: { label: "Animal manure", w: 0.2 },
    residue: { label: "Crop residue that would be burned", w: 0.5 }, plastic: { label: "Plastics", w: 1.2 },
    ewaste: { label: "Batteries or e-waste", w: 2.0 }, scrap: { label: "Scrap metal", w: 0.5 }, inert: { label: "Construction or inert material", w: 0.1 }
  },
  landTypes: {
    restored: { label: "Restored or reforested", w: 1.0 }, agroforestry: { label: "Agroforestry", w: 0.8 }, managed: { label: "Better-managed farmland or grazing", w: 0.5 }
  },
  waterWeights: { drinking: 1.0, irrigation: 0.2 },
  fertiliserCO2PerKgN: 0.009,   // field N2O plus manufacture, t CO2e per kg N avoided
  biogasWoodKgPerM3: 3.5,       // 1 m³ biogas cooks about as much as 3.5 kg of firewood

  /* What each outcome is called on screen, with a plain equivalent. */
  outcomes: {
    climate: { label: "Greenhouse gases avoided", unit: "tCO₂e", dp: 0, eq: function (v) { return "about the yearly emissions of " + EIF.fmt(v / 4.6, 0) + " cars"; } },
    health:  { label: "Healthy years of life", unit: "DALYs", dp: 1, eq: function () { return "years of healthy life gained across the people you serve"; } },
    water:   { label: "Safe or saved water", unit: "m³", dp: 0, eq: function (v) { return "drinking and cooking water for " + EIF.fmt(v * 1000 / 7.5 / 365, 0) + " people for a year"; } },
    land:    { label: "Land restored or protected", unit: "ha", dp: 0, eq: function (v) { return "about " + EIF.fmt(v / 0.714, 0) + " football pitches"; } },
    waste:   { label: "Waste kept out of the environment", unit: "t", dp: 0, eq: function () { return "tonnes treated, recycled or not lost, weighted by harm"; } }
  },

  /* BACK END ONLY · outcome pots. Each pot has its own budget; the price per
     unit is set when the round closes (budget ÷ paid units, with a cap and
     rollover). Applicants see one indicative total, never the pots. */
  pool: 500000,               // prototype-scale round (simulated); the real pilot is far larger
  priceCapMultiple: 1.25,     // a pot's price can rise at most 25% above last round's (matches the +25% top of the indicative range)
  retentionPct: 10,           // share of each reward held back until the next verification
  pots: {
    climate: { share: 0.50, lastPrice: 24 },   // $ per tCO2e last round
    health:  { share: 0.20, lastPrice: 1200 }, // $ per DALY
    water:   { share: 0.12, lastPrice: 0.40 }, // $ per m³
    land:    { share: 0.10, lastPrice: 45 },   // $ per ha
    waste:   { share: 0.08, lastPrice: 12 }    // $ per weighted tonne
  },
  estimateSpread: 0.25,

  /* Eligibility (EIF Zone). */
  zone: ["Bangladesh", "Ethiopia", "Ghana", "India", "Kenya", "Malawi", "Nepal", "Nigeria", "Pakistan", "Rwanda", "Senegal", "Tanzania", "Uganda", "Zambia", "Other EIF Zone country"]
};

/* Number formatting shared by every page. */
EIF.fmt = function (v, dp) {
  if (v === null || v === undefined || isNaN(v)) return "–";
  dp = dp === undefined ? (Math.abs(v) >= 100 ? 0 : Math.abs(v) >= 10 ? 1 : 2) : dp;
  return Number(v).toLocaleString("en-US", { minimumFractionDigits: dp, maximumFractionDigits: dp });
};
EIF.money = function (v) { v = Math.max(0, Math.round((v || 0) / 100) * 100); return "$" + v.toLocaleString("en-US"); };
