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

  function requiredIn(panel) {
    var missing = [];
    panel.querySelectorAll("[required]").forEach(function (el) {
      if (!String(el.value || "").trim()) missing.push(el);
    });
    return missing;
  }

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
    return {
      propertyName: form.propertyName.value.trim(),
      propertyType: form.propertyType.value,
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
    var rows = [
      [LRI.t("host.name"), d.propertyName || "—"],
      [LRI.t("host.type"), d.propertyType ? LRI.t(TYPE_KEYS[d.propertyType]) : "—"],
      [LRI.t("host.region"), d.region ? LRI.locationLabel(d.region) : "—"],
      [LRI.t("host.bedrooms"), d.bedrooms || "—"],
      [LRI.t("host.beds"), d.beds || "—"],
      [LRI.t("host.baths"), d.baths || "—"],
      [LRI.t("host.maxGuests"), d.maxGuests || "—"],
      [LRI.t("host.size"), d.sizeM2 ? d.sizeM2 + " m²" : "—"],
      [LRI.t("host.features"), featLabels.length ? featLabels.join(", ") : "—"],
      [LRI.t("host.description"), d.description || "—"],
      [LRI.t("host.price"), price || "—"],
      [LRI.t("host.season"), d.season ? LRI.t(SEASON_KEYS[d.season]) : "—"],
      [LRI.t("host.photos"), d.photos.length ? d.photos.join(", ") : LRI.t("host.photosEmpty")],
      [LRI.t("host.hostName"), d.hostName || "—"],
      [LRI.t("host.hostEmail"), d.hostEmail || "—"]
    ];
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
    var lines = [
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
    return {
      _subject: "Luxury Rental Iceland — property listing",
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
  document.addEventListener("lri:langchange", function () {
    renderPhotos();
    if (step === 4) renderReview();
  });
})();
