/* =========================================================
   PROJECT CITY — explorable 3D model city of the work (three.js, desktop)
   Districts: Architecture (one 3D model per project), Product Design and
   Research (under construction), CE2T plaza (philosophy), contact tower.
   ========================================================= */
(() => {
  const host = document.getElementById("city");
  if (!host || typeof CATEGORIES === "undefined") return;
  const T = window.THREE;
  const work = host.closest(".s-work");
  const noCity = () => { if (work) work.classList.add("list-mode"); document.body.classList.remove("city-view"); };
  if (!T) { noCity(); return; }

  const RED = 0xff2d47, GREEN = 0x1fd082, INK = 0x1fd082, BG = 0x070b09;
  const FILL_G = 0x0a1912, FILL_R = 0x1c0a0e;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad2 = (n) => String(n).padStart(2, "0");
  const arch = CATEGORIES.find((c) => c.id === "archi");

  /* ---------- layout (world units, ground = x/z) ---------- */
  const D = {
    archi: { x: -250, z: 30, w: 240, d: 240 },
    product: { x: 40, z: -250, w: 170, d: 150 },
    research: { x: 250, z: 50, w: 150, d: 150 },
    contact: { x: 130, z: 250, w: 90, d: 90 },
  };
  const slots = [[-60, -60], [60, -60], [-60, 60], [60, 60]];

  /* ---------- scene ---------- */
  let renderer;
  try { renderer = new T.WebGLRenderer({ antialias: true }); } catch (e) { noCity(); return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.setClearColor(BG, 1);
  renderer.domElement.className = "c-gl";
  host.appendChild(renderer.domElement);

  const scene = new T.Scene();
  const cam = new T.OrthographicCamera(-1, 1, 1, -1, -2000, 4000);
  const target = new T.Vector3(0, 0, 40), goal = new T.Vector3(0, 0, 40);
  let zoom = 1, goalZoom = 1;
  const VIEW = 560;

  /* hologram ground: faint green grid + drifting particles, same language as the core */
  const grid = new T.GridHelper(1400, 35, GREEN, GREEN);
  grid.material.transparent = true; grid.material.opacity = 0.12; grid.position.y = 0.05; scene.add(grid);
  const fine = new T.GridHelper(1400, 140, GREEN, GREEN);
  fine.material.transparent = true; fine.material.opacity = 0.035; fine.position.y = 0.02; scene.add(fine);
  const dust = (() => {
    const n = 260, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { pos[i * 3] = (Math.random() - 0.5) * 1200; pos[i * 3 + 1] = Math.random() * 260; pos[i * 3 + 2] = (Math.random() - 0.5) * 1200; }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(pos, 3));
    return new T.Points(g, new T.PointsMaterial({ color: GREEN, size: 2, sizeAttenuation: false, transparent: true, opacity: 0.55 }));
  })();
  scene.add(dust);
  const scan = new T.Mesh(new T.RingGeometry(98, 100, 96), new T.MeshBasicMaterial({ color: GREEN, transparent: true, opacity: 0.4, side: T.DoubleSide, depthWrite: false }));
  scan.rotation.x = -Math.PI / 2; scan.position.y = 0.3; scene.add(scan);

  /* ---------- helpers: hologram materials — dark translucent fill, glowing edges ---------- */
  const mats = {};
  const mat = (color, o = {}) => {
    const k = color + JSON.stringify(o);
    if (mats[k]) return mats[k];
    const glow = o.emissive !== undefined;
    return (mats[k] = new T.MeshBasicMaterial({ color, transparent: !glow, opacity: glow ? 1 : (o.opacity ?? 0.9), side: o.side ?? T.FrontSide }));
  };
  const edgeMats = {};
  const edgeMat = (c, op = 1) => edgeMats[c + "_" + op] || (edgeMats[c + "_" + op] = new T.LineBasicMaterial({ color: c, transparent: op < 1, opacity: op }));
  const solid = (geo, color, edge = GREEN, o = {}, eop = 1) => {
    const g = new T.Group();
    const fill = o.glass ? GREEN : color === "glow" ? edge : edge === RED ? FILL_R : FILL_G;
    const m = new T.Mesh(geo, mat(fill, o.glass ? { opacity: 0.14, side: o.side } : color === "glow" ? { emissive: 1 } : { side: o.side }));
    g.add(m);
    if (edge !== null) g.add(new T.LineSegments(new T.EdgesGeometry(geo, 25), edgeMat(edge, eop)));
    return g;
  };
  const wireDome = (r, edge) => {
    const g = solid(new T.SphereGeometry(r, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0, edge);
    g.add(new T.Mesh(new T.SphereGeometry(r + 0.3, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), new T.MeshBasicMaterial({ color: edge, wireframe: true, transparent: true, opacity: 0.55 })));
    return g;
  };
  const boxAt = (w, h, d, x, y, z, color = 0, edge = GREEN, o, eop) => {
    const b = solid(new T.BoxGeometry(w, h, d), color, edge, o, eop);
    b.position.set(x, y + h / 2, z);
    return b;
  };
  const cyl = (rt, rb, h, x, y, z, color, edge = GREEN, seg = 40) => {
    const c = solid(new T.CylinderGeometry(rt, rb, h, seg), color, edge);
    c.position.set(x, y + h / 2, z);
    return c;
  };

  /* ---------- the project models ---------- */
  const models = {
    /* layered strata stepping like a shoal */
    "strata-shoal": () => {
      const g = new T.Group();
      [70, 56, 42, 28].forEach((s, i) => g.add(boxAt(s, 14, s * 0.8, i * 5 - 8, i * 14, i * 3 - 4, 0, i === 3 ? RED : GREEN)));
      return g;
    },
    /* Marsception: terraced fluid hill with a habitat dome */
    marsception: () => {
      const g = new T.Group();
      [[46, 52], [36, 44], [26, 34]].forEach(([rt, rb], i) => g.add(cyl(rt, rb, 12, 0, i * 12, 0, 0)));
      const dome = wireDome(20, RED);
      dome.position.y = 36; g.add(dome);
      return g;
    },
    /* Frame Adventure: a white frame around a green glass volume */
    "frame-adventure": () => {
      const g = new T.Group();
      g.add(boxAt(46, 38, 46, 0, 0, 0, 0, GREEN, { glass: true }));
      [[-33, -33], [33, -33], [-33, 33], [33, 33]].forEach(([x, z]) => g.add(boxAt(5, 46, 5, x, 0, z)));
      g.add(boxAt(72, 4, 5, 0, 46, -33)); g.add(boxAt(72, 4, 5, 0, 46, 33));
      g.add(boxAt(5, 4, 72, -33, 46, 0)); g.add(boxAt(5, 4, 72, 33, 46, 0));
      return g;
    },
    /* Forge: podium + terracotta majolica tower with vertical fins */
    forge: () => {
      const g = new T.Group();
      g.add(boxAt(70, 16, 70, 0, 0, 0));
      g.add(boxAt(48, 96, 48, 0, 16, 0, 0, RED));
      for (let i = -2; i <= 2; i++) {
        g.add(boxAt(2.5, 92, 4, i * 9.5, 18, 25, 0, RED, {}, 0.45));
        g.add(boxAt(4, 92, 2.5, 25, 18, i * 9.5, 0, RED, {}, 0.45));
      }
      return g;
    },
  };
  const fallbackModel = () => { const g = new T.Group(); g.add(boxAt(56, 48, 56, 0, 0, 0)); return g; };

  const places = [];
  const addPlace = (obj, meta) => { obj.userData = { ...meta, baseY: obj.position.y, lift: 0 }; scene.add(obj); places.push(obj); return obj; };

  /* district plates */
  const plate = (p, edge, dashed) => {
    const geo = new T.BoxGeometry(p.w, 2, p.d);
    const m = new T.Mesh(geo, mat(edge === RED ? 0x12080a : 0x08140e, { opacity: 0.85 })); m.position.set(p.x, 1, p.z); scene.add(m);
    const e = new T.LineSegments(new T.EdgesGeometry(geo), dashed ? new T.LineDashedMaterial({ color: edge, dashSize: 6, gapSize: 6 }) : edgeMat(edge, 0.6));
    if (dashed) e.computeLineDistances();
    e.position.copy(m.position); scene.add(e);
  };
  plate(D.archi, RED); plate(D.product, GREEN, true); plate(D.research, GREEN, true); plate(D.contact, GREEN, true);

  /* roads with moving traffic */
  const traffic = [];
  Object.values(D).forEach((p) => {
    const len = Math.hypot(p.x, p.z), ang = Math.atan2(p.z, p.x);
    const road = new T.Mesh(new T.BoxGeometry(len, 0.6, 14), mat(0x0b1a13, { opacity: 0.9 }));
    road.position.set(p.x / 2, 0.3, p.z / 2); road.rotation.y = -ang; scene.add(road);
    const re = new T.LineSegments(new T.EdgesGeometry(road.geometry), edgeMat(GREEN, 0.3)); re.position.copy(road.position); re.rotation.copy(road.rotation); scene.add(re);
    for (let i = 0; i < 3; i++) {
      const dot = new T.Mesh(new T.SphereGeometry(2.2, 10, 8), mat(GREEN, { emissive: GREEN, emissiveIntensity: 0.4 }));
      dot.userData = { from: new T.Vector3(0, 2.5, 0), to: new T.Vector3(p.x, 2.5, p.z), t: i / 3 };
      scene.add(dot); traffic.push(dot);
    }
  });

  /* Architecture buildings */
  (arch ? arch.projects : []).forEach((p, i) => {
    const g = (models[p.id] || fallbackModel)();
    const [ox, oz] = slots[i % 4];
    g.position.set(D.archi.x + ox, 2, D.archi.z + oz);
    addPlace(g, { kind: "project", pid: p.id, href: `project.html?c=archi&p=${encodeURIComponent(p.id)}` });
  });

  /* CE2T plaza: three wire spheres around a red core */
  const plaza = new T.Group();
  plaza.add(cyl(90, 92, 3, 0, 0, 0, 0, GREEN, 64));
  const orbs = new T.Group(); orbs.position.y = 52;
  [[0, 16, 0], [-14, -8, 0], [14, -8, 0]].forEach(([x, y, z]) => {
    const s = new T.Mesh(new T.IcosahedronGeometry(22, 1), new T.MeshBasicMaterial({ color: GREEN, wireframe: true, transparent: true, opacity: 0.55 }));
    s.position.set(x, y, z); orbs.add(s);
  });
  const coreBall = new T.Mesh(new T.SphereGeometry(7, 24, 16), mat(RED, { emissive: RED, emissiveIntensity: 0.35 }));
  orbs.add(coreBall); plaza.add(orbs);
  const ring = new T.Mesh(new T.TorusGeometry(70, 0.8, 6, 96), new T.MeshBasicMaterial({ color: GREEN }));
  ring.rotation.x = Math.PI / 2; ring.position.y = 4; plaza.add(ring);
  addPlace(plaza, { kind: "plaza" });

  /* Product Design: scaffold, a started block and a crane */
  const product = new T.Group();
  const scaff = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(44, 44, 44)), edgeMat(GREEN, 0.7));
  scaff.position.set(-30, 22, -10); product.add(scaff);
  for (let y = 11; y < 44; y += 11) { const l = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(44, 0.1, 44)), edgeMat(GREEN, 0.35)); l.position.set(-30, y, -10); product.add(l); }
  const scaffHit = new T.Mesh(new T.BoxGeometry(44, 44, 44), new T.MeshBasicMaterial({ visible: false })); scaffHit.position.copy(scaff.position); product.add(scaffHit);
  product.add(boxAt(40, 18, 40, 30, 0, -10, 0, GREEN, { glass: true }));
  product.add(boxAt(3, 120, 3, 20, 0, 40, 0, GREEN));
  const jib = new T.Group(); jib.position.set(20, 120, 40);
  jib.add(boxAt(100, 3, 3, 25, 0, 0, 0, GREEN));
  jib.add(boxAt(8, 6, 8, 60, -34, 0, "glow", RED));
  jib.add(new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(60, 0, 0), new T.Vector3(60, -28, 0)]), edgeMat(INK)));
  product.add(jib);
  product.position.set(D.product.x, 2, D.product.z);
  addPlace(product, { kind: "district", cat: "product" });

  /* Research: observatory with a sweeping dish */
  const research = new T.Group();
  research.add(cyl(26, 28, 40, 0, 0, 0, 0, GREEN));
  const obs = wireDome(26, GREEN); obs.position.y = 40; research.add(obs);
  const dish = new T.Group(); dish.position.set(0, 66, 0);
  const dishM = solid(new T.CylinderGeometry(14, 2, 6, 24, 1, true), 0, RED, { side: T.DoubleSide }); dishM.rotation.z = 0.9; dishM.position.x = 6; dish.add(dishM);
  research.add(dish);
  const scaff2 = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(30, 26, 30)), edgeMat(GREEN, 0.7)); scaff2.position.set(50, 13, 40); research.add(scaff2);
  research.position.set(D.research.x, 2, D.research.z);
  addPlace(research, { kind: "district", cat: "research" });

  /* Contact: antenna tower sending signals */
  const contact = new T.Group();
  contact.add(boxAt(30, 18, 30, 0, 0, 0));
  contact.add(boxAt(9, 112, 9, 0, 18, 0, 0, RED));
  const tip = new T.Mesh(new T.SphereGeometry(5, 16, 12), mat(RED, { emissive: RED, emissiveIntensity: 0.5 })); tip.position.y = 136; contact.add(tip);
  const waves = [0, 1].map((i) => { const w = new T.Mesh(new T.TorusGeometry(6, 0.6, 6, 40), new T.MeshBasicMaterial({ color: RED, transparent: true })); w.position.y = 136; w.rotation.x = Math.PI / 2; w.userData.o = i * 0.5; contact.add(w); return w; });
  contact.position.set(D.contact.x, 2, D.contact.z);
  addPlace(contact, { kind: "contact" });

  /* ---------- overlay UI ---------- */
  host.insertAdjacentHTML("beforeend", `
    <div class="c-labels" aria-hidden="true">
      <div class="c-lab" data-at="archi"><b>ARCHITECTURE</b><span>${pad2(arch ? arch.projects.length : 0)} projects</span></div>
      <div class="c-lab" data-at="product"><b>PRODUCT DESIGN</b><span>under construction</span></div>
      <div class="c-lab" data-at="research"><b>OBSERVATION &amp; RESEARCH</b><span>under construction</span></div>
      <div class="c-lab" data-at="contact"><b>CONTACT</b></div>
      <div class="c-lab" data-at="plaza"><b>CE2T PLAZA</b><span>道 · 法</span></div>
    </div>
    <div class="c-hud">
      <p class="hud">CITY.MAP // CE2T</p>
      <p class="c-quest"><b id="cfound">0</b> / <span id="ctotal">0</span> places discovered</p>
      <div class="c-xp"><i id="cxp"></i></div>
    </div>
    <div class="c-ctrl">
      <button type="button" data-z="1" aria-label="Zoom in">+</button>
      <button type="button" data-z="-1" aria-label="Zoom out">−</button>
      <button type="button" data-r="1" aria-label="Rotate view">↻</button>
      <button type="button" data-z="0" aria-label="Reset view">⟲</button>
    </div>
    <nav class="sr-only" aria-label="Places in the project city">
      ${(arch ? arch.projects : []).map((p) => `<a href="project.html?c=archi&amp;p=${esc(p.id)}">${esc(p.title)}</a>`).join("")}
      <a href="#philosophy" data-go="1">CE2T plaza: philosophy and workflow</a>
      <a href="#work-product">Product Design district</a><a href="#work-research">Observation and Research district</a><a href="#contact">Contact</a>
    </nav>
    <div class="c-tip" id="ctip" role="status" aria-live="polite"></div>
    <aside class="c-panel" id="cpanel" aria-label="District"></aside>`);
  const labelPos = {
    archi: new T.Vector3(D.archi.x + 60, 0, D.archi.z + 130),
    product: new T.Vector3(D.product.x + 40, 0, D.product.z + 85),
    research: new T.Vector3(D.research.x + 40, 0, D.research.z + 85),
    contact: new T.Vector3(D.contact.x + 20, 0, D.contact.z + 55),
    plaza: new T.Vector3(105, 0, -15),
  };
  const labels = [...host.querySelectorAll(".c-lab")];

  /* ---------- camera ---------- */
  let W = 1, H = 1, spin = Math.PI / 4, goalSpin = Math.PI / 4;
  const size = () => { W = host.clientWidth || 1; H = host.clientHeight || 1; renderer.setSize(W, H, false); };
  const placeCam = () => {
    const a = W / H, h = VIEW / zoom;
    Object.assign(cam, { left: -h * a / 2, right: h * a / 2, top: h / 2, bottom: -h / 2 });
    const r = 1000;
    cam.position.set(target.x + Math.cos(spin) * r * 0.72, target.y + r * 0.69, target.z + Math.sin(spin) * r * 0.72);
    cam.lookAt(target);
    cam.updateProjectionMatrix();
  };
  new ResizeObserver(() => { size(); placeCam(); }).observe(host);
  size(); placeCam();

  const ray = new T.Raycaster(), ndc = new T.Vector2(), plane = new T.Plane(new T.Vector3(0, 1, 0), 0);
  const setNdc = (cx, cy) => {
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, cam);
  };
  const groundAt = (cx, cy) => { setNdc(cx, cy); const p = new T.Vector3(); ray.ray.intersectPlane(plane, p); return p; };
  const pick = (cx, cy) => {
    setNdc(cx, cy);
    const hit = ray.intersectObjects(places, true).find((h) => h.object.isMesh);
    if (!hit) return null;
    let o = hit.object; while (o && !places.includes(o)) o = o.parent; return o;
  };

  /* pan by dragging, zoom with the wheel */
  let drag = null, moved = false;
  const cvs = renderer.domElement;
  cvs.addEventListener("pointerdown", (e) => { drag = { start: groundAt(e.clientX, e.clientY) }; moved = false; });
  window.addEventListener("pointermove", (e) => {
    if (drag) {
      const now = groundAt(e.clientX, e.clientY);
      if (!moved && now.distanceTo(drag.start) > 4 / zoom) { moved = true; host.classList.add("dragging"); hover(null); }
      if (moved) { target.add(drag.start.clone().sub(now)); goal.copy(target); placeCam(); drag.start = groundAt(e.clientX, e.clientY); }
      return;
    }
    if (e.target === cvs) hover(pick(e.clientX, e.clientY));
  });
  window.addEventListener("pointerup", () => { drag = null; host.classList.remove("dragging"); });
  cvs.addEventListener("pointerleave", () => { if (!drag) hover(null); });
  cvs.addEventListener("wheel", (e) => { e.preventDefault(); goalZoom = Math.max(0.7, Math.min(3.2, goalZoom * (e.deltaY < 0 ? 1.12 : 1 / 1.12))); }, { passive: false });
  cvs.addEventListener("click", (e) => { if (moved) return; const o = pick(e.clientX, e.clientY); if (o) activate(o); });
  host.querySelector(".c-ctrl").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.r) { goalSpin += Math.PI / 2; return; }
    const z = Number(b.dataset.z);
    if (z === 0) CITY.reset(); else goalZoom = Math.max(0.7, Math.min(3.2, goalZoom * (z > 0 ? 1.3 : 1 / 1.3)));
  });

  /* ---------- discovery ---------- */
  const idOf = (o) => o.userData.pid || o.userData.cat || o.userData.kind;
  const key = "ce2t-city-found";
  let found = [];
  try { found = JSON.parse(localStorage.getItem(key) || "[]"); } catch (e) { found = []; }
  const hud = () => {
    host.querySelector("#cfound").textContent = found.length;
    host.querySelector("#ctotal").textContent = places.length;
    host.querySelector("#cxp").style.width = `${(found.length / places.length) * 100}%`;
  };
  const discover = (o) => {
    const id = idOf(o); if (found.includes(id)) return;
    found.push(id);
    try { localStorage.setItem(key, JSON.stringify(found)); } catch (e) { /* storage may be blocked */ }
    hud();
  };
  hud();

  /* ---------- hover tooltip ---------- */
  const tipEl = host.querySelector("#ctip");
  let hovered = null;
  const info = (o) => {
    const u = o.userData;
    if (u.pid) { const p = arch.projects.find((x) => x.id === u.pid); return { k: `ARCHITECTURE${p.year ? " · " + p.year : ""}`, t: p.title, s: p.summary || "Description coming soon.", img: p.cover, cta: "Enter project" }; }
    if (u.cat) { const c = CATEGORIES.find((x) => x.id === u.cat); return { k: "UNDER CONSTRUCTION", t: c.title, s: c.blurb, cta: "Visit district" }; }
    if (u.kind === "contact") return { k: "CONTACT TOWER", t: "Send a signal", s: "Email and LinkedIn.", cta: "Open contact" };
    return { k: "CE2T PLAZA", t: "道 · 法", s: "The philosophy and the ten-step workflow behind every project.", cta: "Enter plaza" };
  };
  const screenOf = (v) => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H]; };
  function hover(o) {
    if (o === hovered) return;
    hovered = o;
    cvs.style.cursor = o ? "pointer" : "";
    if (!o) { tipEl.classList.remove("on"); return; }
    const d = info(o);
    tipEl.innerHTML = `${d.img ? `<img src="${esc(d.img)}" alt="">` : ""}<span class="hud">${esc(d.k)}</span><b>${esc(d.t)}</b><p>${esc(d.s)}</p><span class="more">${esc(d.cta)}</span>`;
    discover(o);
    placeTip();
    tipEl.classList.add("on");
  }
  const tmpBox = new T.Box3();
  function placeTip() {
    if (!hovered) return;
    tmpBox.setFromObject(hovered);
    const top = new T.Vector3((tmpBox.min.x + tmpBox.max.x) / 2, tmpBox.max.y, (tmpBox.min.z + tmpBox.max.z) / 2);
    const [x, y] = screenOf(top), th = tipEl.offsetHeight || 220;
    const above = y - 14 >= th + 10;
    tipEl.classList.toggle("below", !above);
    tipEl.style.left = `${Math.max(150, Math.min(W - 150, x))}px`;
    tipEl.style.top = `${above ? y - 14 : Math.min(H - th - 10, screenOf(new T.Vector3(top.x, 0, top.z))[1] + 14)}px`;
  }
  const activate = (o) => {
    const u = o.userData;
    if (u.href) { location.href = u.href; return; }
    if (u.kind === "plaza") { if (window.goStage) window.goStage(1); return; }
    if (u.kind === "contact") { CITY.contact(); return; }
    if (u.cat) { if (window.openCat) window.openCat(u.cat); else CITY.focus(u.cat); }
  };

  /* ---------- district focus + side panel ---------- */
  const panel = host.querySelector("#cpanel");
  const flyTo = (x, z, zz) => { goal.set(x, 0, z); goalZoom = zz; };
  const openPanel = (html) => {
    panel.innerHTML = `<button class="c-x" type="button" aria-label="Back to the city">← City</button>${html}`;
    panel.classList.add("on");
    panel.querySelector(".c-x").addEventListener("click", () => { CITY.reset(); history.replaceState(null, "", "#work"); });
  };
  const CITY = window.CITY = {
    active: () => host.offsetParent !== null && !(work && work.classList.contains("list-mode")),
    reset() { flyTo(0, 40, 1); panel.classList.remove("on"); },
    contact() {
      flyTo(D.contact.x + 40, D.contact.z - 10, 2.2);
      openPanel(`<span class="hud">CONTACT TOWER</span><h3>Send a signal</h3><p>Open to collaboration, internships and conversations about architecture.</p>
        <div class="contact"><a class="panel" href="mailto:${esc(SITE.email)}"><span>Email</span><b>${esc(SITE.email)}</b></a>
        <a class="panel" href="${esc(SITE.linkedin)}" target="_blank" rel="noopener"><span>LinkedIn</span><b>Chew Ting Feng ↗</b></a></div>`);
      const o = places.find((p) => p.userData.kind === "contact"); if (o) discover(o);
    },
    focus(id) {
      const c = CATEGORIES.find((x) => x.id === id), p = D[id];
      if (!c || !p) { CITY.reset(); return; }
      flyTo(p.x + 55, p.z - 20, id === "archi" ? 1.9 : 2.2);
      openPanel(`<span class="hud">DISTRICT · ${esc(c.title.toUpperCase())}</span><h3>${esc(c.title)}</h3><p>${esc(c.blurb)}</p>
        ${c.projects.length ? `<ol>${c.projects.map((q, i) => `<li><a href="project.html?c=${esc(c.id)}&amp;p=${esc(q.id)}"><span>${pad2(i + 1)}</span>${esc(q.title)}</a></li>`).join("")}</ol>`
          : `<p class="c-soon">Under construction. Projects coming soon.</p>`}`);
      const o = places.find((q) => q.userData.cat === id); if (o) discover(o);
    },
  };

  /* ---------- render loop (only while the city is on screen) ---------- */
  const stage = host.closest(".stage");
  let last = performance.now(), visible = true;
  new IntersectionObserver((en) => { visible = en[0].isIntersecting; }).observe(host);
  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const k = 1 - Math.pow(0.001, dt);
    if (!drag) target.lerp(goal, k);
    zoom += (goalZoom - zoom) * k; spin += (goalSpin - spin) * k;
    placeCam();
    const t = now / 1000;
    places.forEach((o) => {
      const want = o === hovered ? 10 : 0;
      o.userData.lift += (want - o.userData.lift) * Math.min(1, dt * 10);
      o.position.y = o.userData.baseY + o.userData.lift;
    });
    if (!reduce) {
      orbs.rotation.y = t * 0.6; orbs.position.y = 52 + Math.sin(t * 1.6) * 3;
      jib.rotation.y = Math.sin(t * 0.5) * 0.6;
      dish.rotation.y = t * 0.9;
      dust.rotation.y = t * 0.015;
      const sf = (t * 0.22) % 1; scan.scale.setScalar(1 + sf * 4.5); scan.material.opacity = 0.45 * (1 - sf);
      waves.forEach((w) => { const f = (t * 0.6 + w.userData.o) % 1; w.scale.setScalar(1 + f * 5); w.material.opacity = 1 - f; });
      traffic.forEach((d) => { d.userData.t = (d.userData.t + dt * 0.18) % 1; d.position.lerpVectors(d.userData.from, d.userData.to, d.userData.t); });
    }
    renderer.render(scene, cam);
    labels.forEach((l) => { const [x, y] = screenOf(labelPos[l.dataset.at]); l.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, 0)`; });
    placeTip();
  };
  const loop = (now) => {
    requestAnimationFrame(loop);
    if (!visible || (stage && !stage.classList.contains("on")) || !CITY.active()) { last = now; return; }
    frame(now);
  };
  traffic.forEach((d) => d.position.lerpVectors(d.userData.from, d.userData.to, d.userData.t));
  window.CITY_FRAME = frame;
  requestAnimationFrame(loop);

  /* arriving from a link such as index.html#work-archi or #contact */
  const h = location.hash.slice(1);
  if (CITY.active()) {
    if (h.startsWith("work-")) CITY.focus(h.slice(5));
    else if (h === "contact") CITY.contact();
  }
})();
