(function () {
  var box = document.getElementById("transport-list");
  if (!box || !window.LRI) return;

  function render() {
    box.innerHTML = LRI.transport.map(function (t) {
      return '<article class="card-text reveal-on"><span class="num">' + t.num + '</span><h3>' + LRI.tx(t.name) +
        '</h3><p>' + LRI.tx(t.blurb) + '</p><p class="form-note" style="margin-top:auto;padding-top:24px">' +
        LRI.t("tag.service") + '</p></article>';
    }).join("");
    if (LRI.observeReveals) LRI.observeReveals();
  }

  render();
  document.addEventListener("lri:langchange", render);
})();
