(function () {
  if (!window.LRI) return;

  function renderHome() {
    var hv = document.getElementById("home-villas");
    if (hv) {
      hv.innerHTML = LRI.villas.slice(0, 6).map(LRI.renderVillaCard).join("");
    }
    var he = document.getElementById("home-experiences");
    if (he) {
      he.innerHTML = LRI.experiences.slice(0, 5).map(function (ex) {
        var feat = ex.featured ? " featured" : "";
        return '<a class="card-exp' + feat + ' reveal-on" href="experiences.html#' + ex.id + '">' +
          '<div class="scene scene-' + ex.scene + '" role="img" aria-hidden="true"></div>' +
          '<span class="sample-tag">' + LRI.t("tag.experience") + '</span>' +
          '<div class="card-exp-body"><h3>' + LRI.tx(ex.name) + '</h3><p>' + LRI.tx(ex.blurb) + '</p></div></a>';
      }).join("");
    }
    var ht = document.getElementById("home-transport");
    if (ht) {
      ht.innerHTML = LRI.transport.map(function (t) {
        return '<article class="card-text reveal-on"><span class="num">' + t.num + '</span><h3>' + LRI.tx(t.name) +
          '</h3><p>' + LRI.tx(t.blurb) + '</p></article>';
      }).join("");
    }
    var hl = document.getElementById("home-lodges");
    if (hl) {
      var lodges = LRI.lodges;
      var first = lodges[0];
      var rest = lodges.slice(1);
      hl.innerHTML =
        '<a class="lodge-feature reveal-on" href="lodges.html">' +
          '<div class="scene scene-' + first.scene + '" role="img" aria-hidden="true"></div>' +
          '<span class="sample-tag">' + LRI.t("tag.listing") + '</span>' +
          '<div class="lodge-body"><div class="card-meta"><span>' + LRI.locationLabel(first.location) + '</span><span>' + LRI.guestLabel(first.guests) + '</span></div>' +
          '<h3>' + first.name + '</h3><p class="card-facts">' + LRI.tx(first.blurb) + '</p></div></a>' +
        '<div class="lodge-stack">' + rest.map(function (l) {
          return '<a class="card-lodge reveal-on" href="lodges.html">' +
            '<div class="scene scene-' + l.scene + '" role="img" aria-hidden="true"></div>' +
            '<span class="sample-tag">' + LRI.t("tag.listing") + '</span>' +
            '<div class="lodge-body"><div class="card-meta"><span>' + LRI.locationLabel(l.location) + '</span></div>' +
            '<h3>' + l.name + '</h3></div></a>';
        }).join("") + '</div>';
    }
    if (LRI.observeReveals) LRI.observeReveals();
  }

  renderHome();
  document.addEventListener("lri:langchange", renderHome);
})();
