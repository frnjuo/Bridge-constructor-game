// «Выставочный зал» библиотеки мостов: модель на чертёжном подиуме.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildBridge } from './bridges.js';
import { bridgeUniforms } from './materials.js';
import { gridTexture } from './textures.js';
import { studioSky, SKY } from './locationScene.js';

const DECK = { beam: 12, truss: 10, frame: 22, arch: 24, tiedarch: 10, cantilever: 12, cable: 14, suspension: 14, bascule: 8, pontoon: 2.4 };
const SPANS = { beam: 2 };
const S = 90;
const W = 9;

// параметры модели на подиуме библиотеки (их же использует экспорт в Blender — tools/blender)
export function showroomCtx(type, color) {
  const D = DECK[type];
  return { S, D, W, spans: SPANS[type] || 1, groundAt: () => 0, waterY: 0.4, bankY: D - 0.8, color, showroom: true };
}

export function createShowroom(renderer) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(SKY.top);
  scene.add(studioSky());
  scene.fog = new THREE.Fog(SKY.horizon, 260, 620);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.35;
  pmrem.dispose();

  const key = new THREE.DirectionalLight(0xfff3e2, 2.6);
  key.position.set(120, 160, 90);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -150, right: 150, top: 150, bottom: -150, near: 10, far: 600 });
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.4;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x6fb6ff, 1.4);
  rim.position.set(-140, 60, -120);
  scene.add(rim);
  scene.add(new THREE.HemisphereLight(0xaed0ff, 0x1a2230, 0.7));

  const grid = gridTexture().clone();
  grid.needsUpdate = true;
  grid.repeat.set(40, 40);
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(1600, 1600),
    new THREE.MeshStandardMaterial({ map: grid, roughness: 0.9, metalness: 0, color: 0xb8c8de })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.6;
  floor.receiveShadow = true;
  scene.add(floor);

  const podMat = new THREE.MeshStandardMaterial({ color: 0x1b2b40, roughness: 0.6, metalness: 0.25 });
  const edgeMat = new THREE.MeshStandardMaterial({ color: 0x2aa1ff, emissive: 0x2aa1ff, emissiveIntensity: 0.7 });
  const waterMat = new THREE.MeshStandardMaterial({ color: 0x061a30, roughness: 0.8, metalness: 0.0 });
  const roadMat = new THREE.MeshStandardMaterial({ color: 0x3a3f46, roughness: 0.9 });
  const water = new THREE.Mesh(new THREE.BoxGeometry(S + 2, 0.6, 70), waterMat);
  water.position.set(0, 0.1, 0);
  scene.add(water);

  const pods = new THREE.Group();
  scene.add(pods);
  const slot = new THREE.Group();
  scene.add(slot);
  let bridge = null;
  let D = 12;

  // подиумы пересоздаются под высоту проезда модели: прежние геометрии освобождаются.
  // Верх подиума на 5 см ниже устоя, дорога начинается там, где кончается настил моста, и чуть уже его —
  // так совпадающие грани не мерцают
  function buildPods(deck, deckEnd) {
    pods.traverse((o) => o.geometry?.dispose());
    pods.clear();
    for (const s of [-1, 1]) {
      const len = 70;
      const top = deck - 0.85;
      const m = new THREE.Mesh(new THREE.BoxGeometry(len, top + 0.6, 70), podMat);
      m.position.set(s * (S / 2 + len / 2), (top - 0.6) / 2, 0);
      m.receiveShadow = m.castShadow = true;
      pods.add(m);
      const edge = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.25, 70), edgeMat);
      edge.position.set(s * (S / 2), top + 0.05, 0);
      pods.add(edge);
      const r0 = deckEnd - 0.05;
      const r1 = S / 2 + len;
      const road = new THREE.Mesh(new THREE.BoxGeometry(r1 - r0, 0.7, W - 0.1), roadMat);
      road.position.set((s * (r0 + r1)) / 2, deck - 0.47, 0);
      road.receiveShadow = true;
      pods.add(road);
    }
  }

  const world = {
    kind: 'showroom',
    scene,
    S,
    W,
    exposure: 0.95,
    get D() {
      return D;
    },
    get bridge() {
      return bridge;
    },
    // камера чуть дальше, чтобы модель целиком помещалась между списком и панелью свойств
    cam: { pos: new THREE.Vector3(103, 56, 127), target: new THREE.Vector3(0, 12, 0) },
    setBridge(type, color) {
      if (bridge) {
        slot.remove(bridge.group);
        bridge.dispose();
      }
      D = DECK[type];
      bridge = buildBridge(type, showroomCtx(type, color));
      buildPods(D, bridge.deckEnd);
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
    update() {},
  };
  return world;
}
