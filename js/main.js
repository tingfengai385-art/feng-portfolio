{
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const params = new URLSearchParams(location.search);
  const page = document.body.dataset.page || "home";

  /* ---------- shared: nav + footer ---------- */
  const nav = (active) => `
    <nav class="nav"><div class="wrap">
      <a class="brand" href="index.html"><i></i>${esc(SITE.name)}</a>
      <ul>
        <li><a href="index.html#philosophy">Philosophy</a></li>
        <li><a href="index.html#workflow">Workflow</a></li>
        ${CATEGORIES.map((c) => `<li><a href="category.html?c=${esc(c.id)}"${active === c.id ? ' aria-current="page"' : ""}>${esc(c.title)}</a></li>`).join("")}
        <li><a href="#contact">Contact</a></li>
      </ul>
    </div></nav>`;

  const footer = () => `
    <footer class="band" id="contact"><div class="wrap">
      <div class="foot">
        <div>
          <p class="hud">// contact</p>
          <h2 style="margin-top:14px">Open to collaboration, internships and conversations about architecture.</h2>
        </div>
        <div class="contact">
          <a class="panel" href="mailto:${esc(SITE.email)}"><span>Email</span><b>${esc(SITE.email)}</b></a>
          <a class="panel" href="${esc(SITE.linkedin)}" target="_blank" rel="noopener"><span>LinkedIn</span><b>Chew Ting Feng ↗</b></a>
        </div>
      </div>
      <div class="copy"><span>© ${new Date().getFullYear()} ${esc(SITE.name)}</span><span>${esc(SITE.role)}</span></div>
    </div></footer>`;

  /* ---------- generated blueprint cover when no image is set ---------- */
  const pattern = (seedText, label = "") => {
    let s = [...seedText].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483647, 7) || 7;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    let shapes = "";
    for (let i = 0; i < 7; i++) {
      const x = Math.round(rnd() * 520) - 40, y = Math.round(rnd() * 260) - 20;
      const w = 50 + Math.round(rnd() * 170), h = 30 + Math.round(rnd() * 110);
      shapes += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="rgba(31,208,130,${(0.03 + rnd() * 0.07).toFixed(3)})" stroke="rgba(31,208,130,.45)" stroke-width="1"/>`;
    }
    const cx = 80 + Math.round(rnd() * 320), cy = 50 + Math.round(rnd() * 170);
    let rings = "";
    for (let r = 30; r < 260; r += 34) rings += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(31,208,130,.14)"/>`;
    const gid = `g-${seedText.replace(/[^a-z0-9-]/gi, "")}`;
    return `<svg viewBox="0 0 480 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><pattern id="${gid}" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="rgba(31,208,130,.09)"/></pattern></defs>
      <rect width="480" height="270" fill="#0b120e"/><rect width="480" height="270" fill="url(#${gid})"/>
      ${rings}${shapes}
      <line x1="${cx}" y1="0" x2="${cx}" y2="270" stroke="rgba(255,45,71,.4)" stroke-dasharray="3 5"/>
      <line x1="0" y1="${cy}" x2="480" y2="${cy}" stroke="rgba(255,45,71,.4)" stroke-dasharray="3 5"/>
      <circle class="ping" cx="${cx}" cy="${cy}" r="6" fill="none" stroke="#ff2d47"/><circle cx="${cx}" cy="${cy}" r="6" fill="#ff2d47"/>
      ${label ? `<text x="14" y="256" font-family="JetBrains Mono, monospace" font-size="11" fill="rgba(31,208,130,.8)">${esc(label)}</text>` : ""}
    </svg>`;
  };
  const cover = (p, label) => (p.cover ? `<img src="${esc(p.cover)}" alt="${esc(p.title)}">` : pattern(p.id, label));

  /* ---------- CE2T core graphic ---------- */
  const core = () => {
    let ticks = "";
    for (let i = 0; i < 72; i++) {
      const a = (i * 5 * Math.PI) / 180, r1 = i % 6 ? 186 : 178;
      ticks += `<line x1="${(200 + r1 * Math.cos(a)).toFixed(1)}" y1="${(200 + r1 * Math.sin(a)).toFixed(1)}" x2="${(200 + 192 * Math.cos(a)).toFixed(1)}" y2="${(200 + 192 * Math.sin(a)).toFixed(1)}" stroke="rgba(31,208,130,${i % 6 ? 0.35 : 0.9})"/>`;
    }
    const orbit = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="84" fill="rgba(31,208,130,.06)" stroke="#1fd082" stroke-width="1.3"/>`;
    return `<svg viewBox="0 0 400 400" role="img" aria-label="CE2T core: Context, Experiential and Technical overlapping, held by a Ternary ring" font-family="Chakra Petch, Inter, sans-serif">
      <g class="spin">${ticks}<circle cx="200" cy="200" r="192" fill="none" stroke="rgba(31,208,130,.3)"/><circle cx="200" cy="8" r="5" fill="#ff2d47"/></g>
      <circle cx="200" cy="200" r="160" fill="none" stroke="rgba(31,208,130,.25)" stroke-dasharray="2 6"/>
      ${orbit(200, 152)}${orbit(154, 232)}${orbit(246, 232)}
      <text x="200" y="112" text-anchor="middle" font-size="16" font-weight="600" fill="#e6efe9">Context</text>
      <text x="118" y="274" text-anchor="middle" font-size="16" font-weight="600" fill="#e6efe9">Experiential</text>
      <text x="282" y="274" text-anchor="middle" font-size="16" font-weight="600" fill="#e6efe9">Technical</text>
      <circle cx="200" cy="206" r="30" fill="#ff2d47"/>
      <circle cx="200" cy="206" r="38" fill="none" stroke="rgba(255,45,71,.4)"/>
      <text x="200" y="212" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">CE2T</text>
      <text x="200" y="372" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#1fd082">TERNARY · THE GREY AREA</text>
    </svg>`;
  };

  const secHead = (n, label, title, lead = "") => `
    <div class="sec-head">
      <p class="hud">${pad(n)} / ${esc(label)}</p>
      <h2>${title}</h2>
      ${lead ? `<p class="lead">${esc(lead)}</p>` : ""}
    </div>`;

  const catCard = (c, i) => `
    <a class="card panel" href="category.html?c=${esc(c.id)}">
      <div class="cover">${cover(c.projects.find((x) => x.cover) || { id: c.id }, `CAT.${pad(i + 1)}`)}</div>
      <div class="txt">
        <span class="hud">${c.projects.length ? `${pad(c.projects.length)} project${c.projects.length === 1 ? "" : "s"}` : "<span class='soon'>Coming soon</span>"}</span>
        <h3>${esc(c.title)}</h3>
        <p>${esc(c.blurb)}</p>
        <span class="more">Explore</span>
      </div>
    </a>`;

  /* ---------- home ---------- */
  const home = () => `
    ${nav()}
    <header class="hero3d">
      <div id="scene" aria-label="Interactive 3D model of the CE2T core. Drag to rotate.">${core()}</div>
      <span class="orb-label" data-orb="0">Context</span>
      <span class="orb-label" data-orb="1">Experiential</span>
      <span class="orb-label" data-orb="2">Technical</span>
      <div class="scan" aria-hidden="true"></div>
      <div class="hud-corner tl hud" aria-hidden="true">SYS // CE2T.CORE <b>● ONLINE</b></div>
      <div class="hud-corner br hud" aria-hidden="true">DRAG TO ROTATE ⟲</div>
      <div class="band hero-text"><div class="wrap">
        <div class="hero-copy">
          <p class="hud">// architecture portfolio · singapore</p>
          <h1 data-scramble>${esc(SITE.name)}</h1>
          <p class="lead">${esc(SITE.intro)}</p>
          <div class="actions">
            <a class="btn primary" href="#work">View work</a>
            <a class="btn" href="#philosophy">My philosophy</a>
          </div>
        </div>
      </div></div>
    </header>

    <section class="band" id="philosophy"><div class="wrap">
      ${secHead(1, "Philosophy · 道", esc(PHILOSOPHY.title))}
      <div class="philo">
        <div>
          <p class="statement">${esc(PHILOSOPHY.statement).replace(/Observe and Understand first|Experience|Technology|Ternary/g, (m) => `<em>${m}</em>`)}</p>
          <p class="lead">${esc(PHILOSOPHY.sub)}</p>
        </div>
        <div class="pillars">
          ${PHILOSOPHY.pillars.map((p) => `<div class="pillar panel"><div class="k">${esc(p.key)}</div><h3>${esc(p.name)}</h3><span class="role">${esc(p.role)}</span><p>${esc(p.q)}</p></div>`).join("")}
        </div>
      </div>
      <div class="notes">
        <p class="hud">Notes</p>
        <ul class="beliefs">${PHILOSOPHY.beliefs.map((b, i) => `<li>${pad(i + 1)} · <span>${esc(b.t)}</span>: ${esc(b.d)}</li>`).join("")}</ul>
      </div>
    </div></section>

    <section class="band" id="workflow"><div class="wrap">
      ${secHead(2, "Workflow · 法", "Ten steps, one cycle", "Every project runs through the same loop, from understanding the brief to meeting the authorities, then back to the start.")}
      <div class="flow-wrap">
        <div class="flow-bar">
          <span class="hud" id="flowpos">STEP 01 / ${pad(WORKFLOW.length)}</span>
          <div class="flow-ctrl">
            <button type="button" id="prev" aria-label="Previous step">‹</button>
            <button type="button" id="next" aria-label="Next step">›</button>
          </div>
        </div>
        <ol class="flow" id="flow" tabindex="0" aria-label="Workflow steps, scroll sideways">
          ${WORKFLOW.map((s) => `<li class="step panel${s.n === WORKFLOW.length ? " end" : ""}"><span class="node"></span><span class="num">${pad(s.n)}</span><h3>${esc(s.name)}</h3><p>${esc(s.note)}</p></li>`).join("")}
          <li class="step panel loop"><span class="num">↻</span><h3>Back to 01</h3><p>The cycle restarts for the next iteration.</p></li>
        </ol>
        <div class="progress"><i id="flowbar"></i></div>
      </div>
    </div></section>

    <section class="band" id="work"><div class="wrap">
      ${secHead(3, "Work", "Selected work", "Three disciplines. Open one to see its projects.")}
      <div class="grid feat">${CATEGORIES.map(catCard).join("")}</div>
    </div></section>
    ${footer()}`;

  /* ---------- category ---------- */
  const category = () => {
    const c = CATEGORIES.find((x) => x.id === params.get("c")) || CATEGORIES[0];
    const ci = CATEGORIES.indexOf(c);
    document.title = `${c.title} · ${SITE.name}`;
    return `
      ${nav(c.id)}
      <section class="band"><div class="wrap">
        <div class="crumbs"><a href="index.html#work">Work</a><span>/</span><span>${esc(c.title)}</span></div>
        <div class="page-head">
          <div><p class="hud">CAT.${pad(ci + 1)}</p><h1 style="margin-top:12px">${esc(c.title)}</h1><p class="lead">${esc(c.blurb)}</p></div>
          <div class="count">${pad(c.projects.length)}<span>projects</span></div>
        </div>
        ${c.projects.length ? `<div class="grid ${c.projects.length > 2 ? "three" : ""}">
          ${c.projects.map((p, i) => `
            <a class="card panel" href="project.html?c=${esc(c.id)}&p=${esc(p.id)}">
              <div class="cover">${cover(p, `PRJ.${pad(i + 1)}`)}</div>
              <div class="txt">
                <span class="hud">${pad(i + 1)}${p.year ? ` · ${esc(p.year)}` : ""}</span>
                <h3>${esc(p.title)}</h3>
                <p>${esc(p.summary || "Description coming soon.")}</p>
                <span class="more">View project</span>
              </div>
            </a>`).join("")}
        </div>` : `<div class="panel empty"><p class="hud">// no entries yet</p><p style="margin-top:8px">Projects coming soon.</p></div>`}
      </div></section>
      ${footer()}`;
  };

  /* ---------- project ---------- */
  const project = () => {
    const c = CATEGORIES.find((x) => x.id === params.get("c")) || CATEGORIES[0];
    const i = Math.max(0, c.projects.findIndex((x) => x.id === params.get("p")));
    const p = c.projects[i];
    if (!p) return `${nav(c.id)}<section class="band"><div class="wrap"><div class="panel empty">Project not found.</div></div></section>${footer()}`;
    document.title = `${p.title} · ${SITE.name}`;
    const prev = c.projects[i - 1], next = c.projects[i + 1];
    const link = (x, cls, dir) => (x ? `<a class="panel ${cls}" href="project.html?c=${esc(c.id)}&p=${esc(x.id)}"><span>${dir}</span><b>${esc(x.title)}</b></a>` : "");
    if (p.story && window.renderStory) {
      return `${nav(c.id)}${window.renderStory(c, p, i)}<div class="band"><div class="wrap"><div class="pager" style="margin-top:0">${link(prev, "prev", "← Previous")}${link(next, "next", "Next →")}</div></div></div>${footer()}`;
    }
    return `
      ${nav(c.id)}
      <section class="band"><div class="wrap">
        <div class="crumbs"><a href="index.html#work">Work</a><span>/</span><a href="category.html?c=${esc(c.id)}">${esc(c.title)}</a><span>/</span><span>${esc(p.title)}</span></div>
        <p class="hud">PRJ.${pad(i + 1)} · ${esc(c.title)}</p>
        <h1 style="margin-top:12px">${esc(p.title)}</h1>
        <div class="hero-cover panel">${cover(p)}</div>
        <div class="detail">
          <div class="body">
            <p class="statement">${esc(p.summary || "Project description coming soon.")}</p>
            ${p.body.map((t) => `<p>${esc(t)}</p>`).join("")}
          </div>
          <dl class="meta panel">
            <dt>Category</dt><dd>${esc(c.title)}</dd>
            ${p.year ? `<dt>Year</dt><dd>${esc(p.year)}</dd>` : ""}
            ${p.tags.length ? `<dt>Tags</dt><dd><div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div></dd>` : ""}
          </dl>
        </div>
        <div class="pager">${link(prev, "prev", "← Previous")}${link(next, "next", "Next →")}</div>
      </div></section>
      ${footer()}`;
  };

  const views = { home, category, project };
  $("#app").innerHTML = (views[page] || home)();
  if (page === "project" && window.afterStory && document.querySelector(".st-main")) window.afterStory();

  /* ---------- workflow track: buttons, arrow keys, mouse drag, progress ---------- */
  const flow = $("#flow");
  if (flow) {
    const steps = [...flow.children];
    const prevBtn = $("#prev"), nextBtn = $("#next"), pos = $("#flowpos"), bar = $("#flowbar");
    const stepW = () => steps[0].offsetWidth + 18;
    const update = () => {
      const max = flow.scrollWidth - flow.clientWidth;
      /* coverflow: cards turn in 3D as they move away from the centre */
      const fr = flow.getBoundingClientRect(), mid = fr.left + fr.width / 2;
      steps.forEach((el) => {
        const r = el.getBoundingClientRect();
        const d = Math.max(-1.6, Math.min(1.6, (r.left + r.width / 2 - mid) / fr.width));
        el.style.transform = `perspective(1100px) rotateY(${(-d * 22).toFixed(2)}deg) translateZ(${(-Math.abs(d) * 60).toFixed(1)}px)`;
        el.style.opacity = (1 - Math.min(0.55, Math.abs(d) * 0.4)).toFixed(2);
      });
      const idx = Math.min(WORKFLOW.length, Math.round(flow.scrollLeft / stepW()) + 1);
      steps.forEach((el, k) => el.classList.toggle("active", k === idx - 1));
      pos.textContent = `STEP ${pad(idx)} / ${pad(WORKFLOW.length)}`;
      bar.style.width = `${max > 0 ? Math.max(8, (flow.scrollLeft / max) * 100) : 100}%`;
      prevBtn.disabled = flow.scrollLeft <= 2;
      nextBtn.disabled = flow.scrollLeft >= max - 2;
    };
    const go = (d) => flow.scrollBy({ left: d * stepW(), behavior: "smooth" });
    steps.forEach((el, k) => el.addEventListener("click", () => { if (!moved) flow.scrollTo({ left: k * stepW(), behavior: "smooth" }); }));
    prevBtn.addEventListener("click", () => go(-1));
    nextBtn.addEventListener("click", () => go(1));
    flow.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    });
    flow.addEventListener("scroll", update, { passive: true });
    const flowObserver = new ResizeObserver(update);
    flowObserver.observe(flow);
    let down = false, startX = 0, startL = 0, moved = false;
    flow.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; moved = false; startX = e.clientX; startL = flow.scrollLeft; flow.style.scrollSnapType = "none"; flow.style.cursor = "grabbing"; });
    window.addEventListener("pointermove", (e) => { if (!down) return; if (Math.abs(e.clientX - startX) > 4) moved = true; flow.scrollLeft = startL - (e.clientX - startX); });
    window.addEventListener("pointerup", () => { if (!down) return; down = false; flow.style.scrollSnapType = ""; flow.style.cursor = ""; });
    update();
  }

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;

  /* ---------- decoding text effect ---------- */
  const glyphs = "01<>/\\#+=_-:ΔΣ";
  const scramble = (el) => {
    const final = el.textContent;
    if (reduce || !final.trim()) return;
    let frame = 0;
    const total = 26;
    const tick = () => {
      frame++;
      el.textContent = [...final].map((ch, i) => (ch === " " || i < (frame / total) * final.length ? ch : glyphs[(Math.random() * glyphs.length) | 0])).join("");
      if (frame < total) requestAnimationFrame(tick);
      else el.textContent = final;
    };
    tick();
  };
  document.querySelectorAll(".sec-head h2, .page-head h1").forEach((el) => el.setAttribute("data-scramble", ""));

  /* ---------- reveal on scroll (content is visible without JS) ---------- */
  const revealTargets = document.querySelectorAll(".sec-head, .philo, .notes, .flow-wrap, .grid, .detail, .hero-cover, .foot");
  if (!reduce && "IntersectionObserver" in window) {
    revealTargets.forEach((el) => el.classList.add("reveal"));
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        en.target.querySelectorAll("[data-scramble]").forEach(scramble);
        revealObserver.unobserve(en.target);
      });
    }, { threshold: 0.15 });
    revealTargets.forEach((el) => revealObserver.observe(el));
  }
  document.querySelectorAll(".hero-copy [data-scramble], .page-head [data-scramble], .st-hero [data-scramble]").forEach(scramble);

  /* ---------- 3D tilt + glare on cards ---------- */
  if (finePointer && !reduce) {
    document.querySelectorAll(".card, .pillar, .contact a, .pager a").forEach((el) => {
      el.classList.add("tilt");
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.transform = `perspective(900px) rotateX(${((0.5 - y) * 8).toFixed(2)}deg) rotateY(${((x - 0.5) * 10).toFixed(2)}deg) translateZ(6px)`;
        el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });

    /* ---------- HUD reticle that follows the pointer ---------- */
    const ret = document.createElement("div");
    ret.className = "reticle hide";
    ret.setAttribute("aria-hidden", "true");
    ret.innerHTML = "<i></i><span></span>";
    document.body.appendChild(ret);
    const readout = ret.querySelector("span");
    window.addEventListener("pointermove", (e) => {
      ret.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      ret.classList.remove("hide");
      readout.textContent = `X${String(Math.round(e.clientX)).padStart(4, "0")} Y${String(Math.round(e.clientY + window.scrollY)).padStart(4, "0")}`;
      ret.classList.toggle("on", !!e.target.closest("a, button, .flow, #scene"));
    }, { passive: true });
    document.addEventListener("pointerleave", () => ret.classList.add("hide"));
    document.addEventListener("pointerenter", () => ret.classList.remove("hide"));
  }

  /* ---------- stagger index for animated children ---------- */
  document.querySelectorAll(".pillars, .beliefs, .grid, .flow, .contact").forEach((g) => [...g.children].forEach((c, i) => c.style.setProperty("--i", i)));

  /* ---------- scroll progress bar + section highlight in nav ---------- */
  const prog = document.createElement("div");
  prog.className = "scrollbar";
  prog.setAttribute("aria-hidden", "true");
  document.body.appendChild(prog);
  const spyLinks = [...document.querySelectorAll('.nav a[href^="index.html#"]')];
  const spyTargets = spyLinks.map((a) => document.getElementById(a.getAttribute("href").split("#")[1]));
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    if (page === "home") {
      let cur = -1;
      spyTargets.forEach((t, i) => { if (t && t.getBoundingClientRect().top < innerHeight * 0.4) cur = i; });
      spyLinks.forEach((a, i) => (i === cur ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- magnetic buttons ---------- */
  if (finePointer && !reduce) {
    document.querySelectorAll(".btn, .flow-ctrl button").forEach((b) => {
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * 0.25).toFixed(1)}px, ${((e.clientY - r.top - r.height / 2) * 0.35).toFixed(1)}px)`;
      });
      b.addEventListener("pointerleave", () => { b.style.transform = ""; });
    });
  }

  /* ---------- pillar letters glitch on hover ---------- */
  document.querySelectorAll(".pillar .k").forEach((k) => {
    const final = k.textContent;
    k.closest(".pillar").addEventListener("pointerenter", () => {
      if (reduce) return;
      let n = 0;
      const t = setInterval(() => { k.textContent = n++ < 6 ? glyphs[(Math.random() * glyphs.length) | 0] : final; if (n > 6) clearInterval(t); }, 45);
    });
  });
}
