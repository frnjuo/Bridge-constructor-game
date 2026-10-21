// Экспорт пиктограмм игры: отдельные SVG-файлы (assets/icons), PNG игровых пиктограмм и логотипа
// (assets/icons/png) и обзорный лист (media/icons-sheet.png) в стиле версии 2.
// Запуск: node tools/icon-sheet.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launch } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { ICONS, isGameIcon, LOGO_MARK } = await import(pathToFileURL(path.join(root, 'src/ui/icons.js')));

const FG = '#EDEDED'; // цвет пиктограмм в экспортируемых файлах
const ICE = '#A9C4FF'; // пиктограмма на синем (выбранная плитка)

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
  'br-beam': 'Балочный', 'br-truss': 'Ферменный', 'br-arch': 'Арочный', 'br-cantilever': 'Консольный', 'br-cable': 'Вантовый', 'br-suspension': 'Висячий', 'br-pontoon': 'Понтонный',
  'loc-canal': 'Городской канал', 'loc-river': 'Бурная река', 'loc-gorge': 'Горное ущелье', 'loc-strait': 'Морской пролив', 'loc-valley': 'Широкая долина', 'loc-lake': 'Озёрная протока',
  'load-ped': 'Пешеходы', 'load-car': 'Легковые', 'load-truck': 'Грузовые', 'load-train': 'Поезд',
  'th-history': 'История', 'th-types': 'Типы мостов', 'th-forces': 'Усилия', 'th-loads': 'Нагрузки', 'th-materials': 'Материалы', 'th-calc': 'Расчёт',
  'set-control': 'Управление', 'set-graphics': 'Графика', 'set-sound': 'Звук', 'set-about': 'Об игре',
};
const TITLES = { bridges: 'Мосты', locations: 'Локации', loads: 'Нагрузки', theory: 'Теория', settings: 'Настройки', ui: 'Интерфейс' };
const SELECTED = 'br-suspension';

// шрифты версии 2: пары latin + cyrillic с unicode-range (docs/style-guide-v2.md §3)
const RANGE = {
  latin: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
  cyrillic: 'U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116',
};
const fontCss = [
  ['Tektur', [400, 500, 700]],
  ['Jost', [400, 500, 600]],
]
  .flatMap(([fam, weights]) =>
    weights.flatMap((w) =>
      Object.entries(RANGE).map(
        ([sub, range]) =>
          `@font-face{font-family:'${fam}';font-weight:${w};font-display:block;src:url('${pathToFileURL(path.join(root, `assets/fonts/${fam}-${sub}-${w}.woff2`))}') format('woff2');unicode-range:${range}}`
      )
    )
  )
  .join('\n');

const PALETTE = [
  ['#3E6DD3', 'Главный синий', 'Выбранное, главная кнопка'],
  ['#373737', 'Плашка', 'Карточки, плитки'],
  ['#525252', 'Наведение', 'Плашка под курсором'],
  ['#FFFFFF', 'Белый', 'Текст, пиктограммы'],
  ['#3ED3C4', 'Бирюзовый', 'Успех расчёта'],
  ['#FC3D3D', 'Красный', 'Отказ, риски'],
  ['#D37E3E', 'Оранжевый', 'На пределе'],
  ['#E6A8A0', 'Розовый', 'Вспомогательный'],
];
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(' ');
const darkText = (h) => ['#FFFFFF', '#E6A8A0', '#3ED3C4'].includes(h);

const gameTile = (name) => {
  const sel = name === SELECTED;
  return `<div class="tile ${sel ? 'sel' : ''}"><div class="ib">${standalone(name, sel ? ICE : FG, 92)}</div><div class="nm">${LABELS[name] || name}</div><div class="id">${name}</div></div>`;
};
const uiTile = (name) => `<div class="ut"><div class="ub">${standalone(name, FG, 34)}</div><div class="id">${name}</div></div>`;
const logoAt = (px) => LOGO_MARK.replace('class="logo-mark"', `width="${px}" height="${px}"`);

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
${fontCss}
*{box-sizing:border-box}
body{margin:0;background:#0A0B0D;color:#FFFFFF;font-family:'Jost',sans-serif;width:1920px}
.wrap{position:relative;padding:44px 72px 64px}
.rule{position:absolute;left:0;top:0;width:1920px;height:150px}
.kick{font:400 15px/1 'Tektur',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#8C8C92}
h1{margin:0;font:700 26px/1 'Tektur',sans-serif;letter-spacing:.14em;text-transform:uppercase}
.top{display:flex;justify-content:space-between;align-items:flex-start;height:96px}
.brand{display:flex;align-items:center;gap:56px;margin:26px 0 8px}
.brand .word{font:700 104px/1 'Tektur',sans-serif;letter-spacing:.12em;text-transform:uppercase}
.brand .kick{margin-bottom:18px}
.brand .sub{margin-top:20px;font:500 15px/1.4 'Jost',sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#C9C9CC}
h2{display:flex;align-items:center;gap:18px;margin:54px 0 22px;font:500 19px/1 'Tektur',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#FFFFFF}
h2::after{content:'';flex:1;height:1px;background:rgba(255,255,255,.14)}
h2 small{font:400 13px/1 'Tektur',sans-serif;letter-spacing:.12em;color:#8C8C92}
h3{margin:0 0 12px;font:400 13px/1 'Tektur',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#8C8C92}
.groups{display:flex;flex-wrap:wrap;gap:30px 44px}
.row{display:flex;gap:12px}
.tile{width:150px;background:#373737;display:flex;flex-direction:column;align-items:center;padding:20px 8px 14px}
.tile .ib{height:104px;display:grid;place-items:center}
.tile .nm{margin-top:10px;font:500 12.5px/1.25 'Jost',sans-serif;letter-spacing:.05em;text-transform:uppercase;text-align:center;color:#FFFFFF}
.tile .id{margin-top:4px;font:400 11px/1 'Jost',sans-serif;letter-spacing:.03em;color:#8C8C92}
.tile.sel{background:#3E6DD3}
.tile.sel .nm{color:#FFFFFF}.tile.sel .id{color:#A9C4FF}
.uirow{display:flex;flex-wrap:wrap;gap:10px}
.ut{width:96px;display:flex;flex-direction:column;align-items:center;gap:7px}
.ub{width:64px;height:64px;background:#373737;display:grid;place-items:center}
.ut .id{font:400 11px/1.1 'Jost',sans-serif;color:#8C8C92;text-align:center}
.cols{display:grid;grid-template-columns:auto 1fr;gap:64px;align-items:start}
.logo-big{display:flex;gap:28px;align-items:flex-end}
.logo-big .frame{width:300px;height:300px;display:grid;place-items:center;border:1px solid rgba(255,255,255,.14)}
.logo-big .stack{display:flex;flex-direction:column;gap:16px}
.logo-big .chip{display:grid;place-items:center;width:120px;height:120px;background:#373737}
.logo-big .chip.b{background:#3E6DD3}
.lock{display:flex;align-items:center;gap:26px;margin-top:30px}
.lock .w{font:700 58px/1 'Tektur',sans-serif;letter-spacing:.12em;text-transform:uppercase}
.sizes{display:flex;gap:26px;align-items:flex-end;margin-top:28px}
.sizes div{display:flex;flex-direction:column;align-items:center;gap:8px;font:400 11px/1 'Tektur',sans-serif;letter-spacing:.1em;color:#8C8C92}
.scale{display:flex;gap:14px;align-items:flex-end}
.scale .sq{background:#373737;display:grid;place-items:center}
.scale span{display:block;margin-top:8px;text-align:center;font:400 11px/1 'Tektur',sans-serif;letter-spacing:.1em;color:#8C8C92}
.pal{display:grid;grid-template-columns:repeat(8,1fr);gap:12px}
.sw{height:210px;padding:16px 16px 14px;display:flex;flex-direction:column;justify-content:space-between}
.sw b{font:700 15px/1.25 'Tektur',sans-serif;letter-spacing:.12em;text-transform:uppercase}
.sw i{display:block;margin-top:6px;font:500 12px/1.3 'Jost',sans-serif;font-style:normal;letter-spacing:.04em;text-transform:uppercase;opacity:.85}
.sw code{font:500 12.5px/1.45 'Jost',sans-serif;letter-spacing:.04em}
.sw.d{color:#0A0B0D}
.foot{display:flex;justify-content:space-between;margin-top:56px;font:400 13px/1 'Tektur',sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#8C8C92}
</style></head><body><div class="wrap">
<svg class="rule" viewBox="0 0 1920 150" fill="none" stroke="#FFFFFF" stroke-width="1.4"><path d="M0 96H1610l40 40h270" opacity=".9"/><path d="M1650 0l44 44h96l40 40h90" opacity=".6"/></svg>
<div class="top"><h1>Пиктографика</h1></div>
<div class="brand">${logoAt(176)}<div><div class="kick">Электронный образовательный ресурс</div><div class="word">Мостострой</div><div class="sub">Набор пиктограмм: заливные силуэты 48×48 · линейные 24×24 · логотип</div></div></div>

<h2>Игровые пиктограммы <small>48×48 · заливка цветом текста</small></h2>
<div class="groups">
${['bridges', 'loads', 'locations', 'theory', 'settings']
  .map((g) => `<div><h3>${TITLES[g]}</h3><div class="row">${groups[g].map(gameTile).join('')}</div></div>`)
  .join('\n')}
</div>

<h2>Интерфейсные пиктограммы <small>24×24 · обводка 1,6</small></h2>
<div class="uirow">${groups.ui.map(uiTile).join('')}</div>

<div class="cols">
<div>
<h2>Логотип <small>белый знак без подложки</small></h2>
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
  .map((n) => `<div><div class="sq" style="width:56px;height:56px">${standalone(n, FG, 38)}</div></div><div><div class="sq" style="width:56px;height:56px;background:#3E6DD3">${standalone(n, ICE, 38)}</div></div>`)
  .join('')}</div>
</div>
</div>
<h2>Цветовая палитра <small>один акцент, цвета статуса — только для результата</small></h2>
<div class="pal">${PALETTE.map(
  ([c, n, d]) => `<div class="sw ${darkText(c) ? 'd' : ''}" style="background:${c}"><div><b>${n}</b><i>${d}</i></div><code>HEX ${c.slice(1)}<br>RGB ${rgb(c)}</code></div>`
).join('')}</div>
<div class="foot"><span>2026</span><span>Шрифты Tektur · Jost</span><span>Мостострой 2.0</span></div>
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
