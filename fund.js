/* =====================================================================
   FUND LEDGER PAGE (#fund) · back end, for the fund team only
   Closes a round over the sample applicants or the submitted ones, shows
   the pots, rewards by applicant and cluster, every journal entry and the
   trial balance, and exports them to Excel.
   ===================================================================== */
(function () {
  var UI = EIF.ui, esc = UI.esc;
  var state = { source: "samples", pool: null, cap: null, ret: null };
  function $m(v) { return "$" + Math.round(v || 0).toLocaleString("en-US"); }
  function price(v) { return v >= 100 ? "$" + EIF.fmt(v, 0) : "$" + EIF.fmt(v, 2); }
  function appsFor(src) {
    if (src === "submitted") return EIF.store.all().filter(function (a) { return a.status === "submitted"; });
    return EIF.samples.map(function (s) { var a = UI.fromSample(s, true); a.status = "submitted"; return a; });
  }

  UI.route("fund", function (main) {
    var C = EIF.config, OUT = EIF.engine.OUT;
    state.pool = state.pool || C.pool; state.cap = state.cap || C.priceCapMultiple; state.ret = state.ret === null ? C.retentionPct : state.ret;
    var apps = appsFor(state.source), nSub = appsFor("submitted").length;
    var R = apps.length ? EIF.ledger.close(apps, { pool: state.pool, capMultiple: state.cap, retentionPct: state.ret }) : null;

    var head = '<section class="page"><div class="wrap"><div class="kicker">Back end · fund team only</div><h1>Fund ledger: close the round</h1>' +
      '<p class="lede">Sets each outcome pot’s price, works out every reward, and journalizes the round in double entry with each line tagged by cluster, pot and applicant. Applicants never see this page.</p>' +
      '<div class="card ledger-ctl"><div class="grid g3">' +
      '<div><label for="fsrc">Applications</label><select id="fsrc"><option value="samples"' + (state.source === "samples" ? " selected" : "") + '>Sample round: ' + EIF.samples.length + ' simulated applicants</option><option value="submitted"' + (state.source === "submitted" ? " selected" : "") + '>Submitted applications (' + nSub + ')</option></select></div>' +
      '<div><label for="fpool">Reward pool</label><div class="inline"><input id="fpool" type="text" inputmode="decimal" value="' + state.pool + '"><span class="unit">$</span></div></div>' +
      '<div class="grid g2 tight"><div><label for="fcap">Price cap</label><div class="inline"><input id="fcap" type="text" inputmode="decimal" value="' + state.cap + '"><span class="unit">× last</span></div></div><div><label for="fret">Retention</label><div class="inline"><input id="fret" type="text" inputmode="decimal" value="' + state.ret + '"><span class="unit">%</span></div></div></div>' +
      '</div><div class="row" style="margin-top:12px"><button class="btn primary small" id="fapply">Close the round again</button><button class="btn ghost small" id="fxls"' + (R ? "" : " disabled") + '>Export ledger to Excel</button>' +
      (R ? '<span class="chip ' + (R.balanced ? "green" : "red") + '">' + (R.balanced ? "Balanced: debits " + $m(R.totals.dr) + " = credits " + $m(R.totals.cr) : "Out of balance") + '</span>' : "") + '</div></div>';

    if (!R) { main.innerHTML = head + '<div class="card empty"><h3>No submitted applications yet</h3><p class="muted">Submit one on the Apply page, or close the sample round.</p></div></div></section>'; bind(main, null); return; }

    var pots = '<h2>Outcome pots</h2><p class="muted">Price = pot budget ÷ payable units, capped at ' + EIF.fmt(R.capMultiple, 2) + '× last round’s price. Unspent money rolls over to the next round.</p>' +
      '<div class="scroll"><table class="tbl"><thead><tr><th>Pot</th><th class="r">Budget</th><th class="r">Units claimed</th><th class="r">Price if fully spent</th><th class="r">Cap</th><th class="r">Price set</th><th class="r">Paid</th><th class="r">Rolled over</th></tr></thead><tbody>' +
      OUT.map(function (o) { var p = R.pots[o], O = C.outcomes[o]; return '<tr><td><span class="dotc" style="--c:var(--c-' + o + ')"></span>' + esc(p.label) + '</td><td class="r num">' + $m(p.budget) + '</td><td class="r num">' + (p.units ? UI.outVal(o, p.units) + " " + O.unit : "None") + '</td><td class="r num">' + (p.raw ? price(p.raw) : "–") + '</td><td class="r num">' + price(p.cap) + '</td><td class="r num">' + (p.units ? price(p.price) + (p.capped ? ' <span class="chip amber">capped</span>' : "") : "–") + '</td><td class="r num">' + $m(p.spend) + '</td><td class="r num">' + $m(p.rollover) + '</td></tr>'; }).join("") +
      '<tr class="tot"><td>Total</td><td class="r num">' + $m(R.pool) + '</td><td></td><td></td><td></td><td></td><td class="r num">' + $m(R.spend) + '</td><td class="r num">' + $m(R.rollover) + '</td></tr></tbody></table></div>';

    var awards = '<h2>Rewards by applicant</h2><table class="tbl stack"><thead><tr><th>Applicant</th><th>Cluster</th>' + OUT.map(function (o) { return '<th class="r">' + esc(R.pots[o].short) + '</th>'; }).join("") + '<th class="r">Total</th><th class="r">Held back</th></tr></thead><tbody>' +
      R.awards.slice().sort(function (a, b) { return b.total - a.total; }).map(function (w) { return '<tr><td><a href="#impact-' + esc(w.app.id) + '">' + esc(w.app.company.name) + '</a></td><td>' + esc(w.cluster.code) + '</td>' + OUT.map(function (o) { return '<td class="r num">' + (w.reward[o] ? $m(w.reward[o]) : "–") + '</td>'; }).join("") + '<td class="r num"><strong>' + (w.total ? $m(w.total) : "Not payable") + '</strong></td><td class="r num">' + (w.retention ? $m(w.retention) : "–") + '</td></tr>'; }).join("") + '</tbody></table>';

    var byCl = '<h2>Rewards by cluster</h2><table class="tbl stack"><thead><tr><th>Cluster</th><th class="r">Paid</th>' + OUT.map(function (o) { return '<th class="r">' + esc(R.pots[o].short) + '</th>'; }).join("") + '<th class="r">Total</th></tr></thead><tbody>' +
      R.byCluster.map(function (c) { return '<tr><td>' + esc(c.cluster.code + " " + c.cluster.name) + '</td><td class="r num">' + c.paid + ' of ' + c.count + '</td>' + OUT.map(function (o) { return '<td class="r num">' + (c.reward[o] ? $m(c.reward[o]) : "–") + '</td>'; }).join("") + '<td class="r num"><strong>' + $m(c.total) + '</strong></td></tr>'; }).join("") + '</tbody></table>';

    var journal = '<h2>Journal entries</h2><p class="muted">' + R.entries.length + ' entries. Rewards are recognized at round close, when verification is done and the pot price is set; ' + EIF.fmt(R.retentionPct, 0) + '% of each reward is held in account 2150 until the next verification.</p>' +
      '<div class="scroll"><table class="tbl journal"><thead><tr><th>Entry</th><th>Account</th><th class="r">Debit</th><th class="r">Credit</th><th>Tags</th></tr></thead>' +
      R.entries.map(function (e) {
        return '<tbody class="je"><tr class="jeh"><td colspan="5"><strong>' + e.id + '</strong> · ' + esc(e.date) + ' · ' + esc(e.memo) + '</td></tr>' + e.lines.map(function (l) {
          var tags = [e.tags.cluster ? e.tags.cluster.split(" ")[0] : "", l.pot ? R.pots[l.pot].short : ""].filter(Boolean).join(" · ");
          return '<tr><td></td><td class="' + (l.cr ? "cr" : "") + '">' + l.acct + ' ' + esc(EIF.ledger.acctName(l.acct)) + '</td><td class="r num">' + (l.dr ? $m(l.dr) : "") + '</td><td class="r num">' + (l.cr ? $m(l.cr) : "") + '</td><td class="small muted">' + esc(tags) + '</td></tr>';
        }).join("") + '</tbody>';
      }).join("") + '</table></div>';

    var trial = '<h2>Trial balance after the round</h2><table class="tbl"><thead><tr><th>Account</th><th class="r">Debit</th><th class="r">Credit</th></tr></thead><tbody>' +
      R.trial.map(function (t) { return '<tr><td>' + t.no + ' ' + esc(t.name) + '</td><td class="r num">' + (t.dr ? $m(t.dr) : "") + '</td><td class="r num">' + (t.cr ? $m(t.cr) : "") + '</td></tr>'; }).join("") +
      '<tr class="tot"><td>Total</td><td class="r num">' + $m(R.totals.dr) + '</td><td class="r num">' + $m(R.totals.cr) + '</td></tr></tbody></table>' +
      '<p class="small muted">Cash left in the pots equals retention payable; the rest of the pool is paid or in the rollover reserve. Pool size, caps, retention, prices and factors are illustrative.</p>';

    main.innerHTML = head + '<div class="ledger">' + pots + awards + byCl + journal + trial + '</div></div></section>';
    bind(main, R);
  });

  function bind(main, R) {
    main.addEventListener("click", function (e) {
      var t = e.target.closest("button"); if (!t) return;
      if (t.id === "fapply") {
        state.source = UI.$("#fsrc").value;
        var p = EIF.engine.num(UI.$("#fpool").value), c = EIF.engine.num(UI.$("#fcap").value), r = EIF.engine.num(UI.$("#fret").value);
        if (p > 0) state.pool = p; if (c >= 1) state.cap = c; if (r !== null && r >= 0 && r < 100) state.ret = r;
        UI.go(); UI.toast("Round closed again.");
      }
      if (t.id === "fxls" && R) EIF.excel.exportLedger(R).then(function () { UI.toast("Ledger exported."); }, function (err) { UI.toast(err.message); });
    });
    main.addEventListener("change", function (e) { if (e.target.id === "fsrc") { state.source = e.target.value; UI.go(); } });
  }
})();
