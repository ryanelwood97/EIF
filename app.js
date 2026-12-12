/* =====================================================================
   APP SHELL · router, shared helpers, Home, My applications, How scoring works
   Routes (plain hash names): #home #apply #mine #how #impact-<id>
   ===================================================================== */
(function () {
  var UI = EIF.ui = {};
  UI.esc = function (s) { return String(s === null || s === undefined ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var esc = UI.esc;
  UI.$ = function (sel, root) { return (root || document).querySelector(sel); };
  UI.toast = function (msg) { var t = UI.$("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(UI._tt); UI._tt = setTimeout(function () { t.classList.remove("show"); }, 3200); };
  UI.outVal = function (o, v) { var O = EIF.config.outcomes[o]; return EIF.fmt(v, v < 10 && o === "health" ? 1 : O.dp); };
  UI.statusChip = function (app) { return app.status === "submitted" ? '<span class="chip green">Submitted · awaiting verification</span>' : app.preview ? '<span class="chip ai">Sample preview</span>' : '<span class="chip amber">Draft</span>'; };
  UI.byId = function (id) { if (id.indexOf("S-") === 0) { var s = EIF.samples.find(function (x) { return x.id === id; }); return s ? UI.fromSample(s, true) : null; } return EIF.store.get(id); };
  UI.fromSample = function (s, preview) {
    var app = JSON.parse(JSON.stringify({ id: s.id, cluster: s.cluster, company: s.company, common: s.common, b: s.b, fields: s.fields, evidence: s.evidence }));
    app.fieldSrc = {}; var r = EIF.ai.rules(app); Object.keys(r).forEach(function (k) { app.fieldSrc[k] = { how: r[k].how, src: r[k].src }; });
    app.evidence = (app.evidence || []).map(function (e) { return { name: e.name, q: e.q, size: 0, hash: EIF.sha256(s.id + "|" + e.name), demo: true }; });
    app.status = preview ? "preview" : "draft"; app.preview = !!preview; app.sampleOf = s.id; app.elig = { zone: true, deployed: true, credits: true };
    return app;
  };

  var routes = {};
  UI.route = function (name, fn) { routes[name] = fn; };
  function go() {
    var h = (location.hash || "#home").slice(1), base = h.indexOf("impact-") === 0 ? "impact" : h;
    var fn = routes[base] || routes.home, old = UI.$("#app"), main = old.cloneNode(false);
    old.parentNode.replaceChild(main, old);   // fresh element: no listeners left over from the last page
    document.querySelectorAll("nav.main a").forEach(function (a) { a.setAttribute("aria-current", a.getAttribute("href") === "#" + (base === "impact" ? "mine" : base) ? "page" : "false"); });
    var tt = UI.$("#toast"); if (tt && !UI._keepToast) tt.classList.remove("show"); UI._keepToast = false;
    main.innerHTML = ""; fn(main, h.slice(7)); main.focus({ preventScroll: true }); window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", go);
  UI.go = go;

  /* ---------------- Home ---------------- */
  UI.receipt = function (app, a) {
    var cl = EIF.cluster(app.cluster), lines = EIF.engine.OUT.filter(function (o) { return a.payable[o] > 0; });
    return '<div class="receipt" aria-label="Sample impact statement"><div class="r-head"><span>Impact statement</span><span>' + esc(EIF.config.round) + '</span></div>' +
      '<div class="r-co">' + esc(app.company.name) + '</div><div class="r-sub">' + esc(cl.name) + ' · ' + esc(app.common.country) + '</div>' +
      '<dl><div><dt>Installed</dt><dd class="num">' + EIF.fmt(a.raw.total) + '</dd></div><div><dt>In use</dt><dd class="num">' + EIF.fmt(a.raw.inUse) + ' <small>(' + EIF.fmt(a.raw.share * 100, 0) + '%)</small></dd></div>' +
      lines.map(function (o) { var O = EIF.config.outcomes[o]; return '<div class="r-out" style="--c:var(--c-' + o + ')"><dt>' + esc(O.label) + '</dt><dd class="num">' + UI.outVal(o, a.payable[o]) + ' <small>' + O.unit + '</small></dd></div>'; }).join("") +
      '<div><dt>Evidence</dt><dd>Rung ' + a.rung + ' of 6 · ±' + a.band + '%</dd></div></dl>' +
      '<div class="r-total"><span>Indicative reward</span><strong class="num">' + EIF.money(a.estimate.low) + '–' + EIF.money(a.estimate.high) + '</strong></div><div class="r-foot">Sample company · simulated figures</div></div>';
  };

  UI.route("home", function (main) {
    var s = EIF.samples[0], app = UI.fromSample(s, true), a = EIF.engine.assess(app);
    main.innerHTML =
      '<section class="hero"><div class="wrap hero-grid"><div class="hero-copy">' +
      '<div class="kicker">Ecological Impact Fund · ' + esc(EIF.config.round) + '</div>' +
      '<h1>Show what your green technology changes, in numbers</h1>' +
      '<p class="lede">Answer ten questions every applicant answers, then eight or nine for your kind of technology. Your impact takes shape beside the form as you type, with what it could earn.</p>' +
      '<div class="row"><a class="btn primary" href="#apply">Start an application</a><a class="btn ghost" href="#impact-' + s.id + '">See a finished example</a></div>' +
      '<ul class="facts"><li><strong>About 25 minutes</strong> with your numbers to hand</li><li><strong>Saved as you go</strong> in this browser</li><li><strong>One method</strong> for every technology</li></ul>' +
      '</div>' + UI.receipt(app, a) + '</div></section>' +
      '<section class="band"><div class="wrap"><h2>How it works</h2><ol class="steps4">' +
      [["Tell us what it does", "Your answer places you in one of six clusters. The questions after that fit your technology."],
       ["Give totals you already track", "Units in use, fuel replaced, water treated, waste kept out. Mark each number metered, sampled or estimated."],
       ["Say how you know", "Your evidence sets how much of your impact can be paid now. Better evidence, smaller discount."],
       ["See your impact", "Outcomes in their own units, how each was worked out, and an indicative reward."]].map(function (x) { return '<li><h3>' + x[0] + '</h3><p>' + x[1] + '</p></li>'; }).join("") +
      '</ol></div></section>' +
      '<section class="band alt"><div class="wrap"><h2>Six clusters, one scoring method</h2><p class="muted">The clusters follow the research team\'s review of 151 studies. Pick yours to start, or let your first answer pick it.</p><div class="grid g3 clusters">' +
      EIF.clusters.map(function (c) { return '<a class="cl-card" href="#apply" data-cluster="' + c.id + '"><span class="cl-code">' + c.code + '</span><h3>' + esc(c.name) + '</h3><p>' + esc(c.blurb) + '</p><span class="faint small">' + c.papers + ' studies · ' + c.questions.length + ' questions</span></a>'; }).join("") +
      '</div></div></section>' +
      '<section class="band"><div class="wrap"><h2>Sample applications</h2><p class="muted">Simulated companies across every cluster. Open the impact statement, or load the answers into the form to see how they were given.</p>' +
      '<table class="samples stack"><thead><tr><th>Company</th><th>Cluster</th><th>Evidence</th><th class="r">Indicative reward</th><th></th></tr></thead><tbody>' +
      EIF.samples.map(function (x) { var ap = UI.fromSample(x, true), as = EIF.engine.assess(ap); return '<tr><td><strong>' + esc(x.company.name) + '</strong> <span class="chip' + (x.tag.indexOf("Case study") === 0 ? " green" : x.tag === "Weak evidence" ? " red" : "") + '">' + esc(x.tag) + '</span></td><td>' + esc(EIF.cluster(x.cluster).name) + '</td><td>Rung ' + as.rung + ' · ±' + as.band + '%</td><td class="r num">' + (as.payableNow ? EIF.money(as.estimate.low) + '–' + EIF.money(as.estimate.high) : "Not payable yet") + '</td><td class="r"><a class="btn small ghost" href="#impact-' + x.id + '">Impact</a> <a class="btn small ghost" href="#apply" data-sample="' + x.id + '">Load answers</a></td></tr>'; }).join("") +
      '</tbody></table></div></section>';
    main.addEventListener("click", function (e) {
      var t = e.target.closest("[data-cluster],[data-sample]"); if (!t) return;
      if (t.dataset.cluster) UI.pendingCluster = t.dataset.cluster;
      if (t.dataset.sample) UI.pendingSample = t.dataset.sample;
    });
  });

  /* ---------------- My applications ---------------- */
  UI.route("mine", function (main) {
    var only = UI.onlyMine !== false, list = EIF.store.all().filter(function (x) { return !only || x.owner === EIF.store.me; }), d = EIF.store.draft();
    main.innerHTML = '<section class="page"><div class="wrap"><div class="spread"><div><h1>Applications</h1><p class="muted">' + (EIF.store.mode === "claude" ? "Saved to this page's shared database, so the fund team can see them." : "Saved in this browser. Export to Excel to hand them to the fund team.") + '</p></div>' +
      '<div class="row"><label class="check small"><input type="checkbox" id="onlyMine"' + (only ? " checked" : "") + '> Only mine</label><button class="btn ghost small" id="xAll">Export all to Excel</button></div></div>' +
      (d && d.company && (d.company.name || d.common.q1) ? '<div class="card draftcard spread"><div><span class="chip amber">Unsent draft</span> <strong>' + esc(d.company.name || "Untitled") + '</strong> <span class="muted">· step ' + ((d.step || 0) + 1) + ' of 6</span></div><a class="btn primary small" href="#apply">Continue</a></div>' : "") +
      (list.length ? '<div class="grid g2 applist">' + list.map(function (x) { var a = EIF.engine.assess(x); return '<a class="card appcard" href="#impact-' + esc(x.id) + '"><div class="spread"><strong>' + esc(x.company.name) + '</strong>' + UI.statusChip(x) + '</div><div class="muted small">' + esc((EIF.cluster(x.cluster) || {}).name || "") + ' · ' + esc(x.common.country || "") + ' · ' + esc(x.id) + '</div><div class="mini">' +
        EIF.engine.OUT.filter(function (o) { return a.payable[o] > 0; }).map(function (o) { return '<span style="--c:var(--c-' + o + ')"><b class="num">' + UI.outVal(o, a.payable[o]) + '</b> ' + EIF.config.outcomes[o].unit + '</span>'; }).join("") + '</div><div class="small">Rung ' + a.rung + ' · ±' + a.band + '% · ' + (a.payableNow ? EIF.money(a.estimate.low) + '–' + EIF.money(a.estimate.high) : "not payable yet") + '</div></a>'; }).join("") + '</div>'
        : '<div class="card empty"><h3>No submitted applications yet</h3><p class="muted">Start one, or load a sample on the Apply page and submit it to see how it appears here.</p><a class="btn primary" href="#apply">Start an application</a></div>') +
      '</div></section>';
    UI.$("#onlyMine", main).addEventListener("change", function (e) { UI.onlyMine = e.target.checked; go(); });
    UI.$("#xAll", main).addEventListener("click", function () { var l = EIF.store.all(); if (!l.length) { UI.toast("Nothing to export yet."); return; } EIF.excel.exportAll(l).then(function () { UI.toast("Excel file ready."); }, function (e) { UI.toast(e.message); }); });
  });

  /* ---------------- How scoring works ---------------- */
  UI.route("how", function (main) {
    var C = EIF.config, f = C.fuels;
    main.innerHTML = '<section class="page"><div class="wrap narrow"><div class="kicker">Method</div><h1>How your impact is scored</h1>' +
      '<p class="lede">Every application goes through the same five steps, whatever the technology. Different outcomes are valued separately and never added together, so a large volume of water never crowds out tonnes of CO₂e.</p>' +
      '<ol class="howlist"><li><h3>Outcomes in their own units</h3><p>Your cluster answers become greenhouse gases (tCO₂e), healthy years of life (DALYs), water (m³), land (ha) and waste (tonnes). Effect = units in use × change × a local harm factor. Lower-harm material counts for less: a tonne of manure counts as ' + C.wasteTypes.manure.w + ' of a tonne of mixed waste.</p></li>' +
      '<li><h3>Checks</h3><p>The fund recalculates greenhouse gases from your fuel and energy answers and uses the lower of your figure and ours. Physical limits (biogas output, installed capacity, fuel per km) and research ranges for share in use are checked too.</p></li>' +
      '<li><h3>Evidence ladder and band</h3><p>Six tests set how much of your effect can be paid now. Each test passed narrows the band. Nothing is paid below rung ' + C.band.minRungToPay + '.</p>' +
      '<table class="tbl"><thead><tr><th>Rung</th><th>Test</th><th class="r">Band cut</th></tr></thead><tbody>' + C.ladder.map(function (l, i) { return '<tr><td>' + (i + 1) + '</td><td><strong>' + l.label + '.</strong> ' + l.plain + '</td><td class="r">' + (C.band.cuts[l.id] ? "−" + C.band.cuts[l.id] + " pts" : "–") + '</td></tr>'; }).join("") + '</tbody></table><p class="small muted">The band starts at ±' + C.band.base + '% and never goes below ±' + C.band.floor + '%. You are paid on the lower end: effect × (1 − band).</p></li>' +
      '<li><h3>Additionality</h3><p>Your answer to Q7 (what would have happened anyway) scales the effect: from 1.0 if almost nobody would have switched, to 0.5 if about half would have.</p></li>' +
      '<li><h3>Indicative reward</h3><p>Payable outcomes × last round\'s price for each outcome, shown as a range of ±' + (C.estimateSpread * 100) + '%. Final prices are set when the round closes and depend on how much impact all applicants prove.</p></li></ol>' +
      '<h2>Fund defaults</h2><p class="muted small">Illustrative until the research team sets them. Reviewers can replace any default with better local data.</p>' +
      '<table class="tbl"><thead><tr><th>Fuel or energy replaced</th><th class="r">tCO₂e per unit</th></tr></thead><tbody>' + Object.keys(f).map(function (k) { var x = f[k]; return '<tr><td>' + x.label + '</td><td class="r num">' + (x.grid ? "country grid factor per kWh" : EIF.fmt(x.co2, x.co2 < 0.01 ? 5 : 3) + " per " + x.base + (x.nrb ? " × share of wood not regrown" : "")) + '</td></tr>'; }).join("") + '</tbody></table>' +
      '<table class="tbl"><thead><tr><th>Health pathway</th><th class="r">DALYs</th></tr></thead><tbody><tr><td>Safe drinking water, per person a year</td><td class="r num">' + C.health.safeWater + ' × contamination removed</td></tr><tr><td>Cleaner kitchen air, per person a year</td><td class="r num">' + C.health.cleanCooking + ' × smoke removed (default ' + C.health.defaultSmokeCut * 100 + '%)</td></tr><tr><td>Kerosene lamps replaced, per person a year</td><td class="r num">' + C.health.cleanLight + '</td></tr><tr><td>Outdoor PM2.5 avoided, per kg</td><td class="r num">' + C.health.pm25PerKg + '</td></tr></tbody></table>' +
      '<table class="tbl"><thead><tr><th>Waste type</th><th class="r">Harm weight</th></tr></thead><tbody>' + Object.keys(C.wasteTypes).map(function (k) { return '<tr><td>' + C.wasteTypes[k].label + '</td><td class="r num">' + C.wasteTypes[k].w + '</td></tr>'; }).join("") + '</tbody></table>' +
      '<h2>The questions for each cluster</h2>' + EIF.clusters.map(function (c) { return '<details class="qset"><summary><strong>' + c.code + ' · ' + esc(c.name) + '</strong> <span class="muted small">' + c.questions.length + ' questions</span></summary><ol>' + c.questions.map(function (q) { return '<li><strong>' + q.id + '</strong> ' + esc(q.q) + '</li>'; }).join("") + '</ol></details>'; }).join("") +
      '</div></section>';
  });

  /* ---------------- boot ---------------- */
  /* Phone tables: label each cell with its column heading (used by .stack). */
  new MutationObserver(function () { document.querySelectorAll(".stack td:not([data-l])").forEach(function (c) { var i = 0, p = c; while ((p = p.previousElementSibling)) i += p.colSpan; var h = c.closest("table").rows[0].cells[i]; c.dataset.l = h ? h.textContent : ""; }); }).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", function () {
    EIF.store.onChange(function () { var m = UI.$("#storeMode"); if (m) m.textContent = EIF.store.mode === "claude" ? "Saving to the shared fund database" : "Saving in this browser"; });
    EIF.store.init().then(function () { var h = (location.hash || "#home").slice(1); if (h === "mine" || h.indexOf("impact-") === 0) go(); });
    go();
  });
})();
