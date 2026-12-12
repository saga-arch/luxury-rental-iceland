(function () {
  var form = document.getElementById("partner-login");
  var err = document.getElementById("pl-error");
  var submit = document.getElementById("pl-submit");
  var DASH = "dashboard.html";
  var fails = 0;

  function showError(key) {
    err.textContent = LRI.t(key);
    err.setAttribute("data-i18n", key);
    err.classList.add("is-visible");
  }

  function dest() { var su = LRIPartnerAuth.staffUser(); return su && su.role === "admin" ? "inbox.html" : DASH; }
  if (LRIPartnerAuth.currentUser()) {
    window.location.replace(dest());
    return;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    err.classList.remove("is-visible");
    var u = form.username.value;
    var p = form.password.value;
    if (!u.trim() || !p) { showError("partner.errEmpty"); return; }
    submit.disabled = true;
    LRIPartnerAuth.verify(u, p).then(function (user) {
      if (user) {
        LRIPartnerAuth.startSession(user);
        window.location.href = dest();
        return;
      }
      fails++;
      submit.disabled = false;
      showError("partner.errBad");
      form.password.value = "";
      form.password.focus();
      if (fails >= 5) {
        submit.disabled = true;
        setTimeout(function () { submit.disabled = false; }, 5000);
      }
    }).catch(function () {
      submit.disabled = false;
      showError("partner.errCrypto");
    });
  });

  document.addEventListener("lri:langchange", function () {
    if (err.classList.contains("is-visible") && err.getAttribute("data-i18n")) err.textContent = LRI.t(err.getAttribute("data-i18n"));
  });
})();
