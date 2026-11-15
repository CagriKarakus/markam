// Markam Mühendislik — menü, slider, scroll animasyonları, proje filtresi
(function () {
  "use strict";

  // ---- Tam ekran menü ----
  var overlay = document.querySelector(".nav-overlay");
  var openBtns = document.querySelectorAll("[data-menu-open]");
  var closeBtns = document.querySelectorAll("[data-menu-close]");

  function setMenu(open) {
    if (!overlay) return;
    overlay.classList.toggle("is-open", open);
    overlay.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.classList.toggle("menu-open", open);
    openBtns.forEach(function (b) { b.setAttribute("aria-expanded", open ? "true" : "false"); });
    if (open) {
      var first = overlay.querySelector("nav a");
      if (first) first.focus();
    }
  }
  openBtns.forEach(function (b) { b.addEventListener("click", function () { setMenu(true); }); });
  closeBtns.forEach(function (b) { b.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  // ---- Hero slider ----
  var hero = document.querySelector(".hero");
  if (hero) {
    var slides = hero.querySelectorAll(".hero__slide");
    var dotsWrap = hero.querySelector(".hero__dots");
    var current = 0;
    var timer;

    slides.forEach(function (_, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", "Görsel " + (i + 1));
      dot.addEventListener("click", function () { go(i); restart(); });
      dotsWrap.appendChild(dot);
    });
    var dots = dotsWrap.querySelectorAll("button");

    function go(i) {
      slides[current].classList.remove("is-active");
      dots[current].classList.remove("is-active");
      current = (i + slides.length) % slides.length;
      slides[current].classList.add("is-active");
      dots[current].classList.add("is-active");
    }
    function restart() {
      clearInterval(timer);
      timer = setInterval(function () { go(current + 1); }, 6000);
    }

    var prev = hero.querySelector("[data-prev]");
    var next = hero.querySelector("[data-next]");
    if (prev) prev.addEventListener("click", function () { go(current - 1); restart(); });
    if (next) next.addEventListener("click", function () { go(current + 1); restart(); });

    go(0);
    if (slides.length > 1) restart();
  }

  // ---- Scroll ile görünme ----
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // ---- Proje filtresi (projeler sayfası) ----
  var filters = document.querySelectorAll(".filter");
  var cards = document.querySelectorAll(".pcard");
  filters.forEach(function (f) {
    f.addEventListener("click", function () {
      filters.forEach(function (x) { x.classList.remove("is-active"); });
      f.classList.add("is-active");
      var val = f.getAttribute("data-filter");
      cards.forEach(function (c) {
        c.hidden = !(val === "all" || c.getAttribute("data-status") === val);
      });
    });
  });

  // ---- Footer yılı ----
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
})();
