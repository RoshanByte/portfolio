/* =====================================================================
   home.js — builds the Selected Work index from projects.js and wires
   the cursor-following cover reveal (the signature hover interaction).
   ===================================================================== */
(function () {
  const list = document.getElementById("workIndex");
  if (!list || !window.PROJECTS) return;

  const n2 = (i) => String(i + 1).padStart(2, "0");

  list.innerHTML = window.PROJECTS.map((p, i) => `
    <a class="work-row reveal" href="case-study.html?p=${p.slug}" data-cover="${p.cover}">
      <span class="work-num">${n2(i)}</span>
      <span class="work-main">
        <span class="work-title">${p.title}</span>
      </span>
      <span class="work-cat">${p.category}</span>
      <span class="work-year">${p.year}</span>
      <span class="work-arrow" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 17 17 7M9 7h8v8"/></svg>
      </span>
      <span class="work-thumb"><img src="${p.cover}" alt="${p.title} cover" loading="lazy"></span>
    </a>
  `).join("");

  // (Hover preview removed by request — each row keeps its own accent-wash hover state.)

  // reveal the freshly-built rows via the shared scroll scan
  if (window.RGReveal) window.RGReveal();
})();
