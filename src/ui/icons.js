// Набор пиктограмм игры (версия 2, см. docs/style-guide-v2.md §6).
//  • Интерфейсные (24×24) — линейные, обводка 1.6, скруглённые концы, без заливки.
//  • Игровые (48×48) — заливные монохромные силуэты в currentColor с вырезами-просветами.
//  • LOGO_MARK — заливная пиктограмма моста без подложки, цвет — currentColor.

// ── Вспомогательные построители контуров (координаты в единицах сетки)
const r2 = (v) => Math.round(v * 100) / 100;
/** прямоугольник как подконтур */
const rect = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
/** скруглённый прямоугольник как подконтур */
const rr = (x, y, w, h, r) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}z`;
/** круг как подконтур */
const circ = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
/** синусоида (осевая линия волны) от x0 до x1 с шагом полуволны p и размахом a */
const waveD = (y, x0 = 4, x1 = 44, a = 2.4, p = 4) => {
  let d = `M${x0} ${y}`;
  for (let x = x0, k = 0; x < x1 - 0.01; x += p, k++) d += `q${p / 2} ${k % 2 ? a : -a} ${p} 0`;
  return d;
};

/** заливка (fill-rule evenodd: внутренние подконтуры становятся просветами) */
const F = (d) => `<path fill-rule="evenodd" d="${d}"/>`;
/** толстая линия (тросы, фермы, волны) — обводка цветом пиктограммы */
const L = (d, w = 2) =>
  `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const WAVE = (y, x0 = 4, x1 = 44, w = 3, a = 2.4, p = 4) => L(waveD(y, x0, x1, a, p), w);

// ── UI (24×24, линейные; толщина обводки задаётся у внешнего <svg>, чтобы её можно было менять из CSS)
const UI = {
  home: '<path d="M3.5 10.5 12 3.8l8.5 6.7"/><path d="M5.5 9v10.7h4.6v-5.6h3.8v5.6h4.6V9"/>',
  map: '<path d="M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"/><path d="M9 4.5v13M15 6.6v13"/>',
  library: '<rect x="3.5" y="4.5" width="4" height="15"/><rect x="9" y="4.5" width="4" height="15"/><path d="m14.6 5.9 3.9-1.1 3.6 13.4-3.9 1.1z"/><path d="M3.5 8.5h4M9 8.5h4"/>',
  book: '<path d="M12 6.5C10 5 7 4.5 3.5 5v13.5C7 18 10 18.5 12 20c2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5V20"/>',
  settings: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2 5.5 5.5"/><circle cx="12" cy="12" r="6.6"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="m10 8.3 5.6 3.7-5.6 3.7z" fill="currentColor"/>',
  pause: '<rect x="6.5" y="5.5" width="3.5" height="13"/><rect x="14" y="5.5" width="3.5" height="13"/>',
  rewind: '<path d="M11.5 6.5 4.5 12l7 5.5zM19.5 6.5 12.5 12l7 5.5z"/>',
  forward: '<path d="m12.5 6.5 7 5.5-7 5.5zM4.5 6.5l7 5.5-7 5.5z"/>',
  back: '<path d="M19 12H5.5M11 6l-6 6 6 6"/>',
  next: '<path d="M5 12h13.5M13 6l6 6-6 6"/>',
  exit: '<path d="M10.5 4.5h-6v15h6"/><path d="M9.5 12h11M16.5 8l4 4-4 4"/>',
  menu: '<path d="M4 6.5h16M4 12h16M4 17.5h16"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5"/><rect x="13.5" y="4" width="6.5" height="6.5"/><rect x="4" y="13.5" width="6.5" height="6.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  'caret-down': '<path d="M7 9.5h10L12 15.5z" fill="currentColor"/>',
  checkbox: '<rect x="4.5" y="4.5" width="15" height="15"/>',
  'checkbox-on': '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3.7 3.7h16.6v16.6H3.7zm3.6 8.6 1.6-1.6 2.3 2.3 4.9-4.9 1.6 1.6-6.5 6.5z"/>',
  radio: '<circle cx="12" cy="12" r="8"/>',
  'radio-on': '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/>',
  calc: '<rect x="5" y="2.8" width="14" height="18.4" rx="1.5"/><rect x="8" y="5.8" width="8" height="3.6"/><path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.6h.01M12 16.6h.01M15.5 16.6h.01" stroke-width="2.6"/>',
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
  ground: '<path d="M3 7.5h18M3 12h18M3 16.5h18"/><path d="M6 7.5v4.5M11 12v4.5M16 7.5v4.5M8 16.5v4M18 16.5v4"/>',
  ship: '<path d="M3 15.5h18l-2.4 4.2H5.4z"/><path d="M6 15.5V11h12v4.5M9 11V7.5h5V11M11.5 7.5V4"/>',
  pier: '<path d="M3 7h18M7 7v11M17 7v11M4 20h6M14 20h6"/>',
  cost: '<circle cx="12" cy="12" r="9"/><path d="M10 17V7.5h3.2a2.6 2.6 0 0 1 0 5.2H8.5M8.5 15h5"/>',
  stress: '<rect x="3" y="4" width="18" height="16"/><path d="M3 15c4 0 4-6 9-6s5 6 9 6"/><path d="M7.5 4v16M12 4v16M16.5 4v16" stroke-width="1" opacity=".55"/>',
  forces: '<path d="M2.5 12h5M7.5 12 5 9.5M7.5 12 5 14.5M21.5 12h-5M16.5 12l2.5-2.5M16.5 12l2.5 2.5"/><rect x="9" y="9.5" width="6" height="5"/>',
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
  lock: '<rect x="5" y="10.5" width="14" height="10"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/>',
  trophy: '<path d="M7.5 4h9v5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 6H4.5a3 3 0 0 0 3 4M16.5 6h3a3 3 0 0 1-3 4M12 13.5V17M8.5 20.5h7M9.5 17h5v3.5h-5z"/>',
};

// ── Игровые пиктограммы (48×48, заливка currentColor)

/** фигурка человека: центр cx, верх головы top, масштаб s */
const person = (cx, top, s = 1) => {
  const k = (v) => r2(v * s);
  const hr = k(3.7);
  const head = circ(cx, r2(top + hr), hr);
  const y0 = r2(top + k(9)); // плечи
  const y1 = r2(top + k(22)); // бёдра
  const y2 = r2(top + k(36)); // ступни
  const w = k(4.6);
  const c = k(2.6);
  const g = k(0.85);
  const body = `M${r2(cx - w)} ${r2(y0 + c)}a${c} ${c} 0 0 1 ${c} ${-c}h${r2(2 * w - 2 * c)}a${c} ${c} 0 0 1 ${c} ${c}V${y1}h${k(-0.4)}V${y2}h${k(-3.3)}V${r2(y1 + k(1.5))}h${r2(-2 * g)}V${y2}h${k(-3.3)}V${y1}h${k(-0.4)}z`;
  return head + body;
};

const GAME = {
  // ── мосты
  'br-beam':
    F(rect(3, 9, 42, 6.5) + rect(10, 17.5, 10, 3.2) + rect(28, 17.5, 10, 3.2) + 'M12.3 20.7h5.4l-.8 15.8h-3.8zM30.3 20.7h5.4l-.8 15.8h-3.8z') +
    WAVE(41.5),
  'br-truss':
    F(rect(2, 30.5, 44, 4.5)) +
    L('M5.5 30.5 11 13H37l5.5 17.5M11 13l6.5 17.5L24 13l6.5 17.5L37 13', 3.2) +
    WAVE(41),
  'br-arch':
    F(
      rect(2, 10, 44, 4.5) +
        'M5 36C8 23 15 17.5 24 17.5S40 23 43 36h-5.5C35.6 27 31 22.4 24 22.4S12.4 27 10.5 36z' +
        'M2 36h9.4l2.6 8H2zM46 36h-9.4L34 44h12z'
    ) +
    F(rect(10.8, 14.5, 2.7, 10.5) + rect(16.9, 14.5, 2.7, 6) + rect(28.4, 14.5, 2.7, 6) + rect(34.5, 14.5, 2.7, 10.5)) +
    WAVE(40.5, 17, 31, 2.6, 2.4, 3.5),
  'br-cantilever':
    F(rect(2, 25, 44, 3.6)) +
    L('M3.5 26.5 13 8.5l9.5 18M3.5 26.5C8 27 11.5 31 13 38c1.5-7 5-11 9.5-11.5M25.5 26.5 35 8.5l9.5 18M25.5 26.5C30 27 33.5 31 35 38c1.5-7 5-11 9.5-11.5', 3) +
    L('M8.2 18v9.5M17.8 18v9.5M30.2 18v9.5M39.8 18v9.5', 2) +
    F(rect(11.2, 7, 3.6, 34) + rect(33.2, 7, 3.6, 34)) +
    WAVE(44),
  'br-cable':
    F('M22.6 4h2.8l1.3 34h-5.4z') +
    F(rect(2, 27, 44, 4.5)) +
    L('M24 7 4.5 27M24 10.5l-13 16.5M24 14l-6.5 13M24 7l19.5 20M24 10.5l13 16.5M24 14l6.5 13', 1.9) +
    WAVE(42),
  'br-suspension':
    F(rect(11, 5.5, 3.6, 32.5) + rect(33.4, 5.5, 3.6, 32.5)) +
    F(rect(2, 27, 44, 4.5)) +
    L('M2.5 22.5Q8 16 12.8 7Q24 40 35.2 7Q40 16 45.5 22.5', 2.6) +
    L('M17 17v10M20.5 21.5V27M24 23v4M27.5 21.5V27M31 17v10', 1.6) +
    WAVE(42),
  'br-pontoon':
    F(
      rect(3, 12, 42, 5) +
        'M7.5 17h2v3.5h-2zM23 17h2v3.5h-2zM38.5 17h2v3.5h-2z' +
        'M3 20.5h11l-1.8 6.5H4.8zM18.5 20.5h11l-1.8 6.5h-7.4zM34 20.5h11l-1.8 6.5h-7.4z'
    ) +
    WAVE(32) +
    WAVE(38.5),

  // ── локации
  'loc-canal': F(
    rect(3, 6, 11, 38) +
      rect(5.5, 9.5, 2.3, 3.4) + rect(9.2, 9.5, 2.3, 3.4) +
      rect(5.5, 15.5, 2.3, 3.4) + rect(9.2, 15.5, 2.3, 3.4) +
      rect(5.5, 21.5, 2.3, 3.4) + rect(9.2, 21.5, 2.3, 3.4) +
      rect(34, 12, 11, 32) +
      rect(36.5, 15.5, 2.3, 3.4) + rect(40.2, 15.5, 2.3, 3.4) +
      rect(36.5, 21.5, 2.3, 3.4) + rect(40.2, 21.5, 2.3, 3.4) +
      'M16 26h16v10.5h-2.2a5.8 5.8 0 0 0-11.6 0H16z'
  ) + WAVE(41, 16.5, 31.5, 2.6, 2.2, 3.75),
  'loc-river':
    F(
      'M2 27 10.5 13.5 15 19l1.7-2.7 3.3-1.2 2 1.7 2-1.7 3.2 1.2L34 27z' +
        'M22 8l4.1 6.5-2.1-1.2-2 1.7-2-1.7-2.1 1.2z' +
        'M40 7l4.5 8H42l4 7H34l4-7h-2.5z' +
        rect(38.8, 22, 2.4, 5)
    ) +
    L(waveD(33, 3, 45, 3.2, 6), 3) +
    L(waveD(40.5, 3, 45, 3.2, 6), 3),
  'loc-gorge': F(
    'M2 12h13.5v7h2.2v7h2v7h2V40h4.6v-7h2v-7h2v-7h2.2v-5H46v30H2z' +
      'M8 3l3.6 7.4H4.4zM40 5l3.6 7.4h-7.2z'
  ),
  'loc-strait':
    F(
      'M37 13h4l.4 5.5h-4.8zM36.45 20.7h5.1l.31 4.3h-5.72zM35.98 27.2h6.04l.38 5.3h-6.8z' +
        rect(36, 7.8, 6, 3.6) +
        'M35.5 6.3 39 3l3.5 3.3z' +
        'M31 35.5l3-3h10l3 3z' +
        'M3 27h25l-3.4 6.5H6.6z' +
        rect(7, 21, 9.5, 4.4) + rect(10, 16.5, 3.2, 3) + rect(18, 22, 7.5, 3.4)
    ) +
    WAVE(38.5, 3, 45) +
    WAVE(44, 3, 45),
  'loc-valley':
    F(
      circ(36, 9.5, 4.6) +
        'M2 28v-7c5-7 12-8.5 17-3.5 2 2 3.5 4.5 5 7.5 2.5-3.5 5.5-5.5 9.5-5.5 4.5 0 8.5 2 12.5 5.5V28z' +
        'M22.2 31.5h3.6v1.2h-3.6zM18.3 35.5h11.4v1.7H18.3zM11.6 41.2h24.8v2.3H11.6z'
    ) + L('M23 30 7 46M25 30l16 16', 2.2),
  'loc-lake':
    F(
      'M14.78 19a11 11 0 0 1 18.44 0zM13.92 20.6h20.16l.5 1.4H13.42zM13.09 23.6h21.82l.09 1.4H13z' +
        rect(2, 27, 44, 2.5) +
        rr(4.4, 9, 3.2, 8.5, 1.6) + rr(40.4, 12.5, 3.2, 7.5, 1.6) +
        'M8.2 27c0-6 1.6-10.5 4.6-14-1.3 4.4-2.1 9-2.1 14zM39.6 27c0-5-1.2-8.6-3.8-11.4.7 3.6 1.2 7.2 1.2 11.4z'
    ) +
    L('M6 27V17M42 27v-7', 1.8) +
    L('M12 33.5h24M16 38.5h16M20.5 43.5h7', 2.6),

  // ── нагрузки
  'load-ped': F(person(16.5, 5, 1) + person(32, 15, 0.78)) + L('M21.6 24.5 27.6 27.6', 1.8),
  'load-car': F(
    'M4 31v-4.5c0-1.6 1-2.6 2.5-3l5-1 4.7-6.7c.7-1 1.8-1.6 3-1.6H30.5c1.2 0 2.2.5 3 1.3l6.2 6.6 3.3.9c1.3.4 2 1.4 2 2.7V31h-3.5a5.8 5.8 0 0 0-11.5 0H19.2a5.8 5.8 0 0 0-11.5 0z' +
      'M18.3 21.6 21.2 17h4.5v4.6zM27.8 17h3.1l4.4 4.6h-7.5z' +
      circ(13.45, 31, 4.3) + circ(13.45, 31, 1.5) +
      circ(35.95, 31, 4.3) + circ(35.95, 31, 1.5)
  ),
  'load-truck': F(
    rr(3, 9, 27, 22.5, 1.2) +
      'M32 15.5h6.2c1.2 0 2.2.6 2.8 1.6l3.6 6.2c.3.6.4 1.2.4 1.8v6.4H32z' +
      'M34.4 18h3.6l3 5.4h-6.6z' +
      circ(10, 35.8, 3.8) + circ(10, 35.8, 1.3) +
      circ(19.5, 35.8, 3.8) + circ(19.5, 35.8, 1.3) +
      circ(38.5, 35.8, 3.8) + circ(38.5, 35.8, 1.3)
  ),
  'load-train': F(
    'M14 4.5h20c3 0 5 2 5 5V33c0 2.5-1.8 4-4 4H13c-2.2 0-4-1.5-4-4V9.5c0-3 2-5 5-5z' +
      rr(12.8, 9.5, 10.4, 10.5, 1.2) + rr(24.8, 9.5, 10.4, 10.5, 1.2) +
      circ(15.5, 29, 2.3) + circ(32.5, 29, 2.3) + rect(20, 28, 8, 2.2) +
      'M14.5 38.5h4.3l-3.5 5H11zM33.5 38.5h-4.3l3.5 5H37z' +
      rect(5, 43.5, 38, 2.6)
  ),

  // ── теория
  'th-history': F(
    'M3 7h42v14h-3.4v-4.4a3 3 0 0 0-6 0V21h-3.6v-4.4a3 3 0 0 0-6 0V21h-4.2v-4.4a3 3 0 0 0-6 0V21H12.4v-4.4a3 3 0 0 0-6 0V21H3z' +
      'M3 23h42v21h-3.2V34a5.2 5.2 0 0 0-10.4 0v10h-2.2V34a5.2 5.2 0 0 0-10.4 0v10h-2.2V34A5.2 5.2 0 0 0 6.2 34v10H3z'
  ),
  'th-types':
    F(
      rect(3, 6, 19, 4) + rect(6.2, 12, 3.4, 9) + rect(15.4, 12, 3.4, 9) +
        rect(26, 6, 19, 3.6) + 'M26.5 21.5c1.4-7 4.4-10.6 9-10.6s7.6 3.6 9 10.6h-3.8c-1-4.2-2.6-6.6-5.2-6.6s-4.2 2.4-5.2 6.6z' +
        rect(3, 36.5, 19, 3.6) + rect(26, 38, 19, 3.6)
    ) +
    F(rect(6.2, 26.5, 3, 16) + rect(15.8, 26.5, 3, 16)) +
    L('M3.5 33 7.7 27.5Q12.5 40.5 17.3 27.5l4.2 5.5', 2.2) +
    L('M27.5 38 31 28.5h9l3.5 9.5M31 28.5l4.5 9.5 4.5-9.5', 2.8),
  'th-forces': F(
    rect(15.5, 17.5, 17, 14) +
      'M2 23h5.5v-4l6 5.5-6 5.5v-4H2zM46 23h-5.5v-4l-6 5.5 6 5.5v-4h5.5z' +
      'M22.5 2.5h3v6.5h4l-5.5 6.5L18.5 9h4zM22.5 46.5h3V40h4l-5.5-6.5-5.5 6.5h4z'
  ),
  'th-loads': F(
    'M3 30q21 4.5 42 0v4q-21 4.5-42 0z' +
      'M6.5 36.5 2.5 43h8zM41.5 36.5l-4 6.5h8z' +
      'M14 29.5 17 15h14l3 14.5z' +
      circ(24, 10, 5) + circ(24, 10, 2.3)
  ),
  'th-materials': F(
    'M3 6h18v5.5h-6.5v25H21V42H3v-5.5h6.5v-25H3z' +
      rect(25, 6, 9.2, 5.9) + rect(35.8, 6, 9.2, 5.9) +
      rect(25, 13.5, 4.4, 5.9) + rect(31, 13.5, 8, 5.9) + rect(40.6, 13.5, 4.4, 5.9) +
      rect(25, 21, 9.2, 5.9) + rect(35.8, 21, 9.2, 5.9) +
      rect(25, 28.5, 4.4, 5.9) + rect(31, 28.5, 8, 5.9) + rect(40.6, 28.5, 4.4, 5.9) +
      rect(25, 36, 9.2, 6) + rect(35.8, 36, 9.2, 6)
  ),
  'th-calc': F(
    'M9 4h20v11h10v29H9z' +
      'M31 5.5V13h7.5z' +
      rect(13.5, 9.5, 11, 2.4) + rect(13.5, 15, 11, 2.4) + rect(13.5, 20.5, 21, 2.4) +
      'M13.5 32 21 39.5 34.5 26l-3-3L21 33.5 16.5 29z'
  ),
  // ── настройки (категории)
  'set-control': F(rr(15, 8, 18, 32, 9) + rect(22.6, 12.5, 2.8, 8) + rect(15, 21.5, 18, 1.6)) + F('M2.5 24 9 18.5v11zM45.5 24 39 18.5v11z'),
  'set-graphics': F(rect(4, 7, 40, 27) + rect(8, 11, 32, 19)) + F('M11 27.5l8.5-9.5 6 6.5 4-4.5 7.5 7.5z' + circ(33, 15.5, 2.4)) + F('M20 34h8l2 5H18z' + rect(13, 39, 22, 3)),
  'set-sound': F('M4 18h7.5L22 9.5v29L11.5 30H4z') + F(rect(26.5, 20, 3.2, 8) + rect(31.8, 15, 3.2, 18) + rect(37.1, 10, 3.2, 28) + rect(42.4, 17, 3.2, 14)),
  'set-about': F(circ(24, 24, 20) + rect(21.4, 20.5, 5.2, 16) + circ(24, 13.5, 3.1)),
};

export const ICONS = { ...UI, ...GAME };
export const isGameIcon = (n) => n in GAME;

// атрибуты внешнего <svg>: у UI-иконок толщина и заливка задаются здесь (CSS может их переопределить)
export function icon(name, cls = '') {
  const game = isGameIcon(name);
  const attrs = game ? '' : ' fill="none" stroke-width="1.6"';
  return `<svg class="ic ${game ? 'ic-game' : ''} ${cls}"${attrs} aria-hidden="true"><use href="#i-${name}"/></svg>`;
}

export function injectSprite() {
  const symbols = Object.entries(ICONS)
    .map(([n, body]) =>
      isGameIcon(n)
        ? `<symbol id="i-${n}" viewBox="0 0 48 48" fill="currentColor" stroke="none">${body}</symbol>`
        : `<symbol id="i-${n}" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${body}</symbol>`
    )
    .join('');
  const div = document.createElement('div');
  div.style.display = 'none';
  div.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg">${symbols}</svg>`;
  document.body.prepend(div);
}

// Логотип игры (знак): белая заливная пиктограмма висячего моста, без подложки
export const LOGO_MARK = `<svg class="logo-mark" viewBox="0 0 64 64" aria-hidden="true">
  <path fill="currentColor" fill-rule="evenodd" d="M13 6.5 16.25 3.5 19.5 6.5V48H13zM44.5 6.5 47.75 3.5 51 6.5V48h-6.5zM14.95 11h2.6v8h-2.6zM46.45 11h2.6v8h-2.6z"/>
  <path fill="currentColor" d="M2 36h60v7H2zM2 48h60v4.5H2zM9 56.5h46V60H9z"/>
  <path fill="none" stroke="currentColor" stroke-width="4.2" stroke-linejoin="round" d="M4 37Q10.5 25 16.25 8Q32 58 47.75 8Q53.5 25 60 37"/>
  <path fill="none" stroke="currentColor" stroke-width="2.2" d="M22.3 23.5v13M27 29.5v7M32 31.5v5M37 29.5v7M41.7 23.5v13"/>
</svg>`;
