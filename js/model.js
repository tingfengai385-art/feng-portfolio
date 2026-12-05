/* =========================================================
   PROJECT 3D VIEWER — loads a .glb model into #model.
   Orbit (drag), zoom (scroll / pinch), auto-rotate, wireframe.
   Needs three.js + GLTFLoader + OrbitControls (project.html).
   Note: a .glb only loads through a web server (Live Server or
   the published site), not by double-clicking the html file.
   ========================================================= */
{
  const host = document.getElementById("model");
  const params = new URLSearchParams(location.search);
  const story = window.STORIES && window.STORIES[params.get("p")];
  const status = host && host.querySelector(".model-status");
  const fail = (msg) => { if (status) status.textContent = msg; };

  if (host && story && story.model) {
    if (!window.THREE || !THREE.GLTFLoader || !THREE.OrbitControls) fail("3D viewer needs an internet connection.");
    else {
      const T = THREE;
      const mars = story.theme === "mars", forge = story.theme === "forge", light = mars || forge;
      const GREEN = mars ? 0xff5a3c : forge ? 0xc0643a : 0x1fd082, RED = mars ? 0xffb199 : forge ? 0xe3a47e : 0xff2d47;
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      renderer.outputEncoding = T.sRGBEncoding;
      host.appendChild(renderer.domElement);

      const scene = new T.Scene();
      scene.fog = new T.Fog(light ? 0xffffff : 0x070b09, 120, 320);
      const cam = new T.PerspectiveCamera(35, 1, 0.5, 2000);
      scene.add(new T.HemisphereLight(0xfff2ea, 0x2a1210, 0.7));
      const sun = new T.DirectionalLight(0xffe2d0, 1.0);
      sun.position.set(80, 120, 60);
      scene.add(sun);
      const rim = new T.DirectionalLight(0xff6a50, 0.35);
      rim.position.set(-90, 40, -80);
      scene.add(rim);

      const grid = new T.GridHelper(400, 80, GREEN, GREEN);
      grid.material.transparent = true;
      grid.material.opacity = light ? 0.22 : 0.14;
      scene.add(grid);
      const ring = new T.Mesh(new T.RingGeometry(78, 78.4, 160), new T.MeshBasicMaterial({ color: RED, transparent: true, opacity: 0.5, side: T.DoubleSide }));
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.05;
      scene.add(ring);

      const controls = new T.OrbitControls(cam, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.autoRotate = !reduce;
      controls.autoRotateSpeed = 0.6;
      controls.maxPolarAngle = Math.PI * 0.49;
      controls.enablePan = false;

      let home = null;
      const mats = [];
      const onLoad = (g) => {
        const root = g.scene;
        root.traverse((o) => {
          if (!o.isMesh) return;
          o.geometry.computeVertexNormals();
          const m = o.material;
          m.side = T.DoubleSide;
          if (mars && m.opacity === 1) m.color.multiply(new T.Color(0xd9b3a6));
          m.userData.base = { wire: false, color: m.color.clone() };
          mats.push(m);
        });
        scene.add(root);
        const box = new T.Box3().setFromObject(root);
        const size = box.getSize(new T.Vector3()), ctr = box.getCenter(new T.Vector3());
        const r = size.length() / 2;
        ring.scale.setScalar(r / 60);
        scene.fog.near = Math.max(120, r * 3.5); scene.fog.far = Math.max(320, r * 8);
        controls.target.copy(ctr);
        controls.minDistance = r * 0.4;
        controls.maxDistance = r * 3.2;
        home = new T.Vector3(ctr.x + r * 1.5, ctr.y + r * 0.9, ctr.z + r * 1.65);
        cam.position.copy(home);
        controls.update();
        if (status) status.remove();
        host.classList.add("ready");
      };
      /* online: fetch the .glb; opened as a file: load its embedded copy (models/x.glb.js) */
      const parseEmbedded = () => {
        const embedded = window.MODEL_DATA && window.MODEL_DATA[story.model];
        if (!embedded) return fail("Could not load the 3D model.");
        const bin = atob(embedded), buf = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
        new T.GLTFLoader().parse(buf.buffer, "", onLoad, () => fail("Could not load the 3D model."));
      };
      if (location.protocol === "file:") {
        const sc = document.createElement("script");
        sc.src = story.model + ".js";
        sc.onload = parseEmbedded;
        sc.onerror = () => fail("Could not load the 3D model.");
        document.head.appendChild(sc);
      } else {
        new T.GLTFLoader().load(story.model, onLoad,
          (e) => { if (status && e.total) status.textContent = `Loading 3D model… ${Math.round((e.loaded / e.total) * 100)}%`; },
          () => fail("Could not load the 3D model."));
      }

      /* buttons */
      document.querySelectorAll(".model-ui [data-m]").forEach((b) => {
        if (b.dataset.m === "spin") b.classList.toggle("on", controls.autoRotate);
        b.addEventListener("click", () => {
          const m = b.dataset.m;
          if (m === "spin") { controls.autoRotate = !controls.autoRotate; b.classList.toggle("on", controls.autoRotate); }
          if (m === "wire") {
            const on = b.classList.toggle("on");
            mats.forEach((x) => { x.wireframe = on; x.color.copy(on ? new T.Color(GREEN) : x.userData.base.color); });
          }
          if (m === "reset" && home) { cam.position.copy(home); controls.update(); }
        });
      });

      let W = 1, H = 1, running = true;
      const size = () => {
        W = host.clientWidth || 1; H = host.clientHeight || 1;
        renderer.setSize(W, H, false);
        cam.aspect = W / H;
        /* on wide screens push the model to the right, clear of the title */
        if (W > 900) cam.setViewOffset(W, H, -W * 0.2, 0, W, H); else cam.clearViewOffset();
        cam.updateProjectionMatrix();
      };
      const modelResize = new ResizeObserver(size);
      modelResize.observe(host);
      size();
      const modelVis = new IntersectionObserver(([en]) => { running = en.isIntersecting; });
      modelVis.observe(host);
      const frame = () => {
        requestAnimationFrame(frame);
        if (!running) return;
        controls.update();
        renderer.render(scene, cam);
      };
      frame();
    }
  }
}
