// Московские ориентиры для локаций-макетов (версия 5.0).
// Тот же белый архитектурный макет, но с узнаваемыми силуэтами: МГУ, «Лужники», Кремль, храм Христа Спасителя,
// памятник Петру I, вход в парк Горького, здание Академии наук, Москва-Сити, высотки Строгина.
// Фасады получают сетку окон шейдером по мировым координатам — так читается масштаб.
// Цвета — приглушённые «макетные» тона: кирпич Кремля, золото куполов, стекло Сити; остальное белое.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const MC = {
  white: 0xf4f5f7,
  light: 0xe7eaee,
  roof: 0xd3d9e0,
  brick: 0xd9a99b,
  brickDk: 0xc99484,
  tent: 0xa9bcae, // зелёные шатры кремлёвских башен
  gold: 0xdcbc6a,
  glass: 0xc3d3e4,
  glassDk: 0xa8bdd3,
  bronze: 0xcdb89c,
  field: 0xc9d9c6,
  trunk: 0xc7b8a5,
  pine: 0xb4c6bb,
  leaf: 0xc6d4c8,
  rail: 0xc4483c,
  ink: 0x9aa8b8,
};

// ───────── материал с окнами: aWin = 1 — окна жилых и общественных зданий, 2 — стеклянный фасад
export function facadeMaterial({ vertexColors = true, ...o } = {}) {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors, roughness: 0.84, metalness: 0.04, flatShading: true, ...o });
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aWin;\nvarying float vWin;\nvarying vec3 vWPos;')
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 mwp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          mwp = instanceMatrix * mwp;
        #endif
        vWPos = (modelMatrix * mwp).xyz;
        vWin = aWin;`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vWin;\nvarying vec3 vWPos;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        if (vWin > 0.5) {
          vec3 fn = normalize(cross(dFdx(vWPos), dFdy(vWPos)));
          if (abs(fn.y) < 0.35) {
            float glass = step(1.5, vWin);
            vec2 tg = normalize(vec2(-fn.z, fn.x) + 1e-5);
            float fh = mix(3.3, 3.9, glass);
            float bw = mix(3.4, 2.1, glass);
            vec2 g = vec2(dot(vWPos.xz, tg) / bw, (vWPos.y - 0.5) / fh);
            vec2 f = fract(g);
            vec2 w = max(fwidth(g), vec2(1e-4));
            float bx = mix(0.27, 0.06, glass);
            float by0 = mix(0.30, 0.14, glass);
            float by1 = mix(0.80, 0.95, glass);
            float mx = smoothstep(bx - w.x, bx + w.x, f.x) * (1.0 - smoothstep(1.0 - bx - w.x, 1.0 - bx + w.x, f.x));
            float my = smoothstep(by0 - w.y, by0 + w.y, f.y) * (1.0 - smoothstep(by1 - w.y, by1 + w.y, f.y));
            float m = mx * my;
            m = mix(m, (1.0 - 2.0 * bx) * (by1 - by0), smoothstep(0.16, 0.45, max(w.x, w.y)));
            vec3 wc = mix(vec3(0.79, 0.83, 0.89), vec3(0.84, 0.89, 0.95), glass);
            diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * wc, m);
          }
        }`);
  };
  m.customProgramCacheKey = () => `facade-v1-${vertexColors ? 1 : 0}`;
  return m;
}

/** геометрия с атрибутом aWin (для InstancedMesh с facadeMaterial({ vertexColors: false })) */
export function withWin(geo, win = 1) {
  const g = geo.clone();
  g.setAttribute('aWin', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count).fill(win), 1));
  return g;
}

// ───────── конструктор силуэта: детали складываются в одну геометрию с цветом и типом окон
class Kit {
  constructor() {
    this.geos = [];
  }
  add(geo, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, c = MC.white, win = 0 } = {}) {
    let g = geo.index ? geo.toNonIndexed() : geo;
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    if (rx) g.rotateX(rx);
    if (rz) g.rotateZ(rz);
    if (ry) g.rotateY(ry);
    g.translate(x, y, z);
    const n = g.attributes.position.count;
    const col = new THREE.Color(c);
    const ca = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) col.toArray(ca, i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(ca, 3));
    g.setAttribute('aWin', new THREE.BufferAttribute(new Float32Array(n).fill(win), 1));
    this.geos.push(g);
    return this;
  }
  /** коробка; y — низ */
  box(w, h, d, o = {}) {
    return this.add(new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0), o);
  }
  cyl(rt, rb, h, seg, o = {}) {
    return this.add(new THREE.CylinderGeometry(rt, rb, h, seg).translate(0, h / 2, 0), o);
  }
  cone(r, h, seg, o = {}) {
    return this.add(new THREE.ConeGeometry(r, h, seg).translate(0, h / 2, 0), o);
  }
  /** луковичная глава на барабане; y — низ главы */
  onion(r, o = {}) {
    const p = [[0.92, 0], [1.12, 0.32], [1.1, 0.68], [0.78, 1.04], [0.34, 1.36], [0.08, 1.62], [0, 1.78]].map(([a, b]) => new THREE.Vector2(a * r, b * r));
    this.add(new THREE.LatheGeometry(p, 14), { c: MC.gold, ...o });
    return this.cyl(0.05 * r + 0.05, 0.05 * r + 0.05, r * 0.7, 4, { ...o, y: (o.y ?? 0) + r * 1.74, c: MC.gold });
  }
  /** кольцо-эллипс (чаша стадиона); y — низ */
  ring(rx, rz, ix, iz, h, o = {}) {
    const s = new THREE.Shape().absellipse(0, 0, rx, rz, 0, Math.PI * 2);
    s.holes.push(new THREE.Path().absellipse(0, 0, ix, iz, 0, Math.PI * 2, true));
    return this.add(new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 40 }).rotateX(-Math.PI / 2), o);
  }
  disc(rx, rz, h, o = {}) {
    const s = new THREE.Shape().absellipse(0, 0, rx, rz, 0, Math.PI * 2);
    return this.add(new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 40 }).rotateX(-Math.PI / 2), o);
  }
  mesh(mat) {
    const m = new THREE.Mesh(mergeGeometries(this.geos), mat);
    m.castShadow = m.receiveShadow = true;
    return m;
  }
}

// ───────── силуэты (размеры в метрах макета; масштаб задаёт кейс)

// Главное здание МГУ на Воробьёвых горах: ступенчатая центральная башня со шпилем и звездой, боковые башни, крылья
function msu() {
  const k = new Kit();
  k.box(108, 24, 22, { z: -4, win: 1 });
  for (const s of [-1, 1]) {
    k.box(34, 18, 22, { x: s * 72, z: -4, win: 1 });
    k.box(20, 40, 18, { x: s * 50, z: 6, win: 1 }).box(14, 9, 13, { x: s * 50, y: 40, z: 6, win: 1 }).box(9, 5, 9, { x: s * 50, y: 49, z: 6, c: MC.light });
    k.cone(1.3, 12, 8, { x: s * 50, y: 54, z: 6, c: MC.gold });
  }
  k.box(44, 52, 32, { win: 1 }).box(34, 20, 26, { y: 52, win: 1 }).box(26, 16, 20, { y: 72, win: 1 }).box(18, 12, 15, { y: 88, win: 1 });
  k.cyl(6.2, 7, 9, 8, { y: 100, c: MC.light }).cyl(4.2, 5, 6, 8, { y: 109, c: MC.white });
  k.cone(2.8, 30, 8, { y: 115, c: MC.gold }).add(new THREE.OctahedronGeometry(1.8, 0), { y: 146.5, c: MC.gold });
  return { kit: k, r: 95 };
}

// Стадион «Лужники»: эллиптическая чаша, кольцо кровли, зелёное поле
function stadium() {
  const k = new Kit();
  k.ring(56, 43, 40, 29, 15, { win: 1 });
  k.ring(58, 45, 36, 25, 1.6, { y: 15, c: MC.light });
  k.disc(34, 23, 0.6, { c: MC.field });
  k.ring(40, 29, 34, 23, 6, { c: MC.roof });
  return { kit: k, r: 62 };
}

// Трамплин на Воробьёвых горах: наклонный разгон на опорах и стартовая башня
function skiJump() {
  const k = new Kit();
  const L = 64;
  const a = 0.52;
  k.add(new THREE.BoxGeometry(5, 1.2, L).translate(0, 0, -L / 2), { rx: -a, y: 34, z: 0, c: MC.light });
  for (let i = 1; i < 5; i++) {
    const t = i / 5;
    const h = 34 - Math.sin(a) * L * t;
    k.box(1.2, h, 1.2, { x: -1.6, z: -Math.cos(a) * L * t }).box(1.2, h, 1.2, { x: 1.6, z: -Math.cos(a) * L * t });
  }
  k.box(7, 38, 7, { z: 3, win: 1 }).box(9, 3, 9, { y: 38, z: 3, c: MC.light });
  return { kit: k, r: 40 };
}

// Кремль: стена с зубцами, Спасская (часы и шатёр со звездой), угловая круглая башня, Иван Великий, собор с главами
function kremlin() {
  const k = new Kit();
  const L = 110;
  k.box(L, 11, 4.5, { c: MC.brick });
  for (let x = -L / 2 + 1.5; x <= L / 2 - 1.5; x += 2.6) k.box(1.3, 2.2, 1, { x, y: 11, z: 1.6, c: MC.brick });
  // Спасская
  const sx = 8;
  k.box(13, 30, 13, { x: sx, z: 2, c: MC.brick }).box(11.5, 1.2, 11.5, { x: sx, y: 30, z: 2, c: MC.white });
  k.box(10, 10, 10, { x: sx, y: 31.2, z: 2, c: MC.brick });
  for (const [dx, dz, ry] of [[0, 5.05, 0], [5.05, 0, Math.PI / 2], [0, -5.05, 0], [-5.05, 0, Math.PI / 2]]) k.box(4.2, 4.2, 0.4, { x: sx + dx, y: 34, z: 2 + dz, ry, c: MC.white });
  k.cyl(4.4, 4.6, 7, 8, { x: sx, y: 41.2, z: 2, c: MC.brick });
  k.cone(4.6, 18, 8, { x: sx, y: 48.2, z: 2, c: MC.tent }).add(new THREE.OctahedronGeometry(1.5, 0), { x: sx, y: 67.4, z: 2, c: MC.rail });
  // угловые башни
  for (const s of [-1, 1]) {
    k.cyl(6, 6.6, 24, 16, { x: s * L / 2, z: 1, c: MC.brick }).cyl(3.6, 4.4, 5, 8, { x: s * L / 2, y: 24, z: 1, c: MC.brickDk });
    k.cone(4, 13, 8, { x: s * L / 2, y: 29, z: 1, c: MC.tent });
  }
  k.box(9, 20, 9, { x: -32, z: 1.5, c: MC.brick }).cone(5.4, 11, 4, { x: -32, y: 20, z: 1.5, ry: Math.PI / 4, c: MC.tent });
  // за стеной: колокольня Ивана Великого и Успенский собор
  const ix = -14;
  const iz = -38;
  k.cyl(7, 7.4, 22, 8, { x: ix, z: iz }).cyl(5.6, 6.2, 15, 8, { x: ix, y: 22, z: iz }).cyl(4.4, 5, 13, 8, { x: ix, y: 37, z: iz });
  k.cyl(3.4, 3.6, 7, 8, { x: ix, y: 50, z: iz, c: MC.light });
  k.onion(3.8, { x: ix, y: 57, z: iz });
  k.box(30, 18, 24, { x: 22, z: -36, win: 1 });
  for (const [dx, dz, r] of [[0, 0, 4.2], [-8, -6, 2.8], [8, -6, 2.8], [-8, 6, 2.8], [8, 6, 2.8]]) {
    k.cyl(r * 0.92, r * 0.95, r * 1.5, 12, { x: 22 + dx, y: 18, z: -36 + dz, c: MC.light });
    k.onion(r, { x: 22 + dx, y: 18 + r * 1.5, z: -36 + dz });
  }
  return { kit: k, r: 70 };
}

// Храм Христа Спасителя: белый куб с портиками, четыре звонницы и большая золотая глава
function cathedral() {
  const k = new Kit();
  k.box(52, 4, 52, { c: MC.light });
  k.box(38, 30, 38, { y: 4, win: 1 });
  for (const [dx, dz, ry] of [[0, 20.5, 0], [20.5, 0, Math.PI / 2], [0, -20.5, 0], [-20.5, 0, Math.PI / 2]]) {
    k.box(20, 26, 3, { x: dx, y: 4, z: dz, ry, c: MC.white }).cone(14.5, 6, 4, { x: dx, y: 30, z: dz, ry: ry + Math.PI / 4, c: MC.roof });
  }
  for (const [dx, dz] of [[-15, -15], [15, -15], [-15, 15], [15, 15]]) {
    k.cyl(3, 3.2, 7, 12, { x: dx, y: 34, z: dz, c: MC.white });
    k.onion(3.2, { x: dx, y: 41, z: dz });
  }
  k.cyl(11.5, 12, 13, 24, { y: 34, c: MC.white, win: 1 });
  k.onion(12.5, { y: 47 });
  return { kit: k, r: 40 };
}

// Памятник Петру I (стрелка у Крымской набережной): островок, ростральный столп и корабль с парусами
function peter() {
  const k = new Kit();
  k.disc(9, 16, 2.2, { c: MC.light, y: -1.6 });
  k.cyl(2.6, 3.6, 30, 10, { y: 0.6, c: MC.light });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) k.box(1.4, 1.1, 4.2, { x: Math.cos(j * 1.57) * 3, y: 6 + i * 6, z: Math.sin(j * 1.57) * 3, ry: j * 1.57, c: MC.white });
  k.box(5, 3, 17, { y: 30.6, c: MC.white }).box(3, 2, 4, { y: 33.6, z: -6.5, c: MC.white });
  for (const [z, h] of [[-4, 15], [2, 18], [7, 12]]) {
    k.cyl(0.25, 0.3, h, 5, { y: 33.6, z, c: MC.light });
    k.box(9, h * 0.55, 0.3, { y: 33.6 + h * 0.35, z, c: MC.white });
  }
  k.cyl(0.9, 1.1, 6, 8, { y: 33.6, z: -9, c: MC.light });
  return { kit: k, r: 18 };
}

// Главный вход в парк Горького: колоннада с аттиком
function gorkyGate() {
  const k = new Kit();
  k.box(60, 1.6, 10, { c: MC.light });
  for (let i = 0; i < 12; i++) {
    const x = -27.5 + i * 5;
    if (Math.abs(x) < 6) continue;
    k.cyl(0.85, 0.95, 13, 10, { x, y: 1.6, z: 3.5 }).cyl(0.85, 0.95, 13, 10, { x, y: 1.6, z: -3.5 });
  }
  k.box(60, 4.2, 10, { y: 14.6, c: MC.white }).box(22, 5, 10, { y: 18.8, c: MC.white });
  for (const x of [-9, -3, 3, 9]) k.cyl(0.15, 0.15, 9, 4, { x, y: 23.8, z: 0, c: MC.light });
  return { kit: k, r: 32 };
}

// Здание Президиума РАН с «золотыми мозгами» на кровле
function ras() {
  const k = new Kit();
  k.box(84, 8, 30, { c: MC.light, win: 1 });
  k.box(62, 64, 18, { y: 8, win: 1 });
  for (const s of [-1, 1]) k.box(16, 72, 20, { x: s * 33, y: 8, win: 1 });
  for (let i = 0; i < 7; i++) {
    const x = -24 + i * 8;
    k.box(6.5, 3 + (i % 3), 14, { x, y: 72 + (i % 2) * 2, c: MC.gold });
    k.box(1.2, 9, 1.2, { x: x + 3, y: 72, z: 6, rz: 0.5, c: MC.gold });
  }
  k.box(56, 1.5, 15, { y: 80, c: MC.gold });
  return { kit: k, r: 50 };
}

// Сталинский дом на набережной: корпус с карнизом, угловые башенки
function stalinka() {
  const k = new Kit();
  k.box(64, 26, 16, { win: 1 }).box(66, 1.2, 17, { y: 26, c: MC.light });
  for (const s of [-1, 1]) k.box(10, 10, 10, { x: s * 27, y: 27, win: 1 }).cone(5, 7, 4, { x: s * 27, y: 37, ry: Math.PI / 4, c: MC.roof });
  k.box(14, 12, 12, { y: 27, win: 1 }).cone(1, 9, 6, { y: 39, c: MC.gold });
  return { kit: k, r: 34 };
}

// Церковь Замоскворечья: четверик, восьмерик, луковичная глава и шатровая колокольня
function church() {
  const k = new Kit();
  k.box(16, 12, 20, { c: MC.white }).box(10, 6, 10, { y: 12, z: -2, c: MC.white });
  k.cyl(3.4, 3.6, 5, 8, { y: 18, z: -2, c: MC.light }).onion(3.6, { y: 23, z: -2 });
  for (const [dx, dz] of [[-4.5, -6.5], [4.5, -6.5], [-4.5, 2.5], [4.5, 2.5]]) k.cyl(1.4, 1.5, 3, 8, { x: dx, y: 12, z: dz, c: MC.light }).onion(1.5, { x: dx, y: 15, z: dz });
  k.box(7, 20, 7, { z: 15, c: MC.white }).cyl(2.6, 3, 5, 8, { y: 20, z: 15, c: MC.light }).cone(3, 10, 8, { y: 25, z: 15, c: MC.tent }).onion(1.2, { y: 35, z: 15 });
  return { kit: k, r: 18 };
}

// Москва-Сити: «Федерация», «Меркурий» со ступенчатой короной, закрученная «Эволюция», «ОКО», «Город столиц»
function moscowCity() {
  const k = new Kit();
  const G = { win: 2, c: MC.glass };
  // Федерация: две трёхгранные башни (ромб) и шпиль
  k.box(20, 186, 20, { x: 0, ry: Math.PI / 4, ...G }).box(16, 12, 16, { y: 186, ry: Math.PI / 4, c: MC.glassDk }).cone(1.2, 30, 6, { y: 198, c: MC.light });
  k.box(18, 120, 18, { x: -24, z: 8, ry: Math.PI / 4, ...G });
  // Меркурий: бронзовое стекло, ступенчатая корона
  k.box(24, 150, 22, { x: 30, z: 14, win: 2, c: MC.bronze }).box(18, 14, 22, { x: 27, y: 150, z: 14, win: 2, c: MC.bronze }).box(10, 12, 22, { x: 24, y: 164, z: 14, c: MC.bronze });
  // Эволюция: закрученная башня из этажных плит
  for (let i = 0; i < 34; i++) k.box(18, 4.4, 26, { x: 62, y: i * 4.5, z: -8, ry: i * 0.045, win: 2, c: MC.glass });
  // ОКО: две башни со срезанными вершинами
  k.box(22, 168, 22, { x: -54, z: -18, win: 2, c: MC.glassDk }).box(18, 110, 18, { x: -82, z: -4, win: 2, c: MC.glass });
  k.cone(15.6, 16, 4, { x: -54, y: 168, z: -18, ry: Math.PI / 4, c: MC.glassDk });
  // Город столиц: смещённые кубы
  for (let i = 0; i < 7; i++) k.box(20, 18, 20, { x: 92 + (i % 2) * 5, y: i * 18, z: 22 - (i % 3) * 4, win: 2, c: i % 2 ? MC.glass : MC.glassDk });
  // стилобат
  k.box(210, 10, 70, { x: 4, z: 0, c: MC.light, win: 1 });
  return { kit: k, r: 120 };
}

// Многоподъездная панельная высотка (Строгино)
function panelTower() {
  const k = new Kit();
  k.box(56, 52, 14, { win: 1 }).box(57, 1.4, 15, { y: 52, c: MC.light });
  for (const x of [-18, 0, 18]) k.box(6, 3, 5, { x, y: 53.4, c: MC.roof });
  return { kit: k, r: 30 };
}

const BUILD = { msu, stadium, skiJump, kremlin, cathedral, peter, gorkyGate, ras, stalinka, church, moscowCity, panelTower };

// ───────── размещение на рельефе: подиум до нижней точки пятна, как у зданий на макете
/**
 * @param ctx { scene, F, waterY, avoid }
 * @param list [{ type, x, z, ry = 0, s = 1, water = false }]
 * @returns { zones: [{x, z, r}] } — пятна, где декор (кварталы, деревья) не ставится
 */
export function addLandmarks(ctx, list = []) {
  const { scene, F } = ctx;
  const zones = [];
  if (!list.length) return { zones };
  const mat = facadeMaterial();
  const plinthMat = new THREE.MeshStandardMaterial({ color: 0xeceff2, roughness: 0.9, flatShading: true });
  for (const L of list) {
    const { kit, r } = BUILD[L.type]();
    const s = L.s ?? 1;
    const R = r * s * (L.foot ?? 0.55);
    let hi = -Infinity;
    let lo = Infinity;
    for (let a = 0; a < 12; a++) {
      const y = F.at(L.x + Math.cos(a * 0.524) * R, L.z + Math.sin(a * 0.524) * R);
      hi = Math.max(hi, y);
      lo = Math.min(lo, y);
    }
    const c = F.at(L.x, L.z);
    hi = Math.max(hi, c);
    lo = Math.min(lo, c);
    const y = L.water ? (ctx.waterY ?? 0) + 0.6 : (L.y ?? hi) + 0.05;
    const m = kit.mesh(mat);
    m.position.set(L.x, y, L.z);
    m.rotation.y = L.ry ?? 0;
    m.scale.setScalar(s);
    scene.add(m);
    if (!L.water && hi - lo > 0.4) {
      // подиум под зданием на склоне: прямоугольник по габариту, от земли до отметки входа
      const box = new THREE.Box3().setFromObject(m);
      const pw = box.max.x - box.min.x + 4;
      const pd = box.max.z - box.min.z + 4;
      const ph = y - lo + 0.6;
      const p = new THREE.Mesh(new THREE.BoxGeometry(pw, ph, pd), plinthMat);
      p.position.set((box.max.x + box.min.x) / 2, lo - 0.6 + ph / 2, (box.max.z + box.min.z) / 2);
      p.castShadow = p.receiveShadow = true;
      scene.add(p);
    }
    zones.push({ x: L.x, z: L.z, r: r * s * (L.keep ?? 0.9) });
  }
  return { zones };
}

export const inZones = (zones, x, z, pad = 0) => zones?.some((q) => Math.hypot(x - q.x, z - q.z) < q.r + pad);

// ───────── деревья: сосны Серебряного бора и круглые липы набережных (два вида кроме ёлок-конусов)
export function trees(scene, items, kind = 'round') {
  if (!items.length) return;
  const trunkGeo = new THREE.CylinderGeometry(0.28, 0.4, 1, 5).translate(0, 0.5, 0);
  const crownGeo = kind === 'pine' ? new THREE.IcosahedronGeometry(1, 0) : new THREE.IcosahedronGeometry(1, 1);
  const tm = new THREE.InstancedMesh(trunkGeo, new THREE.MeshStandardMaterial({ color: MC.trunk, roughness: 0.9, flatShading: true }), items.length);
  const cm = new THREE.InstancedMesh(crownGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, flatShading: true }), items.length);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const col = new THREE.Color();
  items.forEach((t, i) => {
    const h = t.h;
    const trunkH = kind === 'pine' ? h * 0.78 : h * 0.42;
    q.setFromEuler(new THREE.Euler(0, t.ry || 0, 0));
    m.compose(new THREE.Vector3(t.x, t.y, t.z), q, new THREE.Vector3(h * 0.05 + 0.3, trunkH, h * 0.05 + 0.3));
    tm.setMatrixAt(i, m);
    const cr = kind === 'pine' ? h * 0.25 : h * 0.33;
    m.compose(new THREE.Vector3(t.x, t.y + trunkH + cr * (kind === 'pine' ? 0.15 : 0.55), t.z), q, new THREE.Vector3(cr, kind === 'pine' ? cr * 0.78 : cr * 0.95, cr));
    cm.setMatrixAt(i, m);
    cm.setColorAt(i, col.set(kind === 'pine' ? MC.pine : MC.leaf).multiplyScalar(0.94 + ((i * 37) % 11) / 100));
  });
  for (const x of [tm, cm]) {
    x.castShadow = x.receiveShadow = true;
    scene.add(x);
  }
}

// ───────── набережная: гранитный парапет и фонари вдоль кромки (|x| = xEdge), разрыв у моста
export function embankment(scene, { xEdge, y, Z, gap, step = 16, clip }) {
  const para = [];
  const posts = [];
  for (const s of [-1, 1])
    for (const [z0, z1] of [[-Z + 1, -gap], [gap, Z - 1]]) {
      para.push({ x: s * (xEdge + 0.35), z: (z0 + z1) / 2, len: z1 - z0 });
      for (let z = z0 + 6; z < z1 - 2; z += step) posts.push({ x: s * (xEdge + 1.6), z });
    }
  const pm = new THREE.MeshStandardMaterial({ color: 0xd9dde3, roughness: 0.85, flatShading: true, clippingPlanes: clip });
  for (const p of para) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.1, p.len), pm);
    m.position.set(p.x, y + 0.55, p.z);
    m.castShadow = m.receiveShadow = true;
    scene.add(m);
  }
  const post = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.09, 0.14, 1, 6).translate(0, 0.5, 0), new THREE.MeshStandardMaterial({ color: 0x8c96a4, roughness: 0.6 }), posts.length);
  const head = new THREE.InstancedMesh(new THREE.BoxGeometry(0.7, 0.35, 0.7), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3d6, emissiveIntensity: 0.35, roughness: 0.4 }), posts.length);
  const m = new THREE.Matrix4();
  posts.forEach((p, i) => {
    post.setMatrixAt(i, m.compose(new THREE.Vector3(p.x, y, p.z), new THREE.Quaternion(), new THREE.Vector3(1, 6.5, 1)));
    head.setMatrixAt(i, m.makeTranslation(p.x, y + 6.6, p.z));
  });
  post.castShadow = true;
  scene.add(post, head);
}

// ───────── прогулочный речной трамвай: корпус, остеклённая палуба, рубка
export function riverTram() {
  const k = new Kit();
  k.box(5, 1.5, 20, { y: -0.5, c: MC.white });
  k.add(new THREE.CylinderGeometry(0.01, 2.5, 5, 4).rotateX(Math.PI / 2).rotateZ(Math.PI / 4).scale(1, 0.42, 1).translate(0, 0.15, 12.4), { c: MC.white });
  k.box(4.1, 2.2, 13, { y: 1, z: -1.2, c: MC.white }).box(4.15, 0.9, 12.6, { y: 1.9, z: -1.2, c: MC.ink });
  k.box(4.4, 0.3, 13.6, { y: 3.2, z: -1.2, c: MC.light }).box(2.6, 1.3, 2.8, { y: 3.5, z: 3.2, c: MC.white });
  return k;
}

// ───────── электричка: головной вагон и вагоны с красной полосой
export function commuterTrain(cars = 6) {
  const k = new Kit();
  for (let i = 0; i < cars; i++) {
    const z = -i * 21;
    k.box(3.3, 3.6, 20, { y: 0.7, z, c: 0xe1e4e8 }).box(3.35, 0.7, 20.02, { y: 2.1, z, c: MC.rail }).box(3.35, 0.8, 19.6, { y: 2.95, z, c: MC.ink });
  }
  return k;
}
export const kitMesh = (k, o = {}) => k.mesh(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0.05, flatShading: true, ...o }));
