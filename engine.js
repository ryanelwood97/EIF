/* =====================================================================
   SCORING ENGINE
   One function, assess(app), turns an application into quantified impact.
   It reads cluster questions by their role, so a new cluster or question
   needs data only, not code. Steps:
     1. Outcomes: climate, health, water, land, waste, in their own units
        (Effect = units in use × change × local harm factor).
     2. Checks: the company's own CO2e figure, physical limits, research
        ranges. The lower greenhouse gas figure is always used.
     3. Evidence ladder → band (the uncertainty discount).
     4. Payable = effect × additionality × (1 − band).
     5. Indicative reward = payable × last round's price per outcome
        (the pots stay in the back end; the applicant sees one range).
   ===================================================================== */
(function () {
  var C = function () { return EIF.config; };
  var OUT = ["climate", "health", "water", "land", "waste"];

  EIF.mainOutcomes = {
    climate: { label: "Greenhouse gases", unit: "tCO₂e" }, energy: { label: "Energy saved or supplied", unit: "MWh" },
    water: { label: "Water treated or saved", unit: "m³" }, land: { label: "Land restored or protected", unit: "ha" },
    waste: { label: "Waste or food loss avoided", unit: "t" }, air: { label: "Air pollution (PM2.5)", unit: "kg" }
  };

  function num(x) { if (x === null || x === undefined || x === "") return null; var n = parseFloat(String(x).replace(/,/g, "")); return isFinite(n) ? n : null; }
  function round(v, dp) { var m = Math.pow(10, dp === undefined ? 1 : dp); return Math.round(v * m) / m; }
  function country(app) { var c = (app.common || {}).country; return C().countries[c] || C().countries["Other EIF Zone country"]; }
  function isOn(a) { return a && !a.na; }

  /* One fuel or energy row → tonnes CO2e, cooking value, smoke flag. */
  function fuelRow(row, cf, mult) {
    var f = C().fuels[row && row.fuel]; var q = num(row && row.amount);
    if (!f || q === null) return null;
    var base = q * (f.units[row.unit] !== undefined ? f.units[row.unit] : 1) * (mult || 1);
    var co2 = f.grid ? base * cf.grid : base * (f.co2 || 0) * (f.nrb ? cf.fnrb : 1);
    return { fuel: row.fuel, label: f.label, base: base, baseUnit: f.base, co2: co2, cook: base * (f.cook || 0), smoke: !!f.smoke };
  }
  function rows(list, cf, mult) { return (list || []).map(function (r) { return fuelRow(r, cf, mult); }).filter(Boolean); }

  function assess(app) {
    var cl = EIF.cluster(app.cluster);
    var cfg = C(), cf = country(app), cm = app.common || {}, B = app.b || {}, F = app.fields || {};
    var effect = { climate: 0, health: 0, water: 0, land: 0, waste: 0 };
    var raw = {}, trace = { climate: [], health: [], water: [], land: [], waste: [] }, checks = [], reported = [];
    function chk(sev, code, text, q) { checks.push({ sev: sev, code: code, text: text, q: q || "" }); }
    if (!cl) return { ok: false, error: "Pick a cluster first.", effect: effect, payable: effect, checks: [], ladder: [], rung: 0, band: 50 };

    /* ---- read answers by role ---- */
    var R = {}; // role → {q, a}
    cl.questions.forEach(function (q) { var a = B[q.id]; if (!R[q.role]) R[q.role] = []; R[q.role].push({ q: q, a: a || {} }); });
    function first(role) { return (R[role] || [])[0] || null; }
    function val(role, key) { var x = first(role); return x && isOn(x.a) ? num(x.a[key]) : null; }

    var uq = first("units"), inUse = uq && isOn(uq.a) ? num(uq.a.n) : null;
    var total = num(cm.unitsTotal), share = (inUse !== null && total) ? inUse / total : null;
    raw.inUse = inUse; raw.total = total; raw.share = share;

    /* fuels replaced and energy used */
    var displaced = [], used = [];
    (R.fuelDisplaced || []).forEach(function (x) { if (isOn(x.a)) displaced = displaced.concat(rows(x.a.rows, cf, x.q.perUnit ? inUse : 1)); });
    (R.energyBoth || []).forEach(function (x) { if (isOn(x.a)) { displaced = displaced.concat(rows(x.a.replaced, cf, 1)); used = used.concat(rows(x.a.used, cf, 1)); } });
    var dispFuels = displaced.map(function (d) { return d.fuel; });
    (R.energyUsed || []).forEach(function (x) {
      if (!isOn(x.a)) return;
      rows(x.a.rows, cf, x.q.perUnit ? (inUse || 0) : 1).forEach(function (r) {
        if (dispFuels.indexOf(r.fuel) >= 0) { r.co2 = 0; r.sameFuel = true; }  // same fuel as before: the saving already nets it
        used.push(r);
      });
    });
    var gross = displaced.reduce(function (s, r) { return s + r.co2; }, 0);
    var usedCO2 = used.reduce(function (s, r) { return s + r.co2; }, 0);
    var cookEq = displaced.reduce(function (s, r) { return s + r.cook; }, 0);
    var smoky = displaced.some(function (r) { return r.smoke; });
    raw.displaced = displaced; raw.used = used;

    /* land, carbon stock, fertiliser */
    var landQ = first("land"), landHa = landQ && isOn(landQ.a) ? num(landQ.a.ha) : null;
    if (landHa === null && uq && uq.a.kind === "hectares") landHa = inUse;
    var seq = 0, perHa = val("carbonStock", "perHa");
    if (perHa !== null && landHa) { seq = perHa * landHa; trace.climate.push("Carbon stored: " + EIF.fmt(perHa, 2) + " tCO₂e/ha × " + EIF.fmt(landHa) + " ha = " + EIF.fmt(seq) + " tCO₂e"); }
    var fert = 0, nKg = val("fertiliser", "kgPerHa");
    if (nKg !== null && landHa) { fert = -nKg * landHa * cfg.fertiliserCO2PerKgN; trace.climate.push("Fertiliser change: " + EIF.fmt(nKg) + " kg N/ha × " + EIF.fmt(landHa) + " ha → " + EIF.fmt(fert) + " tCO₂e"); }

    /* cross-cutting main outcome */
    var mainSel = (first("mainOutcome") || {}).a || {}, main = mainSel.choice || null;
    var mo = first("outcomeAmount"), moAmt = mo && isOn(mo.a) ? num(mo.a.amount) : null, moClimate = 0;
    if (main && moAmt !== null) {
      if (main === "energy") { moClimate = moAmt * 1000 * cf.grid; trace.climate.push("Energy saved: " + EIF.fmt(moAmt) + " MWh × grid factor = " + EIF.fmt(moClimate) + " tCO₂e"); }
      if (main === "water") { effect.water += moAmt; trace.water.push("Main outcome: " + EIF.fmt(moAmt) + " m³"); }
      if (main === "land") { effect.land += moAmt; trace.land.push("Main outcome: " + EIF.fmt(moAmt) + " ha"); }
      if (main === "waste") { var wt = cfg.wasteTypes[mo.a.type || "food"] || { w: 1, label: "Waste" }; effect.waste += moAmt * wt.w; trace.waste.push(EIF.fmt(moAmt) + " t of " + wt.label.toLowerCase() + " × harm weight " + wt.w + " = " + EIF.fmt(moAmt * wt.w) + " t"); }
      if (main === "air") { effect.health += moAmt * cfg.health.pm25PerKg; trace.health.push(EIF.fmt(moAmt) + " kg PM2.5 avoided × " + cfg.health.pm25PerKg + " = " + EIF.fmt(moAmt * cfg.health.pm25PerKg, 2) + " DALYs"); }
    }

    /* ---- climate ---- */
    displaced.forEach(function (r) { trace.climate.push(r.label + " replaced: " + EIF.fmt(r.base) + " " + r.baseUnit + " → " + EIF.fmt(r.co2) + " tCO₂e"); });
    used.forEach(function (r) { trace.climate.push(r.label + " used: " + EIF.fmt(r.base) + " " + r.baseUnit + (r.sameFuel ? " (same fuel as before, already netted)" : " → −" + EIF.fmt(r.co2) + " tCO₂e")); });
    var biogasM3 = val("biogas", "m3");
    if (biogasM3 !== null && cookEq > 0) {
      var cap = biogasM3 * cfg.biogasWoodKgPerM3 / 1000;
      raw.biogasCap = cap; raw.cookEq = cookEq;
      if (cookEq > cap * 1.05) {
        var k = cap / cookEq; gross *= k;
        chk("warn", "BIOGAS_CAP", "The fuel you say users stopped burning (" + EIF.fmt(cookEq) + " t of firewood-equivalent) is more than your biogas could replace (" + EIF.fmt(cap) + " t). We scaled the saving down to what the gas can cook.", first("biogas").q.id);
      } else chk("ok", "BIOGAS_OK", "Biogas output (" + EIF.fmt(biogasM3) + " m³) can cook " + EIF.fmt(cap) + " t of firewood-equivalent, enough to cover the " + EIF.fmt(cookEq) + " t you report replacing.", first("biogas").q.id);
    }
    var computed = Math.max(0, gross - usedCO2 + seq + fert + moClimate);
    var claimed = val("claimedGHG", "t");
    if (main === "climate" && moAmt !== null && claimed === null) claimed = moAmt;
    raw.computed = computed; raw.claimed = claimed;
    var climate = computed;
    var cq = (first("claimedGHG") || {}).q;
    if (claimed !== null && claimed > 0) {
      if (computed <= 0) { climate = 0; chk("warn", "GHG_NO_BASIS", "We could not recalculate your greenhouse gas figure because no fuel or energy amounts were given. Add them to be paid for this outcome.", cq && cq.id); }
      else if (claimed > computed * 1.1) { climate = computed; chk("warn", "GHG_HIGH", "Your figure (" + EIF.fmt(claimed) + " tCO₂e) is " + EIF.fmt((claimed / computed - 1) * 100, 0) + "% above the fund's calculation (" + EIF.fmt(computed) + " tCO₂e). We use the lower figure. A reviewer will ask about your method.", cq && cq.id); }
      else if (claimed < computed) { climate = claimed; chk("ok", "GHG_LOWER", "Your own figure (" + EIF.fmt(claimed) + " tCO₂e) is below the fund's calculation, so we use yours.", cq && cq.id); }
      else chk("ok", "GHG_MATCH", "Your figure is within 10% of the fund's calculation (" + EIF.fmt(computed) + " tCO₂e).", cq && cq.id);
    }
    var credits = num(cm.creditsT);
    if (credits && climate > 0) { var before = climate; climate = Math.max(0, climate - credits); chk("warn", "CREDITS", EIF.fmt(credits) + " tCO₂e were already sold as carbon credits, so they are taken off (" + EIF.fmt(before) + " → " + EIF.fmt(climate) + ")."); }
    effect.climate = climate;

    /* ---- water ---- */
    (R.water || []).forEach(function (x) {
      if (!isOn(x.a) || num(x.a.amount) === null) return;
      var m3 = num(x.a.amount) * ((x.q.units || {})[x.a.unit] || 1), w = cfg.waterWeights[x.q.waterKind || "drinking"];
      effect.water += m3 * w; trace.water.push(EIF.fmt(m3) + " m³ of treated water" + (w !== 1 ? " × weight " + w : ""));
    });
    var irr = first("irrigation");
    if (irr && isOn(irr.a) && num(irr.a.amount) !== null) {
      var usedM3 = num(irr.a.amount), ch = num(irr.a.changePct) || 0;
      if (ch < 0) { var saved = usedM3 * (-ch) / (100 + ch), ww = cfg.waterWeights.irrigation; effect.water += saved * ww; trace.water.push(EIF.fmt(saved) + " m³ of irrigation water saved × weight " + ww + " = " + EIF.fmt(saved * ww) + " m³"); }
      else if (ch > 0) chk("warn", "WATER_UP", "Irrigation water use rose " + EIF.fmt(ch, 0) + "%. Cheaper pumping can drain groundwater; a reviewer will ask how you limit it.", irr.q.id);
    }

    /* ---- land ---- */
    if (landQ && isOn(landQ.a) && landHa) { var lt = cfg.landTypes[landQ.a.type || "restored"]; effect.land += landHa * lt.w; trace.land.push(EIF.fmt(landHa) + " ha " + lt.label.toLowerCase() + " × weight " + lt.w); }

    /* ---- waste ---- */
    (R.waste || []).forEach(function (x) {
      if (!isOn(x.a) || num(x.a.amount) === null) return;
      if (main === "waste" && moAmt !== null && x.q.id === "B6.5") { chk("ok", "WASTE_ONCE", "Waste avoided is already your main outcome, so B6.5 is counted once, not twice.", x.q.id); return; }
      var t = num(x.a.amount) * ((x.q.units || {})[x.a.unit] || 1), wtt = cfg.wasteTypes[x.a.type || x.q.wasteDefault || "municipal"];
      effect.waste += t * wtt.w; trace.waste.push(EIF.fmt(t) + " t of " + wtt.label.toLowerCase() + " × harm weight " + wtt.w + " = " + EIF.fmt(t * wtt.w) + " t");
      if (wtt.w < 1) chk("ok", "WASTE_WEIGHT", wtt.label + " counts at " + wtt.w + " of a tonne of mixed waste, because it does less harm per tonne.", x.q.id);
    });

    /* ---- health ---- */
    var paths = cl.healthPaths || [], H = cfg.health;
    var pq = first("people"), people = pq && isOn(pq.a) ? num(pq.a.n) : null;
    var contam = val("contamination", "pct"), smokePct = val("smoke", "pct");
    if (people) {
      if (paths.indexOf("water") >= 0 && contam !== null) { var hw = people * H.safeWater * Math.min(1, contam / 100); effect.health += hw; trace.health.push("Safe water: " + EIF.fmt(people) + " people × " + H.safeWater + " × " + EIF.fmt(contam, 0) + "% contamination removed = " + EIF.fmt(hw, 1) + " DALYs"); }
      if (paths.indexOf("smoke") >= 0 && (smoky || smokePct !== null)) {
        var s = smokePct !== null ? smokePct / 100 : H.defaultSmokeCut, hs = people * H.cleanCooking * s;
        effect.health += hs; trace.health.push("Cleaner kitchen air: " + EIF.fmt(people) + " people × " + H.cleanCooking + " × " + EIF.fmt(s * 100, 0) + "% smoke removed" + (smokePct === null ? " (fund default)" : "") + " = " + EIF.fmt(hs, 1) + " DALYs");
        if (smokePct === null) chk("ok", "SMOKE_DEFAULT", "Smoke was not measured, so the fund's default of " + EIF.fmt(H.defaultSmokeCut * 100, 0) + "% applies. Measuring it can raise or lower your health figure.");
      }
      if (paths.indexOf("light") >= 0 && displaced.some(function (r) { return r.fuel === "kerosene"; })) { var hl = people * H.cleanLight; effect.health += hl; trace.health.push("No more kerosene lamps: " + EIF.fmt(people) + " people × " + H.cleanLight + " = " + EIF.fmt(hl, 1) + " DALYs"); }
    }
    var pm = val("pollution", "kg");
    if (pm !== null && paths.indexOf("pm25") >= 0) { var hp = pm * H.pm25PerKg; effect.health += hp; trace.health.push(EIF.fmt(pm) + " kg PM2.5 avoided × " + H.pm25PerKg + " = " + EIF.fmt(hp, 2) + " DALYs"); }

    /* ---- physical and research checks ---- */
    if (inUse === null) chk("error", "NO_UNITS", "Tell us how many units are in use (" + (uq ? uq.q.id : "first question") + ").", uq && uq.q.id);
    if (inUse !== null && total !== null && inUse > total) chk("error", "USE_GT_SOLD", "Units in use (" + EIF.fmt(inUse) + ") are more than units sold or installed (" + EIF.fmt(total) + ").", uq && uq.q.id);
    if (share !== null && share <= 1) {
      var rg = cl.research.shareInUse;
      if (share * 100 > rg[1]) chk("warn", "SHARE_HIGH", EIF.fmt(share * 100, 0) + "% of units in use is above the research range for this cluster (" + rg[0] + "–" + rg[1] + "%). Expect a spot check.", uq && uq.q.id);
      else if (share * 100 < rg[0]) chk("ok", "SHARE_LOW", EIF.fmt(share * 100, 0) + "% in use is below the usual range (" + rg[0] + "–" + rg[1] + "%). You are only paid for units in use.", uq && uq.q.id);
      else chk("ok", "SHARE_OK", EIF.fmt(share * 100, 0) + "% of units in use is within the research range (" + rg[0] + "–" + rg[1] + "%).", uq && uq.q.id);
    }
    var capQ = first("capacity"), gen = first("generation");
    if (capQ && isOn(capQ.a) && gen && isOn(gen.a) && num(capQ.a.kw) && num(capQ.a.hours) && num(gen.a.amount) !== null) {
      var maxMWh = num(capQ.a.kw) * num(capQ.a.hours) * 365 / 1000, mwh = num(gen.a.amount) * ((gen.q.units || {})[gen.a.unit] || 1);
      raw.maxMWh = maxMWh; raw.mwh = mwh;
      if (mwh > maxMWh * 1.05) chk("warn", "CAPACITY", "You report " + EIF.fmt(mwh) + " MWh, but " + EIF.fmt(num(capQ.a.kw)) + " kW for " + EIF.fmt(num(capQ.a.hours), 1) + " hours a day can make at most " + EIF.fmt(maxMWh) + " MWh. Check the units (kWh or MWh, W or kW).", gen.q.id);
      else chk("ok", "CAPACITY_OK", EIF.fmt(mwh) + " MWh is within what " + EIF.fmt(num(capQ.a.kw)) + " kW can produce (" + EIF.fmt(maxMWh) + " MWh).", gen.q.id);
    }
    var act = first("activity");
    if (act && isOn(act.a) && act.a.unit === "km" && num(act.a.amount)) {
      var litres = displaced.filter(function (r) { return r.baseUnit === "L"; }).reduce(function (s, r) { return s + r.base; }, 0);
      if (litres > 0) { var per100 = litres / num(act.a.amount) * 100; raw.per100 = per100; if (per100 > 40 || per100 < 1) chk("warn", "FUEL_RATE", "That works out at " + EIF.fmt(per100, 1) + " L per 100 km, outside a believable range (1–40). Check distance and fuel.", act.q.id); else chk("ok", "FUEL_RATE_OK", "Fuel replaced works out at " + EIF.fmt(per100, 1) + " L per 100 km, a believable rate.", act.q.id); }
    }
    var surv = val("survival", "pct"), lifeQ = first("lifetime");
    if (surv === null && lifeQ && !lifeQ.q.pctLabel) surv = val("lifetime", "pct");
    if (lifeQ && lifeQ.q.pctLabel && val("lifetime", "pct") !== null) {
      var coll = val("lifetime", "pct");
      chk(coll < 50 ? "warn" : "ok", "END_OF_LIFE", EIF.fmt(coll, 0) + "% of used batteries are collected for recycling." + (coll < 50 ? " Batteries left in the open are an integrity risk; a reviewer will ask about your take-back scheme." : ""), lifeQ.q.id);
    }
    var years = val("lifetime", "years");
    if (surv !== null && surv < 70) chk("warn", "SURVIVAL", "Only " + EIF.fmt(surv, 0) + "% of older units still work. Lasting impact is a condition of future rounds.");
    var anyEffect = OUT.some(function (o) { return effect[o] > 0; });
    if (!anyEffect && inUse !== null) chk("error", "NO_OUTCOME", "No outcome can be calculated yet. Answer at least one fuel, water, waste, land or health question.");
    (R.reported || []).forEach(function (x) { if (isOn(x.a) && x.a.amount) reported.push({ q: x.q, text: x.a.amount }); });

    /* ---- evidence ladder ---- */
    var numeric = cl.questions.filter(function (q) { return ["claimedGHG", "reported", "mainOutcome"].indexOf(q.role) < 0; });
    var ticked = numeric.map(function (q) { return B[q.id]; }).filter(function (a) { return a && !a.na && a.tick; });
    var good = ticked.filter(function (a) { return a.tick === "metered" || a.tick === "sampled"; }).length;
    var obsShare = ticked.length ? good / ticked.length : 0;
    var unitsGood = uq && uq.a.tick && uq.a.tick !== "estimated";
    var tests = {
      headline: inUse !== null && inUse > 0 && anyEffect,
      observed: F.evidenceType === "primary" && (F.measurement === "direct" || F.measurement === "survey") && !!unitsGood && obsShare >= cfg.band.observedShare,
      counterfactual: F.attribution === "rct" || F.attribution === "matched",
      monitoring: F.monitoring === "continuous" || F.monitoring === "regular",
      independent: F.independence === "third" || F.independence === "research",
      integrity: F.integrity === "quantified"
    };
    var rung = 0; for (var i = 0; i < cfg.ladder.length; i++) { if (tests[cfg.ladder[i].id]) rung = i + 1; else break; }
    var band = cfg.band.base; Object.keys(cfg.band.cuts).forEach(function (k) { if (tests[k]) band -= cfg.band.cuts[k]; });
    band = Math.max(cfg.band.floor, band);
    var payableNow = rung >= cfg.band.minRungToPay;
    var est = ticked.filter(function (a) { return a.tick === "estimated"; }).length;
    if (est) chk("ok", "ESTIMATES", est + " of your " + ticked.length + " numbers are estimates. Metered or sampled figures move you up the evidence ladder.");

    /* ---- additionality and payable ---- */
    var addOpt = cfg.additionality.find(function (o) { return o.id === cm.additionality; });
    var add = addOpt ? addOpt.value : 0.9;
    if (!addOpt) chk("ok", "ADD_DEFAULT", "You did not say what would have happened anyway (Q7), so a default of 0.9 is used.");
    var payable = {}, value = {}, total$ = 0;
    OUT.forEach(function (o) { payable[o] = payableNow ? effect[o] * add * (1 - band / 100) : 0; value[o] = payable[o] * cfg.pots[o].lastPrice; total$ += value[o]; });

    /* main outcome = biggest by value (or by effect value when not payable) */
    var mainOut = OUT.slice().sort(function (a, b) { return effect[b] * cfg.pots[b].lastPrice - effect[a] * cfg.pots[a].lastPrice; })[0];

    /* next rung: what the applicant gains by fixing the first failing test */
    var next = [];
    cfg.ladder.forEach(function (st) {
      if (st.id === "headline" || tests[st.id]) return;
      var nb = Math.max(cfg.band.floor, band - cfg.band.cuts[st.id]);
      var gain = payableNow ? total$ * ((1 - nb / 100) / (1 - band / 100) - 1) : 0;
      next.push({ id: st.id, label: st.label, plain: st.plain, newBand: nb, gain: gain });
    });

    var life = null;
    if (years) { var sv = surv !== null ? surv / 100 : (share || 1); life = { years: years, survival: sv, effect: {} }; OUT.forEach(function (o) { life.effect[o] = effect[o] * years * sv; }); }

    return {
      ok: true, cluster: cl, effect: effect, payable: payable, value: value, raw: raw, trace: trace, checks: checks, reported: reported,
      tests: tests, rung: rung, band: band, payableNow: payableNow, additionality: add, obsShare: obsShare,
      estimate: { mid: total$, low: total$ * (1 - cfg.estimateSpread), high: total$ * (1 + cfg.estimateSpread) },
      mainOutcome: mainOut, next: next, life: life, factors: cf
    };
  }

  EIF.engine = { assess: assess, num: num, round: round, OUT: OUT };
})();
