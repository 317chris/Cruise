(function () {
  "use strict";

  var navToggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-site-nav]");
  var yearNodes = document.querySelectorAll("[data-year]");
  var countdown = document.querySelector("[data-countdown]");

  yearNodes.forEach(function (node) {
    node.textContent = String(new Date().getFullYear());
  });

  function scrollToCurrentHash() {
    var id = window.location.hash ? window.location.hash.slice(1) : "";
    var target = id ? document.getElementById(id) : null;
    if (!target) return;
    target.scrollIntoView();
  }

  window.addEventListener("hashchange", scrollToCurrentHash);
  window.addEventListener("load", scrollToCurrentHash);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(scrollToCurrentHash);
  }

  function setNavOpen(isOpen) {
    if (!navToggle || !nav) return;
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    nav.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("nav-open", isOpen);
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      setNavOpen(navToggle.getAttribute("aria-expanded") !== "true");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setNavOpen(false);
    });

    window.addEventListener("resize", function () {
      if (window.matchMedia("(min-width: 960px)").matches) setNavOpen(false);
    });
  }

  document.querySelectorAll("[data-youtube-id]").forEach(function (button) {
    button.addEventListener("click", function () {
      var id = button.getAttribute("data-youtube-id");
      var title = button.getAttribute("data-youtube-title") || "YouTube video";
      var frame = button.closest(".video-frame");
      if (!id || !frame) return;

      var iframe = document.createElement("iframe");
      iframe.src =
        "https://www.youtube-nocookie.com/embed/" +
        encodeURIComponent(id) +
        "?autoplay=1";
      iframe.title = title;
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      frame.replaceChildren(iframe);
    });
  });

  if (countdown) {
    var target = new Date(countdown.getAttribute("data-countdown"));
    var units = {
      days: countdown.querySelector("[data-unit='days']"),
      hours: countdown.querySelector("[data-unit='hours']"),
      minutes: countdown.querySelector("[data-unit='minutes']"),
      seconds: countdown.querySelector("[data-unit='seconds']"),
    };
    var status = countdown.querySelector("[data-countdown-status]");

    function pad(value) {
      return String(value).padStart(2, "0");
    }

    function renderCountdown() {
      var now = new Date();
      var remaining = target.getTime() - now.getTime();

      if (Number.isNaN(target.getTime())) return;

      if (remaining <= 0) {
        countdown.classList.add("is-complete");
        if (status) {
          status.textContent = "This March 2027 sailing is underway or complete. Bon voyage.";
        }
        Object.keys(units).forEach(function (key) {
          if (units[key]) units[key].textContent = "00";
        });
        return;
      }

      var totalSeconds = Math.floor(remaining / 1000);
      var days = Math.floor(totalSeconds / 86400);
      var hours = Math.floor((totalSeconds % 86400) / 3600);
      var minutes = Math.floor((totalSeconds % 3600) / 60);
      var seconds = totalSeconds % 60;

      if (units.days) units.days.textContent = String(days);
      if (units.hours) units.hours.textContent = pad(hours);
      if (units.minutes) units.minutes.textContent = pad(minutes);
      if (units.seconds) units.seconds.textContent = pad(seconds);
    }

    renderCountdown();
    window.setInterval(renderCountdown, 1000);
  }
})();
