// Набор иконок игры. Линейные UI-иконки — сетка 24×24, тематические игровые — 48×48.
// Цвета: currentColor (основной) и var(--ia) — акцентный (по умолчанию янтарный).

const A = 'var(--ia, #FFB020)';
const A2 = 'var(--ia2, #3CC8FF)';

// ── UI (24×24, обводка 1.75)
const UI = {
  home: '<path d="M3.5 10.5 12 3.8l8.5 6.7"/><path d="M5.5 9v10.2h4.6v-5.6h3.8v5.6h4.6V9"/>',
  map: '<path d="M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"/><path d="M9 4.5v13M15 6.6v13"/>',
  library: '<rect x="3.5" y="4" width="4.2" height="16" rx="1"/><rect x="9.9" y="4" width="4.2" height="16" rx="1"/><path d="m16.6 5.2 3.9-1 3 15.2-3.9 1z" transform="translate(-2 0)"/><path d="M3.5 8h4.2M9.9 8h4.2"/>',
  book: '<path d="M12 6.5C10 5 7 4.5 3.5 5v13.5C7 18 10 18.5 12 20c2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5V20"/>',
  settings: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2 5.5 5.5"/><circle cx="12" cy="12" r="6.6"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="m10 8.3 5.6 3.7-5.6 3.7z" fill="currentColor"/>',
  back: '<path d="M19 12H5.5M11 6l-6 6 6 6"/>',
  next: '<path d="M5 12h13.5M13 6l6 6-6 6"/>',
  calc: '<rect x="5" y="2.8" width="14" height="18.4" rx="2.2"/><rect x="8" y="5.8" width="8" height="3.6" rx=".8"/><path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.6h.01M12 16.6h.01M15.5 16.6h.01" stroke-width="2.6"/>',
  check: '<path d="m4.5 12.5 4.8 4.8L19.5 7"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  warning: '<path d="M12 3.6 2.8 19.6h18.4z"/><path d="M12 9.5v4.6M12 16.9h.01"/>',
  fail: '<path d="M8.1 3h7.8L21 8.1v7.8L15.9 21H8.1L3 15.9V8.1z"/><path d="m9 9 6 6M15 9l-6 6"/>',
  ok: '<circle cx="12" cy="12" r="9"/><path d="m7.8 12.3 3 3 5.4-6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6h.01"/>',
  star: '<path d="m12 3.2 2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6-4.5-4.2 6.1-.8z"/>',
  wind: '<path d="M3 9h11.5a2.8 2.8 0 1 0-2.8-2.8M3 13h15.5a2.8 2.8 0 1 1-2.8 2.8M3 17h7"/>',
  quake: '<path d="M2.5 12h3.5l2-5 3 11 2.6-8 1.8 4H21.5"/>',
  flow: '<path d="M3 9c2 0 2-1.6 4-1.6S9 9 11 9s2-1.6 4-1.6S17 9 19 9"/><path d="M3 14c2 0 2-1.6 4-1.6S9 14 11 14s2-1.6 4-1.6S17 14 19 14"/><path d="m18 16.5 3 2-3 2"/><path d="M3 18.5h18"/>',
  span: '<path d="M3 6v12M21 6v12M6 12h12M8.6 9.2 5.8 12l2.8 2.8M15.4 9.2l2.8 2.8-2.8 2.8"/>',
  height: '<path d="M6 3h12M6 21h12M12 6v12M9.2 8.6 12 5.8l2.8 2.8M9.2 15.4 12 18.2l2.8-2.8"/>',
  ground: '<path d="M3 7.5h18M3 12h18M3 16.5h18"/><path d="M6 7.5v4.5M11 12v4.5M16 7.5v4.5M8 16.5v4M18 16.5v4" stroke-width="1.3"/>',
  ship: '<path d="M3 15.5h18l-2.4 4.2H5.4z"/><path d="M6 15.5V11h12v4.5M9 11V7.5h5V11M11.5 7.5V4"/>',
  pier: '<path d="M3 7h18M7 7v11M17 7v11M4 20h6M14 20h6"/>',
  cost: '<circle cx="12" cy="12" r="9"/><path d="M10 17V7.5h3.2a2.6 2.6 0 0 1 0 5.2H8.5M8.5 15h5"/>',
  stress: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 15c4 0 4-6 9-6s5 6 9 6" /><path d="M7 4v16M12 4v16M17 4v16" stroke-width="1" opacity=".55"/>',
  forces: '<path d="M2.5 12h5M7.5 12 5 9.5M7.5 12 5 14.5M21.5 12h-5M16.5 12l2.5-2.5M16.5 12l2.5 2.5"/><rect x="9" y="9.5" width="6" height="5" rx="1"/>',
  orbit: '<ellipse cx="12" cy="12" rx="9.5" ry="4.2"/><path d="m17.6 5.2 2.8 3-3.8.9"/><circle cx="12" cy="12" r="2"/>',
  reset: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9"/><path d="M4.5 4.5V9H9"/>',
  user: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5"/>',
  hint: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.8.6 1.1 1.4 1.1 2.4V16h5v-.8c0-1 .3-1.8 1.1-2.4A6 6 0 0 0 12 3z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.3l3.4 2"/>',
  sound: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/>',
  layers: '<path d="m12 3.5 9 4.6-9 4.6-9-4.6z"/><path d="m3 12.2 9 4.6 9-4.6M3 16.2l9 4.6 9-4.6"/>',
  graph: '<path d="M3.5 20.5h17M5.5 17l4-5 3.5 3 5.5-8"/><path d="M15 7h3.5v3.5"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/><path d="M12 1.8v4M12 18.2v4M1.8 12h4M18.2 12h4"/>',
  fullscreen: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/>',
  trophy: '<path d="M7.5 4h9v5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 6H4.5a3 3 0 0 0 3 4M16.5 6h3a3 3 0 0 1-3 4M12 13.5V17M8.5 20.5h7M9.5 17h5v3.5h-5z"/>',
};

// ── Игровые тематические (48×48)
const W = (d) => `<path d="${d}" stroke-width="2.2"/>`;
const WAVES = (y) =>
  W(`M4 ${y}c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2 2.5-2 5-2 2.5 2 5 2 2.5-2 5-2 2.5 2 5 2`);

const GAME = {
  // мосты
  'br-beam': `<rect x="4" y="15" width="40" height="7" rx="1.6" fill="${A}" stroke="none"/><path d="M3 15h42" stroke-width="2.6"/><rect x="11.5" y="22" width="5" height="15" rx="1" fill="currentColor" stroke="none" opacity=".9"/><rect x="31.5" y="22" width="5" height="15" rx="1" fill="currentColor" stroke="none" opacity=".9"/>${WAVES(41)}`,
  'br-truss': `<path d="M4 33h40" stroke-width="3"/><path d="M10 15h28" stroke-width="2.8"/><path d="M4 33 10 15 16 33 22 15 28 33 34 15 40 33 44 33M38 15l6 18" stroke="${A}" stroke-width="2.4"/><path d="M10 15v18M22 15v18M34 15v18" stroke-width="1.4" opacity=".6"/>${WAVES(41)}`,
  'br-arch': `<path d="M3 14h42" stroke-width="2.8"/><path d="M6 38C10 22 17 17 24 17s14 5 18 21" stroke="${A}" stroke-width="3.6"/><path d="M11 14v13M17 14v5.5M24 14v3M31 14v5.5M37 14v13" stroke-width="1.8"/><path d="M2 38h8M38 38h8" stroke-width="2.6"/>${WAVES(43)}`,
  'br-cantilever': `<path d="M3 31h42" stroke-width="2.8"/><path d="M5 31 13 13 21 31M27 31l8-18 8 18" fill="${A}" fill-opacity=".28" stroke="${A}" stroke-width="2.4"/><path d="M5 31l4-9M9 22h8M17 22l4 9M27 31l4-9M31 22h8M39 22l4 9" stroke-width="1.4" opacity=".7"/><path d="M13 13v24M35 13v24" stroke-width="3"/>${WAVES(42)}`,
  'br-cable': `<path d="M24 5v34" stroke="${A}" stroke-width="3.6"/><path d="M24 8 6 30M24 11 12 30M24 14 18 30M24 8l18 22M24 11l12 19M24 14l6 16" stroke-width="1.5"/><path d="M3 30h42" stroke-width="3"/>${WAVES(43)}`,
  'br-suspension': `<path d="M12 7v31M36 7v31" stroke-width="3.2"/><path d="M2 25 12 8c4 13 8 17 12 17s8-4 12-17l10 17" stroke="${A}" stroke-width="2.6"/><path d="M17 17.5V31M21 22.5V31M24 24.6V31M27 22.5V31M31 17.5V31" stroke-width="1.3"/><path d="M2 31h44" stroke-width="2.8"/>${WAVES(43)}`,
  'br-pontoon': `<path d="M3 22h42" stroke-width="2.8"/><rect x="5" y="24" width="10" height="7" rx="3" fill="${A}" stroke="none"/><rect x="19" y="24" width="10" height="7" rx="3" fill="${A}" stroke="none"/><rect x="33" y="24" width="10" height="7" rx="3" fill="${A}" stroke="none"/>${WAVES(32)}${W('M4 38c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2 2.5-2 5-2 2.5 2 5 2 2.5-2 5-2 2.5 2 5 2')}`,
  // локации
  'loc-canal': `<path d="M3 40V14h9v26M36 40V18h9v22" fill="${A}" fill-opacity=".22"/><path d="M6 18h3M6 23h3M6 28h3M39 22h3M39 27h3M39 32h3" stroke-width="1.6"/><path d="M12 28h24" stroke-width="2.4"/><path d="M14 33c0-3 4.5-5 10-5s10 2 10 5" stroke="${A}" stroke-width="2.4"/>${W('M13 40c2 0 2-1.6 4-1.6s2 1.6 4 1.6 2-1.6 4-1.6 2 1.6 4 1.6 2-1.6 4-1.6 2 1.6 4 1.6')}`,
  'loc-river': `<path d="M4 20 13 9l6 7 5-5 9 10" opacity=".55"/><path d="M33 21v-9M30 18l3-5 3 5M29.5 21.5l3.5-6 3.5 6" stroke="${A}" stroke-width="1.8"/><path d="M6 27c5 0 6 4 12 4s7-4 12-4 7 4 12 4" stroke="${A2}" stroke-width="2.6"/><path d="M4 35c5 0 6 4 12 4s7-4 12-4 7 4 12 4" stroke="${A2}" stroke-width="2.6"/><path d="M37 34l4 1.5-2.5 3.5" stroke-width="2"/>`,
  'loc-gorge': `<path d="M3 16h12l3 7 2 18H3zM45 16H33l-3 7-2 18h17z" fill="${A}" fill-opacity=".28"/><path d="M3 16h12l3 7 2 18M45 16H33l-3 7-2 18"/><path d="M15 16h18" stroke-dasharray="3 3" stroke-width="1.8"/><path d="M20 41h8" stroke="${A2}" stroke-width="2.6"/><path d="M8 16l5-8 5 8M30 16l6-10 6 10" stroke-width="1.6" opacity=".6"/>`,
  'loc-strait': `<path d="M3 21c4-4 7-5 10-5 3 0 5 3 7 5M30 21c3-3 6-6 9-6 3 0 5 2 6 6" opacity=".55"/><path d="M38 21v-11M36 13h4" stroke-width="2"/><path d="M14 30h16l-2.4 4H16.4z" fill="${A}" stroke="${A}" stroke-width="1.5"/><path d="M18 30v-5h6v5M21 25v-3" stroke-width="1.6"/>${W('M3 38c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2 2.5-2 5-2 2.5 2 5 2 2.5-2 5-2 2.5 2 5 2')}${W('M3 43c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2 2.5-2 5-2 2.5 2 5 2 2.5-2 5-2 2.5 2 5 2')}`,
  'loc-valley': `<circle cx="36" cy="12" r="4.5" fill="${A}" stroke="none"/><path d="M2 30c6-8 12-10 18-5s10 6 14 2 8-5 12-3" /><path d="M2 38c8-4 16-5 22-3s14 3 22-1" opacity=".6"/><path d="M8 44 16 31M22 44l4-13" stroke="${A}" stroke-width="2"/><path d="M12 39h8M14.5 35h7" stroke-width="1.6"/>`,
  'loc-lake': `<path d="M8 30a16 16 0 0 1 32 0" stroke="${A}" stroke-width="2.4" fill="${A}" fill-opacity=".18"/><path d="M3 30h42" stroke-width="2.2"/><path d="M9 35h12M27 35h10M14 40h20" stroke="${A2}" stroke-width="2.2"/><path d="M6 30V20M9 30v-7M42 30v-9" stroke-width="1.8"/><circle cx="6" cy="19" r="1.4" fill="currentColor"/><circle cx="42" cy="20" r="1.4" fill="currentColor"/>`,
  // нагрузки
  'load-ped': `<circle cx="18" cy="9.5" r="3.6" fill="${A}" stroke="none"/><path d="M18 14v12l-4 12M18 26l4 12M12 21l6-5 6 5" stroke-width="2.6"/><circle cx="32" cy="13" r="3" fill="currentColor" stroke="none" opacity=".7"/><path d="M32 17v9l-3 10M32 26l3 10M27.5 22l4.5-4 4.5 4" stroke-width="2.2" opacity=".7"/><path d="M4 41h40" stroke-width="2"/>`,
  'load-car': `<path d="M5 31v-6l5-1 5-7h15l7 7 5 1v6z" fill="${A}" fill-opacity=".9" stroke="${A}" stroke-width="1.5"/><path d="M17 18.5h6v5.5h-10zM25 18.5h4.5l5 5.5H25z" fill="currentColor" stroke="none" opacity=".75"/><circle cx="14" cy="32" r="4" fill="currentColor" stroke="none"/><circle cx="35" cy="32" r="4" fill="currentColor" stroke="none"/><path d="M3 39h42" stroke-width="2"/>`,
  'load-truck': `<rect x="3" y="12" width="26" height="18" rx="1.5" fill="${A}" fill-opacity=".9" stroke="none"/><path d="M29 18h8l6 7v6H29z" fill="currentColor" stroke="none" opacity=".85"/><path d="M32 20.5h4l3 4h-7z" fill="${A}" stroke="none"/><circle cx="11" cy="33" r="3.6" fill="currentColor" stroke="none"/><circle cx="20" cy="33" r="3.6" fill="currentColor" stroke="none"/><circle cx="37" cy="33" r="3.6" fill="currentColor" stroke="none"/><path d="M3 40h42" stroke-width="2"/>`,
  'load-train': `<path d="M8 33V12a4 4 0 0 1 4-4h24a4 4 0 0 1 4 4v21z" fill="${A}" fill-opacity=".9" stroke="none"/><rect x="12" y="12" width="24" height="9" rx="1.5" fill="currentColor" stroke="none" opacity=".8"/><circle cx="15" cy="27.5" r="2" fill="currentColor" stroke="none"/><circle cx="33" cy="27.5" r="2" fill="currentColor" stroke="none"/><path d="M13 33 8 41M35 33l5 8M10.5 37.5h27M5 41.5h38" stroke-width="2"/>`,
  // теория
  'th-history': `<path d="M6 40V20a18 18 0 0 1 36 0v20" stroke="${A}" stroke-width="2.6"/><path d="M14 40V21a10 10 0 0 1 20 0v19"/><path d="M6 26h8M34 26h8M6 33h8M34 33h8M17.5 12.5l-3-3.5M24 10.5V6M30.5 12.5l3-3.5" stroke-width="1.6"/><path d="M3 40h42" stroke-width="2.4"/>`,
  'th-types': `<path d="M4 18h18M26 18h18" stroke-width="2.4"/><path d="M6 26c2-5 4-7 7-7s5 2 7 7" stroke="${A}" stroke-width="2.2"/><path d="M30 18l4-9 4 9M34 9v14" stroke="${A}" stroke-width="2"/><path d="M4 38h18M26 38h18" stroke-width="2.4"/><path d="M8 38v5M18 38v5" stroke-width="2"/><path d="M28 38l3-7 3 7 3-7 3 7 3-7" stroke="${A}" stroke-width="1.8"/>`,
  'th-forces': `<rect x="14" y="19" width="20" height="10" rx="1.5" fill="${A}" fill-opacity=".3" stroke="${A}"/><path d="M3 24h8M11 24l-3.5-3.5M11 24l-3.5 3.5M45 24h-8M37 24l3.5-3.5M37 24l3.5 3.5" stroke-width="2.4"/><path d="M24 4v10M24 14l-3-3M24 14l3-3" stroke-width="2"/><path d="M19 34l-3 6M29 34l3 6" stroke-width="1.8" opacity=".6"/>`,
  'th-loads': `<path d="M4 30h40" stroke-width="3"/><path d="M8 30v8M40 30v8" stroke-width="2.6"/><path d="M15 6h18l3 14H12z" fill="${A}" fill-opacity=".9" stroke="none"/><text x="24" y="17.5" text-anchor="middle" font-size="9" font-weight="800" fill="#0B1626" font-family="Inter,Arial">т</text><path d="M14 22v5M24 22v5M34 22v5" stroke-width="2"/><path d="M12 25l2 2 2-2M22 25l2 2 2-2M32 25l2 2 2-2" stroke-width="1.6"/>`,
  'th-materials': `<path d="M5 7h16M5 23h16M13 7v16" stroke="${A}" stroke-width="3.4"/><rect x="26" y="7" width="17" height="7" rx="1"/><rect x="26" y="16" width="8" height="7" rx="1"/><rect x="35" y="16" width="8" height="7" rx="1"/><path d="M5 29h38v12H5z" opacity=".9"/><path d="M8 35h.01M14 32h.01M20 37h.01M27 33h.01M33 38h.01M39 32h.01" stroke-width="2.6"/>`,
  'th-calc': `<rect x="8" y="4" width="32" height="40" rx="3"/><path d="M14 13h20M14 19h12" stroke-width="1.8" opacity=".7"/><text x="13" y="36" font-size="13" font-weight="800" fill="${A}" font-family="Inter,Arial" stroke="none">K≥1</text>`,
};

export const ICONS = { ...UI, ...GAME };
export const isGameIcon = (n) => n in GAME;

export function icon(name, cls = '') {
  const game = isGameIcon(name);
  return `<svg class="ic ${game ? 'ic-game' : ''} ${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
}

export function injectSprite() {
  const symbols = Object.entries(ICONS)
    .map(([n, body]) => {
      const game = isGameIcon(n);
      return `<symbol id="i-${n}" viewBox="0 0 ${game ? 48 : 24} ${game ? 48 : 24}" stroke="currentColor" stroke-width="${game ? 2.2 : 1.75}" stroke-linecap="round" stroke-linejoin="round">${body}</symbol>`;
    })
    .join('');
  const div = document.createElement('div');
  div.style.display = 'none';
  div.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg">${symbols}</svg>`;
  document.body.prepend(div);
}

// Логотип игры (знак): стилизованный мост в скруглённом квадрате
export const LOGO_MARK = `
<svg class="logo-mark" viewBox="0 0 64 64" aria-hidden="true">
  <defs>
    <linearGradient id="lg-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#16345C"/><stop offset="1" stop-color="#0A1830"/></linearGradient>
    <linearGradient id="lg-ac" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFC94A"/><stop offset="1" stop-color="#FF8A1F"/></linearGradient>
  </defs>
  <rect x="2" y="2" width="60" height="60" rx="15" fill="url(#lg-bg)"/>
  <rect x="2.75" y="2.75" width="58.5" height="58.5" rx="14.3" fill="none" stroke="#3CC8FF" stroke-opacity=".35" stroke-width="1.5"/>
  <path d="M17 14v32M47 14v32" stroke="#E8F1FF" stroke-width="4" stroke-linecap="round"/>
  <path d="M6 34 17 15c5 14 10 18 15 18s10-4 15-18l11 19" fill="none" stroke="url(#lg-ac)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M23 25v13M28 30v8M32 32v6M36 30v8M41 25v13" stroke="#E8F1FF" stroke-opacity=".7" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M6 39h52" stroke="#E8F1FF" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M9 47c3 0 3-2.2 6-2.2s3 2.2 6 2.2 3-2.2 6-2.2 3 2.2 6 2.2 3-2.2 6-2.2 3 2.2 6 2.2 3-2.2 6-2.2" fill="none" stroke="#3CC8FF" stroke-width="2.2" stroke-linecap="round"/>
</svg>`;
