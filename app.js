/* app.js — Audiology Fulfillment */
(function () {
  "use strict";

  /* ============================
     THEME TOGGLE
     ============================ */
  var toggle = document.querySelector("[data-theme-toggle]");
  var root = document.documentElement;
  var theme = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";

  /* Default to dark as per the brand direction */
  theme = "dark";
  root.setAttribute("data-theme", theme);

  if (toggle) {
    toggle.addEventListener("click", function () {
      theme = theme === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", theme);
      toggle.setAttribute(
        "aria-label",
        "Switch to " + (theme === "dark" ? "light" : "dark") + " mode"
      );
    });
  }

  /* ============================
     HEADER SCROLL STATE
     ============================ */
  var header = document.getElementById("header");
  var lastScroll = 0;

  function onScroll() {
    var scrollY = window.scrollY;
    if (scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
    lastScroll = scrollY;
  }

  window.addEventListener("scroll", onScroll, { passive: true });

  /* ============================
     MOBILE MENU
     ============================ */
  var menuToggle = document.querySelector(".mobile-menu-toggle");
  var mobileNav = document.querySelector(".nav-mobile");

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      var isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      mobileNav.classList.toggle("open");
      mobileNav.setAttribute("aria-hidden", String(isOpen));
    });

    /* Close mobile nav on link click */
    var mobileLinks = mobileNav.querySelectorAll("a");
    mobileLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileNav.classList.remove("open");
        mobileNav.setAttribute("aria-hidden", "true");
      });
    });
  }

  /* ============================
     SMOOTH SCROLL FOR NAV
     ============================ */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var targetId = this.getAttribute("href");
      if (targetId === "#") return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  /* ============================
     CONTACT FORM
     ============================ */
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      /* Show success state */
      var formEl = this;
      formEl.innerHTML =
        '<div class="form-success">' +
        '<div class="form-success-icon">' +
        '<svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="var(--color-success)" stroke-width="2">' +
        '<circle cx="24" cy="24" r="20"/>' +
        '<path d="M15 24l6 6 12-12"/>' +
        "</svg>" +
        "</div>" +
        "<h3>Message Sent</h3>" +
        "<p>Thank you for reaching out. We'll be in touch within 24 hours.</p>" +
        "</div>";
    });
  }

  /* ============================
     INTERSECTION OBSERVER FALLBACK
     for browsers without scroll-driven animations
     ============================ */
  if (!CSS.supports("animation-timeline", "scroll()")) {
    var fadeEls = document.querySelectorAll(".fade-in");
    if (fadeEls.length > 0 && "IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.style.opacity = "1";
              entry.target.style.transition =
                "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
      );

      fadeEls.forEach(function (el) {
        el.style.opacity = "0";
        observer.observe(el);
      });
    }
  }
})();
