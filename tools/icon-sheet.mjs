// Экспорт иконок игры: отдельные SVG-файлы (assets/icons) + обзорный лист PNG (media/icons-sheet.png).
// Запуск: node tools/icon-sheet.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launch } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { ICONS, isGameIcon, LOGO_MARK } = await import(pathToFileURL(path.join(root, 'src/ui/icons.js')));

const FG = '#E8F1FF';
const ACCENT = '#FFB020';
const ACCENT2 = '#3CC8FF';

const outDir = path.join(root, 'assets/icons');
fs.mkdirSync(outDir, { recursive: true });

function standalone(name, color = FG) {
  const game = isGameIcon(name);
  const s = game ? 48 : 24;
  const body = ICONS[name].replaceAll('var(--ia, #FFB020)', ACCENT).replaceAll('var(--ia2, #3CC8FF)', ACCENT2).replaceAll('currentColor', color);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${s * 4}" height="${s * 4}" viewBox="0 0 ${s} ${s}" fill="none" stroke="${color}" stroke-width="${game ? 2.2 : 1.75}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>\n`;
}

const groups = {
  'Мосты (библиотека)': [],
  'Локации': [],
  'Нагрузки': [],
  'Теория': [],
  'Интерфейс': [],
};
for (const name of Object.keys(ICONS)) {
  const dir = name.startsWith('br-') ? 'bridges' : name.startsWith('loc-') ? 'locations' : name.startsWith('load-') ? 'loads' : name.startsWith('th-') ? 'theory' : 'ui';
  fs.mkdirSync(path.join(outDir, dir), { recursive: true });
  fs.writeFileSync(path.join(outDir, dir, `${name}.svg`), standalone(name));
  const g = { bridges: 'Мосты (библиотека)', locations: 'Локации', loads: 'Нагрузки', theory: 'Теория', ui: 'Интерфейс' }[dir];
  groups[g].push(name);
}
const logo = LOGO_MARK.replace('class="logo-mark"', 'xmlns="http://www.w3.org/2000/svg" width="512" height="512"');
fs.writeFileSync(path.join(outDir, 'logo-mark.svg'), logo.trim() + '\n');

const LABELS = {
  'br-beam': 'Балочный', 'br-truss': 'Ферменный', 'br-arch': 'Арочный', 'br-cantilever': 'Консольный', 'br-cable': 'Вантовый', 'br-suspension': 'Висячий', 'br-pontoon': 'Понтонный',
  'loc-canal': 'Канал', 'loc-river': 'Бурная река', 'loc-gorge': 'Ущелье', 'loc-strait': 'Пролив', 'loc-valley': 'Долина', 'loc-lake': 'Протока',
  'load-ped': 'Пешеходы', 'load-car': 'Легковые', 'load-truck': 'Грузовые', 'load-train': 'Поезд',
  'th-history': 'История', 'th-types': 'Типы', 'th-forces': 'Усилия', 'th-loads': 'Нагрузки', 'th-materials': 'Материалы', 'th-calc': 'Расчёт',
};

const fontCss = ['Regular', 'SemiBold', 'Bold', 'ExtraBold']
  .map((w, i) => `@font-face{font-family:Inter;font-weight:${[400, 600, 700, 800][i]};src:url('${pathToFileURL(path.join(root, `assets/fonts/Inter-${w}.woff2`))}') format('woff2')}`)
  .join('');

const tile = (name, big) => `
  <div class="t ${big ? 'big' : ''}">
    <div class="ib">${standalone(name)}</div>
    <div class="nm">${LABELS[name] || name}</div>
  </div>`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
${fontCss}
body{margin:0;background:#07111F;color:#E8F1FF;font-family:Inter,sans-serif;width:1920px}
.wrap{padding:56px 72px}
h1{font-size:44px;font-weight:800;margin:0 0 6px;letter-spacing:-.01em}
.sub{color:#8FA6C4;font-size:20px;margin-bottom:36px}
.head{display:flex;align-items:center;gap:28px;margin-bottom:40px}
.head svg{width:120px;height:120px}
h2{font-size:15px;letter-spacing:.14em;text-transform:uppercase;color:#FFB020;margin:34px 0 16px;font-weight:700}
.row{display:flex;flex-wrap:wrap;gap:16px}
.t{width:150px;background:linear-gradient(180deg,#0F2240,#0B1A31);border:1px solid rgba(140,190,255,.16);border-radius:18px;padding:18px 10px 14px;display:flex;flex-direction:column;align-items:center;gap:10px}
.t .ib svg{width:84px;height:84px}
.t.small{width:96px}
.ui .t{width:104px;padding:16px 6px 12px}
.ui .t .ib svg{width:40px;height:40px}
.nm{font-size:14px;color:#BFD0E6;font-weight:600;text-align:center}
.ui .nm{font-size:12px;color:#8FA6C4;font-weight:500}
.palette{display:flex;gap:14px;margin-top:8px}
.sw{width:150px;border-radius:14px;overflow:hidden;border:1px solid rgba(140,190,255,.16)}
.sw div:first-child{height:64px}.sw div:last-child{padding:8px 10px;font-size:13px;color:#BFD0E6;background:#0B1A31}
</style></head><body><div class="wrap">
<div class="head">${LOGO_MARK.replace('class="logo-mark"', 'class="logo"')}<div><h1>МОСТОСТРОЙ — набор иконок</h1><div class="sub">Игровые иконки 48×48 (двухцветные) и иконки интерфейса 24×24 (линейные, обводка 1,75)</div></div></div>
${Object.entries(groups)
  .map(([g, names]) => `<h2>${g}</h2><div class="row ${g === 'Интерфейс' ? 'ui' : ''}">${names.map((n) => tile(n)).join('')}</div>`)
  .join('')}
<h2>Палитра интерфейса</h2>
<div class="palette">
${[['#07111F', 'Фон'], ['#0F2240', 'Панель'], ['#E8F1FF', 'Текст'], ['#FFB020', 'Акцент'], ['#3CC8FF', 'Инфо / вода'], ['#2BD47D', 'Успех'], ['#FF4D4F', 'Отказ'], ['#3D7BFF', 'Сжатие'], ['#FF5A3C', 'Растяжение']]
  .map(([c, n]) => `<div class="sw"><div style="background:${c}"></div><div>${n}<br><b>${c}</b></div></div>`)
  .join('')}
</div>
</div></body></html>`;

const sheetHtml = path.join(root, 'media', '.icons-sheet.html');
fs.mkdirSync(path.join(root, 'media'), { recursive: true });
fs.writeFileSync(sheetHtml, html);
const browser = await launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(sheetHtml).href);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.join(root, 'media/icons-sheet.png'), fullPage: true });
// PNG-версии игровых иконок 256×256 и логотипа 512×512
const pngDir = path.join(outDir, 'png');
fs.mkdirSync(pngDir, { recursive: true });
for (const name of Object.keys(ICONS).filter(isGameIcon)) {
  await page.setViewportSize({ width: 256, height: 256 });
  await page.setContent(`<html><body style="margin:0;background:transparent">${standalone(name).replace(/width="\d+" height="\d+"/, 'width="256" height="256"')}</body></html>`);
  await page.screenshot({ path: path.join(pngDir, `${name}.png`), omitBackground: true });
}
await page.setViewportSize({ width: 512, height: 512 });
await page.setContent(`<html><body style="margin:0;background:transparent">${logo}</body></html>`);
await page.screenshot({ path: path.join(pngDir, 'logo-mark.png'), omitBackground: true });
await browser.close();
fs.unlinkSync(sheetHtml);
console.log('Иконки экспортированы в assets/icons, лист — media/icons-sheet.png');
