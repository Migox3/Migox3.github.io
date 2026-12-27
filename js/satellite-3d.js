/* ==========================================================================
   Real-Time 3D Earth-Observation Satellite (Three.js WebGL + 2D Fallback)
   Orbits smoothly in 360° around Mahmoud's frameless portrait following the
   user's mouse, banking naturally and keeping its multispectral optical lens
   and translucent swath cone aimed toward Mahmoud.
   ========================================================================== */

(function () {
  'use strict';

  function makeSolarTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#1d4742';
    g.fillRect(0, 0, 256, 128);

    // Subtle botanical-slate photovoltaic sheen
    const grad = g.createLinearGradient(0, 0, 256, 128);
    grad.addColorStop(0, 'rgba(147, 212, 188, 0.24)');
    grad.addColorStop(0.5, 'rgba(31, 87, 68, 0.06)');
    grad.addColorStop(1, 'rgba(176, 224, 206, 0.26)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 128);

    // Solar cell grid lines
    g.strokeStyle = 'rgba(168, 218, 200, 0.44)';
    g.lineWidth = 1.4;
    for (let x = 0; x <= 256; x += 32) {
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 128); g.stroke();
    }
    for (let y = 0; y <= 128; y += 21.33) {
      g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke();
    }
    g.strokeStyle = 'rgba(218, 238, 232, 0.24)';
    g.lineWidth = 0.7;
    for (let x = 16; x < 256; x += 32) {
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 128); g.stroke();
    }
    return c;
  }

  function makeFoilBumpTexture() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#808080';
    g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 420; i++) {
      const x = (i * 53) % 128;
      const y = (i * 97) % 128;
      const v = 90 + ((i * 29) % 120);
      g.fillStyle = `rgb(${v},${v},${v})`;
      g.fillRect(x, y, 6 + (i % 7), 4 + (i % 6));
    }
    return c;
  }

  function buildThreeSatellite(canvas) {
    const THREE = window.THREE;
    if (!THREE) return null;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch (e) {
      return null;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    renderer.outputEncoding = THREE.sRGBEncoding || 3001;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0.2, 10.6);
    camera.lookAt(0, 0, 0);

    // Harmonized lighting (warm key + botanical sage bounce + rim)
    const hemi = new THREE.HemisphereLight(0xe4f0eb, 0x16241f, 0.98);
    scene.add(hemi);

    const sunLight = new THREE.DirectionalLight(0xfff4df, 1.6);
    sunLight.position.set(5.5, 6.2, 6.0);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x7bc4a9, 1.15);
    rimLight.position.set(-5.0, -3.0, -3.0);
    scene.add(rimLight);

    // Root satellite group
    const satGroup = new THREE.Group();
    scene.add(satGroup);

    const foilBump = new THREE.CanvasTexture(makeFoilBumpTexture());
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xbda478,
      metalness: 0.68,
      roughness: 0.36,
      bumpMap: foilBump,
      bumpScale: 0.03
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x16241f,
      metalness: 0.60,
      roughness: 0.38
    });
    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xcbd7d1,
      metalness: 0.76,
      roughness: 0.26
    });
    const solarTex = new THREE.CanvasTexture(makeSolarTexture());
    solarTex.wrapS = solarTex.wrapT = THREE.RepeatWrapping;
    const solarMat = new THREE.MeshStandardMaterial({
      map: solarTex,
      metalness: 0.32,
      roughness: 0.26,
      emissive: 0x0f2722,
      emissiveIntensity: 0.22
    });
    const lensMat = new THREE.MeshStandardMaterial({
      color: 0x7bc4a9,
      emissive: 0x7bc4a9,
      emissiveIntensity: 0.85,
      metalness: 0.2,
      roughness: 0.12
    });

    // 1. Main Octagonal Spacecraft Bus
    const bus = new THREE.Mesh(new THREE.CylinderGeometry(0.60, 0.64, 1.02, 8), goldMat);
    bus.rotation.y = Math.PI / 8;
    satGroup.add(bus);

    const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.11, 8), darkMetalMat);
    topCap.position.y = 0.52;
    topCap.rotation.y = Math.PI / 8;
    satGroup.add(topCap);

    const botCap = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.58, 0.14, 8), darkMetalMat);
    botCap.position.y = -0.54;
    botCap.rotation.y = Math.PI / 8;
    satGroup.add(botCap);

    const radPanel = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.58, 0.08), silverMat);
    radPanel.position.set(0, 0.04, 0.58);
    satGroup.add(radPanel);

    // 2. Multispectral Optical Telescope Barrel + Glowing Sensor Aperture (points along -Y)
    const opticBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.42, 24), darkMetalMat);
    opticBarrel.position.set(0, -0.74, 0.04);
    satGroup.add(opticBarrel);

    const opticRing = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.03, 12, 28), silverMat);
    opticRing.rotation.x = Math.PI / 2;
    opticRing.position.set(0, -0.94, 0.04);
    satGroup.add(opticRing);

    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 24), lensMat);
    lens.position.set(0, -0.92, 0.04);
    satGroup.add(lens);

    // 3. Dual Articulated Multi-Panel Photovoltaic Solar Wings
    const wingsGroup = new THREE.Group();
    satGroup.add(wingsGroup);

    [-1, 1].forEach((side) => {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.48, 8), silverMat);
      strut.rotation.z = Math.PI / 2;
      strut.position.set(side * 0.80, 0.04, 0);
      wingsGroup.add(strut);

      [0, 1].forEach((seg) => {
        const frame = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.042, 0.68), darkMetalMat);
        frame.position.set(side * (1.55 + seg * 1.12), 0.04, 0);
        wingsGroup.add(frame);

        const cellsTop = new THREE.Mesh(new THREE.PlaneGeometry(1.00, 0.60), solarMat);
        cellsTop.rotation.x = -Math.PI / 2;
        cellsTop.position.set(side * (1.55 + seg * 1.12), 0.064, 0);
        wingsGroup.add(cellsTop);

        const cellsBot = new THREE.Mesh(new THREE.PlaneGeometry(1.00, 0.60), solarMat);
        cellsBot.rotation.x = Math.PI / 2;
        cellsBot.position.set(side * (1.55 + seg * 1.12), 0.018, 0);
        wingsGroup.add(cellsBot);
      });
    });

    // 4. High-Gain Parabolic Dish & Comms Antenna on Upper Deck
    const dishMast = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.038, 0.34, 10), silverMat);
    dishMast.position.set(0.22, 0.72, -0.12);
    satGroup.add(dishMast);

    const dishPts = [];
    for (let i = 0; i <= 10; i++) {
      const r = (i / 10) * 0.35;
      dishPts.push(new THREE.Vector2(r, r * r * 0.85));
    }
    const dishMat = new THREE.MeshStandardMaterial({
      color: 0xecf2ee,
      metalness: 0.45,
      roughness: 0.35,
      side: THREE.DoubleSide
    });
    const dish = new THREE.Mesh(new THREE.LatheGeometry(dishPts, 24), dishMat);
    dish.position.set(0.26, 0.88, -0.08);
    dish.rotation.set(0.45, 0, -0.35);
    satGroup.add(dish);

    const feedHorn = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.014, 0.22, 8), goldMat);
    feedHorn.position.set(0.30, 0.99, 0.0);
    feedHorn.rotation.set(0.45, 0, -0.35);
    satGroup.add(feedHorn);

    const tracker = new THREE.Mesh(new THREE.ConeGeometry(0.10, 0.22, 12), darkMetalMat);
    tracker.position.set(-0.28, 0.66, 0.20);
    tracker.rotation.set(0.35, 0, 0.32);
    satGroup.add(tracker);

    const whip = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.50, 6), silverMat);
    whip.position.set(-0.24, 0.82, -0.20);
    satGroup.add(whip);

    // 5. Volumetric Translucent Nadir Scanning Swath Cone (aims inward along -Y)
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0x7bc4a9,
      transparent: true,
      opacity: 0.13,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const scanCone = new THREE.Mesh(new THREE.ConeGeometry(0.95, 2.2, 24, 1, true), coneMat);
    scanCone.position.set(0, -2.0, 0.04);
    satGroup.add(scanCone);

    let aspect = 1;
    function resize() {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      aspect = w / h;
      renderer.setSize(w, h, false);
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
    }

    // Reusable vectors for inward-pointing orientation
    const upVec = new THREE.Vector3(0, 1, 0);
    const toSat = new THREE.Vector3();
    const targetQuat = new THREE.Quaternion();
    const spinQuat = new THREE.Quaternion();
    const axisY = new THREE.Vector3(0, 1, 0);
    const axisX = new THREE.Vector3(1, 0, 0);
    const pitchQuat = new THREE.Quaternion();

    function render(state) {
      const t = state.time || 0;
      const scanActive = state.scanActive || 0;
      const orbitAngle = state.orbitAngle ?? Math.PI * 0.42;
      const radiusBoost = state.radiusBoost ?? 1.0;
      const orbitVel = state.orbitVel || 0;

      // Full 360° elliptical orbit cleanly framing Mahmoud's silhouette (zero face overlap!)
      const visibleH = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
      const visibleW = visibleH * aspect;
      const rx = Math.min(visibleW * 0.34, 2.38) * radiusBoost;
      const ry = Math.min(visibleH * 0.36, 2.35) * radiusBoost;

      const ox = Math.cos(orbitAngle) * rx;
      const oy = Math.sin(orbitAngle) * ry + 0.14 + Math.cos(t * 1.1) * 0.06;
      const oz = Math.sin(orbitAngle + 0.6) * 0.72;

      satGroup.position.set(ox, oy, oz);

      // Perspective depth breathing (slightly larger when sweeping front-arc)
      const depthScale = 0.44 + (oz / 0.72) * 0.045;
      satGroup.scale.setScalar(depthScale);

      // Aim local -Y (optical sensor + swath cone) smoothly inward toward Mahmoud at (0, -0.1, 0)
      toSat.set(ox, oy + 0.12, oz * 0.25).normalize();
      targetQuat.setFromUnitVectors(upVec, toSat);

      // Add graceful 3D yaw & banking along mouse flight velocity
      spinQuat.setFromAxisAngle(axisY, Math.sin(t * 0.55) * 0.42 + orbitVel * 1.8);
      pitchQuat.setFromAxisAngle(axisX, 0.26 + Math.cos(t * 0.7) * 0.08);
      satGroup.quaternion.copy(targetQuat).multiply(spinQuat).multiply(pitchQuat);

      // Gentle sun-tracking wing articulation
      wingsGroup.rotation.x = Math.sin(t * 0.8) * 0.24 + 0.16;

      // Boost sensor lens & inward swath beam during pixel-scan sweep
      lensMat.emissiveIntensity = 0.75 + scanActive * 1.25;
      coneMat.opacity = 0.10 + scanActive * 0.22;
      scanCone.scale.set(0.85 + scanActive * 0.4, 0.85 + scanActive * 0.32, 0.85 + scanActive * 0.4);

      renderer.render(scene, camera);
    }

    resize();
    return { resize, render, isWebGL: true };
  }

  // Fallback Canvas2D spacecraft orbiting cleanly around portrait center if WebGL unavailable
  function buildCanvasFallbackSatellite(canvas) {
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 1, h = 1;

    function resize() {
      const r = canvas.getBoundingClientRect();
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function render(state) {
      const scanActive = state.scanActive || 0;
      const orbitAngle = state.orbitAngle ?? Math.PI * 0.42;
      const radiusBoost = state.radiusBoost ?? 1.0;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5 + Math.cos(orbitAngle) * w * 0.36 * radiusBoost;
      const cy = h * 0.47 - Math.sin(orbitAngle) * h * 0.37 * radiusBoost;
      // Rotate so local +Y points inward toward center of Mahmoud
      const inwardAngle = Math.atan2(h * 0.5 - cy, w * 0.5 - cx) - Math.PI * 0.5;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(inwardAngle);

      const cone = ctx.createLinearGradient(0, 12, 0, 86);
      cone.addColorStop(0, `rgba(123, 196, 169, ${0.22 + scanActive * 0.30})`);
      cone.addColorStop(1, 'rgba(123, 196, 169, 0)');
      ctx.beginPath();
      ctx.moveTo(0, 10);
      ctx.lineTo(-34 - scanActive * 16, 86);
      ctx.lineTo(34 + scanActive * 16, 86);
      ctx.closePath();
      ctx.fillStyle = cone;
      ctx.fill();

      [-1, 1].forEach((s) => {
        ctx.fillStyle = '#1d4742';
        ctx.strokeStyle = '#93d4bc';
        ctx.lineWidth = 1;
        ctx.fillRect(s > 0 ? 15 : -63, -9, 48, 18);
        ctx.strokeRect(s > 0 ? 15 : -63, -9, 48, 18);
      });

      ctx.fillStyle = '#bda478';
      ctx.strokeStyle = '#16241f';
      ctx.lineWidth = 1.4;
      ctx.fillRect(-13, -14, 26, 28);
      ctx.strokeRect(-13, -14, 26, 28);

      ctx.beginPath();
      ctx.arc(0, 18, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#7bc4a9';
      ctx.fill();

      ctx.restore();
    }

    resize();
    return { resize, render, isWebGL: false };
  }

  window.createSatellite3D = function (canvas) {
    return buildThreeSatellite(canvas) || buildCanvasFallbackSatellite(canvas);
  };
})();
