/* =====================================================================
   FUND LEDGER (back end only)
   Closes a round: sets each outcome pot's price, works out every reward,
   and journalizes the round in double entry, tagged by cluster, pot and
   applicant. Applicants never see this; the fund team does.

   Pot price  = pot budget ÷ payable units in that pot, capped at
                last round's price × priceCapMultiple.
   Reward     = payable units × pot price (whole dollars).
   Rollover   = pot budget − rewards (unspent money carried to next round).
   Retention  = part of each reward held until the next verification.
   ===================================================================== */
(function () {
  var POTS = {
    climate: { short: "Climate", label: "Climate", cash: "1110", exp: "5110" },
    health: { short: "Health", label: "Air pollution and health", cash: "1120", exp: "5120" },
    water: { short: "Water", label: "Water", cash: "1130", exp: "5130" },
    land: { short: "Land", label: "Land and biodiversity", cash: "1140", exp: "5140" },
    waste: { short: "Waste", label: "Waste", cash: "1150", exp: "5150" }
  };
  var ACCOUNTS = [
    { no: "1100", name: "Restricted cash: unallocated reward pool", type: "Asset", normal: "dr" },
    { no: "1110", name: "Restricted cash: Climate pot", type: "Asset", normal: "dr" },
    { no: "1120", name: "Restricted cash: Health pot", type: "Asset", normal: "dr" },
    { no: "1130", name: "Restricted cash: Water pot", type: "Asset", normal: "dr" },
    { no: "1140", name: "Restricted cash: Land pot", type: "Asset", normal: "dr" },
    { no: "1150", name: "Restricted cash: Waste pot", type: "Asset", normal: "dr" },
    { no: "1190", name: "Restricted cash: rollover reserve", type: "Asset", normal: "dr" },
    { no: "2100", name: "Impact rewards payable", type: "Liability", normal: "cr" },
    { no: "2150", name: "Retention payable (held to next verification)", type: "Liability", normal: "cr" },
    { no: "4000", name: "Contributions restricted to impact rewards", type: "Revenue", normal: "cr" },
    { no: "5110", name: "Impact reward expense: Climate", type: "Expense", normal: "dr" },
    { no: "5120", name: "Impact reward expense: Health", type: "Expense", normal: "dr" },
    { no: "5130", name: "Impact reward expense: Water", type: "Expense", normal: "dr" },
    { no: "5140", name: "Impact reward expense: Land", type: "Expense", normal: "dr" },
    { no: "5150", name: "Impact reward expense: Waste", type: "Expense", normal: "dr" }
  ];
  function acctName(no) { var a = ACCOUNTS.find(function (x) { return x.no === no; }); return a ? a.name : no; }

  function close(apps, opts) {
    opts = opts || {};
    var C = EIF.config, OUT = EIF.engine.OUT;
    var pool = opts.pool || C.pool, capM = opts.capMultiple || C.priceCapMultiple, ret = (opts.retentionPct !== undefined ? opts.retentionPct : C.retentionPct) / 100;
    var dates = { open: opts.openDate || "2026-01-15", close: opts.closeDate || "2026-12-31", pay: opts.payDate || "2027-01-31" };
    var rows = apps.map(function (app) { return { app: app, a: EIF.engine.assess(app) }; });

    /* 1. Pots: budget, units, price, cap, spend, rollover */
    var pots = {};
    OUT.forEach(function (o) {
      var budget = Math.round(pool * C.pots[o].share), units = rows.reduce(function (s, r) { return s + r.a.payable[o]; }, 0);
      var cap = C.pots[o].lastPrice * capM, raw = units > 0 ? budget / units : null, price = units > 0 ? Math.min(raw, cap) : 0;
      pots[o] = { id: o, label: POTS[o].label, short: POTS[o].short, budget: budget, units: units, raw: raw, cap: cap, price: price, capped: raw !== null && raw > cap, spend: 0, rollover: 0 };
    });

    /* 2. Rewards per applicant and pot */
    var awards = rows.map(function (r) {
      var reward = {}, total = 0;
      OUT.forEach(function (o) { reward[o] = Math.round(r.a.payable[o] * pots[o].price); total += reward[o]; pots[o].spend += reward[o]; });
      return { app: r.app, a: r.a, cluster: r.a.cluster, reward: reward, total: total, retention: Math.round(total * ret) };
    });
    OUT.forEach(function (o) { pots[o].rollover = pots[o].budget - pots[o].spend; pots[o].share = 0; });

    /* 3. Rewards by cluster (the journalized clusters) */
    var byCluster = EIF.clusters.map(function (cl) {
      var list = awards.filter(function (w) { return w.cluster && w.cluster.id === cl.id; }), per = {}, tot = 0;
      OUT.forEach(function (o) { per[o] = list.reduce(function (s, w) { return s + w.reward[o]; }, 0); tot += per[o]; });
      return { cluster: cl, count: list.length, paid: list.filter(function (w) { return w.total > 0; }).length, reward: per, total: tot };
    });

    /* 4. Journal entries */
    var J = [], n = 0;
    function je(date, memo, lines, tags) { n++; J.push({ id: "JE-" + String(n).padStart(2, "0"), date: date, memo: memo, tags: tags || {}, lines: lines.filter(function (l) { return (l.dr || 0) + (l.cr || 0) > 0; }) }); }
    je(dates.open, "Contributions received for the " + C.round + " reward pool", [{ acct: "1100", dr: pool }, { acct: "4000", cr: pool }]);
    je(dates.open, "Designate the pool to the five outcome pots", OUT.map(function (o) { return { acct: POTS[o].cash, dr: pots[o].budget, pot: o }; }).concat([{ acct: "1100", cr: pool }]));
    awards.forEach(function (w) {
      if (!w.total) return;
      var tags = { applicant: w.app.company.name, appId: w.app.id, cluster: w.cluster.code + " " + w.cluster.name };
      je(dates.close, "Accrue verified impact reward: " + w.app.company.name + " (" + w.cluster.code + ")",
        OUT.map(function (o) { return { acct: POTS[o].exp, dr: w.reward[o], pot: o }; }).concat([{ acct: "2100", cr: w.total - w.retention }, { acct: "2150", cr: w.retention }]), tags);
    });
    je(dates.close, "Roll unspent pot money into the rollover reserve", [{ acct: "1190", dr: OUT.reduce(function (s, o) { return s + pots[o].rollover; }, 0) }].concat(OUT.map(function (o) { return { acct: POTS[o].cash, cr: pots[o].rollover, pot: o }; })));
    awards.forEach(function (w) {
      if (!w.total) return;
      var payNow = w.total - w.retention, left = payNow, live = OUT.filter(function (o) { return w.reward[o] > 0; });
      var lines = live.map(function (o, i) { var amt = i === live.length - 1 ? left : Math.round(w.reward[o] * (1 - ret)); left -= amt; return { acct: POTS[o].cash, cr: amt, pot: o }; });
      je(dates.pay, "Pay reward less " + Math.round(ret * 100) + "% retention: " + w.app.company.name, [{ acct: "2100", dr: payNow }].concat(lines), { applicant: w.app.company.name, appId: w.app.id, cluster: w.cluster.code + " " + w.cluster.name });
    });

    /* 5. Trial balance */
    var bal = {};
    J.forEach(function (e) { e.lines.forEach(function (l) { bal[l.acct] = (bal[l.acct] || 0) + (l.dr || 0) - (l.cr || 0); }); });
    var trial = ACCOUNTS.filter(function (a) { return bal[a.no]; }).map(function (a) { var b = bal[a.no]; return { no: a.no, name: a.name, type: a.type, dr: b > 0 ? b : 0, cr: b < 0 ? -b : 0 }; });
    var totDr = trial.reduce(function (s, t) { return s + t.dr; }, 0), totCr = trial.reduce(function (s, t) { return s + t.cr; }, 0);
    var entriesOK = J.every(function (e) { var d = 0, c = 0; e.lines.forEach(function (l) { d += l.dr || 0; c += l.cr || 0; }); e.dr = d; e.cr = c; return d === c; });

    return { pool: pool, capMultiple: capM, retentionPct: ret * 100, dates: dates, pots: pots, awards: awards, byCluster: byCluster, entries: J, trial: trial, totals: { dr: totDr, cr: totCr }, balanced: entriesOK && totDr === totCr,
      spend: OUT.reduce(function (s, o) { return s + pots[o].spend; }, 0), rollover: OUT.reduce(function (s, o) { return s + pots[o].rollover; }, 0) };
  }

  EIF.ledger = { close: close, accounts: ACCOUNTS, pots: POTS, acctName: acctName };
})();
