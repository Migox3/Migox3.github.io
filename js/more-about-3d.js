/* ==========================================================================
   "More About Mahmoud" — Real-Time Three.js 3D Motion Graphics Stage
   3 Dedicated Interactive 3D Worlds (switched seamlessly by modal chapter):
     1. sports    -> 3D Textured Spinning Basketball (#23) + Holographic Court Ring
     2. volunteer -> 3D Geodesic Community Constellation with Flowing Light Pulses
     3. travel    -> Interactive 3D Flight-Arc Globe plotting all 15 Visited Countries
   ========================================================================== */

(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function latLonToVec3(THREE, lat, lon, radius) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    const x = -radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.cos(phi);
    const z = radius * Math.sin(phi) * Math.sin(theta);
    return new THREE.Vector3(x, y, z);
  }

  function makeBasketballTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const g = c.getContext('2d');

    // Warm matte leather ochre gradient
    const bg = g.createLinearGradient(0, 0, 0, 256);
    bg.addColorStop(0, '#c8773f');
    bg.addColorStop(0.5, '#b86631');
    bg.addColorStop(1, '#984f22');
    g.fillStyle = bg;
    g.fillRect(0, 0, 512, 256);

    // Subtle pebbled leather texture
    for (let i = 0; i < 2400; i++) {
      const x = (i * 97.3) % 512;
      const y = (i * 53.7) % 256;
      g.fillStyle = i % 2 === 0 ? 'rgba(255, 224, 190, 0.10)' : 'rgba(42, 20, 8, 0.14)';
      g.fillRect(x, y, 2, 2);
    }

    // Crisp classic basketball seam ribs
    g.strokeStyle = '#1b1d1b';
    g.lineWidth = 5.5;
    // Equatorial seam
    g.beginPath(); g.moveTo(0, 128); g.lineTo(512, 128); g.stroke();
    // Vertical meridians
    g.beginPath(); g.moveTo(128, 0); g.lineTo(128, 256); g.stroke();
    g.beginPath(); g.moveTo(384, 0); g.lineTo(384, 256); g.stroke();
    // Curved side ribs
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(0, 56);
    g.bezierCurveTo(96, 56, 160, 200, 256, 200);
    g.bezierCurveTo(352, 200, 416, 56, 512, 56);
    g.stroke();

    // Subtle embossed #23
    g.fillStyle = 'rgba(245, 224, 186, 0.78)';
    g.font = 'bold 42px "Plus Jakarta Sans", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('#23', 256, 128);

    return c;
  }

  function createMoreAbout3D(canvas) {
    const THREE = window.THREE;
    if (!THREE || !canvas) return null;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch (e) {
      return null;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 2, 0.1, 100);
    camera.position.set(0, 0.45, 5.2);
    camera.lookAt(0, 0, 0);

    // Harmonized lighting
    scene.add(new THREE.HemisphereLight(0xe4f0ea, 0x16241f, 0.95));
    const keyLight = new THREE.DirectionalLight(0xfff0d4, 1.45);
    keyLight.position.set(4.5, 5.0, 5.0);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x6bbfa0, 1.15);
    rimLight.position.set(-4.5, -2.0, -3.0);
    scene.add(rimLight);

    // ========================================================================
    // WORLD 1: 3D BASKETBALL (#23) + HOLOGRAPHIC COURT RINGS
    // ========================================================================
    const sportsGroup = new THREE.Group();
    scene.add(sportsGroup);

    const ballTex = new THREE.CanvasTexture(makeBasketballTexture());
    const ballMat = new THREE.MeshStandardMaterial({
      map: ballTex,
      roughness: 0.52,
      metalness: 0.08
    });
    const basketball = new THREE.Mesh(new THREE.SphereGeometry(1.12, 40, 32), ballMat);
    sportsGroup.add(basketball);

    // Holographic tilted orbital court rings
    const ringMat1 = new THREE.MeshBasicMaterial({ color: 0x6bbfa0, transparent: true, opacity: 0.45 });
    const courtRing1 = new THREE.Mesh(new THREE.TorusGeometry(1.68, 0.018, 12, 80), ringMat1);
    courtRing1.rotation.set(Math.PI * 0.44, 0.15, 0);
    sportsGroup.add(courtRing1);

    const ringMat2 = new THREE.MeshBasicMaterial({ color: 0xcca062, transparent: true, opacity: 0.36 });
    const courtRing2 = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.012, 12, 90), ringMat2);
    courtRing2.rotation.set(Math.PI * 0.38, -0.35, 0.25);
    sportsGroup.add(courtRing2);

    // Orbiting dual-federation beacons (Egypt & Italy FIP)
    const fedNodes = [];
    [
      { r: 1.68, phase: 0, color: 0xcca062 },
      { r: 2.05, phase: Math.PI, color: 0x6bbfa0 }
    ].forEach((cfg) => {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(0.085, 16, 16),
        new THREE.MeshBasicMaterial({ color: cfg.color })
      );
      sportsGroup.add(m);
      fedNodes.push({ mesh: m, ...cfg });
    });

    // Subtle floating sparks
    const sPts = new Float32Array(90 * 3);
    for (let i = 0; i < 90; i++) {
      const r = 1.6 + Math.random() * 1.4;
      const a = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 1.8;
      sPts[i * 3] = Math.cos(a) * r;
      sPts[i * 3 + 1] = y;
      sPts[i * 3 + 2] = Math.sin(a) * r;
    }
    const sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute('position', new THREE.BufferAttribute(sPts, 3));
    const sCloud = new THREE.Points(sGeo, new THREE.PointsMaterial({ color: 0x9ab0a5, size: 0.04, transparent: true, opacity: 0.65 }));
    sportsGroup.add(sCloud);

    // ========================================================================
    // WORLD 2: 3D VOLUNTEERING GEODESIC SOLIDARITY CONSTELLATION
    // ========================================================================
    const volGroup = new THREE.Group();
    volGroup.visible = false;
    scene.add(volGroup);

    const icoGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const wire = new THREE.LineSegments(
      new THREE.WireframeGeometry(icoGeo),
      new THREE.LineBasicMaterial({ color: 0x6bbfa0, transparent: true, opacity: 0.42 })
    );
    volGroup.add(wire);

    const innerCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.76, 1),
      new THREE.MeshStandardMaterial({
        color: 0x2e614d,
        emissive: 0x16382c,
        roughness: 0.35,
        metalness: 0.45,
        flatShading: true
      })
    );
    volGroup.add(innerCore);

    // Glowing youth/community nodes on every outer vertex
    const posAttr = icoGeo.attributes.position;
    const seen = new Set();
    const nodeMatSage = new THREE.MeshBasicMaterial({ color: 0x6bbfa0 });
    const nodeMatWheat = new THREE.MeshBasicMaterial({ color: 0xcca062 });
    let nodeIdx = 0;
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i), vy = posAttr.getY(i), vz = posAttr.getZ(i);
      const key = `${vx.toFixed(2)},${vy.toFixed(2)},${vz.toFixed(2)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(nodeIdx % 4 === 0 ? 0.075 : 0.048, 12, 12),
        nodeIdx % 3 === 0 ? nodeMatWheat : nodeMatSage
      );
      dot.position.set(vx, vy, vz);
      volGroup.add(dot);
      nodeIdx++;
    }

    const volHalo = new THREE.Mesh(
      new THREE.TorusGeometry(1.88, 0.015, 10, 80),
      new THREE.MeshBasicMaterial({ color: 0xcca062, transparent: true, opacity: 0.4 })
    );
    volHalo.rotation.set(1.2, 0.3, 0);
    volGroup.add(volHalo);

    // ========================================================================
    // WORLD 3: INTERACTIVE 3D 15-COUNTRY FLIGHT-ARC TRAVEL GLOBE
    // ========================================================================
    const travelGroup = new THREE.Group();
    travelGroup.visible = false;
    scene.add(travelGroup);

    const GLOBE_R = 1.48;
    const globeSpin = new THREE.Group();
    travelGroup.add(globeSpin);

    // Deep slate-teal shaded sphere
    const globeMesh = new THREE.Mesh(
      new THREE.SphereGeometry(GLOBE_R, 40, 32),
      new THREE.MeshStandardMaterial({
        color: 0x18343b,
        emissive: 0x0b1c20,
        roughness: 0.65,
        metalness: 0.18
      })
    );
    globeSpin.add(globeMesh);

    // Delicate latitude/longitude wireframe shell
    const graticule = new THREE.Mesh(
      new THREE.SphereGeometry(GLOBE_R + 0.008, 24, 16),
      new THREE.MeshBasicMaterial({ color: 0x6bbfa0, wireframe: true, transparent: true, opacity: 0.14 })
    );
    globeSpin.add(graticule);

    // Atmospheric rim ring around globe
    const atmoRing = new THREE.Mesh(
      new THREE.TorusGeometry(GLOBE_R + 0.05, 0.014, 10, 90),
      new THREE.MeshBasicMaterial({ color: 0x6bbfa0, transparent: true, opacity: 0.35 })
    );
    travelGroup.add(atmoRing);

    // Plot all 15 visited countries with 3D pins + glowing Bezier flight arcs from Italy (Bari) & Egypt (Cairo)
    const countries = window.MG_COUNTRIES || [];
    const pinMap = {};
    const flightPackets = [];

    const bariVec = latLonToVec3(THREE, 41.12, 16.87, GLOBE_R + 0.02);
    const cairoVec = latLonToVec3(THREE, 30.04, 31.24, GLOBE_R + 0.02);

    countries.forEach((c) => {
      const p = latLonToVec3(THREE, c.lat, c.lon, GLOBE_R + 0.024);
      const isHub = c.code === 'EG' || c.code === 'IT';
      const pinMesh = new THREE.Mesh(
        new THREE.SphereGeometry(isHub ? 0.058 : 0.042, 14, 14),
        new THREE.MeshBasicMaterial({ color: isHub ? 0xcca062 : 0x6bbfa0 })
      );
      pinMesh.position.copy(p);
      globeSpin.add(pinMesh);
      pinMap[c.code] = { mesh: pinMesh, country: c, baseColor: isHub ? 0xcca062 : 0x6bbfa0 };

      // Build 3D curved flight arc to Bari (or Cairo -> SA)
      if (c.code !== 'IT') {
        const origin = c.code === 'SA' ? cairoVec : bariVec;
        const mid = origin.clone().add(p).multiplyScalar(0.5);
        const arcLift = Math.min(0.52, origin.distanceTo(p) * 0.32 + 0.14);
        mid.normalize().multiplyScalar(GLOBE_R + arcLift);
        const curve = new THREE.QuadraticBezierCurve3(origin, mid, p);
        const pts = curve.getPoints(28);
        const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
        const lineMat = new THREE.LineBasicMaterial({
          color: c.code === 'EG' ? 0xcca062 : 0x6bbfa0,
          transparent: true,
          opacity: c.code === 'EG' ? 0.8 : 0.44
        });
        globeSpin.add(new THREE.Line(lineGeo, lineMat));

        // Animated light packet gliding along the arc
        const packet = new THREE.Mesh(
          new THREE.SphereGeometry(0.024, 8, 8),
          new THREE.MeshBasicMaterial({ color: 0xf4f2ec })
        );
        globeSpin.add(packet);
        flightPackets.push({ curve, mesh: packet, offset: Math.random(), speed: 0.22 + Math.random() * 0.18 });
      }
    });

    // Camera / globe target orientation for focusing a clicked country
    let targetRotY = -2.0; // Facing Europe / Mediterranean / Egypt nicely by default
    let targetRotX = 0.56;
    globeSpin.rotation.set(targetRotX, targetRotY, 0);

    let mode = 'sports'; // 'sports' | 'volunteer' | 'travel'
    let running = false;
    let rafId = null;
    let t = 0;
    let pointer = { x: 0, y: 0, dragging: false, lastX: 0, lastY: 0 };

    canvas.addEventListener('pointerdown', (e) => {
      pointer.dragging = true;
      pointer.lastX = e.clientX;
      pointer.lastY = e.clientY;
    });
    window.addEventListener('pointerup', () => { pointer.dragging = false; });
    canvas.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
      pointer.y = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
      if (pointer.dragging && mode === 'travel') {
        const dx = e.clientX - pointer.lastX;
        const dy = e.clientY - pointer.lastY;
        targetRotY += dx * 0.008;
        targetRotX = Math.max(-0.9, Math.min(1.2, targetRotX + dy * 0.007));
        pointer.lastX = e.clientX;
        pointer.lastY = e.clientY;
      }
    });

    function focusCountry(code) {
      const entry = pinMap[code];
      if (!entry) return;
      const { lat, lon } = entry.country;
      // Rotate globeSpin so (lat, lon) points directly toward +Z camera
      targetRotY = -((lon + 90) * Math.PI) / 180;
      targetRotX = (lat * Math.PI) / 180;

      Object.keys(pinMap).forEach((k) => {
        const item = pinMap[k];
        const isSel = k === code;
        item.mesh.material.color.setHex(isSel ? 0xfff3d6 : item.baseColor);
        item.mesh.scale.setScalar(isSel ? 1.65 : 1.0);
      });
    }

    function setMode(nextMode) {
      mode = nextMode;
      sportsGroup.visible = mode === 'sports';
      volGroup.visible = mode === 'volunteer';
      travelGroup.visible = mode === 'travel';
      if (mode === 'travel') focusCountry('IT');
      renderOnce();
    }

    function resize() {
      const r = canvas.getBoundingClientRect();
      const w = Math.max(1, r.width);
      const h = Math.max(1, r.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderOnce();
    }

    function renderOnce() {
      if (mode === 'sports') {
        basketball.rotation.y = t * 0.72 + pointer.x * 0.45;
        basketball.rotation.x = 0.22 + Math.sin(t * 0.5) * 0.14 + pointer.y * 0.28;
        courtRing1.rotation.z = t * 0.28;
        courtRing2.rotation.z = -t * 0.22;
        sCloud.rotation.y = -t * 0.12;
        fedNodes.forEach((n, idx) => {
          const a = t * (idx === 0 ? 0.9 : -0.7) + n.phase;
          n.mesh.position.set(Math.cos(a) * n.r, Math.sin(a) * n.r * 0.34, Math.sin(a) * n.r * 0.82);
        });
      } else if (mode === 'volunteer') {
        volGroup.rotation.y = t * 0.36 + pointer.x * 0.35;
        volGroup.rotation.x = 0.18 + Math.sin(t * 0.4) * 0.12 + pointer.y * 0.25;
        innerCore.rotation.y = -t * 0.65;
        volHalo.rotation.z = t * 0.35;
      } else if (mode === 'travel') {
        globeSpin.rotation.y += (targetRotY - globeSpin.rotation.y) * 0.08;
        globeSpin.rotation.x += (targetRotX - globeSpin.rotation.x) * 0.08;
        if (!pointer.dragging && !reduceMotion) {
          targetRotY += 0.0012; // Gentle slow rotation
        }
        flightPackets.forEach((fp) => {
          const u = (t * fp.speed + fp.offset) % 1;
          fp.mesh.position.copy(fp.curve.getPoint(u));
        });
      }
      renderer.render(scene, camera);
    }

    function loop() {
      if (!running) { rafId = null; return; }
      t += 0.016;
      renderOnce();
      if (!reduceMotion) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = null;
      }
    }

    function start() {
      if (running) return;
      running = true;
      resize();
      if (!reduceMotion) rafId = requestAnimationFrame(loop);
      else renderOnce();
    }

    function stop() {
      running = false;
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    }

    return { start, stop, resize, setMode, focusCountry };
  }

  window.createMoreAbout3D = createMoreAbout3D;
})();
