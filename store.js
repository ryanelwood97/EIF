/* =====================================================================
   STORAGE
   · In Claude: the artifact's shared database (collection "applications"),
     so the fund team sees every submission.
   · On GitHub Pages or a local file: this browser's storage.
   The Excel export (excel.js) is the hand-off to the fund's back end.
   The unsent draft always lives in this browser only.
   ===================================================================== */
(function () {
  var mem = {}, db = null, mode = "local", me = null, listeners = [];
  var KEY = function () { return EIF.config.storageKey; };
  function loadLocal() { try { var raw = localStorage.getItem(KEY()); mem = raw ? JSON.parse(raw) : {}; } catch (e) { mem = mem || {}; } }
  function saveLocal() { try { localStorage.setItem(KEY(), JSON.stringify(mem)); } catch (e) { } }
  function withTimeout(p, ms) { return new Promise(function (res) { var t = setTimeout(function () { res(null); }, ms); p.then(function (v) { clearTimeout(t); res(v); }, function () { clearTimeout(t); res(null); }); }); }

  async function init() {
    loadLocal();
    try { me = localStorage.getItem(KEY() + "-me"); if (!me) { me = "local-" + Math.random().toString(36).slice(2, 10); localStorage.setItem(KEY() + "-me", me); } } catch (e) { me = "local-anon"; }
    notify();
    if (window.claude && typeof window.claude.use === "function") {
      var d = await withTimeout(window.claude.use("db"), 10000);
      if (d) {
        try {
          var snap = await withTimeout(d.collection("applications").get(), 10000);
          if (snap) { var out = {}; snap.docs.forEach(function (x) { var v = x.data(); if (v) out[x.id] = JSON.parse(JSON.stringify(v)); }); mem = out; db = d; mode = "claude"; }
        } catch (e) { db = null; }
        try { var u = await withTimeout(window.claude.use("user"), 5000); if (u && u.id) { var id = await withTimeout(Promise.resolve(u.id()), 5000); if (id) me = String(id); } } catch (e) { }
      }
    }
    notify();
  }

  function all() { return Object.keys(mem).map(function (k) { return mem[k]; }).sort(function (a, b) { return String(b.submitted || b.updated || "").localeCompare(String(a.submitted || a.updated || "")); }); }
  function get(id) { return mem[id] || null; }
  async function put(app) {
    app.owner = app.owner || me; mem[app.id] = JSON.parse(JSON.stringify(app));
    if (mode === "claude" && db) {
      try { await db.collection("applications").doc(app.id).set(mem[app.id]); }
      catch (e) { throw new Error(e && e.code === "invalid_argument" ? "You can view this page but not save to it. Ask the owner for Contributor access." : ((e && e.message) || "Could not save.")); }
    } else saveLocal();
    notify();
  }
  async function del(id) { delete mem[id]; if (mode === "claude" && db) { try { await db.collection("applications").doc(id).delete(); } catch (e) { } } else saveLocal(); notify(); }

  /* Draft: this browser only. */
  function draft() { try { var r = localStorage.getItem(KEY() + "-draft"); return r ? JSON.parse(r) : null; } catch (e) { return null; } }
  function saveDraft(d) { try { localStorage.setItem(KEY() + "-draft", JSON.stringify(d)); } catch (e) { } }
  function clearDraft() { try { localStorage.removeItem(KEY() + "-draft"); } catch (e) { } }

  function onChange(f) { listeners.push(f); }
  function notify() { listeners.forEach(function (f) { try { f(); } catch (e) { console.error(e); } }); }

  EIF.store = { init: init, all: all, get: get, put: put, del: del, draft: draft, saveDraft: saveDraft, clearDraft: clearDraft, onChange: onChange,
    get mode() { return mode; }, get me() { return me; } };
})();
