// Макет интерфейса МОСТОСТРОЙ 5.0 → design/mostostroy-ui-v5.ai (PDF-совместимый файл Illustrator, один большой монтажный лист).
// Лист: решения, сравнение акцентов, палитра, шрифты, компоненты в состояниях, раскадровки анимаций наведения
// и 10 экранов игры без 3D-сцены (их печатает tools/ui-screens.mjs, сюда они вставляются векторно).
// node tools/ui-board.mjs [--screens <папка с PDF экранов>] [--out design/mostostroy-ui-v5.ai]
import { pathToFileURL } from 'node:url';
import { resolve, dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { launch } from './browser.mjs';
import { ICONS, isGameIcon, LOGO_MARK } from '../src/ui/icons.js';
import { contrast, worstDelta, deltaE, VISION, mix } from './color.mjs';

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const SCREENS_DIR = resolve(opt('--screens', join(tmpdir(), 'mostostroy-ui-screens')));
const OUT = resolve(opt('--out', 'design/mostostroy-ui-v5.ai'));
const TMP = resolve(opt('--tmp', join(tmpdir(), 'mostostroy-ui-board')));
mkdirSync(TMP, { recursive: true });
mkdirSync(dirname(OUT), { recursive: true });

// ── токены 5.0
const T = {
  bg: '#EEF0F3', sheet: '#FFFFFF', sheet2: '#F4F6F9', text: '#141A24', text2: '#3C4656', muted: '#6B7484',
  acc: '#4A2BB8', accHi: '#5B3DD0', accLo: '#34208A', accSoft: '#D9CFFF',
  fail: '#D3261B', failInk: '#B71C12', warn: '#946200', ok: '#12865A', paper: '#1E2633',
  compress: '#2B78D6', tension: '#E2602D', force0: '#8792A2',
};
const STATE = { 'отказ': T.fail, 'на пределе': T.warn, 'надёжно': T.ok };
const FORCE = { 'сжатие': T.compress, 'растяжение': T.tension };
const BRIDGE = { 'висячий': '#C4482C', 'консольный': '#9C3B2A', 'деревянный': '#7D6B55', 'ферменный': '#3F6F5A', 'вантовый': '#5B86B0' };
const CANDIDATES = [
  { id: 'A', name: 'Бордовый', note: 'версия 4.0', c: '#861A3B', hi: '#A0244A', lo: '#5C1028' },
  { id: 'B', name: 'Кобальт', note: '', c: '#1F3FBF', hi: '#2F52D6', lo: '#142C8C' },
  { id: 'D', name: 'Индиго', note: 'выбран для 5.0', c: '#4A2BB8', hi: '#5B3DD0', lo: '#34208A', pick: true },
  { id: 'E', name: 'Петроль', note: '', c: '#0A6672', hi: '#0E7C8A', lo: '#064A53' },
];
const VIS_RU = { normal: 'обычное зрение', protan: 'протанопия', deutan: 'дейтеранопия', tritan: 'тританопия' };
const f1 = (x) => x.toFixed(1).replace('.', ',');

// ── пиктограммы инлайном (без <use>, чтобы в Illustrator это были обычные контуры)
const ic = (n, size = 20, extra = '') => isGameIcon(n)
  ? `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 48 48" fill="currentColor" ${extra}>${ICONS[n]}</svg>`
  : `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" ${extra}>${ICONS[n]}</svg>`;

// ── кривая Безье для раскадровок
function bezier(x1, y1, x2, y2) {
  const B = (t, a, b) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
  return (x) => { let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (B(m, x1, x2) < x) lo = m; else hi = m; } return B((lo + hi) / 2, y1, y2); };
}
const easeOut = bezier(0.2, 0.8, 0.2, 1), easeInOut = bezier(0.4, 0, 0.2, 1);

// ── сетка листа
const M = 120, COL = 1600, GAP = 120, W = M * 2 + COL * 5 + GAP * 4;
const span = (n) => COL * n + GAP * (n - 1);

const fontFaces = readFileSync('styles/main.css', 'utf8').split('\n').filter((l) => l.startsWith('@font-face'))
  .join('\n').replaceAll("url('../assets/fonts/", `url('${pathToFileURL(resolve('assets/fonts')).href}/`);

const CSS = `
${fontFaces}
* { box-sizing: border-box; }
html, body { margin: 0; width: ${W}px; background: ${T.bg}; color: ${T.text};
  font: 400 14px/1.45 'Fira Sans', sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.abs { position: absolute; }
.section { margin-top: 130px; }
.mono { font-family: 'Fira Mono', monospace; }
.cond { font-family: 'Fira Sans Condensed', sans-serif; }
.caps { text-transform: uppercase; letter-spacing: .1em; }
.sec-h { display: flex; align-items: baseline; gap: 22px; padding-bottom: 18px; margin-bottom: 34px; border-bottom: 2px solid rgba(20,32,52,.42); }
.sec-h i { font: 500 16px/1 'Fira Mono', monospace; font-style: normal; color: ${T.acc}; letter-spacing: .1em; }
.sec-h b { font: 700 40px/1 'Fira Sans Condensed', sans-serif; text-transform: uppercase; letter-spacing: .02em; }
.sec-h span { font: 400 17px/1.3 'Fira Sans', sans-serif; color: ${T.text2}; }
.blk-h { font: 600 15px/1 'Fira Sans Condensed', sans-serif; text-transform: uppercase; letter-spacing: .08em; color: ${T.text}; margin: 0 0 16px; display: flex; gap: 12px; align-items: baseline; }
.blk-h small { font: 400 12px/1 'Fira Mono', monospace; color: ${T.muted}; letter-spacing: .04em; text-transform: none; }
.sheet { background: ${T.sheet}; border: 1px solid rgba(20,32,52,.14); }
.lbl { font: 400 11px/1.2 'Fira Mono', monospace; color: ${T.muted}; letter-spacing: .08em; text-transform: uppercase; }
.ic { display: block; flex: none; }
/* компоненты */
.btn { display: inline-flex; align-items: center; justify-content: space-between; gap: 14px; height: 46px; padding: 0 16px 0 18px;
  font: 600 13px/1 'Fira Sans Condensed', sans-serif; letter-spacing: .07em; text-transform: uppercase; white-space: nowrap; }
.btn.pri { background: ${T.acc}; color: #fff; min-width: 230px; }
.btn.sec { background: #fff; color: ${T.text}; border: 1px solid rgba(20,32,52,.42); min-width: 230px; justify-content: center; }
.btn.txt { color: ${T.text2}; padding: 0 4px; height: 46px; position: relative; }
.btn.txt kbd { font: 400 10.5px/1 'Fira Mono', monospace; border: 1px solid rgba(20,32,52,.3); padding: 3px 5px; color: ${T.muted}; }
.btn.hud { background: #fff; color: ${T.text}; height: 40px; padding: 0 14px; gap: 9px; font-size: 12px; border: 1px solid rgba(20,32,52,.14); justify-content: flex-start; }
.focus { outline: 2px solid ${T.acc}; outline-offset: 2px; }
.mi { position: relative; display: grid; grid-template-columns: 48px 1fr auto; align-items: baseline; width: 480px; padding: 13px 15px 11px 12px;
  border-bottom: 1px solid rgba(20,32,52,.14); font: 600 22.5px/1 'Fira Sans Condensed', sans-serif; letter-spacing: .03em; text-transform: uppercase; z-index: 0; }
.mi .n { font: 500 11.5px/1 'Fira Mono', monospace; color: ${T.text2}; }
.mi .note { font: 400 11px/1 'Fira Mono', monospace; color: ${T.muted}; letter-spacing: 0; text-transform: none; }
.mi .fill { position: absolute; z-index: -1; left: 0; top: -1px; bottom: -1px; }
.mlist { background: rgba(255,255,255,.78); border-top: 2px solid rgba(20,32,52,.42); width: 480px; }
.tab { display: inline-flex; align-items: stretch; height: 32px; background: #fff; border: 1px solid rgba(20,32,52,.14);
  font: 600 12px/32px 'Fira Sans Condensed', sans-serif; letter-spacing: .06em; text-transform: uppercase; color: ${T.text2}; }
.tab i { font: 500 11px/32px 'Fira Mono', monospace; font-style: normal; width: 39px; text-align: center; border-right: 1px solid rgba(20,32,52,.14); }
.tab b { font-weight: 600; padding: 0 14px; }
.row { display: grid; grid-template-columns: 46px 40px 1fr auto; align-items: center; min-height: 50px; background: #fff; border-bottom: 1px solid rgba(20,32,52,.14); position: relative; }
.row .num { align-self: stretch; display: grid; place-items: center; font: 500 11px/1 'Fira Mono', monospace; color: ${T.text2}; border-right: 1px solid rgba(20,32,52,.14); }
.row .rn { font: 600 14px/1.1 'Fira Sans Condensed', sans-serif; letter-spacing: .04em; text-transform: uppercase; }
.row .rd { font: 400 11px/1.2 'Fira Mono', monospace; color: ${T.muted}; margin-top: 3px; }
.row .rv { font: 400 11px/1 'Fira Mono', monospace; color: ${T.muted}; padding: 0 14px; }
.row .ric { display: grid; place-items: center; color: ${T.text}; }
.grp { display: flex; justify-content: space-between; padding: 9px 14px; background: ${T.sheet2}; border-bottom: 1px solid rgba(20,32,52,.14);
  font: 500 11px/1 'Fira Mono', monospace; letter-spacing: .08em; text-transform: uppercase; color: ${T.text2}; }
.opt { display: flex; align-items: center; gap: 12px; min-height: 44px; padding: 8px 14px; background: #fff; border-bottom: 1px solid rgba(20,32,52,.14);
  font: 500 13px/1.3 'Fira Sans', sans-serif; color: ${T.text}; }
.box { width: 15px; height: 15px; border: 1.5px solid ${T.text}; flex: none; display: grid; place-items: center; }
.box.on { background: ${T.paper}; border-color: ${T.paper}; color: #fff; }
.chk { display: flex; align-items: center; gap: 11px; height: 42px; padding: 0 14px; background: #fff; border: 1px solid rgba(20,32,52,.14);
  font: 600 12px/1 'Fira Sans Condensed', sans-serif; letter-spacing: .07em; text-transform: uppercase; }
.chk .hint { margin-left: auto; font: 400 10.5px/1 'Fira Mono', monospace; color: ${T.muted}; letter-spacing: 0; }
.seg { display: inline-grid; grid-auto-flow: column; border: 1px solid rgba(20,32,52,.42); background: #fff; }
.seg span { padding: 0 18px; height: 34px; display: grid; place-items: center; font: 600 12px/1 'Fira Sans Condensed', sans-serif; letter-spacing: .07em; text-transform: uppercase; color: ${T.text2}; border-right: 1px solid rgba(20,32,52,.14); }
.seg span:last-child { border-right: 0; }
.seg span.on { background: ${T.acc}; color: #fff; }
.chip { display: inline-flex; align-items: center; gap: 7px; font: 600 12px/1 'Fira Sans Condensed', sans-serif; letter-spacing: .07em; text-transform: uppercase; }
.res { display: flex; align-items: center; gap: 10px; height: 40px; padding: 0 14px; color: #fff; font: 700 15px/1 'Fira Sans Condensed', sans-serif; letter-spacing: .06em; text-transform: uppercase; }
.sw { display: flex; flex-direction: column; justify-content: flex-end; height: 112px; padding: 10px 12px; border: 1px solid rgba(20,32,52,.14); font: 500 12px/1.35 'Fira Mono', monospace; }
.sw b { font: 600 13px/1.2 'Fira Sans Condensed', sans-serif; letter-spacing: .05em; text-transform: uppercase; }
table.spec { border-collapse: collapse; width: 100%; background: #fff; border: 1px solid rgba(20,32,52,.14); }
table.spec th { text-align: left; font: 500 11px/1.2 'Fira Mono', monospace; letter-spacing: .08em; text-transform: uppercase; color: ${T.text2}; background: ${T.sheet2}; padding: 10px 14px; border-bottom: 1px solid rgba(20,32,52,.42); }
table.spec td { padding: 11px 14px; border-bottom: 1px solid rgba(20,32,52,.14); vertical-align: top; font-size: 14px; }
table.spec td.m { font: 400 13px/1.4 'Fira Mono', monospace; white-space: nowrap; }
ul.rules { margin: 0; padding: 0; list-style: none; counter-reset: r; }
ul.rules li { counter-increment: r; display: grid; grid-template-columns: 44px 1fr; padding: 11px 0; border-bottom: 1px solid rgba(20,32,52,.14); font-size: 15px; }
ul.rules li::before { content: counter(r, decimal-leading-zero); font: 500 13px/1.5 'Fira Mono', monospace; color: ${T.acc}; }
.frame { position: relative; margin-top: 22px; width: 1600px; height: 900px; background: ${T.bg}; outline: 1px solid rgba(20,32,52,.42); }
.cap { display: flex; gap: 16px; align-items: baseline; font: 600 20px/1 'Fira Sans Condensed', sans-serif; letter-spacing: .04em; text-transform: uppercase; }
.cap i { font: 500 14px/1 'Fira Mono', monospace; font-style: normal; color: ${T.acc}; }
.cap span { font: 400 14px/1 'Fira Mono', monospace; color: ${T.muted}; text-transform: none; letter-spacing: 0; }
`;

// ── заголовок листа
const header = `
<div style="height:480px; border:2px solid rgba(20,32,52,.42); background:#fff; display:grid; grid-template-columns: 1fr 1500px 1120px;">
  <div style="padding:46px 56px; border-right:1px solid rgba(20,32,52,.14);">
    <div class="lbl" style="font-size:14px; color:${T.text2}">Электронный образовательный ресурс · Мосты Москвы</div>
    <div class="cond" style="font-weight:800; font-size:132px; line-height:.95; margin:18px 0 10px; letter-spacing:.005em">МОСТОСТРОЙ 5.0</div>
    <div class="cond" style="font-weight:600; font-size:34px; text-transform:uppercase; letter-spacing:.04em">Интерфейс · UI-кит и экраны без 3D-сцены</div>
    <div style="font-size:18px; color:${T.text2}; margin-top:22px; max-width:1500px">Лист собран из настоящей вёрстки игры: экраны напечатаны в вектор без 3D-сцены, на её месте — нейтральный фон.
    Ниже — сравнение акцентных цветов, палитра и шрифты, компоненты во всех состояниях и раскадровки анимаций наведения. Обоснование — <span class="mono" style="font-size:15px">docs/ui-analysis-v5.md</span>.</div>
  </div>
  <div style="padding:40px 46px; border-right:1px solid rgba(20,32,52,.14);">
    <div class="blk-h">Решения версии 5.0</div>
    <ul class="rules">
      <li><div><b>Акцент — индиго ${T.acc}</b> вместо бордового. Действие и выбор больше не похожи на отказ (алый) и на красные мосты в 3D: ΔE до «отказа» 45 против 19 у бордового при любом виде цветового зрения.</div></li>
      <li><div><b>Шрифтовая шкала на шаг крупнее.</b> Подписи 11–13 px вместо 10–11 px: в 4.0 до двух третей текста на экране было набрано 10–11 px.</div></li>
      <li><div><b>Три приёма наведения</b> — заливка, метка, сдвиг стрелки — и три длительности: 120, 180, 320 мс. Вход быстрее выхода.</div></li>
      <li><div><b>Московские места:</b> пиктограммы кейсов, силуэт города в меню и узнаваемые ориентиры в 3D — МГУ, Кремль, храм Христа Спасителя, Москва-Сити.</div></li>
      <li><div><b>Пункт меню больше не меняет кегль и отступы</b> при наведении: заливка выезжает трансформацией и выходит за край списка, соседние пункты не сдвигаются.</div></li>
    </ul>
  </div>
  <div style="display:grid; grid-template-rows: repeat(6, 1fr); font-size:15px;">
    ${[['Лист', 'UI-кит и экраны'], ['Версия', '5.0 · «Мосты Москвы»'], ['Акцент', `Индиго ${T.acc}`], ['Шрифты', 'Fira Sans · Fira Sans Condensed · Fira Mono (OFL)'], ['Масштаб', '1:1 · 1 px = 0,75 pt · экран 1600 × 900'], ['Дата', '02.11.2026']]
      .map(([k, v], i) => `<div style="display:grid; grid-template-columns:200px 1fr; border-bottom:${i < 5 ? '1px solid rgba(20,32,52,.14)' : '0'}; align-items:center;">
        <span class="lbl" style="padding-left:26px">${k}</span><span style="padding:0 22px; font-weight:500">${v}</span></div>`).join('')}
  </div>
</div>`;

// ── 01. акцент: сравнение кандидатов
function candidateCard(k, w) {
  const fail = Math.min(...VISION.map((v) => deltaE(k.c, T.fail, v)));
  const failV = VISION.reduce((a, v) => (deltaE(k.c, T.fail, v) < deltaE(k.c, T.fail, a) ? v : a), 'normal');
  const st = worstDelta(k.c, STATE), fo = worstDelta(k.c, FORCE), br = worstDelta(k.c, BRIDGE);
  const rows = [
    ['Белый текст на акценте', `${f1(contrast('#FFFFFF', k.c))} : 1`, contrast('#FFFFFF', k.c) >= 7],
    ['ΔE до «отказа», худший вид зрения', `${f1(fail)} · ${VIS_RU[failV]}`, fail >= 30],
    ['ΔE до цветов состояний', `${f1(st.d)} · ${st.name}`, st.d >= 15],
    ['ΔE до цветов усилий', `${f1(fo.d)} · ${fo.name}`, fo.d >= 12],
    ['ΔE до цветов мостов в 3D', `${f1(br.d)} · ${br.name}`, br.d >= 12],
  ];
  return `<div class="sheet" style="width:${w}px; ${k.pick ? `outline:3px solid ${k.c}; outline-offset:-1px;` : ''}">
    <div style="height:150px; background:${k.c}; color:#fff; padding:22px 26px; display:flex; flex-direction:column; justify-content:space-between; position:relative">
      <div class="cond" style="font-weight:700; font-size:34px; text-transform:uppercase; letter-spacing:.03em">${k.id} · ${k.name}</div>
      <div class="mono" style="font-size:15px; opacity:.9">${k.c} · наведение ${k.hi} · нажатие ${k.lo}</div>
      ${k.note ? `<div class="mono" style="position:absolute; right:22px; top:24px; font-size:13px; letter-spacing:.1em; text-transform:uppercase; border:1.5px solid rgba(255,255,255,.85); padding:6px 10px">${k.note}</div>` : ''}
    </div>
    <div style="padding:24px 26px 10px;">
      <div class="lbl" style="margin-bottom:12px">Окно «Этот мост не подойдёт»: отказ и действие рядом</div>
      <div style="border:1px solid rgba(20,32,52,.14);">
        <div style="background:${T.fail}; color:#fff; height:34px; display:flex; align-items:center; gap:8px; padding:0 12px; font:600 12px/1 'Fira Sans Condensed'; letter-spacing:.08em; text-transform:uppercase">${ic('close', 15)} Этот мост не подойдёт</div>
        <div style="padding:14px; display:flex; gap:10px; justify-content:flex-end; background:#fff">
          <span class="btn sec" style="height:38px; min-width:0; padding:0 14px; font-size:11.5px">Всё равно испытать</span>
          <span class="btn pri" style="height:38px; min-width:0; padding:0 14px; background:${k.c}; font-size:11.5px">${ic('next', 14)} Выбрать другой тип</span>
        </div>
      </div>
      <table style="width:100%; border-collapse:collapse; margin-top:18px; font-size:14px">
        ${rows.map(([a, b, good]) => `<tr><td style="padding:9px 0; border-bottom:1px solid rgba(20,32,52,.14); color:${T.text2}">${a}</td>
          <td style="padding:9px 0; border-bottom:1px solid rgba(20,32,52,.14); text-align:right; font:500 13px 'Fira Mono'; color:${good ? T.text : T.failInk}">${b}${good ? '' : ' ▲'}</td></tr>`).join('')}
      </table>
    </div>
  </div>`;
}
const swatch = (c, role, w = 150, dark = null) => {
  const fg = dark ?? (contrast(c, '#FFFFFF') >= 3.2 ? '#fff' : T.text);
  return `<div class="sw" style="width:${w}px; background:${c}; color:${fg}"><b>${role}</b>${c.toUpperCase()}<span style="opacity:.8">${f1(contrast(c, '#FFFFFF'))}:1 к белому</span></div>`;
};
const sec1W = span(3), cardW = (sec1W - 3 * 40) / 4;
const sec1 = `
<div style="width:${sec1W}px; flex:none">
  <div class="sec-h"><i>01</i><b>Акцентный цвет</b><span>Акцент — только действие и выбор. Он должен читаться на белом и не путаться с алым «отказом», зелёным «надёжно», цветами усилий и красными мостами в 3D.</span></div>
  <div style="display:flex; gap:40px">${CANDIDATES.map((k) => candidateCard(k, cardW)).join('')}</div>
  <div style="font-size:14px; color:${T.text2}; margin-top:16px">ΔE2000 — различие цветов; ≥ 10 различимо сразу, ≥ 30 — далеко. Худший случай берётся по четырём видам зрения: обычное, протанопия, дейтеранопия, тританопия (модель Machado 2009). ▲ — слабое место кандидата.</div>
</div>`;
const sec2 = `
<div style="width:${span(2)}px; flex:none">
  <div class="sec-h"><i>02</i><b>Палитра и шрифты</b><span>Белый лист, текст тушью, один акцент.</span></div>
  <div style="display:grid; grid-template-columns: 1fr 1fr; gap:40px">
    <div>
      <div class="blk-h">Акцент <small>действие, выбор, фокус</small></div>
      <div style="display:flex; gap:8px; margin-bottom:26px">${swatch(T.acc, 'Акцент', 152)}${swatch(T.accHi, 'Наведение', 152)}${swatch(T.accLo, 'Нажатие', 152)}${swatch(T.accSoft, 'На заливке', 152)}${swatch('#EDEAF8', 'Тон выбора', 152, T.text)}</div>
      <div class="blk-h">Лист и текст</div>
      <div style="display:flex; gap:8px; margin-bottom:26px">${swatch(T.bg, 'Фон', 125, T.text)}${swatch(T.sheet2, 'Шапка', 125, T.text)}${swatch('#C9CED6', 'Линия 2 px', 125, T.text)}${swatch(T.muted, 'Подписи', 125)}${swatch(T.text2, 'Текст 2', 125)}${swatch(T.text, 'Текст', 125)}</div>
      <div class="blk-h">Состояния и усилия <small>не меняются</small></div>
      <div style="display:flex; gap:8px">${swatch(T.fail, 'Отказ', 125)}${swatch(T.warn, 'Предел', 125)}${swatch(T.ok, 'Надёжно', 125)}${swatch(T.compress, 'Сжатие', 125)}${swatch(T.tension, 'Растяжение', 125)}${swatch(T.force0, 'Нет усилия', 125)}</div>
    </div>
    <div>
      <div class="blk-h">Шрифтовая шкала <small>экран 1600 × 900; 4.0 → 5.0</small></div>
      <table class="spec">
        <tr><th>Роль</th><th>Образец</th><th>Шрифт</th><th>px</th></tr>
        ${[
          ['Заголовок листа', '<span class="cond" style="font-weight:700; font-size:26px; text-transform:uppercase">Крымский мост</span>', 'Condensed 700, прописные', '26'],
          ['Пункт меню', '<span class="cond" style="font-weight:600; font-size:22.5px; text-transform:uppercase; letter-spacing:.03em">Каталог мостов</span>', 'Condensed 600, +0,03 em', '22,5'],
          ['Название в строке', '<span class="cond" style="font-weight:600; font-size:14px; text-transform:uppercase; letter-spacing:.04em">Висячий мост</span>', 'Condensed 600, прописные', '12,5 → 14'],
          ['Текст статьи', '<span style="font-size:14px">Арка сжата и распирает опоры.</span>', 'Fira Sans 400', '12,5 → 13,5'],
          ['Подпись поля', '<span class="mono caps" style="font-size:11px">Пролёт · м</span>', 'Mono 400, прописные +0,1 em', '10 → 11'],
          ['Цифры', '<span class="mono" style="font-weight:500; font-size:14px">168 м · 30,0 кН/м</span>', 'Mono 500', '14'],
        ].map(([a, b, c, d]) => `<tr><td>${a}</td><td>${b}</td><td style="color:${T.text2}; font-size:13px">${c}</td><td class="m">${d}</td></tr>`).join('')}
      </table>
    </div>
  </div>
</div>`;

// ── 03. компоненты
const STATES5 = ['Обычное', 'Наведение', 'Нажатие', 'Фокус', 'Недоступна'];
const btnRow = (label, make) => `<tr><td style="padding:14px 10px 14px 0; font:600 13px 'Fira Sans Condensed'; text-transform:uppercase; letter-spacing:.06em; white-space:nowrap">${label}</td>${STATES5.map((s, i) => `<td style="padding:14px 10px">${make(i)}</td>`).join('')}</tr>`;
const pri = (i) => {
  const bg = [T.acc, T.accHi, T.accLo, T.accHi, '#D5D9E0'][i], col = i === 4 ? '#7D8899' : '#fff';
  return `<span class="btn pri ${i === 3 ? 'focus' : ''}" style="min-width:210px; background:${bg}; color:${col}">Рассчитать<span style="transform:translateX(${i === 1 || i === 3 ? 4 : 0}px)">${ic('next', 16)}</span></span>`;
};
const secb = (i) => `<span class="btn sec ${i === 3 ? 'focus' : ''}" style="min-width:210px; background:${['#fff', '#EBEDF0', '#DFE2E7', '#EBEDF0', '#fff'][i]}; color:${i === 4 ? '#9AA2AF' : T.text}; border-color:${i === 1 || i === 3 ? T.text : i === 4 ? 'rgba(20,32,52,.14)' : 'rgba(20,32,52,.42)'}">Всё равно испытать</span>`;
const txtb = (i) => `<span class="btn txt ${i === 3 ? 'focus' : ''}" style="color:${i === 4 ? '#9AA2AF' : i ? T.text : T.text2}"><span style="transform:translateX(${i === 1 || i === 3 ? -4 : 0}px)">${ic('back', 16)}</span>
  <span style="position:relative">Назад<span style="position:absolute; left:0; right:0; bottom:-6px; height:2px; background:currentColor; transform-origin:left; transform:scaleX(${i === 1 || i === 3 ? 1 : 0})"></span></span><kbd>Esc</kbd></span>`;
const hudb = (i) => `<span class="btn hud ${i === 3 ? 'focus' : ''}" style="background:${['#fff', '#EBEDF0', '#DFE2E7', '#EBEDF0', '#fff'][i]}; color:${i === 4 ? '#9AA2AF' : T.text}"><span style="transform:scale(${i === 1 || i === 3 ? 1.15 : 1})">${ic('stress', 17)}</span>Карта напряжений</span>`;
const menuItem = (st, overshoot = 53) => {
  const on = st === 'hover' || st === 'focus' || st === 'press';
  const fill = st === 'press' ? T.accLo : T.acc;
  return `<div class="mi ${st === 'focus' ? 'focus' : ''}" style="color:${on ? '#fff' : T.text}">
    ${on ? `<span class="fill" style="width:${480 + overshoot}px; background:${fill}"></span>` : ''}
    <span class="n" style="color:${on ? T.accSoft : T.text2}">02</span>Каталог мостов<span class="note" style="color:${on ? 'rgba(255,255,255,.8)' : T.muted}">10 типов</span></div>`;
};
const tab = (st) => `<span class="tab" style="background:${st === 'hover' ? '#EBEDF0' : st === 'active' ? '#EBEDF0' : '#fff'}; color:${st === 'default' ? T.text2 : T.text}; ${st === 'active' ? `box-shadow: inset 0 -3px 0 ${T.acc}` : ''}">
  <i style="color:${st === 'active' ? T.acc : T.muted}">03</i><b>Каталог мостов</b></span>`;
const row = (st) => {
  const active = st === 'active', hover = st === 'hover';
  return `<div class="row" style="background:${active ? '#EDEAF8' : hover ? '#F5F6F8' : '#fff'}; ${hover ? `box-shadow: inset 3px 0 0 ${T.acc}` : ''}">
    <div class="num" style="${active ? `background:${T.acc}; color:#fff; border-right-color:${T.acc}` : hover ? `color:${T.acc}` : ''}">07.</div>
    <div class="ric" style="transform:translateX(${hover ? 3 : 0}px)">${ic('br-suspension', 30)}</div>
    <div style="padding:8px 4px"><div class="rn">Висячий</div><div class="rd">Крымский мост, 1938</div></div>
    <div class="rv">до 2 000 м</div></div>`;
};
const quizOpt = (st) => {
  const map = { default: ['#fff', 'none', ''], hover: ['#F5F6F8', `inset 3px 0 0 ${T.acc}`, ''], right: ['rgba(18,134,90,.07)', `inset 3px 0 0 ${T.ok}`, T.ok], wrong: ['rgba(211,38,27,.07)', `inset 3px 0 0 ${T.fail}`, T.fail] };
  const [bg, sh, c] = map[st];
  const mark = st === 'right' ? `<span class="box" style="border-color:${T.ok}; background:${T.ok}; color:#fff">${ic('check', 11)}</span>` : st === 'wrong' ? `<span class="box" style="border-color:${T.fail}; background:${T.fail}; color:#fff">${ic('close', 11)}</span>` : '<span class="box"></span>';
  return `<div class="opt" style="background:${bg}; box-shadow:${sh}; color:${c || T.text}">${mark}Вантовых мостов тогда ещё не строили</div>`;
};
const chk = (st) => `<div class="chk" style="background:${st === 'hover' ? '#F5F6F8' : '#fff'}; box-shadow:${st === 'hover' ? `inset 3px 0 0 ${T.acc}` : 'none'}">
  <span class="box ${st === 'on' ? 'on' : ''}">${st === 'on' ? ic('check', 11) : ''}</span>Разборка моста<span class="hint">по слоям</span></div>`;
const caption = (t) => `<div class="lbl" style="margin:16px 0 8px">${t}</div>`;

const notice = `<div class="sheet" style="width:100%; box-shadow: 0 0 0 1px rgba(20,32,52,.06)">
  <div style="background:${T.fail}; color:#fff; height:38px; display:flex; align-items:center; gap:9px; padding:0 14px; font:600 13px/1 'Fira Sans Condensed'; letter-spacing:.08em; text-transform:uppercase">${ic('close', 16)}Этот мост не подойдёт</div>
  <div style="padding:16px 18px">
    <div class="cond" style="font-weight:700; font-size:20px; text-transform:uppercase">Балочный железобетонный мост</div>
    <div class="lbl" style="margin:6px 0 12px">Кейс: Садовое кольцо через Москву-реку</div>
    <div style="font-size:13.5px; line-height:1.45"><b style="color:${T.failInk}">— Длина пролёта.</b> В учебной модели балочный мост перекрывает не более 60 м, а здесь 168 м — и поставить промежуточные опоры невозможно.</div>
    <div style="font-size:13.5px; line-height:1.45; margin-top:8px"><b style="color:${T.failInk}">— Прочность.</b> Погонная нагрузка 30,0 кН/м превышает несущую способность пролётного строения (19,6 кН/м).</div>
    <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:16px">
      <span class="btn sec" style="height:40px; min-width:0; padding:0 16px">Всё равно испытать</span>
      <span class="btn pri" style="height:40px; min-width:0; padding:0 16px">${ic('next', 15)}Выбрать другой тип</span></div>
  </div></div>`;
const prewarn = `<div style="display:flex; gap:10px; align-items:flex-start; padding:12px 14px; background:rgba(211,38,27,.07); box-shadow: inset 3px 0 0 ${T.fail}; font-size:13px; color:${T.failInk}">
  <span style="color:${T.fail}">${ic('warning', 17)}</span><span><b>Не подойдёт:</b> длина пролёта, прочность. Выберите другой тип или испытайте и посмотрите на отказ.</span></div>`;
const bridgeIcons = ['br-beam', 'br-truss', 'br-cantilever', 'br-frame', 'br-arch', 'br-tiedarch', 'br-suspension', 'br-cable', 'br-bascule', 'br-pontoon'];
const bridgeNames = ['Балочный', 'Ферменный', 'Консольный', 'Рамный', 'Арочный', 'Арочный с ездой понизу', 'Висячий', 'Вантовый', 'Разводной', 'Понтонный'];
const uiIcons = Object.keys(ICONS).filter((n) => !isGameIcon(n));
const gameIcons = Object.keys(ICONS).filter((n) => isGameIcon(n) && !n.startsWith('br-'));

const sec3 = `
<div class="section">
  <div class="sec-h"><i>03</i><b>Компоненты и состояния</b><span>Состояния показаны статично; как они сменяют друг друга — в разделе 04. Фокус с клавиатуры выглядит как наведение плюс рамка 2 px.</span></div>
  <div style="display:grid; grid-template-columns: ${COL * 2 + GAP}px ${COL}px ${COL}px ${COL}px; gap:${GAP}px">
    <div>
      <div class="blk-h">Кнопки</div>
      <table style="border-collapse:collapse"><tr><td></td>${STATES5.map((s) => `<td class="lbl" style="padding:0 10px 6px">${s}</td>`).join('')}</tr>
        ${btnRow('Основная', pri)}${btnRow('Контурная', secb)}${btnRow('Текстовая', txtb)}${btnRow('Кнопка панели', hudb)}</table>
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:60px; margin-top:34px">
        <div><div class="blk-h">Уведомление <small>одна акцентная кнопка</small></div>${notice}</div>
        <div><div class="blk-h">Итоги и предупреждения</div>
          <div style="display:flex; flex-direction:column; gap:12px">
            <div class="res" style="background:${T.ok}">${ic('ok', 18)}Надёжно<span style="margin-left:auto; letter-spacing:.2em">★★★</span></div>
            <div class="res" style="background:${T.warn}">${ic('warning', 18)}На пределе<span style="margin-left:auto; letter-spacing:.2em">★★☆</span></div>
            <div class="res" style="background:${T.fail}">${ic('fail', 18)}Не подходит</div>
            ${prewarn}
            <div style="display:flex; gap:28px; padding:14px; background:#fff; border:1px solid rgba(20,32,52,.14)">
              <span class="chip" style="color:${T.ok}">${ic('check', 15)}Лучший выбор</span>
              <span class="chip" style="color:${T.warn}">${ic('warning', 15)}Хуже</span>
              <span class="chip" style="color:${T.fail}">${ic('close', 15)}Не подходит</span>
              <span class="chip" style="color:${T.acc}; margin-left:auto; box-shadow: inset 3px 0 0 ${T.acc}; padding-left:12px">Ваш выбор</span></div>
          </div></div>
      </div>
    </div>
    <div>
      <div class="blk-h">Пункт главного меню</div>
      ${['default', 'hover', 'press', 'focus'].map((s, i) => `${caption(['Обычное', 'Наведение · заливка выходит за край на 4rem', 'Нажатие', 'Фокус с клавиатуры'][i])}<div class="mlist">${menuItem(s)}</div>`).join('')}
      <div class="blk-h" style="margin-top:40px">Закладки разделов</div>
      <div style="display:flex; gap:14px; align-items:flex-start">${['default', 'hover', 'active'].map((s, i) => `<div>${caption(['Обычная', 'Наведение', 'Текущая'][i])}${tab(s)}</div>`).join('')}</div>
    </div>
    <div>
      <div class="blk-h">Строка списка <small>кейсы, каталог, теория</small></div>
      <div class="grp"><span>Висячие и вантовые</span><span>2</span></div>
      ${['default', 'hover', 'active'].map((s, i) => `${caption(['Обычная', 'Наведение · метка 3 px, номер и сдвиг пиктограммы', 'Выбранная'][i])}${row(s)}`).join('')}
      <div class="blk-h" style="margin-top:40px">Переключатель</div>
      <div class="seg"><span>Низкое</span><span class="on">Высокое</span><span>Ультра</span></div>
    </div>
    <div>
      <div class="blk-h">Вариант ответа в тесте</div>
      ${['default', 'hover', 'right', 'wrong'].map((s, i) => `${caption(['Обычный', 'Наведение', 'Верно', 'Неверно'][i])}${quizOpt(s)}`).join('')}
      <div class="blk-h" style="margin-top:40px">Флажок-строка</div>
      ${['off', 'hover', 'on'].map((s, i) => `${caption(['Выключен', 'Наведение', 'Включён'][i])}${chk(s)}`).join('')}
    </div>
  </div>
  <div style="display:grid; grid-template-columns: ${COL * 2 + GAP}px 1fr; gap:${GAP}px; margin-top:56px">
    <div><div class="blk-h">Пиктограммы мостов <small>профиль «вид в створе», 48 × 48</small></div>
      <div style="display:grid; grid-template-columns: repeat(10, 1fr); gap:10px">${bridgeIcons.map((n, i) => `<div class="sheet" style="padding:16px 8px 12px; display:flex; flex-direction:column; align-items:center; gap:10px">${ic(n, 72)}<span class="lbl" style="text-align:center; color:${T.text2}">${bridgeNames[i]}</span></div>`).join('')}</div></div>
    <div><div class="blk-h">Пиктограммы интерфейса <small>24 × 24, линия 1,6</small></div>
      <div style="display:grid; grid-template-columns: repeat(24, 1fr); gap:6px">${uiIcons.concat(gameIcons).map((n) => `<div class="sheet" style="height:56px; display:grid; place-items:center" title="${n}">${ic(n, 26)}</div>`).join('')}</div></div>
  </div>
</div>`;

// ── 04. анимации наведения: раскадровки
const frameT = (t, total, ease) => ease(Math.min(1, t / total));
const storyboard = (title, sub, times, render, wFrame) => `
  <div style="margin-bottom:46px">
    <div class="blk-h">${title} <small>${sub}</small></div>
    <div style="display:flex; gap:24px; align-items:flex-end">${times.map((t) => `<div style="width:${wFrame}px">
      <div style="height:84px; display:flex; align-items:center; background:#F7F8FA; padding:0 12px">${render(t)}</div>
      <div class="mono" style="font-size:13px; margin-top:10px; display:flex; justify-content:space-between; border-top:1px solid rgba(20,32,52,.42); padding-top:8px"><b style="font-weight:500">${t} мс</b><span style="color:${T.muted}">${render.label(t)}</span></div></div>`).join('')}</div>
  </div>`;
const menuAt = (t) => {
  const p = frameT(t, 320, easeOut), q = frameT(t, 180, easeOut);
  return `<div class="mlist" style="border-top:0; width:480px"><div class="mi" style="color:${mix(T.text, '#FFFFFF', q)}; border-bottom:0">
    <span class="fill" style="width:${(533 * p).toFixed(1)}px; background:${T.acc}"></span>
    <span class="n" style="color:${mix(T.text2, T.accSoft, q)}">02</span>Каталог мостов<span class="note" style="color:${mix(T.muted, '#E6E1F7', q)}">10 типов</span></div></div>`;
};
menuAt.label = (t) => `заливка ${Math.round(frameT(t, 320, easeOut) * 100)} %`;
const btnAt = (t) => { const p = frameT(t, 180, easeOut); return `<span class="btn pri" style="min-width:230px; background:${mix(T.acc, T.accHi, p)}">Рассчитать<span style="transform:translateX(${(4 * p).toFixed(2)}px)">${ic('next', 16)}</span></span>`; };
btnAt.label = (t) => `стрелка +${f1(4 * frameT(t, 180, easeOut))} px`;
const rowAt = (t) => {
  const p = frameT(t, 180, easeOut);
  return `<div class="row" style="width:100%; background:${mix('#FFFFFF', '#F5F6F8', p)}; box-shadow: inset ${(3 * p).toFixed(2)}px 0 0 ${T.acc}; border:1px solid rgba(20,32,52,.14)">
    <div class="num" style="color:${mix(T.text2, T.acc, p)}">07.</div><div class="ric" style="transform:translateX(${(3 * p).toFixed(2)}px)">${ic('br-suspension', 30)}</div>
    <div style="padding:8px 4px"><div class="rn">Висячий</div></div><div class="rv">до 2 000 м</div></div>`;
};
rowAt.label = (t) => `метка ${f1(3 * frameT(t, 180, easeOut))} px`;
const curve = (ease, color) => { let d = ''; for (let i = 0; i <= 60; i++) { const x = i / 60; d += `${i ? 'L' : 'M'}${(x * 300).toFixed(1)} ${(300 - ease(x) * 300).toFixed(1)}`; } return `<path d="${d}" fill="none" stroke="${color}" stroke-width="3"/>`; };
const sec4 = `
<div class="section">
  <div class="sec-h"><i>04</i><b>Анимации наведения</b><span>Три приёма на весь интерфейс. Анимируются только трансформация, цвет, фон и тень: размеры, отступы и кегль не меняются, поэтому вёрстка не прыгает.</span></div>
  <div style="display:grid; grid-template-columns: ${span(3)}px 1fr; gap:${GAP}px">
    <div>
      ${storyboard('Приём 1 · Заливка', 'пункт главного меню · 320 мс, ease-out; цвет текста — 180 мс', [0, 40, 80, 140, 320], menuAt, 610)}
      ${storyboard('Приём 2 · Сдвиг стрелки', 'основная кнопка · 180 мс, ease-out', [0, 30, 60, 100, 180], btnAt, 610)}
      ${storyboard('Приём 3 · Метка', 'строка списка, вариант теста, флажок · 180 мс, ease-out', [0, 30, 60, 100, 180], rowAt, 610)}
    </div>
    <div style="display:grid; grid-template-columns: 1fr 380px; gap:50px; align-content:start">
      <div>
        <div class="blk-h">Длительности и кривые</div>
        <table class="spec">
          <tr><th>Токен</th><th>Время</th><th>Где</th></tr>
          <tr><td class="m">--t-1</td><td class="m">120 мс</td><td>нажатие, цвет иконки</td></tr>
          <tr><td class="m">--t-2</td><td class="m">180 мс</td><td>наведение: вход (ease-out)</td></tr>
          <tr><td class="m">--t-3</td><td class="m">320 мс</td><td>наведение: выход (ease-in-out); заливка пункта меню; раскрытие строки</td></tr>
          <tr><td class="m">--t-4</td><td class="m">550 мс</td><td>выезд панелей, смена экранов</td></tr>
        </table>
        <div class="blk-h" style="margin-top:34px">Правила</div>
        <ul class="rules">
          <li><div>Вход быстрее выхода: отклик сразу, уход мягкий — курсор, пробегающий по списку, не оставляет мерцания.</div></li>
          <li><div>Фокус с клавиатуры = наведение + рамка 2 px акцентом.</div></li>
          <li><div>Наведение — только для мыши: <span class="mono" style="font-size:13px">@media (hover: hover)</span>; на сенсорном экране — только нажатие.</div></li>
          <li><div>При <span class="mono" style="font-size:13px">prefers-reduced-motion</span> движения нет, меняется только цвет.</div></li>
          <li><div>Отказ (алый) не подсвечивается наведением и не анимируется — он не действие.</div></li>
        </ul>
      </div>
      <div>
        <svg width="380" height="380" viewBox="-50 -20 380 380" style="background:#fff; border:1px solid rgba(20,32,52,.14)">
          <path d="M0 0V300H300" fill="none" stroke="${T.text}" stroke-width="1.5"/>
          ${[0.25, 0.5, 0.75].map((v) => `<path d="M0 ${300 - v * 300}H300M${v * 300} 300V0" stroke="rgba(20,32,52,.12)"/>`).join('')}
          ${curve(easeOut, T.acc)}${curve(easeInOut, T.text2)}
          <text x="150" y="330" text-anchor="middle" font-family="Fira Mono" font-size="13" fill="${T.muted}">время →</text>
          <text x="-14" y="150" text-anchor="middle" font-family="Fira Mono" font-size="13" fill="${T.muted}" transform="rotate(-90 -14 150)">прогресс →</text>
        </svg>
        <div style="font-size:14px; margin-top:12px"><span style="color:${T.acc}; font-weight:600">━ ease-out</span> <span class="mono" style="font-size:12px">(.2, .8, .2, 1)</span> — вход<br>
        <span style="color:${T.text2}; font-weight:600">━ ease-in-out</span> <span class="mono" style="font-size:12px">(.4, 0, .2, 1)</span> — выход</div>
      </div>
    </div>
  </div>
</div>`;

// ── 05. экраны (рамки-места; содержимое вставляет tools/ui-compose.py)
const SCREENS = [
  ['01-menu', 'Главное меню', 'наведение на пункт'], ['02-cases', 'Кейсы', 'Садовое кольцо'], ['03-catalog-pick', 'Каталог мостов', 'выбор типа для кейса'],
  ['04-notice', 'Уведомление', 'тип не подойдёт'], ['05-build-setup', 'Конструктор', 'этап выбора'], ['06-result-fail', 'Результат', 'отказ'],
  ['07-result-ok', 'Результат', 'надёжно'], ['08-analysis', 'Разбор кейса', 'все 10 типов'], ['09-theory', 'Теория', 'глава «Мосты Москвы»'], ['10-settings', 'Настройки', 'графика'],
];
const sec5 = `
<div class="section">
  <div class="sec-h"><i>05</i><b>Экраны без 3D-сцены</b><span>Вёрстка игры с темой 5.0, напечатанная в вектор. Область 3D-сцены оставлена пустой.</span></div>
  <div style="display:grid; grid-template-columns: repeat(5, ${COL}px); gap: 90px ${GAP}px">
  ${SCREENS.map(([id, t, s], i) => `<div><div class="cap"><i>${String(i + 1).padStart(2, '0')}</i>${t}<span>${s}</span></div><div class="frame" data-id="${id}"></div></div>`).join('')}
  </div>
</div>`;

const html = `<!doctype html><html lang="ru"><head><meta charset="utf-8"><title>МОСТОСТРОЙ 5.0 — интерфейс</title><style>${CSS}</style></head>
<body><div id="board" style="width:${W}px; padding:${M}px ${M}px 70px">
${header}<div class="section" style="display:flex; gap:${GAP}px">${sec1}${sec2}</div>${sec3}${sec4}${sec5}
<div class="mono" style="margin-top:70px; display:flex; justify-content:space-between; align-items:center; font-size:12px; color:${T.muted}">МОСТОСТРОЙ 5.0 · tools/ui-board.mjs
${LOGO_MARK.replace('class="logo-mark"', `style="width:48px; height:48px; color:${T.acc}"`)}</div>
</div></body></html>`;

const htmlPath = `${TMP}/board.html`;
writeFileSync(htmlPath, html);
const b = await launch();
const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto(pathToFileURL(htmlPath).href);
await p.evaluate(() => document.fonts.ready);
const H = await p.evaluate(() => Math.ceil(document.getElementById('board').getBoundingClientRect().height));
const frames = await p.evaluate(() => [...document.querySelectorAll('.frame')].map((e) => { const r = e.getBoundingClientRect(); return { id: e.dataset.id, x: Math.round(r.left), y: Math.round(r.top) }; }));
await p.addStyleTag({ content: `@page { size: ${W}px ${H}px; margin: 0 } html, body { height: ${H}px; overflow: hidden }` });
await p.pdf({ path: `${TMP}/board.pdf`, width: `${W}px`, height: `${H}px`, printBackground: true, pageRanges: '1', margin: { top: 0, right: 0, bottom: 0, left: 0 } });
await b.close();

const layout = { width: W, height: H, screens: frames.filter((s) => existsSync(`${SCREENS_DIR}/${s.id}.pdf`)).map((s) => ({ ...s, pdf: `${SCREENS_DIR}/${s.id}.pdf` })) };
writeFileSync(`${TMP}/layout.json`, JSON.stringify(layout, null, 1));
execFileSync('python3', ['tools/ui-compose.py', `${TMP}/board.pdf`, `${TMP}/layout.json`, OUT], { stdio: 'inherit' });
console.log(`Готово: ${OUT} · ${W} × ${H} px · экранов: ${layout.screens.length}`);
