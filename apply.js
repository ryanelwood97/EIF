/* =====================================================================
   APPLY · the six-step application with a live impact panel
   Start → Your technology → Your numbers → How you know → Business → Review
   The draft is saved in this browser on every keystroke.
   ===================================================================== */
(function () {
  var UI = EIF.ui, esc = UI.esc, num = EIF.engine.num;
  var STEPS = [{ id: "start", label: "Start" }, { id: "tech", label: "Your technology" }, { id: "numbers", label: "Your numbers" }, { id: "how", label: "How you know" }, { id: "business", label: "Business" }, { id: "review", label: "Review and submit" }];
  var TICKLESS = ["claimedGHG", "reported", "mainOutcome"];
  var D = null, main = null, saveT = null;

  function blank() { return { id: null, step: 0, maxStep: 0, cluster: null, company: { name: "", contact: "", email: "" }, elig: {}, common: { country: "", funding: [] }, b: {}, fields: {}, fieldSrc: {}, touched: {}, claude: null, evidence: [], status: "draft" }; }
  function save() { clearTimeout(saveT); saveT = setTimeout(function () { EIF.store.saveDraft(D); }, 250); }

  /* effective taxonomy fields = rules, then Claude, then the applicant's own choice */
  function effective() {
    var r = EIF.ai.rules(D), f = {}, src = {};
    EIF.common.fields.forEach(function (x) {
      var k = x.id, v = r[k];
      if (D.claude && D.claude[k]) v = D.claude[k];
      if (D.touched[k]) v = { value: D.fields[k], src: "Chosen by you", how: "you" };
      f[k] = v ? v.value : ""; src[k] = v ? { src: v.src, how: v.how } : {};
    });
    return { fields: f, src: src };
  }
  function appNow() { var e = effective(), a = JSON.parse(JSON.stringify(D)); a.fields = e.fields; a.fieldSrc = e.src; return a; }

  /* ---------- small builders ---------- */
  function val(v) { return v === undefined || v === null ? "" : esc(v); }
  function numIn(q, k, v, unit, label, dis) { return '<div class="inline"><input type="text" inputmode="decimal" autocomplete="off" data-q="' + q + '" data-k="' + k + '" value="' + val(v) + '" aria-label="' + esc(label || unit) + '"' + dis + '><span class="unit">' + esc(unit) + '</span></div>'; }
  function numPlain(q, k, v, label, dis) { return '<input type="text" inputmode="decimal" autocomplete="off" data-q="' + q + '" data-k="' + k + '" value="' + val(v) + '" aria-label="' + esc(label) + '"' + dis + '>'; }
  function sel(q, k, opts, v, label, dis) { return '<select data-q="' + q + '" data-k="' + k + '" aria-label="' + esc(label) + '"' + dis + '>' + Object.keys(opts).map(function (o) { return '<option value="' + esc(o) + '"' + (o === v ? " selected" : "") + '>' + esc(opts[o]) + '</option>'; }).join("") + '</select>'; }
  function keyed(obj) { var o = {}; Object.keys(obj).forEach(function (k) { o[k] = k; }); return o; }
  function labelled(obj) { var o = {}; Object.keys(obj).forEach(function (k) { o[k] = obj[k].label; }); return o; }
  function pair(a, b) { return '<div class="grid g2 tight">' + a + b + '</div>'; }
  function sub(label, html) { return '<div><span class="lbl small">' + label + '</span>' + html + '</div>'; }

  function fuelRows(q, list, a, dis) {
    var rows = (a[list] && a[list].length) ? a[list] : [{}], F = EIF.config.fuels;
    return '<div class="fuelrows">' + rows.map(function (r, i) {
      var fuel = r.fuel && q.fuels.indexOf(r.fuel) >= 0 ? r.fuel : q.fuels[0], units = Object.keys(F[fuel].units), unit = units.indexOf(r.unit) >= 0 ? r.unit : units[units.length > 1 && F[fuel].base === "t" ? 1 : 0];
      var opts = {}; q.fuels.forEach(function (f) { opts[f] = F[f].label; });
      return '<div class="inline3"><select data-q="' + q.id + '" data-list="' + list + '" data-i="' + i + '" data-k="fuel" aria-label="Fuel or energy"' + dis + '>' + Object.keys(opts).map(function (o) { return '<option value="' + o + '"' + (o === fuel ? " selected" : "") + '>' + esc(opts[o]) + '</option>'; }).join("") + '</select>' +
        '<input type="text" inputmode="decimal" data-q="' + q.id + '" data-list="' + list + '" data-i="' + i + '" data-k="amount" value="' + val(r.amount) + '" aria-label="Amount"' + dis + '>' +
        '<select data-q="' + q.id + '" data-list="' + list + '" data-i="' + i + '" data-k="unit" aria-label="Unit"' + dis + '>' + units.map(function (u) { return '<option' + (u === unit ? " selected" : "") + '>' + u + '</option>'; }).join("") + '</select>' +
        '<button type="button" class="btn small ghost" data-del="' + q.id + '" data-list="' + list + '" data-i="' + i + '" aria-label="Remove row"' + dis + '>Remove</button></div>';
    }).join("") + '<button type="button" class="btn link" data-add="' + q.id + '" data-list="' + list + '"' + dis + '>+ Add another fuel or energy source</button></div>';
  }

  function inputs(q, a, dis) {
    var C = EIF.config, id = q.id;
    switch (q.role) {
      case "units": return q.kinds ? '<div class="grid g2 tight">' + numIn(id, "n", a.n, "in use", "Number in use", dis) + sel(id, "kind", keyed(arrToObj(q.kinds)), a.kind || q.kinds[0], "What you count", dis) + '</div>' : numIn(id, "n", a.n, "units in use", "Number in use", dis);
      case "water": return '<div class="grid g2 tight">' + numPlain(id, "amount", a.amount, "Water amount", dis) + sel(id, "unit", keyed(q.units), a.unit || Object.keys(q.units)[0], "Unit", dis) + '</div>';
      case "contamination": case "smoke": case "survival": return numIn(id, "pct", a.pct, "%", "Percentage", dis);
      case "waste": return '<div class="grid g2 tight">' + numPlain(id, "amount", a.amount, "Waste amount", dis) + sel(id, "unit", keyed(q.units), a.unit || "t", "Unit", dis) + '</div>' + sub("What kind of waste?", sel(id, "type", labelled(C.wasteTypes), a.type || q.wasteDefault || "municipal", "Waste type", dis));
      case "fuelDisplaced": case "energyUsed": return (q.perUnit ? '<p class="small muted">Per household (or unit) a year.</p>' : "") + fuelRows(q, "rows", a, dis);
      case "energyBoth": return sub("It uses", fuelRows(q, "used", a, dis)) + sub("It replaces", fuelRows(q, "replaced", a, dis));
      case "biogas": return pair(sub("Gas produced", numIn(id, "m3", a.m3, "m³", "Biogas produced", dis)), sub("Energy", numIn(id, "kwh", a.kwh, "kWh", "Energy", dis)));
      case "claimedGHG": return numIn(id, "t", a.t, "tCO₂e", "Your figure", dis) + '<label class="small" for="m-' + id + '" style="margin-top:10px">Method or standard</label><input type="text" id="m-' + id + '" data-q="' + id + '" data-k="method" value="' + val(a.method) + '"' + dis + '>';
      case "people": return q.withBiz ? pair(sub("People", numIn(id, "n", a.n, "people", "People", dis)), sub("Businesses", numIn(id, "biz", a.biz, "businesses", "Businesses", dis))) : numIn(id, "n", a.n, "people", "People", dis);
      case "lifetime": return q.withPct ? pair(sub("Lifetime", numIn(id, "years", a.years, "years", "Years", dis)), sub(q.pctLabel || "% still used", numIn(id, "pct", a.pct, "%", q.pctLabel || "Share still used", dis))) : numIn(id, "years", a.years, "years", "Years", dis);
      case "land": return '<div class="grid g2 tight">' + numIn(id, "ha", a.ha, "ha", "Hectares", dis) + sel(id, "type", labelled(C.landTypes), a.type || "restored", "Kind of change", dis) + '</div>';
      case "carbonStock": return numIn(id, "perHa", a.perHa, "tCO₂e / ha / year", "Carbon stored", dis) + '<label class="small" for="m-' + id + '" style="margin-top:10px">How it was measured</label><input type="text" id="m-' + id + '" data-q="' + id + '" data-k="method" value="' + val(a.method) + '"' + dis + '>';
      case "fertiliser": return numIn(id, "kgPerHa", a.kgPerHa, "kg N / ha / year", "Change in nitrogen", dis);
      case "irrigation": return pair(sub("Water pumped", numIn(id, "amount", a.amount, "m³", "Water pumped", dis)), sub("Change against before", numIn(id, "changePct", a.changePct, "%", "Change", dis)));
      case "activity": return '<div class="grid g2 tight">' + numPlain(id, "amount", a.amount, "Distance or output", dis) + sel(id, "unit", keyed(q.units), a.unit || "km", "Unit", dis) + '</div>';
      case "pollution": return numIn(id, "kg", a.kg, "kg PM2.5", "Fine particles avoided", dis);
      case "capacity": return pair(sub("Installed", numIn(id, "kw", a.kw, "kW", "Capacity", dis)), sub("Available", numIn(id, "hours", a.hours, "hours a day", "Hours", dis)));
      case "generation": return '<div class="grid g2 tight">' + numPlain(id, "amount", a.amount, "Electricity", dis) + sel(id, "unit", keyed(q.units), a.unit || "MWh", "Unit", dis) + '</div>';
      case "reported": return '<input type="text" data-q="' + id + '" data-k="amount" value="' + val(a.amount) + '" placeholder="' + esc(q.unitText || "") + '" aria-label="Answer"' + dis + '>';
      case "mainOutcome": return '<div class="choices">' + Object.keys(EIF.mainOutcomes).map(function (k) { var m = EIF.mainOutcomes[k]; return '<label class="choice' + (a.choice === k ? " on" : "") + '"><input type="radio" name="mo-' + id + '" data-q="' + id + '" data-k="choice" value="' + k + '"' + (a.choice === k ? " checked" : "") + '> ' + esc(m.label) + ' <span class="faint small">(' + m.unit + ')</span></label>'; }).join("") + '</div>';
      case "outcomeAmount": var mo = ((D.b["B6.1"] || {}).choice) || null; if (!mo) return '<p class="note">Pick your main outcome above first.</p>';
        return numIn(id, "amount", a.amount, EIF.mainOutcomes[mo].unit, "Amount", dis) + (mo === "waste" ? sub("What kind of waste or loss?", sel(id, "type", labelled(C.wasteTypes), a.type || "food", "Waste type", dis)) : "");
    }
    return "";
  }
  function arrToObj(arr) { var o = {}; arr.forEach(function (x) { o[x] = x; }); return o; }

  function qCard(q) {
    var a = D.b[q.id] || {}, dis = a.na ? " disabled" : "";
    var tick = TICKLESS.indexOf(q.role) < 0 ? '<fieldset class="ticks"' + dis + '><legend>How was this number measured?</legend>' + EIF.config.ticks.map(function (t) { return '<label class="tk' + (a.tick === t.id ? " on" : "") + '" title="' + esc(t.help) + '"><input type="radio" name="tick-' + q.id + '" data-q="' + q.id + '" data-k="tick" value="' + t.id + '"' + (a.tick === t.id ? " checked" : "") + dis + '>' + t.label + '</label>'; }).join("") + '</fieldset>' : "";
    var na = !q.anchor && q.role !== "mainOutcome" ? '<label class="na"><input type="checkbox" data-q="' + q.id + '" data-k="na"' + (a.na ? " checked" : "") + '> Doesn’t apply to us</label>' : "";
    return '<div class="qcard' + (a.na ? " is-na" : "") + '" id="card-' + q.id.replace(".", "-") + '"><div class="qhead"><span class="qid">' + q.id + '</span><h3>' + esc(q.q) + '</h3></div><p class="hint">' + esc(q.help) + '</p>' + inputs(q, a, dis) + '<div class="qfoot">' + tick + na + '</div></div>';
  }
  function common(id, body, egKey) {
    var q = EIF.common.questions.find(function (x) { return x.id === id; }), cl = EIF.cluster(D.cluster), eg = cl && cl.prompts && cl.prompts[egKey || id];
    return '<div class="qcard common"><div class="qhead"><span class="qid ac">' + id + '</span><h3>' + esc(q.q) + '</h3></div><p class="hint">' + esc(q.help) + '</p>' + body + (eg ? '<p class="eg">' + esc(eg) + '</p>' : "") + '</div>';
  }
  function ta(k, rows) { return '<textarea data-c="' + k + '" rows="' + (rows || 4) + '" aria-label="Your answer">' + val(D.common[k]) + '</textarea>'; }
  function cin(k, label, unit, type) { return '<div class="field"><label for="c-' + k + '">' + label + '</label>' + (unit ? '<div class="inline">' : "") + '<input id="c-' + k + '" type="text"' + (type === "num" ? ' inputmode="decimal"' : "") + ' data-c="' + k + '" value="' + val(D.common[k]) + '">' + (unit ? '<span class="unit">' + unit + '</span></div>' : "") + '</div>'; }

  /* ---------- steps ---------- */
  function suggest(text) {
    var t = String(text || "").toLowerCase(), best = null;
    EIF.clusters.forEach(function (c) { var hits = c.keywords.filter(function (k) { return t.indexOf(k) >= 0; }); if (hits.length && (!best || hits.length > best.hits.length)) best = { c: c, hits: hits }; });
    return best;
  }
  var stepHtml = {
    start: function () {
      var e = D.elig;
      return '<h2>Before you start</h2><p class="muted">The fund pays for impact that has already happened, in EIF Zone countries. Confirm all three to go on.</p>' +
        '<div class="card soft">' + [["zone", "Our technology is used in a lower-income country in the EIF Zone."], ["deployed", "Units are installed and in use today, not only in a lab or a forecast."], ["credits", "We will tell you about any carbon credits or other results-based payments for the same units."]].map(function (x) { return '<label class="check"><input type="checkbox" data-el="' + x[0] + '"' + (e[x[0]] ? " checked" : "") + '> ' + x[1] + '</label>'; }).join("") + '</div>' +
        '<h2 style="margin-top:28px">About you</h2><div class="grid g2">' +
        '<div class="field"><label for="co-name">Company name</label><input id="co-name" type="text" data-co="name" value="' + val(D.company.name) + '" autocomplete="organization"></div>' +
        '<div class="field"><label for="co-country">Country of this claim</label><select id="co-country" data-c="country"><option value="">Choose…</option>' + EIF.config.zone.map(function (c) { return '<option' + (D.common.country === c ? " selected" : "") + '>' + c + '</option>'; }).join("") + '</select></div>' +
        '<div class="field"><label for="co-contact">Contact name</label><input id="co-contact" type="text" data-co="contact" value="' + val(D.company.contact) + '" autocomplete="name"></div>' +
        '<div class="field"><label for="co-email">Email</label><input id="co-email" type="email" data-co="email" value="' + val(D.company.email) + '" autocomplete="email"></div></div>';
    },
    tech: function () {
      var sg = suggest(D.common.q1);
      return '<h2>Your technology</h2>' + common("Q1", ta("q1", 4) + '<div id="suggest">' + suggestHtml(sg) + '</div>') +
        '<fieldset class="clusterpick"><legend><span class="lbl">Which cluster fits best?</span><span class="hint">This sets the questions on the next step. You can change it later.</span></legend><div class="grid g3">' +
        EIF.clusters.map(function (c) { return '<label class="cl-opt' + (D.cluster === c.id ? " on" : "") + '"><input type="radio" name="cluster" data-cluster="' + c.id + '"' + (D.cluster === c.id ? " checked" : "") + '><span class="cl-code">' + c.code + '</span><strong>' + esc(c.name) + '</strong><span class="small muted">' + esc(c.examples.join(" · ")) + '</span></label>'; }).join("") + '</div></fieldset>' +
        common("Q2", '<div class="grid g2">' + cin("regions", "Districts or regions in this claim") + cin("since", "Year your first units went into use", "", "num") + '</div>');
    },
    numbers: function () {
      var cl = EIF.cluster(D.cluster);
      if (!cl) return '<p class="note warn">Pick a cluster on the previous step first.</p>';
      return '<h2>Your numbers · ' + esc(cl.name) + '</h2><p class="muted">Totals for ' + esc(EIF.config.claimPeriod) + '. Mark how each number was measured: metered and sampled numbers move you up the evidence ladder.</p>' +
        common("Q3", '<div class="grid g2">' + cin("unitsTotal", "Units sold or installed in total", "units", "num") + '</div><label class="small" for="c-q3">How do you know how many still work?</label><textarea id="c-q3" data-c="q3" rows="3">' + val(D.common.q3) + '</textarea>') +
        '<p class="note small">' + esc(cl.research.note) + '</p>' + cl.questions.map(qCard).join("");
    },
    how: function () {
      return '<h2>How you know</h2><p class="muted">In your own words. The fund’s AI reads these answers to fill the evidence fields, which you confirm on the last step.</p>' +
        common("Q4", ta("q4", 3)) + common("Q5", ta("q5", 3)) + common("Q6", ta("q6", 5)) +
        common("Q7", '<div class="choices">' + EIF.config.additionality.map(function (o) { return '<label class="choice' + (D.common.additionality === o.id ? " on" : "") + '"><input type="radio" name="add" data-c="additionality" value="' + o.id + '"' + (D.common.additionality === o.id ? " checked" : "") + '> ' + esc(o.label) + '</label>'; }).join("") + '</div><label class="small" for="c-q7" style="margin-top:10px">Why?</label><textarea id="c-q7" data-c="q7" rows="2">' + val(D.common.q7) + '</textarea>') +
        common("Q8", ta("q8", 2)) + common("Q9", ta("q9", 3)) +
        '<div class="qcard"><div class="qhead"><span class="qid ac">Files</span><h3>Evidence</h3></div><p class="hint">Meter exports, spot-check logs, survey reports, lab results. In this prototype files stay on your device: only their names and fingerprints (SHA-256) are saved.</p>' +
        '<label class="drop"><input type="file" id="files" multiple> <strong>Choose files</strong> or drop them here</label>' +
        (D.evidence.length ? '<table class="tbl ev"><thead><tr><th>File</th><th>Supports</th><th></th></tr></thead><tbody>' + D.evidence.map(function (f, i) { return '<tr><td><strong>' + esc(f.name) + '</strong><div class="faint small mono">' + esc((f.hash || "").slice(0, 16)) + '…</div></td><td><select data-ev="' + i + '" aria-label="Which answer it supports"><option value="">General</option>' + supports().map(function (s) { return '<option' + (f.q === s ? " selected" : "") + '>' + s + '</option>'; }).join("") + '</select></td><td class="r"><button type="button" class="btn small ghost" data-evdel="' + i + '">Remove</button></td></tr>'; }).join("") + '</tbody></table>' : "") + '</div>';
    },
    business: function () {
      var cm = D.common;
      return '<h2>Business</h2>' + common("Q10", '<div class="grid g2">' + cin("revenue", "Revenue", "$", "num") + cin("netProfit", "Net profit (negative for a loss)", "$", "num") + cin("unitsSoldYear", "Units sold this year", "units", "num") + cin("avgPrice", "Average price to the customer", "$", "num") + cin("growthPct", "Expected growth next year", "%", "num") + cin("creditsT", "Carbon credits already sold for these units", "tCO₂e", "num") + '</div>' +
        '<span class="lbl">How is the business funded?</span><div class="choices">' + EIF.common.funding.map(function (f) { var on = (cm.funding || []).indexOf(f.id) >= 0; return '<label class="choice' + (on ? " on" : "") + '"><input type="checkbox" data-cf="' + f.id + '"' + (on ? " checked" : "") + '> ' + esc(f.label) + '</label>'; }).join("") + '</div>' +
        '<label for="c-plans" style="margin-top:14px">Plans</label><textarea id="c-plans" data-c="plans" rows="3">' + val(cm.plans) + '</textarea>');
    },
    review: function () {
      var ap = appNow(), a = EIF.engine.assess(ap), e = effective(), canClaude = !!(window.claude && window.claude.use);
      var errs = a.checks.filter(function (c) { return c.sev === "error"; });
      return '<h2>Review and submit</h2>' +
        '<h3 style="margin-top:8px">Fields the AI filled from your answers</h3><p class="muted small">These classify your evidence and set your rung on the ladder. Change any that are wrong; the source shows where each came from.</p>' +
        '<div class="aifill row">' + (canClaude ? '<button type="button" class="btn small" id="askClaude">Ask Claude to check these</button>' : '<span class="chip">Filled by the keyword reader</span>') + '<span id="claudeMsg" class="small muted"></span></div>' +
        '<table class="tbl fields stack"><thead><tr><th>Field</th><th>Value</th><th>Source</th></tr></thead><tbody>' + EIF.common.fields.map(function (f) {
          var s = e.src[f.id] || {}; return '<tr><td><strong>' + esc(f.label) + '</strong>' + (f.ladder ? ' <span class="faint small">ladder</span>' : "") + '</td><td><select data-field="' + f.id + '" aria-label="' + esc(f.label) + '">' + Object.keys(f.options).map(function (o) { return '<option value="' + o + '"' + (e.fields[f.id] === o ? " selected" : "") + '>' + esc(f.options[o]) + '</option>'; }).join("") + '</select></td><td class="small"><span class="chip ' + (s.how === "claude" ? "ai" : s.how === "you" ? "green" : "") + '">' + (s.how === "claude" ? "Claude" : s.how === "you" ? "You" : "Keyword reader") + '</span> ' + (s.src ? '“' + esc(s.src) + '”' : '<span class="faint">No clear sentence found</span>') + '</td></tr>'; }).join("") + '</tbody></table>' +
        '<h3 style="margin-top:26px">What a reviewer will look at</h3><ul class="checks">' + a.checks.map(checkLi).join("") + '</ul>' +
        '<div class="card soft" style="margin-top:22px"><label class="check"><input type="checkbox" data-decl="1"' + (D.declared ? " checked" : "") + '> I confirm these answers are accurate to the best of our knowledge, and that the fund may visit a sample of units and ask for the underlying records.</label>' +
        (errs.length ? '<p class="note error">Fix ' + errs.length + ' problem' + (errs.length > 1 ? "s" : "") + ' above before submitting.</p>' : "") +
        '<button type="button" class="btn primary" id="submitApp"' + (errs.length ? " disabled" : "") + '>Submit application</button></div>';
    }
  };
  function suggestHtml(sg) { return sg ? '<p class="note ai small">Suggested cluster: <strong>' + esc(sg.c.name) + '</strong> (you mentioned ' + sg.hits.slice(0, 3).map(function (h) { return "“" + esc(h) + "”"; }).join(", ") + ').' + (D.cluster !== sg.c.id ? ' <button type="button" class="btn link" data-usecl="' + sg.c.id + '">Use it</button>' : "") + '</p>' : ""; }
  function supports() { var cl = EIF.cluster(D.cluster); return ["Q3", "Q6", "Q9", "Q10"].concat(cl ? cl.questions.map(function (q) { return q.id; }) : []); }
  function checkLi(c) { var ic = c.sev === "error" ? "✕" : c.sev === "warn" ? "!" : "✓"; return '<li class="ck ' + c.sev + '"><span class="ic" aria-hidden="true">' + ic + '</span><span>' + (c.q ? '<span class="qid sm">' + esc(c.q) + '</span> ' : "") + esc(c.text) + '</span></li>'; }

  /* ---------- live panel ---------- */
  function live() {
    var el = UI.$("#live"); if (!el) return;
    var cl = EIF.cluster(D.cluster);
    if (!cl || D.step < 2) { el.innerHTML = '<h2>Your impact</h2><p class="muted small">Once you pick a cluster and give your numbers, your impact appears here as you type.</p><div class="ghostlines"><span></span><span></span><span></span></div>'; return; }
    var a = EIF.engine.assess(appNow()), outs = EIF.engine.OUT.filter(function (o) { return a.effect[o] > 0; });
    var warns = a.checks.filter(function (c) { return c.sev !== "ok"; }).length;
    el.innerHTML = '<h2>Your impact so far</h2><p class="muted small">Payable this round, after evidence and additionality. Updates as you type.</p>' +
      (outs.length ? outs.map(function (o) { var O = EIF.config.outcomes[o]; return '<div class="lv" style="--c:var(--c-' + o + ')"><div class="lv-l">' + esc(O.label) + '</div><div class="lv-v"><span class="num">' + UI.outVal(o, a.payable[o]) + '</span> <small>' + O.unit + '</small></div><div class="lv-s small faint">of ' + UI.outVal(o, a.effect[o]) + ' calculated</div></div>'; }).join("") : '<p class="note small">No outcome yet. Answer a fuel, water, waste, land or health question.</p>') +
      '<div class="lv-ev"><div class="spread"><span class="lbl small" style="margin:0">Evidence</span><span class="small">Rung ' + a.rung + ' of 6 · ±' + a.band + '%</span></div><div class="stairs" aria-hidden="true">' + EIF.config.ladder.map(function (l, i) { return '<i class="' + (a.tests[l.id] ? "on" : "") + (i < a.rung ? " r" : "") + '" style="height:' + (8 + i * 5) + 'px"></i>'; }).join("") + '</div></div>' +
      '<div class="lv-est"><span class="small">Indicative reward</span><strong class="num">' + (a.payableNow && a.estimate.mid > 0 ? EIF.money(a.estimate.low) + '–' + EIF.money(a.estimate.high) : "Not payable yet") + '</strong>' + (!a.payableNow ? '<span class="small muted">Needs observed data (rung 2). The “How you know” step sets this.</span>' : "") + '</div>' +
      (warns ? '<p class="small"><span class="chip amber">' + warns + ' to look at</span> See them on the last step.</p>' : "");
  }

  /* ---------- render ---------- */
  function render(keepScroll) {
    var y = window.scrollY, cur = STEPS[D.step].id;
    main.innerHTML = '<section class="page apply"><div class="wrap">' +
      '<div class="apply-top spread"><div><div class="kicker">Application · ' + esc(EIF.config.round) + '</div><h1>' + esc(D.company.name || "New application") + '</h1></div>' +
      '<div class="samplebar"><label for="smp" class="small">Fill with a sample</label><div class="row"><select id="smp">' + EIF.samples.map(function (s) { return '<option value="' + s.id + '"' + (D.sampleOf === s.id ? " selected" : "") + '>' + esc(s.company.name) + ' · ' + esc(s.tag) + '</option>'; }).join("") + '</select><button type="button" class="btn small" id="loadSmp">Load</button><button type="button" class="btn small ghost" id="clearAll">Start over</button></div></div></div>' +
      '<div class="apply-grid"><nav class="rail" aria-label="Application steps"><ol>' + STEPS.map(function (s, i) { var st = i === D.step ? "cur" : i <= D.maxStep ? "done" : "todo"; return '<li class="' + st + '"><button type="button" data-jump="' + i + '"' + (i > D.maxStep ? " disabled" : "") + (i === D.step ? ' aria-current="step"' : "") + '><span class="dot">' + (i + 1) + '</span>' + s.label + '</button></li>'; }).join("") + '</ol></nav>' +
      '<form class="stepform" novalidate>' + stepHtml[cur]() + '<div id="stepErr"></div><div class="stepnav">' + (D.step > 0 ? '<button type="button" class="btn ghost" id="back">Back</button>' : '<span></span>') + (D.step < STEPS.length - 1 ? '<button type="button" class="btn primary" id="next">Continue</button>' : "") + '</div></form>' +
      '<aside class="live" id="live" aria-live="polite"></aside></div></div></section>';
    live();
    if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
  }

  function stepErrors() {
    var e = [], cur = STEPS[D.step].id;
    if (cur === "start") { if (!(D.elig.zone && D.elig.deployed && D.elig.credits)) e.push("Confirm all three statements. The fund cannot pay for impact outside the EIF Zone or from units not yet in use."); if (!D.company.name) e.push("Add your company name."); if (!D.common.country) e.push("Choose the country of this claim."); }
    if (cur === "tech") { if (!String(D.common.q1 || "").trim()) e.push("Answer Q1: what your technology does."); if (!D.cluster) e.push("Pick a cluster."); }
    if (cur === "numbers") { var cl = EIF.cluster(D.cluster); if (!num(D.common.unitsTotal)) e.push("Give the number of units sold or installed (Q3)."); var uq = cl && cl.questions.find(function (q) { return q.role === "units"; }); if (uq && num((D.b[uq.id] || {}).n) === null) e.push("Give the number in use (" + uq.id + ")."); }
    return e;
  }
  function move(to) {
    if (to > D.step) { var e = stepErrors(); if (e.length) { UI.$("#stepErr").innerHTML = '<div class="note error" role="alert">' + e.map(esc).join("<br>") + '</div>'; return; } }
    D.step = Math.max(0, Math.min(STEPS.length - 1, to)); D.maxStep = Math.max(D.maxStep, D.step); save(); render();
  }

  /* ---------- events ---------- */
  function setB(t, v) {
    var q = t.dataset.q, k = t.dataset.k, a = D.b[q] = D.b[q] || {};
    if (t.dataset.list) { var list = a[t.dataset.list] = a[t.dataset.list] || [{}], i = +t.dataset.i; list[i] = list[i] || {}; list[i][k] = v; if (k === "fuel") { var u = Object.keys(EIF.config.fuels[v].units); list[i].unit = u[u.length > 1 && EIF.config.fuels[v].base === "t" ? 1 : 0]; } if (k === "unit" || k === "amount") { var fsel = main.querySelector('[data-q="' + q + '"][data-list="' + t.dataset.list + '"][data-i="' + i + '"][data-k="fuel"]'); if (fsel && !list[i].fuel) list[i].fuel = fsel.value; var usel = main.querySelector('[data-q="' + q + '"][data-list="' + t.dataset.list + '"][data-i="' + i + '"][data-k="unit"]'); if (usel && !list[i].unit) list[i].unit = usel.value; } }
    else a[k] = v;
    var qq = (EIF.cluster(D.cluster) || { questions: [] }).questions.find(function (x) { return x.id === q; });
    if (qq && ["amount", "n", "pct", "years", "kw", "m3", "ha", "kg", "perHa", "kgPerHa"].indexOf(k) >= 0 && !a.unit && qq.units) a.unit = Object.keys(qq.units)[0];
    if (qq && qq.role === "waste" && !a.type) a.type = qq.wasteDefault || "municipal";
    if (qq && qq.kinds && !a.kind) a.kind = qq.kinds[0];
    if (qq && qq.role === "land" && !a.type) a.type = "restored";
  }
  function onInput(e) {
    var t = e.target, v = t.type === "checkbox" ? t.checked : t.value, rerender = false;
    if (t.dataset.co) D.company[t.dataset.co] = v;
    else if (t.dataset.el) D.elig[t.dataset.el] = v;
    else if (t.dataset.cf) { var f = D.common.funding = D.common.funding || []; var i = f.indexOf(t.dataset.cf); if (v && i < 0) f.push(t.dataset.cf); if (!v && i >= 0) f.splice(i, 1); t.closest(".choice").classList.toggle("on", v); }
    else if (t.dataset.c) { D.common[t.dataset.c] = v; if (t.dataset.c === "q1" && e.type === "input") { var s = UI.$("#suggest"), nh = suggestHtml(suggest(v)); if (s && s.innerHTML !== nh) s.innerHTML = nh; } if (t.dataset.c === "additionality") rerender = true; }
    else if (t.dataset.cluster && e.type === "change") { D.cluster = t.dataset.cluster; rerender = true; }
    else if (t.dataset.q) { setB(t, v); if (e.type === "change" && (t.dataset.k === "na" || t.dataset.k === "fuel" || t.dataset.k === "choice" || t.dataset.k === "tick")) rerender = true; }
    else if (t.dataset.field) { D.fields[t.dataset.field] = v; D.touched[t.dataset.field] = true; rerender = true; }
    else if (t.dataset.decl) D.declared = v;
    else if (t.dataset.ev !== undefined) D.evidence[+t.dataset.ev].q = v;
    else return;
    if (t.dataset.co === "name") { var h = main.querySelector(".apply-top h1"); if (h) h.textContent = v || "New application"; }
    save();
    if (rerender && e.type === "change") render(true); else live();
  }
  async function addFiles(files) {
    for (var i = 0; i < files.length; i++) {
      var f = files[i], hash = "";
      try { var buf = await f.arrayBuffer(); var d = await crypto.subtle.digest("SHA-256", buf); hash = Array.from(new Uint8Array(d)).map(function (b) { return b.toString(16).padStart(2, "0"); }).join(""); }
      catch (e) { hash = EIF.sha256(f.name + "|" + f.size + "|" + f.lastModified); }
      D.evidence.push({ name: f.name, size: f.size, hash: hash, q: "" });
    }
    save(); render(true);
  }
  async function submit() {
    if (!D.declared) { UI.toast("Tick the declaration first."); return; }
    var ap = appNow(); ap.id = "EIF-" + Math.random().toString(36).slice(2, 7).toUpperCase(); ap.status = "submitted"; ap.submitted = new Date().toISOString(); ap.preview = false;
    delete ap.step; delete ap.maxStep; delete ap.touched; delete ap.claude;
    try { await EIF.store.put(ap); } catch (e) { UI.toast(e.message); return; }
    EIF.store.clearDraft(); D = null; location.hash = "#impact-" + ap.id;
  }

  UI.route("apply", function (m) {
    main = m;
    if (UI.pendingSample) { var s = EIF.samples.find(function (x) { return x.id === UI.pendingSample; }); UI.pendingSample = null; if (s) { D = loadSample(s); } }
    if (!D) D = EIF.store.draft() || blank();
    if (UI.pendingCluster) { D.cluster = UI.pendingCluster; UI.pendingCluster = null; }
    render();
    m.addEventListener("input", onInput); m.addEventListener("change", onInput);
    m.addEventListener("click", function (e) {
      var t = e.target.closest("button,[data-jump]"); if (!t) return;
      if (t.id === "next") move(D.step + 1); else if (t.id === "back") move(D.step - 1);
      else if (t.dataset.jump !== undefined) move(+t.dataset.jump);
      else if (t.dataset.add) { var a = D.b[t.dataset.add] = D.b[t.dataset.add] || {}; (a[t.dataset.list] = a[t.dataset.list] || [{}]).push({}); save(); render(true); }
      else if (t.dataset.del) { var b = D.b[t.dataset.del] || {}, l = b[t.dataset.list] || []; l.splice(+t.dataset.i, 1); save(); render(true); }
      else if (t.dataset.usecl) { D.cluster = t.dataset.usecl; save(); render(true); }
      else if (t.dataset.evdel !== undefined) { D.evidence.splice(+t.dataset.evdel, 1); save(); render(true); }
      else if (t.id === "loadSmp") { var s = EIF.samples.find(function (x) { return x.id === UI.$("#smp").value; }); D = loadSample(s); save(); render(); UI.toast("Loaded " + s.company.name + ". Every step is filled in; look around, then submit."); }
      else if (t.id === "clearAll") { if (t.dataset.armed) { D = blank(); EIF.store.clearDraft(); render(); UI.toast("Cleared."); } else { t.dataset.armed = "1"; t.textContent = "Click again to clear"; setTimeout(function () { if (t.isConnected) { delete t.dataset.armed; t.textContent = "Start over"; } }, 3000); } }
      else if (t.id === "askClaude") { var msg = UI.$("#claudeMsg"); t.disabled = true; msg.textContent = "Asking Claude…"; EIF.ai.claude(appNow()).then(function (r) { D.claude = r; save(); render(true); UI.toast("Claude filled " + Object.keys(r).length + " fields. Your own choices were kept."); }, function (err) { t.disabled = false; msg.textContent = err.message; }); }
      else if (t.id === "submitApp") submit();
    });
    m.addEventListener("change", function (e) { if (e.target.id === "files") addFiles(e.target.files); });
    m.addEventListener("dragover", function (e) { if (e.target.closest(".drop")) { e.preventDefault(); e.target.closest(".drop").classList.add("over"); } });
    m.addEventListener("drop", function (e) { var d = e.target.closest(".drop"); if (d) { e.preventDefault(); addFiles(e.dataTransfer.files); } });
  });
  function loadSample(s) { var ap = UI.fromSample(s, false); var d = blank(); Object.keys(ap).forEach(function (k) { d[k] = ap[k]; }); d.fields = {}; d.touched = {}; Object.keys(s.fields).forEach(function (k) { var r = EIF.ai.rules(ap)[k]; if (!r || r.value !== s.fields[k]) { d.fields[k] = s.fields[k]; d.touched[k] = true; } }); d.step = 1; d.maxStep = STEPS.length - 1; d.declared = false; d.status = "draft"; d.preview = false; return d; }
  UI.applyReset = function () { D = null; };
})();
