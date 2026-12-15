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
        <li class="nav-city"><a href="index.html#work"><span aria-hidden="true">${page === "home" ? "◆" : "◂"}</span> City</a></li>
        ${CATEGORIES.map((c) => `<li><a href="index.html#work-${esc(c.id)}"${active === c.id ? ' aria-current="page"' : ""}>${esc(c.title)}</a></li>`).join("")}
        <li class="nav-sep" aria-hidden="true"></li>
        <li><a href="index.html#philosophy">Philosophy</a></li>
        <li><a href="index.html#workflow">Workflow</a></li>
        <li class="nav-sep" aria-hidden="true"></li>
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
  const pattern = (seedText, label = "", light = false) => {
    const A = light ? "224,33,59" : "31,208,130", B = light ? "18,168,102" : "255,45,71", BG = light ? "#fbf8f7" : "#0b120e", BH = light ? "#12a866" : "#ff2d47";
    let s = [...seedText].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483647, 7) || 7;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    let shapes = "";
    for (let i = 0; i < 7; i++) {
      const x = Math.round(rnd() * 520) - 40, y = Math.round(rnd() * 260) - 20;
      const w = 50 + Math.round(rnd() * 170), h = 30 + Math.round(rnd() * 110);
      shapes += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="rgba(${A},${(0.03 + rnd() * 0.07).toFixed(3)})" stroke="rgba(${A},.45)" stroke-width="1"/>`;
    }
    const cx = 80 + Math.round(rnd() * 320), cy = 50 + Math.round(rnd() * 170);
    let rings = "";
    for (let r = 30; r < 260; r += 34) rings += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(${A},.14)"/>`;
    const gid = `g-${seedText.replace(/[^a-z0-9-]/gi, "")}`;
    return `<svg viewBox="0 0 480 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><pattern id="${gid}" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="rgba(${A},.09)"/></pattern></defs>
      <rect width="480" height="270" fill="${BG}"/><rect width="480" height="270" fill="url(#${gid})"/>
      ${rings}${shapes}
      <line x1="${cx}" y1="0" x2="${cx}" y2="270" stroke="rgba(${B},.4)" stroke-dasharray="3 5"/>
      <line x1="0" y1="${cy}" x2="480" y2="${cy}" stroke="rgba(${B},.4)" stroke-dasharray="3 5"/>
      <circle class="ping" cx="${cx}" cy="${cy}" r="6" fill="none" stroke="${BH}"/><circle cx="${cx}" cy="${cy}" r="6" fill="${BH}"/>
      ${label ? `<text x="14" y="256" font-family="JetBrains Mono, monospace" font-size="11" fill="rgba(${A},.8)">${esc(label)}</text>` : ""}
    </svg>`;
  };
  const cover = (p, label, light = false) => (p.cover ? `<img src="${esc(p.cover)}" alt="${esc(p.title)}">` : pattern(p.id, label, light));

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
      <div class="cover">${cover(c.projects.find((x) => x.cover) || { id: c.id }, `CAT.${pad(i + 1)}`, true)}</div>
      <div class="txt">
        <span class="hud">${c.projects.length ? `${pad(c.projects.length)} project${c.projects.length === 1 ? "" : "s"}` : "<span class='soon'>Coming soon</span>"}</span>
        <h3>${esc(c.title)}</h3>
        <p>${esc(c.blurb)}</p>
        <span class="more">Explore</span>
      </div>
    </a>`;

  /* ---------- home: three stages (core → philosophy & workflow → work) ---------- */
  /* ---------- sci-fi cards for the three disciplines (SVG, red primary / green secondary) ---------- */
  const catArt = (id) => {
    const R = "#e0213b", G = "#12a866", I = "#161a18";
    const frame = (k, code) => `
      <defs><pattern id="ag-${k}" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="rgba(224,33,59,.08)"/></pattern></defs>
      <rect width="300" height="600" fill="#fbf9f8"/><rect width="300" height="600" fill="url(#ag-${k})"/>
      <g stroke="${R}" stroke-width="1.4" fill="none"><path d="M14 40V14H40M260 14H286V40M286 560V586H260M40 586H14V560"/></g>
      <text x="22" y="574" font-family="JetBrains Mono, monospace" font-size="9" fill="${G}" letter-spacing="1">${code}</text>
      <line class="a-scan" x1="0" x2="300" y1="0" y2="0" stroke="${G}" stroke-opacity=".5"/>`;
    const mono = `font-family="JetBrains Mono, monospace" font-size="9" letter-spacing=".5"`;
    if (id === "archi") {
      /* isometric massing tower with floor plates, dimensions and a sun path */
      const iso = (x, y, z) => [150 + (x - y) * 0.866, 360 + (x + y) * 0.5 - z];
      const pt = (a) => a.map((v) => v.toFixed(1)).join(",");
      const box = (x, y, w, d, z0, h, cls = "") => {
        const t = [iso(x, y, z0 + h), iso(x + w, y, z0 + h), iso(x + w, y + d, z0 + h), iso(x, y + d, z0 + h)];
        const b = [iso(x, y, z0), iso(x + w, y, z0), iso(x + w, y + d, z0), iso(x, y + d, z0)];
        let floors = "";
        for (let z = z0 + 18; z < z0 + h; z += 18) floors += `<polyline points="${pt(iso(x, y + d, z))} ${pt(iso(x + w, y + d, z))} ${pt(iso(x + w, y, z))}" stroke="${R}" stroke-opacity=".28"/>`;
        return `<g class="${cls}"><polygon points="${t.map(pt).join(" ")}" fill="rgba(224,33,59,.10)" stroke="${R}"/>
          <polygon points="${pt(b[1])} ${pt(b[2])} ${pt(t[2])} ${pt(t[1])}" fill="rgba(224,33,59,.05)" stroke="${R}"/>
          <polygon points="${pt(b[3])} ${pt(b[2])} ${pt(t[2])} ${pt(t[3])}" fill="rgba(224,33,59,.02)" stroke="${R}"/>${floors}</g>`;
      };
      return `<svg class="art art-archi" viewBox="0 0 300 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${frame("a", "SYS.ARCH // MASSING.v3")}
        <ellipse class="a-dash" cx="150" cy="380" rx="128" ry="64" fill="none" stroke="${G}" stroke-dasharray="2 6"/>
        <ellipse cx="150" cy="380" rx="100" ry="50" fill="none" stroke="${R}" stroke-opacity=".25"/>
        <g fill="none" stroke-width="1.2">${box(-40, -40, 80, 80, 0, 54)}${box(-30, -30, 50, 50, 54, 126, "a-rise")}${box(-12, -12, 38, 30, 180, 54, "a-rise2")}</g>
        <path d="M40 74 Q150 4 260 74" fill="none" stroke="${G}" stroke-dasharray="3 5"/>
        <circle class="a-sun" r="6" fill="${G}"><animateMotion dur="9s" repeatCount="indefinite" path="M40 74 Q150 4 260 74"/></circle>
        <g stroke="${I}" stroke-opacity=".5"><line x1="262" y1="160" x2="262" y2="360"/><line x1="256" y1="160" x2="268" y2="160"/><line x1="256" y1="360" x2="268" y2="360"/></g>
        <text x="250" y="262" ${mono} fill="${I}" transform="rotate(-90 250 262)" text-anchor="middle">H 28.1 M</text>
        <g ${mono} fill="${R}"><text x="22" y="98">CONTEXT ▸ FORM</text><text x="22" y="112" fill="${G}">SUN · WIND · VIEW</text></g>
        <g ${mono} fill="${I}" fill-opacity=".7" text-anchor="end"><text x="278" y="500">GFA 4,820 M²</text><text x="278" y="514">LVL 01—08</text><text x="278" y="528">PLOT RATIO 2.8</text></g>
      </svg>`;
    }
    if (id === "product") {
      /* exploded object: three layers separating along an axis, with callouts */
      const layer = (y, rx, label, n, cls) => `<g class="${cls}">
        <ellipse cx="150" cy="${y}" rx="${rx}" ry="${rx * 0.34}" fill="rgba(224,33,59,.07)" stroke="${R}" stroke-width="1.3"/>
        <ellipse cx="150" cy="${y + 10}" rx="${rx}" ry="${rx * 0.34}" fill="none" stroke="${R}" stroke-opacity=".4"/>
        <line x1="${150 + rx}" y1="${y}" x2="${150 + rx}" y2="${y + 10}" stroke="${R}" stroke-opacity=".4"/><line x1="${150 - rx}" y1="${y}" x2="${150 - rx}" y2="${y + 10}" stroke="${R}" stroke-opacity=".4"/>
        <polyline points="${150 + rx * 0.7},${y - rx * 0.24} ${236},${y - 34} ${276},${y - 34}" fill="none" stroke="${G}"/><circle cx="${150 + rx * 0.7}" cy="${y - rx * 0.24}" r="2.5" fill="${G}"/>
        <text x="276" y="${y - 40}" ${mono} fill="${G}" text-anchor="end">${n}</text><text x="276" y="${y - 22}" ${mono} fill="${I}" text-anchor="end">${label}</text></g>`;
      return `<svg class="art art-product" viewBox="0 0 300 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${frame("p", "SYS.PROD // EXPLODED.v2")}
        <line x1="150" y1="110" x2="150" y2="500" stroke="${I}" stroke-opacity=".35" stroke-dasharray="4 5"/>
        ${layer(170, 70, "SHELL", "01", "p-l1")}${layer(290, 96, "CORE", "02", "p-l2")}${layer(410, 82, "BASE", "03", "p-l3")}
        <g class="a-spin2"><circle cx="150" cy="290" r="126" fill="none" stroke="${G}" stroke-opacity=".5" stroke-dasharray="1 7"/></g>
        <g ${mono} fill="${R}"><text x="22" y="98">FORM ▸ FUNCTION</text><text x="22" y="112" fill="${G}">USER · MATERIAL · MAKE</text></g>
        <g ${mono} fill="${I}" fill-opacity=".7" text-anchor="end"><text x="278" y="500">TOL ±0.2 MM</text><text x="278" y="514">PARTS 03</text><text x="278" y="528">ITER 012</text></g>
      </svg>`;
    }
    /* research: radar sweep with observation points, a data trace and bars */
    let bars = "", trace = "";
    for (let i = 0; i < 14; i++) { const h = 16 + ((i * 37) % 50); bars += `<rect class="r-bar" style="--d:${i * 90}ms" x="${30 + i * 17}" y="${520 - h}" width="9" height="${h}" fill="${i % 4 ? "rgba(224,33,59,.55)" : G}"/>`; }
    for (let i = 0; i <= 24; i++) trace += `${(20 + i * 10.8).toFixed(1)},${(430 + Math.sin(i * 0.9) * 16 + Math.sin(i * 2.3) * 7).toFixed(1)} `;
    return `<svg class="art art-research" viewBox="0 0 300 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${frame("r", "SYS.OBS // SAMPLE.0042")}
      <g fill="none" stroke="${R}" stroke-opacity=".35"><circle cx="150" cy="230" r="40"/><circle cx="150" cy="230" r="80"/><circle cx="150" cy="230" r="118" stroke-opacity=".6"/>
        <line x1="32" y1="230" x2="268" y2="230"/><line x1="150" y1="112" x2="150" y2="348"/></g>
      <g class="r-sweep"><path d="M150 230 L150 112 A118 118 0 0 1 252 171 Z" fill="url(#rs)"/></g>
      <defs><linearGradient id="rs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${G}" stop-opacity=".45"/><stop offset="1" stop-color="${G}" stop-opacity="0"/></linearGradient></defs>
      ${[[110, 190], [196, 168], [214, 262], [126, 296], [168, 214]].map(([x, y], i) => `<circle class="r-pt" style="--d:${i * 0.6}s" cx="${x}" cy="${y}" r="4" fill="${i === 4 ? R : G}"/><circle class="r-ping" style="--d:${i * 0.6}s" cx="${x}" cy="${y}" r="4" fill="none" stroke="${i === 4 ? R : G}"/>`).join("")}
      <polyline class="r-trace" points="${trace}" fill="none" stroke="${R}" stroke-width="1.4"/>
      ${bars}
      <g ${mono} fill="${R}"><text x="22" y="98">OBSERVE ▸ UNDERSTAND</text><text x="22" y="112" fill="${G}">DATA · PEOPLE · PLACE</text></g>
      <g ${mono} fill="${I}" fill-opacity=".7"><text x="278" y="98" text-anchor="end">N 01°18′</text><text x="278" y="112" text-anchor="end">E 103°50′</text></g>
    </svg>`;
  };

  /* level 1: one column per discipline */
  const contactCol = () => `
      <div class="col contact-col" id="contact">
        <p class="hud">// contact</p>
        <h3>Open to collaboration, internships and conversations about architecture.</h3>
        <div class="contact">
          <a class="panel" href="mailto:${esc(SITE.email)}"><span>Email</span><b>${esc(SITE.email)}</b></a>
          <a class="panel" href="${esc(SITE.linkedin)}" target="_blank" rel="noopener"><span>LinkedIn</span><b>Chew Ting Feng ↗</b></a>
        </div>
        <p class="copy-line">© ${new Date().getFullYear()} ${esc(SITE.name)}</p>
      </div>`;
  const catCols = () => CATEGORIES.map((c, ci) => `
      <a class="col cat" href="category.html?c=${esc(c.id)}" data-cat="${esc(c.id)}">
        <div class="col-img">${catArt(c.id)}</div>
        <span class="col-idx">CAT.${pad(ci + 1)} · ${c.projects.length ? `${pad(c.projects.length)} project${c.projects.length === 1 ? "" : "s"}` : "coming soon"}</span>
        <h3 class="col-title">${esc(c.title)}</h3>
        <div class="col-more"><span class="hud">CAT.${pad(ci + 1)}</span><h4>${esc(c.title)}</h4><p>${esc(c.blurb)}</p><span class="more">Enter</span></div>
      </a>`).join("") + contactCol();

  /* level 2: the projects inside one discipline */
  const projCols = (c) => {
    const ci = CATEGORIES.indexOf(c);
    return `
      <button class="col-sep col-back" type="button" data-back aria-label="Back to all work"><span class="hud">◂ BACK</span><b>${esc(c.title)}</b><span class="n">${pad(c.projects.length)}</span></button>
      ${c.projects.length ? c.projects.map((p, i) => `
      <a class="col" href="project.html?c=${esc(c.id)}&p=${esc(p.id)}">
        <div class="col-img">${cover(p, "", true)}</div>
        <span class="col-idx">PRJ.${pad(i + 1)}${p.year ? ` · ${esc(p.year)}` : ""}</span>
        <h3 class="col-title">${esc(p.title)}</h3>
        <div class="col-more"><span class="hud">CAT.${pad(ci + 1)} · ${esc(c.title)}</span><h4>${esc(p.title)}</h4><p>${esc(p.summary || "Description coming soon.")}</p><span class="more">View project</span></div>
      </a>`).join("") : `
      <div class="col soon">
        <div class="col-img">${pattern(c.id, "", true)}</div>
        <span class="col-idx">// coming soon</span>
        <h3 class="col-title">${esc(c.title)}</h3>
        <div class="col-more"><h4>${esc(c.title)}</h4><p>${esc(c.blurb)} Projects coming soon.</p></div>
      </div>`}`;
  };

  const home = () => `
    ${nav()}
    <main class="stages" id="stages">
      <section class="stage s-core on" data-stage="0" id="core" aria-label="CE2T core">
        <div class="hero3d">
          <div id="scene" aria-label="Interactive 3D model of the CE2T core. Drag to spin it.">${core()}</div>
          <span class="orb-label" data-orb="0">Context</span>
          <span class="orb-label" data-orb="1">Experiential</span>
          <span class="orb-label" data-orb="2">Technical</span>
          <div class="scan" aria-hidden="true"></div>
          <div class="hud-corner tl hud" aria-hidden="true">SYS // CE2T.CORE <b>● ONLINE</b></div>
          <div class="band hero-text"><div class="wrap">
            <div class="hero-copy">
              <p class="hud">// architecture portfolio · singapore</p>
              <h1 data-scramble>${esc(SITE.name)}</h1>
              <p class="lead">${esc(SITE.intro)}</p>
              <div class="actions">
                <button class="btn primary" type="button" data-go="2">View work</button>
                <button class="btn" type="button" data-go="1">My philosophy</button>
              </div>
            </div>
          </div></div>
          <div class="spin-hud" aria-live="polite">
            <div class="spin-ring"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="19"/><circle class="f" id="spinring" cx="22" cy="22" r="19"/></svg><b id="spinpct">0%</b></div>
            <div><p class="hud">SPIN THE CORE ⟲ TO ENTER THE CITY</p><p class="sub">Drag the spheres to spin them</p></div>
          </div>
        </div>
      </section>

      <section class="stage s-philo" data-stage="1" aria-label="Philosophy and workflow">
        <div class="band" id="philosophy"><div class="wrap">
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
        </div></div>

        <div class="band" id="workflow"><div class="wrap">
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
            <p class="flow-note"><span class="hud">// note</span> <a href="#contact">Contact me</a> to know more about my detailed AI Integrated Workflow.</p>
          </div>
        </div></div>

        <div class="band gate-band"><div class="wrap">
          <p class="hud">01 / City · 作品</p>
          <button class="gate" id="gate" type="button" aria-label="Hold to open the project archive">
            <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54"/><circle class="f" id="gatering" cx="60" cy="60" r="54"/><circle class="core" cx="60" cy="60" r="30"/></svg>
            <span>HOLD</span>
          </button>
          <p class="gate-txt">Hold to open the projects</p>
        </div></div>
      </section>

      <section class="stage s-work" data-stage="2" id="work" aria-label="Selected work">
        <div class="work-head">
          <div><p class="hud" id="workpath">01 / City · 作品</p><h2 data-scramble id="worktitle">Selected work</h2></div>
          <div class="work-meta">
            <div class="view-toggle" role="group" aria-label="View"><button type="button" data-view="city" aria-pressed="true">City</button><button type="button" data-view="list" aria-pressed="false">List</button></div>
            <span class="hud" id="colpos">01 / 01</span><span class="hint" id="workhint">DRAG OR SCROLL ⟷</span>
          </div>
        </div>
        <div class="city" id="city" aria-label="Project city"></div>
        <div class="cols" id="cols" tabindex="0" aria-label="Projects, scroll sideways">${catCols()}</div>
        <div class="cols-bar" aria-hidden="true"><i id="colbar"></i></div>
      </section>
    </main>
    <nav class="stage-dots" aria-label="Homepage stages">
      <button type="button" data-go="0" class="on"><i></i><span>00 Core</span></button>
      <button type="button" data-go="2"><i></i><span>01 City · 作品</span></button>
      <button type="button" data-go="1"><i></i><span>02 道 · 法</span></button>
    </nav>
    <div class="warp" id="warp" aria-hidden="true"></div>`;

  /* ---------- category ---------- */
  const category = () => {
    const c = CATEGORIES.find((x) => x.id === params.get("c")) || CATEGORIES[0];
    const ci = CATEGORIES.indexOf(c);
    document.title = `${c.title} · ${SITE.name}`;
    return `
      ${nav(c.id)}
      <section class="band"><div class="wrap">
        <div class="crumbs"><a class="to-city" href="index.html#work-${esc(c.id)}">◂ Back to city</a><span>/</span><span>${esc(c.title)}</span></div>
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
        <div class="crumbs"><a class="to-city" href="index.html#work-${esc(c.id)}">◂ Back to city</a><span>/</span><a href="index.html#work-${esc(c.id)}">${esc(c.title)}</a><span>/</span><span>${esc(p.title)}</span></div>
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
  const revealTargets = document.querySelectorAll(".sec-head, .philo, .flow-wrap, .grid, .detail, .hero-cover, .foot, .gate-band .wrap");
  const stageOn = (el) => { const st = el.closest(".stage"); return !st || st.classList.contains("on"); };
  const revealIn = (el) => {
    if (el.classList.contains("in")) return;
    el.classList.add("in");
    el.querySelectorAll("[data-scramble]").forEach(scramble);
  };
  let revealObserver = null;
  if (!reduce && "IntersectionObserver" in window) {
    revealTargets.forEach((el) => el.classList.add("reveal"));
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting && stageOn(en.target)) revealIn(en.target); });
    }, { threshold: 0.15 });
    revealTargets.forEach((el) => revealObserver.observe(el));
  }
  window.revealStage = (stage) => {
    stage.querySelectorAll(".reveal").forEach((el) => {
      el.classList.remove("in");
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight * 0.92 && r.bottom > 0) requestAnimationFrame(() => requestAnimationFrame(() => revealIn(el)));
    });
    stage.querySelectorAll(".work-head [data-scramble]").forEach(scramble);
  };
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

  /* ---------- scroll progress bar ---------- */
  const prog = document.createElement("div");
  prog.className = "scrollbar";
  prog.setAttribute("aria-hidden", "true");
  document.body.appendChild(prog);
  const setProg = (f) => { prog.style.transform = `scaleX(${Math.max(0, Math.min(1, f))})`; };

  const stagesEl = $("#stages");
  if (!stagesEl) {
    const onScroll = () => { const h = document.documentElement.scrollHeight - innerHeight; setProg(h > 0 ? scrollY / h : 0); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  } else {
    /* ======================= HOMEPAGE STAGES ======================= */
    document.body.classList.add("staged");
    const stages = [...stagesEl.querySelectorAll(".stage")];
    const dots = [...document.querySelectorAll(".stage-dots button")];
    const warp = $("#warp");
    const philo = stages[1], cols = $("#cols");
    const navEl = $(".nav");
    const setNavH = () => document.documentElement.style.setProperty("--navh", `${navEl.offsetHeight}px`);
    new ResizeObserver(setNavH).observe(navEl);
    setNavH();
    const names = ["core", "philosophy", "work"];
    let cur = 0, busy = false;

    const navCurrent = () => {
      const links = [...document.querySelectorAll('.nav a[href^="index.html#"]')];
      links.forEach((a) => a.removeAttribute("aria-current"));
      const cityLink = document.querySelector(".nav-city a");
      if (cityLink) cityLink.toggleAttribute("aria-current", cur === 2);
      if (cur !== 1) return;
      const wf = $("#workflow").getBoundingClientRect().top < innerHeight * 0.4;
      const l = links.find((a) => a.getAttribute("href").endsWith(wf ? "#workflow" : "#philosophy"));
      if (l) l.setAttribute("aria-current", "true");
    };
    const progress = () => {
      if (cur === 1) setProg(philo.scrollTop / Math.max(1, philo.scrollHeight - philo.clientHeight));
      else if (cur === 2) setProg(cols.scrollLeft / Math.max(1, cols.scrollWidth - cols.clientWidth));
      navCurrent();
    };

    const apply = (n, anchor) => {
      stages.forEach((st, i) => { st.classList.toggle("on", i === n); st.toggleAttribute("inert", i !== n); });
      dots.forEach((d) => d.classList.toggle("on", Number(d.dataset.go) === n));
      cur = n;
      document.body.dataset.stage = n;
      history.replaceState(null, "", n ? `#${anchor || names[n]}` : location.pathname + location.search);
      if (n === 1) {
        const t = anchor && document.getElementById(anchor);
        philo.scrollTop = t && anchor !== "philosophy" ? t.offsetTop - 10 : 0;
      }
      if (n === 2 && anchor === "work" && window.CITY && window.CITY.active()) window.openCat(null, true);
      if (n === 2 && anchor === "contact") {
        if (window.CITY && window.CITY.active()) window.CITY.contact(); else cols.scrollLeft = cols.scrollWidth;
      }
      if (n === 0 && window.CORE) window.CORE.reset();
      window.revealStage && window.revealStage(stages[n]);
      if (n === 0) setProg(0);
      progress();
    };

    const go = (n, anchor) => {
      if (busy) return;
      if (n === cur) { apply(n, anchor); return; }
      if (reduce) { apply(n, anchor); return; }
      busy = true;
      const lightWork = !document.body.classList.contains("city-view");
      const kind = n === 2 && lightWork ? "to-light" : cur === 2 && lightWork ? "to-dark" : n > cur ? "zoom-in" : "zoom-out";
      warp.className = `warp ${kind}`;
      void warp.offsetWidth;
      warp.classList.add("run");
      setTimeout(() => apply(n, anchor), 480);
      setTimeout(() => { warp.className = "warp"; busy = false; }, 1050);
    };
    window.goStage = go;
    function openWork(id) {
      if (cur === 2) { window.openCat(id); history.replaceState(null, "", `#work-${id}`); return; }
      go(2, `work-${id}`);
      setTimeout(() => window.openCat(id, true), reduce ? 0 : 480);
    }

    /* buttons, dots and in-page links */
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-go]");
      if (b) { e.preventDefault(); go(Number(b.dataset.go)); return; }
      const a = e.target.closest('a[href^="index.html#"], a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href").split("#")[1];
      const map = { core: 0, philosophy: 1, workflow: 1, work: 2, contact: 2 };
      if (id in map) { e.preventDefault(); go(map[id], id); return; }
      if (id && id.startsWith("work-")) { e.preventDefault(); openWork(id.slice(5)); }
    });

    /* stage 0 → 1: spin the core */
    const ring = $("#spinring"), pct = $("#spinpct");
    const C = 2 * Math.PI * 19;
    ring.style.strokeDasharray = C;
    ring.style.strokeDashoffset = C;
    document.addEventListener("core:spin", (e) => {
      const p = e.detail;
      ring.style.strokeDashoffset = (C * (1 - p)).toFixed(1);
      pct.textContent = `${Math.round(p * 100)}%`;
      if (cur === 0) setProg(p);
    });
    document.addEventListener("core:enter", () => { if (cur === 0) setTimeout(() => go(2), 250); });

    /* stage 1 → 2: hold the gate */
    const gate = $("#gate"), gring = $("#gatering");
    const GC = 2 * Math.PI * 54;
    gring.style.strokeDasharray = GC;
    gring.style.strokeDashoffset = GC;
    let hold = 0, holding = false, raf = 0, last = 0;
    const HOLD_MS = 550;
    const tick = (t) => {
      const dt = last ? t - last : 16; last = t;
      hold = Math.max(0, Math.min(1, hold + (holding ? dt / HOLD_MS : -dt / 400)));
      gring.style.strokeDashoffset = (GC * (1 - hold)).toFixed(1);
      gate.style.setProperty("--h", hold.toFixed(3));
      if (hold >= 1) { holding = false; hold = 0; last = 0; gate.classList.remove("hold"); go(2); gring.style.strokeDashoffset = GC; return; }
      if (holding || hold > 0) raf = requestAnimationFrame(tick); else last = 0;
    };
    const start = (e) => { if (e) e.preventDefault(); holding = true; gate.classList.add("hold"); cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(tick); };
    const stop = () => { holding = false; gate.classList.remove("hold"); };
    gate.addEventListener("pointerdown", start);
    ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => gate.addEventListener(ev, stop));
    gate.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && !e.repeat) start(e); });
    gate.addEventListener("keyup", (e) => { if (e.key === "Enter" || e.key === " ") stop(); });
    gate.addEventListener("contextmenu", (e) => e.preventDefault());

    /* stage 2: vertical wheel scrolls the columns sideways, mouse drag, counter */
    let colItems = [...cols.querySelectorAll(".col")];
    const colpos = $("#colpos"), colbar = $("#colbar");
    const colUpdate = () => {
      const max = cols.scrollWidth - cols.clientWidth;
      const f = max > 0 ? cols.scrollLeft / max : 1;
      colbar.style.width = `${Math.max(6, f * 100)}%`;
      const mid = cols.getBoundingClientRect().left + 120;
      let idx = colItems.findIndex((c) => c.getBoundingClientRect().right > mid);
      if (idx < 0) idx = colItems.length - 1;
      colpos.textContent = `${pad(idx + 1)} / ${pad(colItems.length)}`;
      if (cur === 2) setProg(f);
    };
    cols.addEventListener("scroll", colUpdate, { passive: true });
    stages[2].addEventListener("wheel", (e) => {
      if (e.target.closest("#city")) return;
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      e.preventDefault();
      cols.scrollLeft += e.deltaY * (e.deltaMode === 1 ? 32 : 1);
    }, { passive: false });
    let cdown = false, cx0 = 0, cl0 = 0, cmoved = false;
    cols.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; cdown = true; cmoved = false; cx0 = e.clientX; cl0 = cols.scrollLeft; });
    window.addEventListener("pointermove", (e) => { if (!cdown) return; if (Math.abs(e.clientX - cx0) > 5) { cmoved = true; cols.classList.add("dragging"); } cols.scrollLeft = cl0 - (e.clientX - cx0); });
    window.addEventListener("pointerup", () => { cdown = false; cols.classList.remove("dragging"); });
    cols.addEventListener("click", (e) => { if (cmoved) { e.preventDefault(); e.stopPropagation(); cmoved = false; } }, true);
    cols.addEventListener("dragstart", (e) => e.preventDefault());
    cols.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); cols.scrollBy({ left: 280, behavior: "smooth" }); }
      if (e.key === "ArrowLeft") { e.preventDefault(); cols.scrollBy({ left: -280, behavior: "smooth" }); }
    });
    new ResizeObserver(colUpdate).observe(cols);
    colItems.forEach((c, i) => c.style.setProperty("--i", i));

    /* drill down: disciplines → projects */
    const workpath = $("#workpath"), worktitle = $("#worktitle");
    const showCols = (html, path, title, instant) => {
      cols.classList.add("switching");
      setTimeout(() => {
        cols.innerHTML = html;
        cols.scrollLeft = 0;
        cols.classList.remove("switching");
        colItems = [...cols.querySelectorAll(".col")];
        [...cols.children].forEach((c, i) => c.style.setProperty("--i", i));
        workpath.textContent = path;
        worktitle.textContent = title;
        if (!reduce) scramble(worktitle);
        colUpdate();
        const first = cols.querySelector("a, button");
        if (first && document.activeElement && cols.contains(document.activeElement)) first.focus({ preventScroll: true });
      }, reduce || instant ? 0 : 220);
    };
    window.openCat = (id, instant) => {
      const c = CATEGORIES.find((x) => x.id === id);
      if (window.CITY && window.CITY.active()) {
        if (c) window.CITY.focus(c.id); else window.CITY.reset();
        workpath.textContent = c ? `01 / City · 作品 / ${c.title}` : "01 / City · 作品";
        history.replaceState(null, "", c ? `#work-${c.id}` : "#work");
        document.querySelectorAll('.nav a[href^="index.html#work-"]').forEach((a) => (c && a.getAttribute("href") === `index.html#work-${c.id}` ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
        return;
      }
      if (c) showCols(projCols(c), `01 / City · 作品 / ${c.title}`, c.title, instant);
      else showCols(catCols(), "01 / City · 作品", "Selected work", instant);
      history.replaceState(null, "", c ? `#work-${c.id}` : "#work");
      document.querySelectorAll('.nav a[href^="index.html#work-"]').forEach((a) => (c && a.getAttribute("href") === `index.html#work-${c.id}` ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
    };
    const backToCats = () => window.openCat(null);
    const workEl = stages[2], workhint = $("#workhint");
    const setView = (v) => {
      workEl.classList.toggle("list-mode", v === "list");
      document.body.classList.toggle("city-view", v === "city");
      workEl.querySelectorAll("[data-view]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === v)));
      workhint.textContent = v === "list" ? "DRAG OR SCROLL ⟷" : "DRAG TO PAN · SCROLL TO ZOOM";
      worktitle.textContent = v === "list" ? "Selected work" : "Project city";
      colUpdate();
    };
    workEl.addEventListener("click", (e) => { const b = e.target.closest("[data-view]"); if (b) setView(b.dataset.view); });
    const phone = matchMedia("(max-width: 600px), (pointer: coarse) and (max-width: 900px)");
    setView(phone.matches ? "list" : "city");
    phone.addEventListener("change", (e) => { if (e.matches) setView("list"); });
    cols.addEventListener("click", (e) => {
      if (e.defaultPrevented) return;
      const cat = e.target.closest(".col.cat");
      if (cat) { e.preventDefault(); window.openCat(cat.dataset.cat); return; }
      if (e.target.closest("[data-back]")) { e.preventDefault(); backToCats(); }
    });

    philo.addEventListener("scroll", progress, { passive: true });

    /* keyboard: page up/down style stage jumps when not typing */
    document.addEventListener("keydown", (e) => {
      if (e.target.closest("input, textarea, .flow, #cols, #gate")) return;
      if (cur === 0 && (e.key === "ArrowDown" || e.key === "PageDown")) { e.preventDefault(); go(2); }
    });

    /* start on the stage named in the address (e.g. links back from a project page) */
    const h = location.hash.slice(1);
    const startMap = { philosophy: 1, workflow: 1, work: 2, contact: 2 };
    if (h.startsWith("work-")) { apply(2, h); window.openCat(h.slice(5), true); }
    else apply(startMap[h] ?? 0, h || undefined);
    window.addEventListener("hashchange", () => {
      const k = location.hash.slice(1);
      if (k.startsWith("work-")) openWork(k.slice(5));
      else if (k in startMap) go(startMap[k], k); else if (!k) go(0);
    });
    stages.forEach((st) => st.classList.add("ready"));
  }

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
