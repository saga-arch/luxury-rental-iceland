/* Partner demo auth: PBKDF2-SHA256 check in the browser against hashes in accounts.js.
   Session is kept in sessionStorage for this browser tab only (12 hours). Demo only. */
window.LRIPartnerAuth = (function () {
  var SESSION_KEY = "lri-partner-session";
  var DATA_PREFIX = "lri-partner-demo:";
  var SESSION_MS = 12 * 60 * 60 * 1000;

  function b64ToBytes(b64) {
    var bin = atob(b64);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function findAccount(username) {
    var u = String(username || "").trim().toLowerCase();
    var list = window.LRI_PARTNER_ACCOUNTS || [];
    for (var i = 0; i < list.length; i++) if (list[i].username === u) return list[i];
    return null;
  }

  function derive(password, saltB64, iterations) {
    var enc = new TextEncoder();
    return crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]).then(function (key) {
      return crypto.subtle.deriveBits({ name: "PBKDF2", salt: b64ToBytes(saltB64), iterations: iterations, hash: "SHA-256" }, key, 256);
    }).then(function (bits) { return new Uint8Array(bits); });
  }

  function sameBytes(a, b) {
    if (a.length !== b.length) return false;
    var diff = 0;
    for (var i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
    return diff === 0;
  }

  function verify(username, password) {
    var acct = findAccount(username);
    if (!window.crypto || !crypto.subtle) return Promise.reject(new Error("no-crypto"));
    // Always run the derivation so unknown usernames take the same time as known ones.
    var ref = acct || (window.LRI_PARTNER_ACCOUNTS || [])[0];
    if (!ref) return Promise.resolve(null);
    return derive(password, ref.salt, ref.iterations).then(function (bits) {
      return acct && sameBytes(bits, b64ToBytes(acct.hash)) ? acct.username : null;
    });
  }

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
  }

  function loadData(username) {
    var base = window.LRI_PARTNER_DEMO.defaults(username);
    try {
      var raw = localStorage.getItem(DATA_PREFIX + username);
      if (!raw) return base;
      var saved = JSON.parse(raw);
      if (!saved || saved.version !== 1) return base;
      // Merge shallowly so new default fields appear.
      ["listing", "cancellation"].forEach(function (k) {
        saved[k] = Object.assign({}, base[k], saved[k] || {});
      });
      if (!Array.isArray(saved.blocked)) saved.blocked = base.blocked;
      if (!Array.isArray(saved.bookings)) saved.bookings = base.bookings;
      return saved;
    } catch (e) { return base; }
  }

  function saveData(username, data) {
    try { localStorage.setItem(DATA_PREFIX + username, JSON.stringify(data)); return true; } catch (e) { return false; }
  }

  function resetData(username) {
    try { localStorage.removeItem(DATA_PREFIX + username); } catch (e) {}
    return window.LRI_PARTNER_DEMO.defaults(username);
  }

  return { verify: verify, startSession: startSession, currentUser: currentUser, endSession: endSession, loadData: loadData, saveData: saveData, resetData: resetData };
})();
