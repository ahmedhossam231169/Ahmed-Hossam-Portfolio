/* ============================================================
   Ahmed Hossam — Portfolio interactions
   No dependencies. Everything here is progressive enhancement:
   the page is fully readable with JS disabled.
   ============================================================ */
(function () {
  "use strict";

  var root = document.documentElement;
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // reveal animations only apply once JS is confirmed running —
  // without this, [data-reveal] content would stay hidden for no-JS visitors
  root.classList.add("js");

  /* ---------- Theme toggle (persisted, respects prefers-color-scheme) ---------- */
  var toggle = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    root.dataset.theme = theme;
    localStorage.setItem("theme", theme);
    toggle.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
  }

  toggle.addEventListener("click", function () {
    applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });

  // follow OS changes only while the user hasn't picked a theme themselves
  window.matchMedia("(prefers-color-scheme: light)").addEventListener("change", function (e) {
    if (!localStorage.getItem("theme")) {
      root.dataset.theme = e.matches ? "light" : "dark";
    }
  });

  /* ---------- Navbar: blur background after scrolling ---------- */
  var nav = document.getElementById("nav");

  function onScroll() {
    nav.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var burger = document.getElementById("nav-burger");
  var links = document.getElementById("nav-links");

  burger.addEventListener("click", function () {
    var open = links.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  // close the panel when a link is chosen
  links.addEventListener("click", function (e) {
    if (e.target.closest("a")) {
      links.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- Active-section highlighting ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav__link"));
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);
  // the hero counts too: when it's in the zone, no nav link is active
  var hero = document.getElementById("top");
  if (hero) sections.push(hero);

  var sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle(
            "is-active",
            link.getAttribute("href") === "#" + entry.target.id
          );
        });
      });
    },
    // fire when a section crosses the upper-middle of the viewport
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach(function (section) { sectionObserver.observe(section); });

  /* ---------- Scroll-triggered reveals ---------- */
  var revealables = document.querySelectorAll("[data-reveal]");

  if (prefersReducedMotion) {
    revealables.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target); // reveal once, don't re-hide
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealables.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Subtle 3D tilt on project cards (fine pointers only) ---------- */
  var canTilt =
    !prefersReducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (canTilt) {
    document.querySelectorAll(".card-tilt").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var rect = card.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width - 0.5;  // -0.5 … 0.5
        var y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform =
          "perspective(900px) rotateX(" + (-y * 3).toFixed(2) + "deg)" +
          " rotateY(" + (x * 3).toFixed(2) + "deg) translateY(-4px)";
      });
      card.addEventListener("mouseleave", function () {
        card.style.transform = "";
      });
    });
  }

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Easter egg for the curious ---------- */
  console.log(
    "%c hey, you opened DevTools 👀 " +
      "%c\n\nI like people who look under the hood." +
      "\nLet's talk → ah7428839@gmail.com",
    "background:#fbbf24;color:#1c1300;font-weight:bold;padding:4px 8px;border-radius:4px",
    "color:inherit"
  );
})();
