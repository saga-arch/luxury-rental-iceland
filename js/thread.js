(function () {
  LRIQ.add({ kicker: "Your private thread", loading: "Loading your thread…", notFound: "This link is not valid. Please sign in to your guest portal.", reply: "Write a message", send: "Send", you: "You", partner: "Service partner", lri: "Luxury Rental Iceland", guests: "Guests", date: "Date", status: "Status", portal: "Guest portal", privacy: "This thread is private. Only you, the service partner and Luxury Rental Iceland can read it.", test: "TEST", accepted: "Thank you. The partner has been told.", staff: "Staff preview: you are signed in to the partner portal. Offers marked Ready to send are shown to you here, but the guest sees them only after they are sent.", wake: "Connecting to our portal… this can take up to a minute the first time." },
    { kicker: "Einkaþráðurinn þinn", loading: "Hleð þræðinum…", notFound: "Þessi hlekkur er ekki gildur. Skráðu þig inn í gestagáttina.", reply: "Skrifa skilaboð", send: "Senda", you: "Þú", partner: "Þjónustuaðili", lri: "Luxury Rental Iceland", guests: "Gestir", date: "Dagsetning", status: "Staða", portal: "Gestagátt", privacy: "Þessi þráður er lokaður. Aðeins þú, þjónustuaðilinn og Luxury Rental Iceland geta lesið hann.", test: "PRÓF", accepted: "Takk fyrir. Þjónustuaðilanum hefur verið tilkynnt.", staff: "Forskoðun starfsfólks: þú ert innskráð(ur) í gátt samstarfsaðila. Tilboð merkt tilbúin til sendingar sjást hér, en gesturinn sér þau aðeins eftir að þau eru send.", wake: "Tengist gáttinni… það getur tekið allt að mínútu í fyrsta sinn." });
  var m = location.hash.match(/t=([A-Za-z0-9_-]{20,64})/);
  var token = m ? m[1] : null;
  var root = document.getElementById("th-root"), head = document.getElementById("th-head"), list = document.getElementById("th-list"), form = document.getElementById("th-form"), state = null;
  LRIQ.apply();
  if (!token) { head.textContent = LRIQ.t("notFound"); return; }
  var slow = setTimeout(function () { head.textContent = LRIQ.t("wake"); }, 4000);
  function load() {
    return LRI.api("/api/thread/" + token, {}).then(function (j) {
      clearTimeout(slow);
      if (j._status !== 200) { head.textContent = LRIQ.t("notFound"); form.hidden = true; return; }
      state = j; render();
    });
  }
  function render() {
    var L = LRIQ.lang(), e = LRI.esc, i = state.inquiry;
    head.innerHTML = "<h1>" + e(i.service || LRI.CAT[i.category][L]) + (i.isTest ? '<span class="iq-test">' + LRIQ.t("test") + "</span>" : "") + "</h1>" +
      '<div class="ib-facts"><div><b>Ref.</b>' + e(i.ref) + "</div><div><b>" + LRIQ.t("date") + "</b>" + LRI.fmtDay(i.dateFrom, L) + (i.timePref ? ", " + e(i.timePref) : "") + "</div><div><b>" + LRIQ.t("guests") + "</b>" + e(i.guests) + "</div><div><b>" + LRIQ.t("status") + "</b>" + (LRI.STATUS[i.status] ? LRI.STATUS[i.status][L] : e(i.status)) + "</div></div>" +
      '<p class="ib-note">' + LRIQ.t("privacy") + "</p>" + (i.staffPreview ? '<p class="cmp-comm">' + LRIQ.t("staff") + "</p>" : "");
    var offers = {}; state.offers.forEach(function (o) { offers[o.id] = o; });
    list.innerHTML = state.messages.map(function (msg) {
      if (msg.kind === "offer") { var o = offers[msg.offerId]; if (!o) return ""; return '<div class="msg offer">' + LRI.renderOffer(o.data, o.totals, { lang: L, status: o.status, cancel: o.cancel, actions: o.status === "sent", offerId: o.id }) + "</div>"; }
      var cls = msg.role === "guest" ? "me" : msg.role === "system" ? "sys" : "";
      var who = msg.role === "guest" ? LRIQ.t("you") : msg.role === "admin" ? LRIQ.t("lri") : msg.role === "partner" ? (msg.author || LRIQ.t("partner")) : "";
      return '<div class="msg ' + cls + '">' + (who ? '<span class="who">' + e(who) + " · " + new Date(msg.at).toLocaleString(L === "is" ? "is-IS" : "en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) + "</span>" : "") + e(msg.body) + "</div>";
    }).join("");
    form.hidden = false;
  }
  list.addEventListener("click", function (ev) {
    var a = ev.target.closest("[data-offer-accept],[data-offer-decline]"); if (!a) return;
    var id = a.getAttribute("data-offer-accept") || a.getAttribute("data-offer-decline"), act = a.hasAttribute("data-offer-accept") ? "accept" : "decline";
    a.disabled = true;
    LRI.api("/api/thread/" + token + "/offers/" + id + "/" + act, { method: "POST", body: {}, auth: false }).then(load);
  });
  form.addEventListener("submit", function (ev) {
    ev.preventDefault(); var body = form.body.value.trim(); if (!body) return;
    form.querySelector("button").disabled = true;
    LRI.api("/api/thread/" + token + "/messages", { method: "POST", body: { body: body }, auth: false }).then(function () { form.body.value = ""; return load(); }).finally(function () { form.querySelector("button").disabled = false; });
  });
  document.addEventListener("lri:langchange", function () { if (state) render(); });
  load();
})();
