// Рендерер, камера, постобработка (bloom для свечения) и переключение 3D-сцен.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { bridgeUniforms } from './materials.js';
import { animate, ease } from '../core/clock.js';

export class Engine {
  constructor(canvas, { quality = 'high' } = {}) {
    this.canvas = canvas;
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }));
    this.quality = quality === 'high' ? 1 : 0;
    r.setPixelRatio(this.pixelRatio());
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 0.6;
    r.outputColorSpace = THREE.SRGBColorSpace;

    this.camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.5, 12000);
    this.camera.position.set(80, 40, 80);
    this.target = new THREE.Vector3();

    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.maxPolarAngle = Math.PI * 0.49;
    this.controls.enabled = false;
    this.controls.addEventListener('start', () => {
      this.userControl = true;
    });
    // инверсия по вертикали (настройка «Управление»): OrbitControls сам её не поддерживает
    const rotateUp = this.controls._rotateUp.bind(this.controls);
    this.controls._rotateUp = (a) => rotateUp(this.invertY ? -a : a);
    this.invertY = false;
    this.autoRotate = true;
    this.shadowSize = 2048;

    const size = new THREE.Vector2();
    r.getDrawingBufferSize(size);
    this.rt = new THREE.WebGLRenderTarget(size.x || 1, size.y || 1, { type: THREE.HalfFloatType, samples: 4 });
    this.composer = new EffectComposer(r, this.rt);
    this.renderPass = new RenderPass(new THREE.Scene(), this.camera);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.6, 0.5, 2.6);
    this.composer.addPass(this.renderPass);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());

    this.world = null;
    this.orbitSpeed = 0;
    this.shift = 0;
    this.shiftTarget = 0;
    this.shiftY = 0;
    this.shiftYTarget = 0;
    this.sway = null;
    this.userControl = false;
    this.flying = false;
    this.flySeq = 0; // номер текущего перелёта: новый перелёт или jumpTo отменяет прежний
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  // качество: 0 — среднее, 1 — высокое, 2 — ультра (сверхвыборка)
  pixelRatio() {
    const dpr = window.devicePixelRatio || 1;
    return [Math.min(dpr, 1.5) * 0.75, Math.min(dpr, 1.5), Math.min(dpr * 1.5, 2)][this.quality];
  }

  // настройки игрока (экран «Настройки» → «Применить»)
  configure({ quality, samples, shadowSize, autoRotate, rotateButton, panButton, sensitivity, invertY }) {
    const M = THREE.MOUSE;
    const c = this.controls;
    c.mouseButtons = { LEFT: null, MIDDLE: M.DOLLY, RIGHT: null };
    c.mouseButtons[rotateButton === 'right' ? 'RIGHT' : 'LEFT'] = M.ROTATE;
    c.mouseButtons[panButton === 'middle' ? 'MIDDLE' : rotateButton === 'right' ? 'LEFT' : 'RIGHT'] = M.PAN;
    c.rotateSpeed = 0.4 + sensitivity;
    c.panSpeed = 0.4 + sensitivity;
    c.zoomSpeed = 0.4 + sensitivity;
    this.invertY = invertY;
    this.autoRotate = autoRotate;
    if (quality !== this.quality) {
      this.quality = quality;
      this.renderer.setPixelRatio(this.pixelRatio());
      this.composer.setPixelRatio(this.renderer.getPixelRatio()); // постобработка хранит своё разрешение
      this.resize();
    }
    for (const rt of [this.composer.renderTarget1, this.composer.renderTarget2])
      if (rt.samples !== samples) {
        rt.samples = samples;
        rt.dispose();
      }
    if (shadowSize !== this.shadowSize) {
      this.shadowSize = shadowSize;
      this.applyShadows();
    }
  }

  applyShadows() {
    this.world?.scene.traverse((o) => {
      if (!o.isLight || !o.castShadow || o.shadow.mapSize.x === this.shadowSize) return;
      o.shadow.mapSize.set(this.shadowSize, this.shadowSize);
      o.shadow.map?.dispose();
      o.shadow.map = null;
    });
  }

  resize() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.composer.setSize(w, h);
    this.camera.aspect = w / h;
    this.applyShift();
  }

  applyShift() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    if (Math.abs(this.shift) < 0.5 && Math.abs(this.shiftY) < 0.5) this.camera.clearViewOffset();
    else this.camera.setViewOffset(w, h, -this.shift, this.shiftY, w, h);
    this.camera.updateProjectionMatrix();
  }

  // Сместить центр кадра (пикс.): по горизонтали — в свободное место между панелями,
  // по вертикали (py > 0 — вверх) — чтобы мост не уходил под нижние панели HUD
  setShift(px, py = 0) {
    this.shiftTarget = px;
    this.shiftYTarget = py;
  }

  // мгновенно применить целевой сдвиг (при смене сцены за затемнением)
  snapShift() {
    this.shift = this.shiftTarget;
    this.shiftY = this.shiftYTarget;
    this.applyShift();
  }

  setWorld(world, { pos, target } = {}) {
    this.world = world;
    this.renderPass.scene = world.scene;
    this.renderer.toneMappingExposure = world.exposure ?? 0.6;
    world.applySpan?.();
    this.applyShadows();
    this.jumpTo(pos || world.cam.pos, target || world.cam.target);
  }

  jumpTo(pos, target) {
    this.flySeq++;
    this.flying = false;
    this.camera.position.copy(pos);
    this.target.copy(target);
    this.controls.target.copy(target);
    this.camera.lookAt(target);
    this.userControl = false;
    if (this.sway) this.sway.base = null;
  }

  flyTo(pos, target, duration = 2, easing = ease.inOut) {
    const p0 = this.camera.position.clone();
    const t0 = this.target.clone();
    const p1 = pos.clone();
    const t1 = target.clone();
    // траектория по дуге вокруг цели: интерполяция сферических координат
    const s0 = new THREE.Spherical().setFromVector3(p0.clone().sub(t0));
    const s1 = new THREE.Spherical().setFromVector3(p1.clone().sub(t1));
    let dTheta = s1.theta - s0.theta;
    if (dTheta > Math.PI) dTheta -= Math.PI * 2;
    if (dTheta < -Math.PI) dTheta += Math.PI * 2;
    const seq = ++this.flySeq;
    this.flying = true;
    this.userControl = false;
    if (this.sway) this.sway.base = null;
    return animate(
      duration,
      (k) => {
        if (seq !== this.flySeq) return; // заменён новым перелётом или сменой сцены
        this.target.lerpVectors(t0, t1, k);
        const s = new THREE.Spherical(
          s0.radius + (s1.radius - s0.radius) * k,
          s0.phi + (s1.phi - s0.phi) * k,
          s0.theta + dTheta * k
        );
        this.camera.position.setFromSpherical(s).add(this.target);
        this.controls.target.copy(this.target);
        this.camera.lookAt(this.target);
        if (k >= 1) this.flying = false;
      },
      easing
    );
  }

  setOrbit(speed) {
    this.orbitSpeed = speed;
    if (speed) this.sway = null;
  }

  // Медленное покачивание камеры вокруг цели (±amp рад, период period с) вместо полного облёта:
  // композиция кадра (например, мост в нижней трети под меню) сохраняется
  setSway(amp, period = 40) {
    this.sway = amp ? { amp, period, t: 0, base: null } : null;
    if (amp) this.orbitSpeed = 0;
  }

  setInteractive(on) {
    this.controls.enabled = on;
    if (!on) this.userControl = false;
  }

  // Пределы ручного осмотра от текущего ракурса: приближение/отдаление в 0,3–2,2 раза,
  // поворот вокруг цели ±arc рад (0 — без ограничения), цель — в пределах radius от исходной
  setLimits({ pos = this.camera.position, target = this.target, arc = 0, radius = Infinity } = {}) {
    const c = this.controls;
    const off = pos.clone().sub(target);
    const d = off.length();
    c.minDistance = d * 0.3;
    c.maxDistance = d * 2.2;
    const theta = Math.atan2(off.x, off.z);
    c.minAzimuthAngle = arc ? theta - arc : -Infinity;
    c.maxAzimuthAngle = arc ? theta + arc : Infinity;
    c.cursor.copy(target);
    c.maxTargetRadius = radius;
  }

  step(dt, t, render = true) {
    bridgeUniforms.uTime.value = t;
    if (Math.abs(this.shiftTarget - this.shift) > 0.3 || Math.abs(this.shiftYTarget - this.shiftY) > 0.3) {
      const k = Math.min(1, dt * 6);
      this.shift += (this.shiftTarget - this.shift) * k;
      this.shiftY += (this.shiftYTarget - this.shiftY) * k;
      this.applyShift();
    }
    if (this.world) this.world.update(dt, t);
    if (this.sway && this.autoRotate && !this.flying && !this.userControl) {
      const s = this.sway;
      if (!s.base) {
        s.base = this.camera.position.clone().sub(this.target);
        s.t = 0;
      }
      s.t += dt;
      const off = s.base.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), s.amp * Math.sin((2 * Math.PI * s.t) / s.period));
      this.camera.position.copy(this.target).add(off);
      this.camera.lookAt(this.target);
    }
    if (this.orbitSpeed && this.autoRotate && !this.flying && !this.userControl) {
      const off = this.camera.position.clone().sub(this.target);
      off.applyAxisAngle(new THREE.Vector3(0, 1, 0), this.orbitSpeed * dt);
      this.camera.position.copy(this.target).add(off);
      this.camera.lookAt(this.target);
    }
    if (this.controls.enabled && !this.flying) {
      this.controls.update();
      this.target.copy(this.controls.target);
      // камера не опускается под рельеф макета
      const h = this.world?.heightAt?.(this.camera.position.x, this.camera.position.z);
      if (h !== undefined && this.camera.position.y < h + 4) {
        this.camera.position.y = h + 4;
        this.camera.lookAt(this.target);
      }
    }
    if (render) this.composer.render(dt);
  }
}
