/* =====================================================================
   IMPACT STATEMENT · what the applicant sees after submitting
   Outcomes in their own units, how each was worked out, the evidence
   ladder with the next step, the checks, and one indicative reward.
   ===================================================================== */
(function () {
  var UI = EIF.ui, esc = UI.esc, C = function () { return EIF.config; };

  function bar(label, value, unit, pct, cls, note) {
    return '<div class="wf ' + (cls || "") + '"><div class="wf-l">' + label + '</div><div class="wf-track"><i style="width:' + Math.max(1.5, Math.min(100, pct)).toFixed(1) + '%"></i></div><div class="wf-v num">' + value + ' <small>' + unit + '</small></div>' + (note ? '<div class="wf-n small muted">' + note + '</div>' : "") + '</div>';
  }

  function summaryText(app, a) {
    var lines = [app.company.name + " — EIF impact statement (" + C().round + ")", (a.cluster.name) + " · " + app.common.country + " · " + app.id,
      "Units installed: " + EIF.fmt(a.raw.total) + "; in use: " + EIF.fmt(a.raw.inUse) + (a.raw.share !== null ? " (" + EIF.fmt(a.raw.share * 100, 0) + "%)" : "")];
    EIF.engine.OUT.forEach(function (o) { if (a.effect[o] > 0) lines.push(C().outcomes[o].label + ": " + UI.outVal(o, a.payable[o]) + " " + C().outcomes[o].unit + " payable (" + UI.outVal(o, a.effect[o]) + " calculated)"); });
    lines.push("Evidence: rung " + a.rung + " of 6, band ±" + a.band + "%; additionality " + a.additionality);
    lines.push("Indicative reward: " + (a.payableNow ? EIF.money(a.estimate.low) + "–" + EIF.money(a.estimate.high) : "not payable yet"));
    return lines.join("\n");
  }

  UI.route("impact", function (main, id) {
    var app = UI.byId(id);
    if (!app) { main.innerHTML = '<section class="page"><div class="wrap"><h1>Application not found</h1><p class="muted">It may be saved in another browser. Ask the fund team for the Excel export.</p><a class="btn primary" href="#mine">Your applications</a></div></section>'; return; }
    var a = EIF.engine.assess(app), cl = a.cluster, O = C().outcomes, m = a.mainOutcome;
    var outs = EIF.engine.OUT.filter(function (o) { return a.effect[o] > 0; }).sort(function (x, y) { return a.value[y] - a.value[x] || a.effect[y] * C().pots[y].lastPrice - a.effect[x] * C().pots[x].lastPrice; });
    var cm = app.common, k = a.additionality, keep = (1 - a.band / 100);

    var head = '<section class="ihead"><div class="wrap"><div class="spread"><div><div class="kicker">Impact statement · ' + esc(C().round) + '</div><h1>' + esc(app.company.name) + '</h1>' +
      '<p class="muted">' + esc(cl.name) + ' · ' + esc(cm.country) + (cm.regions ? ' · ' + esc(cm.regions) : "") + ' · <span class="num">' + esc(app.id) + '</span></p></div><div class="row">' + UI.statusChip(app) + '</div></div>' +
      '<div class="row actions"><button class="btn ghost small" id="xls">Download Excel</button><button class="btn ghost small" id="copy">Copy summary</button>' + (app.preview ? '<a class="btn small" href="#apply" id="loadInto">Load these answers into the form</a>' : '') + '</div></div></section>';

    var lead;
    if (!a.payableNow) {
      lead = '<div class="lead notpay"><div><div class="kicker" style="color:var(--red)">Not payable yet</div><h2>Your evidence is at rung ' + a.rung + ' of 6</h2><p>Nothing is paid below rung ' + C().band.minRungToPay + '. Your outcomes are calculated below so you can see what better evidence would unlock.</p></div>' +
        '<div class="est"><span>Indicative reward today</span><strong>$0</strong><span class="small">Calculated impact if verified: ' + outs.map(function (o) { return UI.outVal(o, a.effect[o]) + " " + O[o].unit; }).join(", ") + '</span></div></div>';
    } else {
      lead = '<div class="lead"><div class="hero-out" style="--c:var(--c-' + outs[0] + ')"><div class="small">' + esc(O[outs[0]].label) + ', payable this round</div><div class="big num">' + UI.outVal(outs[0], a.payable[outs[0]]) + ' <span>' + O[outs[0]].unit + '</span></div><div class="muted">' + esc(O[outs[0]].eq(a.payable[outs[0]])) + '</div></div>' +
        '<div class="est"><span>Indicative reward</span><strong class="num">' + EIF.money(a.estimate.low) + '–' + EIF.money(a.estimate.high) + '</strong><span class="small">At last round’s prices for each outcome. Final amounts are set when the round closes and depend on how much impact all applicants prove.</span></div></div>' +
        (outs.length > 1 ? '<div class="grid g3 tiles">' + outs.slice(1).map(function (o) { return '<div class="tile" style="--c:var(--c-' + o + ')"><div class="small">' + esc(O[o].label) + '</div><div class="tv num">' + UI.outVal(o, a.payable[o]) + ' <small>' + O[o].unit + '</small></div><div class="small muted">' + esc(O[o].eq(a.payable[o])) + '</div></div>'; }).join("") + '</div>' : "");
    }

    var mo = a.payable[m] > 0 || !a.payableNow ? m : outs[0], E = a.effect[mo] || 0;
    var rc = a.raw.claimed, rk = a.raw.computed;
    var climateNote = mo === "climate" && rc ? (rk <= 0 ? "No fuel or energy amounts, so your figure of " + EIF.fmt(rc) + " tCO₂e could not be checked." : rc > rk * 1.1 ? "Your own figure was " + EIF.fmt(rc) + " tCO₂e; the fund’s lower calculation is used." : rc < rk ? "The fund calculated " + EIF.fmt(rk) + " tCO₂e; your lower figure is used." : "Your figure and the fund’s calculation agree.") : "";
    var wf = '<section class="band"><div class="wrap"><h2>From units installed to impact paid</h2><p class="muted">' + esc(O[mo].label) + ', step by step. Each step only ever lowers the figure.</p><div class="wfall card">' +
      bar("Units installed", EIF.fmt(a.raw.total), "units", 100, "u") +
      bar("In use", EIF.fmt(a.raw.inUse), "units", (a.raw.share || 0) * 100, "u", a.raw.share !== null ? EIF.fmt(a.raw.share * 100, 0) + "% of installed units. Only these count." : "") +
      '<div class="wf-sep"></div>' +
      bar("Effect calculated", UI.outVal(mo, E), O[mo].unit, 100, "o", climateNote) +
      bar("After additionality", UI.outVal(mo, E * k), O[mo].unit, k * 100, "o", "× " + k + ": share that would not have happened anyway (Q7).") +
      bar("After evidence band", UI.outVal(mo, E * k * keep), O[mo].unit, k * keep * 100, "o pay", a.payableNow ? "× " + EIF.fmt(keep, 2) + ": paid on the lower end of a ±" + a.band + "% band." : "Not payable below rung 2.") +
      '</div></div></section>';

    var ladder = '<section class="band alt"><div class="wrap grid g2 ladderwrap"><div><h2>Evidence ladder</h2><p class="muted">Rung ' + a.rung + ' of 6. Each test passed narrows the band, so more of your impact is paid.</p><ol class="ladder">' +
      C().ladder.map(function (l, i) { var ok = a.tests[l.id]; return '<li class="' + (ok ? "ok" : "no") + (i < a.rung ? " in" : "") + '"><span class="ic" aria-hidden="true">' + (ok ? "✓" : "–") + '</span><div><strong>' + (i + 1) + '. ' + l.label + '</strong><div class="small muted">' + l.plain + '</div></div><span class="cut small">' + (C().band.cuts[l.id] ? (ok ? "−" : "") + C().band.cuts[l.id] + " pts" : "") + '</span></li>'; }).join("") + '</ol></div>' +
      '<div><h3>Your next step up</h3>' + (a.next.length ? a.next.slice(0, 3).map(function (n, i) { return '<div class="card nextc' + (i === 0 ? " first" : "") + '"><strong>' + esc(n.label) + '</strong><p class="small">' + esc(n.plain) + '</p><div class="spread small"><span>Band ±' + a.band + '% → ±' + n.newBand + '%</span><span class="num">' + (a.payableNow ? "about +" + EIF.money(n.gain) + " a round" : "needed before anything is paid") + '</span></div></div>'; }).join("") : '<p class="note ok">Every test passed. The band is at its floor of ±' + C().band.floor + '%.</p>') +
      '<p class="small muted">' + EIF.fmt(a.obsShare * 100, 0) + '% of your numbers are metered or sampled (two-thirds needed for observed data).</p></div></div></section>';

    var checks = '<section class="band"><div class="wrap grid g2"><div><h2>What we checked</h2><ul class="checks">' + a.checks.map(function (c) { var ic = c.sev === "error" ? "✕" : c.sev === "warn" ? "!" : "✓"; return '<li class="ck ' + c.sev + '"><span class="ic" aria-hidden="true">' + ic + '</span><span>' + (c.q ? '<span class="qid sm">' + esc(c.q) + '</span> ' : "") + esc(c.text) + '</span></li>'; }).join("") + '</ul></div>' +
      '<div><h2>How each figure was worked out</h2>' + outs.map(function (o, i) { return '<details class="trace"' + (i === 0 ? " open" : "") + '><summary style="--c:var(--c-' + o + ')"><strong>' + esc(O[o].label) + '</strong> <span class="num">' + UI.outVal(o, a.effect[o]) + ' ' + O[o].unit + '</span></summary><ul>' + a.trace[o].map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") + '<li>× additionality ' + k + ' × (1 − ' + a.band + '%) = <strong class="num">' + UI.outVal(o, a.payable[o]) + ' ' + O[o].unit + '</strong> payable</li></ul></details>'; }).join("") +
      '<p class="small muted">Country factors used: ' + EIF.fmt(a.factors.fnrb * 100, 0) + '% of wood not regrown; grid ' + EIF.fmt(a.factors.grid * 1000, 2) + ' kg CO₂e per kWh. <a href="#how">All fund defaults</a>.</p></div></div></section>';

    var life = a.life ? '<section class="band alt"><div class="wrap"><h2>Over the equipment’s life</h2><p class="muted">A projection, not a payment: today’s yearly effect × ' + a.life.years + ' years × ' + EIF.fmt(a.life.survival * 100, 0) + '% of units still working. Each year is paid only once it is verified.</p><div class="grid g3 tiles">' +
      outs.map(function (o) { return '<div class="tile" style="--c:var(--c-' + o + ')"><div class="small">' + esc(O[o].label) + '</div><div class="tv num">' + UI.outVal(o, a.life.effect[o]) + ' <small>' + O[o].unit + '</small></div></div>'; }).join("") + '</div></div></section>' : "";

    var ans = '<section class="band"><div class="wrap"><h2>Your answers</h2>' +
      (a.reported.length ? '<div class="card soft"><strong>Reported, not paid</strong><ul>' + a.reported.map(function (r) { return '<li><span class="qid sm">' + r.q.id + '</span> ' + esc(r.text) + '</li>'; }).join("") + '</ul></div>' : "") +
      '<details class="answers"><summary>Common questions (Part A)</summary><dl>' + EIF.common.questions.map(function (q) { var v = q.id === "Q2" ? [cm.country, cm.regions, cm.since ? "since " + cm.since : ""].filter(Boolean).join(" · ") : q.id === "Q3" ? EIF.fmt(EIF.engine.num(cm.unitsTotal)) + " installed. " + (cm.q3 || "") : q.id === "Q7" ? ((C().additionality.find(function (o) { return o.id === cm.additionality; }) || {}).label || "Not answered") + ". " + (cm.q7 || "") : q.id === "Q10" ? "Revenue " + EIF.money(EIF.engine.num(cm.revenue)) + " · net profit $" + EIF.fmt(EIF.engine.num(cm.netProfit) || 0, 0) + " · " + EIF.fmt(EIF.engine.num(cm.unitsSoldYear)) + " units sold at " + EIF.money(EIF.engine.num(cm.avgPrice)) + " · growth " + (cm.growthPct || "–") + "% · funding: " + (cm.funding || []).map(function (f) { return (EIF.common.funding.find(function (x) { return x.id === f; }) || {}).label; }).join(", ") + ". " + (cm.plans || "") : cm[q.id.toLowerCase()] || ""; return '<dt>' + q.id + ' · ' + esc(q.q) + '</dt><dd>' + (esc(v) || '<span class="faint">Not answered</span>') + '</dd>'; }).join("") + '</dl></details>' +
      '<details class="answers"><summary>Cluster questions (' + cl.code + ')</summary><table class="tbl stack"><thead><tr><th>Question</th><th>Answer</th><th>Measured</th></tr></thead><tbody>' + cl.questions.map(function (q) { var x = (app.b || {})[q.id] || {}; return '<tr><td><span class="qid sm">' + q.id + '</span> ' + esc(q.q) + '</td><td>' + esc(answerText(q, x)) + '</td><td>' + esc(x.na ? "" : (C().ticks.find(function (t) { return t.id === x.tick; }) || {}).label || "") + '</td></tr>'; }).join("") + '</tbody></table></details>' +
      '<details class="answers"><summary>Evidence files (' + (app.evidence || []).length + ')</summary><ul>' + (app.evidence || []).map(function (e) { return '<li>' + esc(e.name) + (e.q ? ' <span class="qid sm">' + esc(e.q) + '</span>' : "") + ' <span class="faint small mono">' + esc((e.hash || "").slice(0, 16)) + '…</span></li>'; }).join("") + '</ul></details>' +
      '<details class="answers"><summary>Fields the AI filled</summary><table class="tbl stack"><thead><tr><th>Field</th><th>Value</th><th>Source</th></tr></thead><tbody>' + EIF.common.fields.map(function (f) { var s = (app.fieldSrc || {})[f.id] || {}; return '<tr><td>' + esc(f.label) + '</td><td>' + esc(f.options[(app.fields || {})[f.id]] || "") + '</td><td class="small">' + esc(s.src || "") + '</td></tr>'; }).join("") + '</tbody></table></details></div></section>';

    main.innerHTML = head + '<section class="band top0"><div class="wrap">' + lead + '</div></section>' + wf + ladder + checks + life + ans;
    main.addEventListener("click", function (e) {
      var t = e.target.closest("button,a"); if (!t) return;
      if (t.id === "xls") EIF.excel.exportOne(app).then(function () { UI.toast("Excel file ready."); }, function (err) { UI.toast(err.message); });
      if (t.id === "copy") { try { navigator.clipboard.writeText(summaryText(app, a)).then(function () { UI.toast("Summary copied."); }, function () { UI.toast("Copy was blocked by the browser."); }); } catch (err) { UI.toast("Copy was blocked by the browser."); } }
      if (t.id === "loadInto") { UI.pendingSample = app.sampleOf || app.id; UI.applyReset(); }
    });
  });

  function answerText(q, x) {
    if (!x || x.na) return "Doesn’t apply";
    var F = EIF.config.fuels, r = function (list) { return (list || []).filter(function (z) { return z.amount; }).map(function (z) { return EIF.fmt(EIF.engine.num(z.amount)) + " " + (z.unit || "") + " " + ((F[z.fuel] || {}).label || "").toLowerCase(); }).join("; "); };
    switch (q.role) {
      case "fuelDisplaced": case "energyUsed": return r(x.rows) + (q.perUnit ? " per unit a year" : "");
      case "energyBoth": return "Uses " + (r(x.used) || "nothing") + "; replaces " + (r(x.replaced) || "nothing");
      case "claimedGHG": return x.t ? EIF.fmt(EIF.engine.num(x.t)) + " tCO₂e. " + (x.method || "") : "";
      case "mainOutcome": return x.choice ? EIF.mainOutcomes[x.choice].label : "";
      default:
        var parts = []; Object.keys(x).forEach(function (k) { if (["tick", "na"].indexOf(k) < 0 && x[k] !== "" && x[k] !== undefined) parts.push(k === "type" ? ((EIF.config.wasteTypes[x[k]] || EIF.config.landTypes[x[k]] || {}).label || x[k]) : typeof x[k] === "number" ? EIF.fmt(x[k]) : x[k]); });
        return parts.join(" · ");
    }
  }
})();
