// Генерация 3D-локаций: рельеф, вода, небо, растительность и детали окружения.
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { buildBridge } from './bridges.js';
import { createWater } from './water.js';
import { bridgeUniforms, deflectAt } from './materials.js';
import { Traffic } from './vehicles.js';
import { fbm, ridged, sstep, clamp, lerp, mulberry32, perlin } from './noise.js';
import { roadTexture, railTexture, windowsTexture, graniteTexture, cloudTexture, concreteTexture } from './textures.js';

// Визуальный стиль локаций
const STYLE = {
  canal: {
    W: 9, size: 760, res: 230, turbidity: 4, rayleigh: 1.6, sunColor: 0xffc890, sunI: 2.6, hemi: [0xbfd4ff, 0x6b5a48, 0.75],
    fog: 0xd7b99c, horizon: 0xe7c7a6, zenith: 0x6e8fbf, deep: 0x0a2423, shallow: 0x2a4f48, foam: 0, flow: 0.25, wave: 0.03, nstr: 0.35, scale: 1.2,
  },
  river: {
    W: 9, size: 900, res: 256, turbidity: 2.2, rayleigh: 1.1, sunColor: 0xfff1d8, sunI: 3.0, hemi: [0xb9d3ff, 0x4b5a3a, 0.7],
    fog: 0xb9cde0, horizon: 0xc8d9ea, zenith: 0x5a86c4, deep: 0x123c3e, shallow: 0x4f8c86, foam: 0.85, flow: 3.2, wave: 0.12, nstr: 1.0, scale: 1.0,
  },
  gorge: {
    W: 9, size: 1100, res: 280, turbidity: 2.0, rayleigh: 0.9, sunColor: 0xfff3e0, sunI: 3.2, hemi: [0xb6cfff, 0x5a4a3c, 0.65],
    fog: 0xaec3da, horizon: 0xc2d4e8, zenith: 0x4a78bb, deep: 0x10353a, shallow: 0x3f7d7a, foam: 0.6, flow: 2.2, wave: 0.08, nstr: 0.9, scale: 1.2,
  },
  strait: {
    W: 11, size: 2000, res: 320, turbidity: 2.6, rayleigh: 1.2, sunColor: 0xffd9a8, sunI: 2.8, hemi: [0xc4d8ff, 0x51604a, 0.7],
    fog: 0xc9c7c6, horizon: 0xd8cfc6, zenith: 0x5c86c0, deep: 0x082a40, shallow: 0x1f5a74, foam: 0.12, flow: 0.4, wave: 0.55, nstr: 0.7, scale: 0.45,
  },
  valley: {
    W: 9, size: 1300, res: 280, turbidity: 3.2, rayleigh: 1.4, sunColor: 0xffd2a0, sunI: 2.8, hemi: [0xc2d6ff, 0x5c6a3a, 0.72],
    fog: 0xd4c4ad, horizon: 0xe2cfb5, zenith: 0x6589c2, deep: 0x1c3b33, shallow: 0x4d7a62, foam: 0.1, flow: 0.6, wave: 0.03, nstr: 0.5, scale: 1.2,
  },
  lake: {
    W: 9, size: 1300, res: 280, turbidity: 7, rayleigh: 2.6, sunColor: 0xffb070, sunI: 2.4, hemi: [0xb0c4f0, 0x4a3d34, 0.7],
    fog: 0xd9a888, horizon: 0xf0b58a, zenith: 0x5d76b0, deep: 0x0d2230, shallow: 0x2d4e5c, foam: 0, flow: 0.08, wave: 0.04, nstr: 0.25, scale: 0.8,
  },
};

const C = (hex) => new THREE.Color(hex);
const PAL = {
  grass: C(0x56732f), grass2: C(0x3e5a26), dry: C(0x8c8a4c), rock: C(0x6f6a63), rock2: C(0x4c4743), rockRed: C(0x8a6650),
  sand: C(0xc6b48a), snow: C(0xf1f4f8), mud: C(0x4a4032), gravel: C(0x8c8478), pave: C(0x8f8b86), field1: C(0xb8a24a),
  field2: C(0x6f9a3c), field3: C(0x8d7a4c), forest: C(0x2f4a24), reed: C(0x9a8f52),
};

// ───────── высота рельефа
function makeHeight(kind, S, bankY, D, W) {
  const half = S / 2;
  let base;
  const islands = [
    { x: -60, z: -640, r: 130, h: 52 },
    { x: 190, z: 600, r: 90, h: 34 },
    { x: -420, z: 420, r: 120, h: 40 },
  ];
  switch (kind) {
    case 'canal':
      base = (x, z) => (Math.abs(x) < half + 0.2 ? -3 : bankY + perlin(x * 0.05, z * 0.05) * 0.04);
      break;
    case 'river':
      base = (x, z) => {
        const m = 9 * Math.sin(z * 0.011) * sstep(40, 170, Math.abs(z));
        const ax = Math.abs(x - m);
        const rw = half * 0.72;
        const n = fbm(x * 0.03, z * 0.03, 4);
        if (ax < rw) return -2.6 + n * 1.4 + sstep(rw - 9, rw, ax) * 2.8;
        if (ax < half + 4) {
          const t = (ax - rw) / (half + 4 - rw);
          return lerp(0.2, bankY, sstep(0, 1, t)) + n * 2.5 * (1 - t) + ridged(x * 0.08, z * 0.08, 3) * 2.2;
        }
        const d = ax - half - 4;
        return bankY + d * 0.16 + fbm(x * 0.011, z * 0.011, 5) * 46 * sstep(0, 140, d) + n * 2.5;
      };
      break;
    case 'gorge':
      base = (x, z) => {
        const az = Math.abs(z);
        const xs = x - fbm(z * 0.006, 3.3, 3) * 30 * sstep(30, 170, az);
        const ax = Math.abs(xs);
        const inner = 8 + fbm(z * 0.02, 1.1, 2) * 4;
        const n = ridged(x * 0.035, z * 0.035, 4);
        const wall = half + 2 + fbm(z * 0.01, 9.1, 3) * 14 * sstep(40, 160, az);
        if (ax < inner) return -1.5 + perlin(x * 0.1, z * 0.1);
        if (ax < wall) {
          const t = (ax - inner) / (wall - inner);
          let y = bankY * (0.12 * t + 0.88 * Math.pow(t, 2.1));
          y = lerp(y, Math.floor(y / 9) * 9 + 9 * sstep(0.55, 1, (y / 9) % 1), 0.45);
          return y + (n - 0.55) * 10 * Math.sin(Math.PI * t);
        }
        const d = ax - wall;
        return bankY + 1 + sstep(0, 260, d) * 110 * (0.35 + ridged(x * 0.005, z * 0.005, 5)) + n * 7 * sstep(0, 40, d);
      };
      break;
    case 'strait':
      base = (x, z) => {
        const az = Math.abs(z);
        const shore = half + 6 + fbm(z * 0.006, 7.7, 4) * 90 * sstep(40, 300, az);
        const ax = Math.abs(x);
        const n = fbm(x * 0.01, z * 0.01, 5);
        let h;
        if (ax < shore - 16) h = -22;
        else if (ax < shore) h = lerp(-22, 1.2, sstep(shore - 16, shore, ax));
        else {
          const d = ax - shore;
          h = 1.2 + sstep(0, 16, d) * (bankY - 1.2) + sstep(10, 340, d) * (36 + n * 80) + n * 4;
        }
        for (const isl of islands) {
          const dd = Math.hypot(x - isl.x, z - isl.z);
          if (dd < isl.r) h = Math.max(h, isl.h * Math.pow(1 - dd / isl.r, 1.5) + fbm(x * 0.03, z * 0.03, 3) * 6 - 3);
        }
        return h;
      };
      break;
    case 'valley':
      base = (x, z) => {
        const m = 12 * Math.sin(z * 0.012 + 1.0) * sstep(20, 120, Math.abs(z));
        const ax = Math.abs(x - m);
        const n = fbm(x * 0.02, z * 0.02, 4);
        if (ax < 3.4) return -0.9;
        if (ax < half + 6) {
          const t = (ax - 3.4) / (half + 6 - 3.4);
          return 0.4 + (bankY - 0.4) * Math.pow(sstep(0, 1, t), 1.25) + n * 3.5 * Math.sin(Math.PI * t);
        }
        const d = ax - half - 6;
        return bankY + sstep(0, 220, d) * (22 + n * 36) + n * 2.5;
      };
      break;
    case 'lake':
    default:
      base = (x, z) => {
        const az = Math.abs(z);
        const hw = half - 3 + fbm(z * 0.005, 3.1, 3) * 120 * sstep(60, 300, az);
        const ax = Math.abs(x);
        const n = fbm(x * 0.02, z * 0.02, 4);
        if (ax < hw - 12) return -12 + n * 2;
        if (ax < hw) return lerp(-12, bankY - 0.7, sstep(hw - 12, hw, ax));
        const d = ax - hw;
        return bankY - 0.7 + sstep(0, 30, d) * 1.4 + sstep(40, 420, d) * (28 + n * 46) + n * 2.2;
      };
  }
  const Wc = W / 2 + 3.5;
  const roadTarget = (x) => {
    const ax = Math.abs(x);
    const nat = Math.max(1.2, base(x, 0));
    return lerp(D - 0.45, nat - 0.3, sstep(half + 28, half + 140, ax));
  };
  const h = (x, z) => {
    let y = base(x, z);
    const ax = Math.abs(x);
    if (ax > half) {
      const k = (1 - sstep(Wc, Wc + 18, Math.abs(z))) * sstep(half + 0.5, half + 7, ax);
      if (k > 0) y = lerp(y, roadTarget(x), k);
    }
    return y;
  };
  return { h, base, roadY: (x) => roadTarget(x) + 0.42 };
}

// ───────── цвет рельефа
function makeColor(kind, bankY) {
  const c = new THREE.Color();
  return (x, z, y, slope) => {
    const n = fbm(x * 0.04, z * 0.04, 3);
    const n2 = perlin(x * 0.2, z * 0.2);
    switch (kind) {
      case 'canal':
        if (y < 0) return c.copy(PAL.mud);
        return c.copy(PAL.pave).lerp(PAL.rock2, 0.15 + n2 * 0.2);
      case 'river':
        if (y < 0.4) return c.copy(PAL.gravel).lerp(PAL.mud, 0.4 + n * 0.5);
        if (slope > 0.45) return c.copy(PAL.rock).lerp(PAL.rock2, 0.5 + n * 0.8);
        return c.copy(PAL.forest).lerp(PAL.grass, 0.35 + n * 0.8).lerp(PAL.dry, sstep(0.2, 0.6, n2) * 0.25);
      case 'gorge': {
        if (y < 0.5) return c.copy(PAL.gravel);
        if (y > 135 + n * 30 && slope < 0.6) return c.copy(PAL.snow);
        if (slope > 0.42 || y < bankY - 4) {
          const band = Math.sin(y * 0.35 + n * 3) * 0.5 + 0.5;
          return c.copy(PAL.rock).lerp(PAL.rockRed, band * 0.55).lerp(PAL.rock2, sstep(0.3, 0.9, slope) * 0.3);
        }
        return c.copy(PAL.dry).lerp(PAL.grass2, 0.4 + n * 0.8).lerp(PAL.rock, sstep(100, 140, y) * 0.6);
      }
      case 'strait':
        if (y < -1) return c.copy(PAL.sand).lerp(PAL.mud, 0.5);
        if (y < 3.2) return c.copy(PAL.sand).lerp(PAL.gravel, n2 * 0.3 + 0.1);
        if (slope > 0.5) return c.copy(PAL.rock).lerp(PAL.rock2, 0.4 + n);
        return c.copy(PAL.grass).lerp(PAL.dry, 0.3 + n * 0.9).lerp(PAL.forest, sstep(0.1, 0.5, n2) * 0.4);
      case 'valley': {
        if (y < 0) return c.copy(PAL.mud);
        if (slope > 0.5) return c.copy(PAL.rock).lerp(PAL.grass2, 0.5);
        const cell = Math.floor((x + 1000) / 38) * 31 + Math.floor((z + 1000) / 26) * 17;
        const r = (Math.sin(cell * 12.9898) * 43758.5453) % 1;
        const fc = Math.abs(r) < 0.3 ? PAL.field1 : Math.abs(r) < 0.6 ? PAL.field2 : Math.abs(r) < 0.75 ? PAL.field3 : PAL.grass;
        return c.copy(fc).lerp(PAL.grass2, sstep(0, 8, y) < 0.5 ? 0.5 : 0.1 + n * 0.3);
      }
      case 'lake':
      default:
        if (y < -0.8) return c.copy(PAL.mud).lerp(PAL.sand, 0.2);
        if (y < bankY) return c.copy(PAL.reed).lerp(PAL.sand, 0.3 + n2 * 0.3);
        if (slope > 0.5) return c.copy(PAL.rock).lerp(PAL.rock2, 0.5);
        return c.copy(PAL.forest).lerp(PAL.grass2, 0.3 + n * 0.8);
    }
  };
}

function buildTerrain(h, colorFn, size, res) {
  const geo = new THREE.PlaneGeometry(size, size, res, res);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    pos.setY(i, h(x, z));
  }
  geo.computeVertexNormals();
  const nrm = geo.attributes.normal;
  for (let i = 0; i < pos.count; i++) {
    const slope = 1 - nrm.getY(i);
    const col = colorFn(pos.getX(i), pos.getZ(i), pos.getY(i), slope * 2.2);
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, metalness: 0 }));
  mesh.receiveShadow = true;
  mesh.castShadow = true;
  return mesh;
}

// ───────── растительность
const CONE = new THREE.ConeGeometry(1, 1, 7).translate(0, 0.5, 0);
const BLOB = new THREE.IcosahedronGeometry(1, 1);
const TRUNK = new THREE.CylinderGeometry(0.18, 0.25, 1, 5).translate(0, 0.5, 0);
const ROCK = new THREE.DodecahedronGeometry(1, 0);

const segDist = (x, z, a, b) => {
  const dx = b.x - a.x;
  const dz = b.z - a.z;
  const t = clamp(((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz || 1), 0, 1);
  return Math.hypot(x - a.x - dx * t, z - a.z - dz * t);
};
let AVOID = null;

function scatter(scene, { count, area, h, accept, kind = 'conifer', scale = [3, 6], seed = 1, colors }) {
  const rnd = mulberry32(seed);
  const pts = [];
  let tries = 0;
  while (pts.length < count && tries < count * 12) {
    tries++;
    const x = (rnd() - 0.5) * area;
    const z = (rnd() - 0.5) * area;
    const y = h(x, z);
    const sx = (h(x + 1, z) - h(x - 1, z)) / 2;
    const sz = (h(x, z + 1) - h(x, z - 1)) / 2;
    const slope = Math.hypot(sx, sz);
    if (!accept(x, z, y, slope, rnd)) continue;
    if (AVOID && kind !== 'rock' && segDist(x, z, AVOID[0], AVOID[1]) < 18 + scale[1]) continue;
    pts.push([x, y, z, scale[0] + rnd() * (scale[1] - scale[0]), rnd()]);
  }
  const crownGeo = kind === 'conifer' ? CONE : kind === 'rock' ? ROCK : BLOB;
  const crownMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, metalness: 0, flatShading: kind !== 'blob' });
  const crown = new THREE.InstancedMesh(crownGeo, crownMat, pts.length);
  const trunk = kind === 'rock' ? null : new THREE.InstancedMesh(TRUNK, new THREE.MeshStandardMaterial({ color: 0x4a3626, roughness: 1 }), pts.length);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const col = new THREE.Color();
  pts.forEach(([x, y, z, s, r], i) => {
    if (kind === 'conifer') {
      m.compose(new THREE.Vector3(x, y + s * 0.35, z), q, new THREE.Vector3(s * 0.32, s * 1.1, s * 0.32));
      crown.setMatrixAt(i, m);
      m.compose(new THREE.Vector3(x, y - 0.3, z), q, new THREE.Vector3(s * 0.25, s * 0.5, s * 0.25));
      trunk.setMatrixAt(i, m);
    } else if (kind === 'rock') {
      q.setFromEuler(new THREE.Euler(r * 3, r * 7, r * 5));
      m.compose(new THREE.Vector3(x, y + s * 0.2, z), q, new THREE.Vector3(s, s * 0.7, s * 0.9));
      crown.setMatrixAt(i, m);
    } else {
      m.compose(new THREE.Vector3(x, y + s * 0.85, z), q, new THREE.Vector3(s * 0.55, s * 0.5, s * 0.55));
      crown.setMatrixAt(i, m);
      m.compose(new THREE.Vector3(x, y - 0.2, z), q, new THREE.Vector3(s * 0.3, s * 0.7, s * 0.3));
      trunk.setMatrixAt(i, m);
    }
    col.copy(colors[Math.floor(r * colors.length) % colors.length]).multiplyScalar(0.85 + r * 0.3);
    crown.setColorAt(i, col);
  });
  crown.castShadow = true;
  crown.receiveShadow = true;
  scene.add(crown);
  if (trunk) {
    trunk.castShadow = true;
    scene.add(trunk);
  }
}

function addClouds(scene, { count, radius, height, seed = 3, opacity = 0.55, tint = 0xffffff }) {
  const rnd = mulberry32(seed);
  const tex = cloudTexture();
  const group = new THREE.Group();
  for (let i = 0; i < count; i++) {
    const m = new THREE.SpriteMaterial({ map: tex, color: tint, transparent: true, opacity: opacity * (0.6 + rnd() * 0.4), depthWrite: false, fog: false });
    const s = new THREE.Sprite(m);
    const a = rnd() * Math.PI * 2;
    const r = radius * (0.45 + rnd() * 0.55);
    s.position.set(Math.cos(a) * r, height * (0.8 + rnd() * 0.5), Math.sin(a) * r);
    const sc = 260 + rnd() * 380;
    s.scale.set(sc * 1.8, sc * 0.6, 1);
    group.add(s);
  }
  scene.add(group);
  return group;
}

// ───────── детали окружения
function canalDecor(scene, ctx) {
  const { S, bankY, W, rnd } = ctx;
  const half = S / 2;
  const gran = graniteTexture().clone();
  gran.needsUpdate = true;
  gran.repeat.set(120, 1.2);
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xb0a49a, map: gran, roughness: 0.85 });
  for (const s of [-1, 1]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(2, bankY + 3.4, 760), wallMat);
    wall.position.set(s * (half + 0.8), (bankY - 3.2) / 2, 0);
    wall.receiveShadow = wall.castShadow = true;
    scene.add(wall);
    for (const zs of [-1, 1]) {
      const par = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.0, 375), new THREE.MeshStandardMaterial({ color: 0x8e8078, roughness: 0.8 }));
      par.position.set(s * (half + 0.6), bankY + 0.5, zs * (W / 2 + 2 + 187.5));
      par.castShadow = true;
      scene.add(par);
    }
  }
  const facade = [0xe8c97a, 0xd99c86, 0xa9c4a5, 0xe9e2d0, 0x9fb4c8, 0xd6b07a, 0xc98f8f, 0xf0e6c8];
  const win = windowsTexture();
  for (const s of [-1, 1]) {
    for (const row of [0, 1]) {
      let z = -380;
      while (z < 380) {
        const w = 16 + rnd() * 12;
        if (Math.abs(z + w / 2) < 10 + w / 2) {
          z += 22;
          continue;
        }
        const hgt = 14 + rnd() * 12 + row * 4;
        const depth = 16;
        const x = s * (half + 16 + depth / 2 + row * 28);
        const geo = new THREE.BoxGeometry(depth, hgt, w);
        const uv = geo.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (w / 13), uv.getY(i) * (hgt / 12));
        const t = win.clone();
        t.needsUpdate = true;
        const mat = new THREE.MeshStandardMaterial({ color: facade[Math.floor(rnd() * facade.length)], map: t, roughness: 0.85 });
        const b = new THREE.Mesh(geo, mat);
        b.position.set(x, bankY + hgt / 2, z + w / 2);
        b.castShadow = b.receiveShadow = true;
        scene.add(b);
        const roof = new THREE.Mesh(new THREE.BoxGeometry(depth + 0.6, 1.2, w + 0.4), new THREE.MeshStandardMaterial({ color: 0x55605a, roughness: 0.7, metalness: 0.3 }));
        roof.position.set(x, bankY + hgt + 0.6, z + w / 2);
        scene.add(roof);
        z += w + 0.5;
      }
    }
  }
  // липы и фонари вдоль набережной
  const treeColors = [C(0x4f7a32), C(0x6b8f3a), C(0x5a7f2e)];
  scatter(scene, {
    count: 70, area: 760, h: () => bankY, kind: 'blob', scale: [4, 6], seed: 4, colors: treeColors,
    accept: (x, z) => Math.abs(Math.abs(x) - (half + 8)) < 1.5 && Math.abs(z) > 14 && Math.abs(z) < 360,
  });
  const lampMat = new THREE.MeshStandardMaterial({ color: 0x2b2b2b, metalness: 0.6, roughness: 0.4 });
  const bulb = new THREE.MeshStandardMaterial({ color: 0xffe3b0, emissive: 0xffd18a, emissiveIntensity: 2.5 });
  for (const s of [-1, 1])
    for (let z = -200; z <= 200; z += 25) {
      if (Math.abs(z) < 12) continue;
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 5, 6), lampMat);
      p.position.set(s * (half + 2.2), bankY + 2.5, z);
      scene.add(p);
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 8), bulb);
      b.position.set(s * (half + 2.2), bankY + 5.2, z);
      scene.add(b);
    }
  // прогулочный катер
  const boat = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.2, 16), new THREE.MeshStandardMaterial({ color: 0xf4f4f0, roughness: 0.5 }));
  hull.position.y = 0.3;
  boat.add(hull);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.4, 10), new THREE.MeshStandardMaterial({ color: 0x1d2b3a, roughness: 0.2, metalness: 0.5 }));
  cab.position.y = 1.5;
  boat.add(cab);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(4.25, 0.25, 16.05), new THREE.MeshStandardMaterial({ color: 0x1f6fb2 }));
  stripe.position.y = 0.5;
  boat.add(stripe);
  boat.traverse((o) => (o.castShadow = true));
  boat.position.x = -half * 0.3;
  scene.add(boat);
  return (t) => {
    boat.position.z = 220 - ((t * 4) % 440);
    boat.position.y = Math.sin(t * 1.3) * 0.05;
  };
}

function riverDecor(scene, ctx) {
  const { h, S } = ctx;
  scatter(scene, {
    count: 1500, area: 820, h, kind: 'conifer', scale: [7, 14], seed: 11,
    colors: [C(0x2c4a2a), C(0x35552e), C(0x263f24), C(0x3f5f34)],
    accept: (x, z, y, sl) => y > 4 && sl < 0.9 && !(Math.abs(z) < 16 && Math.abs(x) < 400) && Math.abs(x) > S / 2 + 2,
  });
  scatter(scene, {
    count: 90, area: 400, h, kind: 'rock', scale: [0.8, 2.6], seed: 12, colors: [C(0x6b665f), C(0x56524c), C(0x7a746c)],
    accept: (x, z, y) => y < 0.3 && y > -2.4 && Math.abs(z) > 6,
  });
  return null;
}

function gorgeDecor(scene, ctx) {
  const { h, S, bankY } = ctx;
  scatter(scene, {
    count: 650, area: 1000, h, kind: 'conifer', scale: [6, 11], seed: 21, colors: [C(0x2f4a2c), C(0x3a5530), C(0x283e26)],
    accept: (x, z, y, sl) => y > bankY - 2 && y < 125 && sl < 0.55 && !(Math.abs(z) < 16 && Math.abs(x) < 300) && Math.abs(x) > S / 2,
  });
  scatter(scene, {
    count: 50, area: 300, h, kind: 'rock', scale: [1, 3], seed: 22, colors: [C(0x6b665f), C(0x7d6a5a)],
    accept: (x, z, y) => y < 1 && y > -1.6,
  });
  return null;
}

function straitDecor(scene, ctx) {
  const { h, S, rnd } = ctx;
  scatter(scene, {
    count: 900, area: 1900, h, kind: 'blob', scale: [5, 9], seed: 31, colors: [C(0x4c6b2f), C(0x5d7a36), C(0x3d5a2a)],
    accept: (x, z, y, sl, r) => y > 4 && sl < 0.7 && fbm(x * 0.01, z * 0.01, 3) > -0.05 && !(Math.abs(z) < 18 && Math.abs(x) < 600),
  });
  // маяк
  const lh = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 3.2, 26, 16), new THREE.MeshStandardMaterial({ color: 0xf2efe8, roughness: 0.6 }));
  body.position.y = 13;
  lh.add(body);
  for (const y of [6, 16]) {
    const band = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.9, 3.5, 16), new THREE.MeshStandardMaterial({ color: 0xc83a2b }));
    band.position.y = y;
    lh.add(band);
  }
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 2.6, 12), new THREE.MeshStandardMaterial({ color: 0xfff2c0, emissive: 0xffd480, emissiveIntensity: 1.2 }));
  lamp.position.y = 27.3;
  lh.add(lamp);
  lh.traverse((o) => (o.castShadow = true));
  const lx = S / 2 + 30;
  lh.position.set(lx, h(lx, 70), 70);
  scene.add(lh);
  // суда
  const ships = [];
  const ship = (len, color, containers) => {
    const g = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(len * 0.16, 4, len), new THREE.MeshStandardMaterial({ color, roughness: 0.6 }));
    hull.position.y = 1.2;
    g.add(hull);
    const bw = len * 0.16 / Math.SQRT2;
    const bow = new THREE.Mesh(new THREE.BoxGeometry(bw, 4, bw), new THREE.MeshStandardMaterial({ color, roughness: 0.6 }));
    bow.rotation.y = Math.PI / 4;
    bow.scale.set(1, 1, 1.8);
    bow.position.set(0, 1.2, len * 0.5);
    g.add(bow);
    const bridgeH = new THREE.Mesh(new THREE.BoxGeometry(len * 0.15, 7, 6), new THREE.MeshStandardMaterial({ color: 0xf2f2f2 }));
    bridgeH.position.set(0, 6.5, -len * 0.4);
    g.add(bridgeH);
    if (containers) {
      const cc = [0xc0392b, 0x2e86c1, 0xf1c40f, 0x27ae60, 0xe67e22, 0x7f8c8d];
      for (let i = 0; i < 8; i++)
        for (let j = 0; j < 3; j++) {
          const box = new THREE.Mesh(new THREE.BoxGeometry(len * 0.045, 2.6, len * 0.075), new THREE.MeshStandardMaterial({ color: cc[(i * 3 + j) % cc.length], roughness: 0.7 }));
          box.position.set((j - 1) * len * 0.048, 4.5 + (i % 2) * 2.6, -len * 0.25 + Math.floor(i / 2) * len * 0.15 + 2);
          g.add(box);
        }
    }
    g.traverse((o) => (o.castShadow = true));
    scene.add(g);
    return g;
  };
  ships.push({ g: ship(90, 0x283b4f, true), x: 25, speed: 6, off: 0 });
  ships.push({ g: ship(46, 0x8b2f2f, false), x: 70, speed: -9, off: 300 });
  for (let i = 0; i < 4; i++) {
    const g = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.8, 6), new THREE.MeshStandardMaterial({ color: 0xffffff }));
    g.add(hull);
    const sail = new THREE.Mesh(new THREE.ConeGeometry(2.2, 8, 3), new THREE.MeshStandardMaterial({ color: 0xf6f3ea, side: THREE.DoubleSide }));
    sail.scale.set(0.1, 1, 1);
    sail.position.y = 4.4;
    g.add(sail);
    scene.add(g);
    ships.push({ g, x: (rnd() - 0.5) * 300, speed: 2 + rnd() * 2, off: rnd() * 800, sail: true });
  }
  return (t) => {
    for (const s of ships) {
      const z = ((t * s.speed + s.off + 900) % 1800) - 900;
      s.g.position.set(s.x, s.sail ? 0.3 : 0, z);
      s.g.rotation.y = s.speed > 0 ? 0 : Math.PI;
      s.g.rotation.z = Math.sin(t * 0.8 + s.off) * (s.sail ? 0.06 : 0.01);
    }
  };
}

function valleyDecor(scene, ctx) {
  const { h, S, rnd, base } = ctx;
  scatter(scene, {
    count: 1100, area: 1250, h, kind: 'blob', scale: [5, 9], seed: 41, colors: [C(0x4f6f2c), C(0x62803a), C(0x3e5a28), C(0x7a8a3a)],
    accept: (x, z, y, sl) => fbm(x * 0.012, z * 0.012, 3) > 0.08 && !(Math.abs(z) < 16 && Math.abs(x) < 700) && sl < 0.8,
  });
  scatter(scene, {
    count: 160, area: 300, h, kind: 'blob', scale: [3, 6], seed: 42, colors: [C(0x4f6f2c), C(0x3e5a28)],
    accept: (x, z, y) => y > -0.5 && y < 2 && Math.abs(z) > 14,
  });
  // деревня
  const wallC = [0xefe6d2, 0xd8c3a5, 0xc9d3c3, 0xe6d7b8];
  const roofC = [0x8a3b2c, 0x5d4033, 0x3f5560];
  for (let i = 0; i < 18; i++) {
    const x = S / 2 + 60 + rnd() * 120;
    const z = 40 + rnd() * 120;
    const y = base(x, z);
    const g = new THREE.Group();
    const w = 6 + rnd() * 3;
    const d = 8 + rnd() * 4;
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, 4, d), new THREE.MeshStandardMaterial({ color: wallC[i % wallC.length], roughness: 0.9 }));
    body.position.y = 2;
    g.add(body);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.hypot(w, d) * 0.55, 3, 4), new THREE.MeshStandardMaterial({ color: roofC[i % roofC.length], roughness: 0.8 }));
    roof.position.y = 5.5;
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(w / d, 1, 1);
    g.add(roof);
    g.position.set(x, y, z);
    g.rotation.y = rnd() * Math.PI;
    g.traverse((o) => (o.castShadow = o.receiveShadow = true));
    scene.add(g);
  }
  return null;
}

function lakeDecor(scene, ctx) {
  const { h, S } = ctx;
  scatter(scene, {
    count: 1700, area: 1250, h, kind: 'conifer', scale: [7, 13], seed: 51, colors: [C(0x22381f), C(0x2c4628), C(0x324f2b)],
    accept: (x, z, y, sl) => y > 2.6 && sl < 0.9 && !(Math.abs(z) < 16 && Math.abs(x) < 500),
  });
  scatter(scene, {
    count: 900, area: 700, h, kind: 'conifer', scale: [1.2, 2.2], seed: 52, colors: [C(0x8c8a48), C(0x7a7d3e), C(0xa09a5a)],
    accept: (x, z, y) => y > -1.2 && y < 1.4 && Math.abs(z) > 10,
  });
  return null;
}

const DECOR = { canal: canalDecor, river: riverDecor, gorge: gorgeDecor, strait: straitDecor, valley: valleyDecor, lake: lakeDecor };

// ───────── подъездные дороги (лента по рельефу с бортиками)
function approachRoads(scene, roadY, S, W, length) {
  const roadMap = roadTexture().clone();
  const railMap = railTexture().clone();
  roadMap.needsUpdate = railMap.needsUpdate = true;
  roadMap.repeat.set(length / 12, 1);
  railMap.repeat.set(length / 9, 1);
  const roadMat = new THREE.MeshStandardMaterial({ map: roadMap, roughness: 0.9 });
  const sideMat = new THREE.MeshStandardMaterial({ color: 0xa8a39a, map: concreteTexture(), roughness: 0.9, side: THREE.DoubleSide });
  const segs = Math.round(length / 2);
  for (const s of [-1, 1]) {
    const x0 = s * (S / 2 + 0.5);
    const geo = new THREE.PlaneGeometry(length, W - 2.2, segs, 1);
    geo.rotateX(-Math.PI / 2);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = x0 + s * (p.getX(i) + length / 2);
      p.setX(i, x);
      p.setY(i, roadY(x) - 0.06);
    }
    geo.computeVertexNormals();
    const road = new THREE.Mesh(geo, roadMat);
    road.receiveShadow = true;
    scene.add(road);
    for (const z of [-(W / 2 - 0.4), W / 2 - 0.4]) {
      const sg = new THREE.PlaneGeometry(length, 4.5, segs, 1);
      const sp = sg.attributes.position;
      for (let i = 0; i < sp.count; i++) {
        const x = x0 + s * (sp.getX(i) + length / 2);
        const top = sp.getY(i) > 0;
        sp.setXYZ(i, x, roadY(x) + (top ? 0.5 : -4), z);
      }
      sg.computeVertexNormals();
      const side = new THREE.Mesh(sg, sideMat);
      side.castShadow = side.receiveShadow = true;
      scene.add(side);
    }
    const shoulder = new THREE.PlaneGeometry(length, W + 3, segs, 1);
    shoulder.rotateX(-Math.PI / 2);
    const shp = shoulder.attributes.position;
    for (let i = 0; i < shp.count; i++) {
      const x = x0 + s * (shp.getX(i) + length / 2);
      shp.setX(i, x);
      shp.setY(i, roadY(x) - 0.3);
    }
    shoulder.computeVertexNormals();
    scene.add(new THREE.Mesh(shoulder, new THREE.MeshStandardMaterial({ color: 0x6e675e, roughness: 1 })));
  }
  return {
    setSurface(kind) {
      roadMat.map = kind === 'rail' ? railMap : roadMap;
      roadMat.needsUpdate = true;
    },
  };
}

export function createLocationWorld(loc, renderer) {
  const sc = loc.scene;
  const st = STYLE[sc.kind];
  const S = sc.span;
  const D = sc.deckY;
  const W = st.W;
  const bankY = sc.bankY;
  const waterY = sc.waterY;
  const scene = new THREE.Scene();

  // небо и окружение
  const phi = THREE.MathUtils.degToRad(90 - sc.sun.elevation);
  const theta = THREE.MathUtils.degToRad(sc.sun.azimuth);
  const sunDir = new THREE.Vector3().setFromSphericalCoords(1, phi, theta);
  const makeSky = () => {
    const sky = new Sky();
    sky.scale.setScalar(20000);
    const u = sky.material.uniforms;
    u.turbidity.value = st.turbidity;
    u.rayleigh.value = st.rayleigh;
    u.mieCoefficient.value = 0.005;
    u.mieDirectionalG.value = 0.82;
    u.sunPosition.value.copy(sunDir);
    return sky;
  };
  scene.add(makeSky());
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.add(makeSky());
  const envRT = pmrem.fromScene(envScene, 0.02);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.55;
  pmrem.dispose();
  scene.fog = new THREE.FogExp2(st.fog, sc.fog);

  const sun = new THREE.DirectionalLight(st.sunColor, st.sunI);
  const R = S * 0.85 + 50;
  sun.position.copy(sunDir).multiplyScalar(R * 3).add(new THREE.Vector3(0, D * 0.5, 0));
  sun.target.position.set(0, D * 0.5, 0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: 1, far: R * 7 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.6;
  scene.add(sun, sun.target);
  scene.add(new THREE.HemisphereLight(st.hemi[0], st.hemi[1], st.hemi[2]));

  const { h, base, roadY } = makeHeight(sc.kind, S, bankY, D, W);
  scene.add(buildTerrain(h, makeColor(sc.kind, bankY), st.size, st.res));

  const water = createWater({
    size: st.size * 3, y: waterY, deep: st.deep, shallow: st.shallow, horizon: st.horizon, zenith: st.zenith,
    sunDir, sunColor: st.sunColor, flowSpeed: st.flow, foam: st.foam, waveAmp: st.wave, normalStr: st.nstr, scale: st.scale,
  });
  scene.add(water);

  addClouds(scene, { count: 14, radius: st.size * 1.6, height: 420, seed: S, tint: st.horizon, opacity: 0.5 });

  const camPos = new THREE.Vector3(...sc.cam.pos);
  const camTarget = new THREE.Vector3(...sc.cam.target);
  camPos.y = Math.max(camPos.y, base(camPos.x, camPos.z) + 10);
  AVOID = [camPos, camTarget];
  const rnd = mulberry32(S * 7 + 3);
  const decorUpdate = DECOR[sc.kind](scene, { h, base, S, D, W, bankY, rnd });
  const approaches = approachRoads(scene, roadY, S, W, Math.min(st.size / 2 - S / 2 - 10, 300));

  const slot = new THREE.Group();
  scene.add(slot);
  const traffic = new Traffic(scene);
  let bridge = null;
  const groundAt = (x) => base(x, 0);

  const world = {
    kind: 'location',
    id: loc.id,
    loc,
    scene,
    S,
    D,
    W,
    waterY,
    bankY,
    exposure: sc.exposure,
    traffic,
    get bridge() {
      return bridge;
    },
    cam: { pos: camPos, target: camTarget },
    view: sc.view ? { pos: new THREE.Vector3(...sc.view.pos), target: new THREE.Vector3(...sc.view.target) } : null,
    heightAt: h,
    groundAt,
    setBridge(type, spans = 1, color) {
      this.clearBridge();
      bridge = buildBridge(type, { S, D, W, spans, groundAt, waterY, bankY, color });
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
      if (Math.abs(x) <= S / 2 + 1) return bridge ? bridge.surfaceY(x) - deflectAt(x) : D;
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
