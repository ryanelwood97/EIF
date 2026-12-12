/* =====================================================================
   EXCEL HAND-OFF (the fund's back end)
   · one application → a workbook the applicant can keep
   · every application → the fund team's workbook, including the back-end
     routing of each outcome to its pot (never shown to applicants on screen)
   Uses SheetJS. Saving goes through Claude's downloads capability when the
   page runs in Claude, or a normal browser download elsewhere.
   ===================================================================== */
(function () {
  function X() { if (!window.XLSX) throw new Error("The Excel library did not load. Check your connection and reload."); return window.XLSX; }
  async function save(name, bytes) {
    var dl = null;
    if (window.claude && window.claude.use) { try { dl = await window.claude.use("downloads"); } catch (e) { dl = null; } }
    if (dl) { await dl.save({ filename: name, data: new Blob([bytes], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }) }); return; }
    var url = URL.createObjectURL(new Blob([bytes])), a = document.createElement("a");
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1000);
  }
  function sheet(rows, widths) { var ws = X().utils.json_to_sheet(rows.length ? rows : [{ note: "none" }]); if (widths) ws["!cols"] = widths.map(function (w) { return { wch: w }; }); return ws; }
  function r1(v) { return Math.round(v * 10) / 10; }

  function rowsFor(app, a) {
    var cl = EIF.cluster(app.cluster), cm = app.common || {}, out = {};
    out.summary = [{ application: app.id, company: app.company.name, contact: app.company.contact, email: app.company.email, country: cm.country, regions: cm.regions,
      cluster: cl ? cl.name : "", status: app.status, submitted: app.submitted || "", units_installed: cm.unitsTotal, units_in_use: a.raw.inUse, share_in_use_pct: a.raw.share !== null ? r1(a.raw.share * 100) : "",
      evidence_rung: a.rung, band_pct: a.band, additionality: a.additionality, payable_now: a.payableNow ? "yes" : "no",
      indicative_reward_low: Math.round(a.estimate.low), indicative_reward_high: Math.round(a.estimate.high) }];
    out.common = EIF.common.questions.map(function (q) { var k = q.id.toLowerCase(); return { application: app.id, question: q.id, text: q.q, answer: q.id === "Q2" ? [cm.country, cm.regions, "since " + (cm.since || "?")].join(" · ") : q.id === "Q7" ? ((EIF.config.additionality.find(function (o) { return o.id === cm.additionality; }) || {}).label || "") + " — " + (cm.q7 || "") : q.id === "Q10" ? "Revenue $" + (cm.revenue || "") + "; units sold " + (cm.unitsSoldYear || "") + "; price $" + (cm.avgPrice || "") + "; net profit $" + (cm.netProfit || "") + "; growth " + (cm.growthPct || "") + "%; funding " + (cm.funding || []).join(", ") + "; credits sold " + (cm.creditsT || 0) + " t; " + (cm.plans || "") : (cm[k] || "") }; });
    out.cluster = (cl ? cl.questions : []).map(function (q) { var x = (app.b || {})[q.id] || {}; var copy = JSON.parse(JSON.stringify(x)); delete copy.tick; delete copy.na;
      return { application: app.id, question: q.id, text: q.q, not_applicable: x.na ? "yes" : "", answer: JSON.stringify(copy), how_measured: x.tick || "", feeds: q.feeds }; });
    out.fields = EIF.common.fields.map(function (f) { var v = (app.fields || {})[f.id]; var s = (app.fieldSrc || {})[f.id] || {}; return { application: app.id, group: f.group, field: f.label, code: v || "", label: f.options[v] || "", filled_by: s.how || "", source: s.src || "" }; });
    out.outcomes = EIF.engine.OUT.map(function (o) { return { application: app.id, outcome: EIF.config.outcomes[o].label, unit: EIF.config.outcomes[o].unit, effect: r1(a.effect[o]), payable: r1(a.payable[o]), back_end_pot: o, last_round_price: EIF.config.pots[o].lastPrice, indicative_value: Math.round(a.value[o]) }; }).filter(function (r) { return r.effect > 0; });
    out.checks = a.checks.map(function (c) { return { application: app.id, severity: c.sev, code: c.code, question: c.q, detail: c.text }; });
    out.evidence = (app.evidence || []).map(function (e) { return { application: app.id, file: e.name, question: e.q || "", bytes: e.size || "", sha256: e.hash || "" }; });
    return out;
  }

  function book(list) {
    var XL = X(), wb = XL.utils.book_new(), acc = { summary: [], common: [], cluster: [], fields: [], outcomes: [], checks: [], evidence: [] };
    list.forEach(function (app) { var r = rowsFor(app, EIF.engine.assess(app)); Object.keys(acc).forEach(function (k) { acc[k] = acc[k].concat(r[k]); }); });
    XL.utils.book_append_sheet(wb, sheet(acc.summary, [12, 28, 18, 26, 12, 30, 26, 10, 20, 10, 10, 10, 8, 8, 8, 8, 10, 10]), "Applications");
    XL.utils.book_append_sheet(wb, sheet(acc.outcomes, [12, 30, 8, 10, 10, 12, 10, 12]), "Outcomes and pots");
    XL.utils.book_append_sheet(wb, sheet(acc.common, [12, 6, 50, 80]), "Common answers");
    XL.utils.book_append_sheet(wb, sheet(acc.cluster, [12, 8, 60, 6, 60, 12, 20]), "Cluster answers");
    XL.utils.book_append_sheet(wb, sheet(acc.fields, [12, 6, 22, 14, 26, 10, 60]), "AI-filled fields");
    XL.utils.book_append_sheet(wb, sheet(acc.checks, [12, 8, 16, 8, 90]), "Checks");
    XL.utils.book_append_sheet(wb, sheet(acc.evidence, [12, 34, 8, 10, 66]), "Evidence");
    return new Uint8Array(XL.write(wb, { bookType: "xlsx", type: "array" }));
  }

  function ledgerBook(R) {
    var XL = X(), wb = XL.utils.book_new(), OUT = EIF.engine.OUT;
    var pots = OUT.map(function (o) { var p = R.pots[o]; return { pot: p.label, budget: p.budget, units_claimed: r1(p.units), price_if_fully_spent: p.raw ? Math.round(p.raw * 100) / 100 : "", cap: Math.round(p.cap * 100) / 100, price_set: Math.round(p.price * 100) / 100, capped: p.capped ? "yes" : "", paid: p.spend, rolled_over: p.rollover }; });
    var awards = R.awards.map(function (w) { var r = { application: w.app.id, applicant: w.app.company.name, cluster: w.cluster.code + " " + w.cluster.name }; OUT.forEach(function (o) { r[o] = w.reward[o]; }); r.total = w.total; r.retention = w.retention; return r; });
    var byCl = R.byCluster.map(function (c) { var r = { cluster: c.cluster.code + " " + c.cluster.name, applicants: c.count, paid: c.paid }; OUT.forEach(function (o) { r[o] = c.reward[o]; }); r.total = c.total; return r; });
    var lines = []; R.entries.forEach(function (e) { e.lines.forEach(function (l) { lines.push({ entry: e.id, date: e.date, memo: e.memo, account: l.acct, account_name: EIF.ledger.acctName(l.acct), debit: l.dr || "", credit: l.cr || "", cluster: e.tags.cluster || "", pot: l.pot ? R.pots[l.pot].label : "", applicant: e.tags.applicant || "", application: e.tags.appId || "" }); }); });
    var trial = R.trial.map(function (t) { return { account: t.no, name: t.name, type: t.type, debit: t.dr || "", credit: t.cr || "" }; }).concat([{ account: "", name: "Total", type: "", debit: R.totals.dr, credit: R.totals.cr }]);
    XL.utils.book_append_sheet(wb, sheet(lines, [8, 11, 50, 8, 44, 11, 11, 30, 22, 26, 12]), "Journal");
    XL.utils.book_append_sheet(wb, sheet(trial, [8, 46, 10, 12, 12]), "Trial balance");
    XL.utils.book_append_sheet(wb, sheet(pots, [24, 10, 14, 18, 8, 10, 8, 10, 12]), "Pots");
    XL.utils.book_append_sheet(wb, sheet(awards, [12, 28, 34, 10, 10, 10, 10, 10, 10, 10]), "Rewards by applicant");
    XL.utils.book_append_sheet(wb, sheet(byCl, [34, 10, 6, 10, 10, 10, 10, 10, 10]), "Rewards by cluster");
    XL.utils.book_append_sheet(wb, sheet(EIF.ledger.accounts.map(function (a) { return { account: a.no, name: a.name, type: a.type }; }), [8, 46, 10]), "Chart of accounts");
    return new Uint8Array(XL.write(wb, { bookType: "xlsx", type: "array" }));
  }

  EIF.excel = {
    exportLedger: function (R) { return save("EIF fund ledger " + new Date().toLocaleDateString("en-CA") + ".xlsx", ledgerBook(R)); },
    exportOne: function (app) { return save("EIF application " + app.id + ".xlsx", book([app])); },
    exportAll: function (list) { return save("EIF applications " + new Date().toLocaleDateString("en-CA") + ".xlsx", book(list)); }
  };
})();
