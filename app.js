/* =====================================================================
   app.js — shared across home + case study.
   Theme, accent, motion (persisted in localStorage so they survive
   navigation between pages), nav behaviour, scroll reveals, copy.
   ===================================================================== */
(function () {
  const ACCENTS = {
    lime:  { accent: "71 99% 73%",  a2: "75 74% 62%",  on: "225 25% 9%"  },
    blue:  { accent: "212 92% 62%", a2: "213 78% 55%", on: "0 0% 100%"   },
    coral: { accent: "16 92% 62%",  a2: "20 90% 55%",  on: "30 30% 8%"   },
    pink:  { accent: "318 78% 66%", a2: "312 70% 58%", on: "0 0% 100%"   }
  };
  const LS = { theme: "rg-theme", accent: "rg-accent", motion: "rg-motion" };

  const root = document.documentElement;

  function applyTheme(t) {
    root.setAttribute("data-theme", t === "light" ? "light" : "dark");
    localStorage.setItem(LS.theme, t);
    updateThemeBtn();
  }
  function applyAccent(name) {
    const a = ACCENTS[name] || ACCENTS.lime;
    root.style.setProperty("--accent", `hsl(${a.accent})`);
    root.style.setProperty("--accent-2", `hsl(${a.a2})`);
    root.style.setProperty("--on-accent", `hsl(${a.on})`);
    localStorage.setItem(LS.accent, name);
  }
  function applyMotion(on) {
    document.body.classList.toggle("no-motion", !on);
    localStorage.setItem(LS.motion, on ? "1" : "0");
  }

  function getTheme() { return localStorage.getItem(LS.theme) || root.getAttribute("data-theme") || "dark"; }
  function getAccent() { return localStorage.getItem(LS.accent) || "lime"; }
  function getMotion() { return localStorage.getItem(LS.motion) !== "0"; }

  // apply persisted prefs ASAP
  applyTheme(getTheme());
  applyAccent(getAccent());
  // motion needs body; defer until DOM ready
  function updateThemeBtn() {
    document.querySelectorAll("[data-theme-toggle]").forEach(btn => {
      const dark = root.getAttribute("data-theme") === "dark";
      btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
      btn.querySelector(".sun") && (btn.querySelector(".sun").style.display = dark ? "none" : "block");
      btn.querySelector(".moon") && (btn.querySelector(".moon").style.display = dark ? "block" : "none");
    });
  }

  function init() {
    applyMotion(getMotion());
    updateThemeBtn();

    // theme toggle
    document.querySelectorAll("[data-theme-toggle]").forEach(btn => {
      btn.addEventListener("click", () => {
        applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
      });
    });

    // nav scrolled state
    const nav = document.querySelector(".nav");
    if (nav) {
      const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 12);
      onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    }

    // mobile full-screen menu
    const sheet = document.querySelector(".sheet");
    const menuBtn = document.querySelector(".menu-btn");
    if (sheet && menuBtn) {
      const closeEls = sheet.querySelectorAll(".sheet-close, .sheet-links a");
      const setOpen = (open) => {
        sheet.classList.toggle("open", open);
        menuBtn.classList.toggle("is-open", open);
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
        menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        sheet.setAttribute("aria-hidden", open ? "false" : "true");
        document.body.style.overflow = open ? "hidden" : "";
      };
      menuBtn.addEventListener("click", () => setOpen(!sheet.classList.contains("open")));
      closeEls.forEach(el => el.addEventListener("click", () => setOpen(false)));
      document.addEventListener("keydown", (e) => { if (e.key === "Escape" && sheet.classList.contains("open")) setOpen(false); });
    }

    // copy email
    document.querySelectorAll("[data-copy]").forEach(btn => {
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(btn.getAttribute("data-copy"));
          const t = btn.textContent; btn.textContent = "copied"; setTimeout(() => btn.textContent = t, 1300);
        } catch (e) {}
      });
    });

    // scroll reveals — manual scan (IntersectionObserver is unreliable in
    // sandboxed preview iframes, so we use rect checks on scroll/resize)
    function revealScan() {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      document.querySelectorAll(".reveal:not(.in)").forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.92 && r.bottom > 0) el.classList.add("in");
      });
      const hero = document.querySelector(".hero");
      if (hero) hero.classList.add("in");
    }
    window.RGReveal = revealScan;
    revealScan();
    requestAnimationFrame(revealScan);
    window.addEventListener("scroll", revealScan, { passive: true });
    window.addEventListener("resize", revealScan, { passive: true });
    window.addEventListener("load", revealScan);
    // safety: never leave content hidden
    setTimeout(() => document.querySelectorAll(".reveal").forEach(el => el.classList.add("in")), 1600);
  }

  // expose theme/accent/motion controls for other scripts
  window.RGApp = { applyTheme, applyAccent, applyMotion, getTheme, getAccent, getMotion, ACCENTS };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
