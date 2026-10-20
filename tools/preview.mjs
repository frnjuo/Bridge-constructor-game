// Быстрые превью-кадры для проверки визуальных правок.
//   node tools/preview.mjs --out <папка> [--w 1600 --h 900] [--noui] спец1 спец2 ...
// Спецификации кадров:
//   menu                      — главное меню
//   locations:<loc>           — экран выбора локации
//   library:<bridge>[:forces] — библиотека мостов (с флагом forces — схема усилий)
//   theory:<chapter>          — теория
//   settings                  — настройки поверх экрана локаций
//   build:<loc>[:<bridge>[:<state>[:<load>]]] — конструктор; state: setup | calc | result | stress
//      примеры: build:gorge  build:gorge:beam:result:trucks  build:gorge:arch:stress
// Требуется собранная игра (npm run build).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launch } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const opt = (k, d) => {
  const i = argv.indexOf(`--${k}`);
  if (i < 0) return d;
  const v = argv[i + 1];
  argv.splice(i, 2);
  return v;
};
const flag = (k) => {
  const i = argv.indexOf(`--${k}`);
  if (i < 0) return false;
  argv.splice(i, 1);
  return true;
};
const out = path.resolve(opt('out', path.join(root, 'media/preview')));
const W = +opt('w', 1600);
const H = +opt('h', 900);
const noui = flag('noui');
const specs = argv.length ? argv : ['menu', 'locations:gorge', 'library:suspension', 'build:gorge:arch:result:trucks'];
fs.mkdirSync(out, { recursive: true });

const browser = await launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
await page.goto(pathToFileURL(path.join(root, 'index.html')).href + '?capture&preset');
await page.waitForFunction(() => window.MOSTOSTROY?.ready, null, { timeout: 120000 });
if (noui) await page.addStyleTag({ content: '#ui,#fade{display:none!important}' });

const adv = (sec) =>
  page.evaluate(async (sec) => {
    const n = Math.max(1, Math.round(sec * 30));
    for (let i = 0; i < n; i++) await window.MOSTOSTROY.step(1 / 30, i === n - 1);
  }, sec);
// вызов API игры без ожидания промисов (время идёт только через adv)
const run = (code) => page.evaluate(`(() => { const a = window.MOSTOSTROY.app; ${code} })(); void 0;`);

for (const spec of specs) {
  const [kind, a1, a2, a3, a4] = spec.split(':');
  const t0 = Date.now();
  // предыдущий кадр мог оставить незавершённый расчёт (спецификация calc) — дожидаемся его
  for (let i = 0; i < 20 && (await page.evaluate(() => window.MOSTOSTROY.app.isBusy())); i++) await adv(1);
  if (kind === 'menu') {
    run(`a.go('menu', { force: true });`);
    await adv(3);
  } else if (kind === 'locations') {
    run(`a.state.locId = '${a1 || 'gorge'}'; a.go('locations', { force: true });`);
    await adv(3);
  } else if (kind === 'library') {
    run(`a.go('library', { force: true }); a.selectLibBridge('${a1 || 'suspension'}'); if (${a2 === 'forces'} !== a.state.libForces) a.toggleForces();`);
    await adv(3);
  } else if (kind === 'theory') {
    run(`a.go('theory', { chapter: '${a1 || 'forces'}', force: true });`);
    await adv(1.5);
  } else if (kind === 'settings') {
    run(`a.go('locations', { force: true }); document.querySelector('#settings')?.classList.add('show');`);
    await adv(2.5);
  } else if (kind === 'build') {
    run(`a.state.locId = '${a1 || 'gorge'}'; a.state.bridgeId = null; a.go('build', { force: true });`);
    await adv(2.5);
    if (a2) {
      run(`a.chooseBridge('${a2}'); ${a4 ? `a.chooseLoad('${a4}');` : ''}`);
      await adv(2.2);
      if (a3 === 'calc') {
        run(`a.runCalc();`);
        await adv(3.5);
      } else if (a3 === 'result' || a3 === 'stress') {
        run(`a.runCalc();`);
        await adv(10.5);
        if (a3 === 'stress') {
          run(`a.toggleStress();`);
          await adv(1.2);
        }
      }
    }
  } else {
    console.log('неизвестная спецификация', spec);
    continue;
  }
  const file = path.join(out, spec.replace(/[^a-z0-9]+/gi, '_') + '.png');
  await page.screenshot({ path: file });
  console.log(`✓ ${file} (${((Date.now() - t0) / 1000).toFixed(1)} с)`);
}
await browser.close();
if (errors.length) {
  console.log('Ошибки на странице:\n' + [...new Set(errors)].join('\n'));
  process.exitCode = 1;
}
