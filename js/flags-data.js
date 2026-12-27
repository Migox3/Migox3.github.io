/* ==========================================================================
   15 Countries Visited — Crisp Cross-Platform Inline Vector SVG Flags
   + Exact Real-World Coordinates for the 3D Travel Globe
   Order matches Mahmoud Genaidy's verified bio:
   EG, IT, SA, VA, AT, CZ, DE, HU, RS, XK, AL, FI, PL, SK, MK
   ========================================================================== */

(function () {
  'use strict';

  const COUNTRIES = [
    {
      code: 'EG', name: 'Egypt', city: 'Cairo · El-Salhiya', role: 'Home · Roots',
      lat: 30.04, lon: 31.24,
      note: 'Home country — BSc in Agricultural Engineering (Ain Shams University), SEKEM & Khater Sports experience, Egyptian Basketball Federation refereeing, and desert center-pivot field research.',
      svg: `<svg viewBox="0 0 30 20"><rect width="30" height="6.67" fill="#ce1126"/><rect y="6.67" width="30" height="6.67" fill="#ffffff"/><rect y="13.33" width="30" height="6.67" fill="#111111"/><path d="M13.5 8h3l-.6 3.8h-1.8Z" fill="#c09300"/></svg>`
    },
    {
      code: 'IT', name: 'Italy', city: 'Bari · Matera · Parma', role: 'Current Base',
      lat: 41.12, lon: 16.87,
      note: 'Current base in Valenzano / Bari — MSc at CIHEAM Bari & Politecnico di Bari, Italian Basketball Federation (FIP) referee, and ESC volunteering in Matera & Altamura.',
      svg: `<svg viewBox="0 0 30 20"><rect width="10" height="20" fill="#009246"/><rect x="10" width="10" height="20" fill="#ffffff"/><rect x="20" width="10" height="20" fill="#ce2b37"/></svg>`
    },
    {
      code: 'SA', name: 'Saudi Arabia', city: 'Riyadh · Hijaz', role: 'MENA',
      lat: 24.71, lon: 46.68,
      note: 'Visited Saudi Arabia — deepening perspective on hyper-arid water stewardship and Middle Eastern desert landscapes.',
      svg: `<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#006c35"/><rect x="6" y="7" width="18" height="2.2" rx="1" fill="#ffffff"/><rect x="8" y="12" width="14" height="1.3" rx="0.6" fill="#ffffff"/></svg>`
    },
    {
      code: 'VA', name: 'Vatican City', city: 'Vatican City', role: 'Europe',
      lat: 41.90, lon: 12.45,
      note: 'Explored Vatican City & Rome — iconic Renaissance architecture, heritage, and history in the heart of Italy.',
      svg: `<svg viewBox="0 0 30 20"><rect width="15" height="20" fill="#ffe000"/><rect x="15" width="15" height="20" fill="#ffffff"/><circle cx="22.5" cy="10" r="3" fill="none" stroke="#c09300" stroke-width="1.3"/><line x1="20.5" y1="8" x2="24.5" y2="12" stroke="#c09300" stroke-width="1.1"/><line x1="24.5" y1="8" x2="20.5" y2="12" stroke="#9ea7ad" stroke-width="1.1"/></svg>`
    },
    {
      code: 'AT', name: 'Austria', city: 'Vienna · Alps', role: 'Central Europe',
      lat: 48.21, lon: 16.37,
      note: 'Traveled through Austria — alpine river basins, sustainable forestry, and Central European urban life.',
      svg: `<svg viewBox="0 0 30 20"><rect width="30" height="6.67" fill="#ed2939"/><rect y="6.67" width="30" height="6.67" fill="#ffffff"/><rect y="13.33" width="30" height="6.67" fill="#ed2939"/></svg>`
    },
    {
      code: 'CZ', name: 'Czechia', city: 'Prague · Bohemia', role: 'Central Europe',
      lat: 50.08, lon: 14.44,
      note: 'Explored Czechia — historic Vltava bridges, architecture, and Central European culture.',
      svg: `<svg viewBox="0 0 30 20"><rect width="30" height="10" fill="#ffffff"/><rect y="10" width="30" height="10" fill="#d7141a"/><polygon points="0,0 15,10 0,20" fill="#11457e"/></svg>`
    },
    {
      code: 'DE', name: 'Germany', city: 'Berlin · Central DE', role: 'Central Europe',
      lat: 52.52, lon: 13.40,
      note: 'Visited Germany — engineering innovation hubs, green infrastructure, and precision technology culture.',
      svg: `<svg viewBox="0 0 30 20"><rect width="30" height="6.67" fill="#111111"/><rect y="6.67" width="30" height="6.67" fill="#dd0000"/><rect y="13.33" width="30" height="6.67" fill="#ffce00"/></svg>`
    },
    {
      code: 'HU', name: 'Hungary', city: 'Budapest · Danube', role: 'Central Europe',
      lat: 47.50, lon: 19.04,
      note: 'Visited Hungary along the Danube corridor — bridging history, river hydrology, and vibrant city culture.',
      svg: `<svg viewBox="0 0 30 20"><rect width="30" height="6.67" fill="#ce2939"/><rect y="6.67" width="30" height="6.67" fill="#ffffff"/><rect y="13.33" width="30" height="6.67" fill="#477050"/></svg>`
    },
    {
      code: 'RS', name: 'Serbia', city: 'Belgrade · Balkans', role: 'Balkans',
      lat: 44.79, lon: 20.45,
      note: 'Traveled across Serbia — rich Balkan basketball heritage and warm local hospitality.',
      svg: `<svg viewBox="0 0 30 20"><rect width="30" height="6.67" fill="#c6363c"/><rect y="6.67" width="30" height="6.67" fill="#0c4076"/><rect y="13.33" width="30" height="6.67" fill="#ffffff"/><rect x="7" y="5.5" width="4.4" height="6.6" rx="1.6" fill="#c6363c" stroke="#f2c94c" stroke-width="0.9"/></svg>`
    },
    {
      code: 'XK', name: 'Kosovo', city: 'Prizren', role: 'Summer Schools',
      lat: 42.21, lon: 20.74,
      note: 'Completed two international summer schools at University "Ukshin Hoti" Prizren — AI & Human-Machine Interaction (2025, Grade 10) and Green Products & Sustainability (2026).',
      svg: `<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#244aa5"/><path d="M15 6.8 L18.5 10.6 L15 15 L11.5 11.2 Z" fill="#d0a650"/><circle cx="11.4" cy="5.2" r="0.7" fill="#ffffff"/><circle cx="13.2" cy="4.4" r="0.7" fill="#ffffff"/><circle cx="15" cy="4.1" r="0.7" fill="#ffffff"/><circle cx="16.8" cy="4.4" r="0.7" fill="#ffffff"/><circle cx="18.6" cy="5.2" r="0.7" fill="#ffffff"/></svg>`
    },
    {
      code: 'AL', name: 'Albania', city: 'Tirana · Adriatic', role: 'Balkans',
      lat: 41.33, lon: 19.82,
      note: 'Explored Albania across the Adriatic Sea from Bari — Mediterranean coastlines, mountains, and Balkan crossroads.',
      svg: `<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#e41e20"/><path d="M15 5.2 L12.2 7.8 L10.2 7.2 L11.8 10.4 L10.4 13.4 L13.4 12.6 L15 15 L16.6 12.6 L19.6 13.4 L18.2 10.4 L19.8 7.2 L17.8 7.8 Z" fill="#111111"/></svg>`
    },
    {
      code: 'FI', name: 'Finland', city: 'Nordic Lakes', role: 'Northern Europe',
      lat: 60.17, lon: 24.94,
      note: 'Explored Finland — serene Nordic lakelands, boreal ecosystems, and northern environmental stewardship.',
      svg: `<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#ffffff"/><rect x="8.5" width="4.8" height="20" fill="#003580"/><rect y="7.6" width="30" height="4.8" fill="#003580"/></svg>`
    },
    {
      code: 'PL', name: 'Poland', city: 'Warsaw · Kraków', role: 'Central Europe',
      lat: 52.23, lon: 21.01,
      note: 'Visited Poland — historic squares, agricultural heartlands, and rich Central European culture.',
      svg: `<svg viewBox="0 0 30 20"><rect width="30" height="10" fill="#ffffff"/><rect y="10" width="30" height="10" fill="#dc143c"/></svg>`
    },
    {
      code: 'SK', name: 'Slovakia', city: 'Bratislava · Tatras', role: 'Central Europe',
      lat: 48.15, lon: 17.11,
      note: 'Traveled through Slovakia along the Danube and Carpathian foothills.',
      svg: `<svg viewBox="0 0 30 20"><rect width="30" height="6.67" fill="#ffffff"/><rect y="6.67" width="30" height="6.67" fill="#0b4ea2"/><rect y="13.33" width="30" height="6.67" fill="#ee1c25"/><path d="M7 6.2h5.2v4.6c0 2-2.6 3.2-2.6 3.2s-2.6-1.2-2.6-3.2Z" fill="#ee1c25" stroke="#ffffff" stroke-width="0.7"/><line x1="9.6" y1="7.2" x2="9.6" y2="11.6" stroke="#ffffff" stroke-width="0.9"/><line x1="8.1" y1="8.6" x2="11.1" y2="8.6" stroke="#ffffff" stroke-width="0.8"/></svg>`
    },
    {
      code: 'MK', name: 'North Macedonia', city: 'Skopje · Ohrid', role: 'Balkans',
      lat: 41.99, lon: 21.43,
      note: 'Visited North Macedonia — Balkan heritage, mountain valleys, and ancient Lake Ohrid.',
      svg: `<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#d20000"/><g fill="#ffe600"><polygon points="0,0 4,0 15,10 0,3"/><polygon points="30,0 26,0 15,10 30,3"/><polygon points="0,20 4,20 15,10 0,17"/><polygon points="30,20 26,20 15,10 30,17"/><polygon points="13.5,0 16.5,0 15,10"/><polygon points="13.5,20 16.5,20 15,10"/><polygon points="0,8.5 0,11.5 15,10"/><polygon points="30,8.5 30,11.5 15,10"/><circle cx="15" cy="10" r="3.4" stroke="#d20000" stroke-width="0.9"/></g></svg>`
    }
  ];

  window.MG_COUNTRIES = COUNTRIES;
})();
