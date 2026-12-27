# Project log — IEA energy statistics app (Open Data)

**Date:** 26 December 2026
**Requested by:** Mohamed, via Instinct — one full bilingual analysis-and-simulation app per open-data source, IEA energy statistics as the assigned source.
**Delivered:** `IEA-Energy.html` + source zip + README (AR/EN) + this log + CODE-GUIDE, in a new folder «وكالة الطاقة الدولية — IEA energy statistics» inside the Open Data folder.

## 1. Source check (before building)
- `https://api.iea.org/stats` answered on 26 Dec 2026. Working query shape: `?series=BALANCES&countries=…&flows=…&products=…`, plus `series=INDICATORS`, `series=ELECTRICITYANDHEAT`, `series=CO2`, `series=PRICES`, and `stats/countries` for the country list.
- Coverage matches the brief: energy tables for more than 170 countries and regions; Egypt is covered with full series 1990–2024.
- The free product is **World Energy Balances Highlights** (July 2026 final edition, file dated 14 Oct 2026). 2025 values exist for some countries but are preliminary, so they were excluded to keep one final vintage.
- Fallback not needed. The page itself returned 403 to a plain HTTP client, so the API was used directly rather than the HTML download links.

## 2. Indicator set (82) and countries (22)
Ten request sets, one per series, each fetching all 22 entities at once: balances by flow (TES, TFC, INDPROD, IMPORTS/EXPORTS, MAINELEC), balances by product (all flows), electricity and heat, CO2, indicators (population, GDP), prices.
Countries: Egypt, Saudi Arabia, Morocco, Jordan, Türkiye, South Africa, Algeria, Libya, Tunisia, Israel, UAE, Qatar, Kuwait, Iraq, Sudan, Ethiopia, Kenya, Nigeria, Ghana, plus the IEA's own aggregates World, Africa and Middle East (labelled as aggregates, excluded from rankings).

## 3. Data errors caught while building (reported, not hidden)
1. **Sector consumption read from the wrong request.** The sector flows (TOTIND, TOTTRANS, RESIDENT, …) live in the all-flows balance matrix, not in the TFC-by-product matrix. The first snapshot had every sector empty. Fixed by reading those flows from `products=TOTAL`.
2. **Power-plant fuel input was the net transformation loss.** `MAINELEC × TOTAL` is electricity output minus fuel input (a net figure), which made "input" smaller than output and produced an efficiency above 100%. Fixed by fetching `MAINELEC` by product and summing only the fuels (coal, oil, gas, biomass, nuclear, waste, other), excluding hydro, geothermal, electricity and heat, and excluding TOTPRODS because it duplicates MTOTOIL.
3. **Generation did not reconcile with its own fuels.** The first fuel list omitted `EHOTHER`, which left a constant gap for Morocco and Türkiye (~4.5% and ~1%). Fixed by adding EHOTHER and the other published fuel flows; the check now passes for every country and year within 1%.
4. **CO2 did not reconcile.** The CO2 series has an `OTHER` product; without it Turkish totals were ~2% above the sum of fuels. Fixed by adding it.

## 4. Build
- Single self-contained HTML (~1.1 MB): shell + CSS (the visual language already approved for the WHO pilot) + engine + 53 analyses + snapshot embedded as JSON.
- Bilingual AR/EN with a configurable default language (localStorage) and full RTL; numbers always Western digits.
- Every screen, chart, table, indicator, analysis and control carries a collapsed «شرح مبسط» / Plain explanation.
- Simulation is arithmetic with the formula printed, measured and projected separated in the table, and a reverse calculation for a target.
- CSV export on every screen and for the whole snapshot.
- Built-in self-test (`?selftest=1`) and an audit dump (`?audit=1`) used by the independent check.

## 5. Checks performed
1. **Self-test in headless Chrome:** 0 JS errors; 6 screens × 2 languages; 53 analyses; 258 explanation blocks; 138 controls exercised.
2. **Independent figure check:** 27 figures recomputed by `verify.py` from the raw API responses with separate code, compared against what the page prints in the browser: **27/27 match**, largest difference 0.0009% (rounding in the published components).
3. **Reconciliation checks in the build:** TES = sum of sources, CO2 = sum of fuels, generation = sum of fuels, MTOTOIL = CRNGFEED + TOTPRODS, for every country and year, all within 1%. Zero duplicate (country, flow, product, year) keys in every request — unlike the WHO source, this API returns one row per cell.
4. **Impossible zeros:** no published zero sits between two positive values in any total series; the rule is implemented anyway and reported as zero cases.
5. **Visual check:** 12 screenshots were captured (6 screens × AR/EN) and are in `shots/`. Inspected in detail: the Arabic overview (KPI cards, the four computed sentences, the supply chart, the generation bars, the coverage table), the English simulation screen (measured vs projected, formula lines, projection badges) and a zoomed crop of the generation bars to check RTL geometry. What that showed: RTL layout, card order and table direction are correct; the bar chart keeps its labels outside the bars and its value column clear of the bar ends in RTL; the time axis stays left-to-right by design, matching the line chart; projection rows are labelled and the measured rows show a dash. No structural defect was found, so nothing was changed after inspection — the remaining screens were captured but not inspected pixel by pixel, and that is reported here rather than claimed as done.

## 6. Known limits (stated in the app too)
- Emissions are calculated from fuel quantities with the IPCC method, not measured.
- Population and GDP come from the IEA's own indicators series and are revised with each edition.
- Electricity and heat emissions are counted at the plant, not at the consumer.
- Conversion efficiency covers fuel-burning plants only; hydro, solar and wind are not fuel and are outside its denominator.
- Petrol prices start in 2015 for Egypt and are missing for five of the 22 entities.
- No sub-national detail, no vehicle-type or sub-industry split, no costs.
- Correlations are correlations; no causal claim is made anywhere.

## 7. Files
`IEA-Energy.html`, `README.md`, `LOG.md`, `CODE-GUIDE.md`, `shots/` (12 PNG), `build/` (shell, css, engine, views, ana/*.js, build.py), `build_snapshot.py`, `data/snapshot.json`, `data/raw/*.json`, `data/verification.json`, `verify.py`, and the source zip.

## 8. Next
- Mohamed to open the file and say whether the shape matches the WHO pilot; the same treatment can then run for the remaining sources in the Open Data folder.

---

# Round 2 — upgrade to 102 analyses (26 December 2026, evening)

**Why:** the standard for the whole open-data set was raised after delivery: at least 100 numbered analyses, more simulations, and new analyses that find real things in the data rather than restating one figure.

## What changed
1. **Analyses: 53 → 102**, in 9 sections (the six original ones kept unchanged, three new: concentration and diversity 54–61, cross-border trade 62–69, energy and the economy 70–77; plus 15 added inside supply, electricity and final consumption, 6 inside emissions and comparisons, 4 inside forward).
2. **A new Scenarios screen** beside Simulation: three growth paths (low, base, high) on one indicator, each with its own formula, a measured-versus-projected table with every projected cell labelled, and a reverse calculation for a chosen target that also gives the year the target is reached on the base path.
3. **Six new published indicators** in the snapshot (86 in total), all straight arithmetic on published cells: imports total, exports total, oil imports, oil exports, gas imports, gas exports. `build_snapshot.py` gained an `--offline` mode that rebuilds the snapshot from the stored API responses with no network call, so the derivation can be re-run and audited.
4. **Two rendering fixes found by looking at the screenshots:** a chart pinned at zero could draw negative ticks below positive data, and control fields wrapped into an uneven order (now a grid). A year printed as "2,013" now prints as "2013".

## A real data error found and fixed
`NETIMP` and `IMPDEP` were computed as **imports minus exports**, but the IEA balance records exports with a **negative sign**. The subtraction therefore added the two sides instead of netting them: 1990 came out as 71.9% import dependence while the same year's self-sufficiency ratio was 167%. The correct identity is `imports + exports` (exports already negative). After the fix 1990 is a net export of 869,211 TJ (−62.0% dependence) and 2024 is a net import of 1,136,226 TJ (26.4%), which now agrees with self-sufficiency falling from 167% to 75%. Both the app and `verify.py` carry the corrected identity, and the analysis of the trade balance (62–69) is built on it.

## Data problems the new analyses exposed (reported in the app, not hidden)
- **Commercial services jump in 1996**: 1,946 → 34,740 TJ in one year (+1,685%), with 1990 at 998 TJ. This is a reclassification or a coverage change, not growth; analysis 91 says so and reads the series only from after the jump.
- **Agriculture breaks**: 13,808 → 86,976 TJ between 2003 and 2005, then 115,260 → 56,478 TJ between 2012 and 2013. The sector series is not continuous across those years.
- **Emissions from commercial and public services** rise from 0.28 to 1.6 MtCO2 between 2019 and 2020 while that sector's energy use rises 22%: the emissions series carries a break there too.
- **No published coal-fired generation for Egypt** at all, while coal in supply grows 9× (14,658 → 132,633 TJ) and 95% of it goes to final consumers: the coal is industrial (cement), not electrical.

## Verification after the upgrade
- **Self-test** (`?selftest=1`) in headless Chrome: 7 screens × 2 languages, 102 analyses, 458 explanation blocks, 380 controls, every analysis opened from the index, **0 JS errors**.
- **Independent check** (`verify.py`): **57/57 figures match** what the rendered page prints — 28 indicator-level recomputations and 29 figures taken from inside the new analyses (Herfindahl indices, gross import share, gas export peak, oil net, import volatility, elasticity, fuel saved by efficiency, Kaya product, cumulative emissions, scenario value, 2035 gas gap). Each analysis figure is matched by analysis number, figure position and label.
- **Visual review** of 16 fresh screenshots (8 screens × AR/EN), all stored in `shots/`.
