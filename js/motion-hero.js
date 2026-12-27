/* ==========================================================================
   Hero Creative Stage:
   1. Frameless Open-Air Cutout Portraits (ZERO square box!) with soft organic
      orbital aura & bottom torso feathering into the open page background
   2. Alpha-Aware Satellite Pixel-Scan Dissolve / Reconstruct Engine cycling
      all 3 transparent cutouts of Mahmoud Genaidy
   3. Real-Time 360° Mouse-Orbiting 3D Earth-Observation Satellite circling
      smoothly around Mahmoud's portrait and keeping its optical swath trained
      inward
   4. Floating Organic Liquid Aura Orb (More About Mahmoud dock)
   ========================================================================== */

(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none)').matches;

  // --------------------------------------------------------------------------
  // 1. FRAMELESS CUTOUT PIXEL-SCAN PORTRAIT + 360° MOUSE-ORBITING 3D SATELLITE
  // --------------------------------------------------------------------------
  const portraitCanvas = document.getElementById('hero-portrait-canvas');
  const satCanvas = document.getElementById('hero-sat-3d');
  const stageHost = document.getElementById('hero-orbital');
  const heroSection = document.querySelector('.hero');
  const frameTitleEl = document.getElementById('frame-caption-title');
  const frameCoordEl = document.getElementById('frame-caption-coord');
  const scanBadgeEl = document.getElementById('scan-status-badge');
  const frameBtns = [...document.querySelectorAll('[data-portrait-idx]')];
  const scanNextBtn = document.getElementById('scan-next-btn');

  const PHOTOS = [
    {
      src: 'assets/mahmoud-hero-bari.png',
      title: '01 · Field & Water Engineer',
      coord: '41.04°N 16.88°E · CIHEAM BARI'
    },
    {
      src: 'assets/mahmoud-hero-podium.png',
      title: '02 · MSc Thesis Defense',
      coord: 'CIHEAM BARI · THESIS N. 1155'
    },
    {
      src: 'assets/mahmoud-hero-matera.png',
      title: '03 · Beyond Engineering',
      coord: '40.66°N 16.60°E · BARI & MATERA'
    }
  ];

  if (portraitCanvas) {
    const ctx = portraitCanvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 1, h = 1;

    // Offscreen compositing buffer so we can smoothly feather ONLY the bottom edge of Mahmoud's cutout
    const cutoutBuf = document.createElement('canvas');
    const bctx = cutoutBuf.getContext('2d');

    const loadedImgs = new Array(PHOTOS.length).fill(null);
    const pixelDataCache = new Array(PHOTOS.length).fill(null);
    const COLS = 26;
    const ROWS = 31;

    function computeCutoutRect(img, targetW, targetH) {
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const boxAspect = targetW / targetH;
      let dw, dh;
      if (imgAspect > boxAspect) {
        dw = targetW * 0.96;
        dh = dw / imgAspect;
      } else {
        dh = targetH * 0.96;
        dw = dh * imgAspect;
      }
      const dx = (targetW - dw) * 0.5;
      const dy = targetH - dh;
      return { dx, dy, dw, dh };
    }

    function buildPixelGrid(img) {
      const off = document.createElement('canvas');
      off.width = COLS;
      off.height = ROWS;
      const g = off.getContext('2d');
      g.clearRect(0, 0, COLS, ROWS);
      const { dx, dy, dw, dh } = computeCutoutRect(img, COLS, ROWS);
      g.drawImage(img, dx, dy, dw, dh);
      const data = g.getImageData(0, 0, COLS, ROWS).data;
      const cells = [];
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const i = (r * COLS + c) * 4;
          const R = data[i], G = data[i + 1], B = data[i + 2], A = data[i + 3];
          const jitter = ((Math.sin(r * 12.9898 + c * 78.233) * 43758.5453) % 1 + 1) % 1;
          cells.push({ r, c, R, G, B, A, jitter });
        }
      }
      return cells;
    }

    PHOTOS.forEach((p, idx) => {
      const img = new Image();
      img.onload = () => {
        loadedImgs[idx] = img;
        pixelDataCache[idx] = buildPixelGrid(img);
        if (idx === currentIdx) drawPortrait();
      };
      img.src = p.src;
    });

    function isDarkTheme() {
      return document.documentElement.getAttribute('data-theme') === 'dark';
    }

    // Pure open-air circular orbital aura (ZERO rectangular background!)
    function drawOpenOrbitalAura() {
      const dark = isDarkTheme();
      const cx = w * 0.5;
      const cy = h * 0.49;
      const maxR = Math.min(w, h) * 0.49;

      // 1. Soft radial glow fading completely to transparent before edges (zero box!)
      const aura = ctx.createRadialGradient(cx, cy, maxR * 0.06, cx, cy, maxR);
      if (dark) {
        aura.addColorStop(0, 'rgba(123, 196, 169, 0.20)');
        aura.addColorStop(0.52, 'rgba(43, 109, 101, 0.08)');
        aura.addColorStop(1, 'rgba(15, 23, 20, 0)');
      } else {
        aura.addColorStop(0, 'rgba(31, 87, 68, 0.11)');
        aura.addColorStop(0.55, 'rgba(139, 122, 94, 0.05)');
        aura.addColorStop(1, 'rgba(245, 244, 240, 0)');
      }
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, maxR, 0, Math.PI * 2);
      ctx.fill();

      // 2. Delicate concentric circular orbital tracks around Mahmoud
      ctx.save();
      ctx.strokeStyle = dark ? 'rgba(123, 196, 169, 0.16)' : 'rgba(31, 87, 68, 0.12)';
      ctx.lineWidth = 1;

      ctx.beginPath();
      ctx.arc(cx, cy, maxR * 0.72, 0, Math.PI * 2);
      ctx.stroke();

      ctx.setLineDash([4, 7]);
      ctx.strokeStyle = dark ? 'rgba(123, 196, 169, 0.24)' : 'rgba(31, 87, 68, 0.18)';
      ctx.beginPath();
      ctx.arc(cx, cy, maxR * 0.94, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Tiny orbital direction indicator dot on the dashed track aligned with the 3D satellite
      const trackR = maxR * 0.94;
      const dotX = cx + Math.cos(orbitAngle) * trackR;
      const dotY = cy - Math.sin(orbitAngle) * trackR;
      ctx.beginPath();
      ctx.arc(dotX, dotY, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = dark ? 'rgba(123, 196, 169, 0.75)' : 'rgba(31, 87, 68, 0.60)';
      ctx.fill();

      ctx.restore();
    }

    // Draw transparent cutout with silky soft bottom feather so there is ZERO harsh cut line
    function drawCutoutImage(img, alpha) {
      if (!img) return;
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bctx.clearRect(0, 0, w, h);

      const { dx, dy, dw, dh } = computeCutoutRect(img, w, h);
      bctx.drawImage(img, dx, dy, dw, dh);

      // Gentle bottom 34px alpha feather into open page canvas
      bctx.save();
      bctx.globalCompositeOperation = 'destination-out';
      const fadeStart = h - 38;
      const fadeGrad = bctx.createLinearGradient(0, fadeStart, 0, h);
      fadeGrad.addColorStop(0, 'rgba(0,0,0,0)');
      fadeGrad.addColorStop(1, 'rgba(0,0,0,1)');
      bctx.fillStyle = fadeGrad;
      bctx.fillRect(0, fadeStart, w, 40);
      bctx.restore();

      ctx.save();
      ctx.globalAlpha = alpha;
      const dark = isDarkTheme();
      ctx.shadowColor = dark ? 'rgba(4, 10, 8, 0.50)' : 'rgba(20, 32, 28, 0.16)';
      ctx.shadowBlur = dark ? 24 : 18;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 8;
      ctx.drawImage(cutoutBuf, 0, 0, w, h);
      ctx.restore();
    }

    let currentIdx = 0;
    let nextIdx = 0;
    let scanning = false;
    let scanProgress = 0;
    let lastSwitchTime = performance.now();
    const AUTO_INTERVAL = 5800;

    // Interactive cursor pixel-ripple trails (strictly over Mahmoud's cutout!)
    const ripples = [];

    // 360° Mouse-Following 3D Satellite Orbit State
    const sat3D = satCanvas && window.createSatellite3D ? window.createSatellite3D(satCanvas) : null;
    let orbitAngle = Math.PI * 0.36;       // Start gracefully above upper-right shoulder
    let targetAngle = Math.PI * 0.36;
    let radiusBoost = 1.0;
    let targetRadiusBoost = 1.0;
    let pointerActive = false;
    let lastPointerTime = 0;

    function shortestAngleDelta(from, to) {
      let diff = ((to - from + Math.PI) % (Math.PI * 2)) - Math.PI;
      if (diff < -Math.PI) diff += Math.PI * 2;
      return diff;
    }

    // Track mouse anywhere across the Hero section so the 3D satellite smoothly follows around Mahmoud!
    if (!isTouch && !reduceMotion) {
      const trackScope = heroSection || window;
      trackScope.addEventListener('pointermove', (e) => {
        const pr = portraitCanvas.getBoundingClientRect();
        const cx = pr.left + pr.width * 0.5;
        const cy = pr.top + pr.height * 0.49;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        if (Math.hypot(dx, dy) > 8) {
          targetAngle = Math.atan2(-dy, dx);
          const normDist = Math.hypot(dx / (pr.width * 0.5), dy / (pr.height * 0.5));
          // Gently breathe radius outward slightly when cursor moves wide, stay crisp perimeter near face
          targetRadiusBoost = Math.max(0.95, Math.min(1.14, 0.94 + normDist * 0.14));
          pointerActive = true;
          lastPointerTime = performance.now();
        }
      }, { passive: true });

      if (heroSection) {
        heroSection.addEventListener('pointerleave', () => {
          pointerActive = false;
          targetRadiusBoost = 1.0;
        });
      }

      // Hover pixel shimmer strictly over Mahmoud's silhouette
      portraitCanvas.addEventListener('pointermove', (e) => {
        const pr = portraitCanvas.getBoundingClientRect();
        const x = e.clientX - pr.left;
        const y = e.clientY - pr.top;
        const col = Math.floor((x / w) * COLS);
        const row = Math.floor((y / h) * ROWS);
        const grid = pixelDataCache[currentIdx];
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const rr = row + dr, cc = col + dc;
            if (rr >= 0 && rr < ROWS && cc >= 0 && cc < COLS && Math.random() < 0.48) {
              const cell = grid ? grid[rr * COLS + cc] : null;
              if (cell && cell.A > 45) {
                ripples.push({ r: rr, c: cc, life: 1.0 });
              }
            }
          }
        }
        if (ripples.length > 75) ripples.splice(0, ripples.length - 75);
      });
    }

    function updateCaption(idx, isScanning) {
      const p = PHOTOS[idx];
      if (frameTitleEl) frameTitleEl.textContent = p.title;
      if (frameCoordEl) frameCoordEl.textContent = p.coord;
      if (scanBadgeEl) {
        scanBadgeEl.classList.toggle('is-scanning', Boolean(isScanning));
      }
      frameBtns.forEach((b) => {
        const active = parseInt(b.dataset.portraitIdx, 10) === idx;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
    }

    function triggerScanTo(targetIdx) {
      if (targetIdx === currentIdx && !scanning) return;
      if (!loadedImgs[targetIdx]) return;
      if (reduceMotion) {
        currentIdx = targetIdx;
        nextIdx = targetIdx;
        scanning = false;
        updateCaption(currentIdx, false);
        drawPortrait();
        return;
      }
      nextIdx = targetIdx;
      scanning = true;
      scanProgress = 0;
      lastSwitchTime = performance.now();
      updateCaption(nextIdx, true);
    }

    frameBtns.forEach((btn) => {
      btn.addEventListener('click', () => triggerScanTo(parseInt(btn.dataset.portraitIdx, 10)));
    });
    if (scanNextBtn) {
      scanNextBtn.addEventListener('click', () => triggerScanTo((currentIdx + 1) % PHOTOS.length));
    }
    portraitCanvas.addEventListener('click', () => {
      triggerScanTo((currentIdx + 1) % PHOTOS.length);
    });

    const themeObs = new MutationObserver(() => drawPortrait());
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    function resize() {
      const rect = portraitCanvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      portraitCanvas.width = Math.round(w * dpr);
      portraitCanvas.height = Math.round(h * dpr);
      cutoutBuf.width = Math.round(w * dpr);
      cutoutBuf.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (sat3D) sat3D.resize();
      drawPortrait();
    }

    function easeInOutCubic(x) {
      return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    }

    function drawPortrait() {
      ctx.clearRect(0, 0, w, h);
      drawOpenOrbitalAura();

      const cw = w / COLS;
      const ch = h / ROWS;
      const dark = isDarkTheme();

      if (!scanning) {
        drawCutoutImage(loadedImgs[currentIdx], 1);

        const grid = pixelDataCache[currentIdx];
        if (grid && ripples.length) {
          for (let i = ripples.length - 1; i >= 0; i--) {
            const rp = ripples[i];
            rp.life -= 0.034;
            if (rp.life <= 0) { ripples.splice(i, 1); continue; }
            const cell = grid[rp.r * COLS + rp.c];
            if (!cell || cell.A < 45) continue;
            const px = rp.c * cw;
            const py = rp.r * ch;
            const aFrac = cell.A / 255;
            ctx.save();
            ctx.globalAlpha = rp.life * 0.76 * aFrac;
            const tr = Math.round(cell.R * 0.78 + 123 * 0.22);
            const tg = Math.round(cell.G * 0.82 + 196 * 0.18);
            const tb = Math.round(cell.B * 0.80 + 169 * 0.20);
            ctx.fillStyle = `rgb(${tr},${tg},${tb})`;
            ctx.fillRect(px + 0.8, py + 0.8, cw - 1.6, ch - 1.6);
            ctx.strokeStyle = dark
              ? `rgba(123, 196, 169, ${rp.life * 0.6})`
              : `rgba(31, 87, 68, ${rp.life * 0.45})`;
            ctx.lineWidth = 0.7;
            ctx.strokeRect(px + 0.8, py + 0.8, cw - 1.6, ch - 1.6);
            ctx.restore();
          }
        }
        return;
      }

      // === FRAMELESS ALPHA-AWARE SATELLITE PIXEL-SCAN MORPH ===
      const p = easeInOutCubic(scanProgress);
      const sweepFront = p * 1.56 - 0.18;
      const bandHalf = 0.15;

      // 1. Incoming cutout clipped behind scan wave
      const cutIn = sweepFront - bandHalf;
      ctx.save();
      ctx.beginPath();
      const yInL = (cutIn / 0.68) * h;
      const yInR = ((cutIn - 0.32) / 0.68) * h;
      ctx.moveTo(0, 0);
      ctx.lineTo(w, 0);
      ctx.lineTo(w, Math.max(0, yInR));
      ctx.lineTo(0, Math.max(0, yInL));
      ctx.closePath();
      ctx.clip();
      drawCutoutImage(loadedImgs[nextIdx], 1);
      ctx.restore();

      // 2. Outgoing cutout clipped ahead of scan wave
      const cutOut = sweepFront + bandHalf;
      ctx.save();
      ctx.beginPath();
      const yOutL = (cutOut / 0.68) * h;
      const yOutR = ((cutOut - 0.32) / 0.68) * h;
      ctx.moveTo(0, Math.min(h, Math.max(0, yOutL)));
      ctx.lineTo(w, Math.min(h, Math.max(0, yOutR)));
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.clip();
      drawCutoutImage(loadedImgs[currentIdx], 1);
      ctx.restore();

      // 3. Active floating remote-sensing silhouette pixels in open space
      const outGrid = pixelDataCache[currentIdx];
      const inGrid = pixelDataCache[nextIdx];
      const bandRadius = bandHalf * 1.38;
      if (outGrid && inGrid) {
        for (let i = 0; i < outGrid.length; i++) {
          const cellOut = outGrid[i];
          const cellIn = inGrid[i];
          if (cellOut.A < 30 && cellIn.A < 30) continue;

          const nx = (cellOut.c + 0.5) / COLS;
          const ny = (cellOut.r + 0.5) / ROWS;
          const pos = nx * 0.32 + ny * 0.68 + (cellOut.jitter - 0.5) * 0.065;
          const dist = pos - sweepFront;

          if (Math.abs(dist) < bandRadius) {
            const norm = dist / bandRadius;
            const px = cellOut.c * cw;
            const py = cellOut.r * ch;

            if (norm > 0.10 && cellOut.A >= 35) {
              const aFrac = cellOut.A / 255;
              const shrink = 0.25 + norm * 0.75;
              const padX = cw * (1 - shrink) * 0.5;
              const padY = ch * (1 - shrink) * 0.5;
              ctx.fillStyle = `rgba(${cellOut.R}, ${cellOut.G}, ${cellOut.B}, ${aFrac * (0.2 + norm * 0.8)})`;
              ctx.fillRect(px + padX, py + padY, cw * shrink - 0.6, ch * shrink - 0.6);
            } else if (norm < -0.10 && cellIn.A >= 35) {
              const aFrac = cellIn.A / 255;
              const grow = 0.26 + Math.min(1, (-norm) * 1.12) * 0.74;
              const padX = cw * (1 - grow) * 0.5;
              const padY = ch * (1 - grow) * 0.5;
              ctx.fillStyle = `rgba(${cellIn.R}, ${cellIn.G}, ${cellIn.B}, ${aFrac * (0.3 + (-norm) * 0.7)})`;
              ctx.fillRect(px + padX, py + padY, cw * grow - 0.5, ch * grow - 0.5);
              ctx.strokeStyle = dark
                ? `rgba(123, 196, 169, ${(1 + norm) * 0.48 * aFrac})`
                : `rgba(31, 87, 68, ${(1 + norm) * 0.38 * aFrac})`;
              ctx.lineWidth = 0.6;
              ctx.strokeRect(px + padX, py + padY, cw * grow - 0.5, ch * grow - 0.5);
            } else if (cellOut.A >= 35 || cellIn.A >= 35) {
              const peakA = Math.max(cellOut.A, cellIn.A) / 255;
              const flashCol = cellOut.jitter > 0.72
                ? `rgba(139, 122, 94, ${0.72 * peakA})`
                : cellOut.jitter > 0.35
                  ? `rgba(123, 196, 169, ${0.84 * peakA})`
                  : `rgba(43, 109, 101, ${0.78 * peakA})`;
              ctx.fillStyle = flashCol;
              ctx.fillRect(px + 1.4, py + 1.4, cw - 2.8, ch - 2.8);
            }
          }
        }
      }

      // 4. Soft feathered scan line (fades gently at ends so zero rectangular clip!)
      const lyLeft = (sweepFront / 0.68) * h;
      const lyRight = ((sweepFront - 0.32) / 0.68) * h;
      ctx.save();
      const lineGrad = ctx.createLinearGradient(0, lyLeft, w, lyRight);
      lineGrad.addColorStop(0, 'rgba(123, 196, 169, 0)');
      lineGrad.addColorStop(0.22, dark ? 'rgba(123, 196, 169, 0.75)' : 'rgba(31, 87, 68, 0.62)');
      lineGrad.addColorStop(0.78, dark ? 'rgba(123, 196, 169, 0.75)' : 'rgba(31, 87, 68, 0.62)');
      lineGrad.addColorStop(1, 'rgba(123, 196, 169, 0)');
      ctx.strokeStyle = lineGrad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(w * 0.06, lyLeft + (lyRight - lyLeft) * 0.06);
      ctx.lineTo(w * 0.94, lyLeft + (lyRight - lyLeft) * 0.94);
      ctx.stroke();
      ctx.restore();
    }

    // Main animation loop (pauses off-screen via IntersectionObserver)
    let visible = true;
    let rafId = null;
    let time = 0;

    function tick(now) {
      if (!visible) { rafId = null; return; }
      time += 0.016;

      // Autonomous graceful orbital cruise when mouse is idle (>3.5s) or outside Hero
      const mouseRecent = pointerActive && (now - lastPointerTime < 3500);
      if (!mouseRecent) {
        targetAngle += 0.0085;
        targetRadiusBoost = 1.0;
      }

      const deltaA = shortestAngleDelta(orbitAngle, targetAngle);
      const stepA = deltaA * (mouseRecent ? 0.095 : 0.06);
      orbitAngle += stepA;
      radiusBoost += (targetRadiusBoost - radiusBoost) * 0.08;

      // Auto-advance satellite pixel scan every 5.8s
      if (!reduceMotion && !scanning && now - lastSwitchTime > AUTO_INTERVAL) {
        const candidate = (currentIdx + 1) % PHOTOS.length;
        if (loadedImgs[candidate]) triggerScanTo(candidate);
      }

      if (scanning) {
        scanProgress += 0.0135;
        if (scanProgress >= 1) {
          scanning = false;
          scanProgress = 0;
          currentIdx = nextIdx;
          lastSwitchTime = now;
          updateCaption(currentIdx, false);
        }
      }

      // Redraw portrait canvas cleanly (keeps orbital track marker synced with 3D satellite!)
      drawPortrait();

      if (sat3D) {
        const activePulse = scanning ? Math.sin(scanProgress * Math.PI) : 0;
        sat3D.render({
          time,
          scanActive: activePulse,
          orbitAngle,
          radiusBoost,
          orbitVel: stepA
        });
      }

      if (!reduceMotion) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    const io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible && !rafId) {
        if (reduceMotion) {
          drawPortrait();
          if (sat3D) sat3D.render({ time: 0.6, scanActive: 0, orbitAngle: Math.PI * 0.36, radiusBoost: 1, orbitVel: 0 });
        } else {
          rafId = requestAnimationFrame(tick);
        }
      }
    }, { threshold: 0.05 });

    updateCaption(0, false);
    resize();
    io.observe(stageHost || portraitCanvas);
    window.addEventListener('resize', resize);
    if (!reduceMotion) rafId = requestAnimationFrame(tick);
  }

  // --------------------------------------------------------------------------
  // 2. FLOATING ORGANIC LIQUID AURA ORB (More About Mahmoud dock)
  // --------------------------------------------------------------------------
  const orbCanvas = document.getElementById('dock-orb-canvas');
  if (orbCanvas) {
    const octx = orbCanvas.getContext('2d');
    const size = 68;
    orbCanvas.width = size;
    orbCanvas.height = size;
    let ot = 0;

    function drawOrb() {
      octx.clearRect(0, 0, size, size);
      const cx = size / 2, cy = size / 2;

      const bg = octx.createRadialGradient(cx, cy, 4, cx, cy, 34);
      bg.addColorStop(0, '#7bc4a9');
      bg.addColorStop(0.55, '#2b6d57');
      bg.addColorStop(1, '#14201c');
      octx.fillStyle = bg;
      octx.fillRect(0, 0, size, size);

      const blobs = [
        { a: ot * 1.1, r: 10, rad: 20, c: 'rgba(194, 176, 143, 0.65)' },
        { a: -ot * 0.9 + 2, r: 9, rad: 18, c: 'rgba(147, 212, 188, 0.72)' },
        { a: ot * 0.7 + 4.1, r: 11, rad: 16, c: 'rgba(252, 251, 248, 0.40)' }
      ];
      blobs.forEach((b) => {
        const bx = cx + Math.cos(b.a) * b.r;
        const by = cy + Math.sin(b.a) * b.r;
        const g = octx.createRadialGradient(bx, by, 1, bx, by, b.rad);
        g.addColorStop(0, b.c);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        octx.fillStyle = g;
        octx.beginPath();
        octx.arc(bx, by, b.rad, 0, Math.PI * 2);
        octx.fill();
      });

      if (!reduceMotion) {
        ot += 0.025;
        requestAnimationFrame(drawOrb);
      }
    }
    drawOrb();
  }
})();
