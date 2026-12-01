(function () {
  var root = document.getElementById("villa-page");
  if (!root || !window.LRI) return;
  var id = new URLSearchParams(window.location.search).get("id") || LRI.villas[0].id;
  var villa = LRI.getVilla(id) || LRI.villas[0];

  function render() {
    document.title = villa.name + " — Luxury Rental Iceland";
    var loc = LRI.locationLabel(villa.location);

    var hero = document.getElementById("villa-hero-bg");
    if (hero) {
      hero.className = "hero-bg";
      if (villa.image) {
        hero.innerHTML = '<img src="images/' + villa.image + '" alt="' + LRI.escHtml(LRI.photoAlt(villa)) + '" width="1600" height="1200">';
      } else {
        hero.className = "hero-bg scene scene-" + villa.scene;
        hero.innerHTML = "";
      }
    }
    var heroCap = document.getElementById("villa-hero-caption");
    if (heroCap) heroCap.textContent = LRI.t("tag.illustrative");

    var kicker = document.getElementById("villa-kicker");
    if (kicker) kicker.textContent = loc + " · " + LRI.t("tag.listing");
    document.getElementById("villa-title").textContent = villa.name;
    document.getElementById("villa-blurb").textContent = LRI.tx(villa.blurb);
    document.getElementById("villa-desc").innerHTML = LRI.tx(villa.description)
      .split("\n")
      .map(function (p) { return "<p>" + p + "</p>"; })
      .join("");

    var facts = document.getElementById("villa-facts");
    if (facts) facts.textContent = LRI.villaFacts(villa);

    var amenities = document.getElementById("villa-amenities");
    if (amenities) {
      amenities.innerHTML = villa.amenities.map(function (a) {
        return "<li>" + LRI.amenityLabel(a) + "</li>";
      }).join("");
    }

    var rate = document.getElementById("villa-rate");
    if (rate) {
      rate.innerHTML = LRI.fmtRate(villa.rate) +
        '<br><span class="price-note" style="letter-spacing:0.08em;text-transform:uppercase;font-family:var(--font-sans);font-size:10px">' +
        LRI.t("tag.perNightRate") + "</span>";
    }

    var gallery = document.getElementById("villa-gallery");
    if (gallery) {
      if (villa.image) {
        gallery.innerHTML = '<div class="shot">' + LRI.photoScene(villa) + "</div>";
      } else {
        gallery.innerHTML = (villa.scenes || [villa.scene]).map(function (s, i) {
          var label = LRI.lang === "is"
            ? "Abstrakt mynd " + (i + 1) + " af " + villa.name
            : "Abstract view " + (i + 1) + " of " + villa.name;
          return '<div class="shot scene scene-' + s + '" role="img" aria-label="' + label + '"></div>';
        }).join("");
      }
    }

    var enquire = document.getElementById("villa-enquire");
    if (enquire) enquire.href = "contact.html?stay=" + encodeURIComponent(villa.name);

    var related = document.getElementById("related-grid");
    if (related) {
      var others = LRI.villas.filter(function (v) { return v.id !== villa.id; }).slice(0, 3);
      related.innerHTML = others.map(LRI.renderVillaCard).join("");
      related.querySelectorAll(".reveal-on").forEach(function (el) { el.classList.add("is-in"); });
    }
    if (LRI.observeReveals) LRI.observeReveals();
  }

  render();
  document.addEventListener("lri:langchange", render);
})();
