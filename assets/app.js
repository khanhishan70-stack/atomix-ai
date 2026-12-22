/* ATOMIX AI download site " small, dependency-free enhancement layer.
   The page works without this file; everything here is progressive. */
(function () {
  "use strict";

  /* "" Mobile nav """"""""""""""""""""""""""""""""""""""""""""""""""""""" */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    links.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && links.classList.contains("open")) {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* "" Copy buttons """"""""""""""""""""""""""""""""""""""""""""""""""""" */
  function legacyCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  document.querySelectorAll("[data-copy]").forEach(function (button) {
    button.addEventListener("click", function () {
      var target = document.getElementById(button.getAttribute("data-copy"));
      if (!target) return;
      var text = target.textContent.trim();
      var done = function (ok) {
        var original = button.getAttribute("data-label") || button.textContent;
        button.setAttribute("data-label", original);
        button.textContent = ok ? "Copied" : "Select it";
        button.classList.toggle("done", ok);
        window.setTimeout(function () {
          button.textContent = original;
          button.classList.remove("done");
        }, 1600);
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(legacyCopy(text)); });
      } else {
        done(legacyCopy(text));
      }
    });
  });

  /* "" OS-aware download label """""""""""""""""""""""""""""""""""""""""" */
  var platform = (navigator.userAgentData && navigator.userAgentData.platform) ||
                 navigator.platform || navigator.userAgent || "";
  var osName = "your system";
  if (/win/i.test(platform)) osName = "Windows";
  else if (/mac/i.test(platform)) osName = "macOS";
  else if (/linux|ubuntu|fedora/i.test(platform)) osName = "Linux";

  document.querySelectorAll("[data-download-label]").forEach(function (link) {
    if (osName === "your system") return;
    var text = link.textContent.trim();
    /* Only decorate the plain calls to action, never the icon buttons. */
    if (text.toLowerCase().indexOf("download") === 0 || text.toLowerCase().indexOf("go to download") === 0) {
      link.setAttribute("aria-label", text + " for " + osName);
    }
  });

  var label = document.getElementById("download-label");
  if (label && osName !== "your system") {
    label.textContent = "Download for " + osName;
  }

  /* "" Release metadata (size / date / checksum) """""""""""""""""""""""" */
  function bytes(n) {
    if (!n || n < 0) return "";
    var units = ["B", "KB", "MB", "GB"];
    var i = 0;
    while (n >= 1024 && i < units.length - 1) { n = n / 1024; i += 1; }
    return (i === 0 ? n : n.toFixed(1)) + " " + units[i];
  }

  function prettyDate(value) {
    var date = new Date(value);
    if (isNaN(date.getTime())) return "";
    try {
      return date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
    } catch (err) {
      return date.toISOString().slice(0, 10);
    }
  }

  var sizeEl = document.getElementById("release-size");
  var dateEl = document.getElementById("release-date");
  var shaEl = document.getElementById("release-sha");
  var verEl = document.getElementById("release-version");
  var verSideEl = document.getElementById("release-version-side");
  var meta = document.getElementById("release-meta");

  function showMissing() {
    if (sizeEl) sizeEl.textContent = "built on release";
    if (dateEl) dateEl.textContent = "see README";
    if (verEl) verEl.textContent = "version unavailable";
    if (verSideEl) verSideEl.textContent = "v--";
    if (shaEl) shaEl.textContent = "The checksum appears here once website/download/release.json exists.";
    if (meta) meta.setAttribute("data-state", "missing");
  }

  if (sizeEl || dateEl || shaEl) {
    /* file:// cannot fetch a sibling JSON in most browsers " fail quietly. */
    if (location.protocol === "file:") {
      showMissing();
    } else {
      fetch("download/release.json", { cache: "no-cache" })
        .then(function (response) {
          if (!response.ok) throw new Error("no release.json");
          return response.json();
        })
        .then(function (data) {
          var ver = data.version ? String(data.version) : "";
          if (verEl) verEl.textContent = ver ? ("v" + ver) : "version unknown";
          if (verSideEl) verSideEl.textContent = ver ? ("v" + ver) : "v--";
          var latestEl = document.getElementById("latest-version");
          if (latestEl) latestEl.textContent = ver ? ("v" + ver) : "version unknown";
          if (sizeEl) sizeEl.textContent = data.size_human || bytes(data.size_bytes) || "unknown size";
          if (dateEl) dateEl.textContent = prettyDate(data.built_at) || "unknown date";
          if (shaEl) {
            shaEl.textContent = data.sha256
              ? "SHA-256: " + data.sha256
              : "Not recorded in release.json.";
          }
          if (meta) meta.setAttribute("data-state", "ready");
        })
        .catch(showMissing);
    }
  }

  /* "" Year """"""""""""""""""""""""""""""""""""""""""""""""""""""""""""" */
  /* -- Year ------------------------------------------------------------ */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* -- Intro splash ----------------------------------------------------- */
  var intro = document.getElementById("intro");
  var introSkip = document.getElementById("intro-skip");
  var introBar = document.getElementById("intro-bar-fill");
  var introStatus = document.getElementById("intro-status");
  if (intro) {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var steps = [
      "Initializing systems...",
      "Loading ATOMIX core...",
      "Preparing your AI...",
      "Ready."
    ];
    var progress = 0;
    var stepIndex = 0;
    var done = false;

    function setProgress(v) {
      progress = Math.max(progress, v);
      if (introBar) introBar.style.width = progress + "%";
    }
    function setStatus(t) {
      if (introStatus) introStatus.textContent = t;
    }
    function finishIntro() {
      if (done) return;
      done = true;
      setProgress(100);
      setStatus("Ready.");
      intro.classList.add("hide");
      window.setTimeout(function () {
        if (intro && intro.parentNode) intro.parentNode.removeChild(intro);
      }, 800);
    }

    if (reduce) {
      setProgress(100);
      setStatus("Ready.");
      window.setTimeout(finishIntro, 1500);
    } else {
      setProgress(8);
      var timer = window.setInterval(function () {
        stepIndex += 1;
        if (stepIndex < steps.length) {
          setStatus(steps[stepIndex]);
          setProgress(18 + stepIndex * 26);
        }
        if (stepIndex >= steps.length - 1) {
          window.clearInterval(timer);
          window.setTimeout(finishIntro, 1200);
        }
      }, 850);
    }

    if (introSkip) introSkip.addEventListener("click", finishIntro);
    intro.addEventListener("click", function (e) {
      if (e.target === intro || (e.target && e.target.classList && e.target.classList.contains("intro-inner"))) {
        finishIntro();
      }
    });
    document.addEventListener("keydown", function (e) {
      if (!done && (e.key === "Escape" || e.key === "Enter" || e.key === " ")) {
        finishIntro();
      }
    });
    window.setTimeout(finishIntro, 4200);
  }
})();

