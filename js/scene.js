/* =========================================================
   3D HERO — the CE2T core as a live, draggable object.
   Three overlapping orbs (Context, Experiential, Technical),
   a red core, two Ternary rings, a particle field and a grid floor.
   Needs three.js (loaded in index.html). Falls back to the SVG.
   ========================================================= */
{
  const host = document.getElementById("scene");
  if (host && window.THREE) {
    const T = window.THREE;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const GREEN = 0x1fd082, RED = 0xff2d47;

    const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    host.innerHTML = "";
    host.appendChild(renderer.domElement);

    const scene = new T.Scene();
    scene.fog = new T.Fog(0x070b09, 10, 26);
    const cam = new T.PerspectiveCamera(38, 1, 0.1, 100);
    cam.position.set(0, 1.4, 10);

    /* --- core group --- */
    const core = new T.Group();
    scene.add(core);
    const orbPos = [[0, 0.9, 0], [-0.8, -0.48, 0.25], [0.8, -0.48, -0.25]];
    const orbs = orbPos.map((p) => {
      const g = new T.Group();
      const fill = new T.Mesh(new T.SphereGeometry(1.18, 32, 32), new T.MeshBasicMaterial({ color: GREEN, transparent: true, opacity: 0.05, depthWrite: false }));
      const wire = new T.Mesh(new T.IcosahedronGeometry(1.25, 2), new T.MeshBasicMaterial({ color: GREEN, wireframe: true, transparent: true, opacity: 0.38 }));
      g.add(fill, wire);
      g.position.set(p[0], p[1], p[2]);
      core.add(g);
      return g;
    });

    const heart = new T.Mesh(new T.IcosahedronGeometry(0.34, 1), new T.MeshBasicMaterial({ color: RED }));
    const heartWire = new T.Mesh(new T.IcosahedronGeometry(0.5, 1), new T.MeshBasicMaterial({ color: RED, wireframe: true, transparent: true, opacity: 0.45 }));
    core.add(heart, heartWire);

    const ringMat = new T.MeshBasicMaterial({ color: GREEN, transparent: true, opacity: 0.55 });
    const ringA = new T.Mesh(new T.TorusGeometry(3, 0.01, 8, 200), ringMat);
    ringA.rotation.x = Math.PI / 2.3;
    const ringB = new T.Mesh(new T.TorusGeometry(3.35, 0.006, 8, 200), ringMat.clone());
    ringB.material.opacity = 0.3;
    ringB.rotation.set(Math.PI / 1.8, 0.45, 0);
    core.add(ringA, ringB);

    /* tick marks on ring A */
    const tickGeo = new T.BoxGeometry(0.02, 0.14, 0.02);
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2;
      const t = new T.Mesh(tickGeo, new T.MeshBasicMaterial({ color: GREEN, transparent: true, opacity: i % 5 ? 0.35 : 0.9 }));
      t.position.set(Math.cos(a) * 3, Math.sin(a) * 3, 0);
      t.rotation.z = a;
      ringA.add(t);
    }
    const sat = new T.Mesh(new T.SphereGeometry(0.08, 16, 16), new T.MeshBasicMaterial({ color: RED }));
    ringA.add(sat);

    /* particles */
    const N = 1100, pts = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const r = 4 + Math.random() * 10, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
      pts[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pts[i * 3 + 1] = r * Math.cos(ph) * 0.6;
      pts[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    }
    const pGeo = new T.BufferGeometry();
    pGeo.setAttribute("position", new T.BufferAttribute(pts, 3));
    const field = new T.Points(pGeo, new T.PointsMaterial({ color: GREEN, size: 0.035, transparent: true, opacity: 0.6 }));
    scene.add(field);

    /* grid floor */
    const grid = new T.GridHelper(60, 60, GREEN, GREEN);
    grid.material.transparent = true;
    grid.material.opacity = 0.22;
    grid.position.y = -3;
    scene.add(grid);

    /* --- labels that follow the orbs --- */
    const labels = [...document.querySelectorAll("[data-orb]")];
    const v = new T.Vector3();

    /* --- interaction: parallax + drag to spin --- */
    let tx = 0, ty = 0, rx = 0, spin = 0, drag = false, lastX = 0, lastY = 0, tilt = 0;
    const hero = host.parentElement;
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      if (drag) { spin += (e.clientX - lastX) * 0.0009; tilt += (e.clientY - lastY) * 0.004; lastX = e.clientX; lastY = e.clientY; }
    });
    host.addEventListener("pointerdown", (e) => { drag = true; lastX = e.clientX; lastY = e.clientY; host.classList.add("grab"); host.setPointerCapture(e.pointerId); });
    const release = () => { drag = false; host.classList.remove("grab"); };
    host.addEventListener("pointerup", release);
    host.addEventListener("pointercancel", release);
    /* scrolling over the core spins it too */
    hero.addEventListener("wheel", (e) => {
      e.preventDefault();
      spin += Math.max(-0.08, Math.min(0.08, (e.deltaY + e.deltaX) * (e.deltaMode === 1 ? 0.012 : 0.0004)));
    }, { passive: false });

    /* --- spin-to-enter: one full turn by the user opens the next stage --- */
    const TURN = Math.PI * 0.9;
    let turned = 0, fired = false, warp = 0, lastP = -1;
    const stageEl = host.closest(".stage");
    window.CORE = { reset() { turned = 0; fired = false; warp = 0; lastP = -1; spin = 0; } };

    /* --- size + pause when off screen --- */
    let W = 1, H = 1, offsetX = 0, running = true;
    const size = () => {
      W = host.clientWidth || 1; H = host.clientHeight || 1;
      renderer.setSize(W, H, false);
      cam.aspect = W / H;
      cam.updateProjectionMatrix();
      offsetX = W > 1100 ? 3.3 : W > 900 ? 2.9 : 0;
      core.position.x = offsetX;
      cam.position.z = W > 900 ? 10 : 11.5;
    };
    const sceneObserver = new ResizeObserver(size);
    sceneObserver.observe(host);
    size();
    const visObserver = new IntersectionObserver(([en]) => { running = en.isIntersecting; });
    visObserver.observe(host);

    const clock = new T.Clock();
    const frame = () => {
      requestAnimationFrame(frame);
      if (!running || (stageEl && !stageEl.classList.contains("on") && !warp)) return;
      const t = clock.getElapsedTime();
      const auto = reduce ? 0 : 0.0022;
      spin *= 0.94;
      core.rotation.y += auto + spin + warp * 0.25;
      if (!fired) {
        turned += Math.abs(spin);
        const p = Math.min(1, turned / TURN);
        if (Math.abs(p - lastP) > 0.004) { lastP = p; document.dispatchEvent(new CustomEvent("core:spin", { detail: p })); }
        if (p >= 1) { fired = true; warp = 0.001; document.dispatchEvent(new CustomEvent("core:enter")); }
      }
      if (warp) warp = Math.min(1, warp + 0.035);
      tilt *= 0.95;
      rx += (ty * 0.35 + tilt - rx) * 0.06;
      core.rotation.x = rx;
      cam.position.x += (tx * 1.4 - cam.position.x) * 0.05;
      cam.position.y += (1.4 - ty * 0.8 - cam.position.y) * 0.05;
      if (warp) {
        cam.position.x += (offsetX - cam.position.x) * warp * 0.2;
        cam.position.z += (2.6 - cam.position.z) * warp * 0.12;
        field.scale.z = 1 + warp * 3;
      } else {
        cam.position.z += ((W > 900 ? 10 : 11.5) - cam.position.z) * 0.08;
        field.scale.z += (1 - field.scale.z) * 0.1;
      }
      cam.lookAt(offsetX * (0.55 + warp * 0.45), 0, 0);
      if (!reduce) {
        orbs.forEach((o, i) => { o.children[1].rotation.y = t * 0.15 * (i + 1); o.children[1].rotation.x = t * 0.07; });
        heart.rotation.set(t * 0.6, t * 0.9, 0);
        heartWire.rotation.set(-t * 0.4, -t * 0.5, 0);
        heart.scale.setScalar(1 + Math.sin(t * 2.2) * 0.08);
        ringB.rotation.z = t * 0.08;
        field.rotation.y = t * 0.01;
      }
      const a = t * 0.5;
      sat.position.set(Math.cos(a) * 3, Math.sin(a) * 3, 0);

      renderer.render(scene, cam);

      labels.forEach((el) => {
        const o = orbs[Number(el.dataset.orb)];
        o.getWorldPosition(v);
        v.project(cam);
        const x = (v.x * 0.5 + 0.5) * W, y = (-v.y * 0.5 + 0.5) * H;
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
    };
    frame();
    host.classList.add("live");
  }
}
