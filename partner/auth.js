/* Partner auth: server-side check via the inquiry API (no password hashes in the browser).
   Session is kept in sessionStorage for this browser tab only (12 hours). Demo only. */
window.LRIPartnerAuth = (function () {
  var SESSION_KEY = "lri-partner-session";
  var DATA_PREFIX = "lri-partner-demo:";
  var SESSION_MS = 12 * 60 * 60 * 1000;

  var TOKEN_KEY = "lri-staff-token";
  var ROLE_KEY = "lri-staff-role";
  /* Server-side check (PBKDF2 hashes live only on the server). Session = httpOnly cookie + bearer token for this tab. */
  function verify(username, password) {
    return LRI.api("/api/auth/login", { method: "POST", body: { username: username, password: password }, auth: false }).then(function (j) {
      if (j && j.ok && j.token) {
        try { sessionStorage.setItem(TOKEN_KEY, j.token); sessionStorage.setItem(ROLE_KEY, JSON.stringify(j.user)); } catch (e) {}
        return j.user.username;
      }
      if (j && j._status === 429) throw new Error("rate");
      return null;
    });
  }
  function staffUser() { try { return JSON.parse(sessionStorage.getItem(ROLE_KEY) || "null"); } catch (e) { return null; } }
  function findAccount(u) { return u ? { username: u } : null; }

  function startSession(username) {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({ u: username, exp: Date.now() + SESSION_MS }));
    } catch (e) {}
  }

  function currentUser() {
    try {
      var raw = sessionStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (!s || !s.u || !s.exp || s.exp < Date.now()) { sessionStorage.removeItem(SESSION_KEY); return null; }
      return findAccount(s.u) ? s.u : null;
    } catch (e) { return null; }
  }

  function endSession() {
    try { sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
    try { LRI.api("/api/auth/logout", { method: "POST", body: {} }); sessionStorage.removeItem(TOKEN_KEY); sessionStorage.removeItem(ROLE_KEY); } catch (e) {}
  }

  function isObj(o) { return o && typeof o === "object" && !Array.isArray(o); }

  /* Fill missing fields of a section from its defaults (shallow per part). */
  function mergeSection(base, saved) {
    if (!isObj(saved)) return base;
    var out = Object.assign({}, base, saved);
    ["listing", "cancellation"].forEach(function (k) {
      out[k] = Object.assign({}, base[k], isObj(saved[k]) ? saved[k] : {});
    });
    return out;
  }

  function loadData(username) {
    var base = window.LRI_PARTNER_DEMO.defaults(username);
    try {
      var raw = localStorage.getItem(DATA_PREFIX + username);
      if (!raw) return base;
      var saved = JSON.parse(raw);
      if (!isObj(saved)) return base;
      if (saved.version === 1) {
        // v1 stored only the accommodation listing, calendar, bookings and rules.
        base.accommodation = mergeSection(base.accommodation, saved);
        return base;
      }
      if (saved.version !== 2) return base;
      base.accommodation = mergeSection(base.accommodation, saved.accommodation);
      base.service = mergeSection(base.service, saved.service);
      if (!Array.isArray(base.accommodation.blocked)) base.accommodation.blocked = [];
      if (!Array.isArray(base.service.blockedSlots)) base.service.blockedSlots = [];
      if (saved.activeMode === "service" || saved.activeMode === "accommodation") base.activeMode = saved.activeMode;
      return base;
    } catch (e) { return base; }
  }

  function saveData(username, data) {
    try { localStorage.setItem(DATA_PREFIX + username, JSON.stringify(data)); return true; } catch (e) { return false; }
  }

  function resetData(username) {
    try { localStorage.removeItem(DATA_PREFIX + username); } catch (e) {}
    return window.LRI_PARTNER_DEMO.defaults(username);
  }

  return { staffUser: staffUser, verify: verify, startSession: startSession, currentUser: currentUser, endSession: endSession, loadData: loadData, saveData: saveData, resetData: resetData };
})();
