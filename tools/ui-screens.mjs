// Экраны интерфейса без 3D-сцены → векторные PDF 1600×900 (по одному на экран) для макета design/*.ai.
// node tools/ui-screens.mjs [папка] [--theme design/theme-v5.css] [--only <имя>]
import { pathToFileURL } from 'node:url';
import { resolve, join } from 'node:path';
import { tmpdir } from 'node:os';
import { mkdirSync } from 'node:fs';
import { launch } from './browser.mjs';

const args = process.argv.slice(2);
const OUT = resolve(args[0] && !args[0].startsWith('--') ? args[0] : join(tmpdir(), 'mostostroy-ui-screens'));
const opt = (k, d) => { const i = args.indexOf(k); return i > 0 ? args[i + 1] : d; };
const THEME = opt('--theme', ''); // тема 5.0 уже в styles/main.css; --theme <файл> — примерить другую
const ONLY = opt('--only', '');
mkdirSync(OUT, { recursive: true });

// «чистый» интерфейс: без 3D, подписей к модели, титров ролика и анимаций; на месте сцены — нейтральный фон и метка
const CLEAN = `
  #scene, #caption, #titlecard, .vignette, .explode-labels, .place-hint { display: none !important; }
  html, body { background: var(--bg) !important; }
  #scr-menu .scrim { background: none !important; }
  .dim > span { background: var(--bg) !important; } /* полоса-градиент с прозрачностью печатается в PDF тёмной */
  *, *::before, *::after { transition: none !important; animation: none !important; }
  #ui-viewport-mark { position: fixed; left: 50%; top: 50%; transform: translate(-50%, -50%); z-index: 0; pointer-events: none;
    font: 500 11px/1 'Fira Mono', monospace; letter-spacing: .14em; text-transform: uppercase; color: rgba(20, 32, 52, .32); }`;

const SCREENS = [
  ['01-menu', 'Главное меню · наведение на пункт'],
  ['02-cases', 'Кейсы'],
  ['03-catalog-pick', 'Каталог мостов · выбор типа для кейса'],
  ['04-notice', 'Уведомление «Этот мост не подойдёт»'],
  ['05-build-setup', 'Конструктор · этап выбора'],
  ['06-result-fail', 'Результат · отказ'],
  ['07-result-ok', 'Результат · надёжно'],
  ['08-analysis', 'Разбор кейса'],
  ['09-theory', 'Теория · глава «Мосты Москвы»'],
  ['10-settings', 'Настройки'],
];

const b = await launch();
const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto(pathToFileURL(resolve('index.html')).href + '?capture&preset');
await p.waitForFunction(() => window.MOSTOSTROY?.ready, null, { timeout: 120000 });
await p.emulateMedia({ media: 'screen' });
const step = (s) => p.evaluate(async (n) => { for (let k = 0; k < n; k++) await window.MOSTOSTROY.step(1 / 30, k === n - 1); }, Math.round(s * 30));
const run = (code) => p.evaluate(`(() => { const a = window.MOSTOSTROY.app; ${code} })(); void 0;`);
const click = (sel) => p.evaluate((s) => document.querySelector(s).click(), sel);
if (THEME) await p.addStyleTag({ path: resolve(THEME) });

async function print(name) {
  if (ONLY && !name.includes(ONLY)) return;
  const s = await p.addStyleTag({ content: CLEAN });
  await p.evaluate(() => { const m = document.createElement('div'); m.id = 'ui-viewport-mark'; m.textContent = 'Область 3D-сцены'; document.body.appendChild(m); });
  await p.pdf({ path: `${OUT}/${name}.pdf`, width: '1600px', height: '900px', printBackground: true, pageRanges: '1', margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  await p.evaluate((el) => { el.remove(); document.getElementById('ui-viewport-mark').remove(); }, s);
  console.log('✓', name);
}

await step(3);
await p.evaluate(() => document.querySelectorAll('.menu-item')[1].classList.add('is-hover')); await step(0.5);
await print('01-menu');
await p.evaluate(() => document.querySelectorAll('.menu-item').forEach((e) => e.classList.remove('is-hover')));
await run(`a.state.locId = 'krymsky'; a.go('locations');`); await step(2.5);
await print('02-cases');
await click('[data-act="pick-start"]'); await step(2.5);
await run(`a.selectLibBridge('beam');`); await step(2);
await print('03-catalog-pick');
await click('[data-act="pick"]'); await step(1);
await print('04-notice');
await click('[data-act="notice-go"]'); await step(3);
await print('05-build-setup');
await run(`a.runCalc();`); await step(11);
await print('06-result-fail');
await run(`a.backToSetup(); a.chooseBridge('suspension');`); await step(2.5);
await run(`a.runCalc();`); await step(11);
await print('07-result-ok');
await run(`a.openAnalysis();`); await step(1);
await print('08-analysis');
await run(`a.go('theory', { chapter: 'moscow' });`); await step(1.5);
await print('09-theory');
await run(`a.go('locations'); a.openSettings();`); await step(2);
await print('10-settings');
await b.close();
