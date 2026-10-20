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
// --audit: после каждого кадра проверить интерфейс — мелкий текст (< 12 px при высоте ≥ 1000,
// иначе < 10 px), обрезанный текст и наложения панелей друг на друга
const audit = flag('audit');
const specs = argv.length ? argv : ['menu', 'locations:gorge', 'library:suspension', 'build:gorge:arch:result:trucks'];
fs.mkdirSync(out, { recursive: true });

const browser = await launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
await page.goto(pathToFileURL(path.join(root, 'index.html')).href + '?capture&preset');
await page.waitForFunction(() => window.MOSTOSTROY?.ready, null, { timeout: 120000 });
// интерфейс скрывается через visibility: раскладка панелей (и подбор ракурса по ним) не меняется
if (noui) await page.addStyleTag({ content: '#ui,#ui *,#fade{visibility:hidden!important}' });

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
    run(`a.go('locations', { force: true }); a.openSettings();`);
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
  if (audit) {
    const rep = await page.evaluate(auditPage, H >= 1000 ? 12 : 10);
    for (const line of rep) console.log('   ' + line);
  }
}
await browser.close();
if (errors.length) {
  console.log('Ошибки на странице:\n' + [...new Set(errors)].join('\n'));
  process.exitCode = 1;
}

// Проверка интерфейса в странице (сериализуется Playwright — без внешних ссылок)
function auditPage(minPx) {
  const out = [];
  const W = innerWidth;
  const H = innerHeight;
  const shown = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1 || r.right < 0 || r.bottom < 0 || r.left > W || r.top > H) return false;
    let op = 1;
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.display === 'none') return false;
      if (e === el && cs.visibility !== 'visible') return false;
      op *= +cs.opacity;
    }
    return op > 0.05;
  };
  const name = (el) => {
    const parts = [];
    for (let e = el; e && e !== document.body && parts.length < 3; e = e.parentElement) {
      const c = typeof e.className === 'string' ? e.className : e.className?.baseVal || '';
      const cls = c.trim() ? '.' + c.trim().split(/\s+/).slice(0, 2).join('.') : '';
      parts.unshift(e.id ? `#${e.id}` : e.tagName.toLowerCase() + cls);
      if (e.id) break;
    }
    return parts.join(' > ');
  };
  // 1) мелкий текст
  const small = new Map();
  for (const el of document.body.querySelectorAll('*')) {
    if (['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(el.tagName)) continue;
    const own = [...el.childNodes]
      .filter((n) => n.nodeType === 3 && n.textContent.trim())
      .map((n) => n.textContent.trim())
      .join(' ');
    if (!own || !shown(el)) continue;
    let fs = parseFloat(getComputedStyle(el).fontSize);
    if (el instanceof SVGElement && el.getScreenCTM) {
      const m = el.getScreenCTM();
      fs *= Math.hypot(m.a, m.b);
    }
    if (fs < minPx - 0.05) {
      const k = `${name(el)} ${fs.toFixed(1)}px`;
      if (!small.has(k)) small.set(k, own.slice(0, 32));
    }
  }
  for (const [k, t] of small) out.push(`МЕЛКО ${k} «${t}»`);
  // 2) обрезанный и вылезающий за экран текст
  for (const el of document.querySelectorAll('#ui *, #caption *, #titlecard *')) {
    if (!shown(el) || el instanceof SVGElement) continue;
    const txt = el.textContent.trim();
    if (!txt) continue;
    const cs = getComputedStyle(el);
    const clipX = cs.overflowX === 'hidden' || cs.overflowX === 'clip';
    if (clipX && el.scrollWidth > el.clientWidth + 1) out.push(`ОБРЕЗ ${name(el)} «${txt.slice(0, 30)}»`);
    const r = el.getBoundingClientRect();
    // содержимое, скрытое прокручиваемым или обрезающим контейнером, за экран не считается
    let hidden = false;
    for (let e = el.parentElement; e && e !== document.body; e = e.parentElement) {
      const o = getComputedStyle(e).overflowY;
      if (o === 'visible') continue;
      const pr = e.getBoundingClientRect();
      if (r.top >= pr.bottom - 1 || r.bottom <= pr.top + 1) hidden = true;
      break;
    }
    if (!hidden && el.children.length === 0 && (r.right > W + 1 || r.left < -1 || r.bottom > H + 1)) out.push(`ЗА ЭКРАНОМ ${name(el)} «${txt.slice(0, 30)}»`);
  }
  // 3) наложения крупных блоков
  const SEL = [
    '#loc-list', '#loc-details', '#lib-list', '#lib-details', '#th-list', '#th-article', '#th-side', '#head .wordmark', '#crumbs', '#head .logo-btn',
    '.screen.active .foot .txt-btn', '.screen.active .view-hint', '#build-left', '#stepper', '#build-right', '#result', '#risk', '#hud-top', '.menu-tab',
    '#hud-chips', '#ctrl', '#stress-legend', '#place-hint .t', '#caption .cap', '#toast', '.menu-kicker', '.menu-word', '.menu-list', '#scr-menu .corner',
    '#scr-menu .corner-logo', '#set-cats', '#set-rows', '#set-info', '#settings .foot .txt-btn', '#titlecard .tc > *',
  ];
  const boxes = [];
  for (const s of SEL)
    for (const el of document.querySelectorAll(s)) {
      if (!shown(el)) continue;
      boxes.push({ s: s + (el.dataset?.act ? `[${el.dataset.act}]` : ''), el, r: el.getBoundingClientRect() });
    }
  for (let i = 0; i < boxes.length; i++)
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i];
      const b = boxes[j];
      if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
      const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
      const h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
      if (w > 2 && h > 2) out.push(`НАЛОЖЕНИЕ ${a.s} × ${b.s} (${Math.round(w)}×${Math.round(h)})`);
    }
  return out;
}
