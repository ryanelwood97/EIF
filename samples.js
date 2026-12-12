/* =====================================================================
   SAMPLE APPLICATIONS (simulated companies, one or more per cluster)
   Load any of them on the Apply page to see a full application and its
   impact screen. Rawi BioEnergy is the case-study company.
   ===================================================================== */
EIF.samples = [
  {
    id: "S-RAWI", tag: "Case study", cluster: "water",
    company: { name: "Rawi BioEnergy (Pvt) Ltd", contact: "Ayesha Malik", email: "ayesha@rawibio.example", founded: 2016, employees: 140 },
    common: {
      q1: "We design, build and maintain 6 m³ and 8 m³ fixed-dome biogas digesters for farm families in Punjab who keep three or more cattle. Cow dung goes in each day; the gas replaces firewood and dung cakes for cooking, and the slurry goes back on the fields as fertiliser.",
      country: "Pakistan", regions: "Faisalabad, Sheikhupura, Okara and Sahiwal districts, Punjab", since: 2019, unitsTotal: 3200,
      q3: "3,200 digesters installed since 2019. Our field team visits every digester once a year for servicing and records whether it works. 400 digesters have gas flow meters with SIM cards that send daily readings.",
      q4: "Before, families cooked on open fires with firewood and dung cakes, often indoors in winter, and women spent hours a week collecting wood. Now most meals are cooked on biogas, and dung that was left in open heaps goes into the digester.",
      q5: "Less firewood cut and burned, less smoke in the kitchen, and less manure left to rot in open heaps near homes and water channels.",
      q6: "Our field team visits every digester once a year. Gas flow meters with SIM cards on 400 digesters report daily. In 2025 the University of Agriculture, Faisalabad ran a kitchen performance test: they weighed fuel over three days in 120 biogas households and 120 matched neighbouring households without biogas, and they repeat it every year.",
      additionality: "few", q7: "A government-backed programme sold digesters in Punjab until 2020, so a few of these farmers might have bought one anyway.",
      q8: "Digesters last 15 to 20 years with yearly servicing, which is included for the first five years and then offered at cost.",
      q9: "Some families still burn wood for some meals (stacking). We have discussed this with our university partner, but we have not yet corrected our numbers for it.",
      revenue: 412000, unitsSoldYear: 640, avgPrice: 590, netProfit: -38000, growthPct: 25, funding: ["grants", "consumer"], creditsT: 0,
      plans: "Reach 1,200 digesters a year by 2028 and use impact rewards to cut the price for smallholders with two or three cattle, who rarely adopt today."
    },
    b: {
      "B1.1": { n: 2880, tick: "metered" }, "B1.2": { na: true }, "B1.3": { na: true },
      "B1.4": { amount: 14200, unit: "t", type: "manure", tick: "sampled" },
      "B1.5": { rows: [{ fuel: "wood", amount: 2310, unit: "t" }, { fuel: "dung", amount: 1680, unit: "t" }], tick: "sampled" },
      "B1.6": { m3: 1890000, kwh: 11340000, tick: "sampled" },
      "B1.7": { t: 4950, method: "Simplified biodigester method including methane avoided from manure, with 85% of wood assumed not regrown." },
      "B1.8": { n: 20160, tick: "estimated" }, "B1.9": { pct: 91, tick: "metered" }
    },
    fields: { maturity: "scaled", unit: "household", mechanism: "substitution", evidenceType: "primary", measurement: "direct", attribution: "matched", monitoring: "continuous", independence: "research", integrity: "discussed", financing: "grants" },
    evidence: [
      { name: "Service-visit register 2026.xlsx", q: "B1.1" }, { name: "Gas meter readings, 400 units.csv", q: "B1.6" },
      { name: "UAF kitchen performance test 2025.pdf", q: "Q6" }, { name: "Manure baseline survey.pdf", q: "B1.4" }
    ]
  },
  {
    id: "S-CLEARFLOW", tag: "Water filters", cluster: "water",
    company: { name: "ClearFlow Water", contact: "Jean-Paul Habimana", email: "jp@clearflow.example", founded: 2015, employees: 85 },
    common: {
      q1: "Household ceramic water filters for families in rural Rwanda who drink from unprotected springs.",
      country: "Rwanda", regions: "Western Province", since: 2021, unitsTotal: 8000,
      q3: "8,000 filters distributed. Our staff make unannounced spot checks in a random sample of homes each quarter.",
      q4: "Families boiled spring water over firewood, or drank it untreated. Now most filter it.",
      q5: "Unsafe drinking water and the firewood burned to boil it.",
      q6: "A randomised trial compared 200 households with a filter and 200 without; water samples were lab-tested for faecal bacteria. Our own staff run quarterly spot checks.",
      additionality: "none", q7: "No other programme hands out filters in these villages.",
      q8: "Filters last about five years; we replace ceramic candles yearly.",
      q9: "Some families still drink untreated water. We have discussed it but not adjusted the count.",
      revenue: 190000, unitsSoldYear: 2400, avgPrice: 25, netProfit: 6000, growthPct: 15, funding: ["grants"], creditsT: 0, plans: "Add 4,000 filters next year."
    },
    b: {
      "B1.1": { n: 5280, tick: "sampled" }, "B1.2": { amount: 34690, unit: "m³", tick: "sampled" }, "B1.3": { pct: 96, tick: "sampled" }, "B1.4": { na: true },
      "B1.5": { rows: [{ fuel: "wood", amount: 1542, unit: "t" }], tick: "estimated" }, "B1.6": { na: true },
      "B1.7": { t: 1900, method: "Wood not burned for boiling × default emission factor." },
      "B1.8": { n: 26400, tick: "estimated" }, "B1.9": { pct: 78, tick: "sampled" }
    },
    fields: { maturity: "scaled", unit: "household", mechanism: "capture", evidenceType: "primary", measurement: "direct", attribution: "rct", monitoring: "regular", independence: "own", integrity: "discussed", financing: "grants" },
    evidence: [{ name: "Spot-check log Q1–Q4.xlsx", q: "B1.1" }, { name: "Lab results, 400 samples.pdf", q: "B1.3" }]
  },
  {
    id: "S-SAHEL", tag: "Cookstoves", cluster: "household",
    company: { name: "Sahel Jambar Co.", contact: "Awa Diop", email: "awa@saheljambar.example", founded: 2014, employees: 60 },
    common: {
      q1: "An improved wood cookstove for rural households in Senegal that burns about 30% less firewood than an open fire.",
      country: "Senegal", regions: "Kaolack and Fatick regions", since: 2022, unitsTotal: 6000,
      q3: "6,000 stoves sold. Independent researchers revisit a sample of households every six months.",
      q4: "Families cooked on three-stone fires, using about 90 kg of firewood a week.",
      q5: "Firewood burned and smoke in the kitchen.",
      q6: "Independent researchers ran a randomised trial with fuel weighing in 300 homes with the stove and 300 without, and revisit every six months. Kitchen air (PM2.5) was measured in a subsample.",
      additionality: "few", q7: "About one in ten families would have bought an improved stove anyway.",
      q8: "Stoves last about four years.",
      q9: "Many families still use the open fire for some meals. This is discussed in the study but not corrected for.",
      revenue: 150000, unitsSoldYear: 2000, avgPrice: 22, netProfit: 4000, growthPct: 10, funding: ["grants"], creditsT: 0, plans: "Expand to two more regions."
    },
    b: {
      "B2.1": { n: 2940, tick: "sampled" }, "B2.2": { rows: [{ fuel: "wood", amount: 3.3, unit: "t" }], tick: "estimated" },
      "B2.3": { rows: [{ fuel: "wood", amount: 4128, unit: "t" }], tick: "sampled" }, "B2.4": { t: 3700, method: "Fuel weighing × 1.747 × fNRB 0.5." },
      "B2.5": { pct: 35, tick: "sampled" }, "B2.6": { n: 23520, tick: "estimated" }, "B2.7": { amount: "2.5 hours a week less wood collection" },
      "B2.8": { years: 4, pct: 49, tick: "sampled" }
    },
    fields: { maturity: "scaled", unit: "household", mechanism: "efficiency", evidenceType: "primary", measurement: "direct", attribution: "rct", monitoring: "regular", independence: "research", integrity: "discussed", financing: "grants" },
    evidence: [{ name: "RCT fuel-weighing report.pdf", q: "Q6" }]
  },
  {
    id: "S-KILIMA", tag: "Weak evidence", cluster: "household",
    company: { name: "Kilima Clean Cook", contact: "Peter Otieno", email: "peter@kilima.example", founded: 2021, employees: 25 },
    common: {
      q1: "A charcoal-saving stove sold through shops in Kenya.",
      country: "Kenya", regions: "Nairobi and Kiambu", since: 2023, unitsTotal: 4000,
      q3: "4,000 sold according to our shop records. We assume almost all are used.",
      q4: "People used basic charcoal stoves.",
      q5: "Charcoal and smoke.",
      q6: "We estimate savings from the manufacturer's lab test and our sales figures.",
      additionality: "", q7: "",
      q8: "About five years.",
      q9: "",
      revenue: 60000, unitsSoldYear: 3000, avgPrice: 18, netProfit: -12000, growthPct: 60, funding: ["equity"], creditsT: 0, plans: "Grow fast in Nairobi."
    },
    b: {
      "B2.1": { n: 3800, tick: "estimated" }, "B2.2": { rows: [{ fuel: "charcoal", amount: 0.3, unit: "t" }], tick: "estimated" },
      "B2.3": { rows: [{ fuel: "charcoal", amount: 2400, unit: "t" }], tick: "estimated" }, "B2.4": { t: 9500, method: "Lab efficiency × sales." },
      "B2.5": { na: true }, "B2.6": { n: 19000, tick: "estimated" }, "B2.7": { na: true }, "B2.8": { years: 5, pct: 95, tick: "estimated" }
    },
    fields: { maturity: "commercial", unit: "household", mechanism: "efficiency", evidenceType: "modelling", measurement: "modelled", attribution: "none", monitoring: "none", independence: "own", integrity: "none", financing: "other" },
    evidence: []
  },
  {
    id: "S-SOLARRIVER", tag: "Solar pumps", cluster: "agriculture",
    company: { name: "SolarRiver Pumps", contact: "Farhana Akter", email: "farhana@solarriver.example", founded: 2017, employees: 110 },
    common: {
      q1: "Shared solar irrigation pumps that replace diesel pumps for rice farmers, rented by the hour through pay-as-you-go.",
      country: "Bangladesh", regions: "Rajshahi and Rangpur divisions", since: 2020, unitsTotal: 900,
      q3: "900 pumps installed. Pay-as-you-go meters log every pumping hour, so we know which pumps run.",
      q4: "Farmers rented diesel pumps by the hour in the dry season.",
      q5: "Diesel burned for irrigation.",
      q6: "Pay-as-you-go meters log every hour on every pump. We compare with matched farms still on diesel pumps in the same villages. Our own staff collect the data.",
      additionality: "few", q7: "Some farmers might have joined a government solar scheme.",
      q8: "Pumps and panels last 15 to 20 years.",
      q9: "Some farmers also run diesel pumps at peak times. We record the hours and deduct them from our diesel saving.",
      revenue: 520000, unitsSoldYear: 150, avgPrice: 3400, netProfit: 41000, growthPct: 20, funding: ["consumer", "equity"], creditsT: 0, plans: "Add 300 pumps."
    },
    b: {
      "B3.1": { n: 837, kind: "pumps or machines", tick: "metered" }, "B3.2": { rows: [{ fuel: "diesel", amount: 753300, unit: "L" }], tick: "metered" },
      "B3.3": { amount: 2500000, changePct: 8, tick: "metered" }, "B3.4": { na: true }, "B3.5": { na: true }, "B3.6": { na: true },
      "B3.7": { t: 2100, method: "Diesel litres × 2.68 kg CO₂ per litre." }, "B3.8": { pct: 93, tick: "metered" }, "B3.9": { amount: "Rice yield up 18%" }
    },
    fields: { maturity: "commercial", unit: "community", mechanism: "substitution", evidenceType: "primary", measurement: "direct", attribution: "matched", monitoring: "continuous", independence: "own", integrity: "quantified", financing: "consumer" },
    evidence: [{ name: "PAYG pump-hour export.csv", q: "B3.2" }]
  },
  {
    id: "S-BODA", tag: "Case study 2", cluster: "transport",
    company: { name: "Boda Volt Ltd", contact: "Grace Namutebi", email: "grace@bodavolt.example", founded: 2019, employees: 70 },
    common: {
      q1: "We lease electric motorcycles to boda boda (motorcycle taxi) riders in Kampala and Wakiso, with a network of 14 battery-swap stations. Riders pay a daily lease that costs less than petrol, and swap a flat battery for a full one in two minutes.",
      country: "Uganda", regions: "Kampala and Wakiso districts", since: 2021, unitsTotal: 1500,
      q3: "1,500 bikes leased since 2021. Every bike has a GPS tracker, and a bike counts as active if it logged at least 100 km in the month. 1,275 were active in each of the last 12 months.",
      q4: "Riders used petrol motorcycles, typically about 2.8 litres per 100 km, and covered about 30,000 km a year. Now they ride electric and swap batteries at our stations.",
      q5: "Petrol burned and exhaust fumes, including fine particles, on Kampala's busiest roads. Old batteries are collected for recycling instead of being dumped.",
      q6: "GPS logs distance on every bike every day, and swap stations meter every kWh charged. We compare with 200 petrol riders at the same stages, matched on route and hours (a matched group), and survey their fuel purchases every quarter. Our own data team collects and analyses all of it.",
      additionality: "veryfew", q7: "Electric motorcycles are new in Kampala. Without our lease and swap network, very few riders could afford to switch.",
      q8: "Bikes last about six years. Batteries are replaced after about three years and collected at our stations.",
      q9: "Some riders keep a petrol bike for long trips. We have discussed this, but not measured how often it happens. GPS distance may also include personal trips, which we do not separate.",
      revenue: 880000, unitsSoldYear: 500, avgPrice: 1800, netProfit: -95000, growthPct: 35, funding: ["equity"], creditsT: 0,
      plans: "Open 10 more swap stations and add 1,000 bikes by 2028, and use impact rewards to cut the daily lease for new riders."
    },
    b: {
      "B4.1": { n: 1275, tick: "metered" }, "B4.2": { amount: 38250000, unit: "km", tick: "metered" },
      "B4.3": { rows: [{ fuel: "petrol", amount: 1071000, unit: "L" }], tick: "estimated" }, "B4.4": { rows: [{ fuel: "grid", amount: 1721250, unit: "kWh" }], tick: "metered" },
      "B4.5": { t: 2500, method: "Petrol saved at 2.8 L per 100 km, minus grid charging at Uganda's grid factor." }, "B4.6": { kg: 1150, tick: "estimated" },
      "B4.7": { amount: 12, unit: "t", type: "ewaste", tick: "sampled" }, "B4.8": { years: 6, pct: 60, tick: "sampled" }
    },
    fields: { maturity: "commercial", unit: "household", mechanism: "substitution", evidenceType: "primary", measurement: "direct", attribution: "matched", monitoring: "continuous", independence: "own", integrity: "discussed", financing: "other" },
    evidence: [{ name: "GPS distance export 2026.csv", q: "B4.2" }, { name: "Swap-station kWh meter log.csv", q: "B4.4" }, { name: "Matched petrol-rider fuel survey Q1-Q4.xlsx", q: "Q6" }, { name: "Battery recycler receipts.pdf", q: "B4.7" }]
  },
  {
    id: "S-LUMEN", tag: "Solar home systems", cluster: "electricity",
    company: { name: "Lumen Home Solar", contact: "Neema Mushi", email: "neema@lumen.example", founded: 2016, employees: 200 },
    common: {
      q1: "Pay-as-you-go solar home systems with lights, phone charging and a radio for off-grid families.",
      country: "Tanzania", regions: "Dodoma and Singida", since: 2019, unitsTotal: 5000,
      q3: "5,000 systems sold; the pay-as-you-go platform shows which are active and paid up.",
      q4: "Families used kerosene lamps and paid to charge phones in town.",
      q5: "Kerosene burned and smoke from lamps.",
      q6: "Every system reports daily use through its pay-as-you-go meter. We compare with households on our waiting list (a matched group). Our own staff run the survey.",
      additionality: "some", q7: "Solar is spreading in these regions, so some families would have bought a system anyway.",
      q8: "Panels last 20 years; batteries about seven.",
      q9: "Some families keep a kerosene lamp. Discussed, not measured.",
      revenue: 1400000, unitsSoldYear: 1500, avgPrice: 180, netProfit: 60000, growthPct: 20, funding: ["consumer"], creditsT: 0, plans: "Add productive-use appliances."
    },
    b: {
      "B5.1": { n: 4500, tick: "metered" }, "B5.2": { amount: 6750, unit: "MWh", tick: "metered" }, "B5.3": { kw: 450, hours: 4.5, tick: "metered" },
      "B5.4": { rows: [{ fuel: "kerosene", amount: 202500, unit: "L" }], tick: "sampled" }, "B5.5": { t: 900, method: "Kerosene avoided plus grid displacement." },
      "B5.6": { n: 22500, biz: 300, tick: "estimated" }, "B5.7": { amount: 3.5, unit: "t", type: "ewaste", tick: "metered" }, "B5.8": { years: 7, tick: "estimated" }
    },
    fields: { maturity: "commercial", unit: "household", mechanism: "substitution", evidenceType: "primary", measurement: "direct", attribution: "matched", monitoring: "continuous", independence: "own", integrity: "discussed", financing: "consumer" },
    evidence: [{ name: "PAYG usage export.csv", q: "B5.1" }]
  },
  {
    id: "S-FROSTHUB", tag: "Cold rooms", cluster: "cross",
    company: { name: "FrostHub Cold Rooms", contact: "Chinedu Okafor", email: "chinedu@frosthub.example", founded: 2018, employees: 90 },
    common: {
      q1: "Solar-powered cold rooms at fruit and vegetable markets, rented by the crate, replacing diesel cold stores and same-day selling.",
      country: "Nigeria", regions: "Kano, Kaduna and Oyo states", since: 2020, unitsTotal: 120,
      q3: "120 cold rooms installed. Remote temperature loggers show which are running and how full they are.",
      q4: "Traders sold produce the same day or lost it; a few paid for diesel cold stores.",
      q5: "Food spoiled and dumped, and diesel burned for cooling.",
      q6: "Every crate is weighed in and out. Temperature loggers report hourly. We compare spoilage with matched markets without a cold room. Our staff collect the data.",
      additionality: "none", q7: "No other cold storage is available to these traders.",
      q8: "Cold rooms last about ten years.",
      q9: "Some produce kept cold would have sold anyway. Discussed, not measured.",
      revenue: 640000, unitsSoldYear: 30, avgPrice: 21000, netProfit: 35000, growthPct: 30, funding: ["equity"], creditsT: 0, plans: "Reach 200 cold rooms."
    },
    b: {
      "B6.1": { choice: "waste" }, "B6.2": { n: 84, tick: "metered" }, "B6.3": { amount: 1512, type: "food", tick: "sampled" },
      "B6.4": { used: [{ fuel: "solar", amount: 210000, unit: "kWh" }], replaced: [{ fuel: "diesel", amount: 125280, unit: "L" }], tick: "sampled" },
      "B6.5": { amount: 1512, unit: "t", type: "food", tick: "sampled" }, "B6.6": { t: 400, method: "Diesel avoided." },
      "B6.7": { amount: "950 traders" }, "B6.8": { years: 10, pct: 95, tick: "metered" }
    },
    fields: { maturity: "commercial", unit: "community", mechanism: "substitution", evidenceType: "primary", measurement: "direct", attribution: "matched", monitoring: "continuous", independence: "own", integrity: "discussed", financing: "other" },
    evidence: [{ name: "Crate weigh-in log.csv", q: "B6.3" }]
  }
];
