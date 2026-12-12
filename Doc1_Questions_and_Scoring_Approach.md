# EIF Application Questions and Scoring Approach

Dec 9, 2026 · @Ryan Sood Harrison

Every applicant answers the same core questions, built around one impact equation that fits all green technologies. Their technology domain changes only the wording, units and evidence, so an AI agent can score a cookstove, a solar pump and a water filter on the same terms.

## How the question set works

The application has four layers:

1. **Ten broad questions (Part A).** Every applicant answers the same ten open questions in their own words and attaches evidence. They fit any green technology: what it does, who uses it, what changed, and how you know.
2. **Fields the AI fills (Part A).** Behind each question sits a fixed set of fields: the impact equation and the 12 taxonomy dimensions. The AI fills them from the answers and evidence, then shows them on one review screen for the applicant to confirm or correct. The fields never change, so every claim is scored on the same terms.
3. **Cluster questions (Part B).** Part A's first question places the applicant in one of six clusters. That cluster then asks 8 or 9 short questions, each answered with a number and a unit: energy, fuel, carbon, water, waste, land or people reached. The AI uses these numbers to fill and check the fields.
4. **Follow-ups (Part C).** Detailed questions appear only when an answer leaves a gap, such as a modelled baseline or carbon credits. Fixed rules switch them on, so every applicant with the same gap gets the same follow-up.

The domains follow the research paper's six categories: Water, sanitation and waste (59 papers); Household energy end-use (30); Agriculture and land (28); Transport and industry (21); Electricity supply (11); Cross-cutting or other (2).

Answers then become a score in four steps (Part D): quantity, adjusted for effect, discounted for evidence quality, then shared out within an outcome pot. As claims are verified, the benchmarks and weights are recalibrated from real results (Part E).

## Part A: Common core questions

Applicants answer ten broad questions in plain language. The AI turns each answer into fixed fields, and the applicant confirms them on a single review screen.

### The ten questions applicants see

| # | Question | Fields the AI fills |
| --- | --- | --- |
| Q1 | What does your technology do, and who uses it? | A1.1 domain · A1.3 deployment unit · A3.3 mechanism |
| Q2 | Where is it used, and since when? | A1.2 maturity · A1.4 location and period |
| Q3 | How many are in use today, and how do you know? | A2.1 units · A2.2 share in use · A5.1 monitoring |
| Q4 | What did people do before, and what has changed for them? | A2.3 baseline · A2.4 reduction |
| Q5 | What harm to the environment or to health does it reduce? | A3.1 main impact · A3.2 other benefits · A2.5 local factors |
| Q6 | How do you measure that change, and who collects the data? | A4.1–A4.3 evidence · A5.2 independence |
| Q7 | What would have happened without you? | A2.7 additionality |
| Q8 | How long will the benefit last? | A2.6 years |
| Q9 | What could make your numbers too high, and how do you handle it? | A5.3 integrity |
| Q10 | Tell us about the business: sales, price, profit, plans and funding. | A5.4 financing · A6.1–A6.4 financials |

Applicants can upload evidence alongside any answer. Each question shows two or three examples from the applicant's domain (Part B), so a stove seller and a solar company read the same question with their own examples.

### The fields behind the questions

Applicants never see these as questions. The AI fills each field from the answers and evidence, notes where it found the value, and marks any field it couldn't fill. Those gaps become follow-ups (Part C). The fields follow one causal chain, so scoring works the same way for every technology:

```latex
\text{Effect} = \text{Units deployed} \times \text{Share in use} \times \text{Baseline harm per unit} \times \text{Reduction} \times \text{Local harm factor} \times \text{Years}
```

### A1. Profile and eligibility

| # | Field | Value | Taxonomy dimension | Used for |
| --- | --- | --- | --- | --- |
| A1.1 | Which technology domain best describes your technology? | One of the six domains | Technology domain | Picks the cluster questions |
| A1.2 | Is your technology in use by customers today, in a pilot, or still a plan or forecast? | Lab or prototype · Pilot · Scaled programme · Commercial · Forecast only | Deployment maturity | Eligibility: lab prototypes and forecasts are not paid |
| A1.3 | Who uses one unit of your technology? | Household or individual · Community or institution · Utility or industrial plant · Landscape · Several | Deployment unit | How the auditor samples |
| A1.4 | In which country and regions is it deployed, and over what period does this claim run? | Country, regions, start and end dates | (context) | EIF Zone check, local factors |

### A2. The impact equation

| # | Field | Value | Feeds | Evidence asked for |
| --- | --- | --- | --- | --- |
| A2.1 | How many units were in place and covered by this claim during the period? | Number, plus a register | Units deployed | Sales or installation register with location and ID |
| A2.2 | What share of those units were used as intended during the period? | % | Share in use | Usage survey, meter or telemetry data, spot checks |
| A2.3 | Before your technology, what did users do instead, and how much of it per unit? | Activity + amount + unit (for example 85 kg firewood a week) | Baseline harm per unit | Baseline survey or before-after records |
| A2.4 | By how much does your technology reduce that activity or harm, per unit in use? | % | Reduction | A test or measurement, ideally against a comparison group |
| A2.5 | What local conditions make the old way more or less harmful where you work? | Fund default by country, or your own value with a source | Local harm factor | Source for any value you supply |
| A2.6 | How long does each unit keep delivering the benefit, and can the benefit be reversed? | Years, plus a yes/no on reversal | Years (persistence) | Lifetime data, warranty, maintenance plan |
| A2.7 | Without you, would these users have switched to this or a similar clean option anyway? What share, and why? | % that would have switched anyway, plus a reason | Additionality | Market data, price compared with alternatives, any legal requirement |

### A3. Impact profile

| # | Field | Value | Taxonomy dimension | Used for |
| --- | --- | --- | --- | --- |
| A3.1 | What is the main environmental benefit? | Greenhouse gases · Air pollution and health · Land, soil and biodiversity · Water · Waste and other ecological · Socio-economic only | Primary impact | Back end routes the claim to its outcome pot; socio-economic only is not eligible |
| A3.2 | Do you also claim other benefits? Which? | Multi-select from the same list | (co-benefits) | Back end routes co-benefits to other pots, with double-count checks |
| A3.3 | How does the technology create the benefit? | Substitution · Efficiency · Capture and treatment · Sequestration and restoration · Ecosystem protection | Impact mechanism | Which integrity risks reviewers check |

### A4. Measurement and attribution

| # | Field | Value | Taxonomy dimension |
| --- | --- | --- | --- |
| A4.1 | Is your impact figure based on data from your technology in use, or on a model, case study, review or concept? | One choice | Evidence type |
| A4.2 | How was it measured? | Direct measurement · Survey · Remote sensing · Modelling and LCA · Standard methodology · Not measured | Measurement approach |
| A4.3 | What did you compare against to show the change was caused by your technology? | Randomised comparison · Matched comparison group · Before and after · Simple comparison · Modelled baseline · No comparison | Attribution design |

### A5. Monitoring, independence and integrity

| # | Field | Value | Taxonomy dimension |
| --- | --- | --- | --- |
| A5.1 | How often do you collect data on use and performance? | Automated and continuous · Remote sensing · Regular manual checks · Once only · Not collected | Monitoring mode |
| A5.2 | Who collected or checked the data? | Third-party verifier · Government · Independent researchers · Your own team · Nobody | Verifier independence |
| A5.3 | What could make your figure too high (old technology still used, broken units, users counted by someone else)? Have you measured that and subtracted it? | Named risks, plus Measured and subtracted · Discussed only · Not considered | Integrity risk treatment |
| A5.4 | How is deployment financed? Have any of the same impacts already been sold or paid for (carbon credits, other results-based payments)? How much? | Mechanism, plus tonnes or units already sold | Financing mechanism |

### A6. Financials and affordability

| # | Field | Value |
| --- | --- | --- |
| A6.1 | Revenue, net profit or loss, and units sold in the claim period | USD and units |
| A6.2 | Average selling price per unit, and the cost of the option users had before | USD |
| A6.3 | Projected growth next year, and the orders or contracts behind it | %, plus evidence |
| A6.4 | Are the accounts audited? | Yes or no |

A6 does not change the impact score. It lets reviewers check that sales, revenue and the claim fit together, and it records affordability for the professors' open question on whether to reward it.

## Part B: Cluster questions

Part A's first question places each applicant in one of the six clusters below. The cluster then asks its own 8 or 9 questions, each answered with a number and a unit. They ask for totals a company already tracks, such as energy produced, fuel replaced, tonnes of CO₂e, cubic metres of water or hectares, not for details of how the old technology was used. The same rules apply in every cluster:

- **Totals for the claim period.** Every answer is a total for the last 12 months (or the claim period), in the unit shown.
- **One tick per number.** Each number is marked *metered*, *sampled* or *estimated*. The tick feeds the evidence ladder (A4 and A5), so estimated figures widen the band.
- **The same three anchors in every cluster.** Units in use, the cluster's main outcome, and a greenhouse gas figure with the method used. The AI recomputes the greenhouse gas figure from the fuel and energy answers with the fund's factors, and the lower of the two is used.
- **Reported, not paid.** Questions about money, time or crop yield are kept for reporting but earn no impact units.
- **For reviewers only.** The *Feeds* column shows which field or back-end pot an answer goes to. Applicants see only the question and the unit.

The table shows what each impact field means in each cluster. Each cluster's questions follow under its heading, with notes for the AI and reviewers.

| Field | Water, sanitation and waste | Household energy end-use | Agriculture and land | Transport and industry | Electricity supply | Cross-cutting or other |
| --- | --- | --- | --- | --- | --- | --- |
| A2.1 Units | Households with a filter, digester or toilet | Stoves, cookers or fuel systems | Pumps, farms or hectares | Vehicles, machines or plants | Systems or mini-grid connections | Sites or units |
| A2.2 Share in use | Households using it every day | Stoves used for most meals | Pumps operating, trees surviving | Vehicles active, plant hours run | Systems working and paid up | Capacity actually used |
| A2.3 Baseline per unit | Unsafe water source and fuel for boiling; untreated waste | Firewood, charcoal or kerosene per week | Diesel per season; land condition | Petrol or diesel per km; energy per tonne made | Kerosene or diesel per year | The main harm the old way caused |
| A2.4 Reduction | % contamination removed; fuel no longer burned | % fuel saved against the old stove | % diesel saved; carbon stored per hectare | Fuel saved per km; energy saved per tonne | % kerosene or diesel displaced | % of that harm removed |
| A2.5 Local harm factor | Local water-borne illness; share of wood not regrown | Share of wood not regrown; smoke exposure indoors | Diesel emissions; land's carbon potential | Fuel emissions; grid emissions for charging | Emissions of what the power replaces | Set by the main benefit |
| A2.6 Years | Filter or cartridge life; digester life with upkeep | Stove life before wear-out | Pump life; how long trees stay standing | Vehicle or machine life | Panel and battery life | Equipment life |
| A2.7 Additionality | Piped water or sewerage arriving anyway? | Would they have bought an improved stove anyway? | Subsidy schemes already switching farmers? | Regulation already forcing the switch? | Grid arriving, or solar already common? | Same question, case by case |

### Water, sanitation and waste

The largest domain in the research (59 papers), but only 22% have independent data. Its questions ask for metered or tested water volumes, and reviewers push for unannounced spot checks.

**Questions (B1)**

| # | Question | Answer in | Feeds |
| --- | --- | --- | --- |
| B1.1 | How many filters, toilets, digesters or treatment sites were in working use at the end of the claim period? | Number of units | A2.1 · A2.2 |
| B1.2 | How much water did they treat or supply? | m³ | Water pot |
| B1.3 | By how much did contamination fall in the water people drink? | % fewer bacteria, or test results before and after | A2.4 · Health pot |
| B1.4 | How much waste or wastewater did they collect, treat or recycle? | Tonnes or m³ | Waste pot |
| B1.5 | How much fuel did users stop burning, for example for boiling water or by cooking with biogas? | kg of wood or charcoal, or L of kerosene or LPG | A2.4 · Climate pot |
| B1.6 | How much biogas or methane did the system capture, and how much energy did it produce? | m³ of gas; kWh | Climate pot |
| B1.7 | What greenhouse gas emissions did it avoid, and how did you calculate them? | tCO₂e; method or standard | Climate pot (AI recomputes) |
| B1.8 | How many people use the water or sanitation service? | People | Health pot |
| B1.9 | What share of units installed two or more years ago still work? | % | A2.6 |

- **Examples under the questions:** "an unprotected spring", "boiling water on firewood", "monthly water tests".
- **What the AI looks for:** the previous water source and boiling fuel; how daily use is checked (tests, unannounced visits or self-report); who maintains the device; for digesters, what goes in and how much gas comes out.
- **Evidence that moves an applicant up the ladder:** water-quality tests over time; spot-check records; a study by someone other than the company.
- **Risks to probe:** installed but not used daily; households also counted by another company.

### Household energy end-use

The strongest domain for evidence (57% observed, 47% independent), but only 10% monitor use over time. Its questions ask for fuel and use figures that can be repeated each year.

**Questions (B2)**

| # | Question | Answer in | Feeds |
| --- | --- | --- | --- |
| B2.1 | How many stoves, cookers or appliances were in regular use during the claim period? | Number of units | A2.1 · A2.2 |
| B2.2 | What fuel or energy does your product run on, and how much does a household use in a year? | kg, L or kWh per household | A2.3 · A2.4 |
| B2.3 | How much wood, charcoal, kerosene or electricity did your users save in total? | Tonnes, L or kWh | A2.4 · Climate pot |
| B2.4 | What greenhouse gas emissions did that avoid, and how did you calculate them? | tCO₂e; method or standard | Climate pot (AI recomputes) |
| B2.5 | How much did indoor smoke fall where it was measured? | % change in PM2.5 or CO, or µg/m³ before and after | Health pot |
| B2.6 | How many people live in the households you serve? | People | Health pot |
| B2.7 | How much time or money do households save on fuel? | Hours a week, or local currency a month | Reported, not paid |
| B2.8 | How long does a unit last, and what share sold two or more years ago is still used? | Years; % | A2.6 |

- **Examples under the questions:** "a three-stone fire", "a charcoal stove", "follow-up calls to buyers".
- **What the AI looks for:** the old stove and fuel; how continued use is known (repeat surveys, stove-use monitors, calls); whether the old fire is still used, and for which meals; the stove's price compared with the one it replaces.
- **Evidence that moves an applicant up the ladder:** kitchen fuel tests before and after; usage checked at least twice a year; an independent study, like the Senegal trial.
- **Risks to probe:** stacking (old and new used together); use falling as stoves wear out; the same stoves sold as carbon credits.

### Agriculture and land

Good on comparison (43%) and monitoring (36%), but no paper quantified integrity risks. Its questions ask how long trees and pumps survive, so gains that are lost later are not paid.

**Questions (B3)**

| # | Question | Answer in | Feeds |
| --- | --- | --- | --- |
| B3.1 | How many pumps, farms or hectares does the technology cover? | Units, farms or ha | A2.1 |
| B3.2 | How much diesel, petrol or grid electricity did it replace? | L or kWh | A2.4 · Climate pot |
| B3.3 | How much water was used for irrigation, and how did that change? | m³; % change | Water pot |
| B3.4 | How much land was restored, replanted or brought under better management? | ha | Land pot |
| B3.5 | How much carbon is stored in the trees or soil on that land, and how was it measured? | tCO₂e per ha; method | Climate pot |
| B3.6 | How did the use of chemical fertiliser or pesticide change? | kg per ha a year | Land pot |
| B3.7 | What greenhouse gas emissions did it avoid or remove in total, and how did you calculate them? | tCO₂e; method or standard | Climate pot (AI recomputes) |
| B3.8 | What share of trees planted are still alive, or pumps still running, after two years? | % | A2.2 · A2.6 |
| B3.9 | How did crop yield or farm income change? | Tonnes per ha, or % | Reported, not paid |

- **Examples under the questions:** "a diesel pump", "open grazing", "satellite images of our plots".
- **What the AI looks for:** the previous practice (diesel pumps, open grazing, burning); whether pumps are metered or plots mapped, and how often; who protects the trees and for how long; whether a diesel pump or old practice is kept as backup.
- **Evidence that moves an applicant up the ladder:** pump meter logs; satellite images of plots over time; a baseline land or fuel survey.
- **Risks to probe:** permanence (carbon lost later); backup diesel still used; more water pumped because it is now free.

### Transport and industry

Over half the research is forecasts (52% ex-ante) and only 19% uses observed data. Its questions ask for logged distance or output, not estimates.

**Questions (B4)**

| # | Question | Answer in | Feeds |
| --- | --- | --- | --- |
| B4.1 | How many vehicles, machines or plants were operating during the claim period? | Number of units | A2.1 · A2.2 |
| B4.2 | How far did the vehicles travel, or how much did the machines or plants produce? | km, or tonnes of output | A2.3 |
| B4.3 | How much petrol, diesel or other fossil fuel did they replace? | L or kg | A2.4 · Climate pot |
| B4.4 | How much electricity or other energy did they use, and where did it come from? | kWh; grid, solar or own generator | A2.5 (subtracted from the saving) |
| B4.5 | What greenhouse gas emissions did they avoid, and how did you calculate them? | tCO₂e; method or standard | Climate pot (AI recomputes) |
| B4.6 | How much did local exhaust pollution fall? | kg of PM2.5 or NOx a year | Health pot |
| B4.7 | How much material, scrap or battery stock was reused or recycled? | Tonnes | Waste pot |
| B4.8 | How long do the vehicles, machines and batteries last, and what happens to batteries at end of life? | Years; % collected for recycling | A2.6 · A5.3 |

- **Examples under the questions:** "a petrol motorbike taxi", "GPS logs", "battery-swap records".
- **What the AI looks for:** the vehicle, machine or process replaced; how distance or output is recorded; where charging or process energy comes from; what happened to the old vehicle or machine.
- **Evidence that moves an applicant up the ladder:** per-vehicle GPS or meter logs, not fleet averages; fuel records of the vehicles replaced.
- **Risks to probe:** distance overstated; old vehicles sold on and still driven; charging from diesel generators.

### Electricity supply

The weakest domain for evidence: 64% of papers are forecasts and only 9% use observed data. Its questions ask for metered or pay-as-you-go data before anything is paid.

**Questions (B5)**

| # | Question | Answer in | Feeds |
| --- | --- | --- | --- |
| B5.1 | How many systems or connections were active and paid up during the claim period? | Number | A2.1 · A2.2 |
| B5.2 | How much electricity did they generate or deliver? | MWh | A2.3 |
| B5.3 | What capacity is installed, and for how many hours a day is power available? | kW; hours a day | AI check on B5.2 |
| B5.4 | How much kerosene, diesel or grid electricity did that power replace? | L or MWh | A2.4 · Climate pot |
| B5.5 | What greenhouse gas emissions did it avoid, and how did you calculate them? | tCO₂e; method or standard | Climate pot (AI recomputes) |
| B5.6 | How many people and businesses gained power, or more reliable power? | People; businesses | Health pot (people only) |
| B5.7 | How much panel and battery stock reaching end of life was collected or recycled? | Tonnes, or % | Waste pot |
| B5.8 | How long do panels and batteries last before replacement? | Years | A2.6 |

- **Examples under the questions:** "kerosene lamps", "a diesel generator", "pay-as-you-go data".
- **What the AI looks for:** what customers used before; what remote monitoring records; the system's rated output from the manufacturer's sheet; how many systems were repossessed, broken or disconnected.
- **Evidence that moves an applicant up the ladder:** telemetry exports; a baseline survey of kerosene or diesel use; the manufacturer's spec sheet.
- **Risks to probe:** unit errors (watts, watt-hours, kilowatt-hours mixed up); broken systems still counted; abandonment when the grid arrives.

### Cross-cutting or other

Only 2 papers, both forecasts, so there are no reliable benchmarks yet. Every claim here gets a manual review of which formula and ranges to use.

**Questions (B6)**

| # | Question | Answer in | Feeds |
| --- | --- | --- | --- |
| B6.1 | What is the main environmental outcome your technology changes? | Carbon, energy, water, land, waste or air | A3.1 · picks the pot |
| B6.2 | How many units, sites or customers are active? | Number | A2.1 · A2.2 |
| B6.3 | How much did that outcome change during the claim period? | The unit for B6.1: tCO₂e, MWh, m³, ha or tonnes | The pot chosen in B6.1 |
| B6.4 | How much energy or fuel does the technology use, and how much does it replace? | kWh or L, each way | A2.5 · Climate pot |
| B6.5 | How much waste, loss or spoilage did it avoid? | Tonnes | Waste pot |
| B6.6 | What greenhouse gas emissions did it avoid, and how did you calculate them? | tCO₂e; method or standard | Climate pot (AI recomputes) |
| B6.7 | How many people or businesses benefit? | Number | Reported, not paid |
| B6.8 | How long does the equipment last, and what share is still working after two years? | Years; % | A2.6 |

- **Examples under the questions:** "produce that spoiled", "a diesel cooler", "automatic temperature logs".
- **What the AI looks for:** which sectors the technology touches and which benefit is the main one; what changed for users; what is logged automatically; whether any benefit could also be claimed under another domain.
- **Evidence that moves an applicant up the ladder:** automated logs; a before-and-after survey of users.
- **Risks to probe:** the same benefit counted in two outcome pots; self-reported benefits with no measurement.

## Part C: Follow-up questions

Follow-ups are the only detailed questions an applicant sees, and only when an answer leaves a gap. Fixed rules switch them on, so two applicants with the same gap always get the same follow-up. They target the gaps the research found most often: 60% of papers rely on a modelled baseline and 53% report no monitoring.

| Trigger | Follow-up question | Why |
| --- | --- | --- |
| A1.2 is "Lab or prototype" or "Forecast only" | None. The applicant is told to reapply once units are in use. | The EIF pays only for impact that has happened |
| A1.2 is "Pilot" | How many units, over how long, and is deployment continuing? | Pilots are eligible, but small samples need care |
| A2.2 above the domain's typical range | What data shows this usage rate? Attach the survey or logs. | Usage is the most often overstated input |
| Any A2 answer outside the plausible range | Please confirm the unit you used (for example kWh, not Wh). | Catches unit and decimal errors |
| A2.7 says 0% would have switched, but similar products are common locally | What stops users buying a similar product on their own? | Tests additionality |
| A3.2 names co-benefits | How is each extra benefit measured, separately from the main one? | Prevents paying twice for one effect |
| A4.1 is a model, review, case study or concept | List the model's inputs and their sources. Do you have any observed data on use? | Nothing is paid below rung 2 (observed data) |
| A4.3 is "Modelled baseline" or "No comparison" | Where does the baseline figure come from? Can you survey a sample of users about what they did before? | Moves the claim towards an observed comparison |
| A5.1 is "Once only" or "Not collected" | When was the data collected, from how many users, and how were they chosen? | One-off data can't show use lasting |
| A5.2 is "Your own team" or "Nobody" | Will you accept a Fund-appointed check on a random sample of users? | Independence is rung 5 |
| A5.3 is "Discussed only" or "Not considered" | Asked by mechanism (A3.3), see below | Integrity risk is rung 6, reached by 1% of papers |
| A5.4 names carbon credits or other results-based payments | Registry IDs, and the tonnes or units already paid for these units in this period | Deducted, so nothing is paid twice |
| A6 margin above 50%, or revenue ÷ price far from units sold | Reconcile revenue with units sold and price. | Numbers that can't all be true |
| A6.3 growth above 50% with no orders attached | Attach the orders or contracts behind the projection. | Unsupported growth raises the review tier |
| First-time filer with a large claim | Do you consent to a site visit before payment? | Tier 3 review |

The integrity follow-up depends on how the technology creates its benefit:

- **Substitution:** What share of users still use the old option, and how often?
- **Efficiency:** Do users now use more because it costs less (rebound)? By how much?
- **Capture and treatment:** On what share of days is the device actually used?
- **Sequestration and restoration:** What would reverse the gain, and how much is held back as a buffer?
- **Ecosystem protection:** Could the pressure move to an unprotected area nearby?

New follow-ups are added to this bank only after a person approves them. This is where an AI question agent (solution 5) can help later: it proposes new follow-ups and a reviewer accepts or rejects them.

## Part D: From answers to a score and a payment

A claim's reward is its quantity, adjusted for real effect and for evidence quality, as a share of its outcome pot. A big number only earns a big reward if the effect behind it is real, lasting, additional and proven.

```latex
\text{Payable impact} = \text{Quantity} \times \text{Local harm factor} \times \text{Persistence} \times \text{Additionality} \times (1 - \text{band})
```

```latex
\text{Reward}_i = \text{Pot} \times \frac{\text{Payable impact}_i}{\sum_j \text{Payable impact}_j}
```

1. **Quantity.** A2.1 × A2.2 × A2.3 × A2.4 gives the harmful activity avoided, in the domain's own unit (for example tonnes of firewood not burned).
2. **Effect.** The local harm factor (A2.5) turns that into the outcome the pot pays for: tCO₂e, DALYs, cubic metres of safe water, hectares or tonnes of waste. Persistence (A2.6) and additionality (A2.7) then remove what won't last or would have happened anyway.
3. **Evidence.** The evidence ladder (A4 and A5) sets the uncertainty band, and payment uses the low end. The ladder is already built in the prototype.
4. **Allocation.** In the back end, each claim competes only inside its outcome pot, in one unit. Co-benefits claimed under A3.2 compete in their own pots, after double-count checks.

### The adjustment factors

| Factor | Comes from | Starting value at launch | How it improves (Part E) |
| --- | --- | --- | --- |
| Local harm factor | A2.5, plus Fund defaults by country | Published country values (grid emissions, share of wood not regrown, local illness rates) | Replaced by values measured in verified claims |
| Persistence | A2.6 and the impact mechanism | Pay only for the claim period; reversible gains (tree planting) hold back a buffer | Buffer resized from observed reversal rates |
| Additionality | A2.7 and A4.3 | 1 − the share that would have switched anyway; a domain default when there's no evidence | Defaults updated from verified market data |
| Evidence band | A4 and A5 | Ladder from ±50% down to ±5% | Each rung's reduction recalibrated from how far verified results fell short of claims |
| Plausible ranges | Cluster questions | From the 151 papers and the three cases | Narrowed to the range of verified results |

### Why a bigger number doesn't automatically win

- **Same quantity, different place.** 20,000 MWh of solar on a mostly-hydro grid avoids far less CO₂ than the same 20,000 MWh on a coal-heavy grid. The local harm factor captures this.
- **Large but not additional.** Water filters given to households that already had safe piped water show big volumes but almost no effect. The additionality question removes it.
- **Large but unproven.** A claim built on a model with no observed data (rung 1) is paid nothing until data arrive, however large it is.
- **Volume against severity.** Litres of water never compete with DALYs or tonnes of CO₂, because each outcome has its own pot.

### Outcome pots

The annual pool is split into five pots that match the *Primary impact* dimension: Climate (greenhouse gases), Air pollution and health, Water, Land and biodiversity, and Waste. Funders set the share of each pot. Inside a pot, everyone is paid in the same unit and in proportion. A price cap per unit, with unspent money rolled into the next round, stops a pot with few applicants from paying out too much per unit.

Pots run only in the back end. Applicants never choose a pot or see pot sizes: the system routes each claim from its answers to A3.1 and A3.2, and only reviewers see the pot, in the Fund console. Applicants see their verified impact and their reward. Pot shares and prices per unit appear in the Fund's round report, not in the application.

## Part E: Learning from verified claims

Every verified claim becomes a benchmark for the next round. Benchmarks start from the 151 research papers and shift towards the Fund's own verified results as they build up.

*Chart (learning loop · 6 steps, once per round): see Doc1_Questions_and_Scoring_Approach.pdf for the drawn chart.*

The loop turns once per round. Weights never change mid-round, so everyone in a round is scored by the same rules.

### Peer groups

Each claim is compared with others that share its taxonomy profile: the same **domain**, **impact mechanism** and **deployment unit**. For example, "Household energy end-use · Efficiency · Household" holds improved cookstoves, "Water, sanitation and waste · Capture and treatment · Household" holds household water filters, and "Agriculture and land · Substitution · Community" holds shared solar irrigation pumps. Small peer groups borrow from the wider domain until they have enough claims of their own.

### What gets updated

| Item | Starts from | Updated how |
| --- | --- | --- |
| Typical and plausible ranges for each input | The research papers in the peer group | Typical range = middle 80% of verified values, once the group has 10 or more verified claims |
| Usage and compliance defaults | The papers (for example 49% stove use after three years in Senegal, or 91% of biogas plants still working in Pakistan) | Average of verified usage in the peer group |
| Evidence-band reductions per rung | The ladder (−12, −10, −10, −8, −5 points) | Set to how far verified results fell short of claims at each rung |
| Additionality defaults | A domain default | Verified market and price data by country |
| Persistence buffer | A starting buffer for reversible gains | Observed reversal rates in later rounds |
| AI precedents | Empty | Every verifier correction, as now in the prototype |

While data are scarce, each estimate blends the research figure with the Fund's verified figure, weighted by how many cases stand behind each. Here k is the number of comparable papers and n the number of verified claims:

```latex
\text{Estimate} = \frac{k \times \text{research value} + n \times \text{verified average}}{k + n}
```

With few verified claims, the research dominates. After a few rounds, the Fund's own results do.

### Rules for changing weights

- Changes are proposed after each round closes, never during it.
- The professors and Fund governance approve them, and each set gets a version number.
- They apply to the next round only, so no one's past reward changes.
- The version used is recorded on each ledger block.

### A common currency, grown from the pots

Each pot clears at its own price per unit: pot size ÷ total payable units in that pot. Those prices show how funders are, in effect, valuing one outcome against another.

For illustration, suppose a $600,000 climate pot pays out on 30,000 tCO₂e ($20 a tonne) and a $200,000 health pot on 1,000 DALYs ($200 each). Funders are then treating 1 DALY as worth about 10 tonnes of CO₂.

After two or three rounds, these revealed prices are compared with published valuations, such as social cost of carbon estimates and values per DALY. Once the professors agree a set of conversion rates, they become the common currency (solution 2). That allows one ranking across all domains, and later merging the pots into a single pool if funders want to.

## Worked examples across the six domains

The same ten questions, one cluster's questions and the same equation score very different technologies. The table runs one sample company from each domain through it, in the order of how many research papers each domain has. Additionality figures are illustrative until the research team sets them.

| Domain | Technology (sample company) | In use | Effect before adjustments | Additionality | Evidence | Payable, by pot |
| --- | --- | --- | --- | --- | --- | --- |
| Water, sanitation and waste | Household water filters (ClearFlow, Rwanda) | 5,280 of 8,000 households (66%) | 34,690 m³ safe water; 1,616 tCO₂e; 42.2 DALYs | 1.0 | Rung 4, ±18% | Water 28,445 m³; Climate 1,325 tCO₂e; Health 34.6 DALYs |
| Household energy end-use | Improved cookstoves (Sahel Jambar, Senegal) | 2,940 of 6,000 stoves (49%) | 3,606 tCO₂e; 11.8 DALYs | 0.9 | Rung 5, ±10% | Climate 2,921 tCO₂e; Health 9.5 DALYs |
| Agriculture and land | Shared solar irrigation pumps (SolarRiver, Bangladesh) | 837 of 900 pumps (93%) | 2,019 tCO₂e from diesel no longer burned | 0.9 | Rung 4, ±13% | Climate 1,581 tCO₂e |
| Transport and industry | Electric motorcycle taxis (Boda Volt, Uganda) | 1,275 of 1,500 bikes (85%) | 2,302 tCO₂e (distance capped at 30,000 km a year); 1.3 DALYs | 0.95 | Rung 4, ±18% | Climate 1,793 tCO₂e; Health 1.0 DALY |
| Electricity supply | Solar home systems (Lumen, Tanzania) | 4,500 of 5,000 systems (90%) | 510 tCO₂e from kerosene lamps replaced; 9.0 DALYs | 0.8 | Rung 4, ±18% | Climate 335 tCO₂e; Health 5.9 DALYs |
| Cross-cutting or other | Solar cold rooms (FrostHub, Nigeria) | 84 of 120 cold rooms (70% of capacity used) | 1,512 t of food loss avoided; 338 tCO₂e from diesel cooling replaced | 1.0 | Rung 4, ±18% | Waste 1,240 t; Climate 277 tCO₂e |

What this shows:

- **Size is not effect.** Lumen runs 5,000 systems and SolarRiver 900 pumps, but each pump replaces about 2.4 tCO₂e of diesel a year against about 0.11 t per solar system. The smaller fleet earns about 4.7 times the payable climate units.
- **Different units never compete head to head.** ClearFlow's 34,690 m³ and FrostHub's 1,512 t are paid from the water and waste pots, so a large volume of water cannot crowd out tonnes of CO₂e. How much each pot gets is set in the back end (Part D).
- **Outputs feed the equation; outcomes are paid.** Lumen's 675 MWh of clean electricity and Boda Volt's kilometres are inputs. Only tCO₂e, DALYs, m³ and tonnes of waste are paid.
- **Weaker evidence costs money.** Sahel Jambar (rung 5) keeps 90% of its effect, SolarRiver 87%, and the four claims at ±18% keep 82%. A claim below rung 2, like the Kilima sample at rung 1, is not paid until it brings observed data.
- **Use, not sales.** Every row is paid on units in use, from 49% of stoves to 93% of pumps.

### One claim step by step: household water filters

ClearFlow sells filters to households in Rwanda that draw water from unprotected springs and boil it over firewood. Its answers to the ten questions and the B1 cluster questions fill these fields.

| Field | Answer | Source |
| --- | --- | --- |
| A1.1 Domain | Water, sanitation and waste | Applicant |
| A2.1 Units | 8,000 household filters | Sales register |
| A2.2 Share in use | 66% | Unannounced spot checks. The company survey said 85%; the lower, observed figure is used |
| A2.3 Baseline | Untreated spring water, boiled with 0.8 kg of firewood a day per household | Baseline survey |
| A2.4 Reduction | 18 L of treated water per household a day; 96% less contamination; boiling stops | Lab tests and household visits |
| A2.5 Local harm factor | 60% of wood not regrown; 1.747 tCO₂ per tonne burned; 0.008 DALYs per filter in use | Fund defaults |
| A2.6 Years | Claim period only (one year) | Applicant |
| A2.7 Additionality | No other programme hands out filters in the area (0%) | Illustrative |
| A3.1 / A3.2 | Water; also greenhouse gases and health | Applicant |
| A4 | Primary empirical · direct measurement · randomised comparison | Study design |
| A5 | Repeated manual checks · company's own staff · risks discussed only · grants | Study design |

1. **Units in use:** 8,000 × 66% = 5,280 households.
2. **Effect before adjustments:** water 5,280 × 18 L × 365 days = 34,690 m³. Firewood no longer burned 5,280 × 0.8 kg × 365 = 1,542 t, × 60% × 1.747 = 1,616 tCO₂e. Health 5,280 × 0.008 = 42.2 DALYs.
3. **Evidence:** observed use, a comparison group and regular checks are met, but the checks are done by the company's own staff, so it stops at rung 4. Band = 50 − 12 − 10 − 10 = ±18%.
4. **Payable:** each effect × 1.0 additionality × (1 − 0.18) = 28,445 m³ to the water pot, 1,325 tCO₂e to the climate pot and 34.6 DALYs to the health pot. ClearFlow sees one statement; the routing to pots happens in the back end.

If ClearFlow paid for an independent verifier next round, it would reach rung 5 and its band would fall to ±10%, raising every payable figure by about 10% (0.90 ÷ 0.82). The real Rwanda filter trial (Rosa et al., 2014) shows why this matters: its data came from the implementer that funded it, so it would also stop at rung 4.

## Decisions needed from the professors

Six choices set the starting values. Everything else in this document can be built now.

1. **Pot shares** for the first round: how much of the pool goes to climate, health, water, land and waste.
2. **Price cap** per unit in each pot, and whether unspent money rolls forward.
3. **Starting defaults** for additionality and for the persistence buffer on reversible gains.
4. **Country harm factors:** which published sources to use, and who keeps them up to date.
5. **Affordability and vulnerable households:** recorded only, or given a weight.
6. **The coded dataset:** access to the per-paper codes and headline figures behind the 151 papers, needed to build the peer-group benchmarks.
