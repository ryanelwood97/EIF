# EIF Applicant System: Overview and Presentation Transcript

Dec 9, 2026 · @Ryan Sood Harrison

## At a glance

The EIF applicant system turns a green-technology company's answers into impact in numbers, scored the same way for every technology. A company answers ten common questions and 8 or 9 questions for its cluster, and marks how each number was measured. It then sees its impact in tonnes of CO₂e, healthy years of life, cubic metres of water, hectares and tonnes of waste, with one indicative reward.

Three ideas hold it together:

- **Broad questions, one equation.** Every claim runs through Effect = units in use × change × local harm factor, then additionality and an evidence discount.
- **Clusters set the questions, not the method.** Six clusters from the research team's review of 151 studies ask in each technology's own units, but feed the same fields.
- **Pots stay in the back end.** Each kind of outcome is paid from its own budget, so a big number in one unit never crowds out a smaller but more valuable one in another.

The prototype is the [EIF Applicant Portal](README.md#live-site); the worked example is [Rawi BioEnergy](Doc2_Case_Study_Rawi_BioEnergy.md), a simulated biogas company in Pakistan.

## How it works

The applicant moves through six steps while a live panel shows their impact. Behind them, the engine scores every application in five steps.

### What the applicant does

1. **Start.** Confirms the technology is in use in an EIF Zone country and that any carbon credits will be disclosed.
2. **Your technology.** Describes it in a sentence (Q1). The system suggests a cluster from the words used, and the applicant confirms it.
3. **Your numbers.** Gives units installed (Q3), then the cluster's questions, each a total for the last 12 months. Every number is marked metered, sampled or estimated.
4. **How you know.** Answers Q4–Q9 in their own words: what changed, how it is measured, what would have happened anyway, what could inflate the numbers. Evidence files are attached.
5. **Business.** Revenue, profit, price, funding and any carbon credits sold (Q10).
6. **Review and submit.** Confirms the taxonomy fields the AI filled from their sentences, sees every check a reviewer will make, and submits.

The result is an impact statement: outcomes in their own units, a step-by-step path from units installed to impact paid, the evidence ladder with the next rung's value, and an indicative reward range.

### What the engine does

1. **Outcomes.** Turns cluster answers into climate (tCO₂e), health (DALYs), water (m³), land (ha) and waste (harm-weighted tonnes). Lower-harm material counts for less, so a tonne of manure counts as 0.2 of a tonne of mixed waste.
2. **Checks.** Recalculates greenhouse gases from fuel and energy answers and pays on the lower of the company's figure and its own. Tests physical limits (biogas output, installed capacity, fuel per km) and research ranges for share in use.
3. **Evidence ladder.** Six tests (headline numbers, observed data, comparison group, ongoing monitoring, independent data, risks corrected) set a band from ±50% down to ±5%. Nothing is paid below rung 2.
4. **Payable.** Effect × additionality (Q7) × (1 − band).
5. **Indicative reward.** Payable outcomes × last round's price for each, shown as one range of ±25%.

The AI advises and people decide: an AI reads open answers to fill fields, but the applicant confirms them and reviewers verify a sample on site.

## The six clusters

The clusters are the six technology domains in the research team's review of 151 studies. Each asks 8 or 9 questions in its own units, but every set covers the same four things: units in use, the main outcome, greenhouse gases with the method used, and how long units last.

| Cluster | Studies | Typical technologies | What its questions measure | Outcomes it can reach |
| --- | --- | --- | --- | --- |
| B1 Water, sanitation and waste | 59 | Water filters, toilets, biogas digesters, waste recycling | Water treated, contamination removed, waste treated, fuel no longer burned, biogas produced | Water, health, waste, climate |
| B2 Household energy end-use | 30 | Cookstoves, LPG or electric cooking, efficient appliances | Fuel the product uses, fuel saved, kitchen smoke, people in the home | Climate, health |
| B3 Agriculture and land | 28 | Solar irrigation, agroforestry, restoration | Diesel replaced, irrigation water, land restored, carbon stored, fertiliser | Climate, water, land |
| B4 Transport and industry | 21 | Electric motorcycles and buses, efficient motors, clean heat | Distance or output, fuel replaced, electricity used, exhaust, batteries recycled | Climate, health, waste |
| B5 Electricity supply | 11 | Solar home systems, mini-grids | Electricity delivered, capacity and hours, kerosene or diesel replaced, people served | Climate, health, waste |
| B6 Cross-cutting or other | 2 | Solar cold rooms, monitoring platforms | First asks which outcome matters most, then its amount, energy used and replaced | Any, chosen by the applicant |

The clusters also carry what the research found about evidence. Transport and electricity studies are mostly forecasts, so those clusters insist on logged or metered data. Household energy has the strongest evidence, but few studies track use over time, so its questions ask how many units are still used.

## The back-end pots

The fund splits its yearly budget into five pots, one per kind of outcome, and pays each outcome only from its own pot. Tonnes of CO₂e never compete with cubic metres of water, so a technology cannot win just because its unit produces bigger numbers.

| Pot | Paid in | Prototype share of budget | Last round's price (illustrative) |
| --- | --- | --- | --- |
| Climate | tCO₂e avoided | 50% | $24 per tCO₂e |
| Air pollution and health | Healthy years of life (DALYs) | 20% | $1,200 per DALY |
| Water | m³ of safe or saved water | 12% | $0.40 per m³ |
| Land and biodiversity | Hectares restored or protected | 10% | $45 per ha |
| Waste | Harm-weighted tonnes | 8% | $12 per t |

**How a price is set.** When the round closes, each pot's price per unit = the pot's budget ÷ all verified units paid from it. A cap stops one thin pot paying a windfall, and unspent money rolls over to the next round.

**Why applicants never see them.** The pots are a funding rule, not a question. An applicant reports outcomes; the back end routes each one to its pot. The applicant sees one indicative total, priced at last round's rates, and only the fund team's Excel export shows the pot for each outcome.

**How they learn.** As claims are verified, the fund compares prices across pots and rebalances shares between rounds, never during one. That is how a cluster whose outcomes are priced too high or too low is brought into line.

## How the Rawi BioEnergy case applies

Rawi BioEnergy, a simulated biogas company in Punjab, Pakistan, shows the whole system on one claim. It ends with 1,634 tCO₂e, 8.2 DALYs and 2,300 harm-weighted tonnes paid, worth an indicative $57,500–$95,800.

| System part | What happens to Rawi |
| --- | --- |
| Cluster | Q1 mentions “biogas” and “digester”, so it is routed to B1 Water, sanitation and waste. It marks the two water questions as not applicable. |
| Units in use | 2,880 of 3,200 digesters (90%), from a yearly service visit to every unit; inside the research range of 50–95% |
| Climate check | Rawi claims 4,950 tCO₂e; the fund calculates 2,018 tCO₂e from 2,310 t of firewood replaced and uses the lower figure |
| Physical check | 1,890,000 m³ of biogas could cook 6,615 t of firewood, more than the 3,318 t Rawi says it replaced |
| Harm weight | 14,200 t of manure counts as 2,840 t of waste |
| Evidence ladder | Gas meters, a university fuel-weighing study with matched neighbours, and continuous monitoring: rung 5, band ±10% |
| Payable | Each outcome × 0.9 additionality × 0.9 = 0.81 of its effect |
| Pots (back end) | Climate $39,200, waste $27,600, health $9,800: $76,600 at last round's prices. Rawi sees only the range. |
| Next step | Correcting for wood still burned alongside biogas would reach rung 6, worth about $4,300 more a round |

The case also shows why the pots matter: Rawi's 14,200 t of manure is a much bigger number than its 2,018 t of CO₂e, but it is weighted and paid from a separate pot, so it cannot dominate the reward.

## Presentation transcript

About six minutes, in five parts. Each part names what to show on screen; split the parts between speakers as you like.

### 1. The problem (about 1 minute)

*On screen: the portal's home page.*

“The Ecological Impact Fund pays innovators for the impact their green technologies actually achieve in lower-income countries. That raises a hard question: how do you compare a cookstove with a solar pump, or a water filter with an electric motorcycle?

Bigger numbers are not better impact. A water project can report thousands of cubic metres; a pump project a few hundred tonnes of CO₂. If you simply add them up, the biggest unit wins. Our system is built so that doesn't happen.”

### 2. How an application works (about 1.5 minutes)

*On screen: the Apply page, with the live impact panel.*

“Every applicant answers the same ten broad questions: what the technology does, where, how many are in use, how they know, and what would have happened without them.

Their first answer places them in one of six clusters. These come from our research team's review of 151 studies: water and waste, household energy, agriculture and land, transport and industry, electricity, and cross-cutting. Each cluster then asks eight or nine questions in its own units, such as litres of diesel replaced, cubic metres of water treated or tonnes of waste kept out.

For every number, the applicant says whether it was metered, sampled or estimated. And as they type, this panel shows their impact taking shape.”

### 3. How the score is built (about 1.5 minutes)

*On screen: an impact statement, the waterfall from units installed to impact paid.*

“The engine applies one equation to every cluster: units in use, times the change, times a local harm factor. Then it checks the claim. It recalculates greenhouse gases from the fuel replaced and pays on the lower figure. It tests physical limits, such as whether the biogas produced could really replace that much firewood.

Next comes the evidence ladder, six tests from our research. Observed data, a comparison group, ongoing monitoring, independent data, and risks corrected. Each test passed narrows the discount. Nothing is paid without observed data.

Finally, each outcome is paid from its own pot in the back end: climate, health, water, land and waste. Tonnes of CO₂ never compete with cubic metres of water. The applicant just sees one indicative reward.”

### 4. The case: Rawi BioEnergy (about 1.5 minutes)

*On screen: the case study's waterfall chart.*

“Here is a simulated biogas company in Punjab, Pakistan. Rawi has 3,200 digesters installed and 2,880 in use.

Rawi claimed 4,950 tonnes of CO₂ a year. Our engine recalculated 2,018 from the firewood actually replaced, and pays on that. Its 14,200 tonnes of manure counts at a fifth of a tonne each, because manure does less harm than mixed waste. Rawi has gas meters, a university study with matched neighbours, and yearly visits, so it reaches rung five of six.

The result: 1,634 tonnes of CO₂, 8.2 healthy years of life and 2,300 tonnes of waste, worth about $57,500 to $95,800. That's about a fifth of Rawi's revenue, enough to fund a discount for poorer farmers. And the system tells Rawi exactly how to earn more: measure the wood still burned alongside biogas.”

### 5. What comes next (about 30 seconds)

*On screen: the decisions list from the case study.*

“The prototype works end to end, and it is ready for GitHub. What it needs now are real values from the research team: country emission factors, health factors and harm weights. Then a pilot round of verified claims, so the pots and prices can learn from real results. Thank you.”
