(function () {
  var box = document.getElementById("exp-list");
  if (!box || !window.LRI) return;

  function render() {
    box.innerHTML = LRI.experiences.map(function (ex, i) {
      return '<article class="split reveal-on" id="' + ex.id + '" style="margin-bottom:80px;align-items:stretch">' +
        '<div class="card-exp" style="min-height:340px"><div class="scene scene-' + ex.scene + '" role="img" aria-hidden="true"></div>' +
        '<span class="sample-tag">' + LRI.t("tag.experience") + '</span></div>' +
        '<div style="display:flex;flex-direction:column;justify-content:center;padding:12px 0">' +
        '<span class="section-kicker">0' + (i + 1) + '</span>' +
        '<h2>' + LRI.tx(ex.name) + '</h2><p class="section-intro">' + LRI.tx(ex.blurb) +
        '</p><p class="form-note">' + LRI.t("exp.sampleNote") + '</p>' +
        '<div style="margin-top:24px"><a class="btn" href="trip.html">' + LRI.t("exp.add") + '</a></div></div></article>';
    }).join("");
    box.querySelectorAll(".reveal-on").forEach(function (el) { el.classList.add("is-in"); });
    if (LRI.observeReveals) LRI.observeReveals();
  }

  render();
  document.addEventListener("lri:langchange", render);
})();
