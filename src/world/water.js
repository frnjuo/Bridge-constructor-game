// Вода макета: плоская полупрозрачная плита с тонкими анимированными линиями течения.
// Без отражений неба и бликов — как «смоляная» вода на архитектурном макете.
import * as THREE from 'three';

const vertexShader = /* glsl */ `
varying vec3 vWorld;
#include <fog_pars_vertex>
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;

// Линии течения: поперёк русла — «дорожки» шириной uLane, в каждой дорожке — пунктир,
// бегущий вдоль оси Z. Плотность (доля занятых дорожек и длина штрихов) растёт на порогах.
const fragmentShader = /* glsl */ `
uniform float uTime, uFlowSpeed, uDensity, uLane, uOpacity, uLineK;
uniform vec3 uColor, uSheen, uLine;
varying vec3 vWorld;
#include <fog_pars_fragment>
float hash(float n){ return fract(sin(n * 127.1 + 11.3) * 43758.5453); }
float flowLines(vec2 p, float lane, float seed){
  float lx = p.x / lane;
  float id = floor(lx);
  float r1 = hash(id + seed), r2 = hash(id * 1.71 + 3.1 + seed), r3 = hash(id * 2.33 + 7.7 + seed);
  float on = step(r1, uDensity);
  float dx = abs(fract(lx) - 0.5 - (r2 - 0.5) * 0.6) * lane;
  float px = max(fwidth(p.x), 1e-4);
  float pz = fwidth(p.y);
  float w = 0.035 * lane;
  float hw = max(w, px * 0.75);
  float line = (1.0 - smoothstep(hw - px * 0.5, hw + px * 0.5, dx)) * (w / hw);
  float period = lane * (10.0 + 16.0 * r3);
  float speed = uFlowSpeed * (0.7 + 0.6 * r2);
  float ph = fract((p.y - uTime * speed) / period + r1 * 5.0);
  float duty = 0.18 + 0.5 * uDensity;
  float dash = smoothstep(0.0, duty * 0.7, ph) * (1.0 - smoothstep(duty * 0.85, duty, ph));
  // вдали линии мельче пикселя — плавно гасим, чтобы не было муара
  float fade = (1.0 - smoothstep(lane * 0.25, lane * 0.6, px)) * (1.0 - smoothstep(period * 0.04, period * 0.12, pz));
  return line * dash * on * fade;
}
void main(){
  vec3 V = normalize(cameraPosition - vWorld);
  float fres = pow(1.0 - clamp(V.y, 0.0, 1.0), 4.0);
  vec3 col = mix(uColor, uSheen, fres * 0.55);
  float a = flowLines(vWorld.xz, uLane, 0.0) + 0.7 * flowLines(vWorld.xz + vec2(uLane * 0.5, 0.0), uLane * 2.6, 19.0);
  a = clamp(a * uLineK, 0.0, 1.0);
  col = mix(col, uLine, a);
  gl_FragColor = vec4(col, clamp(uOpacity + a * 0.25, 0.0, 1.0));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;

/**
 * Плита воды: верх — прямоугольник (x0..x1, z0..z1) на отметке y, борта — переданная геометрия
 * (вертикальные сечения воды по краю макета).
 */
export function createWater({ x0, x1, z0, z1, y = 0, color = 0x0e2546, sheen = 0x183662, line = 0x8fb2f5, flowSpeed = 0.5, density = 0.2, lane = 2, opacity = 0.82, lineK = 0.55, sides = null }) {
  const group = new THREE.Group();
  const geo = new THREE.PlaneGeometry(x1 - x0, z1 - z0, 1, 1);
  geo.rotateX(-Math.PI / 2);
  geo.translate((x0 + x1) / 2, 0, (z0 + z1) / 2);
  const mat = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    fog: true,
    transparent: true,
    depthWrite: false,
    uniforms: THREE.UniformsUtils.merge([
      THREE.UniformsLib.fog,
      {
        uTime: { value: 0 },
        uFlowSpeed: { value: flowSpeed },
        uDensity: { value: density },
        uLane: { value: lane },
        uOpacity: { value: opacity },
        uLineK: { value: lineK },
        uColor: { value: new THREE.Color(color) },
        uSheen: { value: new THREE.Color(sheen) },
        uLine: { value: new THREE.Color(line) },
      },
    ]),
  });
  const top = new THREE.Mesh(geo, mat);
  top.position.y = y;
  top.renderOrder = 2;
  group.add(top);
  if (sides) {
    const sm = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).lerp(new THREE.Color(sheen), 0.35), transparent: true, opacity: Math.min(1, opacity + 0.06), depthWrite: false, side: THREE.DoubleSide });
    const s = new THREE.Mesh(sides, sm);
    s.renderOrder = 1;
    group.add(s);
  }
  group.userData.update = (t) => {
    mat.uniforms.uTime.value = t;
  };
  return group;
}
