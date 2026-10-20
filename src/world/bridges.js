// Процедурные 3D-модели семи типов мостов из библиотеки.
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
  return {
    roadMap,
    railMap,
    road: bridgeMaterial({ color: 0xffffff, roughness: 0.9, map: roadMap, role: 'b', sb: 0.25, sp: 0.75, halfH: 0.3 }),
    slab: bridgeMaterial({ color: 0xb8b3a9, roughness: 0.85, map: conc, role: 'b', sb: 0.25, sp: 0.75, halfH: 0.35 }),
    curb: bridgeMaterial({ color: 0x9a968e, roughness: 0.8, map: conc, role: 'n' }),
    rail: bridgeMaterial({ color: 0xd8dde2, metalness: 0.7, roughness: 0.35, role: 'n' }),
    concrete: bridgeMaterial({ color: 0xbdb8ae, roughness: 0.88, map: conc, role: 'c', sb: 0.5, sp: 0.5 }),
    comp: (sb = 0.6, sp = 0.6) => bridgeMaterial({ ...base, role: 'c', sb, sp }),
    tens: (sb = 0.6, sp = 0.6, c = color) => bridgeMaterial({ ...base, color: c, role: 't', sb, sp }),
    bend: (halfH, sb = 0.25, sp = 1.0) => bridgeMaterial({ ...base, role: 'b', sb, sp, halfH }),
    neutral: () => bridgeMaterial({ ...base, role: 'n' }),
    cable: (sb = 0.6, sp = 0.9) =>
      bridgeMaterial({ color: 0xe9edf1, metalness: 0.8, roughness: 0.3, role: 't', sb, sp }),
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
  const road = new THREE.Mesh(roadGeo, mats.road);
  road.position.set(cx, D - 0.08, 0);
  road.receiveShadow = true;
  g.add(road);
  mats.roadMap.repeat.set(len / 12, 1);
  mats.railMap.repeat.set(len / 9, 1);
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
    g.add(shadowed(c));
  }
  block(g, x - r * 1.3, x + r * 1.3, colTop, yTop, -W * 0.5, W * 0.5, capMat);
  if (yTop - yBottom > 22) {
    const yb = yBottom + (colTop - yBottom) * 0.5;
    block(g, x - r * 0.6, x + r * 0.6, yb - 0.5, yb + 0.5, -W * 0.27, W * 0.27, capMat);
  }
}

// ───────────────────────────── Балочный
function buildBeam(ctx) {
  const { S, D, W, spans: n } = ctx;
  const g = new THREE.Group();
  const mats = makeMats(ctx.color, 'concrete');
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

// ───────────────────────────── Арочный (езда поверху либо затяжка-«лук»)
function buildArch(ctx) {
  const { S, D, W } = ctx;
  const g = new THREE.Group();
  const mats = makeMats(ctx.color, ctx.showroom ? 'concrete' : 'concrete');
  let minG = Infinity;
  for (let i = 1; i < 20; i++) minG = Math.min(minG, ctx.groundAt(-S / 2 + (S * i) / 20));
  const clearance = D - Math.max(minG, ctx.waterY ?? -1e9);
  const ribMat = mats.comp(0.95, 0.45);
  const N = 36;
  if (clearance > S * 0.15) {
    const f = Math.min(S * 0.24, clearance - 2.5);
    const crown = D - 1.7;
    const ys = crown - f;
    const ay = (x) => ys + f * (1 - Math.pow((2 * x) / S, 2));
    const zr = W * 0.32;
    for (const z of [-zr, zr]) {
      for (let i = 0; i < N; i++) {
        const xa = -S / 2 + (S * i) / N;
        const xb = -S / 2 + (S * (i + 1)) / N;
        const k = Math.abs((xa + xb) / S);
        const hr = clamp(S * 0.022, 1.2, 3.2) * (1 + k * 0.6);
        member(g, v3(xa, ay(xa), z), v3(xb, ay(xb), z), 1.5, hr, ribMat);
      }
    }
    const colMat = mats.comp(0.5, 0.45);
    const nc = Math.max(8, Math.round(S / 6));
    const deckBottom = D - 0.8 - 1.3;
    for (let i = 1; i < nc; i++) {
      const x = -S / 2 + (S * i) / nc;
      const y0 = ay(x);
      if (deckBottom - y0 < 0.8) continue;
      for (const z of [-zr, zr]) member(g, v3(x, y0, z), v3(x, deckBottom, z), 0.8, 0.8, colMat, 3);
      member(g, v3(x, deckBottom - 0.4, -zr), v3(x, deckBottom - 0.4, zr), 0.6, 0.8, mats.concrete);
    }
    for (let i = 2; i < N; i += 4) {
      const x = -S / 2 + (S * i) / N;
      member(g, v3(x, ay(x), -zr), v3(x, ay(x), zr), 0.6, 0.9, mats.neutral());
    }
    const gMat = mats.bend(0.65, 0.3, 0.5);
    for (const z of [-zr, zr]) {
      const gm = new THREE.Mesh(new THREE.BoxGeometry(S + 2, 1.3, 1.0, 120, 1, 1), gMat);
      gm.position.set(0, D - 0.8 - 0.65, z);
      g.add(shadowed(gm));
    }
    for (const s of [-1, 1]) block(g, s * S / 2 - 4, s * S / 2 + 4, ys - 6, ys + 2.5, -W / 2, W / 2, mats.concrete);
  } else {
    const f = S * 0.2;
    const ys = D - 0.6;
    const ay = (x) => ys + f * (1 - Math.pow((2 * x) / S, 2));
    const za = W / 2 + 0.5;
    for (const z of [-za, za]) {
      for (let i = 0; i < N; i++) {
        const xa = -S / 2 + (S * i) / N;
        const xb = -S / 2 + (S * (i + 1)) / N;
        member(g, v3(xa, ay(xa), z), v3(xb, ay(xb), z), 0.9, clamp(S * 0.018, 0.8, 2.2), ribMat);
      }
      member(g, v3(-S / 2, ys, z), v3(S / 2, ys, z), 0.7, 0.9, mats.tens(0.6, 0.8), 120);
    }
    const hMat = mats.tens(0.55, 0.55);
    const nh = Math.max(10, Math.round(S / 4));
    for (let i = 1; i < nh; i++) {
      const x = -S / 2 + (S * i) / nh;
      for (const z of [-za, za]) rod(g, v3(x, ay(x), z), v3(x, ys + 0.4, z), 0.07, hMat);
    }
    for (let i = 6; i <= N - 6; i += 4) {
      const x = -S / 2 + (S * i) / N;
      member(g, v3(x, ay(x), -za), v3(x, ay(x), za), 0.35, 0.45, mats.neutral());
    }
  }
  deck(g, mats, -S / 2 - 1, S / 2 + 1, D, W);
  abutments(g, mats, S, D, W, ctx.bankY);
  return { group: g, mats, spans: 1 };
}

// ───────────────────────────── Консольный
function buildCantilever(ctx) {
  const { S, D, W } = ctx;
  const g = new THREE.Group();
  const mats = makeMats(ctx.color, 'steel');
  const A = S * 0.26;
  const C = S * 0.3;
  const hMin = clamp(S * 0.05, 3.5, 9);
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
  return { group: g, mats, spans: 1 };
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
        rod(g, v3(xp, ya, z * 0.35), v3(xm, D + 0.1, z * (W / 2 + 0.1)), 0.11, cableMat);
        rod(g, v3(xp, ya, z * 0.35), v3(xb, D + 0.1, z * (W / 2 + 0.1)), 0.11, cableMat);
      }
    }
    for (const f of [0.55, 1.0]) {
      const x = s * (P + side * f);
      pier(g, mats.concrete, mats.concrete, x, ctx.bankY - 10, D - 2.2, W, 0.9);
    }
  }
  deck(g, mats, -P - side, P + side, D, W);
  return { group: g, mats, spans: 1 };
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
    const xa = s * (P + A);
    block(g, xa - 6, xa + 6, ctx.bankY - 10, D + 3, -zc - 3, zc + 3, mats.concrete);
  }
  const cableMat = mats.tens(0.95, 0.6);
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
    for (const z of [-zc, zc]) rod(g, v3(x, cy(x), z), v3(x, D + 0.1, z), 0.06, hangMat);
  }
  // балка жёсткости (ферма под проезжей частью)
  const hS = clamp(S * 0.012, 1.4, 3.2);
  const chord = mats.bend(hS / 2, 0.3, 0.7);
  const diag = mats.tens(0.6, 0.4);
  for (const z of [-zc + 0.3, zc - 0.3]) {
    member(g, v3(-P - A * 0.9, D - 0.8 - hS, z), v3(P + A * 0.9, D - 0.8 - hS, z), 0.4, 0.4, chord, 260);
    member(g, v3(-P - A * 0.9, D - 0.9, z), v3(P + A * 0.9, D - 0.9, z), 0.4, 0.4, chord, 260);
    const nd = Math.round((S + A * 1.8) / (hS * 1.4));
    for (let i = 0; i < nd; i++) {
      const xa = -P - A * 0.9 + ((S + A * 1.8) * i) / nd;
      const xb = -P - A * 0.9 + ((S + A * 1.8) * (i + 1)) / nd;
      if (i % 2) member(g, v3(xa, D - 0.9, z), v3(xb, D - 0.8 - hS, z), 0.22, 0.22, diag);
      else member(g, v3(xa, D - 0.8 - hS, z), v3(xb, D - 0.9, z), 0.22, 0.22, diag);
    }
  }
  deck(g, mats, -P - A * 0.9, P + A * 0.9, D, W);
  return { group: g, mats, spans: 1 };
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
  for (let i = 0; i < N; i++) {
    const xa = x0 + i * pl + 0.2;
    const xb = x0 + (i + 1) * pl - 0.2;
    block(g, xa, xb, wy - 1.1, top - 0.6, -W / 2 - 0.8, W / 2 + 0.8, hullMat, 4);
    block(g, xa + 0.4, xb - 0.4, top - 0.65, top - 0.55, -W / 2 - 0.6, W / 2 + 0.6, mats.rail);
    if (i % 2 === 0) {
      // якорные цепи — к дну, но не глубже 9 м и не сквозь рельеф
      for (const z of [-1, 1]) {
        const xe = (xa + xb) / 2 + 3;
        const ze = z * (W / 2 + 7);
        const ye = Math.max(wy - 9, (ctx.heightAt?.(xe, ze) ?? -1e9) + 0.2);
        if (ye < wy - 1.5) rod(g, v3((xa + xb) / 2, wy - 0.6, z * (W / 2 + 0.6)), v3(xe, ye, ze), 0.06, mats.cable());
      }
    }
  }
  deck(g, mats, x0, x1, top, W);
  const rampY = (ax) => top + (drop * (ax - (S / 2 - ramp))) / (ramp + 1);
  for (const s of [-1, 1]) {
    const a = v3(s * (S / 2 + 1), D - 0.45, 0);
    const b = v3(s * (S / 2 - ramp), top - 0.45, 0);
    member(g, a, b, W, 0.7, mats.slab, 6);
    const ra = v3(s * (S / 2 + 1), D - 0.07, 0);
    const rb = v3(s * (S / 2 - ramp), top - 0.07, 0);
    member(g, ra, rb, W - 2.2, 0.02, mats.road, 6);
    for (const z of [-1, 1]) member(g, v3(ra.x, D + 1.3, z * (W / 2 - 0.1)), v3(rb.x, top + 1.3, z * (W / 2 - 0.1)), 0.1, 0.1, mats.rail);
    // стойки под длинным съездом
    const n = Math.floor(ramp / 12);
    for (let i = 1; i <= n; i++) {
      const ax = S / 2 - ramp + (ramp * i) / (n + 1);
      const yb = Math.max(footing(ctx, s * ax, 0.5, -W * 0.3, W * 0.3), wy - 1) - 1;
      const yt = rampY(ax) - 0.8;
      if (yt - yb > 2) pier(g, mats.concrete, mats.concrete, s * ax, yb, yt, W, 0.5);
    }
  }
  abutments(g, mats, S + 2, D, W, ctx.bankY, 6);
  const surfaceY = (x) => {
    const ax = Math.abs(x);
    if (ax >= S / 2 + 1) return D;
    if (ax <= S / 2 - ramp) return top;
    return rampY(ax);
  };
  return { group: g, mats, spans: 1, surfaceY, spanA: x0, spanB: x1 };
}

const BUILDERS = {
  beam: buildBeam,
  truss: buildTruss,
  arch: buildArch,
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
  res.spanA ??= -ctx.S / 2;
  res.spanB ??= ctx.S / 2;
  res.surfaceY ??= () => D;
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
