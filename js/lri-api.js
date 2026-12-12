/* Shared helpers for the service inquiry flow: API calls and the bilingual offer view. */
window.LRI = window.LRI || {};
LRI.API_BASE = "https://lri-inquiry-api.onrender.com";
LRI.api = function (path, opts, tokenKey) {
  opts = opts || {};
  var headers = { Accept: "application/json" };
  if (opts.body !== undefined) headers["Content-Type"] = "application/json";
  var tok = null;
  try { tok = sessionStorage.getItem(tokenKey || "lri-staff-token"); } catch (e) {}
  if (tok && opts.auth !== false) headers.Authorization = "Bearer " + tok;
  return fetch(LRI.API_BASE + path, { method: opts.method || "GET", headers: headers, credentials: "include", body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined })
    .then(function (res) { return res.json().catch(function () { return {}; }).then(function (j) { j._status = res.status; return j; }); });
};
LRI.esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
LRI.money = function (n, lang) { n = Math.round(Number(n) || 0); return lang === "is" ? n.toLocaleString("is-IS") + " kr." : n.toLocaleString("en-GB") + " ISK"; };
LRI.fmtDay = function (iso, lang) { if (!iso) return ""; var p = iso.slice(0, 10).split("-"); return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString(lang === "is" ? "is-IS" : "en-GB", { day: "numeric", month: "long", year: "numeric" }); };
LRI.CAT = {
  chef: { en: "Private chef", is: "Einkakokkur" }, helicopter: { en: "Helicopter", is: "Þyrluferð" }, tour: { en: "Trip or tour", is: "Ferð eða skoðunarferð" },
  boat: { en: "Private boat", is: "Einkabátur" }, driver: { en: "Private driver", is: "Einkabílstjóri" }, flight: { en: "Private flight", is: "Einkaflug" }, other: { en: "Other service", is: "Önnur þjónusta" }
};
LRI.STATUS = {
  "new": { en: "New", is: "Ný" }, offer_drafted: { en: "Offer drafted", is: "Tilboð í drögum" }, offer_ready: { en: "Offer ready", is: "Tilboð tilbúið" },
  sent: { en: "Sent", is: "Sent" }, accepted: { en: "Accepted", is: "Samþykkt" }, declined: { en: "Declined", is: "Hafnað" }, closed: { en: "Closed", is: "Lokað" },
  draft: { en: "Draft", is: "Drög" }, ready: { en: "Ready to send", is: "Tilbúið til sendingar" }
};
LRI.cancelText = function (data, preset, lang) {
  var nr = data.bookingType !== "refundable";
  if (nr) return lang === "is" ? "Óendurgreiðanlegt: eftir greiðslu er ekki endurgreitt við afbókun." : "Non-refundable: once paid, the amount is not refunded on cancellation.";
  preset = preset || { freeDays: 14, lateFee: 50, noShowFee: 100 };
  var d = preset.freeDays;
  return lang === "is"
    ? "Ókeypis afbókun allt að " + d + " " + (d === 1 ? "degi" : "dögum") + " fyrir þjónustudag. Eftir það er " + preset.lateFee + "% gjald, og " + preset.noShowFee + "% ef gestur mætir ekki."
    : "Free cancellation up to " + d + " day" + (d === 1 ? "" : "s") + " before the service date. After that a " + preset.lateFee + "% fee applies, and " + preset.noShowFee + "% for a no-show.";
};
LRI.PRESETS = { flexible: { freeDays: 1, lateFee: 100, noShowFee: 100 }, moderate: { freeDays: 14, lateFee: 50, noShowFee: 100 }, strict: { freeDays: 30, lateFee: 100, noShowFee: 100 } };
/* Same maths as the server (the server recomputes on save). */
LRI.offerTotals = function (d) {
  var lines = (d.lines || []).map(function (l) { var q = Math.max(0, Number(l.qty) || 0), r = Math.max(0, Math.round(Number(l.rate) || 0)); return { label: l.label, qty: q, unit: l.unit, rate: r, amount: Math.round(q * r) }; });
  var sub = lines.reduce(function (a, l) { return a + l.amount; }, 0), disc = 0;
  if (d.discountType === "percent") disc = Math.round(sub * Math.min(100, Math.max(0, Number(d.discountValue) || 0)) / 100);
  else if (d.discountType === "fixed") disc = Math.min(sub, Math.max(0, Math.round(Number(d.discountValue) || 0)));
  var total = sub - disc, vr = [0, 11, 24].indexOf(Number(d.vatRate)) >= 0 ? Number(d.vatRate) : 11;
  var pct = d.hiddenIceland ? 5 : ({ refundable: 10, nonrefundable: 8, nonrefundable_package: 7 }[d.bookingType] || 10);
  var fx = d.showCurrency === "EUR" ? Number(d.fxEUR) || 145 : d.showCurrency === "USD" ? Number(d.fxUSD) || 138 : null;
  return { lines: lines, subtotal: sub, discount: disc, total: total, vatRate: vr, vatIncluded: Math.round(total * vr / (100 + vr)), commissionPct: pct, commission: Math.round(total * pct / 100), partnerPayout: total - Math.round(total * pct / 100), showCurrency: fx ? d.showCurrency : "", fxRate: fx, totalForeign: fx ? Math.round(total / fx * 100) / 100 : null };
};
var UNIT = { person: { en: "guest", is: "gestur" }, group: { en: "group", is: "hópur" }, hour: { en: "hour", is: "klst." }, night: { en: "night", is: "nótt" }, item: { en: "item", is: "stk." }, trip: { en: "trip", is: "ferð" } };
/* Guest-facing offer card. opts: { lang, status, preview, actions } */
LRI.renderOffer = function (d, t, opts) {
  opts = opts || {}; var L = opts.lang === "is" ? "is" : "en", e = LRI.esc, m = function (n) { return LRI.money(n, L); };
  var S = L === "is"
    ? { offer: "Verðtilboð", valid: "Gildir til", item: "Liður", qty: "Magn", rate: "Verð", amount: "Upphæð", sub: "Millisamtala", disc: "Afsláttur", total: "Samtals", vat: "Þar af VSK", approx: "u.þ.b.", fxNote: "Til viðmiðunar á genginu", cancel: "Afbókunarskilmálar", pay: "Greiða örugglega með OnePayButton", payNote: "Greiðslan fer beint til þjónustuaðilans. Greiðsluhlekkurinn verður virkjaður þegar tilboðið er sent.", nr: "Óendurgreiðanlegt", rf: "Endurgreiðanlegt", pkg: "Óendurgreiðanlegur pakki", when: "Dagsetning", accept: "Samþykkja tilboð", decline: "Hafna" }
    : { offer: "Price offer", valid: "Valid until", item: "Item", qty: "Qty", rate: "Rate", amount: "Amount", sub: "Subtotal", disc: "Discount", total: "Total", vat: "Of which VAT", approx: "approx.", fxNote: "Indicative, at a rate of", cancel: "Cancellation terms", pay: "Pay securely with OnePayButton", payNote: "Payment goes directly to the service partner. The pay link is activated when the offer is sent.", nr: "Non-refundable", rf: "Refundable", pkg: "Non-refundable package", when: "Date", accept: "Accept offer", decline: "Decline" };
  var typeLbl = d.bookingType === "nonrefundable" ? S.nr : d.bookingType === "nonrefundable_package" ? S.pkg : S.rf;
  var rows = t.lines.filter(function (l) { return l.label || l.amount; }).map(function (l) {
    var u = UNIT[l.unit] ? UNIT[l.unit][L] : (l.unit || "");
    return "<tr><td>" + e(l.label) + "</td><td>" + e(String(l.qty).replace(".", L === "is" ? "," : ".")) + (u ? " × " + e(u) : "") + "</td><td>" + m(l.rate) + "</td><td>" + m(l.amount) + "</td></tr>";
  }).join("");
  var fx = t.showCurrency && t.totalForeign != null ? '<p class="of-fx">' + S.approx + " " + (t.showCurrency === "EUR" ? "€" : "$") + Number(t.totalForeign).toLocaleString(L === "is" ? "is-IS" : "en-GB", { minimumFractionDigits: 0, maximumFractionDigits: 0 }) + " · " + S.fxNote + " " + t.fxRate + " ISK/" + t.showCurrency + "</p>" : "";
  var preset = opts.cancel || LRI.PRESETS[d.cancelPreset];
  var payOn = opts.status === "sent" && d.payLink && /^https:\/\//.test(d.payLink) && !/PLACEHOLDER/i.test(d.payLink);
  return '<article class="offer-card' + (opts.preview ? " is-preview" : "") + '">' +
    '<header class="of-head"><span class="eyebrow">' + S.offer + (opts.status && LRI.STATUS[opts.status] ? " · " + LRI.STATUS[opts.status][L] : "") + "</span>" +
    "<h3>" + e(d.title || S.offer) + "</h3>" +
    '<p class="of-meta">' + (d.serviceDate ? S.when + ": " + LRI.fmtDay(d.serviceDate, L) + (d.serviceTime ? ", " + e(d.serviceTime) : "") + " · " : "") + typeLbl + (d.validUntil ? " · " + S.valid + " " + LRI.fmtDay(d.validUntil, L) : "") + "</p></header>" +
    (d.intro ? '<p class="of-intro">' + e(d.intro).replace(/\n/g, "<br>") + "</p>" : "") +
    '<table class="of-table"><thead><tr><th>' + S.item + "</th><th>" + S.qty + "</th><th>" + S.rate + "</th><th>" + S.amount + "</th></tr></thead><tbody>" + rows + "</tbody></table>" +
    '<dl class="of-sum"><div><dt>' + S.sub + "</dt><dd>" + m(t.subtotal) + "</dd></div>" +
    (t.discount ? "<div><dt>" + (e(d.discountLabel) || S.disc) + "</dt><dd>− " + m(t.discount) + "</dd></div>" : "") +
    '<div class="of-total"><dt>' + S.total + "</dt><dd>" + m(t.total) + "</dd></div>" +
    (t.vatRate ? "<div><dt>" + S.vat + " (" + t.vatRate + "%)</dt><dd>" + m(t.vatIncluded) + "</dd></div>" : "") + "</dl>" + fx +
    (d.vatNote ? '<p class="of-note">' + e(d.vatNote) + "</p>" : "") +
    '<h4 class="of-sub">' + S.cancel + "</h4><p class=\"of-note\">" + e(LRI.cancelText(d, preset, L)) + (d.cancelNote ? " " + e(d.cancelNote) : "") + "</p>" +
    '<div class="of-pay">' + (payOn ? '<a class="btn btn-filled" href="' + e(d.payLink) + '" target="_blank" rel="noopener">' + S.pay + "</a>" : '<span class="btn btn-filled is-disabled" aria-disabled="true">' + S.pay + "</span>") + '<p class="of-note">' + S.payNote + "</p></div>" +
    (opts.actions ? '<div class="of-actions"><button type="button" class="btn btn-filled" data-offer-accept="' + opts.offerId + '">' + S.accept + '</button><button type="button" class="btn" data-offer-decline="' + opts.offerId + '">' + S.decline + "</button></div>" : "") +
    "</article>";
};
