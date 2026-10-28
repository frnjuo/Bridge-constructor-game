// Экспорт пиктограмм игры: отдельные SVG-файлы (assets/icons), PNG игровых пиктограмм и логотипа
// (assets/icons/png) и обзорный лист (media/icons-sheet.png) в стиле версии 3 «Синька · Штамп».
// Запуск: node tools/icon-sheet.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launch } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { ICONS, isGameIcon, LOGO_MARK } = await import(pathToFileURL(path.join(root, 'src/ui/icons.js')));

const FG = '#EDEDED'; // цвет пиктограмм в экспортируемых файлах
const ON_WINE = '#FFFFFF'; // пиктограмма на бордовом (выбранная плитка)

const outDir = path.join(root, 'assets/icons');
fs.mkdirSync(outDir, { recursive: true });

/** самостоятельный SVG-файл пиктограммы (currentColor заменён на конкретный цвет) */
function standalone(name, color = FG, size) {
  const game = isGameIcon(name);
  const s = game ? 48 : 24;
  const px = size ?? s * 4;
  const body = ICONS[name].replaceAll('currentColor', color);
  const attrs = game
    ? `fill="${color}" stroke="none"`
    : `fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 ${s} ${s}" ${attrs}>${body}</svg>\n`;
}

const DIRS = { 'br-': 'bridges', 'loc-': 'locations', 'load-': 'loads', 'th-': 'theory', 'set-': 'settings' };
const dirOf = (name) => Object.entries(DIRS).find(([p]) => name.startsWith(p))?.[1] ?? 'ui';
const groups = { bridges: [], locations: [], loads: [], theory: [], settings: [], ui: [] };
const written = new Set();
for (const name of Object.keys(ICONS)) {
  const dir = dirOf(name);
  fs.mkdirSync(path.join(outDir, dir), { recursive: true });
  const f = path.join(outDir, dir, `${name}.svg`);
  fs.writeFileSync(f, standalone(name));
  written.add(f);
  groups[dir].push(name);
}
const logoSvg = LOGO_MARK.replace('class="logo-mark"', 'xmlns="http://www.w3.org/2000/svg" width="512" height="512"').replace(' aria-hidden="true"', '').replaceAll('currentColor', '#FFFFFF');
fs.writeFileSync(path.join(outDir, 'logo-mark.svg'), logoSvg.trim() + '\n');
written.add(path.join(outDir, 'logo-mark.svg'));

const LABELS = {
  'br-beam': 'Балочный', 'br-truss': 'Ферменный', 'br-frame': 'Рамный', 'br-arch': 'Арочный', 'br-tiedarch': 'Арочный с затяжкой', 'br-cantilever': 'Консольный', 'br-cable': 'Вантовый', 'br-suspension': 'Висячий', 'br-bascule': 'Разводной', 'br-pontoon': 'Понтонный',
  'loc-canal': 'Городской канал', 'loc-river': 'Бурная река', 'loc-gorge': 'Горное ущелье', 'loc-strait': 'Морской пролив', 'loc-valley': 'Широкая долина', 'loc-lake': 'Озёрная протока',
  'load-ped': 'Пешеходы', 'load-car': 'Легковые', 'load-truck': 'Грузовые', 'load-train': 'Поезд',
  'th-history': 'История', 'th-types': 'Типы мостов', 'th-forces': 'Усилия', 'th-loads': 'Нагрузки', 'th-materials': 'Материалы', 'th-calc': 'Расчёт',
  'set-control': 'Управление', 'set-graphics': 'Графика', 'set-sound': 'Звук', 'set-about': 'Об игре',
};
const TITLES = { bridges: 'Мосты', locations: 'Локации', loads: 'Нагрузки', theory: 'Теория', settings: 'Настройки', ui: 'Интерфейс' };
const SELECTED = 'br-suspension';

// шрифты версии 3 — те же файлы и диапазоны, что в styles/main.css (latin + cyrillic + символы)
const fontCss = fs
  .readFileSync(path.join(root, 'styles/main.css'), 'utf8')
  .split('\n')
  .filter((l) => l.startsWith('@font-face'))
  .map((l) => l.replaceAll("url('../assets/fonts/", `url('${pathToFileURL(path.join(root, 'assets/fonts')).href}/`))
  .join('\n');

const PALETTE = [
  ['#861A3B', 'Бордовый', 'Главное действие, выбранное'],
  ['#F2BCC0', 'Светло-винный', 'Тонкие отметки, текущий шаг'],
  ['#0D121C', 'Тушь', 'Листы, таблицы, штамп'],
  ['#EEF1F5', 'Белый', 'Текст, пиктограммы'],
  ['#DCE2EA', 'Бумага', 'Флажки и переключатели'],
  ['#4FD8A0', 'Зелёный', 'Расчёт пройден'],
  ['#FF4438', 'Алый', 'Отказ — только результат'],
  ['#F4B740', 'Янтарный', 'На пределе, ограничения'],
];
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(' ');
const darkText = (h) => ['#F2BCC0', '#EEF1F5', '#DCE2EA', '#4FD8A0', '#F4B740'].includes(h);

const gameTile = (name) => {
  const sel = name === SELECTED;
  return `<div class="tile ${sel ? 'sel' : ''}"><div class="ib">${standalone(name, sel ? ON_WINE : FG, 92)}</div><div class="nm">${LABELS[name] || name}</div><div class="id">${name}</div></div>`;
};
const uiTile = (name) => `<div class="ut"><div class="ub">${standalone(name, FG, 34)}</div><div class="id">${name}</div></div>`;
const logoAt = (px) => LOGO_MARK.replace('class="logo-mark"', `width="${px}" height="${px}"`);

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
${fontCss}
*{box-sizing:border-box}
body{margin:0;background:#07090D;color:#EEF1F5;font-family:'Fira Sans',sans-serif;width:1920px}
.wrap{position:relative;margin:20px;padding:40px 52px 120px;border:1px solid rgba(196,212,236,.40);
  background:linear-gradient(rgba(196,212,236,.045) 1px,transparent 1px) 0 0/10px 10px,linear-gradient(90deg,rgba(196,212,236,.045) 1px,transparent 1px) 0 0/10px 10px,
  linear-gradient(rgba(196,212,236,.07) 1px,transparent 1px) 0 0/50px 50px,linear-gradient(90deg,rgba(196,212,236,.07) 1px,transparent 1px) 0 0/50px 50px,#0A0F17}
.kick{font:400 15px/1 'Fira Mono',monospace;color:#8D98AA}
h1{margin:0;font:600 22px/1 'Fira Sans Condensed',sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#B6C0CE}
.top{display:flex;justify-content:space-between;align-items:flex-start;height:40px}
.brand{display:flex;align-items:center;gap:48px;margin:20px 0 8px}
.brand .word{font:800 112px/.9 'Fira Sans Condensed',sans-serif;letter-spacing:.01em;text-transform:uppercase}
.brand .kick{margin-bottom:16px}
.brand .sub{margin-top:18px;font:italic 500 19px/1.3 'Fira Sans Condensed',sans-serif;color:#B6C0CE}
h2{display:flex;align-items:baseline;gap:14px;margin:52px 0 20px;padding-bottom:10px;border-bottom:2px solid rgba(196,212,236,.40);counter-increment:h2;
  font:600 20px/1 'Fira Sans Condensed',sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#EEF1F5}
h2::before{content:counter(h2) '.';font:500 15px/1 'Fira Mono',monospace;color:#F2BCC0}
h2 small{margin-left:auto;font:400 13px/1 'Fira Mono',monospace;letter-spacing:0;text-transform:none;color:#8D98AA}
body{counter-reset:h2}
h3{margin:0 0 10px;font:500 13px/1 'Fira Mono',monospace;color:#8D98AA}
.groups{display:flex;flex-wrap:wrap;gap:28px 40px}
.row{display:flex;border-top:2px solid rgba(196,212,236,.40);background:rgba(10,15,24,.9)}
.tile{width:148px;display:flex;flex-direction:column;align-items:center;padding:18px 8px 12px;border-right:1px solid rgba(196,212,236,.16);border-bottom:1px solid rgba(196,212,236,.16)}
.tile .ib{height:104px;display:grid;place-items:center}
.tile .nm{margin-top:10px;font:600 13px/1.2 'Fira Sans Condensed',sans-serif;letter-spacing:.04em;text-transform:uppercase;text-align:center}
.tile .id{margin-top:5px;font:400 11px/1 'Fira Mono',monospace;color:#8D98AA}
.tile.sel{background:#861A3B}
.tile.sel .id{color:#F2BCC0}
.uirow{display:flex;flex-wrap:wrap;gap:0;border-top:2px solid rgba(196,212,236,.40);background:rgba(10,15,24,.9)}
.ut{width:100px;display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 0 10px;border-right:1px solid rgba(196,212,236,.16);border-bottom:1px solid rgba(196,212,236,.16)}
.ub{width:56px;height:56px;display:grid;place-items:center}
.ut .id{font:400 11px/1.1 'Fira Mono',monospace;color:#8D98AA;text-align:center}
.cols{display:grid;grid-template-columns:auto 1fr;gap:64px;align-items:start}
.logo-big{display:flex;gap:28px;align-items:flex-end}
.logo-big .frame{width:300px;height:300px;display:grid;place-items:center;border:1px solid rgba(196,212,236,.40);background:#0D121C}
.logo-big .stack{display:flex;flex-direction:column;gap:16px}
.logo-big .chip{display:grid;place-items:center;width:120px;height:120px;background:#0D121C;border:1px solid rgba(196,212,236,.16)}
.logo-big .chip.b{background:#861A3B;border:0}
.lock{display:flex;align-items:center;gap:26px;margin-top:30px}
.lock .w{font:800 64px/1 'Fira Sans Condensed',sans-serif;letter-spacing:.01em;text-transform:uppercase}
.scale{display:flex;gap:14px;align-items:flex-end}
.scale .sq{background:#0D121C;border:1px solid rgba(196,212,236,.16);display:grid;place-items:center}
.scale span{display:block;margin-top:8px;text-align:center;font:400 11px/1 'Fira Mono',monospace;color:#8D98AA}
.pal{display:grid;grid-template-columns:repeat(8,1fr);gap:0;border:1px solid rgba(196,212,236,.40)}
.sw{height:210px;padding:16px 16px 14px;display:flex;flex-direction:column;justify-content:space-between;border-right:1px solid rgba(196,212,236,.16);color:#FFFFFF}
.sw b{font:700 16px/1.2 'Fira Sans Condensed',sans-serif;letter-spacing:.04em;text-transform:uppercase}
.sw i{display:block;margin-top:6px;font:400 13px/1.3 'Fira Sans',sans-serif;font-style:normal;opacity:.85}
.sw code{font:500 12.5px/1.45 'Fira Mono',monospace}
.sw.d{color:#0D131C}
.tblock{position:absolute;right:0;bottom:0;display:grid;grid-template-columns:110px 420px 150px 120px;height:76px;border-top:2px solid rgba(196,212,236,.40);border-left:2px solid rgba(196,212,236,.40);background:#0D121C}
.tblock>div{display:flex;flex-direction:column;justify-content:center;gap:6px;padding:0 16px;border-right:1px solid rgba(196,212,236,.16);font:600 18px/1 'Fira Sans Condensed',sans-serif;letter-spacing:.04em;text-transform:uppercase}
.tblock small{font:400 11px/1 'Fira Mono',monospace;letter-spacing:0;color:#8D98AA;text-transform:uppercase}
.tblock .lg{display:grid;place-items:center;padding:0}
.tblock .no{background:#861A3B;border:0;align-items:center}.tblock .no small{color:#EEF1F5}
</style></head><body><div class="wrap">
<div class="top"><h1>Пиктографика</h1><span class="kick">Лист пиктограмм · формат 1920</span></div>
<div class="brand">${logoAt(176)}<div><div class="kick">Электронный образовательный ресурс</div><div class="word">Мостострой</div><div class="sub">Набор пиктограмм: заливные силуэты 48×48 · линейные 24×24 · логотип</div></div></div>

<h2>Игровые пиктограммы <small>48×48 · заливка цветом текста · выбранная — на бордовом</small></h2>
<div class="groups">
${['bridges', 'loads', 'locations', 'theory', 'settings']
  .map((g) => `<div><h3>${TITLES[g]}</h3><div class="row">${groups[g].map(gameTile).join('')}</div></div>`)
  .join('\n')}
</div>

<h2>Интерфейсные пиктограммы <small>24×24 · обводка 1,6</small></h2>
<div class="uirow">${groups.ui.map(uiTile).join('')}</div>

<div class="cols">
<div>
<h2>Логотип <small>знак цветом текста · на туши и на бордовом</small></h2>
<div class="logo-big"><div class="frame">${logoAt(250)}</div><div class="stack"><div class="chip">${logoAt(84)}</div><div class="chip b">${logoAt(84)}</div></div></div>
<div class="lock">${logoAt(84)}<div class="w">Мостострой</div></div>
</div>
<div>
<h2>Масштаб <small>читаемость от 96 до 24 px</small></h2>
<div class="scale">${[96, 64, 48, 40, 32, 24]
  .map((px) => `<div><div class="sq" style="width:${px + 28}px;height:${px + 28}px">${standalone('br-suspension', FG, px)}</div><span>${px}</span></div>`)
  .join('')}${[64, 44, 32]
  .map((px) => `<div><div class="sq" style="width:${px + 28}px;height:${px + 28}px;background:none">${logoAt(px)}</div><span>${px}</span></div>`)
  .join('')}</div>
<div class="scale" style="margin-top:22px">${['loc-gorge', 'load-truck', 'th-forces', 'br-truss', 'loc-strait']
  .map((n) => `<div><div class="sq" style="width:56px;height:56px">${standalone(n, FG, 38)}</div></div><div><div class="sq" style="width:56px;height:56px;background:#861A3B;border:0">${standalone(n, ON_WINE, 38)}</div></div>`)
  .join('')}</div>
</div>
</div>
<h2>Цветовая палитра <small>бордовый — действие и выбор, никогда не состояние; алый — только отказ</small></h2>
<div class="pal">${PALETTE.map(
  ([c, n, d]) => `<div class="sw ${darkText(c) ? 'd' : ''}" style="background:${c}"><div><b>${n}</b><i>${d}</i></div><code>HEX ${c.slice(1)}<br>RGB ${rgb(c)}</code></div>`
).join('')}</div>
<div class="tblock"><div class="lg">${logoAt(46)}</div><div><small>Мостострой · пиктографика</small>Шрифты Fira Sans Condensed · Fira Sans · Fira Mono</div><div><small>Год</small>2026</div><div class="no"><small>Версия</small>3.0</div></div>
</div></body></html>`;

const sheetHtml = path.join(root, 'media', '.icons-sheet.html');
fs.mkdirSync(path.join(root, 'media'), { recursive: true });
fs.writeFileSync(sheetHtml, html);
const browser = await launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(sheetHtml).href);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(200);
await page.screenshot({ path: path.join(root, 'media/icons-sheet.png'), fullPage: true });

// PNG-версии игровых пиктограмм 256×256 и логотипа 512×512 (прозрачный фон)
const pngDir = path.join(outDir, 'png');
fs.mkdirSync(pngDir, { recursive: true });
await page.setViewportSize({ width: 256, height: 256 });
for (const name of Object.keys(ICONS).filter(isGameIcon)) {
  await page.setContent(`<html><body style="margin:0;background:transparent">${standalone(name, FG, 256)}</body></html>`);
  const f = path.join(pngDir, `${name}.png`);
  await page.screenshot({ path: f, omitBackground: true });
  written.add(f);
}
await page.setViewportSize({ width: 512, height: 512 });
await page.setContent(`<html><body style="margin:0;background:transparent">${logoSvg}</body></html>`);
await page.screenshot({ path: path.join(pngDir, 'logo-mark.png'), omitBackground: true });
written.add(path.join(pngDir, 'logo-mark.png'));
await browser.close();
fs.unlinkSync(sheetHtml);

// удалить устаревшие файлы внутри assets/icons (пиктограммы, которых больше нет в наборе)
for (const dir of [...Object.values(DIRS), 'ui', 'png']) {
  const d = path.join(outDir, dir);
  for (const f of fs.readdirSync(d)) {
    const full = path.join(d, f);
    if (/\.(svg|png)$/.test(f) && !written.has(full)) {
      fs.unlinkSync(full);
      console.log('удалён устаревший файл', path.relative(root, full));
    }
  }
}
console.log('Пиктограммы экспортированы в assets/icons, лист — media/icons-sheet.png');
