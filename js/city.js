/* =========================================================
   PROJECT CITY — isometric, explorable map of the work (desktop)
   Districts: Architecture (built), Product Design + Research (under
   construction), CE2T plaza (philosophy) and the contact tower.
   ========================================================= */
(() => {
  const host = document.getElementById("city");
  if (!host || typeof CATEGORIES === "undefined") return;

  const R = "#e0213b", G = "#12a866", INK = "#161a18", MUTE = "#5c655f";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const COS = 0.866;
  const iso = (x, y, z = 0) => [(x - y) * COS, (x + y) * 0.5 - z];
  const P = (a) => `${a[0].toFixed(1)},${a[1].toFixed(1)}`;

  /* an isometric box: top + two visible sides */
  const box = (x, y, w, d, z0, h, f = {}) => {
    const t = [iso(x, y, z0 + h), iso(x + w, y, z0 + h), iso(x + w, y + d, z0 + h), iso(x, y + d, z0 + h)];
    const b = [iso(x + w, y, z0), iso(x + w, y + d, z0), iso(x, y + d, z0)];
    const s = f.stroke || R, sw = f.sw || 1;
    return `<polygon points="${P(b[0])} ${P(b[1])} ${P(t[2])} ${P(t[1])}" fill="${f.r || "#efe9e6"}" stroke="${s}" stroke-width="${sw}"/>
      <polygon points="${P(b[2])} ${P(b[1])} ${P(t[2])} ${P(t[3])}" fill="${f.l || "#f8f5f3"}" stroke="${s}" stroke-width="${sw}"/>
      <polygon points="${t.map(P).join(" ")}" fill="${f.t || "#ffffff"}" stroke="${s}" stroke-width="${sw}"/>`;
  };
  /* floor lines on the two visible faces */
  const floors = (x, y, w, d, z0, h, step, col = R) => {
    let o = "";
    for (let z = z0 + step; z < z0 + h - 1; z += step) o += `<polyline points="${P(iso(x, y + d, z))} ${P(iso(x + w, y + d, z))} ${P(iso(x + w, y, z))}" fill="none" stroke="${col}" stroke-opacity=".35"/>`;
    return o;
  };
  const plate = (cx, cy, w, d, cls, dashed) => {
    const x = cx - w / 2, y = cy - d / 2;
    const pts = [iso(x, y), iso(x + w, y), iso(x + w, y + d), iso(x, y + d)].map(P).join(" ");
    return `<polygon class="${cls}" points="${pts}" ${dashed ? 'stroke-dasharray="6 6"' : ""}/>`;
  };
  const label = (cx, cy, text, sub) => {
    const [sx, sy] = iso(cx, cy);
    return `<g class="c-label" transform="translate(${sx.toFixed(1)},${(sy + 4).toFixed(1)})">
      <text class="c-lt" text-anchor="middle">${esc(text)}</text>${sub ? `<text class="c-ls" y="16" text-anchor="middle">${esc(sub)}</text>` : ""}</g>`;
  };

  /* ---------- project buildings (Architecture district) ---------- */
  const arch = CATEGORIES.find((c) => c.id === "archi");
  const DX = -250, DY = 30;                       /* Architecture district centre */
  const slots = [[-55, -55], [55, -55], [-55, 55], [55, 55]];
  const shapes = {
    "strata-shoal": (x, y) => [0, 1, 2, 3].map((i) => box(x - 30 + i * 5, y - 30 + i * 5, 60 - i * 10, 60 - i * 10, i * 14, 14, { t: i === 3 ? "#ffe3e7" : "#fff" })).join(""),
    marsception: (x, y) => box(x - 32, y - 32, 64, 64, 0, 10, { t: "#fff4f0" }) + box(x - 22, y - 22, 44, 44, 10, 14, { t: "#ffe6de" }) + box(x - 13, y - 13, 26, 26, 24, 12, { t: "#ffd2c4" })
      + (() => { const [sx, sy] = iso(x, y, 36); return `<ellipse cx="${sx}" cy="${sy}" rx="20" ry="11" fill="#ffb199" stroke="${R}"/>`; })(),
    "frame-adventure": (x, y) => box(x - 22, y - 22, 44, 44, 0, 40, { t: "#ffffff", l: "#f4fbf7", r: "#e5f4ec" })
      + box(x - 32, y - 32, 64, 64, 40, 6, { t: "rgba(255,255,255,.6)", l: "rgba(255,255,255,.2)", r: "rgba(255,255,255,.2)", sw: 2 })
      + [[-32, -32], [26, -32], [-32, 26], [26, 26]].map(([a, b]) => box(x + a, y + b, 6, 6, 0, 40, { t: "#fff", l: "#fff", r: "#f1ecea", sw: 1.2 })).join(""),
    forge: (x, y) => box(x - 30, y - 30, 60, 60, 0, 16, { t: "#fff" }) + box(x - 22, y - 22, 44, 44, 16, 92, { t: "#f6d6c4", l: "#e9b190", r: "#c9774b", stroke: "#9b4a08" }) + floors(x - 22, y - 22, 44, 44, 16, 92, 12, "#fff"),
  };
  const buildings = (arch ? arch.projects : []).map((p, i) => {
    const [ox, oy] = slots[i % 4];
    const x = DX + ox, y = DY + oy;
    const draw = (shapes[p.id] || ((a, b) => box(a - 28, b - 28, 56, 56, 0, 48) + floors(a - 28, b - 28, 56, 56, 0, 48, 12)))(x, y);
    return { p, x, y, svg: `<a class="c-bld" href="project.html?c=archi&amp;p=${esc(p.id)}" data-pid="${esc(p.id)}" aria-label="${esc(p.title)}"><g class="c-lift">${draw}</g></a>` };
  });

  /* ---------- the rest of the city ---------- */
  const plaza = (() => {
    const [sx, sy] = iso(0, 0);
    return `<a class="c-bld c-plaza" href="#philosophy" data-go="1" aria-label="CE2T plaza: philosophy and workflow"><g class="c-lift">
      <ellipse cx="${sx}" cy="${sy}" rx="96" ry="52" fill="#f2fbf6" stroke="${G}" stroke-width="1.5"/>
      <ellipse cx="${sx}" cy="${sy}" rx="70" ry="38" fill="none" stroke="${G}" stroke-dasharray="3 5" class="c-spin"/>
      <g class="c-float">
        <circle cx="${sx}" cy="${sy - 62}" r="20" fill="rgba(18,168,102,.08)" stroke="${G}"/>
        <circle cx="${sx - 13}" cy="${sy - 42}" r="20" fill="rgba(18,168,102,.08)" stroke="${G}"/>
        <circle cx="${sx + 13}" cy="${sy - 42}" r="20" fill="rgba(18,168,102,.08)" stroke="${G}"/>
        <circle cx="${sx}" cy="${sy - 49}" r="6" fill="${R}"/>
      </g></g></a>`;
  })();

  const crane = (x, y) => {
    const [a, b] = iso(x, y), [c, d] = iso(x, y, 120);
    return `<g class="c-crane"><line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${INK}" stroke-width="2"/>
      <g class="c-jib" style="transform-origin:${c}px ${d}px"><line x1="${c - 30}" y1="${d}" x2="${c + 70}" y2="${d}" stroke="${INK}" stroke-width="2"/>
      <line x1="${c + 55}" y1="${d}" x2="${c + 55}" y2="${d + 40}" stroke="${INK}"/><rect x="${c + 49}" y="${d + 40}" width="12" height="8" fill="${G}"/></g></g>`;
  };
  const scaffold = (x, y, w, d, h) => box(x, y, w, d, 0, h, { t: "rgba(255,255,255,.5)", l: "rgba(255,255,255,.4)", r: "rgba(240,236,234,.5)", stroke: MUTE }) + floors(x, y, w, d, 0, h, 10, MUTE);

  const PX = 40, PY = -250;      /* Product Design (under construction) */
  const SX = 250, SY = 50;       /* Research (under construction) */
  const KX = 130, KY = 250;       /* Contact tower */
  const product = `<a class="c-bld" href="#work-product" data-cat="product" aria-label="Product Design district, coming soon"><g class="c-lift">
      ${scaffold(PX - 50, PY - 20, 40, 40, 40)}${box(PX + 10, PY - 20, 40, 40, 0, 18, { t: "#f2fbf6", stroke: G })}${crane(PX + 40, PY + 40)}</g></a>`;
  const research = (() => {
    const [sx, sy] = iso(SX, SY, 54);
    return `<a class="c-bld" href="#work-research" data-cat="research" aria-label="Observation and Research district, coming soon"><g class="c-lift">
      ${box(SX - 24, SY - 24, 48, 48, 0, 44)}
      <ellipse cx="${sx}" cy="${sy - 2}" rx="26" ry="14" fill="#fff" stroke="${R}"/>
      <path d="M${sx} ${sy - 2} L${sx + 24} ${sy - 30}" stroke="${G}" stroke-width="2"/>
      <circle class="c-ping" cx="${sx + 24}" cy="${sy - 30}" r="5" fill="${G}"/>
      ${scaffold(SX + 30, SY + 20, 30, 30, 24)}</g></a>`;
  })();
  const contact = (() => {
    const [sx, sy] = iso(KX, KY, 130);
    return `<a class="c-bld" href="#contact" data-contact="1" aria-label="Contact tower"><g class="c-lift">
      ${box(KX - 14, KY - 14, 28, 28, 0, 20)}${box(KX - 5, KY - 5, 10, 10, 20, 110, { t: "#fff", l: "#fff", r: "#f3efed" })}
      <circle cx="${sx}" cy="${sy}" r="5" fill="${R}"/><circle class="c-wave" cx="${sx}" cy="${sy}" r="5" fill="none" stroke="${R}"/>
      <circle class="c-wave c-wave2" cx="${sx}" cy="${sy}" r="5" fill="none" stroke="${R}"/></g></a>`;
  })();

  /* roads from the plaza to every district, with moving traffic */
  const road = (x2, y2) => {
    const a = iso(0, 0), b = iso(x2, y2);
    return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#e9e3e0" stroke-width="16" stroke-linecap="round"/>
      <line class="c-traffic" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${G}" stroke-width="2" stroke-dasharray="4 14"/>`;
  };
  const ground = (() => {
    let g = "";
    for (let i = -400; i <= 400; i += 40) {
      g += `<line x1="${iso(i, -400)[0]}" y1="${iso(i, -400)[1]}" x2="${iso(i, 400)[0]}" y2="${iso(i, 400)[1]}"/>`;
      g += `<line x1="${iso(-400, i)[0]}" y1="${iso(-400, i)[1]}" x2="${iso(400, i)[0]}" y2="${iso(400, i)[1]}"/>`;
    }
    return `<g class="c-grid">${g}</g>`;
  })();

  /* draw back-to-front: districts sorted by depth (x + y) */
  const items = [
    { d: PX + PY, s: product }, { d: SX + SY, s: research }, { d: KX + KY, s: contact }, { d: 0, s: plaza },
    ...buildings.map((b) => ({ d: b.x + b.y, s: b.svg })),
  ].sort((a, b) => a.d - b.d);

  host.innerHTML = `
    <svg class="c-svg" id="citysvg" viewBox="-560 -330 1120 660" aria-label="Project city. Drag to pan, scroll to zoom, select a building to open it." role="group">
      ${ground}
      ${plate(DX, DY, 230, 230, "c-plate c-p-arch")}
      ${plate(PX, PY, 170, 150, "c-plate c-p-soon", true)}
      ${plate(SX, SY, 150, 150, "c-plate c-p-soon", true)}
      ${plate(KX, KY, 90, 90, "c-plate c-p-soon", true)}
      ${road(DX, DY)}${road(PX, PY)}${road(SX, SY)}${road(KX, KY)}
      ${items.map((i) => i.s).join("")}
      ${label(DX + 115, DY + 115, "ARCHITECTURE", `${pad2(arch ? arch.projects.length : 0)} projects`)}
      ${label(PX + 85, PY + 75, "PRODUCT DESIGN", "under construction")}
      ${label(SX + 75, SY + 75, "OBSERVATION & RESEARCH", "under construction")}
      ${label(KX + 45, KY + 45, "CONTACT", "")}
      ${label(60, 60, "CE2T PLAZA", "道 · 法")}
    </svg>
    <div class="c-hud">
      <p class="hud">CITY.MAP // CE2T</p>
      <p class="c-quest"><b id="cfound">0</b> / <span id="ctotal">0</span> places discovered</p>
      <div class="c-xp"><i id="cxp"></i></div>
    </div>
    <div class="c-ctrl">
      <button type="button" data-z="1" aria-label="Zoom in">+</button>
      <button type="button" data-z="-1" aria-label="Zoom out">−</button>
      <button type="button" data-z="0" aria-label="Reset view">⟲</button>
    </div>
    <div class="c-tip" id="ctip" role="status" aria-live="polite"></div>
    <aside class="c-panel" id="cpanel" aria-label="District"></aside>`;

  function pad2(n) { return String(n).padStart(2, "0"); }

  /* ---------- camera: pan, zoom, focus ---------- */
  const svg = host.querySelector("#citysvg");
  const HOME = { x: 0, y: 0, z: 1 };
  let cam = { ...HOME }, target = { ...HOME }, raf = 0;
  const W0 = 1120, H0 = 660;
  const apply = () => {
    const w = W0 / cam.z, h = H0 / cam.z;
    svg.setAttribute("viewBox", `${(cam.x - w / 2).toFixed(1)} ${(cam.y - h / 2).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);
  };
  const tick = () => {
    cam.x += (target.x - cam.x) * 0.16; cam.y += (target.y - cam.y) * 0.16; cam.z += (target.z - cam.z) * 0.16;
    apply();
    if (Math.abs(target.x - cam.x) + Math.abs(target.y - cam.y) + Math.abs(target.z - cam.z) * 100 > 0.2) raf = requestAnimationFrame(tick); else raf = 0;
  };
  const move = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const clampZ = (z) => Math.max(0.7, Math.min(3, z));
  apply();

  let drag = null, moved = false;
  svg.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, cx: target.x, cy: target.y }; moved = false; });
  window.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const k = W0 / cam.z / svg.clientWidth;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) { moved = true; host.classList.add("dragging"); }
    target.x = cam.x = drag.cx - dx * k; target.y = cam.y = drag.cy - dy * k; apply();
  });
  window.addEventListener("pointerup", () => { drag = null; host.classList.remove("dragging"); });
  svg.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  svg.addEventListener("wheel", (e) => {
    e.preventDefault();
    target.z = clampZ(target.z * (e.deltaY < 0 ? 1.12 : 1 / 1.12));
    move();
  }, { passive: false });
  host.querySelector(".c-ctrl").addEventListener("click", (e) => {
    const b = e.target.closest("[data-z]"); if (!b) return;
    const z = Number(b.dataset.z);
    if (z === 0) { CITY.reset(); return; }
    target.z = clampZ(target.z * (z > 0 ? 1.3 : 1 / 1.3)); move();
  });

  /* ---------- discovery (light game layer) ---------- */
  const places = [...host.querySelectorAll(".c-bld")];
  const key = "ce2t-city-found";
  let found = [];
  try { found = JSON.parse(localStorage.getItem(key) || "[]"); } catch (e) { found = []; }
  const idOf = (el) => el.dataset.pid || el.dataset.cat || (el.dataset.contact ? "contact" : "plaza");
  const hud = () => {
    host.querySelector("#cfound").textContent = found.length;
    host.querySelector("#ctotal").textContent = places.length;
    host.querySelector("#cxp").style.width = `${(found.length / places.length) * 100}%`;
    places.forEach((p) => p.classList.toggle("found", found.includes(idOf(p))));
  };
  const discover = (el) => {
    const id = idOf(el);
    if (found.includes(id)) return;
    found.push(id);
    try { localStorage.setItem(key, JSON.stringify(found)); } catch (e) { /* storage may be blocked */ }
    hud();
  };
  hud();

  /* ---------- tooltip ---------- */
  const tip = host.querySelector("#ctip");
  const info = (el) => {
    if (el.dataset.pid) {
      const p = arch.projects.find((x) => x.id === el.dataset.pid);
      return { k: `ARCHITECTURE${p.year ? " · " + p.year : ""}`, t: p.title, s: p.summary || "Description coming soon.", img: p.cover, cta: "Enter project" };
    }
    if (el.dataset.cat) { const c = CATEGORIES.find((x) => x.id === el.dataset.cat); return { k: "UNDER CONSTRUCTION", t: c.title, s: c.blurb, cta: "Visit district" }; }
    if (el.dataset.contact) return { k: "CONTACT TOWER", t: "Send a signal", s: "Email and LinkedIn.", cta: "Open contact" };
    return { k: "CE2T PLAZA", t: "道 · 法", s: "The philosophy and the ten-step workflow behind every project.", cta: "Enter plaza" };
  };
  const showTip = (el) => {
    const d = info(el);
    tip.innerHTML = `${d.img ? `<img src="${esc(d.img)}" alt="">` : ""}<span class="hud">${esc(d.k)}</span><b>${esc(d.t)}</b><p>${esc(d.s)}</p><span class="more">${esc(d.cta)}</span>`;
    const r = el.getBoundingClientRect(), h = host.getBoundingClientRect();
    const x = r.left - h.left + r.width / 2, th = tip.offsetHeight || 220;
    const above = r.top - h.top - 12 >= th + 10;
    tip.classList.toggle("below", !above);
    tip.style.left = `${Math.max(150, Math.min(h.width - 150, x))}px`;
    tip.style.top = `${above ? r.top - h.top - 12 : Math.min(h.height - th - 10, r.bottom - h.top + 12)}px`;
    tip.classList.add("on");
    discover(el);
  };
  const hideTip = () => tip.classList.remove("on");
  places.forEach((el) => {
    el.addEventListener("pointerenter", () => showTip(el));
    el.addEventListener("pointerleave", hideTip);
    el.addEventListener("focus", () => showTip(el));
    el.addEventListener("blur", hideTip);
    el.addEventListener("click", (e) => {
      if (el.dataset.cat) { e.preventDefault(); e.stopPropagation(); window.openCat ? window.openCat(el.dataset.cat) : CITY.focus(el.dataset.cat); }
      if (el.dataset.contact) { e.preventDefault(); e.stopPropagation(); CITY.contact(); }
    });
  });

  /* ---------- district focus + side panel ---------- */
  const panel = host.querySelector("#cpanel");
  const centres = { archi: [DX, DY, 2.1], product: [PX, PY, 2], research: [SX, SY, 2] };
  const CITY = window.CITY = {
    active: () => host.offsetParent !== null && !host.closest(".list-mode"),
    reset() { target = { ...HOME }; move(); panel.classList.remove("on"); },
    contact() {
      const [sx, sy] = iso(KX, KY);
      target = { x: sx + 70, y: sy - 40, z: 2 }; move();
      panel.innerHTML = `<button class="c-x" type="button" aria-label="Back to the city">← City</button>
        <span class="hud">CONTACT TOWER</span><h3>Send a signal</h3><p>Open to collaboration, internships and conversations about architecture.</p>
        <div class="contact"><a class="panel" href="mailto:${esc(SITE.email)}"><span>Email</span><b>${esc(SITE.email)}</b></a>
        <a class="panel" href="${esc(SITE.linkedin)}" target="_blank" rel="noopener"><span>LinkedIn</span><b>Chew Ting Feng ↗</b></a></div>`;
      panel.classList.add("on");
      panel.querySelector(".c-x").addEventListener("click", () => CITY.reset());
    },
    focus(id) {
      const c = CATEGORIES.find((x) => x.id === id), cz = centres[id];
      if (!c || !cz) { CITY.reset(); return; }
      const [sx, sy] = iso(cz[0], cz[1]);
      target = { x: sx + 70, y: sy - 30, z: cz[2] }; move();
      panel.innerHTML = `<button class="c-x" type="button" aria-label="Back to the city">← City</button>
        <span class="hud">DISTRICT · ${esc(c.title.toUpperCase())}</span><h3>${esc(c.title)}</h3><p>${esc(c.blurb)}</p>
        ${c.projects.length ? `<ol>${c.projects.map((p, i) => `<li><a href="project.html?c=${esc(c.id)}&amp;p=${esc(p.id)}"><span>${pad2(i + 1)}</span>${esc(p.title)}</a></li>`).join("")}</ol>`
          : `<p class="c-soon">Under construction. Projects coming soon.</p>`}`;
      panel.classList.add("on");
      panel.querySelector(".c-x").addEventListener("click", () => { CITY.reset(); history.replaceState(null, "", "#work"); });
      const d = places.find((p) => p.dataset.cat === id); if (d) discover(d);
    },
  };

  /* arriving from a link such as index.html#work-archi or #contact */
  const h = location.hash.slice(1);
  if (CITY.active()) {
    if (h.startsWith("work-")) CITY.focus(h.slice(5));
    else if (h === "contact") CITY.contact();
  }
})();
