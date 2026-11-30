(function () {
  var root = document.getElementById("trip-wizard");
  if (!root) return;

  var state = {
    step: 1,
    arrival: "",
    departure: "",
    guests: "4",
    occasion: "",
    stays: [],
    experiences: [],
    transport: []
  };

  var panels = root.querySelectorAll(".wizard-panel");
  var steps = root.querySelectorAll(".wizard-step");

  function show(step) {
    state.step = step;
    panels.forEach(function (p) {
      p.classList.toggle("is-active", Number(p.getAttribute("data-step")) === step);
    });
    steps.forEach(function (s) {
      var n = Number(s.getAttribute("data-step"));
      s.classList.toggle("is-active", n === step);
      s.classList.toggle("is-done", n < step);
    });
    if (step === 4) renderReview();
  }

  function syncSelected(name, multiple) {
    root.querySelectorAll('[data-choice="' + name + '"]').forEach(function (btn) {
      var value = btn.getAttribute("data-value");
      var on = multiple ? state[name].indexOf(value) !== -1 : state[name] === value;
      btn.classList.toggle("is-selected", on);
    });
  }

  if (!root.dataset.choiceBound) {
    root.dataset.choiceBound = "1";
    root.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-choice]");
      if (!btn || !root.contains(btn)) return;
      var name = btn.getAttribute("data-choice");
      var value = btn.getAttribute("data-value");
      var multiple = name !== "occasion";
      if (multiple) {
        var i = state[name].indexOf(value);
        if (i === -1) state[name].push(value);
        else state[name].splice(i, 1);
        syncSelected(name, true);
      } else {
        state[name] = value;
        syncSelected(name, false);
      }
    });
  }

  function fillStayChoices() {
    var box = document.getElementById("stay-choices");
    if (!box || !window.LRI) return;
    var items = LRI.villas.slice(0, 4).concat(
      LRI.lodges.map(function (l) {
        return { id: "lodge-" + l.id, name: l.name, location: l.location, guests: l.guests, isLodge: true };
      })
    );
    box.innerHTML = items.map(function (item) {
      var loc = LRI.locationLabel(item.location);
      var kind = item.isLodge ? LRI.t("tag.lodge") : LRI.t("tag.villa");
      return '<button type="button" class="choice" data-choice="stays" data-value="' + item.id + '">' +
        "<strong>" + item.name + "</strong>" +
        "<span>" + kind + " · " + loc + " · " + LRI.guestLabel(item.guests) + "</span></button>";
    }).join("");
    syncSelected("stays", true);
  }

  function fillExpChoices() {
    var box = document.getElementById("exp-choices");
    if (!box) return;
    box.innerHTML = LRI.experiences.map(function (ex) {
      return '<button type="button" class="choice" data-choice="experiences" data-value="' + ex.id + '">' +
        "<strong>" + LRI.tx(ex.name) + "</strong><span>" + LRI.tx(ex.blurb) + "</span></button>";
    }).join("");
    syncSelected("experiences", true);
  }

  function fillTransportChoices() {
    var box = document.getElementById("transport-choices");
    if (!box) return;
    box.innerHTML = LRI.transport.map(function (t) {
      return '<button type="button" class="choice" data-choice="transport" data-value="' + t.id + '">' +
        "<strong>" + LRI.tx(t.name) + "</strong><span>" + LRI.tx(t.blurb) + "</span></button>";
    }).join("");
    syncSelected("transport", true);
  }

  function labelList(kind, ids) {
    if (!ids.length) return LRI.t("review.none");
    return ids.map(function (id) {
      if (kind === "stays") {
        var villa = LRI.getVilla(id);
        if (villa) return villa.name;
        if (id.indexOf("lodge-") === 0) {
          var lodge = LRI.lodges.find(function (l) { return ("lodge-" + l.id) === id; });
          return lodge ? lodge.name : id;
        }
        return id;
      }
      if (kind === "experiences") {
        var ex = LRI.experiences.find(function (x) { return x.id === id; });
        return ex ? LRI.tx(ex.name) : id;
      }
      if (kind === "transport") {
        var tr = LRI.transport.find(function (x) { return x.id === id; });
        return tr ? LRI.tx(tr.name) : id;
      }
      if (kind === "occasion") {
        var map = { retreat: "occ.retreat", family: "occ.family", winter: "occ.winter", summer: "occ.summer" };
        return map[id] ? LRI.t(map[id]) : id;
      }
      return id;
    }).join(", ");
  }

  function renderReview() {
    var list = document.getElementById("trip-review");
    if (!list) return;
    var rows = [
      [LRI.t("review.arrival"), state.arrival || "—"],
      [LRI.t("review.departure"), state.departure || "—"],
      [LRI.t("review.guests"), state.guests || "—"],
      [LRI.t("review.occasion"), labelList("occasion", state.occasion ? [state.occasion] : [])],
      [LRI.t("review.stays"), labelList("stays", state.stays)],
      [LRI.t("review.experiences"), labelList("experiences", state.experiences)],
      [LRI.t("review.transport"), labelList("transport", state.transport)]
    ];
    list.innerHTML = rows.map(function (r) {
      return '<li><span class="k">' + r[0] + '</span><span class="v">' + r[1] + "</span></li>";
    }).join("");
    var hidden = document.getElementById("trip-summary-field");
    if (hidden) {
      hidden.value = rows.map(function (r) { return r[0] + ": " + r[1]; }).join("\n");
    }
  }

  function refresh() {
    fillStayChoices();
    fillExpChoices();
    fillTransportChoices();
    if (state.step === 4) renderReview();
  }

  refresh();

  var arrival = root.querySelector('[name="arrival"]');
  var departure = root.querySelector('[name="departure"]');
  var guests = root.querySelector('[name="guests"]');
  if (arrival) {
    state.arrival = arrival.value;
    arrival.addEventListener("change", function () { state.arrival = arrival.value; });
  }
  if (departure) {
    state.departure = departure.value;
    departure.addEventListener("change", function () { state.departure = departure.value; });
  }
  if (guests) {
    state.guests = guests.value;
    guests.addEventListener("change", function () { state.guests = guests.value; });
  }

  root.querySelectorAll("[data-next]").forEach(function (btn) {
    btn.addEventListener("click", function () { show(Math.min(4, state.step + 1)); });
  });
  root.querySelectorAll("[data-prev]").forEach(function (btn) {
    btn.addEventListener("click", function () { show(Math.max(1, state.step - 1)); });
  });
  steps.forEach(function (s) {
    s.addEventListener("click", function () {
      show(Number(s.getAttribute("data-step")));
    });
  });

  show(1);
  document.addEventListener("lri:langchange", refresh);
})();
