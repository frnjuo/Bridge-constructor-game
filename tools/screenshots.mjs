// Скриншоты интерфейса игры (1920×1080) → media/screenshots.
// Время в игре управляется покадрово (режим ?capture), поэтому кадры воспроизводимы.
// Запуск: npm run build && node tools/screenshots.mjs [фильтр]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launch } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'media/screenshots');
fs.mkdirSync(out, { recursive: true });
const only = process.argv[2];

const browser = await launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

async function boot() {
  await page.goto(pathToFileURL(path.join(root, 'index.html')).href + '?capture&preset');
  await page.waitForFunction(() => window.MOSTOSTROY?.ready, null, { timeout: 120000 });
}
// продвинуть игровое время на sec секунд (рендер только последнего кадра)
async function adv(sec, fps = 30) {
  await page.evaluate(
    async ({ sec, fps }) => {
      const n = Math.max(1, Math.round(sec * fps));
      for (let i = 0; i < n; i++) await window.MOSTOSTROY.step(1 / fps, i === n - 1);
    },
    { sec, fps }
  );
}
// вызовы API игры не ждут промисов: время в режиме capture идёт только через adv()
const app = (fn) => page.evaluate(`(${fn.toString()})(); void 0;`);
async function shot(name) {
  if (only && !name.includes(only)) return;
  await adv(1 / 30);
  await page.screenshot({ path: path.join(out, `${name}.png`) });
  console.log('✓', name);
}

await boot();
await app(() => window.MOSTOSTROY.app.go('menu'));
await adv(4);
await shot('01-main-menu');

await app(() => window.MOSTOSTROY.app.go('locations'));
await adv(2.5);
await shot('02-locations-gorge');
await app(() => window.MOSTOSTROY.app.selectLocation('strait'));
await adv(2.5);
await shot('03-locations-strait');
await app(() => window.MOSTOSTROY.app.selectLocation('canal'));
await adv(2.5);
await shot('04-locations-canal');

await app(() => window.MOSTOSTROY.app.go('library'));
await adv(2.5);
await shot('05-library-suspension');
await app(() => { const a = window.MOSTOSTROY.app; a.selectLibBridge('truss'); a.toggleForces(); });
await adv(2.5);
await shot('06-library-truss-forces');
await app(() => window.MOSTOSTROY.app.toggleForces());

await app(() => window.MOSTOSTROY.app.go('theory', { chapter: 'forces' }));
await adv(1.5);
await app(() => { window.MOSTOSTROY.app.answerQuiz(1); document.querySelector('#th-article').scrollTop = 0; });
await adv(0.6);
await shot('07-theory-forces');

await app(() => { const a = window.MOSTOSTROY.app; a.state.locId = 'gorge'; a.go('build'); });
await adv(2.5);
await shot('08-build-empty');
await app(() => { const a = window.MOSTOSTROY.app; a.chooseBridge('beam'); a.chooseLoad('trucks'); a.setIntensity('high'); });
await adv(2.5);
await shot('09-build-beam-setup');
await app(() => { window.MOSTOSTROY.app.runCalc(); });
await adv(2.0);
await shot('10-calculation-scan');
await adv(3.6);
await shot('11-calculation-load-test');
await adv(4.5);
await shot('12-result-fail-red-glow');

await app(() => { const a = window.MOSTOSTROY.app; a.backToSetup(); });
await adv(1.0);
await app(() => window.MOSTOSTROY.app.chooseBridge('arch'));
await adv(2.0);
await app(() => window.MOSTOSTROY.app.runCalc());
await adv(10.2);
await shot('13-result-success-green');
await app(() => window.MOSTOSTROY.app.toggleStress());
await adv(1.5);
await shot('14-stress-map');

await app(() => { const a = window.MOSTOSTROY.app; a.state.locId = 'valley'; a.state.bridgeId = null; a.go('build', { force: true }); });
await adv(2.5);
await app(() => { const a = window.MOSTOSTROY.app; a.chooseBridge('truss'); a.chooseLoad('rail'); });
await adv(2.2);
await app(() => window.MOSTOSTROY.app.runCalc());
await adv(11);
await shot('15-valley-railway-truss');

await app(() => { const a = window.MOSTOSTROY.app; a.state.locId = 'lake'; a.state.bridgeId = null; a.go('build', { force: true }); });
await adv(2.5);
await app(() => { const a = window.MOSTOSTROY.app; a.chooseBridge('pontoon'); a.chooseLoad('cars'); });
await adv(2.2);
await shot('16-lake-pontoon');

await app(() => { window.MOSTOSTROY.app.go('locations'); window.MOSTOSTROY.app.openSettings(); });
await adv(2.5);
await shot('17-settings');

// новые типы: разводной (крылья разведены), арка с затяжкой со схемой усилий, разводной мост в канале
await app(() => { document.querySelector('[data-act="settings-close"]').click(); const a = window.MOSTOSTROY.app; a.go('library'); a.selectLibBridge('bascule'); });
await adv(3);
await shot('18-library-bascule');
await app(() => { const a = window.MOSTOSTROY.app; a.selectLibBridge('tiedarch'); a.toggleForces(); });
await adv(2.5);
await shot('19-library-tiedarch-forces');
await app(() => window.MOSTOSTROY.app.toggleForces());
await app(() => { const a = window.MOSTOSTROY.app; a.state.locId = 'canal'; a.state.bridgeId = null; a.go('build', { force: true }); });
await adv(2.5);
await app(() => { const a = window.MOSTOSTROY.app; a.chooseBridge('bascule'); a.chooseLoad('cars'); a.setIntensity('mid'); });
await adv(2.2);
await app(() => window.MOSTOSTROY.app.runCalc());
await adv(11);
await shot('20-canal-bascule-success');

await browser.close();
if (errors.length) {
  console.log('Ошибки на странице:\n' + [...new Set(errors)].join('\n'));
  process.exitCode = 1;
}
