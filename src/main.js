// Точка входа: 3D-движок, интерфейс, игровой цикл, режим презентации и покадровой записи.
//   index.html            — игра
//   index.html?demo       — автоматическая презентация (сценарий видеоролика)
//   index.html?capture    — покадровое управление временем (для записи видео инструментом tools/video.mjs)
import { Engine } from './world/engine.js';
import { createApp } from './ui/app.js';
import { tick, clock } from './core/clock.js';
import { runDemo } from './demo/director.js';

import { locationById } from './data/locations.js';

const params = new URLSearchParams(location.search);
const demo = params.has('demo');
const capture = params.has('capture');

const engine = new Engine(document.getElementById('scene'));
const app = createApp(engine, { demo: demo || params.has('preset') });
let director = null;

function frame(dt) {
  tick(dt);
  app.update(dt, clock.now);
  engine.step(dt, clock.now);
}

// Покадровый режим: CSS-анимации и переходы ставятся на паузу и продвигаются вручную,
// чтобы интерфейс в видео двигался синхронно с виртуальным временем.
function advanceCss(dtMs) {
  for (const a of document.getAnimations()) {
    if (!a.__cap) {
      a.__cap = true;
      a.pause();
      a.currentTime = 0;
      continue;
    }
    const end = a.effect?.getComputedTiming().endTime ?? Infinity;
    const t = (a.currentTime || 0) + dtMs;
    if (Number.isFinite(end) && t >= end) a.finish();
    else a.currentTime = t;
  }
}

async function captureStep(dt, render = true) {
  tick(dt);
  await new Promise((r) => setTimeout(r, 0));
  await new Promise((r) => setTimeout(r, 0));
  advanceCss(dt * 1000);
  app.update(dt, clock.now);
  engine.step(dt, clock.now, render);
  return { t: clock.now, done: director ? director.done : true };
}

window.MOSTOSTROY = { app, engine, clock, step: captureStep, get director() { return director; } };

async function boot() {
  try {
    await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]);
  } catch {
    /* шрифты не критичны */
  }
  if (demo) director = runDemo(app, engine, { capture });
  else {
    const start = params.get('screen');
    const loc = params.get('loc');
    if (loc && locationById(loc)) app.state.locId = loc; // неизвестный кейс — остаётся кейс по умолчанию
    app.go(start || 'menu');
  }
  window.MOSTOSTROY.ready = true;
  if (!capture) {
    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      frame(dt);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
}

boot();
