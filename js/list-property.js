(function () {
  var root = document.getElementById("host-wizard");
  var form = document.getElementById("host-form");
  if (!root || !form || !window.LRI) return;

  var step = 1;
  var photoNames = [];
  var panels = root.querySelectorAll(".wizard-panel");
  var steps = root.querySelectorAll(".wizard-step");
  var drop = document.getElementById("photo-drop");
  var photoInput = document.getElementById("hp-photos");
  var photoList = document.getElementById("photo-list");

  var FEATURE_KEYS = {
    "hot-tub": "host.featHotTub",
    "sauna": "host.featSauna",
    "chef-kitchen": "host.featChef",
    "northern-lights": "host.featLights",
    "waterfront": "host.featWater",
    "glass-design": "host.featGlass",
    "ev-charger": "host.featEv",
    "helipad": "host.featHelipad",
    "driver-pickup": "host.featDriver",
    "private-lagoon": "host.featLagoon",
    "fireplace": "host.featFire",
    "cinema": "host.featCinema"
  };
  var TYPE_KEYS = {
    villa: "host.typeVilla",
    lodge: "host.typeLodge",
    glass: "host.typeGlass",
    cabin: "host.typeCabin",
    apartment: "host.typeApartment"
  };
  var SEASON_KEYS = {
    year: "host.seasonYear",
    summer: "host.seasonSummer",
    winter: "host.seasonWinter",
    shoulder: "host.seasonShoulder"
  };

  function show(n) {
    step = n;
    panels.forEach(function (p) {
      p.classList.toggle("is-active", Number(p.getAttribute("data-step")) === n);
    });
    steps.forEach(function (s) {
      var i = Number(s.getAttribute("data-step"));
      s.classList.toggle("is-active", i === n);
      s.classList.toggle("is-done", i < n);
    });
    if (n === 4) renderReview();
  }

  /* Accommodation / service choice: hidden fields are skipped for validation and submission. */
  var kind = "accommodation";
  function isHiddenByKind(el) {
    var box = el.closest("[data-kind]");
    return !!box && box.hidden;
  }

  function requiredIn(panel) {
    var missing = [];
    panel.querySelectorAll("[required]").forEach(function (el) {
      if (isHiddenByKind(el)) return;
      if (!String(el.value || "").trim()) missing.push(el);
    });
    return missing;
  }

  var SERVICE_CATEGORY_KEYS = {
    chef: "partner.cat.chef",
    driver: "partner.cat.driver",
    boat: "partner.cat.boat",
    flight: "partner.cat.flight",
    tour: "partner.cat.tour"
  };

  function setKey(el, key) {
    if (!el) return;
    el.setAttribute("data-i18n", key);
    el.textContent = LRI.t(key);
  }

  function applyKind() {
    var svc = kind === "service";
    form.setAttribute("data-kind", kind);
    form.querySelectorAll("[data-kind]").forEach(function (box) {
      box.hidden = box.getAttribute("data-kind") !== kind;
    });
    var step1 = root.querySelector('.wizard-step[data-step="1"] strong');
    var step2 = root.querySelector('.wizard-step[data-step="2"] strong');
    setKey(step1, svc ? "host.stepService" : "host.step1");
    setKey(step2, svc ? "host.stepIncluded" : "host.step2");
    var nameLabel = form.querySelector('label[for="hp-name"]');
    setKey(nameLabel, svc ? "host.svName" : "host.name");
  }

  form.querySelectorAll('input[name="listingKind"]').forEach(function (r) {
    r.addEventListener("change", function () {
      if (!r.checked) return;
      kind = r.value === "service" ? "service" : "accommodation";
      applyKind();
    });
  });

  function goNext() {
    var panel = root.querySelector('.wizard-panel[data-step="' + step + '"]');
    var missing = requiredIn(panel);
    if (missing.length) {
      missing[0].focus();
      missing[0].reportValidity && missing[0].reportValidity();
      return;
    }
    show(Math.min(4, step + 1));
  }

  function gather() {
    var features = Array.from(form.querySelectorAll('input[name="features"]:checked')).map(function (el) {
      return el.value;
    });
    var svc = kind === "service";
    return {
      listingKind: kind,
      propertyName: form.propertyName.value.trim(),
      propertyType: svc ? "" : form.propertyType.value,
      serviceCategory: svc ? form.serviceCategory.value : "",
      duration: svc ? form.duration.value.trim() : "",
      priceUnit: svc ? form.priceUnit.value : "",
      included: svc ? form.included.value.trim() : "",
      meetingPoint: svc ? form.meetingPoint.value.trim() : "",
      region: form.region.value,
      bedrooms: form.bedrooms.value,
      beds: form.beds.value,
      baths: form.baths.value,
      maxGuests: form.maxGuests.value,
      sizeM2: form.sizeM2.value,
      features: features,
      description: form.description.value.trim(),
      priceFrom: form.priceFrom.value,
      priceTo: form.priceTo.value,
      season: form.season.value,
      photos: photoNames.slice(),
      hostName: form.hostName.value.trim(),
      hostEmail: form.hostEmail.value.trim(),
      savedAt: new Date().toISOString()
    };
  }

  function renderReview() {
    var list = document.getElementById("host-review");
    if (!list) return;
    var d = gather();
    var featLabels = d.features.map(function (id) {
      return FEATURE_KEYS[id] ? LRI.t(FEATURE_KEYS[id]) : id;
    });
    var price = "";
    if (d.priceFrom || d.priceTo) {
      price = (d.priceFrom || "—") + " – " + (d.priceTo || "—");
      price += LRI.lang === "is" ? " kr." : " ISK";
    }
    var rows = [[LRI.t("host.kind"), LRI.t(d.listingKind === "service" ? "host.kindService" : "host.kindAccommodation")]];
    if (d.listingKind === "service") {
      rows = rows.concat([
        [LRI.t("host.svName"), d.propertyName || "—"],
        [LRI.t("host.svCategory"), d.serviceCategory ? LRI.t(SERVICE_CATEGORY_KEYS[d.serviceCategory]) : "—"],
        [LRI.t("host.region"), d.region ? LRI.locationLabel(d.region) : "—"],
        [LRI.t("host.svDuration"), d.duration || "—"],
        [LRI.t("host.maxGuests"), d.maxGuests || "—"]
      ]);
    } else {
      rows = rows.concat([
      [LRI.t("host.name"), d.propertyName || "—"],
      [LRI.t("host.type"), d.propertyType ? LRI.t(TYPE_KEYS[d.propertyType]) : "—"],
      [LRI.t("host.region"), d.region ? LRI.locationLabel(d.region) : "—"],
      [LRI.t("host.bedrooms"), d.bedrooms || "—"],
      [LRI.t("host.beds"), d.beds || "—"],
      [LRI.t("host.baths"), d.baths || "—"],
      [LRI.t("host.maxGuests"), d.maxGuests || "—"],
      [LRI.t("host.size"), d.sizeM2 ? d.sizeM2 + " m²" : "—"]
      ]);
    }
    rows = rows.concat([
      [LRI.t("host.features"), featLabels.length ? featLabels.join(", ") : "—"],
      [LRI.t("host.description"), d.description || "—"],
      [LRI.t("host.price"), price || "—"],
      [LRI.t("host.season"), d.season ? LRI.t(SEASON_KEYS[d.season]) : "—"],
      [LRI.t("host.photos"), d.photos.length ? d.photos.join(", ") : LRI.t("host.photosEmpty")],
      [LRI.t("host.hostName"), d.hostName || "—"],
      [LRI.t("host.hostEmail"), d.hostEmail || "—"]
    ]);
    if (d.listingKind === "service") {
      var fi = rows.findIndex(function (r) { return r[0] === LRI.t("host.features"); });
      if (fi !== -1) rows.splice(fi, 1,
        [LRI.t("host.svIncluded"), d.included || "—"],
        [LRI.t("host.svMeeting"), d.meetingPoint || "—"]);
      var pi = rows.findIndex(function (r) { return r[0] === LRI.t("host.price"); });
      if (pi !== -1 && d.priceUnit) rows[pi][0] = LRI.t(d.priceUnit === "group" ? "partner.svPriceGroup" : "partner.svPricePerson");
    }
    list.innerHTML = rows.map(function (r) {
      return '<li><span class="k">' + r[0] + '</span><span class="v">' + r[1] + "</span></li>";
    }).join("");
  }

  function renderPhotos() {
    if (!photoList) return;
    if (!photoNames.length) {
      photoList.innerHTML = "<li>" + LRI.t("host.photosEmpty") + "</li>";
      return;
    }
    var label = LRI.lang === "is"
      ? photoNames.length + " " + LRI.t("host.photosCount")
      : photoNames.length + " " + LRI.t("host.photosCount");
    photoList.innerHTML = "<li>" + label + "</li>" + photoNames.map(function (n) {
      return "<li>" + n + "</li>";
    }).join("");
  }

  function takeFiles(files) {
    photoNames = Array.from(files || []).map(function (f) { return f.name; });
    renderPhotos();
  }

  if (photoInput) {
    photoInput.addEventListener("change", function () {
      takeFiles(photoInput.files);
    });
  }
  if (drop) {
    ["dragenter", "dragover"].forEach(function (evt) {
      drop.addEventListener(evt, function (e) {
        e.preventDefault();
        drop.classList.add("is-over");
      });
    });
    ["dragleave", "drop"].forEach(function (evt) {
      drop.addEventListener(evt, function (e) {
        e.preventDefault();
        drop.classList.remove("is-over");
      });
    });
    drop.addEventListener("drop", function (e) {
      if (e.dataTransfer && e.dataTransfer.files) takeFiles(e.dataTransfer.files);
    });
  }

  root.querySelectorAll("[data-next]").forEach(function (btn) {
    btn.addEventListener("click", goNext);
  });
  root.querySelectorAll("[data-prev]").forEach(function (btn) {
    btn.addEventListener("click", function () { show(Math.max(1, step - 1)); });
  });
  steps.forEach(function (s) {
    s.addEventListener("click", function () {
      show(Number(s.getAttribute("data-step")));
    });
  });

  function showThanks() {
    form.hidden = true;
    var success = document.getElementById("host-success");
    if (success) {
      success.classList.add("is-visible");
      success.focus && success.focus();
    }
  }

  function listingEmailFields(payload) {
    var typeLabel = TYPE_KEYS[payload.propertyType] && window.LRI ? LRI.t(TYPE_KEYS[payload.propertyType]) : payload.propertyType;
    var regionLabel = payload.region && window.LRI && LRI.locationLabel ? LRI.locationLabel(payload.region) : payload.region;
    var featLabels = (payload.features || []).map(function (id) {
      return FEATURE_KEYS[id] && window.LRI ? LRI.t(FEATURE_KEYS[id]) : id;
    });
    var seasonLabel = SEASON_KEYS[payload.season] && window.LRI ? LRI.t(SEASON_KEYS[payload.season]) : payload.season;
    var price = "";
    if (payload.priceFrom || payload.priceTo) {
      price = (payload.priceFrom || "—") + " – " + (payload.priceTo || "—") + " ISK";
    }
    var svc = payload.listingKind === "service";
    var catLabel = svc && SERVICE_CATEGORY_KEYS[payload.serviceCategory] ? LRI.t(SERVICE_CATEGORY_KEYS[payload.serviceCategory]) : payload.serviceCategory;
    var unitLabel = payload.priceUnit === "group" ? "per group" : "per person";
    var lines = svc ? [
      "Listing type: Service",
      "Service: " + (payload.propertyName || "—"),
      "Service category: " + (catLabel || "—"),
      "Region: " + (regionLabel || "—"),
      "Duration: " + (payload.duration || "—"),
      "Max guests: " + (payload.maxGuests || "—"),
      "What's included: " + (payload.included || "—"),
      "Meeting point or area served: " + (payload.meetingPoint || "—"),
      "Price range (" + unitLabel + "): " + (price || "—"),
      "Availability season: " + (seasonLabel || "—"),
      "Photo filenames (not uploaded): " + (payload.photos.length ? payload.photos.join(", ") : "none"),
      "",
      "Description:",
      payload.description || "—",
      "",
      "Host: " + (payload.hostName || "—"),
      "Host email: " + (payload.hostEmail || "—")
    ] : [
      "Listing type: Accommodation",
      "Property: " + (payload.propertyName || "—"),
      "Type: " + (typeLabel || "—"),
      "Region: " + (regionLabel || "—"),
      "Bedrooms: " + (payload.bedrooms || "—"),
      "Beds: " + (payload.beds || "—"),
      "Bathrooms: " + (payload.baths || "—"),
      "Max guests: " + (payload.maxGuests || "—"),
      "Size: " + (payload.sizeM2 ? payload.sizeM2 + " m2" : "—"),
      "Features: " + (featLabels.length ? featLabels.join(", ") : "—"),
      "Nightly price range: " + (price || "—"),
      "Availability season: " + (seasonLabel || "—"),
      "Photo filenames (not uploaded): " + (payload.photos.length ? payload.photos.join(", ") : "none"),
      "",
      "Description:",
      payload.description || "—",
      "",
      "Host: " + (payload.hostName || "—"),
      "Host email: " + (payload.hostEmail || "—")
    ];
    var fields = {
      _subject: svc ? "Luxury Rental Iceland — service listing" : "Luxury Rental Iceland — property listing",
      listingKind: svc ? "Service" : "Accommodation",
      name: payload.hostName,
      email: payload.hostEmail,
      propertyName: payload.propertyName,
      propertyType: typeLabel || payload.propertyType,
      region: regionLabel || payload.region,
      bedrooms: payload.bedrooms,
      beds: payload.beds,
      bathrooms: payload.baths,
      maxGuests: payload.maxGuests,
      sizeM2: payload.sizeM2,
      features: featLabels.join(", "),
      priceRange: price,
      season: seasonLabel || payload.season,
      photos: payload.photos.join(", "),
      message: lines.join("\n")
    };
    if (svc) {
      fields.serviceCategory = catLabel || "";
      fields.duration = payload.duration;
      fields.priceUnit = unitLabel;
      fields.included = payload.included;
      fields.meetingPoint = payload.meetingPoint;
    }
    return fields;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (form.getAttribute("data-sending") === "1") return;
    var missing = requiredIn(root.querySelector('.wizard-panel[data-step="4"]'));
    if (missing.length) {
      missing[0].focus();
      missing[0].reportValidity && missing[0].reportValidity();
      return;
    }
    var payload = gather();
    try {
      var key = "lri-host-listings";
      var existing = [];
      try { existing = JSON.parse(localStorage.getItem(key) || "[]"); } catch (err) {}
      if (!Array.isArray(existing)) existing = [];
      existing.push(payload);
      localStorage.setItem(key, JSON.stringify(existing));
    } catch (err) {}
    form.setAttribute("data-sending", "1");
    var btn = form.querySelector('[type="submit"]');
    if (btn) btn.disabled = true;
    var send = (window.LRI && LRI.deliverToInbox)
      ? LRI.deliverToInbox(listingEmailFields(payload))
      : Promise.resolve();
    send.finally(showThanks);
  });

  renderPhotos();
  applyKind();
  document.addEventListener("lri:langchange", function () {
    applyKind();
    renderPhotos();
    if (step === 4) renderReview();
  });
})();
