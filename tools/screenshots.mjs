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
  await page.screenshot({ path: path.join(out, `${name}.png`), timeout: 180000 });
  console.log('✓', name);
}

await boot();
// кейс: построить тип моста и дождаться результата расчёта
const buildCase = async (caseId, bridgeId, sec = 11) => {
  await app(new Function(`const a = window.MOSTOSTROY.app; a.buildCase('${caseId}', '${bridgeId}');`));
  await adv(3);
  await app(() => window.MOSTOSTROY.app.runCalc());
  await adv(sec);
};
const click = (sel) => page.evaluate((s) => document.querySelector(s).click(), sel);

await app(() => window.MOSTOSTROY.app.go('menu'));
await adv(4);
await shot('01-main-menu');

// кейсы
await app(() => { const a = window.MOSTOSTROY.app; a.state.locId = 'krymsky'; a.go('locations'); });
await adv(2.5);
await shot('02-cases-krymsky');
await app(() => window.MOSTOSTROY.app.selectLocation('zhivopisny'));
await adv(2.5);
await shot('03-cases-zhivopisny');

// каталог: типология по группам, схема усилий, разборка
await app(() => { const a = window.MOSTOSTROY.app; a.state.pickFor = null; a.go('library'); a.selectLibBridge('suspension'); });
await adv(2.5);
await shot('04-catalog-suspension');
await app(() => { const a = window.MOSTOSTROY.app; a.selectLibBridge('truss'); a.toggleForces(); });
await adv(2.5);
await shot('05-catalog-truss-forces');
await app(() => { const a = window.MOSTOSTROY.app; a.toggleForces(); a.selectLibBridge('cable'); });
await adv(2.2);
await app(() => window.MOSTOSTROY.app.toggleExplode());
await adv(1.8);
await shot('06-catalog-explode-cable');
await app(() => window.MOSTOSTROY.app.toggleExplode());
await adv(1.3);

// выбор типа для кейса: неподходящий — уведомление
await app(() => { const a = window.MOSTOSTROY.app; a.state.locId = 'krymsky'; a.go('locations'); });
await adv(2.5);
await click('[data-act="pick-start"]');
await adv(2.5);
await app(() => window.MOSTOSTROY.app.selectLibBridge('beam'));
await adv(2);
await click('[data-act="pick"]');
await adv(0.8);
await shot('07-pick-notice-beam');
await click('[data-act="notice-close"]');
await adv(0.5);

// теория
await app(() => window.MOSTOSTROY.app.go('theory', { chapter: 'moscow' }));
await adv(1.5);
await app(() => { window.MOSTOSTROY.app.answerQuiz(0); document.querySelector('#th-article').scrollTop = 0; });
await adv(0.6);
await shot('08-theory-moscow');

// конструктор: Крымский мост — отказ балки, затем висячий
await app(() => { const a = window.MOSTOSTROY.app; a.state.locId = 'krymsky'; a.state.bridgeId = null; a.go('build', { force: true }); });
await adv(2.5);
await shot('09-build-empty');
await app(() => window.MOSTOSTROY.app.chooseBridge('beam'));
await adv(2.5);
await shot('10-build-beam-warning');
await app(() => window.MOSTOSTROY.app.runCalc());
await adv(5.6);
await shot('11-calculation-load-test');
await adv(4.5);
await shot('12-result-fail-red-glow');
await app(() => { const a = window.MOSTOSTROY.app; a.backToSetup(); a.chooseBridge('suspension'); });
await adv(2.2);
await app(() => window.MOSTOSTROY.app.runCalc());
await adv(10.2);
await shot('13-result-success-krymsky');
await app(() => window.MOSTOSTROY.app.openAnalysis());
await adv(0.8);
await shot('14-case-analysis');
await click('[data-act="analysis-close"]');
await adv(0.4);
await app(() => window.MOSTOSTROY.app.toggleStress());
await adv(1.5);
await shot('15-stress-map');

// остальные кейсы — реальные решения
await buildCase('mck', 'tiedarch');
await shot('16-mck-railway-arch');
await buildCase('luzhniki', 'arch');
await shot('17-luzhniki-metro-arch');
await buildCase('ttk', 'beam');
await shot('18-ttk-beam-estacade');
await buildCase('zhivopisny', 'cable');
await shot('19-zhivopisny-cable');

await app(() => { window.MOSTOSTROY.app.go('locations'); window.MOSTOSTROY.app.openSettings(); });
await adv(2.5);
await shot('20-settings');

await browser.close();
if (errors.length) {
  console.log('Ошибки на странице:\n' + [...new Set(errors)].join('\n'));
  process.exitCode = 1;
}
