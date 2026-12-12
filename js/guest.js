(function () {
  var TK = "lri-guest-token";
  LRIQ.add({ kicker: "Guest portal", title: "Your inquiries", lede: "Sign in to read replies and price offers for your service inquiries.", idTab: "Guest ID and password", codeTab: "Email and one-time code", gid: "Guest ID", pw: "Password", email: "Email", code: "6-digit code", signIn: "Sign in", getCode: "Email me a code", bad: "Those details did not match. Please try again.", badCode: "That code is not valid or has expired.", out: "Sign out", none: "No inquiries yet.", open: "Open thread", magicFail: "This sign-in link has expired. Please ask for a new code.", wake: "Connecting to our portal… this can take up to a minute the first time." },
    { kicker: "Gestagátt", title: "Fyrirspurnirnar þínar", lede: "Skráðu þig inn til að lesa svör og verðtilboð vegna fyrirspurna þinna.", idTab: "Gestanúmer og lykilorð", codeTab: "Netfang og einnota kóði", gid: "Gestanúmer", pw: "Lykilorð", email: "Netfang", code: "6 stafa kóði", signIn: "Skrá inn", getCode: "Senda mér kóða", bad: "Upplýsingarnar passa ekki. Reyndu aftur.", badCode: "Kóðinn er ógildur eða útrunninn.", out: "Skrá út", none: "Engar fyrirspurnir enn.", open: "Opna þráð", magicFail: "Þessi innskráningarhlekkur er útrunninn. Biddu um nýjan kóða.", wake: "Tengist gáttinni… það getur tekið allt að mínútu í fyrsta sinn." });
  LRIQ.apply();
  var loginBox = document.getElementById("g-login"), listBox = document.getElementById("g-list"), msg = document.getElementById("g-msg");
  function setTok(t) { try { t ? sessionStorage.setItem(TK, t) : sessionStorage.removeItem(TK); } catch (e) {} }
  function showList() {
    LRI.api("/api/guest/me", {}, TK).then(function (j) {
      if (j._status !== 200) { setTok(null); loginBox.hidden = false; listBox.hidden = true; return; }
      var L = LRIQ.lang(), e = LRI.esc;
      loginBox.hidden = true; listBox.hidden = false;
      document.getElementById("g-items").innerHTML = j.inquiries.length ? j.inquiries.map(function (i) {
        return '<li><a href="../thread.html#t=' + e(i.token) + '"><span class="ref">' + e(i.ref) + "</span>" + (i.isTest ? '<span class="iq-test">TEST</span>' : "") + '<span class="nm">' + e(i.service || LRI.CAT[i.category][L]) + '</span><span class="sub">' + LRI.fmtDay(i.dateFrom, L) + ' <span class="st st-' + e(i.status) + '">' + (LRI.STATUS[i.status] ? LRI.STATUS[i.status][L] : e(i.status)) + "</span></span></a></li>";
      }).join("") : "<li>" + LRIQ.t("none") + "</li>";
    });
  }
  function done(j, badKey) { if (j.ok && j.token) { setTok(j.token); msg.textContent = ""; showList(); } else msg.textContent = LRIQ.t(badKey); }
  document.querySelectorAll("[data-gtab]").forEach(function (b) { b.addEventListener("click", function () {
    document.querySelectorAll("[data-gtab]").forEach(function (x) { x.classList.toggle("is-on", x === b); });
    document.getElementById("g-form-id").hidden = b.getAttribute("data-gtab") !== "id";
    document.getElementById("g-form-code").hidden = b.getAttribute("data-gtab") !== "code";
  }); });
  document.getElementById("g-form-id").addEventListener("submit", function (ev) {
    ev.preventDefault(); var f = ev.target;
    LRI.api("/api/guest/login", { method: "POST", body: { guestId: f.guestId.value, password: f.password.value }, auth: false }).then(function (j) { f.password.value = ""; done(j, "bad"); });
  });
  document.getElementById("g-get-code").addEventListener("click", function () {
    var f = document.getElementById("g-form-code");
    LRI.api("/api/guest/code", { method: "POST", body: { email: f.email.value, lang: LRIQ.lang() }, auth: false }).then(function (j) { msg.textContent = j.message ? j.message[LRIQ.lang()] : ""; });
  });
  document.getElementById("g-form-code").addEventListener("submit", function (ev) {
    ev.preventDefault(); var f = ev.target;
    LRI.api("/api/guest/verify", { method: "POST", body: { email: f.email.value, code: f.code.value }, auth: false }).then(function (j) { done(j, "badCode"); });
  });
  document.getElementById("g-out").addEventListener("click", function () { LRI.api("/api/guest/logout", { method: "POST", body: {} }, TK).finally(function () { setTok(null); location.reload(); }); });
  var mm = location.hash.match(/m=([A-Za-z0-9_-]{20,64})/);
  if (mm) { history.replaceState(null, "", location.pathname); LRI.api("/api/guest/verify", { method: "POST", body: { magic: mm[1] }, auth: false }).then(function (j) { done(j, "magicFail"); }); }
  else showList();
  document.addEventListener("lri:langchange", function () { if (!listBox.hidden) showList(); });
})();
