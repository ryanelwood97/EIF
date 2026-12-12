/* =====================================================================
   PART A · THE TEN COMMON QUESTIONS
   Every applicant answers these, whatever the technology. Open answers
   are read by the AI, which fills the taxonomy fields below; the applicant
   confirms or corrects them on the Review step.
   ===================================================================== */
EIF.common = {
  questions: [
    { id: "Q1", step: "tech", q: "What does your technology do, and who uses it?", help: "Two or three sentences. Say what it replaces, if anything.", fills: "Cluster · deployment unit · impact mechanism", kind: "text" },
    { id: "Q2", step: "tech", q: "Where is it used, and since when?", help: "The country and districts in this claim, and the year your first units went into use.", fills: "Maturity · location and period", kind: "where" },
    { id: "Q3", step: "numbers", q: "How many are in use today, and how do you know?", help: "Total sold or installed so far, then how you know how many still work. The cluster questions below ask for the number in use.", fills: "Units · share in use · monitoring", kind: "units" },
    { id: "Q4", step: "story", q: "What did people do before, and what has changed for them?", help: "In your own words. The numbers you gave already cover the amounts.", fills: "Baseline · reduction", kind: "text" },
    { id: "Q5", step: "story", q: "What harm to the environment or to health does it reduce?", help: "For example smoke, unsafe water, fuel burned, waste dumped or land cleared.", fills: "Main impact · other benefits", kind: "text" },
    { id: "Q6", step: "story", q: "How do you measure that change, and who collects the data?", help: "Name the method (meters, spot checks, surveys, lab tests), how often, any comparison group, and who does it.", fills: "Evidence type · measurement · comparison · monitoring · independence", kind: "text" },
    { id: "Q7", step: "story", q: "What would have happened without you?", help: "Would some of these people have switched anyway, through another company, a subsidy or the grid arriving?", fills: "Additionality", kind: "additionality" },
    { id: "Q8", step: "story", q: "How long will the benefit last?", help: "How long units last, what upkeep they need and who provides it.", fills: "Years", kind: "text" },
    { id: "Q9", step: "story", q: "What could make your numbers too high, and how do you handle it?", help: "For example people using the old fuel as well (stacking), more use because it is cheaper (rebound), or units counted twice.", fills: "Integrity risk treatment", kind: "text" },
    { id: "Q10", step: "business", q: "Tell us about the business: sales, price, profit, plans and funding.", help: "Figures for your last financial year, in US dollars.", fills: "Financing · financials", kind: "business" }
  ],

  funding: [
    { id: "grants", label: "Grants or subsidies" }, { id: "consumer", label: "Customer credit or pay-as-you-go" },
    { id: "rbf", label: "Results-based finance from another programme" }, { id: "carbon", label: "Carbon credits" },
    { id: "equity", label: "Equity or loans" }
  ],

  /* The taxonomy fields the AI fills (research team's 12 dimensions). */
  fields: [
    { id: "maturity", group: "A1", label: "Deployment maturity", options: { pilot: "Pilot", scaled: "Scaled programme", commercial: "Commercial" } },
    { id: "unit", group: "A1", label: "Deployment unit", options: { household: "Household or individual", community: "Community or institution", utility: "Utility or landscape", multiple: "Multiple scales" } },
    { id: "mechanism", group: "A3", label: "Impact mechanism", options: { substitution: "Substitution", efficiency: "Efficiency", capture: "Capture and treatment", sequestration: "Sequestration and restoration", protection: "Ecosystem protection" } },
    { id: "evidenceType", group: "A4", label: "Evidence type", options: { primary: "Primary data", modelling: "Modelling", case: "Case study" }, ladder: true },
    { id: "measurement", group: "A4", label: "Measurement", options: { direct: "Direct measurement", survey: "Survey", modelled: "Modelled estimate" }, ladder: true },
    { id: "attribution", group: "A4", label: "Comparison group", options: { rct: "Randomised", matched: "Matched comparison", beforeafter: "Before and after only", none: "None" }, ladder: true },
    { id: "monitoring", group: "A5", label: "Monitoring", options: { continuous: "Continuous (meters, loggers)", regular: "Regular checks", oneoff: "One-off", none: "None" }, ladder: true },
    { id: "independence", group: "A5", label: "Who collects the data", options: { third: "Independent third party", research: "Research partner", own: "Own staff" }, ladder: true },
    { id: "integrity", group: "A5", label: "Integrity risks", options: { quantified: "Measured and corrected", discussed: "Discussed only", none: "Not addressed" }, ladder: true },
    { id: "financing", group: "A5", label: "Financing mechanism", options: { carbon: "Carbon credits", rbf: "Results-based finance", grants: "Grants and subsidies", consumer: "Consumer finance", other: "Other", none: "Not reported" } }
  ]
};
