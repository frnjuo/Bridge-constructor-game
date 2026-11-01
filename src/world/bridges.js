// Процедурные 3D-модели десяти типов мостов из библиотеки.
// Все модели строятся по одним входным параметрам и поэтому «встают» в любую локацию.
//   S — пролёт (условные ед.), D — отметка верха проезжей части, W — ширина,
//   spans — число пролётов (для многопролётных схем), groundAt(x) — отметка земли/дна под осью моста,
//   heightAt(x, z) — отметка рельефа в любой точке (если есть): по ней опоры доводятся до земли.
import * as THREE from 'three';
import { bridgeMaterial, bridgeDepthMaterial, haloMaterial } from './materials.js';
import { roadTexture, railTexture, concreteTexture } from './textures.js';
import { clamp } from './noise.js';

const X = new THREE.Vector3(1, 0, 0);
const Y = new THREE.Vector3(0, 1, 0);
const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1);
const UNIT_CYL = new THREE.CylinderGeometry(1, 1, 1, 10, 1);
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

// Низшая отметка рельефа под опорой (x ± hw, z ∈ [z0, z1]): на ступенчатом макете соседние точки
// могут лежать на разных уступах, а опора не должна повисать над нижним из них
function footing(ctx, x, hw, z0, z1) {
  if (!ctx.heightAt) return ctx.groundAt(x);
  let y = Infinity;
  for (let i = 0; i <= 4; i++)
    for (let j = 0; j <= 2; j++) y = Math.min(y, ctx.heightAt(x - hw + (2 * hw * i) / 4, z0 + ((z1 - z0) * j) / 2));
  return y;
}

function shadowed(m) {
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function member(group, a, b, w, h, mat, segs = 1) {
  const d = new THREE.Vector3().subVectors(b, a);
  const len = d.length();
  let mesh;
  if (segs > 1) mesh = new THREE.Mesh(new THREE.BoxGeometry(len, h, w, segs, 1, 1), mat);
  else {
    mesh = new THREE.Mesh(UNIT_BOX, mat);
    mesh.scale.set(len, h, w);
  }
  mesh.position.addVectors(a, b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(X, d.normalize());
  group.add(shadowed(mesh));
  return mesh;
}

function rod(group, a, b, r, mat, segs = 1) {
  const d = new THREE.Vector3().subVectors(b, a);
  const len = d.length();
  let mesh;
  if (segs > 1) mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 8, segs), mat);
  else {
    mesh = new THREE.Mesh(UNIT_CYL, mat);
    mesh.scale.set(r, len, r);
  }
  mesh.position.addVectors(a, b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(Y, d.normalize());
  group.add(shadowed(mesh));
  return mesh;
}

function block(group, x0, x1, y0, y1, z0, z1, mat, segs = 1) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0, segs, 1, 1), mat);
  mesh.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  group.add(shadowed(mesh));
  return mesh;
}

function tube(group, points, r, mat, segs = 120) {
  const curve = new THREE.CatmullRomCurve3(points);
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, segs, r, 8, false), mat);
  group.add(shadowed(mesh));
  return mesh;
}

// Набор материалов для конкретного моста
function makeMats(color, kind = 'steel') {
  const steel = kind === 'steel';
  const conc = concreteTexture();
  const base = { color, metalness: steel ? 0.55 : 0.05, roughness: steel ? 0.42 : 0.82, map: steel ? null : conc };
  const roadMap = roadTexture().clone();
  const railMap = railTexture().clone();
  roadMap.needsUpdate = railMap.needsUpdate = true;
  // слой «разборки» (userData.layer): base — опоры и фундаменты, main — несущая конструкция,
  // deck — проезжая часть, cables — канаты, ванты и подвески
  const L = (m, layer) => ((m.userData.layer = layer), m);
  return {
    roadMap,
    railMap,
    road: L(bridgeMaterial({ color: 0xffffff, roughness: 0.9, map: roadMap, role: 'b', sb: 0.25, sp: 0.75, halfH: 0.3 }), 'deck'),
    slab: L(bridgeMaterial({ color: 0xb8b3a9, roughness: 0.85, map: conc, role: 'b', sb: 0.25, sp: 0.75, halfH: 0.35 }), 'deck'),
    curb: L(bridgeMaterial({ color: 0x9a968e, roughness: 0.8, map: conc, role: 'n' }), 'deck'),
    rail: L(bridgeMaterial({ color: 0xd8dde2, metalness: 0.5, roughness: 0.55, role: 'n' }), 'deck'),
    concrete: L(bridgeMaterial({ color: 0xbdb8ae, roughness: 0.88, map: conc, role: 'c', sb: 0.5, sp: 0.5 }), 'base'),
    comp: (sb = 0.6, sp = 0.6) => bridgeMaterial({ ...base, role: 'c', sb, sp }),
    tens: (sb = 0.6, sp = 0.6, c = color) => bridgeMaterial({ ...base, color: c, role: 't', sb, sp }),
    bend: (halfH, sb = 0.25, sp = 1.0) => bridgeMaterial({ ...base, role: 'b', sb, sp, halfH }),
    neutral: () => bridgeMaterial({ ...base, role: 'n' }),
    cable: (sb = 0.6, sp = 0.9) =>
      L(bridgeMaterial({ color: 0xe9edf1, metalness: 0.8, roughness: 0.3, role: 't', sb, sp }), 'cables'),
  };
}

// Проезжая часть: плита, покрытие, тротуары, перила
function deck(g, mats, x0, x1, D, W) {
  const len = x1 - x0;
  const segs = clamp(Math.round(len / 1.5), 6, 220);
  const cx = (x0 + x1) / 2;
  const slab = new THREE.Mesh(new THREE.BoxGeometry(len, 0.7, W, segs, 1, 1), mats.slab);
  slab.position.set(cx, D - 0.45, 0);
  g.add(shadowed(slab));
  const roadGeo = new THREE.PlaneGeometry(len, W - 2.2, segs, 1);
  roadGeo.rotateX(-Math.PI / 2);
  // длина участка учитывается в UV (шаг разметки 12 м), а не в repeat общей текстуры:
  // так у моста может быть несколько участков проезда (крылья разводного пролёта)
  const uv = roadGeo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setX(i, (uv.getX(i) * len) / 12);
  const road = new THREE.Mesh(roadGeo, mats.road);
  road.position.set(cx, D - 0.08, 0);
  road.receiveShadow = true;
  g.add(road);
  mats.roadMap.repeat.set(1, 1);
  mats.railMap.repeat.set(12 / 9, 1);
  for (const s of [-1, 1]) {
    const curb = new THREE.Mesh(new THREE.BoxGeometry(len, 0.32, 1.1, segs, 1, 1), mats.curb);
    curb.position.set(cx, D + 0.02, s * (W / 2 - 0.55));
    g.add(shadowed(curb));
    for (const hy of [0.62, 1.12]) {
      const r = new THREE.Mesh(new THREE.BoxGeometry(len, 0.1, 0.1, segs, 1, 1), mats.rail);
      r.position.set(cx, D + 0.18 + hy, s * (W / 2 - 0.1));
      g.add(r);
    }
  }
  const n = Math.max(2, Math.floor(len / 2.4));
  const posts = new THREE.InstancedMesh(UNIT_BOX, mats.rail, n * 2);
  const m4 = new THREE.Matrix4();
  let k = 0;
  for (let i = 0; i < n; i++) {
    const x = x0 + ((i + 0.5) * len) / n;
    for (const s of [-1, 1]) {
      m4.compose(v3(x, D + 0.75, s * (W / 2 - 0.1)), new THREE.Quaternion(), v3(0.1, 1.2, 0.1));
      posts.setMatrixAt(k++, m4);
    }
  }
  posts.castShadow = true;
  g.add(posts);
}

function abutments(g, mats, S, D, W, bankY, len = 7) {
  for (const s of [-1, 1]) {
    const x0 = s * (S / 2 - 1);
    const x1 = s * (S / 2 + len);
    block(g, Math.min(x0, x1), Math.max(x0, x1), Math.min(bankY, D) - 16, D - 0.8, -W / 2 - 1.2, W / 2 + 1.2, mats.concrete);
  }
}

function pier(g, mat, capMat, x, yBottom, yTop, W, r) {
  const capH = 1.1;
  const colTop = yTop - capH;
  for (const z of [-W * 0.27, W * 0.27]) {
    const h = colTop - yBottom;
    if (h <= 0.2) continue;
    const c = new THREE.Mesh(UNIT_CYL, mat);
    c.scale.set(r, h, r);
    c.position.set(x, yBottom + h / 2, z);
    c.userData.layer = 'base';
    g.add(shadowed(c));
  }
  block(g, x - r * 1.3, x + r * 1.3, colTop, yTop, -W * 0.5, W * 0.5, capMat).userData.layer = 'base';
  if (yTop - yBottom > 22) {
    const yb = yBottom + (colTop - yBottom) * 0.5;
    block(g, x - r * 0.6, x + r * 0.6, yb - 0.5, yb + 0.5, -W * 0.27, W * 0.27, capMat).userData.layer = 'base';
  }
}

// ───────────────────────────── Балочный
function buildBeam(ctx) {
  const { S, D, W, spans: n } = ctx;
  const g = new THREE.Group();
  const mats = makeMats(ctx.color, 'concrete');
  // плита работает вместе с балками как верхний пояс — в схеме усилий она сжата, а не изгибается отдельно
  mats.slab = bridgeMaterial({ color: 0xb8b3a9, roughness: 0.85, map: concreteTexture(), role: 'c', sb: 0.25, sp: 0.75 });
  mats.slab.userData.layer = 'deck';
  const Ls = S / n;
  const h = clamp(Ls * 0.06, 1.1, 3.4);
  const girderTop = D - 0.8;
  const girderMat = mats.bend(h / 2, 0.25, 1.0);
  for (const z of [-W * 0.3, 0, W * 0.3]) {
    const gm = new THREE.Mesh(new THREE.BoxGeometry(S + 2, h, 1.1, n * 24, 1, 1), girderMat);
    gm.position.set(0, girderTop - h / 2, z);
    g.add(shadowed(gm));
  }
  deck(g, mats, -S / 2 - 1, S / 2 + 1, D, W);
  const pMat = mats.comp(0.55, 0.55);
  for (let i = 1; i < n; i++) {
    const x = -S / 2 + i * Ls;
    const r = clamp(Ls * 0.03, 0.6, 1.4);
    pier(g, pMat, mats.concrete, x, footing(ctx, x, r, -W * 0.3, W * 0.3) - 2, girderTop - h, W, r);
  }
  abutments(g, mats, S, D, W, ctx.bankY);
  return { group: g, mats, spans: n };
}

// ───────────────────────────── Ферменный (езда понизу, решётка Пратта)
function buildTruss(ctx) {
  const { S, D, W, spans: n } = ctx;
  const g = new THREE.Group();
  const mats = makeMats(ctx.color, 'steel');
  const Ls = S / n;
  const H = clamp(Ls * 0.15, 4.5, 16);
  let P = Math.max(6, 2 * Math.round(Ls / (H * 1.1) / 2));
  const p = Ls / P;
  const zT = W / 2 + 0.45;
  const yB = D - 0.55;
  const yT = yB + H;
  const mTop = mats.comp(0.35, 1.0);
  const mBot = mats.tens(0.35, 1.0);
  const mVert = mats.comp(0.5, 0.35);
  const mDiag = mats.tens(0.95, 0.3);
  const mBrace = mats.neutral();
  const mFloor = mats.bend(0.5, 0.3, 0.6);
  const cw = clamp(H * 0.06, 0.5, 0.9);
  for (let s = 0; s < n; s++) {
    const xa = -S / 2 + s * Ls;
    for (const z of [-zT, zT]) {
      member(g, v3(xa, yB, z), v3(xa + Ls, yB, z), cw, cw * 1.1, mBot, P * 3);
      member(g, v3(xa + p, yT, z), v3(xa + Ls - p, yT, z), cw * 1.1, cw * 1.1, mTop, P * 3);
      member(g, v3(xa, yB, z), v3(xa + p, yT, z), cw * 1.1, cw * 1.1, mTop, 4);
      member(g, v3(xa + Ls, yB, z), v3(xa + Ls - p, yT, z), cw * 1.1, cw * 1.1, mTop, 4);
      for (let i = 1; i < P; i++) member(g, v3(xa + i * p, yB, z), v3(xa + i * p, yT, z), cw * 0.7, cw * 0.7, mVert, 2);
      for (let i = 1; i < P / 2; i++) {
        member(g, v3(xa + i * p, yT, z), v3(xa + (i + 1) * p, yB, z), cw * 0.6, cw * 0.6, mDiag, 2);
        member(g, v3(xa + (P - i) * p, yT, z), v3(xa + (P - i - 1) * p, yB, z), cw * 0.6, cw * 0.6, mDiag, 2);
      }
    }
    for (let i = 1; i < P; i++) {
      const x = xa + i * p;
      member(g, v3(x, yT, -zT), v3(x, yT, zT), 0.35, 0.45, mBrace);
      if (i < P - 1) {
        member(g, v3(x, yT, -zT), v3(x + p, yT, zT), 0.18, 0.18, mBrace);
        member(g, v3(x, yT, zT), v3(x + p, yT, -zT), 0.18, 0.18, mBrace);
      }
    }
    for (let i = 0; i <= P; i++) member(g, v3(xa + i * p, yB - 0.5, -zT), v3(xa + i * p, yB - 0.5, zT), 0.5, 0.8, mFloor);
    const r = clamp(Ls * 0.025, 0.7, 1.5);
    if (s > 0) pier(g, mats.comp(0.55, 0.55), mats.concrete, xa, footing(ctx, xa, r, -(W + 1.5) * 0.3, (W + 1.5) * 0.3) - 2, yB - 1.0, W + 1.5, r);
  }
  deck(g, mats, -S / 2 - 1, S / 2 + 1, D, W);
  abutments(g, mats, S, D, W, ctx.bankY);
  return { group: g, mats, spans: n };
}

// ───────────────────────────── Арочный (распорная арка: езда поверху, а при малой высоте — посередине)
function buildArch(ctx) {
  const { S, D, W } = ctx;
  const g = new THREE.Group();
  const mats = makeMats(ctx.color, 'concrete');
  let minG = Infinity;
  for (let i = 1; i < 20; i++) minG = Math.min(minG, ctx.groundAt(-S / 2 + (S * i) / 20));
  const low = Math.max(minG, ctx.waterY ?? -1e9);
  const clearance = D - low;
  const ribMat = mats.comp(0.95, 0.45);
  const N = 36;
  const zr = W * 0.32;
  const deckBottom = D - 0.8 - 1.3;
  let ys;
  let ay;
  let za = zr;
  if (clearance - 2.5 >= S * 0.07) {
    // езда поверху: арка под проезжей частью, надарочные стойки
    const f = Math.min(S * 0.24, clearance - 2.5);
    ys = D - 1.7 - f;
    ay = (x) => ys + f * (1 - Math.pow((2 * x) / S, 2));
  } else {
    // езда посередине: пяты арки ниже проезда, распор по-прежнему уходит в берега (затяжки нет)
    const f = S * 0.24;
    ys = Math.max(low + 0.6, D - 6);
    ay = (x) => ys + f * (1 - Math.pow((2 * x) / S, 2));
    za = W / 2 + 0.6;
  }
  for (const z of [-za, za]) {
    for (let i = 0; i < N; i++) {
      const xa = -S / 2 + (S * i) / N;
      const xb = -S / 2 + (S * (i + 1)) / N;
      const k = Math.abs((xa + xb) / S);
      const hr = clamp(S * 0.022, 1.2, 3.2) * (1 + k * 0.6);
      member(g, v3(xa, ay(xa), z), v3(xb, ay(xb), z), za === zr ? 1.5 : 1.1, hr, ribMat);
    }
  }
  const colMat = mats.comp(0.5, 0.45);
  const hMat = mats.tens(0.55, 0.55);
  hMat.userData.layer = 'cables';
  const nc = Math.max(8, Math.round(S / 6));
  for (let i = 1; i < nc; i++) {
    const x = -S / 2 + (S * i) / nc;
    const y0 = ay(x);
    if (deckBottom - y0 > 0.8) {
      for (const z of [-za, za]) member(g, v3(x, y0, z), v3(x, deckBottom, z), 0.8, 0.8, colMat, 3);
      member(g, v3(x, deckBottom - 0.4, -za), v3(x, deckBottom - 0.4, za), 0.6, 0.8, mats.concrete);
    } else if (y0 - D > 1.2) {
      for (const z of [-za, za]) rod(g, v3(x, y0, z), v3(x, D - 0.4, z), 0.08, hMat);
    }
  }
  for (let i = 2; i < N; i += 4) {
    const x = -S / 2 + (S * i) / N;
    if (ay(x) - D > 6 || deckBottom - ay(x) > 0.5) member(g, v3(x, ay(x), -za), v3(x, ay(x), za), 0.6, 0.9, mats.neutral());
  }
  const gMat = mats.bend(0.65, 0.3, 0.5);
  for (const z of [-zr, zr]) {
    const gm = new THREE.Mesh(new THREE.BoxGeometry(S + 2, 1.3, 1.0, 120, 1, 1), gMat);
    gm.position.set(0, D - 0.8 - 0.65, z);
    g.add(shadowed(gm));
  }
  // пяты арки — массивные упоры в берегах: в них уходит распор
  for (const s of [-1, 1]) block(g, s * S / 2 - 4, s * S / 2 + 4, ys - 6, ys + 2.5, -za - 1, za + 1, mats.concrete);
  deck(g, mats, -S / 2 - 1, S / 2 + 1, D, W);
  abutments(g, mats, S, D, W, ctx.bankY);
  return { group: g, mats, spans: 1 };
}

// ───────────────────────────── Арочный с затяжкой («лук», сетчатые подвески)
function buildTiedArch(ctx) {
  const { S, D, W, spans: n } = ctx;
  const g = new THREE.Group();
  const mats = makeMats(ctx.color, 'steel');
  const Ls = S / n;
  const f = Ls * 0.17;
  const ys = D - 0.6;
  const za = W / 2 + 0.6;
  const ribMat = mats.comp(0.95, 0.45);
  const tieMat = mats.tens(0.6, 0.85);
  const hMat = mats.cable(0.55, 0.55);
  const bMat = mats.neutral();
  const N = 30;
  const rw = clamp(Ls * 0.012, 0.8, 1.6);
  const rh = clamp(Ls * 0.016, 1.0, 2.6);
  for (let s = 0; s < n; s++) {
    const x0 = -S / 2 + s * Ls;
    const ay = (x) => ys + f * (1 - Math.pow((2 * (x - x0 - Ls / 2)) / Ls, 2));
    for (const z of [-za, za]) {
      for (let i = 0; i < N; i++) {
        const xa = x0 + (Ls * i) / N;
        const xb = x0 + (Ls * (i + 1)) / N;
        member(g, v3(xa, ay(xa), z), v3(xb, ay(xb), z), rw, rh, ribMat);
      }
      // затяжка — растянутая «тетива» на уровне проезда
      member(g, v3(x0, ys - 0.3, z), v3(x0 + Ls, ys - 0.3, z), rw * 0.9, clamp(Ls * 0.012, 1.0, 2.2), tieMat, 60);
      // сетчатые подвески: два семейства наклонных канатов
      const nh = Math.max(8, Math.round(Ls / 4.5));
      const d = Ls * 0.14;
      for (let i = 1; i < nh; i++) {
        const x = x0 + (Ls * i) / nh;
        for (const dir of [-1, 1]) {
          const xe = x + dir * d;
          if (xe < x0 + 1.2 || xe > x0 + Ls - 1.2) continue;
          rod(g, v3(x, ay(x) - rh * 0.4, z), v3(xe, ys + 0.2, z), 0.06, hMat);
        }
      }
    }
    // связи между арками (поверху) и торцевые порталы
    for (let i = 5; i <= N - 5; i += 2) {
      const x = x0 + (Ls * i) / N;
      if (ay(x) - D < 4.6) continue;
      member(g, v3(x, ay(x), -za), v3(x, ay(x), za), 0.35, 0.45, bMat);
      if (i + 2 <= N - 5) {
        const x2 = x0 + (Ls * (i + 2)) / N;
        member(g, v3(x, ay(x), -za), v3(x2, ay(x2), za), 0.2, 0.2, bMat);
      }
    }
    for (const xe of [x0 + 0.6, x0 + Ls - 0.6]) member(g, v3(xe, ys - 0.6, -za), v3(xe, ys - 0.6, za), 1.2, 1.4, mats.bend(0.5, 0.3, 0.6));
    // опора между пролётами
    if (s > 0) {
      const r = clamp(Ls * 0.02, 0.8, 1.6);
      pier(g, mats.comp(0.55, 0.55), mats.concrete, x0, footing(ctx, x0, r, -W * 0.35, W * 0.35) - 2, ys - 1.0, W + 1.5, r);
    }
  }
  deck(g, mats, -S / 2 - 1, S / 2 + 1, D, W);
  abutments(g, mats, S, D, W, ctx.bankY);
  return { group: g, mats, spans: n };
}

// ───────────────────────────── Консольный
function buildCantilever(ctx) {
  const { S, D, W } = ctx;
  const g = new THREE.Group();
  const mats = makeMats(ctx.color, 'steel');
  const A = S * 0.26;
  const C = S * 0.3;
  const hMin = clamp(S * 0.05, 6.5, 9); // габарит над проездом: грузовик 3,7 м, поезд 4,3 м
  const hMax = clamp(S * 0.2, 10, 48);
  const xEnd = S / 2 + A;
  const H = (x) => {
    const d = Math.abs(Math.abs(x) - S / 2);
    const reach = Math.abs(x) > S / 2 ? A : C;
    if (d > reach) return hMin;
    return hMin + (hMax - hMin) * Math.pow(1 - d / reach, 1.4);
  };
  const P = 2 * Math.round(S / 9 / 2) + 2 * Math.round(A / (S / 18));
  const xs = [];
  for (let i = 0; i <= P; i++) xs.push(-xEnd + (2 * xEnd * i) / P);
  const zT = W / 2 + 0.6;
  const yB = D - 0.55;
  const cw = clamp(S * 0.006, 0.55, 1.2);
  const mBot = mats.comp(0.95, 0.3);
  const mTop = mats.tens(0.95, 0.3);
  const mV = mats.comp(0.6, 0.3);
  const mD = mats.tens(0.8, 0.3);
  for (const z of [-zT, zT]) {
    member(g, v3(-xEnd, yB, z), v3(xEnd, yB, z), cw, cw * 1.2, mBot, P * 3);
    for (let i = 0; i < P; i++) {
      const xa = xs[i];
      const xb = xs[i + 1];
      member(g, v3(xa, yB + H(xa), z), v3(xb, yB + H(xb), z), cw, cw * 1.2, mTop);
      member(g, v3(xa, yB, z), v3(xa, yB + H(xa), z), cw * 0.75, cw * 0.75, mV, 3);
      if (i % 2 === 0) member(g, v3(xa, yB, z), v3(xb, yB + H(xb), z), cw * 0.6, cw * 0.6, mD, 3);
      else member(g, v3(xa, yB + H(xa), z), v3(xb, yB, z), cw * 0.6, cw * 0.6, mD, 3);
    }
    member(g, v3(xEnd, yB, z), v3(xEnd, yB + H(xEnd), z), cw * 0.75, cw * 0.75, mV, 3);
  }
  for (let i = 1; i < P; i++) {
    const x = xs[i];
    member(g, v3(x, yB + H(x), -zT), v3(x, yB + H(x), zT), 0.4, 0.5, mats.neutral());
    member(g, v3(x, yB - 0.5, -zT), v3(x, yB - 0.5, zT), 0.5, 0.8, mats.bend(0.4));
  }
  for (const s of [-1, 1]) {
    const x = (s * S) / 2;
    const gy = footing(ctx, x, 4, -W / 2 - 2.5, W / 2 + 2.5);
    block(g, x - 4, x + 4, Math.min(gy, ctx.bankY) - 12, yB - 0.9, -W / 2 - 2.5, W / 2 + 2.5, mats.concrete);
    const xe = s * xEnd;
    block(g, xe - 2.5, xe + 2.5, ctx.bankY - 12, yB - 0.9, -W / 2 - 1.5, W / 2 + 1.5, mats.concrete);
  }
  deck(g, mats, -xEnd, xEnd, D, W);
  return { group: g, mats, spans: 1, deckEnd: xEnd };
}

// ───────────────────────────── Вантовый
function buildCable(ctx) {
  const { S, D, W } = ctx;
  const g = new THREE.Group();
  const mats = makeMats(ctx.color, 'steel');
  const Hp = clamp(S * 0.26, 18, 95);
  const side = S * 0.34;
  const P = S / 2;
  const pyl = mats.comp(0.7, 0.7);
  const girder = mats.bend(0.7, 0.3, 0.55);
  const gm = new THREE.Mesh(new THREE.BoxGeometry(S + 2 * side, 1.4, W + 0.6, 260, 1, 1), girder);
  gm.position.set(0, D - 0.8 - 0.7, 0);
  g.add(shadowed(gm));
  const cableMat = mats.cable(0.45, 0.95);
  const Nc = clamp(Math.round(S / 9), 8, 16);
  const pw = clamp(S * 0.012, 1.2, 3.2);
  for (const s of [-1, 1]) {
    const xp = s * P;
    const gy = footing(ctx, xp, pw * 0.5, -(W / 2 + 2.4), W / 2 + 2.4);
    const yJ = D + Hp * 0.6;
    for (const z of [-1, 1]) {
      member(g, v3(xp, Math.min(gy, D - 4) - 3, z * (W / 2 + 2.4)), v3(xp, yJ, z * 0.8), pw, pw, pyl, 10);
    }
    member(g, v3(xp, yJ, 0), v3(xp, D + Hp, 0), pw * 1.2, pw * 1.1, pyl, 8);
    member(g, v3(xp, D - 2.4, -(W / 2 + 2.2)), v3(xp, D - 2.4, W / 2 + 2.2), pw, 1.4, mats.concrete);
    member(g, v3(xp, D + Hp * 0.25, -(W / 2 + 1.5)), v3(xp, D + Hp * 0.25, W / 2 + 1.5), pw * 0.8, 1.1, pyl);
    for (let k = 1; k <= Nc; k++) {
      const ya = D + Hp * (0.66 + (0.31 * k) / Nc);
      const xm = xp - (s * (P - 4) * k) / Nc;
      const xb = xp + (s * (side - 3) * k) / Nc;
      for (const z of [-1, 1]) {
        rod(g, v3(xp, ya, z * 0.35), v3(xm, D + 0.1, z * (W / 2 + 0.4)), 0.11, cableMat);
        rod(g, v3(xp, ya, z * 0.35), v3(xb, D + 0.1, z * (W / 2 + 0.4)), 0.11, cableMat);
      }
    }
    for (const f of [0.55, 1.0]) {
      const x = s * (P + side * f);
      pier(g, mats.concrete, mats.concrete, x, ctx.bankY - 10, D - 2.2, W, 0.9);
    }
  }
  deck(g, mats, -P - side, P + side, D, W);
  return { group: g, mats, spans: 1, deckEnd: P + side };
}

// ───────────────────────────── Висячий
function buildSuspension(ctx) {
  const { S, D, W } = ctx;
  const g = new THREE.Group();
  const mats = makeMats(ctx.color, 'steel');
  const P = S / 2;
  const Ht = clamp(S * 0.17, 16, 72);
  const A = S * 0.27;
  const zc = W / 2 + 1.0;
  const yTop = D + Ht;
  const yMid = D + 2.2;
  const cy = (x) => yMid + (yTop - yMid) * Math.pow(x / P, 2);
  const tw = mats.comp(0.75, 0.75);
  const lw = clamp(S * 0.012, 1.4, 3.6);
  for (const s of [-1, 1]) {
    const xp = s * P;
    const gy = footing(ctx, xp, lw * 0.5, -zc, zc);
    for (const z of [-zc, zc]) member(g, v3(xp, Math.min(gy, D - 4) - 3, z), v3(xp, yTop + 1.6, z), lw, lw * 1.2, tw, 12);
    for (const f of [0.98, 0.7, 0.42]) member(g, v3(xp, D + Ht * f, -zc), v3(xp, D + Ht * f, zc), lw * 0.8, lw * 0.9, tw);
    member(g, v3(xp, D - 2.6, -zc), v3(xp, D - 2.6, zc), lw * 0.8, 1.4, tw);
    block(g, xp - lw, xp + lw, yTop + 1.6, yTop + 2.4, -zc - lw * 0.6, zc + lw * 0.6, mats.neutral());
    // анкерная опора: массив под проезжей частью и две стенки по бокам — проезд между ними свободен,
    // кабели (z = ±zc) заходят в стенки
    const xa = s * (P + A);
    block(g, xa - 6, xa + 6, ctx.bankY - 10, D - 1.0, -zc - 3, zc + 3, mats.concrete);
    for (const zs of [-1, 1]) block(g, xa - 6, xa + 6, D - 1.0, D + 3, zs > 0 ? W / 2 + 0.4 : -zc - 3, zs > 0 ? zc + 3 : -W / 2 - 0.4, mats.concrete);
  }
  const cableMat = mats.tens(0.95, 0.6);
  cableMat.userData.layer = 'cables';
  const hangMat = mats.cable(0.6, 0.6);
  for (const z of [-zc, zc]) {
    const pts = [];
    for (let i = 0; i <= 40; i++) {
      const x = -P + (S * i) / 40;
      pts.push(v3(x, cy(x), z));
    }
    tube(g, pts, clamp(S * 0.0028, 0.3, 0.75), cableMat, 160);
    for (const s of [-1, 1]) {
      const side = [];
      for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        const x = s * (P + A * t);
        const y = yTop + (D + 3 - yTop) * t - Math.sin(Math.PI * t) * Ht * 0.06;
        side.push(v3(x, y, z));
      }
      tube(g, side, clamp(S * 0.0028, 0.3, 0.75), cableMat, 40);
    }
  }
  const nh = clamp(Math.round(S / 5), 16, 60);
  for (let i = 1; i < nh; i++) {
    const x = -P + (S * i) / nh;
    for (const z of [-zc, zc]) rod(g, v3(x, cy(x), z), v3(x, D - 0.9, z - Math.sign(z) * 0.3), 0.06, hangMat);
  }
  // балка жёсткости (ферма под проезжей частью)
  const hS = clamp(S * 0.012, 1.4, 3.2);
  const chordTop = mats.comp(0.3, 0.7);
  const chordBot = mats.tens(0.3, 0.7);
  const diag = mats.tens(0.6, 0.4);
  for (const z of [-zc + 0.3, zc - 0.3]) {
    member(g, v3(-P - A * 0.9, D - 0.8 - hS, z), v3(P + A * 0.9, D - 0.8 - hS, z), 0.4, 0.4, chordBot, 260);
    member(g, v3(-P - A * 0.9, D - 0.9, z), v3(P + A * 0.9, D - 0.9, z), 0.4, 0.4, chordTop, 260);
    const nd = Math.round((S + A * 1.8) / (hS * 1.4));
    for (let i = 0; i < nd; i++) {
      const xa = -P - A * 0.9 + ((S + A * 1.8) * i) / nd;
      const xb = -P - A * 0.9 + ((S + A * 1.8) * (i + 1)) / nd;
      if (i % 2) member(g, v3(xa, D - 0.9, z), v3(xb, D - 0.8 - hS, z), 0.22, 0.22, diag);
      else member(g, v3(xa, D - 0.8 - hS, z), v3(xb, D - 0.9, z), 0.22, 0.22, diag);
    }
  }
  deck(g, mats, -P - A * 0.9, P + A * 0.9, D, W);
  return { group: g, mats, spans: 1, deckEnd: P + A * 0.9 };
}

// ───────────────────────────── Рамный (балка жёстко связана с наклонными стойками)
function buildFrame(ctx) {
  const { S, D, W } = ctx;
  const g = new THREE.Group();
  const mats = makeMats(ctx.color, 'concrete');
  const xT = S * 0.27; // узел «стойка — ригель»
  const hMin = clamp(S * 0.022, 1.4, 4.5);
  const hMax = hMin * 2.3;
  const top = D - 0.8;
  const H = (x) => {
    const d = Math.abs(Math.abs(x) - xT);
    return hMin + (hMax - hMin) * Math.pow(Math.max(0, 1 - d / (S * 0.14)), 1.6);
  };
  // ригель переменной высоты (в узлах — вуты): профиль выдавливается поперёк моста;
  // отметки профиля — от оси ригеля, чтобы схема изгиба читала верх и низ сечения
  const y0 = top - hMin / 2;
  const gMat = mats.bend(hMin / 2, 0.3, 0.85);
  const prof = new THREE.Shape();
  const N = 120;
  prof.moveTo(-S / 2 - 1, hMin / 2);
  prof.lineTo(S / 2 + 1, hMin / 2);
  for (let i = N; i >= 0; i--) {
    const x = -S / 2 - 1 + ((S + 2) * i) / N;
    prof.lineTo(x, hMin / 2 - H(x));
  }
  const gw = W * 0.34;
  const gGeo = new THREE.ExtrudeGeometry(prof, { depth: gw, bevelEnabled: false, curveSegments: 1 });
  gGeo.translate(0, 0, -gw / 2);
  for (const z of [-W * 0.26, W * 0.26]) {
    const gm = new THREE.Mesh(gGeo, gMat);
    gm.position.set(0, y0, z);
    g.add(shadowed(gm));
  }
  for (let i = 0; i <= 12; i++) {
    const x = -S / 2 + (S * i) / 12;
    member(g, v3(x, top - hMin * 0.6, -W * 0.26), v3(x, top - hMin * 0.6, W * 0.26), 0.5, hMin * 0.8, mats.concrete);
  }
  // наклонные стойки упираются в склоны; на высоких берегах ноги длиннее
  const legMat = mats.comp(0.85, 0.5);
  const lw = clamp(S * 0.03, 1.8, 6);
  for (const s of [-1, 1]) {
    const xf = s * (S / 2 - 1.5);
    const gy = footing(ctx, xf, 2, -W * 0.4, W * 0.4);
    const yF = Math.min(gy, D - S * 0.16) - 1;
    const yT = top - H(s * xT) * 0.9;
    for (const z of [-W * 0.26, W * 0.26]) member(g, v3(xf, yF, z), v3(s * xT, yT, z), lw * 0.9, lw, legMat, 6);
    // распорки между стойками
    for (const t of [0.35, 0.7]) {
      const x = xf + (s * xT - xf) * t;
      const y = yF + (yT - yF) * t;
      member(g, v3(x, y, -W * 0.26), v3(x, y, W * 0.26), lw * 0.5, lw * 0.6, mats.neutral());
    }
    // фундамент — упор в склон
    block(g, xf + s * 3 - 3.5, xf + s * 3 + 3.5, yF - 5, yF + 1.5, -W * 0.45, W * 0.45, mats.concrete);
  }
  deck(g, mats, -S / 2 - 1, S / 2 + 1, D, W);
  abutments(g, mats, S, D, W, ctx.bankY);
  return { group: g, mats, spans: 1 };
}

// ───────────────────────────── Разводной (двухкрылый, крылья поворачиваются на опорах)
function buildBascule(ctx) {
  const { S, D, W, spans: n } = ctx;
  const g = new THREE.Group();
  const mats = makeMats(ctx.color, 'steel');
  const Ls = S / n;
  const mid = Math.floor(n / 2); // разводной пролёт — посередине
  const xm0 = -S / 2 + mid * Ls;
  const xm1 = xm0 + Ls;
  const top = D - 0.8;
  const zg = W / 2 - 0.2;
  const leafMat = mats.bend(0.5, 0.3, 0.85);
  const plainMat = mats.bend(0.5, 0.25, 0.9);
  const pMat = mats.comp(0.55, 0.55);
  // в библиотеке крылья разведены, в конструкторе мост сведён и принимает нагрузку
  const open = ctx.showroom ? 0.95 : 0;
  const hP = clamp(Ls * 0.07, 1.6, 4.4);
  const hC = hP * 0.38;
  const hAt = (x) => hC + (hP - hC) * Math.pow((2 * Math.abs(x - xm0 - Ls / 2)) / Ls, 1.6);
  for (const sd of [-1, 1]) {
    // крыло — в группе, повёрнутой вокруг оси на опоре
    const xp = sd < 0 ? xm0 : xm1;
    const py = top - hP * 0.5;
    const pivot = new THREE.Group();
    pivot.name = sd < 0 ? 'Крыло левое' : 'Крыло правое';
    pivot.userData.part = true; // подвижная часть: при экспорте сохраняется отдельным узлом с осью вращения
    pivot.position.set(xp, py, 0);
    const leaf = new THREE.Group();
    leaf.position.set(-xp, -py, 0);
    pivot.add(leaf);
    g.add(pivot);
    const xa0 = sd < 0 ? xm0 : xm0 + Ls / 2 + 0.08;
    const xb0 = sd < 0 ? xm0 + Ls / 2 - 0.08 : xm1;
    const N = 12;
    for (const z of [-zg, -zg * 0.33, zg * 0.33, zg]) {
      for (let i = 0; i < N; i++) {
        const xa = xa0 + ((xb0 - xa0) * i) / N;
        const xb = xa0 + ((xb0 - xa0) * (i + 1)) / N;
        const h = (hAt(xa) + hAt(xb)) / 2;
        member(leaf, v3(xa, top - h / 2, z), v3(xb, top - h / 2, z), 0.7, h, leafMat);
      }
      // хвост с противовесом уходит внутрь опоры
      member(leaf, v3(xp, top - hP / 2, z), v3(xp - sd * 4, top - hP / 2, z), 0.7, hP, mats.neutral());
    }
    block(leaf, Math.min(xp, xp - sd * 4.2), Math.max(xp, xp - sd * 4.2), top - hP - 2.6, top - hP + 0.4, -zg, zg, mats.comp(0.4, 0.4));
    const xt = sd < 0 ? xb0 : xa0;
    member(leaf, v3(xt, top - hC - 0.2, -zg), v3(xt, top - hC - 0.2, zg), 0.4, 0.4, mats.neutral());
    deck(leaf, mats, xa0, xb0, D, W);
    pivot.rotation.z = -sd * open;
    // массивная опора с камерой противовеса
    const out = xp - sd * 9;
    const yb = footing(ctx, (xp + out) / 2, 4.5, -W / 2 - 2, W / 2 + 2) - 2;
    block(g, Math.min(xp, out), Math.max(xp, out), Math.min(yb, top - hP - 4), top - hP - 2.8, -W / 2 - 2, W / 2 + 2, mats.concrete);
    for (const zs of [-1, 1]) {
      // стенки камеры по бокам и будки разводчиков
      block(g, Math.min(xp, out), Math.max(xp, out), top - hP - 2.8, top - 0.9, zs * (zg + 0.4) - 0.4, zs * (zg + 0.4) + 0.4, mats.concrete);
      const zc = zs * (W / 2 + 1.6);
      block(g, xp - sd * 4.5 - 2, xp - sd * 4.5 + 2, top - hP - 2.8, D + 3.4, zc - 1.4, zc + 1.4, mats.concrete);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(2.6, 2.4, 4, 1), mats.neutral());
      roof.position.set(xp - sd * 4.5, D + 4.6, zc);
      roof.rotation.y = Math.PI / 4;
      g.add(shadowed(roof));
      rod(g, v3(xp - sd * 1.6, D, zs * (W / 2 - 0.3)), v3(xp - sd * 1.6, D + 5.5, zs * (W / 2 - 0.3)), 0.12, mats.rail);
    }
  }
  // неподвижные пролёты по краям
  for (let s = 0; s < n; s++) {
    if (s === mid) continue;
    const x0 = -S / 2 + s * Ls;
    const h = clamp(Ls * 0.06, 1.1, 3.4);
    const gm = new THREE.Mesh(new THREE.BoxGeometry(Ls, h, W * 0.7, 24, 1, 1), plainMat);
    gm.position.set(x0 + Ls / 2, top - h / 2, 0);
    g.add(shadowed(gm));
    // промежуточная опора — с дальней от разводного пролёта стороны (у разводного свои опоры)
    const xo = s < mid ? x0 : x0 + Ls;
    if (Math.abs(xo) < S / 2 - 0.5) {
      const r = clamp(Ls * 0.03, 0.6, 1.4);
      pier(g, pMat, mats.concrete, xo, footing(ctx, xo, r, -W * 0.3, W * 0.3) - 2, top - h, W, r);
    }
  }
  deck(g, mats, -S / 2 - 1, xm0, D, W);
  deck(g, mats, xm1, S / 2 + 1, D, W);
  abutments(g, mats, S, D, W, ctx.bankY);
  return { group: g, mats, spans: n };
}

// ───────────────────────────── Понтонный
function buildPontoon(ctx) {
  const { S, D, W } = ctx;
  const g = new THREE.Group();
  const mats = makeMats(ctx.color, 'steel');
  const wy = ctx.waterY ?? 0;
  const top = wy + 1.35;
  // съезд с берега на понтоны: на высоких берегах он длиннее (уклон не круче ~1:2,2) и стоит на стойках
  const drop = D - top;
  const ramp = clamp(drop * 2.2, 7, S * 0.32);
  const x0 = -S / 2 + ramp;
  const x1 = S / 2 - ramp;
  const L = 8;
  const N = Math.max(3, Math.round((x1 - x0) / L));
  const hullMat = bridgeMaterial({ color: ctx.color, metalness: 0.4, roughness: 0.5, role: 'c', sb: 0.5, sp: 0.5 });
  const pl = (x1 - x0) / N;
  // отметка настила над каждым понтоном: на воде — top, а там, где под понтоном суша
  // (мост поставили не на ту местность), понтон лежит на грунте и настил поднимается вместе с ним
  const lvl = [];
  for (let i = 0; i < N; i++) {
    const xa = x0 + i * pl + 0.2;
    const xb = x0 + (i + 1) * pl - 0.2;
    let gmax = -Infinity;
    if (ctx.heightAt)
      for (let a = 0; a <= 4; a++)
        for (let b = 0; b <= 2; b++) gmax = Math.max(gmax, ctx.heightAt(xa + ((xb - xa) * a) / 4, (W / 2 + 0.8) * (b - 1)));
    const bottom = gmax > wy - 0.2 ? gmax + 0.05 : wy - 1.1; // на мелководье понтон ещё на плаву
    const t = bottom + (top - (wy - 1.1));
    lvl.push(t);
    block(g, xa, xb, bottom, t - 0.6, -W / 2 - 0.8, W / 2 + 0.8, hullMat, 4);
    block(g, xa + 0.4, xb - 0.4, t - 0.65, t - 0.55, -W / 2 - 0.6, W / 2 + 0.6, mats.rail);
    if (i % 2 === 0 && bottom <= wy - 1.1) {
      // якорные цепи — к дну, но не глубже 9 м и не сквозь рельеф
      for (const z of [-1, 1]) {
        const xe = (xa + xb) / 2 + 3;
        const ze = z * (W / 2 + 7);
        const ye = Math.max(wy - 9, (ctx.heightAt?.(xe, ze) ?? -1e9) + 0.2);
        if (ye < wy - 1.5) rod(g, v3((xa + xb) / 2, wy - 0.6, z * (W / 2 + 0.6)), v3(xe, ye, ze), 0.06, mats.cable());
      }
    }
  }
  const flat = lvl.every((t) => t === top);
  if (flat) deck(g, mats, x0, x1, top, W);
  else for (let i = 0; i < N; i++) deck(g, mats, x0 + i * pl, x0 + (i + 1) * pl, lvl[i], W);
  const endY = (s) => (s < 0 ? lvl[0] : lvl[N - 1]);
  const rampY = (ax, s) => endY(s) + ((D - endY(s)) * (ax - (S / 2 - ramp))) / (ramp + 1);
  for (const s of [-1, 1]) {
    const ty = endY(s);
    const a = v3(s * (S / 2 + 1), D - 0.45, 0);
    const b = v3(s * (S / 2 - ramp), ty - 0.45, 0);
    member(g, a, b, W, 0.7, mats.slab, 6);
    const ra = v3(s * (S / 2 + 1), D - 0.07, 0);
    const rb = v3(s * (S / 2 - ramp), ty - 0.07, 0);
    member(g, ra, rb, W - 2.2, 0.02, mats.road, 6);
    for (const z of [-1, 1]) member(g, v3(ra.x, D + 1.3, z * (W / 2 - 0.1)), v3(rb.x, ty + 1.3, z * (W / 2 - 0.1)), 0.1, 0.1, mats.rail);
    // стойки под длинным съездом
    const n = Math.floor(ramp / 12);
    for (let i = 1; i <= n; i++) {
      const ax = S / 2 - ramp + (ramp * i) / (n + 1);
      const yb = Math.max(footing(ctx, s * ax, 0.5, -W * 0.3, W * 0.3), wy - 1) - 1;
      const yt = rampY(ax, s) - 0.8;
      if (yt - yb > 2) pier(g, mats.concrete, mats.concrete, s * ax, yb, yt, W, 0.5);
    }
  }
  abutments(g, mats, S + 2, D, W, ctx.bankY, 6);
  const surfaceY = (x) => {
    const ax = Math.abs(x);
    if (ax >= S / 2 + 1) return D;
    if (ax > S / 2 - ramp) return rampY(ax, Math.sign(x));
    return lvl[clamp(Math.floor((x - x0) / pl), 0, N - 1)];
  };
  return { group: g, mats, spans: 1, surfaceY, spanA: x0, spanB: x1 };
}

const BUILDERS = {
  beam: buildBeam,
  truss: buildTruss,
  arch: buildArch,
  tiedarch: buildTiedArch,
  frame: buildFrame,
  bascule: buildBascule,
  cantilever: buildCantilever,
  cable: buildCable,
  suspension: buildSuspension,
  pontoon: buildPontoon,
};

/**
 * Построить модель моста. Возвращает объект с группой и данными для анимации прогиба.
 */
export function buildBridge(type, ctx) {
  const res = BUILDERS[type]({ spans: 1, bankY: ctx.D - 2, waterY: 0, ...ctx });
  const D = ctx.D;
  res.type = type;
  res.deckEnd ??= ctx.S / 2 + 1; // где кончается проезжая часть моста (дальше — подъезд)
  res.spanA ??= -ctx.S / 2;
  res.spanB ??= ctx.S / 2;
  res.surfaceY ??= () => D;
  // разборка: верхние узлы модели раскладываются по слоям и поднимаются ступенями
  const LAYERS = [
    ['base', 'Опоры и фундаменты'],
    ['main', 'Несущая конструкция'],
    ['deck', 'Проезжая часть'],
    ['cables', 'Канаты, ванты и подвески'],
  ];
  const lift = clamp(ctx.S * 0.12, 6, 14);
  const parts = res.group.children.map((o) => {
    const layer = o.isMesh ? o.userData.layer || o.material?.userData?.layer || 'main' : 'main';
    return { o, layer, y0: o.position.y, dy: LAYERS.findIndex(([id]) => id === layer) * lift };
  });
  res.group.updateMatrixWorld(true);
  const boxes = new Map();
  for (const p of parts) {
    if (!boxes.has(p.layer)) boxes.set(p.layer, new THREE.Box3());
    boxes.get(p.layer).expandByObject(p.o);
  }
  res.explodeK = 0;
  res.explode = (k) => {
    res.explodeK = k;
    for (const p of parts) p.o.position.y = p.y0 + p.dy * k;
  };
  // точки подписей слоёв: правый край слоя на его текущей высоте
  res.layerAnchors = () =>
    LAYERS.filter(([id]) => boxes.has(id)).map(([id, name]) => {
      const b = boxes.get(id);
      const dy = LAYERS.findIndex(([l]) => l === id) * lift * res.explodeK;
      return { id, name, pos: new THREE.Vector3(b.max.x + 2, (b.min.y + b.max.y) / 2 + dy, 0) };
    });

  // ореол для свечения при отказе / успехе
  const halo = new THREE.Group();
  res.group.updateMatrixWorld(true);
  res.group.traverse((o) => {
    if (o.isMesh && o.material?.userData?.bridge) o.customDepthMaterial = bridgeDepthMaterial;
  });
  res.group.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh) return;
    const h = new THREE.Mesh(o.geometry, haloMaterial);
    o.matrixWorld.decompose(h.position, h.quaternion, h.scale);
    h.renderOrder = 5;
    halo.add(h);
  });
  halo.visible = false;
  res.group.add(halo);
  res.halo = halo;
  res.setSurface = (kind) => {
    const m = res.mats.road;
    m.map = kind === 'rail' ? res.mats.railMap : res.mats.roadMap;
    m.needsUpdate = true;
  };
  res.dispose = () => {
    res.group.traverse((o) => {
      if (o.geometry && o.geometry !== UNIT_BOX && o.geometry !== UNIT_CYL) o.geometry.dispose();
    });
  };
  return res;
}
