
(function () {
  var stay = new URLSearchParams(window.location.search).get("stay");
  var field = document.getElementById("c-stay");
  if (stay && field) field.value = stay;
})();
