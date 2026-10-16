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
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, quality === 'high' ? 1.5 : 1));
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
    this.userControl = false;
    this.flying = false;
    this.resize();
    window.addEventListener('resize', () => this.resize());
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
    if (Math.abs(this.shift) < 0.5) this.camera.clearViewOffset();
    else this.camera.setViewOffset(w, h, -this.shift, 0, w, h);
    this.camera.updateProjectionMatrix();
  }

  // Сместить центр кадра по горизонтали (пикс.), чтобы объект не прятался за панелями
  setShift(px) {
    this.shiftTarget = px;
  }

  setWorld(world, { pos, target } = {}) {
    this.world = world;
    this.renderPass.scene = world.scene;
    this.renderer.toneMappingExposure = world.exposure ?? 0.6;
    world.applySpan?.();
    this.jumpTo(pos || world.cam.pos, target || world.cam.target);
  }

  jumpTo(pos, target) {
    this.camera.position.copy(pos);
    this.target.copy(target);
    this.controls.target.copy(target);
    this.camera.lookAt(target);
    this.userControl = false;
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
    this.flying = true;
    this.userControl = false;
    return animate(
      duration,
      (k) => {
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
  }

  setInteractive(on) {
    this.controls.enabled = on;
    if (!on) this.userControl = false;
  }

  step(dt, t, render = true) {
    bridgeUniforms.uTime.value = t;
    if (Math.abs(this.shiftTarget - this.shift) > 0.3) {
      this.shift += (this.shiftTarget - this.shift) * Math.min(1, dt * 6);
      this.applyShift();
    }
    if (this.world) this.world.update(dt, t);
    if (this.orbitSpeed && !this.flying && !this.userControl) {
      const off = this.camera.position.clone().sub(this.target);
      off.applyAxisAngle(new THREE.Vector3(0, 1, 0), this.orbitSpeed * dt);
      this.camera.position.copy(this.target).add(off);
      this.camera.lookAt(this.target);
    }
    if (this.controls.enabled && !this.flying) {
      this.controls.update();
      this.target.copy(this.controls.target);
    }
    if (render) this.composer.render(dt);
  }
}
