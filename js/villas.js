(function () {
  var grid = document.getElementById("villa-grid");
  if (!grid || !window.LRI) return;

  var locSel = document.getElementById("filter-location");
  var guestSel = document.getElementById("filter-guests");
  var amenSel = document.getElementById("filter-amenity");
  var countEl = document.getElementById("results-count");
  var emptyEl = document.getElementById("empty-state");
  var resetBtn = document.getElementById("filter-reset");

  var params = new URLSearchParams(window.location.search);

  function fillSelects() {
    if (locSel && !locSel.dataset.filled) {
      LRI.locations.forEach(function (l) {
        var o = document.createElement("option");
        o.value = l.id;
        o.textContent = LRI.locationLabel(l.id);
        locSel.appendChild(o);
      });
      locSel.dataset.filled = "1";
    } else if (locSel) {
      Array.from(locSel.options).forEach(function (o) {
        if (o.value) o.textContent = LRI.locationLabel(o.value);
      });
    }
    if (amenSel && !amenSel.dataset.filled) {
      LRI.amenities.forEach(function (a) {
        var o = document.createElement("option");
        o.value = a.id;
        o.textContent = LRI.amenityLabel(a.id);
        amenSel.appendChild(o);
      });
      amenSel.dataset.filled = "1";
    } else if (amenSel) {
      Array.from(amenSel.options).forEach(function (o) {
        if (o.value) o.textContent = LRI.amenityLabel(o.value);
      });
    }
    if (params.get("location") && locSel) locSel.value = params.get("location");
    if (params.get("guests") && guestSel) guestSel.value = params.get("guests");
    if (params.get("amenity") && amenSel) amenSel.value = params.get("amenity");
  }

  function current() {
    return {
      location: locSel ? locSel.value : "",
      guests: guestSel ? parseInt(guestSel.value || "0", 10) : 0,
      amenity: amenSel ? amenSel.value : ""
    };
  }

  function apply() {
    var f = current();
    var list = LRI.villas.filter(function (v) {
      if (f.location && v.location !== f.location) return false;
      if (f.guests && v.guests < f.guests) return false;
      if (f.amenity && v.amenities.indexOf(f.amenity) === -1) return false;
      return true;
    });
    grid.innerHTML = list.map(LRI.renderVillaCard).join("");
    grid.querySelectorAll(".reveal-on").forEach(function (el) { el.classList.add("is-in"); });
    if (countEl) {
      countEl.textContent = list.length ? LRI.resultsCount(list.length) : "";
    }
    if (emptyEl) emptyEl.classList.toggle("is-visible", list.length === 0);
  }

  function syncUrl() {
    var f = current();
    var next = new URLSearchParams();
    if (f.location) next.set("location", f.location);
    if (f.guests) next.set("guests", String(f.guests));
    if (f.amenity) next.set("amenity", f.amenity);
    var q = next.toString();
    var url = window.location.pathname + (q ? "?" + q : "");
    history.replaceState(null, "", url);
  }

  fillSelects();
  apply();

  [locSel, guestSel, amenSel].forEach(function (el) {
    if (!el) return;
    el.addEventListener("change", function () {
      syncUrl();
      apply();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      if (locSel) locSel.value = "";
      if (guestSel) guestSel.value = "";
      if (amenSel) amenSel.value = "";
      syncUrl();
      apply();
    });
  }
  if (LRI.observeReveals) LRI.observeReveals();
  document.addEventListener("lri:langchange", function () {
    fillSelects();
    apply();
  });
})();
