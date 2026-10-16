// Анимированная вода: волны, течение, пена на порогах, отражение неба и солнечный блик.
import * as THREE from 'three';

const vertexShader = /* glsl */ `
uniform float uTime, uWaveAmp;
varying vec3 vWorld;
#include <fog_pars_vertex>
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  float t = uTime;
  wp.y += uWaveAmp * (sin(wp.x * 0.08 + t * 1.1) * 0.5 + sin(wp.z * 0.11 - t * 0.9) * 0.5 + sin((wp.x + wp.z) * 0.21 + t * 1.7) * 0.25);
  vWorld = wp.xyz;
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;

const fragmentShader = /* glsl */ `
uniform float uTime, uFlowSpeed, uFoam, uNormalStr, uScale;
uniform vec2 uFlowDir;
uniform vec3 uDeep, uShallow, uHorizon, uZenith, uSunDir, uSunColor;
varying vec3 vWorld;
#include <fog_pars_fragment>
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float wh(vec2 p, vec2 fl){
  p *= uScale;
  return vnoise((p - fl) * 0.35) * 0.5 + vnoise((p - fl * 1.3) * 0.9 + 3.1) * 0.3 + vnoise((p + fl * 0.4) * 2.3 + 7.7) * 0.2
       + sin(dot(p, vec2(0.3, 0.1)) + uTime * 1.2) * 0.12;
}
void main(){
  vec2 p = vWorld.xz;
  vec2 fl = uFlowDir * uFlowSpeed * uTime;
  float e = 0.2;
  float h0 = wh(p, fl);
  float hx = wh(p + vec2(e, 0.0), fl);
  float hz = wh(p + vec2(0.0, e), fl);
  vec3 n = normalize(vec3((h0 - hx) / e * uNormalStr, 1.0, (h0 - hz) / e * uNormalStr));
  vec3 V = normalize(cameraPosition - vWorld);
  float ndv = max(dot(n, V), 0.0);
  float fres = 0.03 + 0.97 * pow(1.0 - ndv, 5.0);
  vec3 R = reflect(-V, n);
  vec3 sky = mix(uHorizon, uZenith, clamp(R.y * 1.6, 0.0, 1.0));
  vec3 body = mix(uDeep, uShallow, clamp(0.3 + 0.5 * h0, 0.0, 1.0));
  vec3 col = mix(body, sky, fres);
  float spec = pow(max(dot(R, uSunDir), 0.0), 220.0);
  col += uSunColor * spec * 6.0;
  vec2 fp = (p - fl * 1.4) * vec2(0.55, 0.12);
  if (abs(uFlowDir.x) > 0.5) fp = (p - fl * 1.4) * vec2(0.12, 0.55);
  float foamN = vnoise(fp * 2.0) * 0.6 + vnoise(p * 1.7 - fl * 2.2) * 0.4;
  float foam = smoothstep(0.52, 0.78, foamN) * uFoam;
  col = mix(col, vec3(0.92, 0.95, 0.97), foam * 0.85);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;

export function createWater({ size = 4000, y = 0, segments = 160, deep, shallow, horizon, zenith, sunDir, sunColor, flowDir = [0, 1], flowSpeed = 0.5, foam = 0, waveAmp = 0.15, normalStr = 0.6, scale = 1 }) {
  const geo = new THREE.PlaneGeometry(size, size, segments, segments);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    fog: true,
    uniforms: THREE.UniformsUtils.merge([
      THREE.UniformsLib.fog,
      {
        uTime: { value: 0 },
        uWaveAmp: { value: waveAmp },
        uFlowSpeed: { value: flowSpeed },
        uFoam: { value: foam },
        uNormalStr: { value: normalStr },
        uScale: { value: scale },
        uFlowDir: { value: new THREE.Vector2(...flowDir) },
        uDeep: { value: new THREE.Color(deep) },
        uShallow: { value: new THREE.Color(shallow) },
        uHorizon: { value: new THREE.Color(horizon) },
        uZenith: { value: new THREE.Color(zenith) },
        uSunDir: { value: sunDir.clone() },
        uSunColor: { value: new THREE.Color(sunColor) },
      },
    ]),
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = y;
  mesh.receiveShadow = false;
  mesh.userData.update = (t) => {
    mat.uniforms.uTime.value = t;
  };
  return mesh;
}
