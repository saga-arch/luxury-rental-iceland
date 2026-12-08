(function () {
  var auth = window.LRIPartnerAuth;
  var demo = window.LRI_PARTNER_DEMO;
  var user = auth.currentUser();
  if (!user) { window.location.replace("./"); return; }

  var root = document.getElementById("pd-root");
  root.hidden = false;
  document.getElementById("pd-user").textContent = user;

  var store = auth.loadData(user);
  var accountType = demo.partnerType(user); // "accommodation" | "service" | "both"
  var mode = accountType === "both"
    ? (store.activeMode === "service" ? "service" : "accommodation")
    : accountType;
  var data = store[mode];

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
  function persist() { return auth.saveData(user, store); }
  function isService() { return mode === "service"; }
  function intOf(v, min) { return Math.max(min || 0, Math.round(Number(v) || 0)); }
  function flash(el, key) {
    el.textContent = t(key);
    el.setAttribute("data-flash", key);
    clearTimeout(el._timer);
    el._timer = setTimeout(function () { el.textContent = ""; el.removeAttribute("data-flash"); }, 3500);
  }
  /* Bilingual text fields: editing in one language only changes that language. */
  function setLangText(cur, value) {
    if (typeof cur === "string") cur = { en: cur, is: cur };
    if (!cur || typeof cur !== "object") cur = { en: "", is: "" };
    if (value !== tx(cur)) { cur = Object.assign({}, cur); cur[LRI.lang] = value; }
    return cur;
  }

  /* ---------- Tabs ---------- */
  var navButtons = document.querySelectorAll(".pd-nav button");
  function panelHidden(id) {
    var b = document.querySelector('.pd-nav button[data-panel="' + id + '"]');
    var only = b && b.getAttribute("data-mode-only");
    return !!only && only !== mode;
  }
  function showPanel(id, updateHash) {
    if (panelHidden(id)) id = "listing";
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
  function currentPanel() {
    var p = document.querySelector(".pd-panel.is-active");
    return p ? p.getAttribute("data-panel-id") : "listing";
  }
  navButtons.forEach(function (b) {
    b.addEventListener("click", function () { showPanel(b.getAttribute("data-panel"), true); });
  });

  /* ---------- Mode (accommodation / service) ---------- */
  var modeBox = document.getElementById("pd-mode");
  var typeBadge = document.getElementById("pd-type-badge");

  /* Elements whose wording follows the mode: [selector, accommodation key, service key] */
  var MODE_LABELS = [
    ['.pd-nav [data-panel="listing"]', "partner.navListing", "partner.navService"],
    ['#panel-listing .pd-panel-head h2', "partner.navListing", "partner.navService"],
    ['#panel-listing .pd-panel-head p', "partner.listingIntro", "partner.serviceIntro"],
    ['label[for="ls-name"]', "partner.lsName", "partner.svName"],
    ['label[for="ls-region"]', "partner.lsRegion", "partner.svArea"],
    ['.pd-nav [data-panel="calendar"]', "partner.navCalendar", "partner.navSlots"],
    ['#panel-calendar .pd-panel-head h2', "partner.navCalendar", "partner.navSlots"],
    ['#panel-calendar .pd-panel-head p', "partner.calIntro", "partner.slotIntro"],
    ['label[for="cx-days"]', "partner.cxFreeDays", "partner.svcCxFreeDays"],
    ['label[for="cx-late"]', "partner.cxLateFee", "partner.svcCxLateFee"],
    ['label[for="cx-noshow"]', "partner.cxNoShow", "partner.svcCxNoShow"],
    ['[data-i18n="partner.commNormalBody"], [data-comm-normal]', "partner.commNormalBody", "partner.svcCommNormalBody"],
    ['[data-i18n="partner.invAfterStay"], [data-inv-after]', "partner.invAfterStay", "partner.svcInvAfter"]
  ];

  function priceLabelKey() {
    if (!isService()) return "partner.lsPrice";
    return data.listing.priceUnit === "group" ? "partner.svPriceGroup" : "partner.svPricePerson";
  }
  function priceSuffixKey() {
    if (!isService()) return "partner.perNight";
    return data.listing.priceUnit === "group" ? "partner.perGroup" : "partner.perPerson";
  }

  function setKey(el, key) {
    if (!el) return;
    el.setAttribute("data-i18n", key);
    el.textContent = t(key);
  }

  function applyModeLabels() {
    MODE_LABELS.forEach(function (m) {
      document.querySelectorAll(m[0]).forEach(function (el) { setKey(el, isService() ? m[2] : m[1]); });
    });
    setKey(document.querySelector('label[for="ls-price"]'), priceLabelKey());
    var commNormal = document.querySelector(".pd-comm-card:nth-child(1) p");
    if (commNormal) { commNormal.setAttribute("data-comm-normal", "1"); setKey(commNormal, isService() ? "partner.svcCommNormalBody" : "partner.commNormalBody"); }
  }

  function applyMode() {
    document.body.setAttribute("data-pd-mode", mode);
    data = store[mode];
    modeBox.hidden = accountType !== "both";
    modeBox.querySelectorAll("[data-mode]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-mode") === mode ? "true" : "false");
    });
    typeBadge.textContent = t(isService() ? "partner.modeService" : "partner.modeAccommodation");
    var slots = document.getElementById("sv-slots");
    slots.hidden = !isService();
    applyModeLabels();
    showPanel(currentPanel(), false);
  }

  modeBox.addEventListener("click", function (e) {
    var b = e.target.closest("[data-mode]");
    if (!b || accountType !== "both") return;
    var m = b.getAttribute("data-mode");
    if (m === mode) return;
    mode = m;
    store.activeMode = m;
    persist();
    applyMode();
    renderAll();
  });

  /* ---------- Listing ---------- */
  var lf = document.getElementById("listing-form");
  var regionSel = document.getElementById("ls-region");
  var photoBox = document.getElementById("ls-photos");
  var amenityBox = document.getElementById("ls-amenities");
  var categorySel = document.getElementById("sv-category");
  var unitSel = document.getElementById("sv-unit");

  function fillRegions() {
    regionSel.innerHTML = REGIONS.map(function (r) {
      return '<option value="' + r + '"' + (r === data.listing.region ? " selected" : "") + ">" + esc(regionName(r)) + "</option>";
    }).join("");
  }

  function fillServiceSelects() {
    categorySel.innerHTML = demo.CATEGORIES.map(function (c) {
      return '<option value="' + c + '"' + (c === data.listing.category ? " selected" : "") + ">" + esc(t("partner.cat." + c)) + "</option>";
    }).join("");
    unitSel.innerHTML = demo.PRICE_UNITS.map(function (u) {
      return '<option value="' + u + '"' + (u === data.listing.priceUnit ? " selected" : "") + ">" + esc(t("partner.unit." + u)) + "</option>";
    }).join("");
  }

  function renderAmenities() {
    var sel = Array.isArray(data.listing.amenities) ? data.listing.amenities : [];
    amenityBox.innerHTML = demo.AMENITIES.map(function (a) {
      var key = (LRI.AMENITY_KEYS && LRI.AMENITY_KEYS[a]) || a;
      return '<label class="check"><input type="checkbox" name="amenities" value="' + a + '"' + (sel.indexOf(a) !== -1 ? " checked" : "") + '><span>' + esc(t(key)) + "</span></label>";
    }).join("");
  }

  function renderPhotos() {
    var sel = data.listing.photos || [];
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
    if (!Array.isArray(data.listing.photos)) data.listing.photos = [];
    var i = data.listing.photos.indexOf(p);
    if (i === -1) data.listing.photos.push(p); else data.listing.photos.splice(i, 1);
    renderPhotos();
    renderPreview();
  });

  function listingDescription() { return tx(data.listing.description); }

  function readListingForm() {
    var out = Object.assign({}, data.listing);
    out.name = lf.name.value.trim() || data.listing.name;
    out.region = regionSel.value;
    out.price = intOf(lf.price.value);
    out.description = setLangText(data.listing.description, lf.description.value);
    out.photos = (data.listing.photos || []).slice();
    if (isService()) {
      out.category = categorySel.value || data.listing.category;
      out.priceUnit = unitSel.value === "group" ? "group" : "person";
      out.duration = setLangText(data.listing.duration, lf.duration.value.trim());
      out.groupMin = intOf(lf.groupMin.value, 1);
      out.groupMax = Math.max(out.groupMin, intOf(lf.groupMax.value, 1));
      out.meetingPoint = setLangText(data.listing.meetingPoint, lf.meetingPoint.value.trim());
      out.included = setLangText(data.listing.included, lf.included.value.trim());
    } else {
      out.bedrooms = intOf(lf.bedrooms.value);
      out.beds = intOf(lf.beds.value);
      out.baths = intOf(lf.baths.value);
      out.amenities = Array.from(amenityBox.querySelectorAll('input[name="amenities"]:checked')).map(function (el) { return el.value; });
    }
    return out;
  }

  function fillListingForm() {
    var l = data.listing;
    lf.name.value = l.name || "";
    lf.price.value = l.price || 0;
    lf.description.value = listingDescription();
    if (isService()) {
      lf.duration.value = tx(l.duration);
      lf.groupMin.value = l.groupMin || 1;
      lf.groupMax.value = l.groupMax || 1;
      lf.meetingPoint.value = tx(l.meetingPoint);
      lf.included.value = tx(l.included);
      fillServiceSelects();
    } else {
      lf.bedrooms.value = l.bedrooms || 0;
      lf.beds.value = l.beds || 0;
      lf.baths.value = l.baths || 0;
      renderAmenities();
    }
    fillRegions();
    renderPhotos();
    renderPreview();
  }

  function previewSpecs(d) {
    if (isService()) {
      var parts = [t("partner.cat." + d.category)];
      if (tx(d.duration)) parts.push(tx(d.duration));
      parts.push(t("partner.svGroupRange").replace("{min}", d.groupMin || 1).replace("{max}", d.groupMax || 1));
      return parts.join(" · ");
    }
    return t("partner.lsRoomsLine").replace("{bedrooms}", d.bedrooms || 0).replace("{beds}", d.beds || 0).replace("{baths}", d.baths || 0);
  }

  function renderPreview() {
    var draft = readListingForm();
    var img = document.getElementById("pv-img");
    var cover = (data.listing.photos || [])[0];
    img.src = cover ? "../images/" + cover + ".webp" : "";
    img.alt = t("tag.illustrative");
    img.style.visibility = cover ? "visible" : "hidden";
    document.getElementById("pv-region").textContent = regionName(draft.region);
    document.getElementById("pv-name").textContent = draft.name;
    document.getElementById("pv-specs").textContent = previewSpecs(draft);
    document.getElementById("pv-desc").textContent = tx(draft.description);
    var unitKey = !isService() ? "partner.perNight" : (draft.priceUnit === "group" ? "partner.perGroup" : "partner.perPerson");
    document.getElementById("pv-price").innerHTML = esc(isk(draft.price)) + " <small>" + esc(t(unitKey)) + "</small>";
  }
  lf.addEventListener("input", renderPreview);
  lf.addEventListener("change", function () {
    if (isService()) setKey(document.querySelector('label[for="ls-price"]'), unitSel.value === "group" ? "partner.svPriceGroup" : "partner.svPricePerson");
    renderPreview();
  });
  lf.addEventListener("submit", function (e) {
    e.preventDefault();
    data.listing = readListingForm();
    flash(document.getElementById("listing-status"), persist() ? "partner.saved" : "partner.saveFailed");
    fillListingForm();
    renderBookings();
    renderCommission();
  });

  /* ---------- Calendar (nightly) / time slots (service) ---------- */
  var calMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  var selectedDay = null;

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
  function slotKey(date, time) { return date + "T" + time; }
  function serviceSlotBookings() {
    var m = {};
    (data.bookings || []).forEach(function (b) {
      if (b.status === "cancelled") return;
      m[slotKey(b.date, b.time)] = b;
    });
    return m;
  }
  function blockedSlots() {
    if (!Array.isArray(data.blockedSlots)) data.blockedSlots = [];
    return data.blockedSlots;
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
    var booked = isService() ? serviceSlotBookings() : bookedMap();
    var today = todayISO();
    var html = dows.join("");
    for (var k = 0; k < lead; k++) html += '<div class="pd-day is-out"></div>';
    for (var dnum = 1; dnum <= days; dnum++) {
      var iso = isoOf(new Date(y, mo, dnum));
      var cls = "pd-day", label = t("partner.calAvailable"), disabled = "";
      if (isService()) {
        var times = demo.SLOT_TIMES, nb = 0, nx = 0;
        times.forEach(function (tm) {
          if (booked[slotKey(iso, tm)]) nb++;
          else if (blockedSlots().indexOf(slotKey(iso, tm)) !== -1) nx++;
        });
        var open = times.length - nb - nx;
        if (nb === times.length) { cls += " is-booked"; label = t("partner.slotAllBooked"); }
        else if (open === 0) { cls += " is-blocked"; label = t("partner.calBlocked"); }
        else if (nb || nx) { cls += " is-partial"; label = t("partner.slotOpenCount").replace("{open}", open).replace("{total}", times.length); }
        else label = t("partner.slotOpenCount").replace("{open}", open).replace("{total}", times.length);
        if (iso === selectedDay) cls += " is-selected";
      } else {
        if (booked[iso]) { cls += " is-booked"; label = booked[iso].id; disabled = " disabled"; }
        else if ((data.blocked || []).indexOf(iso) !== -1) { cls += " is-blocked"; label = t("partner.calBlocked"); }
      }
      if (iso < today) { cls += " is-past"; disabled = " disabled"; }
      html += '<button type="button" class="' + cls + '" data-date="' + iso + '"' + disabled + '><span class="n">' + dnum + '</span><span class="s">' + esc(label) + "</span></button>";
    }
    grid.innerHTML = html;
    if (isService()) renderSlots();
  }

  function renderSlots() {
    var title = document.getElementById("sv-slots-title");
    var list = document.getElementById("sv-slot-list");
    if (!selectedDay) {
      title.textContent = t("partner.slotPickDay");
      list.innerHTML = "";
      return;
    }
    title.textContent = t("partner.slotTitle").replace("{date}", fmtDate(selectedDay));
    var booked = serviceSlotBookings();
    var past = selectedDay < todayISO();
    list.innerHTML = demo.SLOT_TIMES.map(function (tm) {
      var key = slotKey(selectedDay, tm);
      var cls = "pd-slot", st = t("partner.calAvailable"), dis = "";
      if (booked[key]) { cls += " is-booked"; st = booked[key].id; dis = " disabled"; }
      else if (blockedSlots().indexOf(key) !== -1) { cls += " is-blocked"; st = t("partner.calBlocked"); }
      if (past) dis = " disabled";
      return '<button type="button" class="' + cls + '" data-slot="' + key + '"' + dis + '><span class="tm">' + tm + '</span><span class="st">' + esc(st) + "</span></button>";
    }).join("");
  }

  document.getElementById("cal-grid").addEventListener("click", function (e) {
    var b = e.target.closest("[data-date]");
    if (!b || b.disabled) return;
    var iso = b.getAttribute("data-date");
    if (isService()) {
      selectedDay = iso;
      renderCalendar();
      return;
    }
    if (!Array.isArray(data.blocked)) data.blocked = [];
    var i = data.blocked.indexOf(iso);
    if (i === -1) data.blocked.push(iso); else data.blocked.splice(i, 1);
    persist();
    renderCalendar();
    flash(document.getElementById("cal-status"), "partner.saved");
  });
  document.getElementById("sv-slot-list").addEventListener("click", function (e) {
    var b = e.target.closest("[data-slot]");
    if (!b || b.disabled) return;
    var key = b.getAttribute("data-slot");
    var arr = blockedSlots();
    var i = arr.indexOf(key);
    if (i === -1) arr.push(key); else arr.splice(i, 1);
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
    var sfx = isService() ? "Svc" : "";
    presetBox.innerHTML = ["flexible", "moderate", "strict", "custom"].map(function (p) {
      return '<label class="pd-radio"><input type="radio" name="policy" value="' + p + '"' + (p === cur ? " checked" : "") + '><span><strong>' + esc(t("partner.policy." + p)) + '</strong><span>' + esc(t("partner.policyDesc" + sfx + "." + p)) + "</span></span></label>";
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
    var s = t(isService() ? "partner.svcCxSummary" : "partner.cxSummary").replace("{days}", c.freeDays).replace("{late}", c.lateFee).replace("{noshow}", c.noShowFee);
    if (c.nonRefundableOffered) s += " " + t(isService() ? "partner.svcCxSummaryNr" : "partner.cxSummaryNr").replace("{disc}", c.nonRefundableDiscount);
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
  function bookingAmount(b) {
    var price = Number(data.listing.price) || 0;
    if (isService()) return data.listing.priceUnit === "group" ? price : price * (Number(b.guests) || 0);
    return b.nights * price;
  }
  function statusTag(b) {
    return b.status === "cancelled"
      ? '<span class="pd-tag cancelled">' + esc(t("partner.status.cancelled")) + "</span>"
      : '<span class="pd-tag">' + esc(t("partner.status.confirmed")) + "</span>";
  }
  function renderBookings() {
    var rows, head;
    if (isService()) {
      rows = data.bookings.map(function (b) {
        return "<tr><td><strong>" + esc(b.id) + "</strong></td><td>" + esc(tx(b.guest)) + "</td><td>" + esc(fmtDate(b.date)) + "</td><td>" + esc(b.time) +
          '</td><td>' + esc(tx(data.listing.duration) || "—") + '</td><td class="num">' + b.guests + "</td><td>" + esc(typeLabel(b.type)) + "</td><td>" + statusTag(b) +
          '</td><td class="num">' + esc(isk(bookingAmount(b))) + "</td></tr>";
      }).join("");
      head = "<thead><tr><th>" + esc(t("partner.bkRef")) + "</th><th>" + esc(t("partner.bkGuest")) + "</th><th>" + esc(t("partner.bkDate")) + "</th><th>" + esc(t("partner.bkTime")) +
        "</th><th>" + esc(t("partner.svDuration")) + '</th><th class="num">' + esc(t("partner.bkGuests")) + "</th><th>" + esc(t("partner.bkType")) + "</th><th>" + esc(t("partner.bkStatus")) +
        '</th><th class="num">' + esc(t("partner.bkAmount")) + "</th></tr></thead>";
    } else {
      rows = data.bookings.map(function (b) {
        return "<tr><td><strong>" + esc(b.id) + "</strong></td><td>" + esc(tx(b.guest)) + "</td><td>" + esc(fmtDate(b.checkIn)) + "</td><td>" + esc(fmtDate(b.checkOut)) +
          '</td><td class="num">' + b.nights + '</td><td class="num">' + b.guests + "</td><td>" + esc(typeLabel(b.type)) + "</td><td>" + statusTag(b) +
          '</td><td class="num">' + esc(isk(bookingAmount(b))) + "</td></tr>";
      }).join("");
      head = "<thead><tr><th>" + esc(t("partner.bkRef")) + "</th><th>" + esc(t("partner.bkGuest")) + "</th><th>" + esc(t("partner.bkIn")) + "</th><th>" + esc(t("partner.bkOut")) +
        '</th><th class="num">' + esc(t("partner.bkNights")) + '</th><th class="num">' + esc(t("partner.bkGuests")) + "</th><th>" + esc(t("partner.bkType")) + "</th><th>" + esc(t("partner.bkStatus")) +
        '</th><th class="num">' + esc(t("partner.bkAmount")) + "</th></tr></thead>";
    }
    document.getElementById("bookings-table").innerHTML = head + "<tbody>" + rows + "</tbody>";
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
      var when = b.type === "normal" ? t(isService() ? "partner.svcInvAfter" : "partner.invAfterStay") : t("partner.invPaid");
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
    store = auth.resetData(user);
    store.activeMode = mode;
    persist();
    renderAll();
  });
  document.getElementById("pd-signout").addEventListener("click", function () {
    auth.endSession();
    window.location.href = "./";
  });

  function renderAll() {
    data = store[mode];
    applyModeLabels();
    fillListingForm();
    renderCalendar();
    fillCancelForm();
    renderBookings();
    renderCommission();
  }
  applyMode();
  showPanel((location.hash || "").replace("#", ""), false);
  renderAll();

  document.addEventListener("lri:langchange", function () {
    // Keep unsaved, non-translated listing edits in the form, but refresh translated bits.
    var keep = {};
    ["name", "price", "bedrooms", "beds", "baths", "groupMin", "groupMax"].forEach(function (n) {
      if (lf[n]) keep[n] = lf[n].value;
    });
    renderAll();
    Object.keys(keep).forEach(function (n) { if (lf[n]) lf[n].value = keep[n]; });
    typeBadge.textContent = t(isService() ? "partner.modeService" : "partner.modeAccommodation");
  });
})();
