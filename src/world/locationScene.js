// 3D-локации в виде абстрактного макета («диорамы»): рельеф уступами-слоями на плите
// конечного размера, полупрозрачная вода-плита, сетка-пол студии и минимум простых деталей.
// Подробно моделируются только мосты — всё остальное лишь задаёт форму местности.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { buildBridge } from './bridges.js';
import { createWater } from './water.js';
import { bridgeUniforms, deflectAt } from './materials.js';
import { Traffic } from './vehicles.js';
import { fbm, sstep, clamp, lerp, mulberry32, perlin } from './noise.js';
import { gridTexture, strataTexture, laneTexture, railTexture } from './textures.js';
import { addLandmarks, inZones, trees, embankment, riverTram, commuterTrain, kitMesh, facadeMaterial, withWin, MC } from './moscow.js';

// ───────── палитра макета (см. docs/style-guide-v2.md, раздел 7)
// 4.0: белый архитектурный макет на светлом столе (3.0 — тёмная студия, см. versions/v3-sinka-shtamp)
const COL = {
  bg: 0xeef0f3,
  bed: 0xb3c3d2, // дно под водой
  land: 0xf4f5f7, // верх суши
  high: 0xeceff2, // верхние уступы
  rock: 0xdde1e7, // стенки уступов
  side: 0xd6dbe2, // борта плиты
  road: 0xa9b0ba, // полотно подъезда
  tree: 0xcdd6d1,
  block: 0xe8ebef, // кварталы и дома
  roof: 0xd2d8df,
  hull: 0xbac3ce,
  light: 0xffffff,
  rim: 0x8c9aad,
  water: 0x9dbcd6,
};

// Отметки уступов: base…to с шагом step
const steps = (from, step, to) => {
  const a = [];
  for (let y = from; y <= to + 1e-6; y += step) a.push(+y.toFixed(3));
  return a;
};

// Параметры макета для каждой локации: X, Z — полуразмеры плиты (Z с запасом: камера конструктора
// для длинных мостов остаётся над плитой, а не за её срезом), nx, nz — сетка рельефа,
// base — низ плиты, levels — отметки уступов, flow — линии течения на воде.
const LOOK = {
  canal: {
    W: 9, X: 124, Z: 140, nx: 62, nz: 70, base: -10, strata: 2.4,
    levels: [-3, 4.2],
    flow: { speed: 1.4, density: 0.16, lane: 1.6 },
  },
  river: {
    W: 9, X: 186, Z: 190, nx: 96, nz: 98, base: -12, strata: 3.4,
    levels: [-3.6, -1.6, 0.5, 3.3, 6.1, 9, 12.55, ...steps(16.5, 4, 60)],
    flow: { speed: 9, density: 0.88, lane: 1.3 },
  },
  gorge: {
    W: 9, X: 232, Z: 300, nx: 96, nz: 126, base: -14, strata: 6.5,
    levels: [-2, 7.5, 16.5, 25.5, 34.5, 43.5, 52.5, 60.5, 66, 69.55, ...steps(78, 9, 140)],
    flow: { speed: 6, density: 0.62, lane: 1.2 },
  },
  strait: {
    W: 11, X: 430, Z: 510, nx: 96, nz: 124, base: -32, strata: 5,
    levels: [-22, -12, -4, 1.2, 7.5, 14, 21.5, 29.55, ...steps(37, 8, 120)],
    flow: { speed: 2.4, density: 0.16, lane: 5.5 },
  },
  valley: {
    W: 9, X: 350, Z: 375, nx: 96, nz: 108, base: -10, strata: 4,
    denseX: 30, // узкий ручей петляет в полосе |x| < 30 м: там сетка гуще, иначе берега идут ступеньками
    levels: [-1.2, 0.4, 4, 8, 12, 16, 20, 23.55, ...steps(27.5, 4, 90)],
    flow: { speed: 2.2, density: 0.3, lane: 0.9 },
  },
  cut: {
    W: 9, X: 350, Z: 375, nx: 96, nz: 108, base: -10, strata: 4,
    levels: [0.6, 4, 8, 12, 16, 20, 23.55, ...steps(27.5, 4, 90)],
    flow: { speed: 0, density: 0, lane: 1 },
  },
  lake: {
    W: 9, X: 330, Z: 330, nx: 96, nz: 96, base: -20, strata: 4,
    levels: [-14, -8, -3, 0.8, 1.75, 4.5, ...steps(8, 4, 60)],
    flow: { speed: 0.5, density: 0.08, lane: 4.5 },
  },
};

// ───────── рельеф (гладкая функция; на макете она нарезается на уступы)
function makeBase(kind, S, bankY) {
  const half = S / 2;
  switch (kind) {
    case 'canal':
      return (x) => (Math.abs(x) < half + 0.2 ? -3 : bankY);
    case 'river':
      return (x, z) => {
        const m = 9 * Math.sin(z * 0.011) * sstep(40, 170, Math.abs(z));
        const ax = Math.abs(x - m);
        const rw = half * 0.72;
        const n = fbm(x * 0.03, z * 0.03, 3);
        if (ax < rw) return -2.6 + n * 1.8 + sstep(rw - 9, rw, ax) * 2.8;
        if (ax < half + 4) {
          const t = (ax - rw) / (half + 4 - rw);
          return lerp(0.2, bankY, sstep(0, 1, t)) + n * 2 * (1 - t);
        }
        const d = ax - half - 4;
        const hill = fbm(x * 0.008 + 3.1, z * 0.008, 2);
        return bankY + d * 0.1 + Math.max(0, hill + 0.15) * 52 * sstep(0, 110, d);
      };
    case 'gorge':
      return (x, z) => {
        const az = Math.abs(z);
        const xs = x - fbm(z * 0.006, 3.3, 2) * 30 * sstep(30, 170, az);
        const ax = Math.abs(xs);
        const inner = 9 + fbm(z * 0.02, 1.1, 2) * 4;
        const n = fbm(x * 0.03, z * 0.03, 2);
        const wall = half + 2 + fbm(z * 0.01, 9.1, 2) * 14 * sstep(40, 160, az);
        if (ax < inner) return -1.5 + perlin(x * 0.1, z * 0.1) * 0.4;
        if (ax < wall) {
          const t = (ax - inner) / (wall - inner);
          return bankY * (0.12 * t + 0.88 * Math.pow(t, 2.1)) + n * 7 * Math.sin(Math.PI * t);
        }
        const d = ax - wall;
        return bankY + 1 + sstep(30, 190, d) * 64 * clamp(0.35 + fbm(x * 0.006 + 1.3, z * 0.006, 2) * 1.3, 0, 1);
      };
    case 'strait':
      return (x, z) => {
        const az = Math.abs(z);
        const shore = half + 6 + sstep(60, 330, az) * 60 + fbm(z * 0.006, 7.7, 2) * 50 * sstep(40, 300, az);
        const ax = Math.abs(x);
        const n = fbm(x * 0.008, z * 0.008, 2);
        if (ax < shore - 40) return -22;
        if (ax < shore) return lerp(-22, 1.6, sstep(shore - 40, shore, ax));
        const d = ax - shore;
        return 1.6 + sstep(0, 16, d) * (bankY - 1.2) + sstep(20, 280, d) * Math.max(0, 22 + n * 56);
      };
    case 'valley':
      return (x, z) => {
        const m = 12 * Math.sin(z * 0.012 + 1.0) * sstep(20, 120, Math.abs(z));
        const ax = Math.abs(x - m);
        const n = fbm(x * 0.012, z * 0.012, 2);
        if (ax < 6.5) return -0.9;
        if (ax < 9) return lerp(-0.9, 0.5, sstep(6.5, 9, ax));
        if (ax < half + 6) {
          const t = (ax - 6.5) / (half + 6 - 6.5);
          return 0.5 + (bankY - 0.4) * Math.pow(sstep(0, 1, t), 1.25) + n * 3 * Math.sin(Math.PI * t);
        }
        const d = ax - half - 6;
        return bankY + 0.3 + sstep(0, 220, d) * Math.max(0, 20 + n * 32);
      };
    case 'cut':
      // городская выемка: плоское дно с улицами и путями, откосы до отметки подъездов
      return (x, z) => {
        const ax = Math.abs(x);
        const fl = half - 18;
        const n = fbm(x * 0.012, z * 0.012, 2);
        if (ax < fl) return 0.6;
        if (ax < half + 8) return 0.6 + (bankY - 0.6) * sstep(0, 1, (ax - fl) / (half + 8 - fl));
        const d = ax - half - 8;
        return bankY + 0.3 + sstep(30, 240, d) * Math.max(0, 10 + n * 18);
      };
    case 'lake':
    default:
      return (x, z) => {
        const az = Math.abs(z);
        const hw = half - 3 + sstep(50, 230, az) * (70 + fbm(z * 0.01, 3.1, 2) * 30) + fbm(z * 0.008, 1.7, 2) * 12 * sstep(20, 120, az);
        const ax = Math.abs(x);
        const n = fbm(x * 0.01, z * 0.01, 2);
        if (ax < hw - 30) return -12 + n * 3;
        if (ax < hw) return lerp(-12, bankY - 0.7, sstep(hw - 30, hw, ax));
        const d = ax - hw;
        return bankY - 0.7 + sstep(0, 30, d) * 1.4 + sstep(40, 300, d) * Math.max(0, 12 + n * 24);
      };
  }
}

// ───────── сетка высот (неравномерная) с нарезкой на уступы
function axis(half, n, extra) {
  const a = [];
  for (let i = 0; i <= n; i++) a.push(-half + (2 * half * i) / n);
  for (const e of extra) if (Math.abs(e) < half - 0.5) a.push(e);
  a.sort((p, q) => p - q);
  const out = [];
  for (const v of a) if (!out.length || v - out[out.length - 1] > 0.05) out.push(v);
  return out;
}

function bsearch(arr, v) {
  const last = arr.length - 2;
  if (v <= arr[0]) return 0;
  if (v >= arr[last + 1]) return last;
  let lo = 0;
  let hi = last;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (arr[mid] <= v) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

const levelIdx = (L, h) => {
  let k = 0;
  while (k + 1 < L.length && L[k + 1] <= h) k++;
  return k;
};

class Field {
  constructor(xs, zs, fn, levels) {
    this.xs = xs;
    this.zs = zs;
    this.nx = xs.length;
    this.nz = zs.length;
    const H = (this.H = new Float64Array(this.nx * this.nz));
    let mn = Infinity;
    for (let j = 0; j < this.nz; j++)
      for (let i = 0; i < this.nx; i++) {
        let h = fn(xs[i], zs[j]);
        for (const L of levels) if (Math.abs(h - L) < 2e-3) h = L + 3e-3;
        H[j * this.nx + i] = h;
        mn = Math.min(mn, h);
      }
    this.levels = levels.slice();
    if (mn < this.levels[0]) this.levels[0] = mn - 0.01;
  }
  h(i, j) {
    return this.H[j * this.nx + i];
  }
  // линейная интерполяция по тем же треугольникам, что и сетка макета
  lin(x, z) {
    const { xs, zs } = this;
    x = clamp(x, xs[0], xs[this.nx - 1]);
    z = clamp(z, zs[0], zs[this.nz - 1]);
    const i = bsearch(xs, x);
    const j = bsearch(zs, z);
    const u = (x - xs[i]) / (xs[i + 1] - xs[i]);
    const v = (z - zs[j]) / (zs[j + 1] - zs[j]);
    const h00 = this.h(i, j);
    const h10 = this.h(i + 1, j);
    const h01 = this.h(i, j + 1);
    const h11 = this.h(i + 1, j + 1);
    return u >= v ? h00 + (h10 - h00) * u + (h11 - h10) * v : h00 + (h11 - h01) * u + (h01 - h00) * v;
  }
  q(h) {
    const L = this.levels;
    return h < L[0] ? L[0] : L[levelIdx(L, h)];
  }
  // высота поверхности макета (верх уступа)
  at(x, z) {
    return this.q(this.lin(x, z));
  }
}

function clipPoly(poly, c, above) {
  const out = [];
  for (let k = 0; k < poly.length; k++) {
    const A = poly[k];
    const B = poly[(k + 1) % poly.length];
    const ina = above ? A[2] >= c : A[2] < c;
    const inb = above ? B[2] >= c : B[2] < c;
    if (ina) out.push(A);
    if (ina !== inb) {
      const t = (c - A[2]) / (B[2] - A[2]);
      out.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, c]);
    }
  }
  return out;
}

// Рельеф уступами: каждый треугольник сетки режется горизонталями на плоские площадки
// и вертикальные стенки между ними (как слоистый макет из картона).
function buildTerrain(F, colorOf, lipMin) {
  const pos = [];
  const col = [];
  const lip = [];
  const L = F.levels;
  const tri = (a, b, d, c) => {
    pos.push(a[0], a[1], a[2], b[0], b[1], b[2], d[0], d[1], d[2]);
    col.push(c.r, c.g, c.b, c.r, c.g, c.b, c.r, c.g, c.b);
  };
  const flat = (poly, y, c) => {
    for (let k = 1; k + 1 < poly.length; k++) {
      const a = poly[0];
      const b = poly[k];
      const d = poly[k + 1];
      const ny = (b[1] - a[1]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[1] - a[1]);
      if (Math.abs(ny) < 1e-9) continue;
      if (ny > 0) tri([a[0], y, a[1]], [b[0], y, b[1]], [d[0], y, d[1]], c);
      else tri([a[0], y, a[1]], [d[0], y, d[1]], [b[0], y, b[1]], c);
    }
  };
  const wall = (P, c, y0, y1) => {
    const pts = [];
    for (let k = 0; k < 3; k++) {
      const A = P[k];
      const B = P[(k + 1) % 3];
      if (A[2] < c !== B[2] < c) {
        const t = (c - A[2]) / (B[2] - A[2]);
        pts.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]);
      }
    }
    if (pts.length !== 2) return;
    let [p, q] = pts;
    let low = P[0];
    for (const v of P) if (v[2] < low[2]) low = v;
    const mx = (p[0] + q[0]) / 2;
    const mz = (p[1] + q[1]) / 2;
    const dx = q[0] - p[0];
    const dz = q[1] - p[1];
    if (-dz * (low[0] - mx) + dx * (low[1] - mz) < 0) [p, q] = [q, p];
    const cc = colorOf('wall', y0, mx, mz, y1);
    tri([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], cc);
    tri([p[0], y0, p[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], cc);
    if (y1 > lipMin) lip.push(p[0], y1 + 0.04, p[1], q[0], y1 + 0.04, q[1]);
  };
  const emit = (P) => {
    const hmin = Math.min(P[0][2], P[1][2], P[2][2]);
    const hmax = Math.max(P[0][2], P[1][2], P[2][2]);
    const k0 = levelIdx(L, hmin);
    const k1 = levelIdx(L, hmax);
    for (let k = k0; k <= k1; k++) {
      let poly = P;
      if (k > k0) poly = clipPoly(poly, L[k], true);
      if (k < k1) poly = clipPoly(poly, L[k + 1], false);
      if (poly.length >= 3) {
        let cx = 0;
        let cz = 0;
        for (const p of poly) {
          cx += p[0];
          cz += p[1];
        }
        flat(poly, L[k], colorOf('top', L[k], cx / poly.length, cz / poly.length));
      }
      if (k < k1) wall(P, L[k + 1], L[k], L[k + 1]);
    }
  };
  const { xs, zs } = F;
  for (let j = 0; j < F.nz - 1; j++)
    for (let i = 0; i < F.nx - 1; i++) {
      const p00 = [xs[i], zs[j], F.h(i, j)];
      const p10 = [xs[i + 1], zs[j], F.h(i + 1, j)];
      const p01 = [xs[i], zs[j + 1], F.h(i, j + 1)];
      const p11 = [xs[i + 1], zs[j + 1], F.h(i + 1, j + 1)];
      emit([p00, p10, p11]);
      emit([p00, p11, p01]);
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.computeVertexNormals();
  return { geo, lip };
}

// Профиль края макета (s — координата вдоль края, y — верх уступа) с вертикальными ступенями
function edgeProfile(F, coords, hAt) {
  const L = F.levels;
  const pts = [];
  for (let k = 0; k < coords.length; k++) {
    const h = hAt(k);
    if (k > 0) {
      const ha = hAt(k - 1);
      const up = h > ha;
      const cross = L.filter((c) => c > Math.min(ha, h) && c <= Math.max(ha, h));
      if (!up) cross.reverse();
      for (const c of cross) {
        const t = (c - ha) / (h - ha);
        const s = coords[k - 1] + (coords[k] - coords[k - 1]) * t;
        const below = F.q(c - 1e-4);
        pts.push([s, up ? below : c], [s, up ? c : below]);
      }
    }
    pts.push([coords[k], F.q(h)]);
  }
  return pts;
}

// Поднять профиль до отметки R на участке a..b (торец подъездной дороги)
function raiseProfile(pts, a, b, R) {
  const out = [];
  for (const [s, y] of pts) {
    if (Math.abs(s - a) < 1e-3) out.push([s, y], [s, Math.max(y, R)]);
    else if (Math.abs(s - b) < 1e-3) out.push([s, Math.max(y, R)], [s, y]);
    else if (s > a && s < b) out.push([s, Math.max(y, R)]);
    else out.push([s, y]);
  }
  return out;
}

// Борта плиты, вертикальные сечения воды и светящаяся кромка по верхнему периметру
function buildSlab(F, { X, Z, base, waterY, rimW, road }) {
  const side = [];
  const sideUv = [];
  const wat = [];
  const rim = [];
  const xs = F.xs;
  const zs = F.zs;
  // четыре края: [координаты вдоль края, высота в точке, в 3D, внешняя нормаль]
  const edges = [
    { cs: xs, h: (k) => F.h(k, F.nz - 1), p: (s, y) => [s, y, Z], n: [0, 0, 1] },
    { cs: xs, h: (k) => F.h(k, 0), p: (s, y) => [s, y, -Z], n: [0, 0, -1] },
    { cs: zs, h: (k) => F.h(F.nx - 1, k), p: (s, y) => [X, y, s], n: [1, 0, 0], road: true },
    { cs: zs, h: (k) => F.h(0, k), p: (s, y) => [-X, y, s], n: [-1, 0, 0], road: true },
  ];
  const quad = (arr, a, b, c, d, n, uv) => {
    // a-b — верх, c-d — низ; порядок обхода подбирается по внешней нормали
    const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const e2 = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
    const cr = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    const flip = cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0;
    const t = flip ? [a, c, b, a, d, c] : [a, b, c, a, c, d];
    for (const v of t) arr.push(v[0], v[1], v[2]);
    if (uv) for (const v of t) uv.push((v[0] + v[2]) / 8, v[1]);
  };
  for (const e of edges) {
    let prof = edgeProfile(F, e.cs, e.h);
    if (e.road && road) prof = raiseProfile(prof, -road.half, road.half, road.y);
    const off = (p, d) => [p[0] + e.n[0] * d, p[1], p[2] + e.n[2] * d];
    for (let k = 1; k < prof.length; k++) {
      const [s0, y0] = prof[k - 1];
      const [s1, y1] = prof[k];
      if (s1 - s0 > 1e-4) {
        quad(side, e.p(s0, y0), e.p(s1, y1), e.p(s1, base), e.p(s0, base), e.n, sideUv);
        if (y0 < waterY - 1e-3 && y1 < waterY - 1e-3) quad(wat, e.p(s0, waterY), e.p(s1, waterY), e.p(s1, y1), e.p(s0, y0), e.n);
      }
    }
    // кромка: по верху суши, воды и дороги
    const top = prof.map(([s, y]) => [s, Math.max(y, waterY)]);
    const w = rimW / 2;
    for (let k = 1; k < top.length; k++) {
      const [s0, y0] = top[k - 1];
      const [s1, y1] = top[k];
      const ds = s1 - s0;
      const dy = y1 - y0;
      const len = Math.hypot(ds, dy);
      if (len < 1e-4) continue;
      const ux = ds / len;
      const uy = dy / len;
      const a0 = [s0 - ux * w, y0 - uy * w];
      const a1 = [s1 + ux * w, y1 + uy * w];
      const nx = -uy * w;
      const ny = ux * w;
      quad(
        rim,
        off(e.p(a0[0] + nx, a0[1] + ny), 0.08),
        off(e.p(a1[0] + nx, a1[1] + ny), 0.08),
        off(e.p(a1[0] - nx, a1[1] - ny), 0.08),
        off(e.p(a0[0] - nx, a0[1] - ny), 0.08),
        e.n
      );
    }
  }
  const mk = (arr, uv) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
    if (uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.computeVertexNormals();
    return g;
  };
  return { side: mk(side, sideUv), water: wat.length ? mk(wat) : null, rim: mk(rim) };
}

// ───────── простые формы для деталей
const CONE = new THREE.ConeGeometry(1, 1, 6, 1).translate(0, 0.5, 0);
const BOX = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
const ROCK = new THREE.DodecahedronGeometry(1, 0);
const PRISM = (() => {
  // двускатная крыша: основание 1×1 на y=0, конёк вдоль Z на высоте 1
  const v = [
    [-0.5, 0, -0.5], [0.5, 0, -0.5], [0.5, 0, 0.5], [-0.5, 0, 0.5], [0, 1, -0.5], [0, 1, 0.5],
  ];
  const f = [[0, 3, 5], [0, 5, 4], [1, 4, 5], [1, 5, 2], [0, 4, 1], [3, 2, 5], [0, 1, 2], [0, 2, 3]];
  const p = [];
  for (const t of f) for (const i of t) p.push(...v[i]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.computeVertexNormals();
  return g;
})();

const propMat = (o = {}) => new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.82, metalness: 0.05, flatShading: true, ...o });

// Набор одинаковых фигур одним вызовом отрисовки
function instanced(scene, geo, items, mat = propMat()) {
  if (!items.length) return null;
  const mesh = new THREE.InstancedMesh(geo, mat, items.length);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const c = new THREE.Color();
  items.forEach((it, i) => {
    e.set(it.rx || 0, it.ry || 0, it.rz || 0);
    q.setFromEuler(e);
    m.compose(new THREE.Vector3(it.x, it.y, it.z), q, new THREE.Vector3(it.sx, it.sy, it.sz));
    mesh.setMatrixAt(i, m);
    mesh.setColorAt(i, c.set(it.c));
  });
  mesh.castShadow = mesh.receiveShadow = true;
  scene.add(mesh);
  return mesh;
}

// Склеить несколько коробок с цветами вершин в одну геометрию (силуэт судна и т.п.)
function blocks(parts) {
  const geos = parts.map(({ w, h, d, x = 0, y = 0, z = 0, c, ry = 0, sz = 1 }) => {
    const g = new THREE.BoxGeometry(w, h, d);
    if (ry) g.rotateY(ry);
    if (sz !== 1) g.scale(1, 1, sz);
    g.translate(x, y, z);
    const col = new THREE.Color(c);
    const arr = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < arr.length; i += 3) col.toArray(arr, i);
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    return g;
  });
  return mergeGeometries(geos);
}

const segDist = (x, z, a, b) => {
  const dx = b.x - a.x;
  const dz = b.z - a.z;
  const t = clamp(((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz || 1), 0, 1);
  return Math.hypot(x - a.x - dx * t, z - a.z - dz * t);
};

// Редкие деревья-конусы на ровных площадках
function scatterTrees(ctx, { count, accept, seed, size = [6, 10], area, kind = ctx.treeKind || 'cone' }) {
  const { F, X, Z, W } = ctx;
  const rnd = mulberry32(seed);
  const items = [];
  let tries = 0;
  while (items.length < count && tries < count * 40) {
    tries++;
    const x = (rnd() - 0.5) * 2 * (area?.[0] ?? X - 8);
    const z = (rnd() - 0.5) * 2 * (area?.[1] ?? Z - 8);
    const y = F.at(x, z);
    const r = 1.6;
    if (F.at(x + r, z) !== y || F.at(x - r, z) !== y || F.at(x, z + r) !== y || F.at(x, z - r) !== y) continue;
    if (Math.abs(z) < W / 2 + 10) continue;
    if (ctx.avoid && segDist(x, z, ctx.avoid[0], ctx.avoid[1]) < 16) continue;
    if (inZones(ctx.zones, x, z, 4)) continue;
    if (!accept(x, z, y, rnd)) continue;
    const s = size[0] + rnd() * (size[1] - size[0]);
    const k = 0.92 + rnd() * 0.16;
    items.push({ x, y: y - 0.2, z, sx: s * 0.3, sy: s, sz: s * 0.3, h: s * (kind === 'pine' ? 1.9 : 1.1), ry: rnd() * 3, c: new THREE.Color(COL.tree).multiplyScalar(k) });
  }
  if (kind !== 'cone') return trees(ctx.scene, items, kind);
  return instanced(ctx.scene, CONE, items);
}

// ───────── детали локаций
function canalDecor(ctx) {
  const { scene, S, bankY, W, X, Z, rnd, clip } = ctx;
  const half = S / 2;
  // кварталы-блоки вдоль набережных
  const items = [];
  const rows = [
    { x0: half + 13, d: 15, h: [11, 18] },
    { x0: half + 13 + 15 + 9, d: 17, h: [14, 26] },
    { x0: half + 13 + 15 + 9 + 17 + 9, d: 16, h: [12, 30] },
  ];
  for (const s of [-1, 1])
    for (const row of rows) {
      if (row.x0 + row.d > X - 3) continue;
      let z = -Z + 4;
      let n = 0;
      while (z < Z - 8) {
        const w = 13 + rnd() * 11;
        const z1 = Math.min(z + w, Z - 4);
        if (z < W / 2 + 8 && z1 > -W / 2 - 8) {
          z = W / 2 + 8;
          n = 0;
          continue;
        }
        if (z1 - z > 6 && !inZones(ctx.zones, s * (row.x0 + row.d / 2), (z + z1) / 2, Math.max(row.d, z1 - z) / 2)) {
          const h = row.h[0] + rnd() * (row.h[1] - row.h[0]);
          const k = 0.86 + rnd() * 0.26;
          items.push({ x: s * (row.x0 + row.d / 2), y: bankY, z: (z + z1) / 2, sx: row.d, sy: h, sz: z1 - z - 1.2, c: new THREE.Color(COL.block).multiplyScalar(k) });
        }
        n++;
        z = z1 + (n % 3 === 0 ? 8 : 1.2);
      }
    }
  instanced(scene, withWin(BOX), items, facadeMaterial({ vertexColors: false }));
  embankment(scene, { xEdge: half, y: bankY, Z, gap: W / 2 + 4, clip });
  // светящиеся кромки набережных (как у подиумов в библиотеке)
  const edgeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(COL.rim) });
  for (const s of [-1, 1]) {
    const e = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 2 * Z), edgeMat);
    e.position.set(s * (half + 0.3), bankY + 0.02, 0);
    scene.add(e);
  }
  // прогулочный катер
  const boat = kitMesh(riverTram(), { clippingPlanes: clip, clipShadows: true });
  boat.castShadow = true;
  boat.position.x = -half * 0.36;
  scene.add(boat);
  const L = 2 * Z + 40;
  return (t) => {
    boat.position.z = Z + 20 - ((t * 3.2 + 60) % L);
    boat.rotation.y = Math.PI;
  };
}

function riverDecor(ctx) {
  const { scene, F, S, bankY, rnd } = ctx;
  scatterTrees(ctx, { count: 46, seed: 11, size: [8, 13], accept: (x, z, y) => y >= bankY && Math.abs(x) > S / 2 + 8 });
  const rocks = [];
  let tries = 0;
  while (rocks.length < (ctx.rocks ?? 14) && tries < 600) {
    tries++;
    const x = (rnd() - 0.5) * S * 0.8;
    const z = (rnd() - 0.5) * 260;
    const y = F.at(x, z);
    if (y > -0.5 || Math.abs(z) < 10) continue;
    const s = 1.4 + rnd() * 2.2;
    rocks.push({ x, y: Math.max(y, -1.4) + s * 0.25, z, sx: s, sy: s * 0.75, sz: s * 0.9, rx: rnd() * 3, ry: rnd() * 6, c: new THREE.Color(COL.rock).multiplyScalar(0.9 + rnd() * 0.25) });
  }
  instanced(scene, ROCK, rocks);
  return null;
}

function gorgeDecor(ctx) {
  const { bankY } = ctx;
  scatterTrees(ctx, { count: 34, seed: 21, size: [9, 14], accept: (x, z, y) => y >= bankY && y < bankY + 30 });
  return null;
}

function straitDecor(ctx) {
  const { scene, F, S, Z, clip } = ctx;
  // маяк — простой цилиндр
  const lx = S / 2 + 30;
  const lz = -72;
  const ly = F.at(lx, lz);
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2.8, 24, 12).translate(0, 12, 0), propMat({ color: 0x5d6779, flatShading: false }));
  tower.position.set(lx, ly, lz);
  tower.castShadow = true;
  scene.add(tower);
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 2.4, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xa9c4ff).multiplyScalar(1.2) }));
  lamp.position.set(lx, ly + 25.4, lz);
  scene.add(lamp);
  // суда — блоки-силуэты
  const shipMat = propMat({ vertexColors: true, clippingPlanes: clip, clipShadows: true });
  const ship = (len, cargo) => {
    const b = len * 0.16;
    const parts = [
      { w: b, h: 4, d: len, y: 0.6, c: COL.hull },
      { w: b / Math.SQRT2, h: 4, d: b / Math.SQRT2, ry: Math.PI / 4, sz: 1.9, y: 0.6, z: len / 2, c: COL.hull },
      { w: b * 0.92, h: 7, d: 6, y: 5.6, z: -len * 0.4, c: COL.light },
    ];
    if (cargo) parts.push({ w: b * 0.82, h: 4.6, d: len * 0.62, y: 4.9, z: len * 0.08, c: 0x58647a });
    const m = new THREE.Mesh(blocks(parts), shipMat);
    m.castShadow = true;
    scene.add(m);
    return m;
  };
  const ships = [
    { m: ship(66, true), x: -14, speed: 5, off: 0 },
    { m: ship(36, false), x: 54, speed: -7, off: 380 },
  ];
  const L = 2 * Z + 220;
  return (t) => {
    for (const s of ships) {
      const z = ((((t * s.speed + s.off) % L) + L) % L) - L / 2;
      s.m.position.set(s.x, 0, z);
      s.m.rotation.y = s.speed > 0 ? 0 : Math.PI;
    }
  };
}

function valleyDecor(ctx) {
  const { scene, F, S, rnd, bankY } = ctx;
  // деревня из простых домиков
  const bodies = [];
  const roofs = [];
  let tries = 0;
  while (bodies.length < 15 && tries < 900) {
    tries++;
    const x = S / 2 + 46 + rnd() * 130;
    const z = 34 + rnd() * 140;
    const w = 6 + rnd() * 3;
    const d = 9 + rnd() * 4;
    const y = F.at(x, z);
    const r = Math.max(w, d) * 0.75;
    if (F.at(x + r, z + r) !== y || F.at(x - r, z - r) !== y || F.at(x + r, z - r) !== y || F.at(x - r, z + r) !== y) continue;
    if (bodies.some((b) => Math.hypot(b.x - x, b.z - z) < 15)) continue;
    // не между камерой конструктора и мостом: луч камеры продлён за её точку (ракурс расчёта отъезжает дальше)
    if (ctx.avoid) {
      const [c, t] = ctx.avoid;
      const far = { x: t.x + (c.x - t.x) * 1.9, z: t.z + (c.z - t.z) * 1.9 };
      if (segDist(x, z, t, far) < r + 14) continue;
      // и не у самой камеры (камера конструктора — примерно в 1,4 раза дальше камеры макета)
      if (Math.hypot(x - (t.x + (c.x - t.x) * 1.42), z - (t.z + (c.z - t.z) * 1.42)) < 120) continue;
    }
    const ry = (rnd() - 0.5) * 0.5 + (rnd() > 0.5 ? Math.PI / 2 : 0);
    const k = 0.9 + rnd() * 0.2;
    bodies.push({ x, y, z, sx: w, sy: 4, sz: d, ry, c: new THREE.Color(COL.light).multiplyScalar(0.5 * k) });
    roofs.push({ x, y: y + 4, z, sx: w + 0.8, sy: 3, sz: d + 0.6, ry, c: new THREE.Color(COL.roof).multiplyScalar(k) });
  }
  instanced(scene, BOX, bodies);
  instanced(scene, PRISM, roofs);
  scatterTrees(ctx, { count: 40, seed: 41, size: [7, 11], accept: (x, z, y) => y >= bankY - 8 && Math.abs(x) > 24 && !(x > S / 2 + 30 && z > 20 && z < 190) });
  return null;
}

function lakeDecor(ctx) {
  const { bankY } = ctx;
  scatterTrees(ctx, { count: ctx.treeCount ?? 64, seed: 51, size: [8, 13], accept: (x, z, y) => y >= bankY - 0.5 && (!ctx.treeSide || Math.sign(x) === ctx.treeSide) });
  return null;
}

function cutDecor(ctx) {
  const { scene, S, X, Z, W, clip, rnd } = ctx;
  const fl = S / 2 - 18;
  const lane = laneTexture().clone();
  const rail = railTexture().clone();
  lane.needsUpdate = rail.needsUpdate = true;
  lane.wrapS = rail.wrapS = THREE.RepeatWrapping;
  lane.repeat.set((2 * Z) / 12, 1);
  rail.repeat.set((2 * Z) / 9, 1);
  const strip = (map, x, w) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * Z - 1, w).rotateX(-Math.PI / 2).rotateY(Math.PI / 2), new THREE.MeshStandardMaterial({ map, roughness: 0.9, clippingPlanes: clip, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }));
    m.position.set(x, 0.62, 0);
    m.receiveShadow = true;
    scene.add(m);
  };
  // пути (три колеи) и две улицы по дну выемки — под эстакадой, как на ТТК
  for (const x of [4.5, 9.5, 14.5]) strip(rail, x, 4.2);
  strip(lane, -32, 13);
  strip(lane, fl - 12, 10);
  // электричка идёт по средней колее
  const train = kitMesh(commuterTrain(6), { clippingPlanes: clip, clipShadows: true });
  train.position.set(9.5, 0.62, 0);
  scene.add(train);
  // машины на улицах (неподвижные, для масштаба)
  const cars = [];
  for (const [x0, n] of [[-36, 16], [-28, 16], [fl - 14, 10], [fl - 10, 10]])
    for (let i = 0; i < n; i++) {
      const z = (rnd() - 0.5) * 2 * (Z - 20);
      if (Math.abs(z) < W / 2 + 6) continue;
      cars.push({ x: x0, y: 0.62, z, sx: 1.9, sy: 1.5, sz: 4.4, c: new THREE.Color([0xdfe3e8, 0xb9c3cf, 0x9aa8b8, 0xc4483c, 0xe8e2d5][i % 5]) });
    }
  instanced(scene, BOX, cars);
  // кварталы по дну и над откосами: дома с окнами
  const homes = [];
  const put = (x, z, w, d, h) => {
    if (inZones(ctx.zones, x, z, Math.max(w, d) / 2)) return;
    if (ctx.avoid) {
      // не между камерой и мостом: луч камеры продлён за её точку (ракурс расчёта отъезжает дальше)
      const [c, t] = ctx.avoid;
      const far = { x: t.x + (c.x - t.x) * 2.2, z: t.z + (c.z - t.z) * 2.2 };
      if (segDist(x, z, t, far) < Math.max(w, d) / 2 + 26) return;
    }
    homes.push({ x, y: ctx.F.at(x, z), z, sx: w, sy: h, sz: d, c: new THREE.Color(COL.block).multiplyScalar(0.92 + rnd() * 0.12) });
  };
  for (let z = -Z + 30; z < Z - 30; z += 46) {
    if (Math.abs(z) < 34) continue;
    put(-fl + 12, z, 16, 34, 16 + rnd() * 14);
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) put(s * (S / 2 + 40 + k * 46), z + (k % 2) * 12, 22 + rnd() * 10, 30, 18 + rnd() * 30);
  }
  for (const h of homes) h.y = ctx.F.at(h.x, h.z);
  instanced(scene, withWin(BOX), homes, facadeMaterial({ vertexColors: false }));
  scatterTrees(ctx, { count: 40, seed: 61, size: [6, 9], kind: 'round', accept: (x, z, y) => y > ctx.bankY - 1 && Math.abs(x) > S / 2 + 10 });
  // липы вдоль улиц по дну выемки
  scatterTrees(ctx, { count: 46, seed: 67, size: [5, 7], kind: 'round', accept: (x, z, y) => y < 1 && [-32, fl - 12].some((sx) => Math.abs(Math.abs(x - sx) - 9.5) < 1.4) });
  const L = 2 * Z + 140;
  return (t) => {
    train.position.z = Z + 130 - ((t * 9 + 40) % L);
  };
}

const DECOR = { cut: cutDecor, canal: canalDecor, river: riverDecor, gorge: gorgeDecor, strait: straitDecor, valley: valleyDecor, lake: lakeDecor };

// ───────── подъездные дороги: тёмная полоса с тонкой разметкой на насыпи
function approachRoads(scene, F, roadY, S, W, X) {
  const laneMap = laneTexture().clone();
  const railMap = railTexture().clone();
  laneMap.needsUpdate = railMap.needsUpdate = true;
  const len = X - (S / 2 + 0.5);
  laneMap.repeat.set(len / 12, 1);
  railMap.repeat.set(len / 9, 1);
  const laneMat = new THREE.MeshStandardMaterial({ map: laneMap, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 });
  const segs = Math.max(8, Math.round(len / 2.5));
  const lanes = [];
  const body = [];
  const bodyCol = [];
  const zb = W / 2 + 0.6;
  const cTop = new THREE.Color(0x232934);
  const cSlope = new THREE.Color(COL.rock).multiplyScalar(0.92);
  // треугольник с цветом; порядок вершин — по внешней нормали n (видимая сторона)
  const tri = (a, b, c, n, col) => {
    const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const cr = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    const v = cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0 ? [a, c, b] : [a, b, c];
    for (const p of v) {
      body.push(p[0], p[1], p[2]);
      bodyCol.push(col.r, col.g, col.b);
    }
  };
  const quad = (a, b, c, d, n, col) => {
    tri(a, b, c, n, col);
    tri(a, c, d, n, col);
  };
  // подошва откоса: насыпь опускается к рельефу с заложением ≈ 1:1, не дальше 10 м от бровки
  const foot = (x, y, t) => {
    const h = y - F.at(x, t * (zb + 1.5));
    const zf = t * (zb + clamp(h * 1.05, 0.8, 10));
    return [x, Math.min(y - 0.4, F.at(x, zf) - 0.3), zf];
  };
  for (const s of [-1, 1]) {
    const x0 = s * (S / 2 + 0.5);
    const g = new THREE.PlaneGeometry(len, W - 2.2, segs, 1);
    g.rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = x0 + s * (p.getX(i) + len / 2);
      p.setX(i, x);
      p.setY(i, roadY(x) - 0.06);
    }
    if (s < 0) {
      const idx = g.index.array;
      for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];
    }
    g.computeVertexNormals();
    lanes.push(g);
    // насыпь: верх шириной W+1.2 и откосы до рельефа в цвете уступов макета —
    // там, где дорога идёт над нижней террасой, она читается как земляная насыпь, а не как ещё один мост
    for (let k = 0; k < segs; k++) {
      const xa = x0 + (s * len * k) / segs;
      const xb = x0 + (s * len * (k + 1)) / segs;
      const ya = roadY(xa) - 0.12;
      const yb = roadY(xb) - 0.12;
      quad([xa, ya, zb], [xb, yb, zb], [xb, yb, -zb], [xa, ya, -zb], [0, 1, 0], cTop);
      for (const t of [1, -1]) {
        quad([xa, ya, t * zb], [xb, yb, t * zb], foot(xb, yb, t), foot(xa, ya, t), [0, 0.6, t], cSlope);
      }
    }
    // торец насыпи у моста (его закрывает устой) — чтобы снизу не было видно пустоты
    const yt = roadY(x0) - 0.12;
    const fa = foot(x0, yt, 1);
    const fb = foot(x0, yt, -1);
    quad([x0, yt, zb], [x0, yt, -zb], fb, fa, [-s, 0, 0], cSlope);
  }
  const lane = new THREE.Mesh(mergeGeometries(lanes), laneMat);
  lane.receiveShadow = true;
  scene.add(lane);
  const bg = new THREE.BufferGeometry();
  bg.setAttribute('position', new THREE.Float32BufferAttribute(body, 3));
  bg.setAttribute('color', new THREE.Float32BufferAttribute(bodyCol, 3));
  bg.computeVertexNormals();
  const emb = new THREE.Mesh(bg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0.02, flatShading: true }));
  emb.receiveShadow = emb.castShadow = true;
  scene.add(emb);
  return {
    setSurface(kind) {
      laneMat.map = kind === 'rail' ? railMap : laneMap;
      laneMat.color.set(kind === 'rail' ? 0x9aa0aa : 0xffffff);
      laneMat.needsUpdate = true;
    },
  };
}

// Студийный «горизонт»: купол с тёмно-синим свечением у линии горизонта, переходящим в фон #07090D
// кверху. Цвет у горизонта совпадает с цветом тумана — дальний пол сетки плавно уходит в свечение.
export const SKY = { top: 0xf6f7f9, horizon: 0xdfe5ec };
export function studioSky({ top = SKY.top, horizon = SKY.horizon } = {}) {
  const mat = new THREE.ShaderMaterial({
    uniforms: { cTop: { value: new THREE.Color(top) }, cHor: { value: new THREE.Color(horizon) } },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vDir = wp.xyz - cameraPosition;
        gl_Position = projectionMatrix * viewMatrix * wp;
        gl_Position.z = gl_Position.w; // всегда на дальней плоскости
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 cTop;
      uniform vec3 cHor;
      varying vec3 vDir;
      void main() {
        float y = normalize(vDir).y;
        float k = 1.0 - smoothstep(-0.02, 0.42, y);
        gl_FragColor = vec4(mix(cTop, cHor, k * k), 1.0);
        #include <colorspace_fragment>
      }`,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(5000, 32, 16), mat);
  sky.frustumCulled = false;
  sky.renderOrder = -10;
  return sky;
}

// Студийное окружение (как в библиотеке мостов) — одно на рендерер
const ENV = new WeakMap();
function studioEnv(renderer) {
  if (!ENV.has(renderer)) {
    const pmrem = new THREE.PMREMGenerator(renderer);
    ENV.set(renderer, pmrem.fromScene(new RoomEnvironment(), 0.04).texture);
    pmrem.dispose();
  }
  return ENV.get(renderer);
}

export function createLocationWorld(loc, renderer) {
  const sc = loc.scene;
  const look = { ...LOOK[sc.kind], ...(sc.look || {}) }; // кейс может переопределить вид воды
  const S = sc.span;
  const D = sc.deckY;
  const W = look.W;
  const bankY = sc.bankY;
  const waterY = sc.waterY;
  const { X, Z } = look;
  const half = S / 2;
  const scene = new THREE.Scene();
  renderer.localClippingEnabled = true;

  // студия: тёмный фон, туман, сетка-пол
  const Rd = Math.hypot(X, Z);
  scene.background = new THREE.Color(COL.bg);
  scene.add(studioSky());
  scene.fog = new THREE.Fog(SKY.horizon, Rd * (sc.fogNear ?? 1.5), Rd * (sc.fogFar ?? 4.2));
  scene.environment = studioEnv(renderer);
  scene.environmentIntensity = 0.25;

  const grid = gridTexture().clone();
  grid.needsUpdate = true;
  const tile = Math.max(40, Math.round(Rd / 6 / 10) * 10);
  const floorSize = Rd * 14;
  grid.repeat.set(floorSize / tile, floorSize / tile);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(floorSize, floorSize), new THREE.MeshStandardMaterial({ map: grid, roughness: 0.95, metalness: 0, color: 0xffffff }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = look.base - 0.05;
  floor.receiveShadow = true;
  scene.add(floor);

  // свет: ключевой + синий контровой + полусферный
  const az = THREE.MathUtils.degToRad(sc.sun.azimuth);
  const el = THREE.MathUtils.degToRad(sc.sun.elevation);
  const sunDir = new THREE.Vector3(Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az));
  const key = new THREE.DirectionalLight(0xfff3e2, sc.sun.intensity ?? 2.5);
  const Rs = Rd * 0.9 + 20;
  key.position.copy(sunDir).multiplyScalar(Rs * 2);
  key.target.position.set(0, 0, 0);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -Rs, right: Rs, top: Rs, bottom: -Rs, near: 1, far: Rs * 4 });
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = Math.max(0.4, Rs / 400);
  // тень не в полную черноту: на ступенчатых стенах тень моста иначе читается как прорези в рельефе
  key.shadow.intensity = 0.55;
  scene.add(key, key.target);
  const rim = new THREE.DirectionalLight(0xe4ecf7, 0.8);
  rim.position.set(-Math.sin(az) * 140, 70, -Math.cos(az) * 140);
  scene.add(rim);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xc3ccd7, 0.9));

  // рельеф: гладкая функция + коридор подъезда, выровненный к отметке проезда
  const base = makeBase(sc.kind, S, bankY);
  const Wc = W / 2 + 3.5;
  // подъезд держит отметку проезда, пока над ним может идти настил моста (боковые пролёты вантового
  // и висячего, анкерные плечи консольного — до ≈ 0,36 S за устоем), и лишь затем спускается к рельефу
  const flat = half + Math.max(28, S * 0.36 + 4);
  const roadTarget = (x) => lerp(D - 0.45, Math.max(1.2, base(x, 0)) - 0.3, sstep(flat, flat + 112, Math.abs(x)));
  const smooth = (x, z) => {
    let y = base(x, z);
    const ax = Math.abs(x);
    if (ax > half) {
      const k = (1 - sstep(Wc, Wc + 18, Math.abs(z))) * sstep(half + 0.5, half + 7, ax);
      if (k > 0) y = lerp(y, roadTarget(x), k);
    }
    return y;
  };
  const roadY = (x) => roadTarget(x) + 0.42;
  const xExtra = [half, -half, half + 0.2, -half - 0.2, half + 0.5, -half - 0.5, half + 7, -half - 7];
  if (look.denseX) for (let x = -look.denseX; x <= look.denseX; x += 1.5) xExtra.push(x);
  const zExtra = [W / 2 + 0.6, -W / 2 - 0.6, Wc, -Wc, Wc + 9, -Wc - 9, Wc + 18, -Wc - 18];
  const F = new Field(axis(X, look.nx, xExtra), axis(Z, look.nz, zExtra), smooth, look.levels);

  const cBed = new THREE.Color(COL.bed);
  const cLand = new THREE.Color(COL.land);
  const cHigh = new THREE.Color(COL.high);
  const cRock = new THREE.Color(COL.rock);
  const topSpan = Math.max(12, look.levels[look.levels.length - 1] - bankY) * 0.6;
  const tmp = new THREE.Color();
  const colorOf = (kind, y, x, z, y1) => {
    if (kind === 'top') {
      if (y < waterY) return tmp.copy(cBed).lerp(cLand, 0.25 * sstep(-8, 0, y)).clone();
      return tmp.copy(cLand).lerp(cHigh, sstep(bankY, bankY + topSpan, y)).clone();
    }
    if (y1 <= waterY) return tmp.copy(cBed).multiplyScalar(1.2).clone();
    const band = levelIdx(look.levels, y) % 2 ? 0.94 : 1.04;
    return tmp.copy(cRock).multiplyScalar(band).clone();
  };
  const { geo: tgeo, lip } = buildTerrain(F, colorOf, waterY + 0.1);
  const terrain = new THREE.Mesh(tgeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0.02 }));
  terrain.castShadow = terrain.receiveShadow = true;
  scene.add(terrain);
  // тонкие линии по кромкам уступов — как горизонтали на макете
  const lipGeo = new THREE.BufferGeometry();
  lipGeo.setAttribute('position', new THREE.Float32BufferAttribute(lip, 3));
  scene.add(new THREE.LineSegments(lipGeo, new THREE.LineBasicMaterial({ color: 0x5f7090, transparent: true, opacity: 0.5 })));

  const slab = buildSlab(F, { X, Z, base: look.base, waterY, rimW: clamp(Rd / 420, 0.3, 1.1), road: { half: W / 2 + 0.6, y: roadY(X) - 0.12 } });
  const strata = strataTexture().clone();
  strata.needsUpdate = true;
  {
    const uv = slab.side.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) / look.strata);
  }
  const sides = new THREE.Mesh(slab.side, new THREE.MeshStandardMaterial({ color: COL.side, map: strata, roughness: 0.95 }));
  sides.receiveShadow = false;
  scene.add(sides);
  scene.add(new THREE.Mesh(slab.rim, new THREE.MeshBasicMaterial({ color: new THREE.Color(COL.rim) })));

  const water = createWater({
    x0: -X + 0.02, x1: X - 0.02, z0: -Z + 0.02, z1: Z - 0.02, y: waterY, color: COL.water, sheen: 0xc8dcec, line: 0xffffff, opacity: 0.9,
    flowSpeed: look.flow.speed, density: look.flow.density, lane: look.flow.lane, sides: slab.water,
  });
  scene.add(water);

  const camPos = new THREE.Vector3(...sc.cam.pos);
  const camTarget = new THREE.Vector3(...sc.cam.target);
  if (Math.abs(camPos.x) < X && Math.abs(camPos.z) < Z) camPos.y = Math.max(camPos.y, F.at(camPos.x, camPos.z) + 10);
  const clip = [new THREE.Plane(new THREE.Vector3(0, 0, 1), Z - 0.3), new THREE.Plane(new THREE.Vector3(0, 0, -1), Z - 0.3)];
  const rnd = mulberry32(S * 7 + 3);
  const { zones } = addLandmarks({ scene, F, waterY }, sc.landmarks);
  const decorUpdate = DECOR[sc.kind]({ scene, F, S, D, W, X, Z, bankY, rnd, clip, avoid: [camPos, camTarget], zones, treeKind: sc.trees, rocks: look.rocks, treeSide: sc.treeSide, treeCount: sc.treeCount });
  const approaches = approachRoads(scene, F, roadY, S, W, X);

  const slot = new THREE.Group();
  scene.add(slot);
  const traffic = new Traffic(scene);
  let bridge = null;
  const groundAt = (x) => F.at(x, 0);

  const world = {
    kind: 'location',
    id: loc.id,
    loc,
    scene,
    S,
    D,
    W,
    X,
    Z,
    waterY,
    bankY,
    exposure: sc.exposure,
    traffic,
    get bridge() {
      return bridge;
    },
    cam: { pos: camPos, target: camTarget },
    view: sc.view ? { pos: new THREE.Vector3(...sc.view.pos), target: new THREE.Vector3(...sc.view.target) } : null,
    heightAt: (x, z) => F.at(x, z),
    groundAt,
    setBridge(type, spans = 1, color) {
      this.clearBridge();
      bridge = buildBridge(type, { S, D, W, spans, groundAt, heightAt: world.heightAt, waterY, bankY, color });
      slot.add(bridge.group);
      this.applySpan();
      return bridge;
    },
    applySpan() {
      if (!bridge) return;
      bridgeUniforms.uSpanA.value = bridge.spanA;
      bridgeUniforms.uSpanB.value = bridge.spanB;
      bridgeUniforms.uSpans.value = bridge.spans;
    },
    clearBridge() {
      traffic.clear();
      if (bridge) {
        slot.remove(bridge.group);
        bridge.dispose();
        bridge = null;
      }
    },
    setSurface(kind) {
      approaches.setSurface(kind);
      bridge?.setSurface(kind);
    },
    surfaceAt(x) {
      if (Math.abs(x) <= (bridge?.deckEnd ?? S / 2 + 1)) return bridge ? bridge.surfaceY(x) - deflectAt(x) : D;
      return roadY(x) - 0.08;
    },
    startTraffic(kind) {
      const len = Math.min(S * 0.7 + 60, 220);
      traffic.start(kind, { from: -S / 2 - len * 0.5, to: S / 2 + len * 0.5, W, surfaceAt: (x) => world.surfaceAt(x) });
    },
    update(dt, t) {
      water.userData.update(t);
      if (decorUpdate) decorUpdate(t);
      traffic.update(dt);
    },
  };
  return world;
}
