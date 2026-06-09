/* =========================================================
   EMOLLIENT ESTHETICS — Custom Booking System
   Front-end reservation flow (no third-party scheduler).
   ========================================================= */
(function () {
  "use strict";

  var root = document.getElementById("booking-app");
  if (!root) return;

  /* ---------- Service catalog (from live menu) ---------- */
  var CATEGORIES = [
    { id: "facials", name: "Signature Facials", icon: "sparkle", services: [
      { name: "New Client Facial & Consultation", dur: 90, price: 250, desc: "In-depth consultation & skin analysis, then a fully customized treatment." },
      { name: "Hydro-Facial", dur: 60, price: 200, desc: "Fluid dermabrasion clears pores, reduces pigmentation and exfoliates for an instant glow." },
      { name: "Dermaplaning Facial", dur: 60, price: 200, desc: "Removes dead skin and vellus hair for smooth, radiant skin." },
      { name: "Microdermabrasion Facial", dur: 90, price: 200, desc: "Diamond-tip exfoliation that stimulates collagen & elastin." },
      { name: "Wrinkle No More (Anti-Aging)", dur: 90, price: 200, desc: "Peptides, micro-current, eye-lifting serum & red light therapy." },
      { name: "Oxygen Rx Treatment (Acne)", dur: 90, price: 200, desc: "Oxygen infusion purifies pores and boosts collagen for clearer skin." }
    ]},
    { id: "body-renewal", name: "Body Renewal", icon: "drop", services: [
      { name: "Back Facial", dur: 90, price: 200, desc: "Purifies, exfoliates & nourishes hard-to-reach skin on the back." },
      { name: "Purifying Back Acne Facial / Eczema", dur: 90, price: 300, desc: "Treats acne at the source to minimize inflammation & scarring." },
      { name: "Ultimate Under Arm Detox", dur: 45, price: 80, desc: "Extracts toxins, infuses oxygen and combats odor-causing bacteria." }
    ]},
    { id: "peels", name: "Chemical Peels", icon: "flask", services: [
      { name: "BiorePeel Bleu 35% TCA (Existing Client)", dur: 45, price: 300, desc: "Innovative pain-free peel with no downtime; improves texture & collagen." },
      { name: "BioRePeel + Dermaplane", dur: 60, price: 360, desc: "Our signature peel paired with dermaplaning for the smoothest finish." },
      { name: "BioRePeel Gold 50% TCA / Back", dur: 45, price: 820, desc: "Body rejuvenation targeting aging, dark spots, sun damage & acne." }
    ]},
    { id: "micro", name: "Microchanneling", icon: "needle", services: [
      { name: "ProCell Microchanneling (Existing Client)", dur: 60, price: 300, desc: "Boosts serum absorption and triggers new, healthy collagen." },
      { name: "Microneedling (Existing Client)", dur: 90, price: 275, desc: "Reduces acne scars, fine lines & hyperpigmentation; improves tone." }
    ]},
    { id: "pigment", name: "Pigmentation", icon: "sun", services: [
      { name: "Lucente Program (Existing Client)", dur: 60, price: 1200, desc: "3-month program: in-clinic microchanneling + Lucente homecare for melasma." }
    ]},
    { id: "body", name: "Body Sculpting", icon: "wave", services: [
      { name: "Emollient Sculpt — 3-in-1 Body Contouring", dur: 60, price: 149, desc: "Radiofrequency, laser lipo & wood therapy to reduce fat & tighten skin." },
      { name: "Emollient Lift & Sculpt Session", dur: 60, price: 120, desc: "Vacuum therapy & radiofrequency to lift, tighten and contour." },
      { name: "Emollient Sculpt Body Contouring", dur: 30, price: 580, desc: "Non-surgical fat reduction for chin, abdomen, arms & thighs." }
    ]},
    { id: "headspa", name: "Head Spa", icon: "leaf", services: [
      { name: "First-Time Crown Ritual (Consultation Incl.)", dur: 75, price: 210, desc: "Digital scalp analysis, deep detox, steam, massage, mask & LED therapy." },
      { name: "Crown Detox Head Spa", dur: 60, price: 165, desc: "Deep-cleansing scalp detox to rebalance oil and restore scalp health." },
      { name: "Crown Maintenance Cleanse", dur: 40, price: 110, desc: "A light scalp refresh for returning head spa guests." },
      { name: "The Emollient Crown & Skin Ritual", dur: 120, price: 325, desc: "Signature facial + complete head spa ritual & LED therapy." }
    ]},
    { id: "intimate", name: "Intimate & Skin Tags", icon: "heart", services: [
      { name: "Pretty Kitty — Vajacial", dur: 40, price: 80, desc: "Exfoliates, clears pores & restores moisture with a soothing organic mask." },
      { name: "DPN & Skin Tag Treatment + Consultation", dur: 15, price: 120, desc: "Skin tags & DPN treated with high-frequency technology. From $120." }
    ]},
    { id: "teen", name: "Teen Facials", icon: "sparkle", services: [
      { name: "Teen Facial", dur: 90, price: 75, desc: "Gentle facial with steam, exfoliation, extraction, masks & massage." },
      { name: "Teen Oxygen Rx Treatment / Acne", dur: 90, price: 100, desc: "Focused on extractions & congested skin with LED light therapy." }
    ]},
    { id: "iv", name: "IV Therapy", icon: "drop", services: [
      { name: "Beautiful You Infusion", dur: 45, price: 225, desc: "Glowing skin & cellular rejuvenation." },
      { name: "The Glutathione Glow Drip", dur: 45, price: 125, desc: "Ultimate brightening & detox." },
      { name: "NAD+ Rejuvenation Drip (250mg)", dur: 45, price: 250, desc: "Anti-aging & mental clarity." },
      { name: "Myer's Glow Cocktail", dur: 45, price: 225, desc: "Classic vitamin blend for full-body wellness." },
      { name: "Energy Boost Drip", dur: 45, price: 200, desc: "Restores vitality & fights fatigue." },
      { name: "Metabolic Slim Drip", dur: 45, price: 225, desc: "Enhances fat burning & metabolism." },
      { name: "Athletic Recovery Drip", dur: 45, price: 210, desc: "Rehydrates & reduces soreness." },
      { name: "The Executive Drip", dur: 45, price: 210, desc: "Focus, energy & productivity support." },
      { name: "After Party Drip", dur: 45, price: 220, desc: "Recharges your body after long nights." },
      { name: "Stress Relief Infusion", dur: 45, price: 225, desc: "Relaxation & adrenal support." },
      { name: "Natural Defense Drip", dur: 45, price: 250, desc: "Immunity-boosting infusion." },
      { name: "Emollient Mineral Restore", dur: 45, price: 205, desc: "Electrolyte & mineral rebalance." },
      { name: "Migraine Buster", dur: 45, price: 215, desc: "Relieves headaches & tension." },
      { name: "Nausea IV Relief", dur: 45, price: 175, desc: "Calms nausea & restores hydration." },
      { name: "Cold & Flu Relief", dur: 45, price: 399, desc: "Immune boost & rapid recovery." },
      { name: "Covid Recovery Boost", dur: 30, price: 499, desc: "Cellular repair & immune restoration." }
    ]},
    { id: "shots", name: "Vitamin Shots", icon: "needle", services: [
      { name: "Super C Glow Shot", dur: 5, price: 30, desc: "Immunity & radiance support." },
      { name: "B12 Energy Shot", dur: 5, price: 25, desc: "Boosts mood, metabolism & focus." },
      { name: "Biotin Beauty Boost", dur: 5, price: 45, desc: "Strengthens hair, skin & nails." },
      { name: "Glutathione Glow Shot", dur: 5, price: 45, desc: "Brightens skin & detoxifies." },
      { name: "Vitamin D3 Recharge", dur: 5, price: 35, desc: "Balances mood & bone health." },
      { name: "Vitamin B-Complex Boost", dur: 5, price: 35, desc: "Enhances energy & reduces fatigue." }
    ]},
    { id: "programs", name: "Memberships & Programs", icon: "star", services: [
      { name: "Emollient VIP Glow Facial Membership", dur: 60, price: 159, desc: "One luxury facial monthly + perks. Billed $159/month." },
      { name: "Lift & Sculpt Series — 6 Sessions (7 total)", dur: 60, price: 720, desc: "Body sculpting program." },
      { name: "Signature Sculpt Program — 6 Sessions (7 total)", dur: 60, price: 840, desc: "RF, laser lipo & wood therapy program." },
      { name: "Lucente Program — Melasma & Pigmentation", dur: 60, price: 1200, desc: "Full 3-month pigmentation program." },
      { name: "Fat Dissolving Injections — 3 Sessions", dur: 30, price: 1500, desc: "Per-area non-surgical fat dissolving package." }
    ]}
  ];

  var ICONS = {
    sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l1.7 4.5L18 9l-4.3 1.5L12 15l-1.7-4.5L6 9l4.3-1.5z"/></svg>',
    drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></svg>',
    flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/></svg>',
    needle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 21l6-6M14 4l6 6-9 9-3-3z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/></svg>',
    wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 8c3 0 3 2 6 2s3-2 6-2 3 2 6 2M3 14c3 0 3 2 6 2s3-2 6-2 3 2 6 2"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 21c0-9 7-16 16-16 0 9-7 16-16 16zM5 21c4-4 7-6 11-8"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2l2.5 5 5.5.8-4 3.9.9 5.5L12 20l-4.9 2.6.9-5.5-4-3.9 5.5-.8z"/></svg>'
  };
  var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 12l5 5L19 7"/></svg>';

  /* ---------- State ---------- */
  var state = { step: 1, catId: CATEGORIES[0].id, service: null, date: null, time: null };
  var maxStep = 4;

  /* ---------- Element refs ---------- */
  var els = {
    steps: document.getElementById("bkSteps"),
    panels: root.querySelectorAll(".bk-panel"),
    cats: document.getElementById("bkCats"),
    services: document.getElementById("bkServices"),
    calTitle: document.getElementById("calTitle"),
    calGrid: document.getElementById("calGrid"),
    calPrev: document.getElementById("calPrev"),
    calNext: document.getElementById("calNext"),
    timesLabel: document.getElementById("timesLabel"),
    timeGrid: document.getElementById("timeGrid"),
    review: document.getElementById("bkReview"),
    back: document.getElementById("bkBack"),
    next: document.getElementById("bkNext"),
    nav: document.getElementById("bkNav"),
    form: document.getElementById("bkForm"),
    agree: document.getElementById("bkAgree"),
    restart: document.getElementById("bkRestart"),
    successText: document.getElementById("bkSuccessText"),
    sumService: document.getElementById("sumService"),
    sumDuration: document.getElementById("sumDuration"),
    sumDate: document.getElementById("sumDate"),
    sumTime: document.getElementById("sumTime"),
    sumPrice: document.getElementById("sumPrice"),
    sumDeposit: document.getElementById("sumDeposit")
  };

  /* ---------- Helpers ---------- */
  function money(n) { return "$" + n.toLocaleString("en-US"); }
  function fmtDur(m) {
    if (m < 60) return m + " min";
    var h = Math.floor(m / 60), r = m % 60;
    return r ? h + "h " + r + "m" : h + (h > 1 ? " hrs" : " hr");
  }
  function fmtDate(d) {
    return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  }
  function findCat(id) { return CATEGORIES.filter(function (c) { return c.id === id; })[0]; }

  /* ---------- Step 1: categories + services ---------- */
  function renderCats() {
    els.cats.innerHTML = CATEGORIES.map(function (c) {
      return '<button type="button" class="bk-cat' + (c.id === state.catId ? " active" : "") +
        '" data-cat="' + c.id + '">' + (ICONS[c.icon] || "") + c.name + "</button>";
    }).join("");
  }
  function renderServices() {
    var cat = findCat(state.catId);
    els.services.innerHTML = cat.services.map(function (s, i) {
      var sel = state.service && state.service.name === s.name;
      return '<div class="bk-service' + (sel ? " selected" : "") + '" data-idx="' + i + '">' +
        '<div class="s-info"><div class="s-name">' + s.name + "</div>" +
        '<div class="s-meta"><span class="s-dur">' + fmtDur(s.dur) + "</span></div>" +
        '<p class="s-desc">' + s.desc + "</p></div>" +
        '<div class="s-right"><span class="s-price">' + money(s.price) + (s.name.indexOf("Membership") > -1 ? "/mo" : "") + "</span>" +
        '<span class="s-pick">' + CHECK + "</span></div></div>";
    }).join("");
  }

  els.cats.addEventListener("click", function (e) {
    var btn = e.target.closest(".bk-cat");
    if (!btn) return;
    state.catId = btn.getAttribute("data-cat");
    renderCats();
    renderServices();
  });

  els.services.addEventListener("click", function (e) {
    var card = e.target.closest(".bk-service");
    if (!card) return;
    var cat = findCat(state.catId);
    var svc = cat.services[parseInt(card.getAttribute("data-idx"), 10)];
    state.service = { name: svc.name, dur: svc.dur, price: svc.price, cat: cat.name };
    renderServices();
    updateSummary();
    updateNav();
  });

  /* ---------- Step 2: calendar ---------- */
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var viewYear = today.getFullYear(), viewMonth = today.getMonth();
  var MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

  function renderCalendar() {
    els.calTitle.textContent = MONTHS[viewMonth] + " " + viewYear;
    var first = new Date(viewYear, viewMonth, 1);
    var startDow = first.getDay();
    var daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    var maxDate = new Date(); maxDate.setDate(maxDate.getDate() + 90);

    var html = "";
    for (var i = 0; i < startDow; i++) html += '<span class="cal-cell empty"></span>';
    for (var d = 1; d <= daysInMonth; d++) {
      var cur = new Date(viewYear, viewMonth, d);
      var isPast = cur < today;
      var isSunday = cur.getDay() === 0;
      var tooFar = cur > maxDate;
      var disabled = isPast || isSunday || tooFar;
      var cls = "cal-cell";
      if (cur.getTime() === today.getTime()) cls += " today";
      if (state.date && cur.getTime() === state.date.getTime()) cls += " selected";
      html += '<button type="button" class="' + cls + '"' + (disabled ? " disabled" : "") +
        ' data-day="' + d + '">' + d + "</button>";
    }
    els.calGrid.innerHTML = html;

    // disable prev nav for current month
    els.calPrev.disabled = (viewYear === today.getFullYear() && viewMonth === today.getMonth());
  }

  els.calPrev.addEventListener("click", function () {
    if (els.calPrev.disabled) return;
    viewMonth--; if (viewMonth < 0) { viewMonth = 11; viewYear--; }
    renderCalendar();
  });
  els.calNext.addEventListener("click", function () {
    viewMonth++; if (viewMonth > 11) { viewMonth = 0; viewYear++; }
    renderCalendar();
  });

  els.calGrid.addEventListener("click", function (e) {
    var cell = e.target.closest(".cal-cell");
    if (!cell || cell.disabled || cell.classList.contains("empty")) return;
    var d = parseInt(cell.getAttribute("data-day"), 10);
    state.date = new Date(viewYear, viewMonth, d);
    state.time = null;
    renderCalendar();
    renderTimes();
    updateSummary();
    updateNav();
  });

  /* ---------- Step 2: time slots ---------- */
  function buildSlots(date) {
    // Sat shorter hours, weekdays 9:30–17:30 (last start depends on duration handled simply)
    var sat = date.getDay() === 6;
    var startH = 9.5, endH = sat ? 15.5 : 17.5;
    var slots = [];
    for (var t = startH; t <= endH; t += 0.5) {
      var h = Math.floor(t), m = (t % 1) * 60;
      slots.push({ h: h, m: m });
    }
    // pseudo-random unavailability seeded by date so it's stable per day
    var seed = date.getDate() + date.getMonth() * 31;
    return slots.map(function (s, i) {
      var avail = ((seed * 7 + i * 13) % 10) > 2; // ~70% available
      var ap = s.h >= 12 ? "PM" : "AM";
      var hh = s.h % 12; if (hh === 0) hh = 12;
      var label = hh + ":" + (s.m === 0 ? "00" : "30") + " " + ap;
      return { label: label, avail: avail };
    });
  }

  function renderTimes() {
    if (!state.date) {
      els.timesLabel.textContent = "Select a date to view available times";
      els.timeGrid.innerHTML = "";
      return;
    }
    els.timesLabel.textContent = "Available times for " + state.date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
    var slots = buildSlots(state.date);
    var any = slots.some(function (s) { return s.avail; });
    if (!any) { els.timeGrid.innerHTML = '<p class="muted" style="grid-column:1/-1">No availability this day — please choose another date.</p>'; return; }
    els.timeGrid.innerHTML = slots.map(function (s) {
      if (!s.avail) return "";
      var sel = state.time === s.label;
      return '<button type="button" class="time-slot' + (sel ? " selected" : "") + '" data-time="' + s.label + '">' + s.label + "</button>";
    }).join("");
  }

  els.timeGrid.addEventListener("click", function (e) {
    var slot = e.target.closest(".time-slot");
    if (!slot) return;
    state.time = slot.getAttribute("data-time");
    renderTimes();
    updateSummary();
    updateNav();
  });

  /* ---------- Summary ---------- */
  function updateSummary() {
    els.sumService.textContent = state.service ? state.service.name : "—";
    els.sumDuration.textContent = state.service ? fmtDur(state.service.dur) : "—";
    els.sumDate.textContent = state.date ? state.date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—";
    els.sumTime.textContent = state.time || "—";
    if (state.service) {
      els.sumPrice.textContent = money(state.service.price);
      els.sumDeposit.textContent = money(Math.round(state.service.price * 0.5));
    } else {
      els.sumPrice.textContent = "—";
      els.sumDeposit.textContent = "—";
    }
  }

  /* ---------- Review ---------- */
  function renderReview() {
    var dep = Math.round(state.service.price * 0.5);
    var bal = state.service.price - dep;
    var first = document.getElementById("bkFirst").value;
    var last = document.getElementById("bkLast").value;
    var email = document.getElementById("bkEmail").value;
    var phone = document.getElementById("bkPhone").value;
    var ctype = document.getElementById("bkClient").value;
    els.review.innerHTML =
      row("Service", state.service.name) +
      row("Category", state.service.cat) +
      row("Duration", fmtDur(state.service.dur)) +
      row("Date", fmtDate(state.date)) +
      row("Time", state.time) +
      row("Name", first + " " + last) +
      row("Email", email) +
      row("Phone", phone) +
      row("Client", ctype) +
      '<div class="bk-deposit-box">' +
        '<div class="dep-row"><span>Service total</span><span>' + money(state.service.price) + "</span></div>" +
        '<div class="dep-row"><span>Deposit due today (50%)</span><span>' + money(dep) + "</span></div>" +
        '<div class="dep-row"><span>Balance at appointment</span><span>' + money(bal) + "</span></div>" +
        '<div class="dep-row total"><span>Due now</span><span>' + money(dep) + "</span></div>" +
      "</div>";
  }
  function row(k, v) { return '<div class="rev-row"><span class="k">' + k + '</span><span class="v">' + v + "</span></div>"; }

  /* ---------- Step navigation ---------- */
  function showStep(step) {
    state.step = step;
    els.panels.forEach(function (p) { p.classList.toggle("active", p.getAttribute("data-panel") === String(step)); });
    // stepper
    els.steps.querySelectorAll("li").forEach(function (li) {
      var s = parseInt(li.getAttribute("data-step"), 10);
      li.classList.toggle("active", s === step);
      li.classList.toggle("done", s < step);
    });
    if (step === 2) { renderCalendar(); renderTimes(); }
    if (step === 4) renderReview();
    updateNav();
    // scroll into view of the app top
    var top = root.getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({ top: top, behavior: "smooth" });
  }

  function stepValid(step) {
    if (step === 1) return !!state.service;
    if (step === 2) return !!(state.date && state.time);
    if (step === 3) return els.form.checkValidity() && els.agree.checked;
    return true;
  }

  function updateNav() {
    els.back.style.visibility = state.step > 1 ? "visible" : "hidden";
    els.next.disabled = !stepValid(state.step);
    els.next.innerHTML = state.step === maxStep
      ? 'Confirm Booking <span class="arrow">&rarr;</span>'
      : 'Continue <span class="arrow">&rarr;</span>';
  }

  els.next.addEventListener("click", function () {
    if (!stepValid(state.step)) {
      if (state.step === 3) {
        els.form.reportValidity();
        if (!els.agree.checked) els.agree.parentElement.style.color = "var(--gold-deep)";
      }
      return;
    }
    if (state.step < maxStep) {
      showStep(state.step + 1);
    } else {
      submitBooking();
    }
  });
  els.back.addEventListener("click", function () {
    if (state.step > 1) showStep(state.step - 1);
  });

  // live validation on step 3
  if (els.form) {
    els.form.addEventListener("input", updateNav);
    els.agree.addEventListener("change", updateNav);
  }

  /* ---------- Submit ---------- */
  function submitBooking() {
    var first = document.getElementById("bkFirst").value;
    var dep = Math.round(state.service.price * 0.5);
    els.successText.innerHTML = "Thank you, <strong>" + first + "</strong> — your <strong>" + state.service.name +
      "</strong> on <strong>" + fmtDate(state.date) + "</strong> at <strong>" + state.time +
      "</strong> has been requested. Your 50% deposit of <strong>" + money(dep) + "</strong> will be confirmed by our team.";
    els.nav.style.display = "none";
    els.steps.querySelectorAll("li").forEach(function (li) { li.classList.add("done"); li.classList.remove("active"); });
    els.panels.forEach(function (p) { p.classList.toggle("active", p.getAttribute("data-panel") === "done"); });
    var top = root.getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({ top: top, behavior: "smooth" });
  }

  els.restart.addEventListener("click", function () {
    state = { step: 1, catId: CATEGORIES[0].id, service: null, date: null, time: null };
    els.form.reset();
    els.nav.style.display = "";
    renderCats(); renderServices(); updateSummary();
    showStep(1);
  });

  /* ---------- Init ---------- */
  renderCats();
  renderServices();
  updateSummary();
  updateNav();
})();
