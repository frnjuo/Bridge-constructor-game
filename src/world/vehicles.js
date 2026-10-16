// Испытательная нагрузка: пешеходы, легковые и грузовые автомобили, поезд.
import * as THREE from 'three';
import { mulberry32 } from './noise.js';

const BOX = new THREE.BoxGeometry(1, 1, 1);
const WHEEL = new THREE.CylinderGeometry(0.42, 0.42, 0.3, 12).rotateX(Math.PI / 2);
const PERSON = new THREE.CapsuleGeometry(0.28, 1.0, 3, 8);

const PALETTE = [0xd94b3b, 0x2f6fd6, 0xf0f0f0, 0x222831, 0xf2b134, 0x3c9d6d, 0x8a8f99, 0x7b3fb5];
const mats = new Map();
const mat = (c, o = {}) => {
  const key = c + JSON.stringify(o);
  if (!mats.has(key)) mats.set(key, new THREE.MeshStandardMaterial({ color: c, roughness: 0.45, metalness: 0.3, ...o }));
  return mats.get(key);
};
const glass = () => mat(0x1b2633, { roughness: 0.15, metalness: 0.6 });
const tyre = () => mat(0x1a1a1a, { roughness: 0.9, metalness: 0 });

function box(g, w, h, d, x, y, z, m) {
  const b = new THREE.Mesh(BOX, m);
  b.scale.set(w, h, d);
  b.position.set(x, y, z);
  b.castShadow = true;
  g.add(b);
  return b;
}

function wheels(g, xs, half) {
  for (const x of xs)
    for (const z of [-half, half]) {
      const w = new THREE.Mesh(WHEEL, tyre());
      w.position.set(x, 0.42, z);
      g.add(w);
    }
}

function car(color) {
  const g = new THREE.Group();
  box(g, 4.3, 0.85, 1.9, 0, 0.8, 0, mat(color));
  box(g, 2.3, 0.7, 1.7, -0.25, 1.55, 0, glass());
  box(g, 2.1, 0.08, 1.72, -0.25, 1.94, 0, mat(color));
  box(g, 0.1, 0.2, 0.5, 2.16, 0.9, 0.6, mat(0xfff4d0, { emissive: 0xfff0c0, emissiveIntensity: 0.6 }));
  box(g, 0.1, 0.2, 0.5, 2.16, 0.9, -0.6, mat(0xfff4d0, { emissive: 0xfff0c0, emissiveIntensity: 0.6 }));
  wheels(g, [-1.35, 1.35], 0.86);
  g.userData.len = 4.3;
  return g;
}

function truck(color) {
  const g = new THREE.Group();
  box(g, 2.3, 2.5, 2.4, 3.6, 1.85, 0, mat(color));
  box(g, 0.15, 1.0, 2.1, 4.75, 2.45, 0, glass());
  box(g, 7.2, 2.9, 2.5, -1.3, 2.25, 0, mat(0xe8e8e8, { roughness: 0.6 }));
  box(g, 7.2, 0.25, 2.52, -1.3, 3.05, 0, mat(color));
  box(g, 9.6, 0.4, 2.0, 0.2, 0.75, 0, mat(0x2a2a2a));
  wheels(g, [-4.0, -2.8, 1.0, 3.8], 1.05);
  g.userData.len = 9.8;
  return g;
}

function trainUnit(loco, color) {
  const g = new THREE.Group();
  const L = loco ? 15 : 14;
  if (loco) {
    box(g, L, 3.4, 3.1, 0, 2.6, 0, mat(color));
    box(g, 0.2, 1.1, 2.6, L / 2 + 0.05, 3.4, 0, glass());
    box(g, L, 0.35, 3.15, 0, 4.1, 0, mat(0x30343a));
    box(g, L * 0.98, 0.35, 3.12, 0, 1.55, 0, mat(0xf2f2f2));
  } else {
    box(g, L, 3.1, 3.0, 0, 2.5, 0, mat(color, { roughness: 0.7 }));
    for (let i = -2; i <= 2; i++) box(g, 0.12, 2.6, 3.04, i * 2.6, 2.5, 0, mat(0x000000, { roughness: 0.9, transparent: true, opacity: 0.25 }));
  }
  box(g, L - 1, 0.6, 2.4, 0, 0.8, 0, mat(0x232323));
  wheels(g, [-L / 2 + 2, -L / 2 + 3.2, L / 2 - 3.2, L / 2 - 2], 0.75);
  g.userData.len = L;
  return g;
}

function person(color) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(PERSON, mat(color, { metalness: 0 }));
  b.position.y = 0.8;
  b.castShadow = true;
  g.add(b);
  g.userData.len = 0.8;
  return g;
}

export class Traffic {
  constructor(scene) {
    this.group = new THREE.Group();
    scene.add(this.group);
    this.items = [];
    this.speedK = 1;
    this.kind = null;
  }

  clear() {
    for (const it of this.items) this.group.remove(it.mesh);
    this.items = [];
    this.kind = null;
  }

  // opts: { from, to, W, surfaceAt(x), density }
  start(kind, opts) {
    this.clear();
    this.kind = kind;
    this.opts = opts;
    this.speedK = 1;
    const rnd = mulberry32(7);
    const { from, to, W } = opts;
    const span = to - from;
    const add = (mesh, x, z, dir, speed) => {
      mesh.rotation.y = dir > 0 ? 0 : Math.PI;
      this.group.add(mesh);
      this.items.push({ mesh, x, z, dir, speed });
    };
    if (kind === 'rail') {
      const units = [trainUnit(true, 0xc63b2f)];
      const wc = [0x3d5a80, 0x6b705c, 0x9c6644, 0x3d5a80, 0x5f7470, 0x6b705c, 0x9c6644, 0x3d5a80];
      for (const c of wc) units.push(trainUnit(false, c));
      let x = from + 10;
      for (const u of units) {
        add(u, x, 0, 1, 11);
        x -= u.userData.len + 0.7;
      }
      this.trainLen = from + 10 - x;
    } else if (kind === 'ped') {
      const n = Math.round(span / 2.2);
      for (let i = 0; i < n; i++) {
        const dir = rnd() > 0.5 ? 1 : -1;
        const z = (dir > 0 ? 1 : -1) * (W / 2 - 0.55 + (rnd() - 0.5) * 0.5);
        add(person(PALETTE[Math.floor(rnd() * PALETTE.length)]), from + rnd() * span, z, dir, 2.2 + rnd() * 0.8);
      }
    } else {
      const isTruck = kind === 'trucks';
      const gap = isTruck ? 20 : 15;
      const n = Math.floor(span / gap);
      for (const dir of [1, -1]) {
        for (let i = 0; i < n; i++) {
          const m = isTruck ? truck(PALETTE[Math.floor(rnd() * PALETTE.length)]) : car(PALETTE[Math.floor(rnd() * PALETTE.length)]);
          const x = from + ((i + rnd() * 0.4 + (dir < 0 ? 0.5 : 0)) * span) / n;
          add(m, x, dir * (W / 4 - 0.1), dir, isTruck ? 9 : 13);
        }
      }
    }
    this.update(0);
  }

  update(dt) {
    if (!this.kind) return;
    const { from, to, surfaceAt } = this.opts;
    const span = to - from;
    for (const it of this.items) {
      it.x += it.dir * it.speed * this.speedK * dt;
      if (this.kind === 'rail') {
        if (it.x > to + 6) it.x -= span + this.trainLen;
      } else if (it.dir > 0 && it.x > to) it.x -= span;
      else if (it.dir < 0 && it.x < from) it.x += span;
      const y = surfaceAt(it.x);
      const slope = (surfaceAt(it.x + 1.2) - surfaceAt(it.x - 1.2)) / 2.4;
      it.mesh.position.set(it.x, y + (this.kind === 'ped' ? 0.2 : 0), it.z);
      it.mesh.rotation.z = it.dir > 0 ? Math.atan(slope) : -Math.atan(slope);
      it.mesh.visible = it.x > from - 1 && it.x < to + 1;
    }
  }
}
