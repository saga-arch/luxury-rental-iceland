(function () {
  var box = document.getElementById("lodge-list");
  if (!box || !window.LRI) return;

  function render() {
    box.innerHTML = LRI.lodges.map(function (l) {
      return '<article class="split reveal-on" style="margin-bottom:72px;align-items:stretch">' +
        '<div class="lodge-feature" style="min-height:380px"><div class="scene scene-' + l.scene + '" role="img" aria-hidden="true"></div>' +
        '<span class="sample-tag">' + LRI.t("tag.listing") + '</span></div>' +
        '<div style="display:flex;flex-direction:column;justify-content:center">' +
        '<div class="card-meta"><span>' + LRI.locationLabel(l.location) + '</span><span>' + LRI.guestLabel(l.guests) + '</span></div>' +
        '<h2>' + l.name + '</h2><p class="section-intro">' + LRI.tx(l.blurb) +
        '</p><p class="form-note">' + LRI.t("lodges.demo") + '</p>' +
        '<div style="margin-top:24px"><a class="btn" href="contact.html?stay=' + encodeURIComponent(l.name) + '">' + LRI.t("nav.enquire") + '</a></div></div></article>';
    }).join("");
    if (LRI.observeReveals) LRI.observeReveals();
  }

  render();
  document.addEventListener("lri:langchange", render);
})();
