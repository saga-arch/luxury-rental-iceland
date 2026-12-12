(function () {
  LRIQ.add({
    kicker: "Services", title: "Request a private service", lede: "Private chefs, helicopter flights, boats, drivers, private flights and guided trips. Tell us what you have in mind and the partner will reply with a price offer in your private guest portal. Nothing is booked and no payment is taken.",
    cat: "Service", catPick: "Choose a service", service: "Which experience, if you have one in mind", servicePh: "For example, a seafood dinner for six", name: "Name", email: "Email", phone: "Phone (optional)",
    from: "Date", to: "End date (optional)", time: "Preferred time (optional)", timePh: "For example, evening", guests: "Guests", message: "Your message", messagePh: "Anything the partner should know: occasion, dietary needs, pickup place, pace.",
    send: "Send inquiry", sending: "Sending…", note: "Your inquiry and every reply stay inside our portal. We email you only a short notice when there is something new.",
    thanksTitle: "Thank you.", openThread: "Open your private thread", portalNote: "Your guest portal login will be sent to your email. You can also sign in with your email and a one-time code.",
    err: "Something went wrong. Please try again in a moment.", wake: "Connecting to our portal… this can take up to a minute the first time."
  }, {
    kicker: "Þjónusta", title: "Fyrirspurn um einkaþjónustu", lede: "Einkakokkar, þyrluferðir, bátar, bílstjórar, einkaflug og ferðir með leiðsögn. Segðu okkur hvað þú hefur í huga og þjónustuaðilinn svarar með verðtilboði í einkagáttinni þinni. Ekkert er bókað og engin greiðsla tekin.",
    cat: "Þjónusta", catPick: "Veldu þjónustu", service: "Hvaða upplifun, ef þú hefur eina í huga", servicePh: "Til dæmis sjávarréttakvöldverður fyrir sex", name: "Nafn", email: "Netfang", phone: "Sími (valfrjálst)",
    from: "Dagsetning", to: "Lokadagur (valfrjálst)", time: "Æskilegur tími (valfrjálst)", timePh: "Til dæmis að kvöldi", guests: "Gestir", message: "Skilaboð", messagePh: "Allt sem þjónustuaðilinn ætti að vita: tilefni, mataræði, hvar á að sækja, hraði.",
    send: "Senda fyrirspurn", sending: "Sendi…", note: "Fyrirspurnin og öll svör eru geymd í gáttinni okkar. Við sendum þér aðeins stutta tilkynningu í tölvupósti þegar eitthvað nýtt berst.",
    thanksTitle: "Takk fyrir.", openThread: "Opna einkaþráðinn þinn", portalNote: "Innskráning í gestagáttina verður send á netfangið þitt. Þú getur líka skráð þig inn með netfanginu og einnota kóða.",
    err: "Eitthvað fór úrskeiðis. Reyndu aftur eftir smástund.", wake: "Tengist gáttinni… það getur tekið allt að mínútu í fyrsta sinn."
  });
  var form = document.getElementById("iq-form"), errEl = document.getElementById("iq-err"), btn = document.getElementById("iq-send");
  var sel = form.category;
  function fillCats() {
    var cur = sel.value, L = LRIQ.lang();
    sel.innerHTML = '<option value="">' + LRIQ.t("catPick") + "</option>" + Object.keys(LRI.CAT).map(function (k) { return '<option value="' + k + '">' + LRI.CAT[k][L] + "</option>"; }).join("");
    sel.value = cur;
  }
  LRIQ.apply(); fillCats();
  document.addEventListener("lri:langchange", fillCats);
  var qs = new URLSearchParams(location.search);
  if (qs.get("category") && LRI.CAT[qs.get("category")]) sel.value = qs.get("category");
  if (qs.get("service")) form.service.value = qs.get("service").slice(0, 160);
  var started = Date.now();
  fetch(LRI.API_BASE + "/api/health").catch(function () {}); // wake the free instance early
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    errEl.textContent = "";
    form.querySelectorAll(".field").forEach(function (f) { f.classList.remove("is-bad"); });
    var fd = {}; new FormData(form).forEach(function (v, k) { fd[k] = v; });
    fd.lang = LRIQ.lang(); fd.startedAt = started;
    btn.disabled = true; btn.textContent = LRIQ.t("sending");
    var slow = setTimeout(function () { errEl.textContent = LRIQ.t("wake"); }, 4000);
    LRI.api("/api/inquiries", { method: "POST", body: fd, auth: false }).then(function (j) {
      clearTimeout(slow);
      if (j.ok) {
        form.hidden = true;
        var box = document.getElementById("iq-thanks");
        document.getElementById("iq-thanks-body").textContent = j.message ? j.message[fd.lang] : "";
        var a = document.getElementById("iq-thread-link");
        if (j.threadUrl) { a.href = j.threadUrl; a.hidden = false; } else a.hidden = true;
        document.getElementById("iq-ref").textContent = j.ref || "";
        box.classList.add("is-visible"); box.focus();
        return;
      }
      (j.fields || []).forEach(function (f) { var el = form.querySelector('[name="' + f + '"]'); if (el && el.closest(".field")) el.closest(".field").classList.add("is-bad"); });
      errEl.textContent = j.message ? j.message[fd.lang] : LRIQ.t("err");
    }).catch(function () { clearTimeout(slow); errEl.textContent = LRIQ.t("err"); })
      .finally(function () { btn.disabled = false; btn.textContent = LRIQ.t("send"); });
  });
})();
