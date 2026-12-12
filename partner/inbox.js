(function () {
  var TK = "lri-staff-token";
  LRIQ.add({
    eyebrow: "Partner area", title: "Service inquiries", adminTitle: "All service inquiries (LRI admin)", signedIn: "Signed in as", out: "Sign out", dash: "Partner dashboard",
    all: "All", empty: "No inquiries here yet.", pick: "Choose an inquiry to open it.", accOnly: "Inquiries and price offers are for service partners. Accommodation keeps its normal booking flow in your dashboard.",
    tThread: "Thread", tOffer: "Price offer", tPreview: "Offer preview", tEmail: "Email notice",
    email: "Email", phone: "Phone", date: "Date", time: "Time", guests: "Guests", lang: "Language", partner: "Partner", unassigned: "Not assigned", guestLink: "Guest's private thread link", guestId: "Guest portal ID",
    reply: "Write to the guest (stays in the portal)", send: "Send message", you: "You", guest: "Guest", lri: "Luxury Rental Iceland",
    oTitle: "Offer title", oIntro: "Personal note to the guest", lines: "Line items", lLabel: "Description", lQty: "Qty", lUnit: "Unit", lRate: "Rate (ISK)", lAmt: "Amount", addLine: "+ Add line",
    disc: "Discount", dNone: "None", dPct: "Percent", dFix: "Fixed ISK", dVal: "Discount value", dLabel: "Discount label", vat: "VAT included", vatNote: "VAT note shown to guest",
    btype: "Booking type", bR: "Refundable (10% commission)", bN: "Non-refundable (8%)", bP: "Non-refundable package (7%)", hi: "Hidden Iceland interlink (5%)",
    cur: "Also show total in", none: "ISK only", fxE: "ISK per EUR", fxU: "ISK per USD", valid: "Valid until", sdate: "Service date", stime: "Service time", cancel: "Cancellation terms", cNote: "Extra cancellation note", pay: "OnePayButton pay link",
    comm: "LRI commission", payout: "Partner payout", total: "Guest total", save: "Save draft", ready: "Mark ready to send", toDraft: "Back to draft", sendOffer: "Send offer in thread",
    saved: "Saved.", isReady: "Ready to send. The offer will appear in the guest's thread when you press Send.", sentOk: "Sent in the portal thread.", needs: "Add at least one priced line and a validity date first.",
    confirmSend: "Send this offer into the guest's private thread now?", notifyOff: "Email notices are switched off for now: nothing is emailed. The guest sees the offer in the portal.",
    emailIntro: "The guest only ever gets a short notice by email. No message content or prices leave the portal.", notices: "Email notice log", nMode: "Sending mode", reset: "Reset guest password", resetDone: "New guest password (shown once):",
    closeQ: "Close inquiry", reopen: "Reopen", noOffer: "No offer yet. Use the Price offer tab to draft one.", test: "TEST", newOffer: "Start a new offer"
  }, {
    eyebrow: "Samstarfsaðilar", title: "Fyrirspurnir um þjónustu", adminTitle: "Allar þjónustufyrirspurnir (LRI stjórnandi)", signedIn: "Innskráð(ur) sem", out: "Skrá út", dash: "Stjórnborð",
    all: "Allar", empty: "Engar fyrirspurnir hér enn.", pick: "Veldu fyrirspurn til að opna hana.", accOnly: "Fyrirspurnir og verðtilboð eru fyrir þjónustuaðila. Gisting heldur sínu venjulega bókunarferli í stjórnborðinu.",
    tThread: "Þráður", tOffer: "Verðtilboð", tPreview: "Forskoðun tilboðs", tEmail: "Tilkynning í pósti",
    email: "Netfang", phone: "Sími", date: "Dagsetning", time: "Tími", guests: "Gestir", lang: "Tungumál", partner: "Þjónustuaðili", unassigned: "Ekki úthlutað", guestLink: "Einkahlekkur gestsins á þráðinn", guestId: "Gestanúmer í gátt",
    reply: "Skrifa gestinum (helst í gáttinni)", send: "Senda skilaboð", you: "Þú", guest: "Gestur", lri: "Luxury Rental Iceland",
    oTitle: "Heiti tilboðs", oIntro: "Persónuleg kveðja til gestsins", lines: "Liðir", lLabel: "Lýsing", lQty: "Magn", lUnit: "Eining", lRate: "Verð (kr.)", lAmt: "Upphæð", addLine: "+ Bæta við lið",
    disc: "Afsláttur", dNone: "Enginn", dPct: "Prósenta", dFix: "Föst upphæð", dVal: "Afsláttur", dLabel: "Heiti afsláttar", vat: "VSK innifalinn", vatNote: "VSK athugasemd fyrir gest",
    btype: "Tegund bókunar", bR: "Endurgreiðanleg (10% þóknun)", bN: "Óendurgreiðanleg (8%)", bP: "Óendurgreiðanlegur pakki (7%)", hi: "Hidden Iceland tenging (5%)",
    cur: "Sýna samtölu líka í", none: "Aðeins kr.", fxE: "kr. á EUR", fxU: "kr. á USD", valid: "Gildir til", sdate: "Þjónustudagur", stime: "Tími", cancel: "Afbókunarskilmálar", cNote: "Viðbót við afbókunarskilmála", pay: "OnePayButton greiðsluhlekkur",
    comm: "Þóknun LRI", payout: "Til þjónustuaðila", total: "Samtals fyrir gest", save: "Vista drög", ready: "Merkja tilbúið til sendingar", toDraft: "Aftur í drög", sendOffer: "Senda tilboð í þráðinn",
    saved: "Vistað.", isReady: "Tilbúið til sendingar. Tilboðið birtist í þræði gestsins þegar þú smellir á Senda.", sentOk: "Sent í þráðinn í gáttinni.", needs: "Bættu fyrst við a.m.k. einum verðlögðum lið og gildistíma.",
    confirmSend: "Senda þetta tilboð í einkaþráð gestsins núna?", notifyOff: "Tilkynningar í tölvupósti eru óvirkar í bili: ekkert er sent. Gesturinn sér tilboðið í gáttinni.",
    emailIntro: "Gesturinn fær aðeins stutta tilkynningu í tölvupósti. Engin skilaboð eða verð fara út úr gáttinni.", notices: "Tilkynningaskrá", nMode: "Sendingarhamur", reset: "Endurstilla lykilorð gests", resetDone: "Nýtt lykilorð gests (birtist einu sinni):",
    closeQ: "Loka fyrirspurn", reopen: "Opna aftur", noOffer: "Ekkert tilboð enn. Notaðu flipann Verðtilboð til að gera drög.", test: "PRÓF", newOffer: "Nýtt tilboð"
  });
  var $ = function (id) { return document.getElementById(id); };
  var e = LRI.esc, me = null, items = [], partners = [], filter = "all", cur = null, tab = "thread", draft = null, notifyMode = "off";
  var UNITS = ["person", "group", "hour", "trip", "item", "night"];
  function L() { return LRIQ.lang(); }
  function api(p, o) { return LRI.api(p, o, TK); }
  function st(s) { return '<span class="st st-' + e(s) + '">' + (LRI.STATUS[s] ? LRI.STATUS[s][L()] : e(s)) + "</span>"; }
  LRIQ.apply();
  api("/api/auth/me").then(function (j) {
    if (j._status !== 200) { location.replace("./"); return; }
    me = j.user; $("ib-root").hidden = false;
    $("ib-user").textContent = me.label + " (" + me.username + ")";
    $("ib-title").setAttribute("data-q", me.role === "admin" ? "adminTitle" : "title"); LRIQ.apply();
    if (me.type === "accommodation") { $("ib-main").innerHTML = '<p class="ib-note">' + LRIQ.t("accOnly") + "</p>"; return; }
    if (me.role === "admin") $("ib-dash").style.display = "none";
    loadList().then(function () { var h = parseInt(location.hash.slice(1), 10); if (h) open(h); });
    if (me.role === "admin") loadNotices();
  });
  $("ib-out").addEventListener("click", function () { api("/api/auth/logout", { method: "POST", body: {} }).finally(function () { try { sessionStorage.removeItem(TK); sessionStorage.removeItem("lri-partner-session"); } catch (x) {} location.href = "./"; }); });
  function loadList() {
    return api("/api/portal/inquiries").then(function (j) { items = j.inquiries || []; partners = j.partners || []; notifyMode = j.notifyMode || "off"; renderList(); });
  }
  function renderList() {
    var fs = ["all", "new", "offer_drafted", "offer_ready", "sent", "accepted", "declined"];
    $("ib-filters").innerHTML = fs.map(function (f) { var n = f === "all" ? items.length : items.filter(function (i) { return i.status === f; }).length; return '<button type="button" data-f="' + f + '" class="' + (f === filter ? "is-on" : "") + '">' + (f === "all" ? LRIQ.t("all") : LRI.STATUS[f][L()]) + " (" + n + ")</button>"; }).join("");
    var list = items.filter(function (i) { return filter === "all" || i.status === filter; });
    $("ib-list").innerHTML = list.length ? list.map(function (i) {
      return '<li data-id="' + i.id + '" class="' + (cur && cur.inquiry.id === i.id ? "is-active" : "") + '"><span class="ref">' + e(i.ref) + "</span>" + (i.isTest ? '<span class="iq-test">' + LRIQ.t("test") + "</span>" : "") + st(i.status) + (i.unread ? ' <span class="st st-new">' + i.unread + "</span>" : "") +
        '<span class="nm">' + e(i.name) + '</span><span class="sub">' + e(LRI.CAT[i.category] ? LRI.CAT[i.category][L()] : i.category) + " · " + LRI.fmtDay(i.dateFrom, L()) + " · " + e(i.guests) + " " + LRIQ.t("guests").toLowerCase() + (me.role === "admin" ? " · " + e(i.partner || LRIQ.t("unassigned")) : "") + "</span></li>";
    }).join("") : '<li class="ib-note">' + LRIQ.t("empty") + "</li>";
  }
  $("ib-filters").addEventListener("click", function (ev) { var b = ev.target.closest("[data-f]"); if (b) { filter = b.getAttribute("data-f"); renderList(); } });
  $("ib-list").addEventListener("click", function (ev) { var li = ev.target.closest("[data-id]"); if (li) open(+li.getAttribute("data-id")); });
  function latestOffer() { return cur && cur.offers.length ? cur.offers[cur.offers.length - 1] : null; }
  function blankOffer() {
    var i = cur.inquiry, d = new Date(); d.setDate(d.getDate() + 7);
    return { title: i.service || (LRI.CAT[i.category] ? LRI.CAT[i.category][i.lang] : ""), intro: "", lang: i.lang, lines: [{ label: "", qty: i.guests || 1, unit: "person", rate: 0 }], discountType: "none", discountValue: 0, discountLabel: "", vatRate: 11,
      vatNote: i.lang === "is" ? "Öll verð eru í íslenskum krónum með virðisaukaskatti." : "All prices are in Icelandic krónur and include Icelandic VAT.", bookingType: "refundable", hiddenIceland: false, showCurrency: "", fxEUR: 145, fxUSD: 138,
      validUntil: d.toISOString().slice(0, 10), cancelPreset: "moderate", cancelNote: "", payLink: "https://onepaybutton.com/pay/PLACEHOLDER", serviceDate: i.dateFrom || "", serviceTime: i.timePref || "" };
  }
  function open(id) {
    return api("/api/portal/inquiries/" + id).then(function (j) {
      if (j._status !== 200) return;
      cur = j; location.hash = id;
      var o = latestOffer(); draft = o && (o.status === "draft" || o.status === "ready") ? JSON.parse(JSON.stringify(o.data)) : null;
      if (!draft && !o) draft = blankOffer();
      renderDetail(); renderList();
      var it = items.filter(function (x) { return x.id === id; })[0]; if (it) it.unread = 0;
    });
  }
  function renderDetail() {
    var i = cur.inquiry, Ln = L();
    var assign = me.role === "admin" ? '<div><b>' + LRIQ.t("partner") + '</b><select id="ib-assign"><option value="">' + LRIQ.t("unassigned") + "</option>" + partners.map(function (p) { return '<option value="' + e(p) + '"' + (p === i.partner ? " selected" : "") + ">" + e(p) + "</option>"; }).join("") + "</select></div>" : "";
    $("ib-main").innerHTML = '<div class="ib-panel"><span class="ref">' + e(i.ref) + "</span>" + (i.isTest ? '<span class="iq-test">' + LRIQ.t("test") + "</span>" : "") + st(i.status) +
      "<h2>" + e(i.name) + " · " + e(i.service || (LRI.CAT[i.category] ? LRI.CAT[i.category][Ln] : i.category)) + "</h2>" +
      '<div class="ib-facts"><div><b>' + LRIQ.t("email") + "</b>" + e(i.email) + "</div><div><b>" + LRIQ.t("phone") + "</b>" + e(i.phone || "—") + "</div><div><b>" + LRIQ.t("date") + "</b>" + LRI.fmtDay(i.dateFrom, Ln) + (i.dateTo && i.dateTo !== i.dateFrom ? " – " + LRI.fmtDay(i.dateTo, Ln) : "") + "</div><div><b>" + LRIQ.t("time") + "</b>" + e(i.timePref || "—") + "</div><div><b>" + LRIQ.t("guests") + "</b>" + e(i.guests) + "</div><div><b>" + LRIQ.t("lang") + "</b>" + (i.lang === "is" ? "Íslenska" : "English") + "</div>" + assign + "</div>" +
      '<p class="ib-note"><b>' + LRIQ.t("guestLink") + ':</b> <a class="ib-link" href="' + e(i.guestLink) + '" target="_blank" rel="noopener">' + e(i.guestLink) + "</a></p>" +
      (me.role === "admin" ? '<p class="ib-note"><b>' + LRIQ.t("guestId") + ":</b> " + e(i.guestId || "—") + ' <button type="button" class="btn btn-sm" id="ib-reset">' + LRIQ.t("reset") + '</button> <span id="ib-reset-out"></span> <button type="button" class="btn btn-sm" id="ib-close">' + LRIQ.t(i.status === "closed" ? "reopen" : "closeQ") + "</button></p>" : "") +
      '<div class="ib-tabs">' + ["thread", "offer", "preview", "email"].map(function (t) { return '<button type="button" data-tab="' + t + '" class="' + (t === tab ? "is-on" : "") + '">' + LRIQ.t("t" + t.charAt(0).toUpperCase() + t.slice(1)) + "</button>"; }).join("") + "</div>" +
      '<div id="ib-tab"></div></div>';
    renderTab();
  }
  function renderTab() {
    var box = $("ib-tab"); if (!box) return;
    if (tab === "thread") box.innerHTML = threadHtml();
    else if (tab === "offer") box.innerHTML = composerHtml();
    else if (tab === "preview") box.innerHTML = previewHtml();
    else box.innerHTML = '<p class="ib-note">' + LRIQ.t("emailIntro") + '</p><p class="ib-note">' + (notifyMode === "off" ? LRIQ.t("notifyOff") : LRIQ.t("nMode") + ": " + e(notifyMode)) + '</p><p class="ib-note"><b>Subject:</b> ' + e(cur.notifyPreview.subject) + '</p><div class="mail-prev">' + e(cur.notifyPreview.text) + "</div>";
    if (tab === "offer") calc();
  }
  function threadHtml() {
    var offers = {}; cur.offers.forEach(function (o) { offers[o.id] = o; });
    return '<div class="thread">' + cur.messages.map(function (m) {
      if (m.kind === "offer") { var o = offers[m.offerId]; if (!o) return ""; return '<div class="msg offer">' + LRI.renderOffer(o.data, o.totals, { lang: o.data.lang, status: o.status }) + "</div>"; }
      var cls = m.role === "guest" ? "" : m.role === "system" ? "sys" : "me";
      var who = m.role === "guest" ? LRIQ.t("guest") + " · " + (m.author || "") : m.role === "admin" ? LRIQ.t("lri") : m.role === "partner" ? (m.author || "") : "";
      return '<div class="msg ' + cls + '">' + (who ? '<span class="who">' + e(who) + " · " + new Date(m.at).toLocaleString(L() === "is" ? "is-IS" : "en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) + "</span>" : "") + e(m.body) + "</div>";
    }).join("") + '</div><form id="ib-reply" class="reply"><textarea name="body" maxlength="4000" placeholder="' + e(LRIQ.t("reply")) + '"></textarea><button class="btn btn-filled" type="submit">' + LRIQ.t("send") + "</button></form>";
  }
  function opt(v, cur, label) { return '<option value="' + v + '"' + (String(v) === String(cur) ? " selected" : "") + ">" + e(label) + "</option>"; }
  function composerHtml() {
    var o = latestOffer();
    if (!draft) return '<p class="ib-note">' + (o ? LRI.STATUS[o.status][L()] : "") + '</p><button type="button" class="btn" id="cmp-new">' + LRIQ.t("newOffer") + "</button>";
    var d = draft, U = { person: { en: "per guest", is: "á gest" }, group: { en: "per group", is: "á hóp" }, hour: { en: "per hour", is: "á klst." }, trip: { en: "per trip", is: "á ferð" }, item: { en: "per item", is: "á stk." }, night: { en: "per night", is: "á nótt" } };
    var locked = o && o.status === "ready";
    return '<form id="cmp" class="cmp"' + (locked ? ' data-locked="1"' : "") + '>' +
      '<div class="cmp-grid"><div><label>' + LRIQ.t("oTitle") + '</label><input name="title" value="' + e(d.title) + '"></div><div><label>' + LRIQ.t("lang") + '</label><select name="lang">' + opt("en", d.lang, "English") + opt("is", d.lang, "Íslenska") + '</select></div><div><label>' + LRIQ.t("sdate") + '</label><input type="date" name="serviceDate" value="' + e(d.serviceDate) + '"></div><div><label>' + LRIQ.t("stime") + '</label><input name="serviceTime" value="' + e(d.serviceTime) + '"></div></div>' +
      '<div class="cmp-wide"><label class="of-sub">' + LRIQ.t("oIntro") + '</label><textarea name="intro" rows="3">' + e(d.intro) + "</textarea></div>" +
      '<h4 class="of-sub">' + LRIQ.t("lines") + '</h4><table class="cmp-lines"><thead><tr><th>' + LRIQ.t("lLabel") + "</th><th>" + LRIQ.t("lQty") + "</th><th>" + LRIQ.t("lUnit") + "</th><th>" + LRIQ.t("lRate") + "</th><th>" + LRIQ.t("lAmt") + '</th><th></th></tr></thead><tbody id="cmp-lines">' +
      d.lines.map(function (l, k) { return '<tr data-k="' + k + '"><td><input data-l="label" value="' + e(l.label) + '"></td><td style="width:70px"><input data-l="qty" type="number" step="0.5" min="0" value="' + e(l.qty) + '"></td><td style="width:120px"><select data-l="unit">' + UNITS.map(function (u) { return opt(u, l.unit, U[u][L()]); }).join("") + '</select></td><td style="width:120px"><input data-l="rate" type="number" min="0" step="500" value="' + e(l.rate) + '"></td><td class="amt" style="width:120px;text-align:right"></td><td><button type="button" class="btn btn-sm" data-del="' + k + '">×</button></td></tr>'; }).join("") +
      '</tbody></table><button type="button" class="btn btn-sm" id="cmp-add">' + LRIQ.t("addLine") + "</button>" +
      '<div class="cmp-grid"><div><label>' + LRIQ.t("disc") + '</label><select name="discountType">' + opt("none", d.discountType, LRIQ.t("dNone")) + opt("percent", d.discountType, LRIQ.t("dPct")) + opt("fixed", d.discountType, LRIQ.t("dFix")) + '</select></div><div><label>' + LRIQ.t("dVal") + '</label><input type="number" min="0" name="discountValue" value="' + e(d.discountValue) + '"></div><div><label>' + LRIQ.t("dLabel") + '</label><input name="discountLabel" value="' + e(d.discountLabel) + '"></div>' +
      '<div><label>' + LRIQ.t("vat") + '</label><select name="vatRate">' + opt(11, d.vatRate, "11%") + opt(24, d.vatRate, "24%") + opt(0, d.vatRate, "0%") + '</select></div></div>' +
      '<div class="cmp-wide"><label class="of-sub">' + LRIQ.t("vatNote") + '</label><input name="vatNote" value="' + e(d.vatNote) + '"></div>' +
      '<div class="cmp-grid"><div><label>' + LRIQ.t("btype") + '</label><select name="bookingType">' + opt("refundable", d.bookingType, LRIQ.t("bR")) + opt("nonrefundable", d.bookingType, LRIQ.t("bN")) + opt("nonrefundable_package", d.bookingType, LRIQ.t("bP")) + '</select></div><div><label>&nbsp;</label><label style="text-transform:none;letter-spacing:0;color:inherit;font-size:14px"><input type="checkbox" name="hiddenIceland"' + (d.hiddenIceland ? " checked" : "") + "> " + LRIQ.t("hi") + "</label></div>" +
      '<div><label>' + LRIQ.t("cancel") + '</label><select name="cancelPreset">' + ["flexible", "moderate", "strict"].map(function (p) { var P = LRI.PRESETS[p]; return opt(p, d.cancelPreset, p.charAt(0).toUpperCase() + p.slice(1) + " (" + P.freeDays + "d / " + P.lateFee + "%)"); }).join("") + '</select></div><div><label>' + LRIQ.t("valid") + '</label><input type="date" name="validUntil" value="' + e(d.validUntil) + '"></div></div>' +
      '<div class="cmp-wide"><label class="of-sub">' + LRIQ.t("cNote") + '</label><input name="cancelNote" value="' + e(d.cancelNote) + '"></div>' +
      '<div class="cmp-grid"><div><label>' + LRIQ.t("cur") + '</label><select name="showCurrency">' + opt("", d.showCurrency, LRIQ.t("none")) + opt("EUR", d.showCurrency, "EUR") + opt("USD", d.showCurrency, "USD") + '</select></div><div><label>' + LRIQ.t("fxE") + '</label><input type="number" name="fxEUR" value="' + e(d.fxEUR) + '"></div><div><label>' + LRIQ.t("fxU") + '</label><input type="number" name="fxUSD" value="' + e(d.fxUSD) + '"></div><div><label>' + LRIQ.t("pay") + '</label><input name="payLink" value="' + e(d.payLink) + '"></div></div>' +
      '<div class="cmp-comm" id="cmp-comm"></div>' +
      '<div class="cmp-bar">' + (locked ? '<button type="button" class="btn" id="cmp-todraft">' + LRIQ.t("toDraft") + '</button><button type="button" class="btn btn-filled" id="cmp-send">' + LRIQ.t("sendOffer") + "</button>" : '<button type="button" class="btn" id="cmp-save">' + LRIQ.t("save") + '</button><button type="button" class="btn btn-filled" id="cmp-ready">' + LRIQ.t("ready") + "</button>") +
      '<span class="cmp-flash" id="cmp-flash">' + (locked ? LRIQ.t("isReady") : "") + "</span></div></form>";
  }
  function readForm() {
    var f = $("cmp"); if (!f) return;
    ["title", "lang", "serviceDate", "serviceTime", "intro", "discountType", "discountLabel", "vatNote", "bookingType", "cancelPreset", "validUntil", "cancelNote", "showCurrency", "payLink"].forEach(function (k) { draft[k] = f[k].value; });
    ["discountValue", "vatRate", "fxEUR", "fxUSD"].forEach(function (k) { draft[k] = Number(f[k].value) || 0; });
    draft.hiddenIceland = f.hiddenIceland.checked;
    draft.lines = [].map.call(f.querySelectorAll("#cmp-lines tr"), function (tr) { return { label: tr.querySelector('[data-l="label"]').value, qty: Number(tr.querySelector('[data-l="qty"]').value) || 0, unit: tr.querySelector('[data-l="unit"]').value, rate: Number(tr.querySelector('[data-l="rate"]').value) || 0 }; });
  }
  function calc() {
    if (!$("cmp")) return; readForm();
    var t = LRI.offerTotals(draft), m = function (n) { return LRI.money(n, L()); };
    [].forEach.call($("cmp").querySelectorAll("#cmp-lines tr"), function (tr, k) { tr.querySelector(".amt").textContent = m(t.lines[k].amount); });
    $("cmp-comm").innerHTML = "<b>" + LRIQ.t("total") + ":</b> " + m(t.total) + (t.showCurrency ? " (≈ " + (t.showCurrency === "EUR" ? "€" : "$") + Math.round(t.totalForeign).toLocaleString() + ")" : "") + " · <b>" + LRIQ.t("comm") + " " + t.commissionPct + "%:</b> " + m(t.commission) + " · <b>" + LRIQ.t("payout") + ":</b> " + m(t.partnerPayout);
  }
  function previewHtml() {
    var o = latestOffer();
    var d = draft || (o && o.data); if (!d) return '<p class="ib-note">' + LRIQ.t("noOffer") + "</p>";
    var status = draft ? (o && (o.status === "ready" || o.status === "draft") ? o.status : "draft") : o.status;
    return LRI.renderOffer(d, LRI.offerTotals(d), { lang: d.lang, status: status, preview: true }) + '<p class="ib-note" style="margin-top:12px"><a class="ib-link" href="' + e(cur.inquiry.guestLink) + '" target="_blank" rel="noopener">' + e(cur.inquiry.guestLink) + "</a></p>";
  }
  function flashMsg(k) { var f = $("cmp-flash"); if (f) f.textContent = LRIQ.t(k); }
  function saveDraft() {
    readForm(); var o = latestOffer();
    var p = o && o.status === "draft" ? api("/api/portal/inquiries/" + cur.inquiry.id + "/offers/" + o.id, { method: "PUT", body: { data: draft } }) : api("/api/portal/inquiries/" + cur.inquiry.id + "/offers", { method: "POST", body: { data: draft } });
    return p.then(function (j) { return open(cur.inquiry.id).then(function () { loadList(); return j; }); });
  }
  document.addEventListener("input", function (ev) { if (ev.target.closest && ev.target.closest("#cmp")) calc(); });
  document.addEventListener("change", function (ev) { if (ev.target.closest && ev.target.closest("#cmp")) calc(); if (ev.target.id === "ib-assign") api("/api/portal/inquiries/" + cur.inquiry.id, { method: "PATCH", body: { partner: ev.target.value } }).then(loadList); });
  document.addEventListener("click", function (ev) {
    var t = ev.target;
    if (t.closest("[data-tab]")) { if (tab === "offer" && draft) readForm(); tab = t.closest("[data-tab]").getAttribute("data-tab"); renderDetail(); return; }
    if (t.id === "cmp-add") { readForm(); draft.lines.push({ label: "", qty: 1, unit: "item", rate: 0 }); renderTab(); return; }
    if (t.hasAttribute && t.hasAttribute("data-del")) { readForm(); draft.lines.splice(+t.getAttribute("data-del"), 1); renderTab(); return; }
    if (t.id === "cmp-new") { draft = blankOffer(); renderTab(); return; }
    if (t.id === "cmp-save") { saveDraft().then(function () { tab = "offer"; renderDetail(); flashMsg("saved"); }); return; }
    if (t.id === "cmp-ready") { saveDraft().then(function () { var o = latestOffer(); return api("/api/portal/inquiries/" + cur.inquiry.id + "/offers/" + o.id + "/ready", { method: "POST", body: {} }); }).then(function (j) { if (j._status !== 200) { flashMsg("needs"); return; } return open(cur.inquiry.id).then(function () { loadList(); }); }); return; }
    if (t.id === "cmp-todraft") { var o1 = latestOffer(); api("/api/portal/inquiries/" + cur.inquiry.id + "/offers/" + o1.id + "/draft", { method: "POST", body: {} }).then(function () { return open(cur.inquiry.id); }).then(loadList); return; }
    if (t.id === "cmp-send") { if (!confirm(LRIQ.t("confirmSend"))) return; var o2 = latestOffer(); api("/api/portal/inquiries/" + cur.inquiry.id + "/offers/" + o2.id + "/send", { method: "POST", body: {} }).then(function () { tab = "thread"; return open(cur.inquiry.id); }).then(loadList); return; }
    if (t.id === "ib-reset") { api("/api/portal/inquiries/" + cur.inquiry.id + "/guest-reset", { method: "POST", body: {} }).then(function (j) { if (j.password) $("ib-reset-out").textContent = LRIQ.t("resetDone") + " " + j.password; }); return; }
    if (t.id === "ib-close") { api("/api/portal/inquiries/" + cur.inquiry.id, { method: "PATCH", body: { status: cur.inquiry.status === "closed" ? "reopen" : "closed" } }).then(function () { return open(cur.inquiry.id); }).then(loadList); return; }
  });
  document.addEventListener("submit", function (ev) {
    if (ev.target.id !== "ib-reply") return; ev.preventDefault();
    var body = ev.target.body.value.trim(); if (!body) return;
    api("/api/portal/inquiries/" + cur.inquiry.id + "/messages", { method: "POST", body: { body: body } }).then(function () { return open(cur.inquiry.id); }).then(loadList);
  });
  function loadNotices() {
    api("/api/portal/notifications").then(function (j) {
      $("ib-notices").hidden = false;
      $("ib-notices-body").innerHTML = '<p class="ib-note">' + LRIQ.t("nMode") + ": <b>" + e(j.mode) + "</b></p><table class=\"pd-table\"><tbody>" + (j.notifications || []).slice(0, 30).map(function (n) { return "<tr><td>" + new Date(n.created_at).toLocaleString("en-GB") + "</td><td>" + e(n.ref || "") + "</td><td>" + e(n.to_role) + "</td><td>" + e(n.subject) + "</td><td>" + e(n.note) + "</td></tr>"; }).join("") + "</tbody></table>";
    });
  }
  document.addEventListener("lri:langchange", function () { renderList(); if (cur) { if (tab === "offer" && draft) readForm(); renderDetail(); } });
})();
