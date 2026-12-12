/* Tiny local i18n for the inquiry pages: elements with data-q / data-q-ph get text from LRIQ dictionaries. */
window.LRIQ = {
  dict: { en: {}, is: {} },
  add: function (en, is) { Object.assign(this.dict.en, en); Object.assign(this.dict.is, is); },
  t: function (k) { var L = (window.LRI && LRI.lang) === "is" ? "is" : "en"; var v = this.dict[L][k]; return v != null ? v : (this.dict.en[k] != null ? this.dict.en[k] : k); },
  lang: function () { return (window.LRI && LRI.lang) === "is" ? "is" : "en"; },
  apply: function (root) {
    var self = this;
    (root || document).querySelectorAll("[data-q]").forEach(function (el) { el.textContent = self.t(el.getAttribute("data-q")); });
    (root || document).querySelectorAll("[data-q-ph]").forEach(function (el) { el.setAttribute("placeholder", self.t(el.getAttribute("data-q-ph"))); });
  }
};
document.addEventListener("lri:langchange", function () { LRIQ.apply(); });
