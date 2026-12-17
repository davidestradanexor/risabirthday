/* Risa's birthday invitation: plain JS, no build step, no dependencies. */
(function () {
  "use strict";

  var SEA = [
    { id: "yacht", kicker: "Just you two", title: "Private yacht", detail: "Your own boat and crew for four hours along the coast, past the Arch, the sea lions and Lover's Beach, with time to swim and watch the golden hour.", facts: [["Length", "4 hours"], ["Aboard", "Just you two"]], plan: "Private yacht", planDetail: "Four hours on the water, just the two of you, past the Arch and Lover's Beach.", href: "https://privatecharterscabo.com/experiences/couples/", photo: "assets/private-yacht.jpg", alt: "A white motor yacht in front of the Arch at Land's End, Cabo San Lucas" },
    { id: "utv", kicker: "Desert and coast", title: "UTV and camel day", detail: "Drive a Polaris UTV through the Baja desert with a guide, then ride a camel along the Pacific coast. Lunch, tequila and mezcal tastings and hotel transport are included.", facts: [["Length", "3 hours"], ["Includes", "UTV, camel, lunch"]], plan: "UTV and camel day", planDetail: "A Polaris UTV ride through the Baja desert, then a camel ride along the Pacific coast, with lunch.", href: "https://www.cabo-adventures.com/en/tour/offroad-camel", photo: "assets/utv-camel.jpg", alt: "A woman with a camel under palm trees, next to a red and black UTV on a sandy beach by the ocean" }
  ];
  var DINNER = [
    { id: "monalisa", kicker: "Sunset terraces", title: "Sunset Monalisa", detail: "Dinner on the sunset terraces over the Arch in Cabo San Lucas, with the chef's three-course menu.", facts: [["Where", "Cabo San Lucas"], ["Open", "4:00 – 10:30 PM"]], plan: "Sunset Monalisa", planDetail: "Birthday dinner on the sunset terraces over the Arch, in Cabo San Lucas.", href: "https://sunsetmonalisa.com/", photo: "assets/sunset-monalisa.jpg", alt: "Sunset over the ocean, seen from the terraces at Sunset Monalisa above the beach" },
    { id: "flora", kicker: "Farm to table", title: "Flora Farms", detail: "A farm-to-table dinner among the gardens in San José del Cabo.", facts: [["Where", "San José del Cabo"], ["Style", "Farm-to-table"]], plan: "Flora Farms", planDetail: "Birthday dinner among the gardens, farm-to-table, in San José del Cabo.", href: "https://www.flora-farms.com/", photo: "assets/flora-farms.jpg", alt: "The restaurant at Flora Farms among palm trees and sunflowers, with a path through the vegetable garden at sunset" }
  ];
  var DAY = [
    { id: "shop", kicker: "Marina day", title: "Shopping at the marina", detail: "Stroll Luxury Avenue and Puerto Paraíso on the Cabo San Lucas marina, with lunch by the water.", facts: [["Where", "Cabo San Lucas marina"], ["Stops", "Luxury Avenue, Puerto Paraíso"]], plan: "Shopping at the marina", planDetail: "Luxury Avenue and Puerto Paraíso on the marina, with lunch by the water.", href: "https://luxuryavenue.com/pages/cabos", photo: "assets/marina-luxury-avenue.jpg", alt: "The Luxury Avenue building on the Cabo San Lucas marina, with rows of yachts moored in front under a pink sunset sky" },
    { id: "spa", kicker: "Slow day", title: "Spa and beach day", detail: "No plans except the resort's private beach, the pool and a treatment at the SOMMA WineSPA.", facts: [["Where", "At the resort"], ["Pace", "Slow and easy"]], plan: "Spa and beach day", planDetail: "The resort's private beach, the pool and a treatment at the SOMMA WineSPA.", href: "https://www.fiestainntravel.com/travel/en/grand-fiesta-americana/hotels/grand-fiesta-americana-los-cabos-all-inclusive-golf-and-spa.html", photo: "assets/somma-winespa.jpg", alt: "The relaxation lounge at the SOMMA WineSPA, with cushioned loungers, a stone wall and a glass of red wine on a small table" }
  ];
  var HOTEL_HREF = "https://www.fiestainntravel.com/travel/en/grand-fiesta-americana/hotels/grand-fiesta-americana-los-cabos-all-inclusive-golf-and-spa.html";
  var BARS = [2, 1, 3, 1, 1, 2, 4, 1, 2, 3, 1, 1, 2, 1, 3, 2, 1, 1, 4, 2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 4, 1, 2];
  var CONFETTI_COLORS = ["#1084FE", "#FF9800", "#00BCA6", "#459ffe"];
  var LAST = 6;

  var slide = 0;
  var picks = { sea: null, dinner: null, day: null };

  var els = {
    progress: document.getElementById("progress"),
    slide: document.getElementById("slide"),
    body: document.getElementById("ticketBody"),
    stub: document.getElementById("stubSub"),
    nav: document.getElementById("nav"),
    back: document.getElementById("backBtn"),
    next: document.getElementById("nextBtn"),
    hint: document.getElementById("pickHint"),
    barcode: document.getElementById("barcode")
  };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var ARROW = '<svg class="ext" width="0.85em" height="0.85em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10M7 17 17 7"/></svg>';

  function link(href, text) {
    var words = String(text);
    var m = words.match(/^(.*\s)?(\S)$/);
    var head = m && m[1] ? esc(m[1]) : "";
    var tail = m ? esc(m[2]) : esc(words);
    return '<a class="link" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + head + '<span class="nowrap">' + tail + ARROW + "</span></a>";
  }

  function eyebrow(text, accent) {
    return '<div class="eyebrow' + (accent ? " eyebrow--accent" : "") + '">' + esc(text) + "</div>";
  }

  function field(label, value) {
    return '<div class="field">' + eyebrow(label) + '<div class="field__value">' + esc(value) + "</div></div>";
  }

  function dayRow(o) {
    var long = String(o.d).length > 2;
    return '<div class="day' + (o.last ? " day--last" : "") + '">' +
      '<div class="day__badge' + (o.fixed ? " day__badge--fixed" : "") + '">' +
        '<div class="day__dow">' + esc(o.dow) + "</div>" +
        '<div class="day__d' + (long ? " day__d--long" : "") + '">' + esc(o.d) + "</div>" +
      "</div>" +
      '<div class="day__text"><div class="day__title">' + o.title + '</div><div class="day__detail">' + esc(o.detail) + "</div></div>" +
    "</div>";
  }

  function choiceCard(o, group, selected) {
    return '<button type="button" class="choice" data-group="' + group + '" data-id="' + o.id + '" aria-pressed="' + (selected ? "true" : "false") + '">' +
      (o.photo ? '<div class="choice__photo"><img src="' + esc(o.photo) + '" alt="' + esc(o.alt || o.title) + '" loading="eager" decoding="async"></div>' : "") +
      '<div class="choice__head">' + '<div class="eyebrow choice__kicker">' + esc(o.kicker) + "</div>" +
        '<div class="choice__state">' + (selected ? "Selected" : "Tap to choose") + "</div></div>" +
      '<div class="choice__title">' + esc(o.title) + "</div>" +
      '<div class="choice__detail">' + esc(o.detail) + "</div>" +
      '<div class="choice__facts">' + o.facts.map(function (f) { return field(f[0], f[1]); }).join("") + "</div>" +
    "</button>";
  }

  function choiceSlide(group, eyebrowText, title, hint, opts, value) {
    var chosen = null;
    opts.forEach(function (o) { if (o.id === value) chosen = o; });
    return "<div>" + eyebrow(eyebrowText, true) +
      '<div class="h2-title">' + esc(title) + "</div>" +
      '<div class="hint">' + esc(hint) + "</div>" +
      '<div class="choices">' + opts.map(function (o) { return choiceCard(o, group, o.id === value); }).join("") + "</div>" +
      (chosen ? '<div class="good-pick">Good pick. ' + link(chosen.href, "See more about " + chosen.title) + "</div>" : "") +
    "</div>";
  }

  function find(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return list[0];
  }

  function confetti() {
    var html = '<div class="confetti" aria-hidden="true">';
    for (var i = 0; i < 30; i++) {
      html += '<span style="left:' + ((i * 37) % 100) + "%;width:" + (6 + (i % 4) * 3) + "px;height:" + (10 + (i % 3) * 4) + "px;border-radius:" + (i % 4 === 0 ? 8 : 2) + "px;background:" + CONFETTI_COLORS[i % CONFETTI_COLORS.length] + ";animation-duration:" + (3.2 + (i % 5) * 0.7) + "s;animation-delay:" + ((i % 9) * 0.35) + 's"></span>';
    }
    return html + "</div>";
  }

  function renderSlide() {
    var sea = find(SEA, picks.sea), dinner = find(DINNER, picks.dinner), day = find(DAY, picks.day);
    var stub = "BOS → SJD · Feb 19–23, 2027";
    var html = "";
    var overlay = "";

    if (slide === 0) {
      html = "<div>" +
        '<div class="cover__top">' + eyebrow("Boarding pass") + eyebrow("Invitation", true) + "</div>" +
        '<div class="cover__invited">You\'re invited</div>' +
        '<div class="h1-title">Risa\'s Birthday</div>' +
        '<div class="cover__where">Los Cabos · Feb 19–23, 2027</div>' +
        '<div class="route">' +
          '<div><div class="route__code">BOS</div><div class="route__city">Boston</div></div>' +
          '<div class="route__line" aria-hidden="true"><div class="route__dot"></div><div class="route__dash"></div><div class="route__arrow"></div></div>' +
          '<div style="text-align:right"><div class="route__code">SJD</div><div class="route__city">Los Cabos</div></div>' +
        "</div>" +
        '<div class="grid2 cover__fields">' +
          field("Passenger", "Risa Bryn MacDonald") + field("Dates", "Feb 19 – 23, 2027") +
          field("Gate", "02 · 21") + field("Seat", "Next to David") +
        "</div>" +
        '<div class="cover__cta"><button type="button" class="btn btn--primary btn--big" id="startBtn">Start designing your perfect birthday</button></div>' +
      "</div>";
    } else if (slide === 1) {
      html = "<div>" + eyebrow("Your trip", true) +
        '<div class="h2-title">Five days in Los Cabos</div>' +
        '<div class="grid2" style="margin-top:14px">' + field("Dates", "Fri Feb 19 – Tue Feb 23") + field("Your birthday", "Sun Feb 21") + "</div>" +
        '<div class="section-label">' + eyebrow("Flights") + "</div>" +
        dayRow({ dow: "You", d: "BOS", title: "Delta, BOS → SJD", detail: "Round trip from Boston, with 1 stop." }) +
        dayRow({ dow: "Him", d: "MTY", title: "David, MTY → SJD", detail: "He flies in from Monterrey and meets you there.", last: true }) +
        '<div class="section-label--tight">' + eyebrow("Where we stay") + "</div>" +
        '<div class="hotel__name">' + link(HOTEL_HREF, "Grand Fiesta Americana Los Cabos") + "</div>" +
        '<div class="hotel__desc">All-inclusive, on the beach in Cabo del Sol. Four nights, with a spa, a private beach and restaurants like Blu, Peninsula and Rosato.</div>' +
        '<div class="hotel__photo"><img src="assets/hotel-grand-fiesta.jpg" alt="Aerial view of the Grand Fiesta Americana Los Cabos resort, its ochre buildings along a sandy beach and turquoise water"></div>' +
      "</div>";
      stub = "Your trip · Feb 19–23, 2027";
    } else if (slide === 2) {
      html = choiceSlide("sea", "Choice 1 of 3 · Saturday, Feb 20", "Pick your adventure", "Tap the one you like. You can change your mind before you move on.", SEA, picks.sea);
      stub = "Saturday, Feb 20 · Your adventure";
    } else if (slide === 3) {
      html = choiceSlide("dinner", "Choice 2 of 3 · Sunday, Feb 21", "Your birthday dinner", "Where would you like to celebrate?", DINNER, picks.dinner);
      stub = "Sunday, Feb 21 · Birthday dinner";
    } else if (slide === 4) {
      html = choiceSlide("day", "Choice 3 of 3 · Monday, Feb 22", "Pick a day out", "One more, then you will see the whole plan.", DAY, picks.day);
      stub = "Monday, Feb 22 · Your day";
    } else if (slide === 5) {
      html = "<div>" + eyebrow("Your itinerary", true) +
        '<div class="h2-title" style="margin-bottom:6px">Five days, your way</div>' +
        dayRow({ fixed: true, dow: "Fri", d: "19", title: "Fly to Los Cabos", detail: "You fly Delta from Boston and David flies in from Monterrey. A shuttle takes you to the resort, about 48 minutes, then dinner at the hotel." }) +
        dayRow({ fixed: true, dow: "Sat", d: "20", title: link(sea.href, sea.plan), detail: sea.planDetail }) +
        dayRow({ fixed: true, dow: "Sun", d: "21", title: link(dinner.href, "Your birthday: " + dinner.plan), detail: dinner.planDetail }) +
        dayRow({ fixed: true, dow: "Mon", d: "22", title: link(day.href, day.plan), detail: day.planDetail }) +
        dayRow({ fixed: true, dow: "Tue", d: "23", title: "Fly home", detail: "Shuttle to the airport (SJD) and home, full of sun.", last: true }) +
      "</div>";
      stub = "Itinerary · Feb 19–23, 2027";
    } else {
      var rows = [["Your adventure · Sat 20", sea], ["Birthday dinner · Sun 21", dinner], ["Your day out · Mon 22", day]];
      html = '<div class="final">' + eyebrow("Your birthday plan", true) +
        '<div class="final__title">Thank you, Risa</div>' +
        '<div class="final__step">One last step: screenshot this and send it to David on iMessage <span aria-hidden="true">📸</span></div>' +
        '<div class="final__picks">' + rows.map(function (r) {
          return '<div class="pick">' + eyebrow(r[0]) + '<div class="pick__name">' + esc(r[1].plan) + '</div><div class="pick__detail">' + esc(r[1].planDetail) + "</div></div>";
        }).join("") + "</div>" +
        '<div class="final__wish">Happy birthday. See you in Los Cabos.</div>' +
        '<div class="final__sign">Love, David</div>' +
      "</div>";
      overlay = confetti();
      stub = "Confirmed · Feb 19–23, 2027";
    }

    els.body.innerHTML = overlay + html;
    els.stub.textContent = stub;
  }

  function renderChrome() {
    var segs = els.progress.children;
    for (var i = 0; i < segs.length; i++) segs[i].classList.toggle("is-done", i <= slide);
    els.progress.setAttribute("aria-valuenow", String(slide + 1));

    els.nav.hidden = slide === 0;
    els.next.hidden = slide === LAST;
    var canNext = slide === 2 ? picks.sea !== null : slide === 3 ? picks.dinner !== null : slide === 4 ? picks.day !== null : true;
    els.next.setAttribute("aria-disabled", canNext ? "false" : "true");
    els.next.textContent = slide === 4 ? "See my itinerary" : slide === 5 ? "Confirm my trip" : "Next";
    els.hint.hidden = !(slide >= 2 && slide <= 4 && !canNext);
  }

  function go(n) {
    slide = Math.max(0, Math.min(LAST, n));
    renderSlide();
    renderChrome();
    els.slide.classList.remove("slide");
    void els.slide.offsetWidth;
    els.slide.classList.add("slide");
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function canAdvance() {
    if (slide === 2) return picks.sea !== null;
    if (slide === 3) return picks.dinner !== null;
    if (slide === 4) return picks.day !== null;
    return true;
  }

  els.body.addEventListener("click", function (e) {
    var start = e.target.closest("#startBtn");
    if (start) { go(1); return; }
    var card = e.target.closest(".choice");
    if (card) {
      picks[card.getAttribute("data-group")] = card.getAttribute("data-id");
      renderSlide();
      renderChrome();
    }
  });
  els.back.addEventListener("click", function () { go(slide - 1); });
  els.next.addEventListener("click", function () { if (canAdvance()) go(slide + 1); });

  BARS.forEach(function (w) {
    var s = document.createElement("span");
    s.style.width = (w * 2) + "px";
    els.barcode.appendChild(s);
  });

  renderSlide();
  renderChrome();
})();
