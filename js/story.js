/* =========================================================
   STORY RENDERER — turns a project's chapters (js/projects/*.js)
   into a long, interactive case-study page.
   Chapter types: text, site, environment, challenges, systems,
   concept, zones, drawings, gallery, story.
   Diagrams are drawn here as SVG/HTML so they share one style.
   ========================================================= */
{
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const fig = (src, cap, cls = "") => `<figure class="fig-img ${cls}"><button type="button" class="zoom" data-full="${esc(src)}" aria-label="Enlarge: ${esc(cap)}"><img src="${esc(src)}" alt="${esc(cap)}" loading="lazy"></button>${cap ? `<figcaption class="hud">${esc(cap)}</figcaption>` : ""}</figure>`;
  const head = (i, ch) => `<div class="sec-head"><p class="hud">${pad(i + 1)} / ${esc(ch.label)}</p><h2>${esc(ch.title)}</h2>${ch.lead ? `<p class="lead">${esc(ch.lead)}</p>` : ""}</div>`;
  const rad = (d) => (d * Math.PI) / 180;

  /* ---------- line icons (64×64, stroke = currentColor) ---------- */
  const ICON = {
    shell: '<path d="M8 50 Q32 6 56 50Z"/><path d="M16 50 Q32 20 48 50"/><path d="M4 50H60"/>',
    printer: '<path d="M10 10V54M54 10V54M10 14H54"/><rect x="26" y="14" width="12" height="10"/><path d="M32 24V32"/><path d="M18 54V44H46V54"/><path d="M18 48H46"/>',
    oxygen: '<circle cx="22" cy="32" r="12"/><circle cx="44" cy="32" r="12"/><text x="33" y="58" text-anchor="middle" font-size="10" stroke="none" fill="currentColor">O₂</text>',
    water: '<path d="M32 8C32 8 16 28 16 40a16 16 0 0 0 32 0C48 28 32 8 32 8Z"/><path d="M24 42a8 8 0 0 0 8 8"/>',
    reactor: '<rect x="20" y="22" width="24" height="30" rx="3"/><path d="M32 22V8M14 10H50"/><path d="M26 30H38M26 37H38M26 44H38"/>',
    solar: '<path d="M10 40L18 18H54L46 40Z"/><path d="M14 29H50M30 18L26 40M42 18L38 40"/><path d="M28 40V52M22 52H34"/>',
    farm: '<ellipse cx="32" cy="16" rx="18" ry="5"/><ellipse cx="32" cy="32" rx="18" ry="5"/><ellipse cx="32" cy="48" rx="18" ry="5"/><path d="M32 11V53"/><path d="M24 14c0-4 3-6 3-6M40 30c0-4 3-6 3-6"/>',
  };
  const icon = (k) => `<svg class="ico" viewBox="0 0 64 64" aria-hidden="true">${ICON[k] || ""}</svg>`;

  /* ---------- site: radar of survey routes ---------- */
  const siteRadar = (ch) => {
    const R0 = 230, max = Math.ceil(Math.max(...ch.routes.map((r) => r.km)) / 10) * 10, s = (km) => (km / max) * R0;
    const rings = Array.from({ length: max / 10 }, (_, i) => (i + 1) * 10);
    return `<svg class="radar" viewBox="-280 -280 560 560" role="img" aria-label="Survey routes from the habitat to ${ch.routes.length} explorable locations">
      <defs><linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="var(--cyan)" stop-opacity="0"/><stop offset="1" stop-color="var(--cyan)" stop-opacity=".35"/></linearGradient></defs>
      ${rings.map((r) => `<circle r="${s(r)}" class="ring"/><text x="${s(r) * 0.71 + 4}" y="${-s(r) * 0.71 - 4}" class="ring-t">${r} km</text>`).join("")}
      <path d="M-${R0} 0H${R0}M0 -${R0}V${R0}" class="axis"/>
      <g class="sweep"><path d="M0 0L${R0} 0A${R0} ${R0} 0 0 0 ${(R0 * Math.cos(rad(-40))).toFixed(1)} ${(R0 * Math.sin(rad(-40))).toFixed(1)}Z" fill="url(#sweep)"/></g>
      <text x="0" y="-${R0 + 18}" class="north">N</text>
      ${ch.routes.map((r, i) => {
        const x = s(r.km) * Math.cos(rad(r.angle)), y = s(r.km) * Math.sin(rad(r.angle));
        const mx = x * 0.55, my = y * 0.55, left = x < 0;
        return `<g class="route" style="--d:${i * 200}ms"><line x1="0" y1="0" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" pathLength="1"/>
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" class="loc"/>
          <text x="${(x + (left ? -14 : 14)).toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${left ? "end" : "start"}" class="loc-t">${esc(r.to)}</text>
          <text x="${mx.toFixed(1)}" y="${(my - 8).toFixed(1)}" text-anchor="middle" class="km">${r.km} km</text></g>`;
      }).join("")}
      <circle r="12" class="home-pulse"/><circle r="9" class="home"/>
      <text y="30" text-anchor="middle" class="home-t">Habitat</text>
    </svg>`;
  };

  /* ---------- systems: life-support loop ---------- */
  const loop = () => {
    const N = { atm: [80, 120], moxie: [290, 120], power: [610, 120], crew: [450, 262], water: [290, 404], farm: [610, 404], kilo: [835, 190], solar: [835, 335] };
    const node = (k, label, sub, sys, cls = "") => { const [x, y] = N[k]; return `<g class="node ${cls}"${sys !== null ? ` data-sys="${sys}" tabindex="0" role="button"` : ""} transform="translate(${x} ${y})"><rect x="-74" y="-30" width="148" height="60" rx="8"/><text y="-3" class="n-t">${label}</text><text y="16" class="n-s">${sub}</text></g>`; };
    const flow = (a, b, label, dash = "") => { const [x1, y1] = N[a], [x2, y2] = N[b]; const mx = (x1 + x2) / 2, my = (y1 + y2) / 2; const dx = x2 - x1, dy = y2 - y1; const t = Math.min(dx ? 80 / Math.abs(dx) : 1, dy ? 36 / Math.abs(dy) : 1); const p = (k) => `${(x1 + dx * k).toFixed(1)} ${(y1 + dy * k).toFixed(1)}`; return `<path class="flow ${dash}" d="M${p(t)}L${p(1 - t)}" marker-end="url(#arr)"/>${label ? `<text x="${mx}" y="${my - 10}" class="f-t">${label}</text>` : ""}`; };
    return `<svg class="loop" viewBox="0 0 920 520" role="img" aria-label="Life-support loop: air, water, food and energy inside a Marscrete shell">
      <defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--cyan)"/></marker></defs>
      <g class="shell" data-sys="0" tabindex="0" role="button"><rect x="175" y="48" width="560" height="430" rx="34"/><text x="455" y="502" class="shell-t">Marscrete shell · 3D printed on site</text></g>
      ${flow("atm", "moxie", "CO₂")}${flow("moxie", "crew", "O₂")}${flow("crew", "water", "used water")}${flow("water", "farm", "clean water")}${flow("farm", "crew", "food")}
      ${flow("kilo", "power", "", "dash")}${flow("solar", "power", "", "dash")}
      <path class="flow dash thin" d="M610 150V200"/><text x="622" y="182" class="f-t start">powers all systems</text>
      ${node("atm", "Mars air", "95% CO₂", null, "outside")}${node("moxie", "MOXIE", "makes oxygen", 2)}${node("power", "Power", "main + backup", null)}
      ${node("crew", "Crew", "work · live · play", null, "core")}${node("water", "Water recycling", "clean + reuse", 3)}${node("farm", "Vertical farm", "grows food", 6)}
      ${node("kilo", "Kilopower", "main energy", 4, "outside")}${node("solar", "Solar", "supporting energy", 5, "outside")}
    </svg>`;
  };

  /* ---------- concept: initial bubble diagram ---------- */
  const bubbles = (ch) => {
    const P = { "01": [70, 440, 26], "02": [120, 320, 52], "03": [175, 210, 30], "04": [350, 150, 52], "05": [262, 72, 22], "06": [292, 262, 24], "07": [355, 335, 28], "08": [350, 440, 50], "09": [255, 492, 20], "10": [585, 300, 54] };
    const L = [["01", "02"], ["02", "03"], ["03", "04"], ["02", "08"], ["04", "05"], ["04", "06"], ["04", "07"], ["07", "08"], ["08", "09"], ["04", "10"], ["08", "10"]];
    const zone = Object.fromEntries(ch.spaces.map((s) => [s.n, s.z]));
    return `<svg class="bubbles" viewBox="0 0 680 540" role="img" aria-label="Initial design proposal: ten spaces in three zones">
      <path d="M230 30V530M470 30V530" class="zsep"/>
      <text x="115" y="28" class="z-t">ZONE A · WORK</text><text x="350" y="28" class="z-t">ZONE B · LIVING</text><text x="575" y="28" class="z-t">ZONE C · PLAY</text>
      ${L.map(([a, b]) => `<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}" class="link"/>`).join("")}
      ${Object.entries(P).map(([n, [x, y, r]], i) => `<g class="bub z${zone[n]}" style="--d:${i * 70}ms"><circle cx="${x}" cy="${y}" r="${r}"/><text x="${x}" y="${y + 5}">${n}</text></g>`).join("")}
    </svg>`;
  };

  const R = {
    board: (ch) => fig(ch.img, ch.cap, "board-fig"),

    user: (ch) => `
      <div class="st-user">
        <div class="panel user-card">
          <img src="${esc(ch.photo)}" alt="${esc(ch.name)}" loading="lazy">
          <div><h3>${esc(ch.name)}</h3><p class="hud">${esc(ch.role)}</p>
          <dl>${ch.facts.map((f) => `<div><dt class="hud">${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join("")}</dl></div>
        </div>
        <div class="st-text">${ch.body.map((t, i) => `<p${i === 0 ? ' class="statement"' : ""}>${esc(t)}</p>`).join("")}
          <p class="hud" style="margin-top:8px">Hobbies</p>
          <div class="cm-a" style="margin-top:10px">${ch.hobbies.map((h) => `<span class="chip">${esc(h)}</span>`).join("")}</div>
        </div>
      </div>`,

    analysis: (ch) => `
      <div class="st-cards">${ch.items.map((it, i) => `<div class="panel an-card" style="--d:${i * 120}ms"><p class="hud">${pad(i + 1)} · ${esc(it.k)}</p>${it.d ? `<p>${esc(it.d)}</p>` : ""}${it.list ? `<ul>${it.list.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : ""}</div>`).join("")}</div>
      ${ch.after ? `<div class="panel an-card" style="margin-top:14px"><p class="hud">${esc(ch.after.k)}</p><ol>${ch.after.list.map((l) => `<li>${esc(l)}</li>`).join("")}</ol></div>` : ""}
      ${ch.zones ? `<div class="zone-key">${ch.zones.map((z) => `<span><i style="background:${esc(z.c)}"></i>${esc(z.k)}</span>`).join("")}</div>` : ""}`,

    swot: (ch) => `
      <div class="st-swot">
        ${fig(ch.img, ch.cap)}
        <div class="swot-grid">${ch.items.map((s, i) => `<div class="panel swot-${i}"><p class="hud">${esc(s.k)}</p><p>${esc(s.d)}</p></div>`).join("")}</div>
      </div>`,

    steps: (ch) => `
      <div class="st-steps">
        ${fig(ch.img, ch.cap)}
        <ol class="step-line">${ch.items.map((s, i) => `<li style="--d:${i * 90}ms"><b>${pad(i + 1)}</b>${esc(s)}</li>`).join("")}</ol>
      </div>`,

    strategies: (ch) => `<div class="st-strat">${ch.items.map((s, i) => `
      <div class="panel strat" style="--d:${i * 100}ms">
        <button type="button" class="zoom" data-full="${esc(s.img)}" aria-label="Enlarge: ${esc(s.k)}"><img src="${esc(s.img)}" alt="${esc(s.k)}" loading="lazy"></button>
        <div><p class="hud">${pad(i + 1)}</p><h3>${esc(s.k)}</h3><p>${esc(s.d)}</p></div>
      </div>`).join("")}</div>`,

    feature: (ch) => `
      <div class="st-feature">
        ${fig(ch.img, ch.cap)}
        <div class="st-text">${ch.body.map((t) => `<p>${esc(t)}</p>`).join("")}
          ${ch.list ? `<div class="cm-a">${ch.list.map((l) => `<span class="chip">${esc(l)}</span>`).join("")}</div>` : ""}
        </div>
      </div>
      ${ch.subs ? `<div class="st-subs">${ch.subs.map((s) => fig(s.img, s.cap)).join("")}</div>` : ""}`,

    text: (ch) => `<div class="st-text">${ch.body.map((t, i) => `<p${i === 0 ? ' class="statement"' : ""}>${esc(t)}</p>`).join("")}</div>`,

    site: (ch) => `
      <div class="st-site">
        <div class="panel radar-wrap">${siteRadar(ch)}</div>
        <div class="st-site-side">
          <dl class="panel st-facts">${ch.facts.map((f) => `<div><dt class="hud">${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join("")}</dl>
          <div class="panel elev">
            <p class="hud">Elevation below Mars datum</p>
            <div class="elev-bar"><span class="datum">0 m</span><i style="--h:${Math.round(Math.min(100, (Math.abs(ch.elevation) / 2000) * 100))}"></i><b class="count" data-to="${ch.elevation}" data-dec="0">0</b><span class="unit">m</span></div>
          </div>
        </div>
      </div>`,

    environment: (ch) => {
      const t = ch.temp, span = 180, lo = -140;
      const pos = (c) => (((c - lo) / span) * 100).toFixed(1);
      return `
      <div class="st-stats">${ch.stats.map((s) => `<div class="panel st-stat"><b class="count" data-to="${s.n}" data-dec="${s.dec}">0</b><span>${esc(s.unit)}</span><p class="hud">${esc(s.k)}</p></div>`).join("")}</div>
      <div class="panel versus">
        <div class="vs-key"><p class="hud">Earth vs Mars</p><span><i class="earth"></i>Earth</span><span><i class="mars"></i>Mars</span></div>
        ${ch.versus.map((v) => { const m = Math.max(v.earth, v.mars); return `<div class="vs-row"><p>${esc(v.k)}</p><div class="vs-bars"><div><i class="earth" style="--w:${Math.max(0.6, (v.earth / m) * 100)}%"></i><b>${v.earth}${esc(v.unit)}</b></div><div><i class="mars" style="--w:${Math.max(0.6, (v.mars / m) * 100)}%"></i><b>${v.mars}${esc(v.unit)}</b></div></div></div>`; }).join("")}
      </div>
      <div class="st-env">
        <div class="panel st-atmo">
          <p class="hud">Composition of Martian air</p>
          <div class="atmo-bar">${ch.atmosphere.map((a, i) => `<i style="--w:${Math.max(a.v, 0.6)}%;--d:${i * 120}ms" class="a${i}" title="${esc(a.k)} ${a.v}%"></i>`).join("")}</div>
          <ul>${ch.atmosphere.map((a, i) => `<li><i class="a${i}"></i>${esc(a.k)}<b>${a.v}%</b></li>`).join("")}</ul>
        </div>
        <div class="panel st-temp">
          <p class="hud">Temperature swing, night to day</p>
          <div class="temp-scale">
            <div class="temp-range" style="left:${pos(t.min)}%;right:${(100 - pos(t.max)).toFixed(1)}%"></div>
            <span class="tick cold" style="left:${pos(t.min)}%"><b>${t.min}°C</b><small>${t.minF}°F night</small></span>
            <span class="tick hot" style="left:${pos(t.max)}%"><b>${t.max}°C</b><small>${t.maxF}°F day</small></span>
            <span class="tick zero" style="left:${pos(0)}%"><small>0°C</small></span>
          </div>
          <p class="st-delta"><b class="count" data-to="${t.max - t.min}" data-dec="0">0</b> °C swing in a single day</p>
        </div>
      </div>`;
    },

    challenges: (ch) => `
      <div class="chal-map">
        <div class="cm-head hud"><span>Challenge</span><span>Design response</span></div>
        ${ch.items.map((c, i) => `
          <div class="cm-row" style="--d:${i * 90}ms">
            <div class="cm-q panel"><span class="hud">${pad(i + 1)}</span>${esc(c.k)}</div>
            <i class="cm-line" aria-hidden="true"></i>
            <div class="cm-a">${c.r.length ? c.r.map((r) => `<span class="chip">${esc(r)}</span>`).join("") : '<span class="chip open">To be defined</span>'}</div>
          </div>`).join("")}
      </div>`,

    systems: (ch) => `
      <div class="panel loop-wrap">${loop()}<p class="hud loop-hint">Click a system to read more</p></div>
      <div class="st-sys">
        <div class="sys-tabs" role="tablist">${ch.items.map((s, i) => `<button type="button" role="tab" class="sys-tab${i ? "" : " on"}" data-i="${i}" aria-selected="${i ? "false" : "true"}">${icon(s.icon)}<span><span class="hud">${esc(s.tag)}</span>${esc(s.k)}</span></button>`).join("")}</div>
        <div class="panel sys-view">${ch.items.map((s, i) => `<div class="sys-card${i ? "" : " on"}" data-i="${i}"><div class="sys-ico">${icon(s.icon)}</div><div><p class="hud">${esc(s.tag)}</p><h3>${esc(s.k)}</h3><p>${esc(s.d)}</p></div></div>`).join("")}</div>
      </div>`,

    concept: (ch) => `
      <div class="st-concept">
        <div class="panel bub-wrap">
          <p class="hud">Initial proposal</p>
          ${bubbles(ch)}
          <ol class="bub-legend">${ch.spaces.map((s) => `<li><b class="z${s.z}">${s.n}</b>${esc(s.k)}</li>`).join("")}</ol>
        </div>
        <span class="evo-arrow" aria-hidden="true">→</span>
        <div><p class="hud evo-tag">Final form</p>${fig(ch.after.img, ch.after.cap)}</div>
      </div>`,

    zones: (ch) => `
      <div class="zone-tabs" role="tablist">${ch.items.map((z, i) => `<button type="button" role="tab" class="zone-tab${i ? "" : " on"}" data-i="${i}" aria-selected="${i ? "false" : "true"}"><b>${esc(z.k)}</b>${esc(z.name)}</button>`).join("")}</div>
      ${ch.items.map((z, i) => `
        <div class="zone-card${i ? "" : " on"}" data-i="${i}">
          ${fig(z.img, `${z.k} · ${z.name}: section`, "st-wide")}
          <div class="zone-detail">
            <div class="panel"><p class="hud">${esc(z.k)}</p><h3>${esc(z.name)}</h3><p>${esc(z.d)}</p></div>
            ${fig(z.render, z.rcap)}
          </div>
        </div>`).join("")}`,

    stats: (ch) => `<div class="st-stats">${ch.items.map((s) => `<div class="panel st-stat"><b>${esc(s.v)}</b><p class="hud">${esc(s.k)}</p></div>`).join("")}</div>`,

    drawings: (ch) => `<div class="st-draw"${ch.cols ? ` style="grid-template-columns:repeat(${Number(ch.cols)},minmax(0,1fr))"` : ""}>${ch.items.map((d) => fig(d.img, d.cap, d.wide ? "wide" : "")).join("")}</div>`,

    gallery: (ch) => `
      <div class="st-gallery">
        <div class="gal-track">${ch.items.map((g) => fig(g.img, g.cap)).join("")}</div>
        <div class="flow-ctrl gal-ctrl"><button type="button" class="gal-prev" aria-label="Previous image">‹</button><button type="button" class="gal-next" aria-label="Next image">›</button></div>
      </div>`,

    story: (ch) => `
      <div class="st-story">${fig(ch.poster, "Marsception · Volume Zero")}${fig(ch.frames, "Storyboard frames 1–8")}</div>
      ${ch.board ? `<p style="margin-top:20px"><button type="button" class="btn zoom" data-full="${esc(ch.board)}"><img src="" alt="Original final board" hidden>View the original final board</button></p>` : ""}`,
  };

  window.renderStory = (c, p, idx) => {
    const S = window.STORIES && window.STORIES[p.story];
    if (!S) return "";
    if (S.theme) document.body.classList.add(`theme-${S.theme}`);
    return `
      <header class="st-hero">
        ${S.model ? `<div id="model" class="st-model" aria-label="Interactive 3D model of ${esc(p.title)}. Drag to orbit, scroll to zoom.">
          <div class="model-status hud">Loading 3D model…</div>
        </div>
        <div class="model-ui">
          <button type="button" class="btn" data-m="spin">Auto-rotate</button>
          <button type="button" class="btn" data-m="wire">Wireframe</button>
          <button type="button" class="btn" data-m="reset">Reset view</button>
        </div>` : `<div class="st-model st-photo"><img src="${esc(S.hero)}" alt="${esc(p.title)}"></div>`}
        <div class="band st-hero-text"><div class="wrap">
          <div class="crumbs"><a class="to-city" href="index.html#work-${esc(c.id)}">◂ Back to city</a><span>/</span><a href="index.html#work-${esc(c.id)}">${esc(c.title)}</a><span>/</span><span>${esc(p.title)}</span></div>
          <p class="hud">PRJ.${pad(idx + 1)} · ${esc(S.code)}${p.year ? ` · ${esc(p.year)}` : ""}</p>
          <h1 data-scramble>${esc(p.title)}</h1>
          ${S.subtitle ? `<p class="st-sub">${esc(S.subtitle)}</p>` : ""}
          <p class="lead">${esc(S.intro)}</p>
          ${S.model ? '<p class="hud model-hint">Drag to orbit · scroll to zoom</p>' : '<p class="hud model-hint">3D model coming soon</p>'}
        </div></div>
      </header>
      <div class="band st-body"><div class="wrap st-layout">
        <nav class="st-toc" aria-label="Chapters"><p class="hud">Chapters</p><ol>${S.chapters.map((ch, i) => `<li><a href="#${esc(ch.id)}"><span>${pad(i + 1)}</span>${esc(ch.label)}</a></li>`).join("")}</ol></nav>
        <div class="st-main">${S.chapters.map((ch, i) => `<section class="st-ch" id="${esc(ch.id)}">${head(i, ch)}${(R[ch.type] || (() => ""))(ch)}</section>`).join("")}</div>
      </div></div>
      <div class="lightbox" hidden><button type="button" class="lb-close" aria-label="Close">✕</button><div class="lb-scroll"><img alt=""></div><p class="hud lb-hint">Click the image to zoom · Esc to close</p></div>`;
  };

  /* ---------- behaviour, run after the page is in the DOM ---------- */
  window.afterStory = () => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* counters */
    const runCount = (el) => {
      const to = Number(el.dataset.to), dec = Number(el.dataset.dec || 0);
      const fmt = (v) => (dec ? v.toFixed(dec) : Math.round(v).toLocaleString("en-US").replace("-", "−"));
      if (reduce) { el.textContent = fmt(to); return; }
      const t0 = performance.now(), dur = 1400;
      const tick = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - (1 - k) ** 3; el.textContent = fmt(to * e); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("seen");
      en.target.querySelectorAll(".count").forEach(runCount);
      io.unobserve(en.target);
    }), { threshold: 0.2 });
    document.querySelectorAll(".st-ch").forEach((s) => io.observe(s));

    /* tabs (systems + zones) */
    const pick = (scope, tabSel, cardSel, i) => {
      scope.querySelectorAll(tabSel).forEach((x) => { const on = x.dataset.i === String(i); x.classList.toggle("on", on); x.setAttribute("aria-selected", String(on)); });
      scope.querySelectorAll(cardSel).forEach((x) => x.classList.toggle("on", x.dataset.i === String(i)));
    };
    document.querySelectorAll(".sys-tab").forEach((b) => b.addEventListener("click", () => pick(b.closest(".st-ch"), ".sys-tab", ".sys-card", b.dataset.i)));
    document.querySelectorAll(".zone-tab").forEach((b) => b.addEventListener("click", () => pick(b.closest(".st-ch"), ".zone-tab", ".zone-card", b.dataset.i)));

    /* loop diagram nodes open their system card */
    document.querySelectorAll(".loop [data-sys]").forEach((n) => {
      const go = () => {
        const scope = n.closest(".st-ch");
        pick(scope, ".sys-tab", ".sys-card", n.dataset.sys);
        scope.querySelectorAll(".loop [data-sys]").forEach((x) => x.classList.toggle("on", x === n));
        scope.querySelector(".sys-view").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
      };
      n.addEventListener("click", go);
      n.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });

    /* gallery */
    document.querySelectorAll(".st-gallery").forEach((g) => {
      const tr = g.querySelector(".gal-track");
      const step = () => (tr.firstElementChild ? tr.firstElementChild.offsetWidth + 16 : 300);
      g.querySelector(".gal-prev").addEventListener("click", () => tr.scrollBy({ left: -step(), behavior: "smooth" }));
      g.querySelector(".gal-next").addEventListener("click", () => tr.scrollBy({ left: step(), behavior: "smooth" }));
    });

    /* chapter nav highlight */
    const links = [...document.querySelectorAll(".st-toc a")];
    const secs = links.map((a) => document.getElementById(a.getAttribute("href").slice(1)));
    const spy = () => {
      let cur = 0;
      secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.35) cur = i; });
      links.forEach((a, i) => a.classList.toggle("on", i === cur));
    };
    addEventListener("scroll", spy, { passive: true });
    spy();

    /* lightbox */
    const lb = document.querySelector(".lightbox");
    if (lb) {
      const img = lb.querySelector("img");
      const close = () => { lb.hidden = true; lb.classList.remove("big"); document.body.style.overflow = ""; };
      document.querySelectorAll(".zoom").forEach((b) => b.addEventListener("click", () => {
        const inner = b.querySelector("img");
        img.src = b.dataset.full; img.alt = inner ? inner.alt : "";
        lb.hidden = false; document.body.style.overflow = "hidden";
      }));
      img.addEventListener("click", () => lb.classList.toggle("big"));
      lb.querySelector(".lb-close").addEventListener("click", close);
      lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lb-scroll")) close(); });
      addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) close(); });
    }
  };
}
