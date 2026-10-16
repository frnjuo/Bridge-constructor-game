// Запись презентационного видеоролика с геймплеем (сценарий src/demo/director.js).
// Время в игре управляется покадрово, поэтому ролик идеально плавный независимо от скорости рендера.
// Несколько экземпляров браузера параллельно рендерят свои отрезки, ffmpeg склеивает их и добавляет звук.
//
// Запуск: npm run build && node tools/video.mjs [--fps 25] [--workers 3] [--width 1920] [--height 1080]
import fs from 'node:fs';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launch } from './browser.mjs';
import { writeSoundtrack } from './soundtrack.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k, d) => {
  const i = process.argv.indexOf(`--${k}`);
  return i > 0 ? process.argv[i + 1] : d;
};
const FPS = +arg('fps', 25);
const WORKERS = +arg('workers', 3);
const WIDTH = +arg('width', 1920);
const HEIGHT = +arg('height', 1080);
const OUT = path.resolve(root, arg('out', 'media/video/mostostroy-presentation.mp4'));
const tmp = path.join(root, 'media/video/.tmp');
fs.mkdirSync(tmp, { recursive: true });
const url = pathToFileURL(path.join(root, 'index.html')).href + '?demo&capture';

async function openPage() {
  const browser = await launch();
  const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => console.error('[page]', e.message));
  await page.goto(url);
  await page.waitForFunction(() => window.MOSTOSTROY?.ready, null, { timeout: 120000 });
  return { browser, page };
}

// быстрый прогон без рендера: длина ролика и события для звука
async function dryRun() {
  const { browser, page } = await openPage();
  const res = await page.evaluate(async (fps) => {
    const M = window.MOSTOSTROY;
    let frames = 0;
    while (!M.director.done && frames < fps * 400) {
      await M.step(1 / fps, false);
      frames++;
    }
    return { frames, events: M.director.events, error: M.director.error };
  }, FPS);
  await browser.close();
  return res;
}

async function renderChunk(id, from, to) {
  const { browser, page } = await openPage();
  await page.evaluate(
    async ({ from, fps }) => {
      for (let i = 0; i < from; i++) await window.MOSTOSTROY.step(1 / fps, false);
    },
    { from, fps: FPS }
  );
  const file = path.join(tmp, `seg-${String(id).padStart(2, '0')}.mp4`);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-r', String(FPS), file], {
    stdio: ['pipe', 'inherit', 'inherit'],
  });
  const t0 = Date.now();
  for (let f = from; f < to; f++) {
    await page.evaluate((fps) => window.MOSTOSTROY.step(1 / fps, true), FPS);
    const jpg = await page.screenshot({ type: 'jpeg', quality: 95 });
    if (!ff.stdin.write(jpg)) await new Promise((r) => ff.stdin.once('drain', r));
    const done = f - from + 1;
    if (done % 25 === 0 || f === to - 1) {
      const per = (Date.now() - t0) / done;
      const eta = ((to - f - 1) * per) / 60000;
      console.log(`[воркер ${id}] кадр ${done}/${to - from} · ${(per / 1000).toFixed(2)} с/кадр · осталось ≈ ${eta.toFixed(1)} мин`);
    }
  }
  ff.stdin.end();
  await new Promise((r) => ff.on('close', r));
  await browser.close();
  return file;
}

const t0 = Date.now();
console.log(`Сценарий: прогон без рендера (${FPS} к/с)…`);
const { frames, events, error } = await dryRun();
if (error) throw new Error('Ошибка сценария: ' + error);
const duration = frames / FPS;
console.log(`Длительность ролика: ${duration.toFixed(1)} с, кадров: ${frames}, событий: ${events.length}`);
fs.writeFileSync(path.join(tmp, 'events.json'), JSON.stringify({ fps: FPS, frames, events }, null, 2));

const chunk = Math.ceil(frames / WORKERS);
const jobs = [];
for (let w = 0; w < WORKERS; w++) {
  const from = w * chunk;
  const to = Math.min(frames, from + chunk);
  if (from < to) jobs.push(renderChunk(w, from, to));
}
const segs = await Promise.all(jobs);

const list = path.join(tmp, 'list.txt');
fs.writeFileSync(list, segs.map((s) => `file '${s}'`).join('\n'));
const silent = path.join(tmp, 'silent.mp4');
spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', silent], { stdio: 'inherit' });

const wav = path.join(tmp, 'soundtrack.wav');
const sfxEvents = events.map((e) => ({ ...e, t: e.type === 'fail' || e.type === 'success' ? Math.max(0, e.t - 0.5) : e.t }));
writeSoundtrack(wav, duration, sfxEvents);
fs.mkdirSync(path.dirname(OUT), { recursive: true });
// финальное сжатие: ≈40–50 МБ для 2 минут 1080p (ниже лимита GitHub)
spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', silent, '-i', wav, '-c:v', 'libx264', '-preset', 'slow', '-crf', '23', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', OUT], { stdio: 'inherit' });
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`Готово: ${path.relative(root, OUT)} за ${((Date.now() - t0) / 60000).toFixed(1)} мин`);
