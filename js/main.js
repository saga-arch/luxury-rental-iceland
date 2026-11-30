(function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("mobile-menu");
  var closeBtn = document.querySelector(".menu-close");
  var conciergeBtn = document.querySelector(".concierge-btn");
  var conciergePanel = document.getElementById("concierge-panel");

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function setMenu(open) {
    if (!menu || !toggle) return;
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", open ? "false" : "true");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("menu-open", open);
    if (open && closeBtn) closeBtn.focus();
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      setMenu(!menu.classList.contains("is-open"));
    });
  }
  if (closeBtn) closeBtn.addEventListener("click", function () { setMenu(false); });
  if (menu) {
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      setMenu(false);
      if (conciergePanel) conciergePanel.classList.remove("is-open");
    }
  });

  if (conciergeBtn && conciergePanel) {
    conciergeBtn.addEventListener("click", function () {
      var open = !conciergePanel.classList.contains("is-open");
      conciergePanel.classList.toggle("is-open", open);
      conciergeBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function (e) {
      if (!conciergePanel.classList.contains("is-open")) return;
      if (conciergePanel.contains(e.target) || conciergeBtn.contains(e.target)) return;
      conciergePanel.classList.remove("is-open");
      conciergeBtn.setAttribute("aria-expanded", "false");
    });
  }

  var revealIo = null;
  function observeReveals(root) {
    var scope = root && root.querySelectorAll ? root : document;
    var reveals = scope.querySelectorAll ? scope.querySelectorAll(".reveal-on:not(.is-in)") : [];
    if (scope.classList && scope.classList.contains("reveal-on") && !scope.classList.contains("is-in")) {
      reveals = [scope];
    }
    if (!reveals.length) return;
    if (!("IntersectionObserver" in window)) {
      reveals.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    if (!revealIo) {
      revealIo = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealIo.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" });
    }
    reveals.forEach(function (el) { revealIo.observe(el); });
  }
  window.LRI = window.LRI || {};
  LRI.observeReveals = observeReveals;
  observeReveals();

  var searchForm = document.getElementById("hero-search");
  if (searchForm) {
    searchForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var loc = searchForm.querySelector("[name=location]").value;
      var guests = searchForm.querySelector("[name=guests]").value;
      var params = new URLSearchParams();
      if (loc) params.set("location", loc);
      if (guests) params.set("guests", guests);
      var arrivalEl = searchForm.querySelector("[name=arrival]");
      var departureEl = searchForm.querySelector("[name=departure]");
      var arrival = arrivalEl ? arrivalEl.value : "";
      var departure = departureEl ? departureEl.value : "";
      if (arrival) params.set("arrival", arrival);
      if (departure) params.set("departure", departure);
      window.location.href = "villas.html" + (params.toString() ? "?" + params.toString() : "");
    });
  }

  window.LRI = window.LRI || {};

  LRI.INBOX = "saga@rekstrarlausnir.is";
  LRI.deliverToInbox = function (fields) {
    var body = {};
    Object.keys(fields || {}).forEach(function (k) {
      if (fields[k] !== undefined && fields[k] !== null && fields[k] !== "") body[k] = fields[k];
    });
    if (!body._captcha) body._captcha = "false";
    if (!body._template) body._template = "table";
    return fetch("https://formsubmit.co/ajax/" + LRI.INBOX, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body)
    }).then(function (res) {
      return res.json().catch(function () { return {}; });
    }).catch(function () {
      return { success: "false" };
    });
  };

  document.querySelectorAll("form[data-enquire]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.getAttribute("data-sending") === "1") return;
      form.setAttribute("data-sending", "1");
      var btn = form.querySelector('[type="submit"]');
      if (btn) btn.disabled = true;
      var data = {};
      new FormData(form).forEach(function (value, key) {
        data[key] = value;
      });
      if (!data._subject) data._subject = "Luxury Rental Iceland — enquiry";
      LRI.deliverToInbox(data).finally(function () {
        var box = form.parentElement;
        form.hidden = true;
        var success = box.querySelector(".form-success");
        if (success) {
          success.classList.add("is-visible");
          success.focus && success.focus();
        }
      });
    });
  });
  LRI.renderVillaCard = function (villa) {
    var loc = LRI.locationLabel(villa.location);
    return (
      '<a class="card-villa reveal-on" href="villa.html?id=' + encodeURIComponent(villa.id) + '">' +
        '<div class="card-media">' +
          '<div class="scene scene-' + villa.scene + '" role="img" aria-label="' + LRI.scapeAria(villa.name) + '"></div>' +
          '<span class="sample-tag">' + LRI.t("tag.listing") + '</span>' +
        '</div>' +
        '<div class="card-meta"><span>' + loc + '</span><span>' + LRI.guestLabel(villa.guests) + '</span></div>' +
        '<h3>' + villa.name + '</h3>' +
        '<p class="card-facts">' + LRI.roomFacts(villa.bedrooms, villa.baths) + '</p>' +
        '<p class="card-price">' + LRI.fmtRate(villa.rate) +
          '<span class="price-note">' + LRI.t("tag.rate") + '</span></p>' +
      '</a>'
    );
  };
})();
