/* Emollient Esthetics — interactions */
(function () {
  "use strict";

  /* Header scroll state */
  var header = document.querySelector(".site-header");
  var hasHero = document.querySelector(".hero") || document.querySelector(".page-hero");
  function onScroll() {
    if (!header) return;
    // when there's a dark hero, header stays transparent at very top
    var threshold = 60;
    if (window.scrollY > threshold) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  }
  if (!hasHero && header) header.classList.add("scrolled");
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  var toggle = document.querySelector(".menu-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      toggle.classList.toggle("open");
      links.classList.toggle("open");
      var isOpen = links.classList.contains("open");
      if (header) header.classList.toggle("nav-open", isOpen);
      document.body.style.overflow = isOpen ? "hidden" : "";
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        toggle.classList.remove("open");
        links.classList.remove("open");
        if (header) header.classList.remove("nav-open");
        document.body.style.overflow = "";
      });
    });
  }

  /* Scroll reveal */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* Animated counters */
  var counters = document.querySelectorAll("[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    var cObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        var target = parseFloat(el.getAttribute("data-count"));
        var suffix = el.getAttribute("data-suffix") || "";
        var dur = 1600, start = null;
        function step(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          var val = target * eased;
          el.textContent = (target % 1 === 0 ? Math.floor(val) : val.toFixed(1)) + suffix;
          if (p < 1) requestAnimationFrame(step);
          else el.textContent = target + suffix;
        }
        requestAnimationFrame(step);
        cObs.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cObs.observe(el); });
  }

  /* Footer year */
  var yr = document.querySelector("[data-year]");
  if (yr) yr.textContent = new Date().getFullYear();

  /* Contact form (front-end only) */
  var form = document.querySelector("#contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = form.querySelector(".form-note");
      if (note) {
        note.textContent = "Thank you — your message has been noted. We'll be in touch shortly.";
        note.style.display = "block";
      }
      form.reset();
    });
  }

  /* Product 'add' toast (front-end only) */
  document.querySelectorAll(".p-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var original = btn.textContent;
      btn.textContent = "Added ✓";
      btn.style.background = "var(--gold)";
      btn.style.color = "#fff";
      setTimeout(function () {
        btn.textContent = original;
        btn.style.background = "";
        btn.style.color = "";
      }, 1400);
    });
  });
})();
