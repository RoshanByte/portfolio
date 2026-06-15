/* =====================================================================
   case.js: renders a full case study from projects.js based on
   ?p=slug, builds the image lightbox, and wires prev/next navigation.
   ===================================================================== */
(function () {
  const params = new URLSearchParams(location.search);
  const slug = params.get("p");
  const p = window.PortfolioData.bySlug(slug) || window.PROJECTS[0];
  const mount = document.getElementById("cs");
  const esc = (s) => (s == null ? "" : String(s));

  document.title = `${p.title} · Roshan Gupta`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && p.intro) metaDesc.setAttribute("content", `${p.title}: ${p.intro}`);

  const attr = (s) => (s == null ? "" : String(s).replace(/"/g, "&quot;"));
  const img = (src, alt, opts = {}) => {
    const { cls = "", eager = false, w, h } = opts;
    const load = eager ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';
    return `<img src="${src}" alt="${attr(alt)}" ${load} ${w ? `width="${w}"` : ""} ${h ? `height="${h}"` : ""} data-zoom class="${cls}">`;
  };

  const sectionsHTML = [];

  // Overview
  if (p.overview) sectionsHTML.push(`
    <div class="cs-sec"><div class="label">Overview</div><div class="body"><p>${esc(p.overview)}</p></div></div>`);

  // Challenge
  if (p.challenge) sectionsHTML.push(`
    <div class="cs-sec muted-body"><div class="label">Challenge</div><div class="body"><p>${esc(p.challenge)}</p></div></div>`);

  // Process (+ steps)
  if (p.process || (p.steps && p.steps.length)) {
    const steps = (p.steps || []).map((s, i) => `
      <figure class="cs-step">
        <div class="ph">${img(s.img, esc(s.label))}</div>
        <figcaption><span class="n">${String(i + 1).padStart(2, "0")}</span>${esc(s.label)}</figcaption>
      </figure>`).join("");
    sectionsHTML.push(`
      <div class="cs-sec"><div class="label">Process</div><div class="body">
        ${p.process ? `<p>${esc(p.process)}</p>` : ""}
        ${steps ? `<div class="cs-steps">${steps}</div>` : ""}
      </div></div>`);
  }

  // Exploration (+ gallery)
  if (p.exploration || (p.kind === "gallery" && p.gallery)) {
    const galAlt = p.title + (p.kind === "gallery" ? " sketchbook page" : " project image");
    const gal = (p.gallery || []).map(g => `<div class="g ${g.w === "wide" ? "wide" : ""}">${img(g.src, galAlt)}</div>`).join("");
    sectionsHTML.push(`
      <div class="cs-sec"><div class="label">${p.kind === "gallery" ? "Selected pages" : "Exploration"}</div><div class="body">
        ${p.exploration ? `<p>${esc(p.exploration)}</p>` : ""}
        ${gal ? `<div class="cs-gallery">${gal}</div>` : ""}
      </div></div>`);
  } else if (p.gallery && p.kind !== "gallery") {
    // case projects: gallery lives under exploration above only if exploration text exists; ensure gallery shows
    const gal = p.gallery.map(g => `<div class="g ${g.w === "wide" ? "wide" : ""}">${img(g.src, p.title + " project image")}</div>`).join("");
    sectionsHTML.push(`
      <div class="cs-sec"><div class="label">Exploration</div><div class="body"><div class="cs-gallery">${gal}</div></div></div>`);
  }

  // Final outcome
  if (p.outcome || (p.outcomeImages && p.outcomeImages.length)) {
    const finals = (p.outcomeImages || []).map(f => `<div class="f">${img(f.src, p.title + " final outcome")}</div>`).join("");
    sectionsHTML.push(`
      <div class="cs-sec"><div class="label">Final outcome</div><div class="body">
        ${p.outcome ? `<p>${esc(p.outcome)}</p>` : ""}
        ${finals ? `<div class="cs-finals">${finals}</div>` : ""}
      </div></div>`);
  }

  // Learnings
  if (p.learnings && p.learnings.length) {
    const items = p.learnings.map(l => `<div class="cs-learn"><span class="ln"></span><p>${esc(l)}</p></div>`).join("");
    sectionsHTML.push(`
      <div class="cs-sec"><div class="label">Key learnings</div><div class="body"><div class="cs-learnings">${items}</div></div></div>`);
  }

  const facts = [
    p.role && { k: "Role", v: esc(p.role) },
    p.timeframe && { k: "Context", v: esc(p.timeframe) },
    p.tools && { k: "Tools", v: p.tools.map(t => `<span class="chip">${esc(t)}</span>`).join("") }
  ].filter(Boolean).map(f => `<div class="cs-fact"><div class="k">${f.k}</div><div class="v">${f.v}</div></div>`).join("");

  const noteHTML = p.note ? `
    <div class="cs-note">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v4h1"/></svg>
      <p>${esc(p.note)}</p>
    </div>` : "";

  const prev = window.PortfolioData.prevOf(p.slug);
  const next = window.PortfolioData.nextOf(p.slug);

  mount.innerHTML = `
    <header class="cs-hero wrap">
      <div class="cs-meta-top">
        <span class="cs-badge">${esc(p.category)}</span>
        <span class="cs-origin">${esc(p.origin)} · ${esc(p.year)}</span>
      </div>
      <h1 class="cs-title">${esc(p.title)}</h1>
      <p class="cs-sub">${esc(p.subtitle)}</p>
      <div class="cs-cover">${img(p.cover, p.title + " cover", { eager: true, w: p.coverW, h: p.coverH })}</div>
      ${facts ? `<div class="cs-facts">${facts}</div>` : ""}
      ${noteHTML}
    </header>
    <div class="wrap">${sectionsHTML.join("")}</div>
    <nav class="cs-next" aria-label="More projects">
      <a class="prev" href="case-study.html?p=${prev.slug}"><div class="dir">← Previous</div><div class="t">${esc(prev.title)}</div></a>
      <a class="next" href="case-study.html?p=${next.slug}"><div class="dir">Next →</div><div class="t">${esc(next.title)}</div></a>
    </nav>`;

  // top-bar "next" link
  const topNext = document.getElementById("topNext");
  if (topNext) topNext.href = `case-study.html?p=${next.slug}`;

  // fade in (rAF is throttled in hidden iframes, so set directly + fallback)
  const page = document.querySelector(".cs-page");
  page.classList.add("ready");
  setTimeout(() => page.classList.add("ready"), 30);
  window.scrollTo(0, 0);

  // top bar scrolled state
  const top = document.querySelector(".cs-top");
  const onScroll = () => top.classList.toggle("scrolled", window.scrollY > 12);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- LIGHTBOX ---------- */
  const zoomables = Array.from(mount.querySelectorAll("[data-zoom]"));
  const lb = document.getElementById("lightbox");
  const lbImg = lb.querySelector("img");
  const lbCount = lb.querySelector(".lb-count");
  let idx = 0;

  function show(i) {
    idx = (i + zoomables.length) % zoomables.length;
    lbImg.src = zoomables[idx].src;
    lbCount.textContent = `${idx + 1} / ${zoomables.length}`;
  }
  function open(i) { show(i); lb.classList.add("open"); document.body.style.overflow = "hidden"; }
  function close() { lb.classList.remove("open"); document.body.style.overflow = ""; }

  zoomables.forEach((im, i) => im.addEventListener("click", () => open(i)));
  lb.querySelector(".lb-close").addEventListener("click", close);
  lb.querySelector(".lb-prev").addEventListener("click", (e) => { e.stopPropagation(); show(idx - 1); });
  lb.querySelector(".lb-next").addEventListener("click", (e) => { e.stopPropagation(); show(idx + 1); });
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(idx - 1);
    else if (e.key === "ArrowRight") show(idx + 1);
  });

  // reveal sections via the shared scroll scan
  mount.querySelectorAll(".cs-sec").forEach(el => el.classList.add("reveal"));
  if (window.RGReveal) window.RGReveal();
})();
