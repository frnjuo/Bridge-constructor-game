// Процедурные текстуры (canvas) — проект работает без внешних файлов, в т.ч. с file://.
import * as THREE from 'three';
import { mulberry32 } from './noise.js';

function canvasTex(w, h, draw, { repeat = true, srgb = true } = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function speckle(g, w, h, n, colors, seed, size = 2) {
  const rnd = mulberry32(seed);
  for (let i = 0; i < n; i++) {
    g.fillStyle = colors[Math.floor(rnd() * colors.length)];
    g.globalAlpha = 0.05 + rnd() * 0.12;
    g.fillRect(rnd() * w, rnd() * h, size, size);
  }
  g.globalAlpha = 1;
}

const cache = {};

export function roadTexture() {
  return (cache.road ||= canvasTex(512, 256, (g, w, h) => {
    g.fillStyle = '#3a3d42';
    g.fillRect(0, 0, w, h);
    speckle(g, w, h, 9000, ['#22252a', '#55585e', '#2c2f33'], 3);
    g.fillStyle = '#e9e6dc';
    g.fillRect(0, 14, w, 6);
    g.fillRect(0, h - 20, w, 6);
    g.fillStyle = '#f2c94c';
    for (let x = 0; x < w; x += 128) g.fillRect(x + 16, h / 2 - 3, 80, 6);
  }));
}

export function railTexture() {
  return (cache.rail ||= canvasTex(512, 256, (g, w, h) => {
    g.fillStyle = '#6b6258';
    g.fillRect(0, 0, w, h);
    speckle(g, w, h, 16000, ['#4a433b', '#8d8377', '#3b352f', '#a39a8e'], 5, 3);
    for (let x = 6; x < w; x += 32) {
      g.fillStyle = '#4a3a2c';
      g.fillRect(x, 56, 16, 144);
      g.fillStyle = 'rgba(0,0,0,.25)';
      g.fillRect(x + 13, 56, 3, 144);
    }
    g.fillStyle = '#b8bcc2';
    g.fillRect(0, 86, w, 8);
    g.fillRect(0, 162, w, 8);
    g.fillStyle = '#e4e7eb';
    g.fillRect(0, 87, w, 3);
    g.fillRect(0, 163, w, 3);
  }));
}

export function windowsTexture() {
  return (cache.win ||= canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, w, h);
    const rnd = mulberry32(9);
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 4; x++) {
        const lit = rnd() > 0.72;
        g.fillStyle = lit ? '#ffd58a' : '#2d3a48';
        g.fillRect(x * 64 + 18, y * 64 + 14, 28, 38);
        g.fillStyle = 'rgba(255,255,255,.55)';
        g.fillRect(x * 64 + 14, y * 64 + 52, 36, 4);
      }
    }
    g.fillStyle = 'rgba(0,0,0,.08)';
    g.fillRect(0, 0, w, 4);
  }));
}

export function concreteTexture() {
  return (cache.concrete ||= canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#cfcac0';
    g.fillRect(0, 0, w, h);
    speckle(g, w, h, 7000, ['#9d978c', '#e6e1d6', '#b3ada2'], 11, 2);
    g.strokeStyle = 'rgba(0,0,0,.08)';
    for (let y = 0; y < h; y += 64) {
      g.beginPath();
      g.moveTo(0, y + 0.5);
      g.lineTo(w, y + 0.5);
      g.stroke();
    }
  }));
}

export function graniteTexture() {
  return (cache.granite ||= canvasTex(256, 128, (g, w, h) => {
    g.fillStyle = '#8a7f78';
    g.fillRect(0, 0, w, h);
    speckle(g, w, h, 9000, ['#5c534e', '#b5aaa2', '#a0726a', '#3f3936'], 13, 2);
    g.strokeStyle = 'rgba(30,25,22,.45)';
    g.lineWidth = 2;
    for (let y = 0; y <= h; y += 32) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(w, y);
      g.stroke();
      const off = (y / 32) % 2 ? 32 : 0;
      for (let x = off; x < w; x += 64) {
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x, y + 32);
        g.stroke();
      }
    }
  }));
}

export function cloudTexture() {
  return (cache.cloud ||= canvasTex(
    256,
    256,
    (g, w, h) => {
      const rnd = mulberry32(21);
      for (let i = 0; i < 40; i++) {
        const x = w * (0.2 + rnd() * 0.6);
        const y = h * (0.35 + rnd() * 0.3);
        const r = 30 + rnd() * 50;
        const gr = g.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, 'rgba(255,255,255,.35)');
        gr.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gr;
        g.fillRect(0, 0, w, h);
      }
    },
    { repeat: false }
  ));
}

export function gridTexture() {
  return (cache.grid ||= canvasTex(
    512,
    512,
    (g, w, h) => {
      g.fillStyle = '#eef1f5';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(70,90,120,.14)';
      g.lineWidth = 1;
      for (let i = 0; i <= w; i += 32) {
        g.beginPath();
        g.moveTo(i + 0.5, 0);
        g.lineTo(i + 0.5, h);
        g.stroke();
        g.beginPath();
        g.moveTo(0, i + 0.5);
        g.lineTo(w, i + 0.5);
        g.stroke();
      }
      g.strokeStyle = 'rgba(70,90,120,.3)';
      g.lineWidth = 2;
      g.strokeRect(1, 1, w - 2, h - 2);
    },
    {}
  ));
}

// Борта макета: тонкие горизонтальные полосы-слои (умножаются на цвет материала)
export function strataTexture() {
  return (cache.strata ||= canvasTex(8, 128, (g, w, h) => {
    // 5.0: светлые слои — срез плиты белого макета, а не тёмная полоса
    g.fillStyle = '#e4e6e9';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, w, 2);
    g.fillStyle = '#b9bec6';
    g.fillRect(0, 2, w, 2);
    g.fillStyle = '#d3d6db';
    g.fillRect(0, 64, w, 1);
  }));
}

// Подъездная дорога макета: тёмная полоса с тонкими линиями разметки (без шума)
export function laneTexture() {
  return (cache.lane ||= canvasTex(512, 256, (g, w, h) => {
    g.fillStyle = '#2c3038';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#c9ced8';
    g.fillRect(0, 14, w, 4);
    g.fillRect(0, h - 18, w, 4);
    g.fillStyle = '#9aa1ad';
    for (let x = 0; x < w; x += 128) g.fillRect(x + 16, h / 2 - 2, 72, 4);
  }));
}
