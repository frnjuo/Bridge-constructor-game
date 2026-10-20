// Материалы моста с общей шейдерной надстройкой:
//  • прогиб пролёта (вершины смещаются в мировых координатах),
//  • свечение (красное — отказ, зелёное — успех, жёлтое — на пределе),
//  • бегущая полоса сканирования во время расчёта,
//  • карта напряжений и схема усилий (сжатие/растяжение).
import * as THREE from 'three';

export const bridgeUniforms = {
  uTime: { value: 0 },
  uDefAmp: { value: 0 },
  uSpanA: { value: -50 },
  uSpanB: { value: 50 },
  uSpans: { value: 1 },
  uShake: { value: 0 },
  uGlowColor: { value: new THREE.Color(1, 0.1, 0.05) },
  uGlow: { value: 0 },
  uScanX: { value: -1e5 },
  uScanColor: { value: new THREE.Color(0.25, 0.85, 1.0) },
  uScanWidth: { value: 4 },
  uViz: { value: 0 }, // 0 — обычный вид, 1 — карта напряжений, 2 — схема усилий
  uReveal: { value: 1e5 }, // анимация «сборки» моста слева направо
  uInflate: { value: 0.4 }, // толщина светящегося ореола
  uStressScale: { value: 0.6 },
};

// Прогиб, повторённый на CPU (для транспорта на мосту)
export function deflectAt(x) {
  const u = bridgeUniforms;
  const a = u.uSpanA.value;
  const b = u.uSpanB.value;
  const t = (x - a) / (b - a);
  if (t <= 0 || t >= 1) return 0;
  const s = t * u.uSpans.value;
  return u.uDefAmp.value * Math.sin(Math.PI * (s - Math.floor(s)));
}

const VERT_PARS = /* glsl */ `
uniform float uTime, uDefAmp, uSpanA, uSpanB, uSpans, uShake;
varying vec3 vBWorld;
varying float vObjY;
float bSpanT(float x){
  float t = (x - uSpanA) / (uSpanB - uSpanA);
  if (t <= 0.0 || t >= 1.0) return -1.0;
  return fract(t * uSpans);
}
`;

const VERT_PROJECT = /* glsl */ `
vec4 bLocal = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  bLocal = instanceMatrix * bLocal;
#endif
vObjY = transformed.y;
vec4 bWorld = modelMatrix * bLocal;
float bT = bSpanT(bWorld.x);
float bD = bT < 0.0 ? 0.0 : uDefAmp * sin(3.14159265 * bT);
bWorld.y -= bD;
float bShake = uShake * (bT < 0.0 ? 0.15 : 0.4 + 0.6 * sin(3.14159265 * bT));
bWorld.y += sin(uTime * 31.0 + bWorld.x * 0.37) * bShake * 0.12;
bWorld.z += sin(uTime * 23.0 + bWorld.x * 0.21) * bShake * 0.18;
vBWorld = bWorld.xyz;
vec4 mvPosition = viewMatrix * bWorld;
gl_Position = projectionMatrix * mvPosition;
`;

const FRAG_PARS = /* glsl */ `
uniform float uTime, uGlow, uScanX, uScanWidth, uViz, uStressScale, uSpanA, uSpanB, uSpans, uReveal;
uniform vec3 uGlowColor, uScanColor;
uniform float uStressBase, uStressPeak, uRole, uHalfH;
varying vec3 vBWorld;
varying float vObjY;
vec3 bStressRamp(float s){
  s = clamp(s, 0.0, 1.0);
  vec3 c0 = vec3(0.10, 0.35, 0.95);
  vec3 c1 = vec3(0.10, 0.85, 0.45);
  vec3 c2 = vec3(1.00, 0.85, 0.10);
  vec3 c3 = vec3(1.00, 0.18, 0.08);
  if (s < 0.33) return mix(c0, c1, s / 0.33);
  if (s < 0.66) return mix(c1, c2, (s - 0.33) / 0.33);
  return mix(c2, c3, (s - 0.66) / 0.34);
}
float bSpanTF(float x){
  float t = (x - uSpanA) / (uSpanB - uSpanA);
  if (t <= 0.0 || t >= 1.0) return -1.0;
  return fract(t * uSpans);
}
`;

const FRAG_COLOR = /* glsl */ `
#include <color_fragment>
vec3 bVizColor = vec3(0.0);
if (uViz > 0.5 && uViz < 1.5) {
  float t = bSpanTF(vBWorld.x);
  float shape = t < 0.0 ? 0.0 : 4.0 * t * (1.0 - t);
  float s = (t < 0.0 ? uStressBase * 0.7 : mix(uStressBase, uStressPeak, shape)) * uStressScale;
  bVizColor = bStressRamp(s);
  diffuseColor.rgb = bVizColor;
} else if (uViz > 1.5) {
  vec3 cC = vec3(0.16, 0.45, 1.0);
  vec3 cT = vec3(1.0, 0.28, 0.16);
  vec3 cN = vec3(0.55, 0.6, 0.66);
  if (uRole > 1.5) {
    float k = clamp(vObjY / max(uHalfH, 0.001), -1.0, 1.0);
    bVizColor = k > 0.0 ? mix(cN, cC, k) : mix(cN, cT, -k);
  } else if (uRole > 0.5) bVizColor = cT;
  else if (uRole < -0.5) bVizColor = cC;
  else bVizColor = cN;
  diffuseColor.rgb = bVizColor;
}
`;

const FRAG_EMISSIVE = /* glsl */ `
#include <emissivemap_fragment>
{
  vec3 bV = normalize(vViewPosition);
  float bRim = pow(1.0 - clamp(abs(dot(bV, normal)), 0.0, 1.0), 2.0);
  totalEmissiveRadiance += uGlowColor * uGlow * (0.6 + 2.4 * bRim);
  float bScan = smoothstep(uScanWidth, 0.0, abs(vBWorld.x - uScanX));
  totalEmissiveRadiance += uScanColor * bScan * 2.2;
  if (uViz > 0.5) totalEmissiveRadiance += bVizColor * 0.45;
  totalEmissiveRadiance += uScanColor * smoothstep(3.0, 0.0, uReveal - vBWorld.x) * 3.0;
}
`;

const ROLE = { c: -1, t: 1, b: 2, n: 0 };

// Светящийся ореол вокруг моста (аддитивная «раздутая» оболочка) — хорошо читается и без bloom.
export const haloMaterial = new THREE.ShaderMaterial({
  uniforms: bridgeUniforms,
  transparent: true,
  depthWrite: false,
  blending: THREE.NormalBlending,
  vertexShader: /* glsl */ `
    uniform float uTime, uDefAmp, uSpanA, uSpanB, uSpans, uShake, uInflate;
    varying vec3 vN;
    varying vec3 vW;
    float bSpanT(float x){
      float t = (x - uSpanA) / (uSpanB - uSpanA);
      if (t <= 0.0 || t >= 1.0) return -1.0;
      return fract(t * uSpans);
    }
    void main(){
      vec4 w = modelMatrix * vec4(position, 1.0);
      vec3 n = normalize(mat3(modelMatrix) * normal);
      w.xyz += n * uInflate;
      float t = bSpanT(w.x);
      float d = t < 0.0 ? 0.0 : uDefAmp * sin(3.14159265 * t);
      w.y -= d;
      float sh = uShake * (t < 0.0 ? 0.15 : 0.4 + 0.6 * sin(3.14159265 * t));
      w.y += sin(uTime * 31.0 + w.x * 0.37) * sh * 0.12;
      w.z += sin(uTime * 23.0 + w.x * 0.21) * sh * 0.18;
      vW = w.xyz;
      vN = n;
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,
  fragmentShader: /* glsl */ `
    uniform vec3 uGlowColor;
    uniform float uGlow, uReveal;
    varying vec3 vN;
    varying vec3 vW;
    void main(){
      if (vW.x > uReveal) discard;
      vec3 V = normalize(cameraPosition - vW);
      float rim = 1.0 - abs(dot(V, normalize(vN)));
      float a = clamp((pow(rim, 1.6) * 0.85 + 0.12) * uGlow * 0.42, 0.0, 0.8);
      gl_FragColor = vec4(uGlowColor * (0.9 + uGlow * 0.6), a);
    }`,
});

// Материал глубины для теней моста: те же прогиб, дрожание и «сборка» (uReveal), что у видимой модели, —
// иначе ещё не появившиеся части отбрасывают тень, а провисший пролёт — тень прямого
export const bridgeDepthMaterial = (() => {
  const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  m.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, bridgeUniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\n' + VERT_PARS)
      .replace('#include <project_vertex>', VERT_PROJECT);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uReveal;\nvarying vec3 vBWorld;')
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vBWorld.x > uReveal) discard;');
  };
  m.customProgramCacheKey = () => 'bridge-depth-v1';
  return m;
})();

/**
 * opts: color, metalness, roughness, map, role ('c'|'t'|'b'|'n'), sb, sp (напряжение у опор и в середине пролёта), halfH
 */
export function bridgeMaterial(opts = {}) {
  const m = new THREE.MeshStandardMaterial({
    color: opts.color ?? 0xcccccc,
    metalness: opts.metalness ?? 0.2,
    roughness: opts.roughness ?? 0.6,
    map: opts.map || null,
    side: opts.side ?? THREE.FrontSide,
  });
  m.userData.bridge = true;
  const local = {
    uStressBase: { value: opts.sb ?? 0.3 },
    uStressPeak: { value: opts.sp ?? 0.6 },
    uRole: { value: ROLE[opts.role ?? 'n'] },
    uHalfH: { value: opts.halfH ?? 1 },
  };
  m.userData.local = local;
  m.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, bridgeUniforms, local);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\n' + VERT_PARS)
      .replace('#include <project_vertex>', VERT_PROJECT);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\n' + FRAG_PARS)
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vBWorld.x > uReveal) discard;')
      .replace('#include <color_fragment>', FRAG_COLOR)
      .replace('#include <emissivemap_fragment>', FRAG_EMISSIVE);
  };
  m.customProgramCacheKey = () => 'bridge-v1';
  return m;
}
