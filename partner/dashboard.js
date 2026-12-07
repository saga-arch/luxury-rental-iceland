(function () {
  var auth = window.LRIPartnerAuth;
  var demo = window.LRI_PARTNER_DEMO;
  var user = auth.currentUser();
  if (!user) { window.location.replace("./"); return; }

  var root = document.getElementById("pd-root");
  root.hidden = false;
  document.getElementById("pd-user").textContent = user;

  var data = auth.loadData(user);
  var REGIONS = ["south-coast", "golden-circle", "reykjavik", "reykjavik-area", "west", "north", "east", "highlands"];
  var PRESETS = {
    flexible: { freeDays: 1, lateFee: 100, noShowFee: 100 },
    moderate: { freeDays: 14, lateFee: 50, noShowFee: 100 },
    strict: { freeDays: 30, lateFee: 100, noShowFee: 100 }
  };

  function t(k) { return LRI.t(k); }
  function tx(o) { return LRI.tx(o); }
  function locale() { return LRI.lang === "is" ? "is-IS" : "en-GB"; }
  function isk(n) {
    n = Math.round(Number(n) || 0);
    return LRI.lang === "is" ? n.toLocaleString("is-IS") + " kr." : n.toLocaleString("en-GB") + " ISK";
  }
  function regionName(r) { return t((LRI.LOC_KEYS && LRI.LOC_KEYS[r]) || "loc.southCoast"); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function parseISO(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function fmtDate(s) { return parseISO(s).toLocaleDateString(locale(), { day: "numeric", month: "short", year: "numeric" }); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function isoOf(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function todayISO() { return isoOf(new Date()); }
  function typeLabel(type) { return t("partner.type." + type); }
  function persist() { return auth.saveData(user, data); }
  function flash(el, key) {
    el.textContent = t(key);
    el.setAttribute("data-flash", key);
    clearTimeout(el._timer);
    el._timer = setTimeout(function () { el.textContent = ""; el.removeAttribute("data-flash"); }, 3500);
  }

  /* ---------- Tabs ---------- */
  var navButtons = document.querySelectorAll(".pd-nav button");
  function showPanel(id, updateHash) {
    var found = false;
    navButtons.forEach(function (b) {
      var on = b.getAttribute("data-panel") === id;
      if (on) found = true;
      b.classList.toggle("is-active", on);
    });
    if (!found) id = "listing";
    document.querySelectorAll(".pd-panel").forEach(function (p) {
      p.classList.toggle("is-active", p.getAttribute("data-panel-id") === id);
    });
    if (!found) navButtons[0].classList.add("is-active");
    if (updateHash) { try { history.replaceState(null, "", "#" + id); } catch (e) {} }
  }
  navButtons.forEach(function (b) {
    b.addEventListener("click", function () { showPanel(b.getAttribute("data-panel"), true); });
  });
  showPanel((location.hash || "").replace("#", ""), false);

  /* ---------- Listing ---------- */
  var lf = document.getElementById("listing-form");
  var regionSel = document.getElementById("ls-region");
  var photoBox = document.getElementById("ls-photos");

  function fillRegions() {
    regionSel.innerHTML = REGIONS.map(function (r) {
      return '<option value="' + r + '"' + (r === data.listing.region ? " selected" : "") + ">" + esc(regionName(r)) + "</option>";
    }).join("");
  }

  function renderPhotos() {
    var sel = data.listing.photos;
    photoBox.innerHTML = demo.PHOTOS.map(function (p) {
      var on = sel.indexOf(p) !== -1;
      var cover = sel[0] === p;
      return '<button type="button" class="pd-photo' + (on ? " is-on" : "") + (cover ? " is-cover" : "") + '" data-photo="' + p + '" data-cover-label="' + esc(t("partner.cover")) + '" aria-pressed="' + on + '">' +
        '<img src="../images/' + p + '.webp" alt="' + esc(t("tag.illustrative")) + '" loading="lazy"></button>';
    }).join("");
  }
  photoBox.addEventListener("click", function (e) {
    var b = e.target.closest("[data-photo]");
    if (!b) return;
    var p = b.getAttribute("data-photo");
    var i = data.listing.photos.indexOf(p);
    if (i === -1) data.listing.photos.push(p); else data.listing.photos.splice(i, 1);
    renderPhotos();
    renderPreview();
  });

  function listingDescription() {
    var d = data.listing.description;
    if (typeof d === "string") return d;
    return tx(d);
  }

  function readListingForm() {
    var desc = lf.description.value;
    var cur = data.listing.description;
    if (typeof cur === "string") cur = { en: cur, is: cur };
    if (desc !== tx(cur)) cur = Object.assign({}, cur, (function (o) { o[LRI.lang] = desc; return o; })({}));
    return {
      name: lf.name.value.trim() || data.listing.name,
      region: regionSel.value,
      price: Math.max(0, Math.round(Number(lf.price.value) || 0)),
      description: cur,
      photos: data.listing.photos.slice()
    };
  }

  function fillListingForm() {
    lf.name.value = data.listing.name;
    lf.price.value = data.listing.price;
    lf.description.value = listingDescription();
    fillRegions();
    renderPhotos();
    renderPreview();
  }

  function renderPreview() {
    var draft = readListingForm();
    var img = document.getElementById("pv-img");
    var cover = data.listing.photos[0];
    img.src = cover ? "../images/" + cover + ".webp" : "";
    img.alt = t("tag.illustrative");
    img.style.visibility = cover ? "visible" : "hidden";
    document.getElementById("pv-region").textContent = regionName(draft.region);
    document.getElementById("pv-name").textContent = draft.name;
    var d = draft.description;
    document.getElementById("pv-desc").textContent = typeof d === "string" ? d : tx(d);
    document.getElementById("pv-price").innerHTML = esc(isk(draft.price)) + " <small>" + esc(t("partner.perNight")) + "</small>";
  }
  lf.addEventListener("input", renderPreview);
  lf.addEventListener("change", renderPreview);
  lf.addEventListener("submit", function (e) {
    e.preventDefault();
    data.listing = readListingForm();
    flash(document.getElementById("listing-status"), persist() ? "partner.saved" : "partner.saveFailed");
    renderPreview();
    renderBookings();
    renderCommission();
  });

  /* ---------- Calendar ---------- */
  var calMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  function bookedMap() {
    var m = {};
    data.bookings.forEach(function (b) {
      if (b.status === "cancelled") return;
      var d = parseISO(b.checkIn);
      var end = parseISO(b.checkOut);
      while (d < end) { m[isoOf(d)] = b; d.setDate(d.getDate() + 1); }
    });
    return m;
  }
  function renderCalendar() {
    var grid = document.getElementById("cal-grid");
    var y = calMonth.getFullYear(), mo = calMonth.getMonth();
    document.getElementById("cal-title").textContent = calMonth.toLocaleDateString(locale(), { month: "long", year: "numeric" });
    var dows = [];
    for (var i = 0; i < 7; i++) { // Monday first
      var dd = new Date(2026, 11, 7 + i);
      dows.push('<div class="dow">' + esc(dd.toLocaleDateString(locale(), { weekday: "short" })) + "</div>");
    }
    var first = new Date(y, mo, 1);
    var lead = (first.getDay() + 6) % 7;
    var days = new Date(y, mo + 1, 0).getDate();
    var booked = bookedMap();
    var today = todayISO();
    var html = dows.join("");
    for (var k = 0; k < lead; k++) html += '<div class="pd-day is-out"></div>';
    for (var dnum = 1; dnum <= days; dnum++) {
      var iso = isoOf(new Date(y, mo, dnum));
      var cls = "pd-day", label = t("partner.calAvailable"), disabled = "";
      if (booked[iso]) { cls += " is-booked"; label = booked[iso].id; disabled = " disabled"; }
      else if (data.blocked.indexOf(iso) !== -1) { cls += " is-blocked"; label = t("partner.calBlocked"); }
      if (iso < today) { cls += " is-past"; disabled = " disabled"; }
      html += '<button type="button" class="' + cls + '" data-date="' + iso + '"' + disabled + '><span class="n">' + dnum + '</span><span class="s">' + esc(label) + "</span></button>";
    }
    grid.innerHTML = html;
  }
  document.getElementById("cal-grid").addEventListener("click", function (e) {
    var b = e.target.closest("[data-date]");
    if (!b || b.disabled) return;
    var iso = b.getAttribute("data-date");
    var i = data.blocked.indexOf(iso);
    if (i === -1) data.blocked.push(iso); else data.blocked.splice(i, 1);
    persist();
    renderCalendar();
    flash(document.getElementById("cal-status"), "partner.saved");
  });
  document.getElementById("cal-prev").addEventListener("click", function () { calMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() - 1, 1); renderCalendar(); });
  document.getElementById("cal-next").addEventListener("click", function () { calMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() + 1, 1); renderCalendar(); });

  /* ---------- Cancellation rules ---------- */
  var cf = document.getElementById("cancel-form");
  var presetBox = document.getElementById("cancel-presets");
  function renderPresets() {
    var cur = data.cancellation.policy;
    presetBox.innerHTML = ["flexible", "moderate", "strict", "custom"].map(function (p) {
      return '<label class="pd-radio"><input type="radio" name="policy" value="' + p + '"' + (p === cur ? " checked" : "") + '><span><strong>' + esc(t("partner.policy." + p)) + '</strong><span>' + esc(t("partner.policyDesc." + p)) + "</span></span></label>";
    }).join("");
  }
  function fillCancelForm() {
    var c = data.cancellation;
    renderPresets();
    cf.freeDays.value = c.freeDays;
    cf.lateFee.value = c.lateFee;
    cf.noShowFee.value = c.noShowFee;
    cf.nonRefundableOffered.checked = !!c.nonRefundableOffered;
    cf.nonRefundableDiscount.value = c.nonRefundableDiscount;
    renderCancelSummary();
  }
  function readCancelForm() {
    var pol = (cf.querySelector('input[name="policy"]:checked') || {}).value || "custom";
    function num(v, max) { return Math.min(max, Math.max(0, Math.round(Number(v) || 0))); }
    return {
      policy: pol,
      freeDays: num(cf.freeDays.value, 365),
      lateFee: num(cf.lateFee.value, 100),
      noShowFee: num(cf.noShowFee.value, 100),
      nonRefundableOffered: cf.nonRefundableOffered.checked,
      nonRefundableDiscount: num(cf.nonRefundableDiscount.value, 50)
    };
  }
  function renderCancelSummary() {
    var c = readCancelForm();
    var s = t("partner.cxSummary").replace("{days}", c.freeDays).replace("{late}", c.lateFee).replace("{noshow}", c.noShowFee);
    if (c.nonRefundableOffered) s += " " + t("partner.cxSummaryNr").replace("{disc}", c.nonRefundableDiscount);
    document.getElementById("cancel-summary").textContent = s;
  }
  presetBox.addEventListener("change", function (e) {
    var p = e.target.value;
    if (PRESETS[p]) {
      cf.freeDays.value = PRESETS[p].freeDays;
      cf.lateFee.value = PRESETS[p].lateFee;
      cf.noShowFee.value = PRESETS[p].noShowFee;
    }
    renderCancelSummary();
  });
  cf.addEventListener("input", function (e) {
    if (e.target.name !== "policy" && e.target.type === "number") {
      var custom = cf.querySelector('input[name="policy"][value="custom"]');
      if (custom) custom.checked = true;
    }
    renderCancelSummary();
  });
  cf.addEventListener("change", renderCancelSummary);
  cf.addEventListener("submit", function (e) {
    e.preventDefault();
    data.cancellation = readCancelForm();
    flash(document.getElementById("cancel-status"), persist() ? "partner.saved" : "partner.saveFailed");
  });

  /* ---------- Bookings ---------- */
  function bookingAmount(b) { return b.nights * (Number(data.listing.price) || 0); }
  function statusTag(b) {
    return b.status === "cancelled"
      ? '<span class="pd-tag cancelled">' + esc(t("partner.status.cancelled")) + "</span>"
      : '<span class="pd-tag">' + esc(t("partner.status.confirmed")) + "</span>";
  }
  function renderBookings() {
    var rows = data.bookings.map(function (b) {
      return "<tr><td><strong>" + esc(b.id) + "</strong></td><td>" + esc(tx(b.guest)) + "</td><td>" + esc(fmtDate(b.checkIn)) + "</td><td>" + esc(fmtDate(b.checkOut)) +
        '</td><td class="num">' + b.nights + '</td><td class="num">' + b.guests + "</td><td>" + esc(typeLabel(b.type)) + "</td><td>" + statusTag(b) +
        '</td><td class="num">' + esc(isk(bookingAmount(b))) + "</td></tr>";
    }).join("");
    document.getElementById("bookings-table").innerHTML =
      "<thead><tr><th>" + esc(t("partner.bkRef")) + "</th><th>" + esc(t("partner.bkGuest")) + "</th><th>" + esc(t("partner.bkIn")) + "</th><th>" + esc(t("partner.bkOut")) +
      '</th><th class="num">' + esc(t("partner.bkNights")) + '</th><th class="num">' + esc(t("partner.bkGuests")) + "</th><th>" + esc(t("partner.bkType")) + "</th><th>" + esc(t("partner.bkStatus")) +
      '</th><th class="num">' + esc(t("partner.bkAmount")) + "</th></tr></thead><tbody>" + rows + "</tbody>";
  }

  /* ---------- Commission ---------- */
  function renderCommission() {
    var totalAmount = 0, totalComm = 0;
    var rows = data.bookings.map(function (b) {
      var amount = bookingAmount(b);
      var rate = demo.COMMISSION[b.type] || 0.10;
      var cancelled = b.status === "cancelled";
      var comm = cancelled ? 0 : Math.round(amount * rate);
      if (!cancelled) { totalAmount += amount; totalComm += comm; }
      var when = b.type === "normal" ? t("partner.invAfterStay") : t("partner.invPaid");
      return "<tr><td><strong>" + esc(b.id) + "</strong></td><td>" + esc(typeLabel(b.type)) + '</td><td class="num">' + esc(isk(amount)) +
        '</td><td class="num">' + Math.round(rate * 100) + '%</td><td class="num">' + (cancelled ? "—" : esc(isk(comm))) + "</td><td>" + (cancelled ? esc(t("partner.status.cancelled")) : esc(when)) + "</td></tr>";
    }).join("");
    document.getElementById("comm-table").innerHTML =
      "<thead><tr><th>" + esc(t("partner.bkRef")) + "</th><th>" + esc(t("partner.bkType")) + '</th><th class="num">' + esc(t("partner.bkAmount")) +
      '</th><th class="num">' + esc(t("partner.commRate")) + '</th><th class="num">' + esc(t("partner.commAmount")) + "</th><th>" + esc(t("partner.commInvoice")) + "</th></tr></thead><tbody>" + rows +
      '</tbody><tfoot><tr><td colspan="2">' + esc(t("partner.commTotal")) + '</td><td class="num">' + esc(isk(totalAmount)) + '</td><td></td><td class="num">' + esc(isk(totalComm)) + "</td><td></td></tr></tfoot>";
  }

  /* ---------- Reset / sign out ---------- */
  document.getElementById("pd-reset").addEventListener("click", function () {
    if (!window.confirm(t("partner.resetConfirm"))) return;
    data = auth.resetData(user);
    renderAll();
  });
  document.getElementById("pd-signout").addEventListener("click", function () {
    auth.endSession();
    window.location.href = "./";
  });

  function renderAll() {
    fillListingForm();
    renderCalendar();
    fillCancelForm();
    renderBookings();
    renderCommission();
  }
  renderAll();

  document.addEventListener("lri:langchange", function () {
    // Keep unsaved listing edits in the form, but refresh translated bits.
    var draftName = lf.name.value, draftPrice = lf.price.value;
    renderAll();
    lf.name.value = draftName;
    lf.price.value = draftPrice;
    document.querySelectorAll("[data-flash]").forEach(function (el) { el.textContent = t(el.getAttribute("data-flash")); });
  });
})();
