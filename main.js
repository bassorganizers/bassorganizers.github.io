/* =========================================================
   BASS 2026 — interactions & animations (v2)
   ========================================================= */
(function () {
  "use strict";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Nav: scrolled state + mobile toggle ---------- */
  var nav = document.getElementById("nav");
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");

  function onScrollNav() {
    if (nav) nav.classList.toggle("is-scrolled", window.scrollY > 40 || nav.classList.contains("nav--solid"));
  }
  onScrollNav();

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var open = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navLinks.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Scroll progress bar ---------- */
  var progressBar = document.getElementById("progressBar");
  function onScrollProgress() {
    if (!progressBar) return;
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
    progressBar.style.width = pct + "%";
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll("[data-reveal]");
  reveals.forEach(function (el) {
    var d = el.getAttribute("data-reveal-delay");
    if (d) el.style.setProperty("--reveal-delay", d + "ms");
  });
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { revealObs.observe(el); });
  }

  /* ---------- Animated counters ---------- */
  var counters = document.querySelectorAll("[data-count]");
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduceMotion) { el.textContent = prefix + target + suffix; return; }
    var dur = 1300, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.round(eased * target) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    var countObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { animateCount(entry.target); countObs.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { countObs.observe(el); });
  } else {
    counters.forEach(animateCount);
  }

  /* ---------- Scrollspy ---------- */
  var spyLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__link[href^="#"]'));
  var spyTargets = spyLinks
    .map(function (l) { var id = l.getAttribute("href").slice(1); var t = document.getElementById(id); return t ? { link: l, el: t } : null; })
    .filter(Boolean);
  if (spyTargets.length && "IntersectionObserver" in window) {
    var spyObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          spyTargets.forEach(function (t) { t.link.classList.toggle("is-active", t.el === entry.target); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    spyTargets.forEach(function (t) { spyObs.observe(t.el); });
  }

  /* ---------- Hero title: per-character reveal ---------- */
  var heroTitle = document.getElementById("heroTitle");
  if (heroTitle) {
    var text = heroTitle.textContent;
    heroTitle.textContent = "";
    text.split("").forEach(function (ch, i) {
      var span = document.createElement("span");
      span.className = "char";
      span.textContent = ch;
      if (!reduceMotion) {
        span.style.opacity = "0";
        span.style.transform = "translateY(36px) rotate(4deg)";
        span.style.transition = "opacity 0.75s cubic-bezier(0.22,1,0.36,1) " + (260 + i * 85) + "ms, transform 0.75s cubic-bezier(0.22,1,0.36,1) " + (260 + i * 85) + "ms";
      }
      heroTitle.appendChild(span);
    });
    if (!reduceMotion) {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          heroTitle.querySelectorAll(".char").forEach(function (c) {
            c.style.opacity = "1";
            c.style.transform = "none";
          });
        });
      });
    }
  }

  /* ---------- Countdown ---------- */
  var countdown = document.querySelector(".countdown");
  if (countdown) {
    var deadline = new Date(countdown.getAttribute("data-deadline") || "2026-10-03T09:00:00-04:00").getTime();
    var cells = {
      days: countdown.querySelector('[data-cd="days"]'),
      hours: countdown.querySelector('[data-cd="hours"]'),
      mins: countdown.querySelector('[data-cd="mins"]'),
      secs: countdown.querySelector('[data-cd="secs"]')
    };
    var untilEl = countdown.querySelector(".countdown__until");
    function pad(n, w) { n = String(n); while (n.length < w) n = "0" + n; return n; }
    function tickCd() {
      var diff = deadline - Date.now();
      if (diff <= 0) {
        if (cells.days) cells.days.textContent = "0";
        if (cells.hours) cells.hours.textContent = "00";
        if (cells.mins) cells.mins.textContent = "00";
        if (cells.secs) cells.secs.textContent = "00";
        if (untilEl) untilEl.textContent = "it's conference day";
        return;
      }
      var s = Math.floor(diff / 1000);
      var d = Math.floor(s / 86400); s -= d * 86400;
      var h = Math.floor(s / 3600); s -= h * 3600;
      var m = Math.floor(s / 60); s -= m * 60;
      if (cells.days) cells.days.textContent = String(d);
      if (cells.hours) cells.hours.textContent = pad(h, 2);
      if (cells.mins) cells.mins.textContent = pad(m, 2);
      if (cells.secs) cells.secs.textContent = pad(s, 2);
      setTimeout(tickCd, 1000);
    }
    tickCd();
  }

  /* ---------- Ticker: duplicate content for a seamless loop ---------- */
  var tickerTrack = document.getElementById("tickerTrack");
  if (tickerTrack) {
    var seq = tickerTrack.querySelector(".ticker__seq");
    if (seq) {
      // Track animates -50%, so it must contain exactly 2 identical halves.
      tickerTrack.appendChild(seq.cloneNode(true));
    }
  }

  /* ---------- Parallax (hero photo) ---------- */
  var layers = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
  var pointerX = 0;
  if (layers.length && !reduceMotion) {
    window.addEventListener("mousemove", function (e) {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      updateParallax();
    }, { passive: true });
  }
  function updateParallax() {
    if (reduceMotion) return;
    var sy = window.scrollY;
    layers.forEach(function (layer) {
      var depth = parseFloat(layer.getAttribute("data-parallax")) || 0.2;
      var ty = sy * depth;
      var tx = pointerX * depth * 26;
      layer.style.transform = "translate3d(" + tx.toFixed(1) + "px, " + ty.toFixed(1) + "px, 0)";
    });
  }

  /* ---------- Ledger card: subtle 3D tilt ---------- */
  var ledger = document.getElementById("ledger");
  if (ledger && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    ledger.addEventListener("mousemove", function (e) {
      var r = ledger.getBoundingClientRect();
      var rx = ((e.clientY - r.top) / r.height - 0.5) * -3.5;
      var ry = ((e.clientX - r.left) / r.width - 0.5) * 3.5;
      ledger.style.transform = "perspective(900px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
    });
    ledger.addEventListener("mouseleave", function () {
      ledger.style.transition = "transform 0.5s cubic-bezier(0.22,1,0.36,1)";
      ledger.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
      setTimeout(function () { ledger.style.transition = ""; }, 500);
    });
  }

  /* ---------- Falling autumn leaves (canvas, ambient) ---------- */
  var canvas = document.getElementById("leaves");
  if (canvas && !reduceMotion) {
    var ctx = canvas.getContext("2d");
    var hero = canvas.closest(".hero");
    var leaves = [];
    var colors = ["#9e332a", "#b8502f", "#d99a25", "#c47222", "#8c3b1e"];
    var running = true;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);

    function sizeCanvas() {
      var r = hero.getBoundingClientRect();
      canvas.width = r.width * dpr;
      canvas.height = r.height * dpr;
      canvas.style.width = r.width + "px";
      canvas.style.height = r.height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function makeLeaf(initial) {
      var w = hero.clientWidth, h = hero.clientHeight;
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : -18,
        size: 6 + Math.random() * 9,
        speedY: 0.35 + Math.random() * 0.8,
        drift: (Math.random() - 0.5) * 0.7,
        swayAmp: 10 + Math.random() * 22,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.007 + Math.random() * 0.012,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.025,
        color: colors[(Math.random() * colors.length) | 0],
        opacity: 0.3 + Math.random() * 0.3
      };
    }

    function initLeaves() {
      var count = Math.min(20, Math.round(hero.clientWidth / 70));
      leaves = [];
      for (var i = 0; i < count; i++) leaves.push(makeLeaf(true));
    }

    function drawLeaf(l) {
      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate(l.rot);
      ctx.globalAlpha = l.opacity;
      ctx.fillStyle = l.color;
      ctx.beginPath();
      var s = l.size;
      ctx.moveTo(0, -s * 0.5);
      ctx.bezierCurveTo(s * 0.55, -s * 0.4, s * 0.55, s * 0.35, 0, s * 0.6);
      ctx.bezierCurveTo(-s * 0.55, s * 0.35, -s * 0.55, -s * 0.4, 0, -s * 0.5);
      ctx.fill();
      ctx.restore();
    }

    function tick() {
      if (!running) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      var h = hero.clientHeight;
      for (var i = 0; i < leaves.length; i++) {
        var l = leaves[i];
        l.swayPhase += l.swaySpeed;
        l.y += l.speedY;
        l.x += l.drift + Math.sin(l.swayPhase) * l.swayAmp * 0.018;
        l.rot += l.rotSpeed;
        if (l.y > h + 22) { leaves[i] = makeLeaf(false); }
        drawLeaf(l);
      }
      requestAnimationFrame(tick);
    }

    sizeCanvas();
    initLeaves();
    tick();

    var resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { sizeCanvas(); initLeaves(); }, 200);
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          var wasRunning = running;
          running = e.isIntersecting && !document.hidden;
          if (running && !wasRunning) tick();
        });
      }, { threshold: 0 }).observe(hero);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { running = false; }
      else { running = true; tick(); }
    });
  }

  /* ---------- Unified scroll handler ---------- */
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        onScrollNav();
        onScrollProgress();
        updateParallax();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  onScrollProgress();
  updateParallax();
})();
