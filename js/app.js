/* ==========================================================================
   Mahmoud Genaidy Portfolio — Main Application & Interaction Controller
   ========================================================================== */

(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none)').matches;

  // --------------------------------------------------------------------------
  // 1. LIGHT / DARK THEME TOGGLE
  // --------------------------------------------------------------------------
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('mg-theme', next); } catch (e) {}
      window.dispatchEvent(new CustomEvent('themechange', { detail: next }));
    });
  }

  // --------------------------------------------------------------------------
  // 2. MOUSE-FOLLOWING AMBIENT GLOW (Hassan Aldakn inspired)
  // --------------------------------------------------------------------------
  const cursorGlow = document.getElementById('cursor-glow');
  if (cursorGlow && !isTouch && !reduceMotion) {
    let gx = -999, gy = -999, tx = -999, ty = -999, active = false;
    window.addEventListener('pointermove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!active) {
        active = true;
        gx = tx; gy = ty;
        cursorGlow.style.opacity = '1';
      }
    }, { passive: true });
    function tickGlow() {
      if (active) {
        gx += (tx - gx) * 0.1;
        gy += (ty - gy) * 0.1;
        cursorGlow.style.transform = `translate3d(${gx}px, ${gy}px, 0) translate(-50%, -50%)`;
      }
      requestAnimationFrame(tickGlow);
    }
    requestAnimationFrame(tickGlow);
  }

  // --------------------------------------------------------------------------
  // 3. TOP SCROLL PROGRESS BAR + ACTIVE NAV SPY
  // --------------------------------------------------------------------------
  const progressBar = document.getElementById('scroll-progress');
  const spyLinks = [...document.querySelectorAll('.nav-link[data-spy]')];
  const spySections = spyLinks.map((a) => document.getElementById(a.dataset.spy)).filter(Boolean);
  const floatingDock = document.getElementById('floating-dock');
  const contactSection = document.getElementById('contact');

  // --------------------------------------------------------------------------
  // 4. SCROLL-SCRUBBED WORD-BY-WORD MANIFESTO (Ahmed Genaidy inspired)
  // --------------------------------------------------------------------------
  const manifestoEl = document.getElementById('manifesto-text');
  let manifestoWords = [];
  const accentSet = new Set(['satellite', 'remote', 'sensing', 'pressurized', 'farmland.', 'deterministic', 'Python', 'pipelines,', 'measurable', 'water', 'cubic', 'meter']);
  if (manifestoEl) {
    const raw = manifestoEl.textContent.trim().split(/\s+/);
    manifestoEl.innerHTML = raw.map((w) => {
      const cls = accentSet.has(w) ? 'manifesto-word manifesto-word--accent' : 'manifesto-word';
      return `<span class="${cls}">${w}</span>`;
    }).join(' ');
    manifestoWords = [...manifestoEl.querySelectorAll('.manifesto-word')];
  }

  let scrollTicking = false;
  function onScrollFrame() {
    scrollTicking = false;
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
    if (progressBar) progressBar.style.width = `${pct}%`;

    // Active section highlight
    let currentId = '';
    const marker = window.scrollY + 180;
    for (const sec of spySections) {
      if (sec.offsetTop <= marker) currentId = sec.id;
    }
    spyLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.spy === currentId));

    // Context-aware Floating Dock: quiet at top of Hero and when Contact card is in view
    if (floatingDock) {
      let contactVisible = false;
      if (contactSection) {
        const cr = contactSection.getBoundingClientRect();
        contactVisible = cr.top < window.innerHeight * 0.85;
      }
      const hideDock = window.scrollY < 280 || contactVisible;
      floatingDock.classList.toggle('is-quiet', hideDock);
    }

    // Word-by-word illumination in About manifesto
    if (manifestoEl && manifestoWords.length) {
      if (reduceMotion) {
        manifestoWords.forEach((w) => w.classList.add('is-lit'));
      } else {
        const rect = manifestoEl.getBoundingClientRect();
        const start = window.innerHeight * 0.88;
        const end = window.innerHeight * 0.25;
        const progress = Math.min(1, Math.max(0, (start - rect.top) / Math.max(1, start - end)));
        const litCount = Math.ceil(progress * manifestoWords.length);
        manifestoWords.forEach((w, idx) => w.classList.toggle('is-lit', idx < litCount));
      }
    }
  }

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(onScrollFrame);
    }
  }, { passive: true });
  onScrollFrame();

  // --------------------------------------------------------------------------
  // 5. HERO TYPEWRITER CYCLING ROLE SUBTITLE
  // --------------------------------------------------------------------------
  const typeEl = document.getElementById('hero-type-word');
  const phrases = [
    'FAO WaPOR v3 analytics',
    'vibe-coded GIS for agriculture',
    'center-pivot diagnostics',
    'Geospatial AI & MCP tools',
    'precision irrigation systems'
  ];
  if (typeEl && !reduceMotion) {
    let pIdx = 0, cIdx = phrases[0].length, deleting = true;
    setTimeout(stepType, 2200);
    function stepType() {
      const target = phrases[pIdx];
      if (deleting) {
        cIdx--;
        typeEl.textContent = target.slice(0, cIdx);
        if (cIdx === 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
          setTimeout(stepType, 320);
        } else {
          setTimeout(stepType, 34);
        }
      } else {
        cIdx++;
        typeEl.textContent = target.slice(0, cIdx);
        if (cIdx === target.length) {
          deleting = true;
          setTimeout(stepType, 2200);
        } else {
          setTimeout(stepType, 56);
        }
      }
    }
  }

  // --------------------------------------------------------------------------
  // 6. SCROLL REVEALS + SKILL BAR FILL ANIMATION
  // --------------------------------------------------------------------------
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (reduceMotion) {
    revealEls.forEach((el) => el.classList.add('is-in'));
  } else {
    const revIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => revIO.observe(el));
  }

  const skillsGrid = document.getElementById('skills-grid');
  if (skillsGrid) {
    const fillBars = () => {
      skillsGrid.querySelectorAll('.skill-fill').forEach((bar) => {
        bar.style.width = `${bar.dataset.width || 80}%`;
      });
    };
    if (reduceMotion) {
      fillBars();
    } else {
      const skillIO = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          fillBars();
          skillIO.disconnect();
        }
      }, { threshold: 0.18 });
      skillIO.observe(skillsGrid);
    }
  }

  // --------------------------------------------------------------------------
  // 7. PROJECT FILTERS & HOVER / IN-VIEW VIDEO PLAYBACK
  // --------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('[data-filter]');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      projectCards.forEach((card) => {
        const tags = (card.dataset.tags || '').split(' ');
        card.classList.toggle('is-hidden', f !== 'all' && !tags.includes(f));
      });
    });
  });

  // Gentle auto-play for card preview videos when scrolled into view
  const cardVideos = document.querySelectorAll('.project-media video');
  if (!reduceMotion && cardVideos.length) {
    const vidIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const vid = entry.target;
        if (entry.isIntersecting) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      });
    }, { threshold: 0.25 });
    cardVideos.forEach((v) => vidIO.observe(v));
  }

  // --------------------------------------------------------------------------
  // 8. TABBED JOURNEY TIMELINE + EXPANDABLE DETAILS DRAWERS
  // --------------------------------------------------------------------------
  const jTabs = document.querySelectorAll('[data-journey]');
  const jPanels = document.querySelectorAll('.journey-panel');
  jTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.journey;
      jTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      jPanels.forEach((p) => p.classList.toggle('is-hidden', p.id !== `journey-${key}`));
    });
  });

  document.querySelectorAll('.details-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const row = btn.closest('.career-row');
      const expanded = row.classList.toggle('is-expanded');
      btn.setAttribute('aria-expanded', String(expanded));
      btn.textContent = expanded ? 'Hide' : 'Details';
    });
  });

  // --------------------------------------------------------------------------
  // 9. "MORE ABOUT MAHMOUD" 3D MODAL + 15-COUNTRY VECTOR FLAG STRIP & GLOBE
  // --------------------------------------------------------------------------
  const moreModal = document.getElementById('more-modal');
  const more3dCanvas = document.getElementById('more-3d-canvas');
  const more3dPill = document.getElementById('more-3d-pill');
  const more3dHint = document.getElementById('more-3d-hint');
  const more3dCaption = document.getElementById('more-3d-caption');
  const more3D = more3dCanvas && window.createMoreAbout3D ? window.createMoreAbout3D(more3dCanvas) : null;
  let lastTrigger = null;

  const MORE_TAB_META = {
    sports: {
      pill: '3D SCENE · #23 BASKETBALL & DUAL FEDERATIONS',
      hint: 'Move cursor to tilt 3D basketball',
      caption: '<span>PLAYER 2015–2022 (#23)</span><span>·</span><span>REFEREE 2018–NOW (EGYPT &amp; ITALY FIP)</span>'
    },
    volunteer: {
      pill: '3D SCENE · EUROPEAN SOLIDARITY CONSTELLATION',
      hint: 'Move cursor to orbit 3D network',
      caption: '<span>ESC MATERA (05–08/2026)</span><span>·</span><span>LINK ASSOCIATION ALTAMURA (11–12/2025)</span>'
    },
    travel: {
      pill: '3D INTERACTIVE GLOBE · 15 COUNTRIES VISITED',
      hint: 'Drag globe or click any flag below',
      caption: '<span>15 COUNTRIES</span><span>·</span><span>MENA · MEDITERRANEAN · CENTRAL &amp; NORTHERN EUROPE</span>'
    }
  };

  function setMoreTab(key) {
    moreTabs.forEach((t) => {
      const active = t.dataset.moreTab === key;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    morePanels.forEach((p) => p.classList.toggle('is-hidden', p.id !== `more-panel-${key}`));
    const meta = MORE_TAB_META[key];
    if (meta) {
      if (more3dPill) more3dPill.textContent = meta.pill;
      if (more3dHint) more3dHint.textContent = meta.hint;
      if (more3dCaption) more3dCaption.innerHTML = meta.caption;
    }
    if (more3D) more3D.setMode(key);
  }

  function openMoreModal(trigger, initialTab) {
    if (!moreModal) return;
    lastTrigger = trigger || document.activeElement;
    closeMobileMenu();
    moreModal.classList.add('is-open');
    moreModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (initialTab && MORE_TAB_META[initialTab]) setMoreTab(initialTab);
    if (more3D) {
      setTimeout(() => more3D.start(), 60);
    }
    const closeBtn = moreModal.querySelector('[data-close-more]');
    if (closeBtn) closeBtn.focus();
  }

  function closeMoreModal() {
    if (!moreModal || !moreModal.classList.contains('is-open')) return;
    moreModal.classList.remove('is-open');
    moreModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (more3D) more3D.stop();
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
  }

  document.querySelectorAll('[data-open-more]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-open-more') || '';
      openMoreModal(btn, MORE_TAB_META[tab] ? tab : null);
    });
  });
  document.querySelectorAll('[data-close-more]').forEach((btn) => {
    btn.addEventListener('click', closeMoreModal);
  });
  if (moreModal) {
    moreModal.addEventListener('click', (e) => {
      if (e.target === moreModal) closeMoreModal();
    });
  }

  // Modal Tabs
  const moreTabs = document.querySelectorAll('[data-more-tab]');
  const morePanels = document.querySelectorAll('.more-panel');
  moreTabs.forEach((tab) => {
    tab.addEventListener('click', () => setMoreTab(tab.dataset.moreTab));
  });

  // Render all 15 Crisp Vector Country Flags into #about Bio Strip & Travel 3D Globe Picker
  const countries = window.MG_COUNTRIES || [];
  const bioFlagsRow = document.getElementById('bio-flags-row');
  const travelFlagGrid = document.getElementById('travel-flag-grid');
  const travelNoteEl = document.getElementById('travel-note');

  function selectTravelCountry(code) {
    const item = countries.find((c) => c.code === code);
    if (!item) return;
    if (travelFlagGrid) {
      travelFlagGrid.querySelectorAll('.travel-flag-btn').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.countryCode === code);
      });
    }
    if (travelNoteEl) {
      travelNoteEl.innerHTML = `<strong>${item.name} (${item.city} · ${item.lat.toFixed(2)}°N, ${item.lon.toFixed(2)}°E):</strong> ${item.note}`;
    }
    if (more3D) more3D.focusCountry(code);
  }

  if (bioFlagsRow && countries.length) {
    bioFlagsRow.innerHTML = countries.map((c) => (
      `<button type="button" class="bio-flag-chip" title="${c.name} (${c.city})" data-jump-country="${c.code}">
        <span class="flag-svg" aria-hidden="true">${c.svg}</span>
        <span>${c.name}</span>
      </button>`
    )).join('');
    bioFlagsRow.querySelectorAll('[data-jump-country]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const code = btn.dataset.jumpCountry;
        openMoreModal(btn, 'travel');
        setTimeout(() => selectTravelCountry(code), 90);
      });
    });
  }

  if (travelFlagGrid && countries.length) {
    travelFlagGrid.innerHTML = countries.map((c) => (
      `<button type="button" class="travel-flag-btn ${c.code === 'IT' ? 'is-active' : ''}" data-country-code="${c.code}">
        <span class="flag-svg" aria-hidden="true">${c.svg}</span>
        <span>${c.name}</span>
      </button>`
    )).join('');
    travelFlagGrid.querySelectorAll('[data-country-code]').forEach((btn) => {
      btn.addEventListener('click', () => selectTravelCountry(btn.dataset.countryCode));
    });
  }

  window.addEventListener('resize', () => {
    if (more3D && moreModal && moreModal.classList.contains('is-open')) more3D.resize();
  });

  // --------------------------------------------------------------------------
  // 10. CINEMA VIDEO & 6-FIGURE PUBLICATION LIGHTBOX
  // --------------------------------------------------------------------------
  const lightbox = document.getElementById('media-lightbox');
  const lbTitle = document.getElementById('lightbox-title');
  const lbStage = document.getElementById('lightbox-stage');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbNav = document.getElementById('lightbox-nav');

  const VIDEOS = {
    'intro-reel': {
      title: 'Mahmoud Genaidy — Pixel-Art Introduction Video (0:49)',
      src: 'assets/videos/mahmoud-intro-reel.mp4',
      poster: 'assets/videos/mahmoud-intro-poster.jpg',
      externalUrl: 'https://www.linkedin.com/in/abdelmageed2000/',
      externalLabel: 'View on LinkedIn ↗',
      caption: 'From Cairo & CIHEAM Bari to 20 m FAO WaPOR v3 satellite wheat diagnostics and open-source Geospatial AI.'
    },
    'wapor-assistant': {
      title: 'WaPOR v3 Assistant — Interactive Satellite Water & Crop Analytics (1:35)',
      src: 'assets/videos/wapor-assistant-demo.mp4',
      poster: 'assets/videos/wapor-assistant-poster.jpg',
      externalUrl: 'https://lnkd.in/p/e-sVYsM8',
      externalLabel: 'View LinkedIn Post ↗',
      caption: 'Draw a circle on a center-pivot field, ask in plain English, drill down to a single 20 m pixel time series, and inspect raw FAO WaPOR v3 sources.'
    },
    'wapor-mcp': {
      title: 'WaPOR v3 MCP Server — 45s Technical Motion Showcase',
      src: 'assets/videos/wapor-mcp-demo.mp4',
      poster: 'assets/videos/wapor-mcp-poster.jpg',
      caption: '14 standalone FAO WaPOR v3 MCP tools streaming 29 KB AOI clips from 4.2 GB COGs with 30 m weak-zone uniformity.'
    },
    'qgis-mcp': {
      title: 'QGIS × Universal MCP — 54s Master Showreel',
      src: 'assets/videos/qgis-mcp-demo.mp4',
      poster: 'assets/videos/qgis-mcp-poster.jpg',
      caption: '125 PyQGIS tools orchestrated via Antigravity, Claude Code & ChatGPT for live raster styling, zonal stats & export.'
    }
  };

  const FIGURES = [
    { src: 'assets/figures/Graphical_Abstract.png', title: 'Graphical Abstract — Field-Scale Desert Center-Pivot Wheat (AWM Manuscript)', caption: '1 / 6 · Integrating 20 m FAO WaPOR v3 Level-3 rasters, farm ground records, and deterministic MCP AI workflows.' },
    { src: 'assets/figures/Fig1_Seasonal_Water_Balance_Yield_WP.png', title: 'Figure 1 — Seasonal Water Balance, Yield & Water Productivity', caption: '2 / 6 · Applied irrigation (595–667 mm) vs. AETI (334–386 mm), consumed fraction (52–60%), and CWP vs. IWP.' },
    { src: 'assets/figures/Fig2_Phenological_Stage_Dynamics.png', title: 'Figure 2 — Phenological Stage Dynamics (FAO-56 & NPP)', caption: '3 / 6 · Initial bare-soil evaporation (65–90%) vs. mid-season crop adequacy drop (0.70–0.74).' },
    { src: 'assets/figures/Fig3_Spatial_Diagnostics_and_Hotspots.png', title: 'Figure 3 — 20 m Intra-Pivot Spatial Diagnostics & Hotspots', caption: '4 / 6 · Core-pixel uniformity and persistent outer-span dry-soil deficit zone (138 core pixels on Pivot 2).' },
    { src: 'assets/figures/Fig4_Irrigation_Scenarios_Tradeoff.png', title: 'Figure 4 — Irrigation Redistribution Scenarios & Yield Trade-Off', caption: '5 / 6 · Scenario 2 projects 10.3–22.4% pumping savings with +0.76–1.22 t/ha upper-bound yield gain.' },
    { src: 'assets/figures/Fig5_Agentic_MCP_Workflow_and_Uncertainty.png', title: 'Figure 5 — Deterministic MCP Agentic Workflow & EG-ZAN Bounds', caption: '6 / 6 · Embedding historical Nile Delta eddy-covariance uncertainty bounds into automated advisories.' }
  ];

  let lbMode = null;
  let figIndex = 0;

  function openVideoLightbox(key) {
    const v = VIDEOS[key];
    if (!v || !lightbox) return;
    lbMode = 'video';
    lbTitle.textContent = v.title;
    if (v.externalUrl) {
      const linkText = v.externalLabel || 'View LinkedIn Post ↗';
      lbCaption.innerHTML = `${v.caption} &nbsp;<a href="${v.externalUrl}" target="_blank" rel="noopener noreferrer" style="color:#7bc4a9; text-decoration:underline; white-space:nowrap;">${linkText}</a>`;
    } else {
      lbCaption.textContent = v.caption;
    }
    lbStage.innerHTML = `<video controls autoplay playsinline poster="${v.poster}"><source src="${v.src}" type="video/mp4" /></video>`;
    lbNav.style.display = 'none';
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function renderFigure() {
    const f = FIGURES[figIndex];
    lbTitle.textContent = f.title;
    lbCaption.textContent = f.caption;
    lbNav.style.display = 'flex';
    lbStage.innerHTML = `<img src="${f.src}" alt="${f.title}" />`;
  }

  function openFigureLightbox(idx) {
    if (!lightbox) return;
    lbMode = 'figure';
    figIndex = (idx + FIGURES.length) % FIGURES.length;
    renderFigure();
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    lbStage.innerHTML = '';
    lbMode = null;
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('[data-open-video]').forEach((el) => {
    el.addEventListener('click', () => openVideoLightbox(el.dataset.openVideo));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openVideoLightbox(el.dataset.openVideo); }
    });
  });

  document.querySelectorAll('[data-open-figures]').forEach((el) => {
    el.addEventListener('click', () => openFigureLightbox(parseInt(el.dataset.openFigures || '0', 10)));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openFigureLightbox(0); }
    });
  });

  document.querySelectorAll('[data-close-lightbox]').forEach((btn) => btn.addEventListener('click', closeLightbox));
  if (lightbox) {
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  }
  const prevBtn = document.getElementById('fig-prev');
  const nextBtn = document.getElementById('fig-next');
  if (prevBtn) prevBtn.addEventListener('click', () => { figIndex = (figIndex - 1 + FIGURES.length) % FIGURES.length; renderFigure(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { figIndex = (figIndex + 1) % FIGURES.length; renderFigure(); });

  // --------------------------------------------------------------------------
  // 11. MOBILE MENU + KEYBOARD SHORTCUTS
  // --------------------------------------------------------------------------
  const burger = document.getElementById('mobile-burger');
  const mobileMenu = document.getElementById('mobile-menu');

  function closeMobileMenu() {
    if (!mobileMenu || !mobileMenu.classList.contains('is-open')) return;
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    if (burger) burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  }

  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('is-open');
      mobileMenu.setAttribute('aria-hidden', String(!open));
      burger.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('menu-open', open);
    });
    mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMobileMenu));
    window.addEventListener('resize', () => { if (window.innerWidth > 820) closeMobileMenu(); });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeMoreModal();
      closeMobileMenu();
    } else if (lbMode === 'figure' && e.key === 'ArrowRight') {
      figIndex = (figIndex + 1) % FIGURES.length;
      renderFigure();
    } else if (lbMode === 'figure' && e.key === 'ArrowLeft') {
      figIndex = (figIndex - 1 + FIGURES.length) % FIGURES.length;
      renderFigure();
    }
  });

  // --------------------------------------------------------------------------
  // 12. COPY EMAIL / CITATION TOAST + LIVE BARI CLOCK
  // --------------------------------------------------------------------------
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2600);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(label)).catch(() => showToast(text));
    } else {
      showToast(text);
    }
  }

  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => copyText('mahmoudgenaidy23@gmail.com', 'Copied mahmoudgenaidy23@gmail.com'));
  }

  const copyCitationBtn = document.getElementById('copy-citation-btn');
  if (copyCitationBtn) {
    copyCitationBtn.addEventListener('click', () => copyText(
      'Genaidy, M., Sawassi, A., & Sabahy, A. (2026). Diagnosing spatiotemporal irrigation performance and crop water productivity in desert center-pivot wheat using FAO WaPOR v3 Level-3 data, ground records, and deterministic agentic AI workflows. CIHEAM Bari MSc Thesis n. 1155 (Manuscript in preparation for Agricultural Water Management).',
      'Copied citation to clipboard'
    ));
  }

  const clockEl = document.getElementById('bari-clock');
  function updateClock() {
    if (!clockEl) return;
    try {
      const time = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Rome',
        hour: '2-digit',
        minute: '2-digit'
      }).format(new Date());
      clockEl.textContent = `41.04°N 16.88°E · ${time} in Bari, Italy`;
    } catch (e) {}
  }
  updateClock();
  setInterval(updateClock, 30000);
})();
