# EIF Round Close: Two Cases, Back-End Pots and Journal Entries

Dec 10, 2026 · @Ryan Sood Harrison

## Summary

Two simulated applicants from different clusters answer the same questions, compete in the same back-end pots, and end up with very different rewards. **Boda Volt** (electric motorcycles, Uganda) avoids more CO₂ than **Rawi BioEnergy** (biogas, Pakistan): 1,793 against 1,634 tCO₂e paid. Yet Rawi earns **$81,511** at round close and Boda **$46,440**.

The gap comes from what each technology changes and how it is weighted, not from who reports bigger numbers.

- **Questions.** Both answer the same ten common questions. Each then answers its own cluster's questions, in its own units: Rawi in tonnes of fuel and manure, Boda in kilometres, litres and kWh.
- **Weights.** A tonne of used batteries counts 10 times a tonne of manure (2.0 against 0.2). Rawi's stronger evidence keeps 90% of its effect against Boda's 82%.
- **Pots.** Both draw on the Climate and Waste pots. Rawi also reaches the Health pot through cleaner kitchens. Within a pot that is not capped, one applicant's gain is another's loss.
- **Books.** The round is journalized in double entry: 17 entries, every line tagged by cluster, pot and applicant, with a balanced trial balance.

The round is a simulation: a $500,000 pool, eight sample applicants, prices capped at 1.25× last round's and 10% of each reward held back until the next verification. The [EIF Applicant Portal](README.md#live-site) reproduces every figure here on its Fund ledger page.

## Quick explainer: how the two cases are scored

A two-minute overview for one speaker, written for someone deciding how to implement the system.

|  | Rawi BioEnergy (B1, biogas) | Boda Volt (B4, electric motorcycles) |
| --- | --- | --- |
| Effect the fund calculates | 2,018 tCO₂e; 10.1 DALYs; 2,840 t waste | 2,302 tCO₂e; 0.6 DALYs; 24 t waste |
| Evidence and additionality | Rung 5 (±10%) × 0.9: keeps 81% | Rung 4 (±18%) × 0.95: keeps 78% |
| Units paid | 1,634 tCO₂e; 8.2 DALYs; 2,300 t | 1,793 tCO₂e; 0.4 DALYs; 18.7 t |
| Reward at round close | $81,511 | $46,440 |

“Here's how the fund scores an applicant, using our two test cases.

Every company answers the same ten questions, then eight or nine for its cluster. Rawi builds biogas digesters, so it answers the water and waste questions. Boda Volt leases electric motorcycles, so it answers the transport questions. The units differ, but both give the same basics: units in use, what changed, greenhouse gases, and how long it lasts.

Scoring takes five steps. First, outcomes: units in use, times the change, times a harm factor. Rawi replaced 2,310 tonnes of firewood, which is 2,018 tonnes of CO₂. Boda replaced about a million litres of petrol, which is 2,302 tonnes after subtracting the electricity used for charging.

Second, checks. We recalculate CO₂ ourselves and pay on the lower of their figure and ours. Rawi claimed 4,950 tonnes; we pay on 2,018.

Third, evidence. Better data means a smaller discount. Rawi has gas meters and a university study, so it loses 10%. Boda's data comes from its own staff, so it loses 18%.

Fourth, additionality: what would have happened anyway. Rawi keeps 90%, Boda 95%.

Fifth, the pots. Each outcome is paid from its own budget: climate, health, water, land and waste. A pot's price per unit is its budget divided by everything claimed from it, up to a cap.

The result: Boda avoids more CO₂, but Rawi earns more, $81,511 against $46,440. Rawi is also paid for cleaner kitchens and for manure kept out of open heaps, from the health and waste pots.

To implement this, you need three things: the research team's real factors and weights, the pot budgets and caps for each round, and reviewers who spot-check a sample before money moves. The questions, the scoring and the journal entries are already built into the portal.”

## The two applicants

Rawi and Boda were chosen because they sit in different clusters but overlap in two pots, so the comparison isolates what the clusters, weights and pots do. Both companies and all their figures are simulated.

|  | Rawi BioEnergy | Boda Volt |
| --- | --- | --- |
| Cluster | B1 Water, sanitation and waste | B4 Transport and industry |
| Technology | Fixed-dome biogas digesters for farm families | Electric motorcycle taxis with 14 battery-swap stations |
| Where | Four districts of Punjab, Pakistan, since 2019 | Kampala and Wakiso, Uganda, since 2021 |
| Installed / in use | 3,200 / 2,880 (90%) | 1,500 / 1,275 (85%) |
| What it replaces | Firewood and dung cakes for cooking | Petrol in motorcycle taxis |
| Revenue / net profit | $412,000 / −$38,000 | $880,000 / −$95,000 |
| Funding | Grant and customer credit | Equity |
| Data it keeps | Yearly visit to every digester; gas meters on 400; university fuel weighing against matched neighbours | GPS on every bike; metered kWh at every swap station; quarterly fuel survey of 200 matched petrol riders |
| Who collects it | A university research partner | Boda's own data team |

The full Rawi application is in the [Rawi BioEnergy case study](Doc2_Case_Study_Rawi_BioEnergy.md). Both load as samples in the portal.

## How each applies the same questions

The two companies answer the same ten common questions. Their cluster questions then ask for the same four things in each technology's own units: units in use, the main outcome, greenhouse gases with a method, and durability.

| What is asked | Rawi BioEnergy (B1) | Boda Volt (B4) |
| --- | --- | --- |
| Q1 What it does | Digesters replace firewood and dung cakes for cooking | Leased electric motorcycles replace petrol taxis |
| Units in use | B1.1: 2,880 digesters (metered) | B4.1: 1,275 bikes active every month (metered by GPS) |
| Activity | Covered by the fuel answer | B4.2: 38.25 million km (metered) |
| Fuel replaced | B1.5: 2,310 t firewood and 1,680 t dung cakes (sampled) | B4.3: 1,071,000 L petrol (estimated) |
| Energy the technology uses | None | B4.4: 1,721,250 kWh of grid charging (metered), subtracted from the saving |
| Own greenhouse gas figure | B1.7: 4,950 tCO₂e | B4.5: 2,500 tCO₂e |
| Health | B1.8: 20,160 people in cleaner kitchens (estimated) | B4.6: 1,150 kg of fine particles avoided (estimated) |
| Waste | B1.4: 14,200 t of manure kept out of heaps (sampled) | B4.7: 12 t of batteries recycled (sampled) |
| Durability | B1.9: 91% of older digesters still work (metered) | B4.8: 6-year life; 60% of used batteries collected (sampled) |
| Q6 How it is measured | Gas meters and a university fuel-weighing study against matched neighbours | GPS, kWh meters and a quarterly survey of 200 matched petrol riders |
| Q7 Without you | A few would have switched (0.9) | Very few would have switched (0.95) |
| Q9 What could inflate the numbers | Wood still burned alongside biogas; discussed, not corrected | Spare petrol bikes and personal trips; discussed, not measured |

### What the checks found

- **Rawi's own figure is too high.** It claims 4,950 tCO₂e; the fund calculates 2,018 tCO₂e from the firewood replaced and pays on that.
- **Boda's own figure is close.** It claims 2,500 tCO₂e. The fund calculates 2,302 tCO₂e: 1,071,000 L of petrol × 2.31 kg, less 1,721,250 kWh × Uganda's grid factor of 0.1 kg. That is within 10%, so the fund's figure is used without a flag.
- **Physical limits hold.** Rawi's biogas could cook 6,615 t of firewood, more than the 3,318 t it claims to replace. Boda's petrol works out at 2.8 L per 100 km, a believable rate.
- **Both shares in use are believable.** Rawi's 90% sits inside B1's research range of 50–95%; Boda's 85% sits inside B4's 70–95%.
- **Boda's biggest number is an estimate.** Petrol replaced is worked out from distance, not measured. Five of Boda's seven numbers are still metered or sampled, so it keeps observed data.

## How the weights change the result

Three weights turn each effect into payable units: a harm weight per outcome, additionality, and the evidence band. Rawi keeps 81% of its effect and Boda 78%. The harm weights do far more.

|  | Rawi BioEnergy | Boda Volt |
| --- | --- | --- |
| Evidence | Rung 5: university data, band ±10% | Rung 4: own staff, band ±18% |
| Additionality | 0.9 | 0.95 |
| Share of effect paid | 0.9 × 0.90 = 0.81 | 0.95 × 0.82 = 0.78 |
| Climate | 2,018 → 1,634 tCO₂e | 2,302 → 1,793 tCO₂e |
| Health | 10.1 → 8.2 DALYs | 0.6 → 0.4 DALYs |
| Waste | 14,200 t manure × 0.2 = 2,840 → 2,300 t | 12 t batteries × 2.0 = 24 → 18.7 t |

Per tonne actually handled, Rawi earns about $1.95 from the Waste pot and Boda about $18.80. Batteries are ten times as harmful per tonne as manure, so they are paid ten times as much. Rawi still earns more in total, because it handles over a thousand times the tonnage.

### Sensitivities at round close

Each row changes one setting and closes the round again with all eight applicants.

| Change | Rawi | Boda | What else moves |
| --- | --- | --- | --- |
| None (base) | $81,511 | $46,440 | – |
| Manure weight 0.2 → 0.5 | $87,756 (+$6,245) | $46,325 (−$115) | The waste price falls from $12.07 to $5.91; FrostHub loses $6,103 |
| Battery weight 2.0 → 1.0 | $81,608 (+$97) | $46,327 (−$113) | Almost nothing: Boda's battery tonnage is small |
| Boda adds an independent verifier (rung 5, ±10%) | $80,772 (−$739) | $50,096 (+$3,656) | The climate price falls from $25.40 to $24.95 for everyone |
| Rawi corrects for stacking (rung 6, ±5%) | $84,553 (+$3,042) | $46,014 (−$426) | The climate price falls to $25.17 |

Two rules follow. In a pot that is not capped, a weight or a better rung moves money between applicants; the pot's total does not change. And an applicant's gain at fixed prices overstates its gain at round close. The Rawi case study shows +$4,300 for rung 6 at last round's prices, but only +$3,042 once the Climate pot reprices.

## Back-end pot assessment

At round close each pot sets one price: its budget divided by all payable units claimed from it, capped at 1.25× last round's price. With eight applicants, the Climate and Waste pots are fully spent, Health and Water hit their caps, and nobody claims from Land. $98,440 (20% of the pool) rolls over.

| Pot | Budget | Units claimed | Price if fully spent | Cap | Price set | Paid | Rolled over |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Climate | $250,000 | 9,844 tCO₂e | $25.40 | $30.00 | $25.40 | $250,000 | $0 |
| Health | $100,000 | 64.9 DALYs | $1,541 | $1,500 | $1,500 (capped) | $97,337 | $2,663 |
| Water | $60,000 | 28,446 m³ | $2.11 | $0.50 | $0.50 (capped) | $14,223 | $45,777 |
| Land | $50,000 | None | – | $56.25 | – | $0 | $50,000 |
| Waste | $40,000 | 3,315 t | $12.07 | $15.00 | $12.07 | $40,000 | $0 |
| Total | $500,000 |  |  |  |  | $401,560 | $98,440 |

### Rawi and Boda in the shared pots

| Pot | Rawi: units (share of pot) | Rawi reward | Boda: units (share of pot) | Boda reward |
| --- | --- | --- | --- | --- |
| Climate | 1,634 tCO₂e (16.6%) | $41,509 | 1,793 tCO₂e (18.2%) | $45,542 |
| Health | 8.2 DALYs | $12,247 | 0.4 DALYs | $672 |
| Waste | 2,300 t (69.4%) | $27,755 | 18.7 t (0.6%) | $226 |
| Total |  | $81,511 |  | $46,440 |

Boda wins the larger share of the Climate pot. Rawi earns more overall because two other pots pay for its kitchens and its manure. Both totals fall inside the indicative ranges the applicants saw: $57,500–$95,800 for Rawi and $32,800–$54,700 for Boda.

*Chart (EIF Applicant Portal, Fund ledger: sample round of eight simulated applicants): see Doc3_Round_Close_Two_Cases_and_Journal_Entries.pdf for the drawn chart.*

The Water cap pays ClearFlow $0.50 a cubic metre rather than $2.11, which keeps one applicant from taking most of a thinly claimed pot. The $50,000 Land budget is the clearest sign that the pot shares need to follow the clusters that actually apply.

## Journalizing the clusters

The round takes 17 journal entries, and every line carries three tags: cluster, pot and applicant. The pots are kept as separate restricted-cash accounts, so each pot's budget, spending and rollover can be read straight from the ledger.

### Chart of accounts

| Account | Name | Type |
| --- | --- | --- |
| 1100 | Restricted cash: unallocated reward pool | Asset |
| 1110–1150 | Restricted cash: Climate, Health, Water, Land and Waste pots | Asset |
| 1190 | Restricted cash: rollover reserve | Asset |
| 2100 | Impact rewards payable | Liability |
| 2150 | Retention payable, held to the next verification | Liability |
| 4000 | Contributions restricted to impact rewards | Revenue |
| 5110–5150 | Impact reward expense: Climate, Health, Water, Land and Waste | Expense |

### The round's entries

| Entry | Date | What it records | Debit | Credit |
| --- | --- | --- | --- | --- |
| JE-01 | Jan 15, 2026 | Contributions received | 1100 Unallocated pool $500,000 | 4000 Contributions $500,000 |
| JE-02 | Jan 15, 2026 | Designate the pool to the pots | 1110 Climate $250,000; 1120 Health $100,000; 1130 Water $60,000; 1140 Land $50,000; 1150 Waste $40,000 | 1100 Unallocated pool $500,000 |
| JE-03 | Dec 31, 2026 | Accrue Rawi's reward (B1) | 5110 Climate $41,509; 5120 Health $12,247; 5150 Waste $27,755 | 2100 Payable $73,360; 2150 Retention $8,151 |
| JE-07 | Dec 31, 2026 | Accrue Boda's reward (B4) | 5110 Climate $45,542; 5120 Health $672; 5150 Waste $226 | 2100 Payable $41,796; 2150 Retention $4,644 |
| JE-04 to JE-09 | Dec 31, 2026 | The other five paid applicants, same pattern | Expense by pot | Payable and retention |
| JE-10 | Dec 31, 2026 | Roll unspent money into the reserve | 1190 Rollover reserve $98,440 | 1120 Health $2,663; 1130 Water $45,777; 1140 Land $50,000 |
| JE-11 | Jan 31, 2027 | Pay Rawi, less 10% retention | 2100 Payable $73,360 | 1110 Climate $37,358; 1120 Health $11,022; 1150 Waste $24,980 |
| JE-15 | Jan 31, 2027 | Pay Boda, less 10% retention | 2100 Payable $41,796 | 1110 Climate $40,988; 1120 Health $605; 1150 Waste $203 |
| JE-12 to JE-17 | Jan 31, 2027 | Pay the other five applicants | 2100 Payable | Cash in each pot |

Kilima Clean Cook gets no entry. It stopped at rung 1, so no reward is owed and no liability is recognized.

### Rewards by cluster

| Cluster | Applicants paid | Climate | Health | Water | Waste | Total |
| --- | --- | --- | --- | --- | --- | --- |
| B1 Water, sanitation and waste | 2 | $75,170 | $78,360 | $14,223 | $27,755 | $195,508 |
| B2 Household energy end-use | 1 of 2 | $74,178 | $10,002 | – | – | $84,180 |
| B3 Agriculture and land | 1 | $40,147 | – | – | – | $40,147 |
| B4 Transport and industry | 1 | $45,542 | $672 | – | $226 | $46,440 |
| B5 Electricity supply | 1 | $7,971 | $8,303 | – | $52 | $16,326 |
| B6 Cross-cutting or other | 1 | $6,992 | – | – | $11,967 | $18,959 |
| Total | 7 | $250,000 | $97,337 | $14,223 | $40,000 | $401,560 |

### Trial balance after the round

| Account | Debit | Credit |
| --- | --- | --- |
| 1110–1150 Cash left in the pots | $40,157 |  |
| 1190 Rollover reserve | $98,440 |  |
| 2150 Retention payable |  | $40,157 |
| 4000 Contributions |  | $500,000 |
| 5110 Climate expense | $250,000 |  |
| 5120 Health expense | $97,337 |  |
| 5130 Water expense | $14,223 |  |
| 5150 Waste expense | $40,000 |  |
| Total | $540,157 | $540,157 |

The cash left in the pots ($40,157) equals the retention owed, so every dollar of the pool is either paid, held for an applicant, or in the rollover reserve.

### Policies these entries assume

- **Recognition.** A reward becomes an expense and a liability at round close, when verification is done and the pot price is set. During the round, the indicative range is disclosed, not booked.
- **Retention.** 10% of each reward stays in 2150 until the next verification. A failed spot check reverses it: debit 2150, credit the expense for that pot.
- **Rollover.** Unspent pot money moves to 1190 and is designated again at the next round's opening.

## Five ways the website can strengthen EIF accounting

Each of the five below builds on something the portal already does, so the team can deliver them step by step on the current prototype.

### 1. Journal entries generated at round close

The website turns verified impact straight into double-entry journals, so nobody rekeys rewards and every line traces back to an application. **Today:** the new Fund ledger page closes the sample round and shows the 17 entries and trial balance above.

1. Agree the chart of accounts above with Prof. Thomas, including how restricted contributions are presented.
2. Close each round on the Fund ledger page and export the Journal and Trial balance sheets to Excel.
3. Map the account numbers to the import format of the fund's accounting package.
4. Reconnect v5's Power Automate webhook so closed rounds post to the team's Excel back end.
5. Test each release: debits equal credits, and pot cash plus reserve plus retention equals the pool.

### 2. Pot sub-ledgers with budget-to-actual reporting

Each pot reports like a fund: budget, committed, accrued, paid, retained and rolled over, plus cost per unit by cluster ($ per tCO₂e, $ per DALY). **Today:** the round-close table shows budget, price, cap, paid and rollover per pot.

1. Add a committed column that sums the indicative rewards of submissions not yet verified.
2. Flag a pot when committed units would push its price past the cap.
3. Report cost per unit by cluster each quarter.
4. Feed unspent pots into the learning loop. The $50,000 Land budget with no claims is the first case.

### 3. Interim accruals with a true-up at close

During a round, the website estimates what the fund will owe, so interim statements can show or disclose it, and the close posts only the difference. **Today:** every submission stores an indicative reward. Rawi's midpoint was $76,628 against $81,511 at close (+6.4%); Boda's was $43,798 against $46,440 (+6.0%).

1. Decide with Prof. Thomas whether estimates are booked as accruals or disclosed only.
2. Save the estimate and the price set used at submission with each application.
3. Produce a monthly estimated-liability report by pot and cluster.
4. Post a true-up entry at close for the difference between estimate and actual.
5. Track estimate accuracy by cluster as a learning-loop input.

### 4. Payments tied to verification: retention, clawback and double counting

Money follows evidence: part of each reward waits for the next verification, failed spot checks reverse it, and the same impact cannot be paid twice. **Today:** the ledger holds back 10% in account 2150, and the engine deducts carbon credits reported in Q10.

1. Add a reviewer spot-check form whose result posts the release or the reversal entry automatically.
2. Ask for unit serial numbers on the Evidence step and check them against every other application.
3. Pick a random 5% audit sample plus every claim with a warning, as v5 did.
4. Report retention by age, so unreleased amounts are followed up.

### 5. A tamper-evident audit trail with separated duties

Auditors can prove that no submission, review or entry changed after the fact, and that no one person both approved and paid a reward. **Today:** evidence files carry SHA-256 fingerprints; v5 already chained its ledger with hashes and had a tamper test.

1. Bring v5's hash chain into the v6 ledger, covering submissions, review decisions and journal entries.
2. Stamp every entry with the version of the factors and weights used in that round.
3. Require two different people (reviewer and approver) before a round can close.
4. Export an audit file: entries, hashes, evidence fingerprints and approvals.
5. Keep the tamper test in the demo to show a changed entry being caught.
