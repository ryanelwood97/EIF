# EIF Applicant Portal: BAN671 prototype

A working prototype of the Ecological Impact Fund (EIF) accounting and application system, built by the BAN671 prototype team.

- A green-technology company answers ten common questions and 8 or 9 questions for its technology cluster.
- It sees its impact in numbers, with an indicative reward.
- The fund team closes a round by outcome pot and gets double-entry journal entries.

All companies and figures are simulated. Factors marked illustrative are placeholders until the research team sets them.

## Live site

The working site is the GitHub Pages link in the **About** box at the top right of this page. Open it in any browser; nothing needs installing.

Try this:

1. **Home**: read the sample impact statement, then open **See a finished example**.
2. **Apply**: choose a company under *Fill with a sample* (Rawi BioEnergy and Boda Volt are the two case studies), click **Load**, and step through the six steps.
3. **Fund ledger**: see the round closed by pot, the rewards by applicant and cluster, all 17 journal entries and the trial balance. Click **Export ledger to Excel**.
4. **How scoring works**: the method and every default factor.

## Documents

Each document is here as Markdown (readable on GitHub) and as a PDF (which keeps the charts).

| Document | What it covers |
|---|---|
| [Doc 1: Questions and scoring approach](Doc1_Questions_and_Scoring_Approach.md) ([PDF](Doc1_Questions_and_Scoring_Approach.pdf)) | The ten common questions, the six cluster question sets, the scoring equation, back-end pots and the learning loop |
| [Doc 2: Case study, Rawi BioEnergy](Doc2_Case_Study_Rawi_BioEnergy.md) ([PDF](Doc2_Case_Study_Rawi_BioEnergy.pdf)) | One simulated biogas company taken through every question and check, with a two-person presentation script |
| [Doc 3: Round close, two cases, pots and journal entries](Doc3_Round_Close_Two_Cases_and_Journal_Entries.md) ([PDF](Doc3_Round_Close_Two_Cases_and_Journal_Entries.pdf)) | Rawi (biogas) against Boda Volt (electric motorcycles), how weights change rewards, the back-end pot assessment, journal entries by cluster, and five ways the website can strengthen EIF accounting |
| [Doc 4: System overview and presentation transcript](Doc4_Overview_and_Presentation_Transcript.md) ([PDF](Doc4_Overview_and_Presentation_Transcript.pdf)) | A high-level overview of the clusters and pots, plus a six-minute presentation script |

## How it works

**The applicant's six steps:**

1. Start (eligibility).
2. Your technology: Q1 suggests one of six clusters.
3. Your numbers: Q3 plus the cluster questions, each marked metered, sampled or estimated.
4. How you know: Q4–Q9 plus evidence files.
5. Business: Q10.
6. Review and submit: confirm the fields the AI filled from the answers.

**Scoring:**

- **Effect.** Units in use × change × local harm factor, for climate (tCO₂e), health (DALYs), water (m³), land (ha) and waste (harm-weighted t).
- **Checks.** Greenhouse gases are recalculated from fuel and energy answers, and the lower of the applicant's figure and the fund's figure is used. Physical limits and research ranges are tested.
- **Evidence ladder.** Six tests from the research team's review of 151 studies set a band from ±50% down to ±5%. Nothing is paid below rung 2.
- **Payable.** Effect × additionality × (1 − band).
- **Back-end pots.** Each outcome is paid from its own pot. Price = pot budget ÷ payable units, capped at 1.25× last round's price. Unspent money rolls over. Applicants see only one indicative range.

**Fund ledger.** Rewards are recognized at round close, and 10% is held back until the next verification. Every journal line is tagged by cluster, pot and applicant.

The accounts are:
- 1100 unallocated pool
- 1110–1150 one restricted-cash account per pot
- 1190 rollover reserve
- 2100 rewards payable
- 2150 retention payable
- 4000 contributions
- 5110–5150 reward expense per pot

## Files

All site files sit in this one folder, so the site works on GitHub Pages as uploaded.

| File | What it holds |
|---|---|
| `index.html` | The page that loads everything |
| `config.js` | Fund settings: emission factors, country defaults, health and harm weights, evidence ladder, pots, price cap, retention |
| `common-questions.js` | The ten common questions and the taxonomy fields the AI fills |
| `water.js`, `household-energy.js`, `agriculture.js`, `transport.js`, `electricity.js`, `cross-cutting.js` | One file per cluster: its questions, research ranges and examples |
| `samples.js` | Eight simulated companies, including the two case studies |
| `engine.js` | Scoring |
| `ledger.js` | Round close: pot prices, caps, rollover, rewards and journal entries |
| `ai.js` | The keyword reader that fills taxonomy fields (plus an optional Claude call that only works inside Claude) |
| `apply.js`, `impact.js`, `fund.js`, `app.js` | The Apply form, the impact statement, the Fund ledger page and the page shell |
| `store.js` | Saves applications in the visitor's browser |
| `excel.js`, `xlsx.full.min.js` | Excel export (SheetJS) |
| `sha256.js` | File fingerprints for evidence |
| `app.css`, `pages.css` | Styles |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Notes

- On GitHub Pages, applications are saved in each visitor's own browser. Use **Applications → Export all to Excel** to collect them.
- To change a factor, weight, pot share or price cap, edit `config.js`.
- To add a question, edit that cluster's file; no other code changes are needed.
