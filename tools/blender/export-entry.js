// Точка входа для экспорта моделей мостов в glTF (собирается esbuild-ом в tools/blender/export-glb.mjs).
// Модели строятся теми же функциями, что и в игре (библиотека мостов, без подиума и окружения),
// затем мелкие элементы объединяются: по одному объекту на материал, подвижные части — отдельными узлами.
import * as THREE from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { buildBridge } from '../../src/world/bridges.js';
import { showroomCtx } from '../../src/world/showroom.js';
import { BRIDGES } from '../../src/data/bridges.js';

const ROLE_NAMES = { '-1': 'Сжатые элементы', 1: 'Растянутые элементы', 2: 'Изгибаемые элементы', 0: 'Связи и детали' };

function materialName(m, mats, b) {
  if (m === mats.road) return 'Покрытие проезжей части';
  if (m === mats.slab) return 'Плита проезжей части';
  if (m === mats.curb) return 'Бордюры';
  if (m === mats.rail) return 'Перила и ограждения';
  if (m === mats.concrete) return 'Бетон опор и устоев';
  const role = m.userData.local?.uRole.value ?? 0;
  if (b.floating && role === -1) return 'Понтоны';
  if (role === 1 && m.metalness >= 0.8) return 'Канаты';
  return ROLE_NAMES[role];
}

// геометрия в системе координат части: только position/normal/uv, без индексов (для объединения)
function prepared(geo, matrix) {
  const g = (geo.index ? geo.toNonIndexed() : geo.clone());
  for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
  if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
  if (!g.attributes.normal) g.computeVertexNormals();
  g.morphAttributes = {};
  g.clearGroups();
  return g.applyMatrix4(matrix);
}

function collapse(res, b, index) {
  const root = res.group;
  root.remove(res.halo);
  root.updateMatrixWorld(true);
  const out = new THREE.Group();
  out.name = `${String(index + 1).padStart(2, '0')} ${b.name}`;
  // части: сам мост и именованные подвижные группы (крылья разводного пролёта)
  const parts = new Map([[root, { node: out, buckets: new Map() }]]);
  root.traverse((o) => {
    if (o !== root && o.userData.part) {
      const node = new THREE.Group();
      node.name = `${b.name} · ${o.name}`;
      o.matrixWorld.decompose(node.position, node.quaternion, node.scale);
      out.add(node);
      parts.set(o, { node, buckets: new Map() });
    }
  });
  root.traverse((o) => {
    if (!o.isMesh) return;
    let p = o.parent;
    while (p !== root && !parts.has(p)) p = p.parent;
    const part = parts.get(p);
    const inv = p === root ? new THREE.Matrix4() : p.matrixWorld.clone().invert();
    const name = materialName(o.material, res.mats, b);
    if (!part.buckets.has(name)) part.buckets.set(name, { src: o.material, geos: [] });
    const bucket = part.buckets.get(name);
    if (o.isInstancedMesh) {
      const mi = new THREE.Matrix4();
      for (let i = 0; i < o.count; i++) {
        o.getMatrixAt(i, mi);
        bucket.geos.push(prepared(o.geometry, inv.clone().multiply(o.matrixWorld).multiply(mi)));
      }
    } else bucket.geos.push(prepared(o.geometry, inv.clone().multiply(o.matrixWorld)));
  });
  const materials = new Map();
  for (const { node, buckets } of parts.values()) {
    for (const [name, { src, geos }] of buckets) {
      const geo = mergeVertices(mergeGeometries(geos, false), 1e-4);
      if (!materials.has(name))
        materials.set(
          name,
          new THREE.MeshStandardMaterial({ name: `${b.name} · ${name}`, color: src.color, metalness: src.metalness, roughness: src.roughness, map: src.map })
        );
      const mesh = new THREE.Mesh(geo, materials.get(name));
      mesh.name = node === out ? `${b.name} · ${name}` : `${node.name} · ${name}`;
      node.add(mesh);
    }
  }
  return out;
}

window.exportBridges = async () => {
  const exporter = new GLTFExporter();
  const files = [];
  for (const [i, b] of BRIDGES.entries()) {
    const ctx = showroomCtx(b.id, b.color);
    const res = buildBridge(b.id, ctx);
    const group = collapse(res, b, i);
    const scene = new THREE.Scene();
    scene.add(group);
    const buf = await exporter.parseAsync(scene, { binary: true, onlyVisible: true });
    let bin = '';
    const bytes = new Uint8Array(buf);
    for (let k = 0; k < bytes.length; k += 0x8000) bin += String.fromCharCode(...bytes.subarray(k, k + 0x8000));
    files.push({
      id: b.id,
      index: i + 1,
      name: b.name,
      full: b.full,
      material: b.material,
      span: b.floating ? 'любой — на спокойной воде' : `${b.maxSpan.toLocaleString('ru-RU')}\u00a0м`,
      deck: ctx.D,
      glb: btoa(bin),
    });
  }
  return files;
};
