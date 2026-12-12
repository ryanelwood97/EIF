/* =====================================================================
   AI FIELD FILLING
   Reads the open answers and fills the taxonomy fields (A1, A3–A5).
   · rules(): a transparent keyword reader that runs everywhere, including
     GitHub Pages. Every value carries the sentence it came from.
   · claude(): asks Claude to fill the same fields when the page runs in
     Claude. Its answer is shown beside the rules for the applicant to pick.
   The applicant always confirms the fields on the Review step.
   ===================================================================== */
(function () {
  function sentences(t) { return String(t || "").split(/(?<=[.!?])\s+/).filter(Boolean); }
  function find(text, re) { var s = sentences(text).find(function (x) { return re.test(x); }); return s || null; }
  function pick(text, list, dflt) {
    for (var i = 0; i < list.length; i++) { var src = find(text, list[i][1]); if (src) return { value: list[i][0], src: src }; }
    return { value: dflt, src: null };
  }

  function rules(app) {
    var cm = app.common || {}, cl = EIF.cluster(app.cluster) || { defaults: {} }, out = {};
    var q1 = cm.q1 || "", q6 = cm.q6 || "", q9 = cm.q9 || "", all = [q1, cm.q3, cm.q4, cm.q5, q6, cm.q8, q9].join(" ");

    var total = EIF.engine.num(cm.unitsTotal) || 0, rev = EIF.engine.num(cm.revenue) || 0, fund = cm.funding || [];
    out.maturity = (rev >= 500000 || (fund.indexOf("grants") < 0 && fund.length)) ? { value: "commercial", src: "Revenue of " + EIF.money(rev) + (fund.indexOf("grants") < 0 ? " without grant funding" : "") }
      : total && total < 500 ? { value: "pilot", src: EIF.fmt(total) + " units installed so far" }
      : { value: "scaled", src: EIF.fmt(total) + " units, revenue " + EIF.money(rev) + (fund.indexOf("grants") >= 0 ? ", part grant-funded" : "") };

    out.unit = pick(q1, [["community", /\b(shared|market|school|clinic|co-?operative|institution|community|village-level)/i], ["utility", /\b(utility|municipal|city-wide|landscape|national grid)/i], ["household", /\b(famil|household|home)/i]], cl.defaults.unit);
    out.mechanism = pick(q1, [["capture", /\b(filter|treat|purif|captur)/i], ["sequestration", /\b(tree|restor|reforest|soil carbon|agroforest)/i], ["protection", /\b(protect|conserv)/i], ["substitution", /\b(replac|instead of|switch|displac)/i], ["efficiency", /\b(less (firewood|fuel|charcoal)|efficien|saving|saves)/i]], cl.defaults.mechanism);

    out.measurement = pick(q6, [["modelled", /\b(estimat|assum|model)/i], ["direct", /\b(meter|weigh|lab|test|logger|gps|logs?\b|logged|measured|sensor)/i], ["survey", /\b(survey|interview|questionnaire|asked)/i]], "modelled");
    out.evidenceType = out.measurement.value === "modelled" ? { value: "modelling", src: out.measurement.src } : (/case study/i.test(q6) ? { value: "case", src: find(q6, /case study/i) } : { value: "primary", src: out.measurement.src });
    out.attribution = pick(q6, [["rct", /\b(randomi[sz]ed|rct|control group)/i], ["matched", /\b(matched|comparison|compare (with|spoilage)|neighbo|waiting list)/i], ["beforeafter", /\b(before and after|baseline)/i]], "none");
    out.monitoring = pick(q6, [["continuous", /\b(meters?|loggers?|gps|sim cards?|daily|hourly|every hour|real.time|pay-as-you-go|remote)\b/i], ["regular", /\b(every (six months|month|quarter|year)|quarterly|monthly|annual|once a year|revisit|repeat)/i], ["oneoff", /\b(once|one-off|single)\b/i]], "none");
    out.independence = pick(q6, [["research", /\b(universit|research|institute|academic)/i], ["third", /\b(independent|third.party|audit|verifier)/i]], "own");
    if (!out.independence.src) out.independence.src = find(q6, /\b(our (own )?staff|our team|we )/i);

    var neg = /\b(not (yet )?(correct|adjust|measur|quantif)|have not|haven't|but not|discussed)/i, fix = /\b(deduct|correct|adjust|subtract|lower our|reduce our|cap )/i;
    if (!q9.trim()) out.integrity = { value: "none", src: "Q9 left blank" };
    else if (neg.test(q9)) out.integrity = { value: "discussed", src: find(q9, neg) };
    else if (fix.test(q9)) out.integrity = { value: "quantified", src: find(q9, fix) };
    else out.integrity = { value: "discussed", src: sentences(q9)[0] };

    out.financing = fund.indexOf("carbon") >= 0 ? { value: "carbon", src: "Funding: carbon credits" } : fund.indexOf("rbf") >= 0 ? { value: "rbf", src: "Funding: results-based finance" }
      : fund.indexOf("grants") >= 0 ? { value: "grants", src: "Funding: grants or subsidies" } : fund.indexOf("consumer") >= 0 ? { value: "consumer", src: "Funding: customer credit" }
      : fund.length ? { value: "other", src: "Funding: equity or loans" } : { value: "none", src: null };
    Object.keys(out).forEach(function (k) { out[k].how = "rules"; });
    return out;
  }

  /* Ask Claude (only when the page runs in Claude with the sample capability). */
  async function claude(app) {
    if (!(window.claude && window.claude.use)) throw new Error("Claude is only available when this page runs in Claude. The rules-based fill is used instead.");
    var sample = await window.claude.use("sample");
    if (!sample) throw new Error("Claude is not available in this view.");
    var cm = app.common || {}, opts = {};
    EIF.common.fields.forEach(function (f) { opts[f.id] = Object.keys(f.options); });
    var prompt = "You fill taxonomy fields for a green-technology impact application. Use only what the applicant wrote. " +
      "Return JSON only: an object whose keys are the field ids below, each {\"value\": one allowed code, \"reason\": a short quote or paraphrase from the answers}.\n\n" +
      "Allowed codes: " + JSON.stringify(opts) + "\n" +
      "Rules: independence 'research' = a university or research partner; 'third' = an independent verifier or auditor; otherwise 'own'. " +
      "integrity 'quantified' only if they measure a risk AND correct their numbers; 'discussed' if they mention it without correcting. " +
      "attribution 'matched' needs a comparison group that did not get the technology.\n\n" +
      "Cluster: " + ((EIF.cluster(app.cluster) || {}).name || "") + "\n" +
      ["q1", "q3", "q4", "q5", "q6", "q7", "q8", "q9", "plans"].map(function (k) { return k.toUpperCase() + ": " + (cm[k] || "(blank)"); }).join("\n") +
      "\nFunding sources: " + (cm.funding || []).join(", ") + "; units installed: " + (cm.unitsTotal || "?") + "; revenue: " + (cm.revenue || "?");
    var r = await sample(prompt, { modelTier: "quick", cache: false });
    var m = String(r.text || "").match(/\{[\s\S]*\}/);
    if (!m) throw new Error("Claude's answer could not be read. The rules-based fill is kept.");
    var obj = JSON.parse(m[0]), out = {};
    EIF.common.fields.forEach(function (f) { var v = obj[f.id]; if (v && f.options[v.value]) out[f.id] = { value: v.value, src: v.reason || "", how: "claude" }; });
    return out;
  }

  EIF.ai = { rules: rules, claude: claude };
})();
