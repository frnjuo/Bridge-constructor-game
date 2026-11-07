// Контроллер интерфейса: экраны, состояние игры, связь с 3D-сценой и расчётом.
// Оформление версии 3 «Синька · Штамп» (docs/style-guide-v3.md): экраны — чертёжные листы со штампом,
// списки — ведомости; в конструкторе — колонки «Тип моста · Этап» и «Параметры · Результат · Замечания»,
// кадр с угловыми метками и размерной линией, штамп HUD с кнопкой «Рассчитать».
import * as THREE from 'three';
import { icon, injectSprite, LOGO_MARK, SKYLINE } from './icons.js';
import { LOCATIONS, GROUND, PURPOSES, locationById, purposeById } from '../data/locations.js';
import { BRIDGES, GROUPS, bridgeById } from '../data/bridges.js';
import { LOADS, INTENSITY, loadById } from '../data/loads.js';
import { THEORY, theoryById } from '../data/theory.js';
import { calculate, fmt, fmtFlow, plural, BALL, formatCost, STATUS } from '../core/calc.js';
import { spanLayout } from '../core/calc.js';
import { animate, ease, clock } from '../core/clock.js';
import { bridgeUniforms } from '../world/materials.js';
import { createLocationWorld } from '../world/locationScene.js';
import { createShowroom } from '../world/showroom.js';
import { sound, setSoundPrefs } from './sound.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

const STORAGE_KEY = 'mostostroy-progress-v4';
const THEORY_KEY = 'mostostroy-theory-v1';

// пройденные главы и ответы теста (только существующие главы)
function loadTheory() {
  try {
    const t = JSON.parse(localStorage.getItem(THEORY_KEY)) || {};
    const ok = (id) => THEORY.some((c) => c.id === id);
    return { read: (t.read || []).filter(ok), quiz: Object.fromEntries(Object.entries(t.quiz || {}).filter(([id]) => ok(id))) };
  } catch {
    return { read: [], quiz: {} };
  }
}
const RED = new THREE.Color(1.0, 0.03, 0.02);
const GREEN = new THREE.Color(0.1, 1.0, 0.45);
const AMBER = new THREE.Color(1.0, 0.62, 0.05);
const CYAN = new THREE.Color(0.25, 0.85, 1.0);

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
const num2 = (i) => `${String(i + 1).padStart(2, '0')}.`;
const starsHtml = (n, total = 3) =>
  `<span class="stars">${Array.from({ length: total }, (_, i) => icon('star', i < n ? 'on' : 'off')).join('')}</span>`;
const diffHtml = (n) => `<span class="diff">${[1, 2, 3, 4].map((i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`;
// u > 1 — всегда больше 100 %, чтобы «100 %» не означало отказ
const pct = (u) => `${u > 1 ? Math.max(101, Math.round(u * 100)) : Math.round(u * 100)}%`;
const uColor = (u) => (u > 1 ? 'var(--fail)' : u > 0.8 ? 'var(--warn)' : 'var(--ok)');
// строка панели свойств: метка … [значение | ед.]; bar — доля для тонкой шкалы внутри поля
// длинное слово в поле значения («суглинок») — плотнее, чтобы не обрезалось на малых экранах
const prop = (label, value, unit = '', { cls = '', bar = null } = {}) =>
  `<div class="prop ${cls} ${String(value).replace(/<[^>]*>/g, '').length > 7 ? 'long' : ''}"><span class="pl">${label}</span><span class="pv">${value}${
    bar === null ? '' : `<i style="width:${Math.round(clamp(bar, 0.04, 1) * 100)}%"></i>`
  }</span><span class="pu">${unit}</span></div>`;

// Размерная линия чертежа: выносные линии, засечки 45° и подпись в разрыве
const rowsHead = (...cols) => `<div class="rows-head">${cols.map((c) => `<span>${c}</span>`).join('')}</div>`;
const dimLine = (t) => `<div class="dim"><s class="l"></s><s class="r"></s><b></b><b></b><span>${t}</span></div>`;

// Ракурс главного меню: висячий мост пролива в нижней трети кадра, над ним — название и меню
// главное меню: Крымский мост над Москвой-рекой (кейс «Садовое кольцо»)
export const MENU_CAM = { pos: new THREE.Vector3(-34, 22, 132), target: new THREE.Vector3(6, 34, 0) };
const MENU_CASE = 'krymsky';
// поезда метро на макете — тот же состав, что и для железной дороги
const trafficKind = (load) => (load.rail ? 'rail' : load.id);

// кадр конструктора (rem): отступ от колонок, верх и низ, длина угловых меток, вынос размерной линии
const FRAME = { x: 2.5, top: 6.2, bottom: 11, a: 3, dim: 1.5 };
// номера листов в штампе (06 — настройки)
const SHEET = { menu: '01', locations: '02', library: '03', theory: '04', build: '05' };
const CALC_STEPS = ['Сбор нагрузок', 'Статический расчёт', 'Проверка прочности', 'Прогиб и жёсткость', 'Ветер и сейсмика', 'Основания и опоры'];
const STAGES = ['Кейс', 'Тип моста', 'Нагрузка', 'Расчёт'];

// Настройки (оформление как в референсе: категории карточками и строки параметров).
// Значения строк — в PREFS_DEFAULT; правки копятся в черновике и вступают в силу по «Применить».
const SETTINGS = [
  {
    id: 'control',
    name: 'Управление',
    icon: 'set-control',
    desc: 'Камера, мышь и чувствительность',
    rows: [
      { id: 'rotBtn', k: 'Вращение камеры', type: 'select', opts: ['Левая кнопка', 'Правая кнопка'] },
      { id: 'panBtn', k: 'Сдвиг камеры', type: 'select', opts: (p) => [p.rotBtn ? 'Левая кнопка' : 'Правая кнопка', 'Средняя кнопка'] },
      { k: 'Масштаб', type: 'text', v: 'Колесо мыши' },
      { id: 'sens', k: 'Чувствительность', type: 'range' },
      { id: 'invertY', k: 'Инверсия по вертикали', type: 'check' },
    ],
    info: ['Вращение камеры', 'Зажмите кнопку мыши и ведите курсор, чтобы осмотреть местность и мост со всех сторон.', 'Колесо мыши приближает камеру к конструкции.'],
  },
  {
    id: 'graphics',
    name: 'Графика',
    icon: 'set-graphics',
    desc: 'Качество, сглаживание и тени',
    rows: [
      { id: 'quality', k: 'Качество графики', type: 'select', opts: ['Среднее', 'Высокое', 'Ультра'] },
      { id: 'aa', k: 'Сглаживание', type: 'select', opts: ['Выкл', 'MSAA 2×', 'MSAA 4×'] },
      { id: 'shadows', k: 'Тени', type: 'select', opts: ['Низкие', 'Средние', 'Высокие'] },
      { id: 'autoRotate', k: 'Автовращение камеры', type: 'check' },
      { id: 'hints', k: 'Подсказки при выборе', type: 'check' },
    ],
    info: ['Качество графики', 'Среднее — для ноутбуков и слабых видеокарт.', 'Высокое — чёткая картинка без лишней нагрузки.', 'Ультра — рендер в повышенном разрешении, самые гладкие края моделей.'],
  },
  {
    id: 'audio',
    name: 'Звук',
    icon: 'set-sound',
    desc: 'Громкость и сигналы',
    rows: [
      { id: 'volume', k: 'Общая громкость', type: 'range' },
      { id: 'uiSound', k: 'Звуки интерфейса', type: 'check' },
      { id: 'calcSound', k: 'Сигналы расчёта', type: 'check' },
    ],
    info: ['Общая громкость', 'Регулирует все звуки игры: щелчки кнопок и сигналы результата расчёта — короткий аккорд при успехе и низкий гудок при отказе моста.'],
  },
  {
    id: 'about',
    name: 'Об игре',
    icon: 'set-about',
    desc: 'Аудитория, язык и версия',
    rows: [
      { k: 'Аудитория', type: 'text', v: '7–11 классы, вузы' },
      { k: 'Язык', type: 'text', v: 'Русский' },
      { k: 'Версия', type: 'text', v: '3.0' },
    ],
    info: ['Мостострой', 'Электронный образовательный ресурс для учащихся 7–11 классов и студентов строительных специальностей.', 'Расчёт — упрощённая учебная модель.'],
  },
];
const PREFS_KEY = 'mostostroy-settings-v2';
const PREFS_DEFAULT = { rotBtn: 0, panBtn: 0, sens: 0.6, invertY: false, quality: 1, aa: 2, shadows: 2, autoRotate: true, hints: true, volume: 0.7, uiSound: true, calcSound: true };
const rowOpts = (r, p) => (typeof r.opts === 'function' ? r.opts(p) : r.opts);

const GLOSSARY = [
  ['Пролёт', 'расстояние между соседними опорами моста.'],
  ['Распор', 'горизонтальная сила, с которой арка давит на берега.'],
  ['Пилон', 'высокая опора, к которой крепятся ванты или кабели.'],
  ['Прогиб', 'вертикальное перемещение пролёта под нагрузкой.'],
  ['Запас прочности', 'во сколько раз несущая способность больше нагрузки.'],
  ['Створ', 'линия, по которой мост пересекает реку.'],
];

export function createApp(engine, { demo = false } = {}) {
  injectSprite();
  // шрифты загружаются заранее — иначе часть текста ждала бы их при первом показе экрана
  try {
    for (const f of ['500 1em "Fira Sans Condensed"', '600 1em "Fira Sans Condensed"', '700 1em "Fira Sans Condensed"', '800 1em "Fira Sans Condensed"', 'italic 500 1em "Fira Sans Condensed"', '400 1em "Fira Sans"', '500 1em "Fira Sans"', '600 1em "Fira Sans"', '400 1em "Fira Mono"', '500 1em "Fira Mono"'])
      document.fonts.load(f, 'AБ').catch(() => {});
  } catch {
    /* FontFaceSet недоступен */
  }
  const ui = $('#ui');
  const fadeEl = $('#fade');
  let vignette = null; // создаётся вместе с разметкой ниже

  const state = {
    screen: null,
    locId: 'krymsky',
    bridgeId: null,
    loadId: 'trucks',
    intensity: 'mid',
    libBridge: 'suspension',
    libForces: false,
    theoryId: 'forces',
    phase: 'setup',
    result: null,
    stressMap: false,
    // в презентации и на скриншотах первая глава уже пройдена (с верным ответом в тесте)
    quiz: demo ? { history: theoryById('history').quiz.answer } : loadTheory().quiz,
    read: new Set(demo ? ['history'] : loadTheory().read),
    progress: demo ? { ped: 3, mck: 2 } : loadProgress(),
    pickFor: null, // кейс, для которого игрок выбирает тип моста в каталоге
    libExplode: false,
    backTo: 'menu',
    setCat: 'graphics',
    prefs: demo ? { ...PREFS_DEFAULT } : loadPrefs(),
    draft: null, // копия настроек, пока открыт экран «Настройки»
  };

  const worlds = new Map();
  let showroom = null;
  const getWorld = (id) => {
    if (!worlds.has(id)) worlds.set(id, createLocationWorld(locationById(id), engine.renderer));
    return worlds.get(id);
  };
  const getRoom = () => (showroom ||= createShowroom(engine.renderer));

  const fx = { mode: 'none', t0: 0 };
  let busy = false;

  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      return {};
    }
  }
  function loadPrefs() {
    try {
      return { ...PREFS_DEFAULT, ...JSON.parse(localStorage.getItem(PREFS_KEY)) };
    } catch {
      return { ...PREFS_DEFAULT };
    }
  }
  function applyPrefs() {
    const p = state.prefs;
    engine.configure({
      quality: p.quality,
      samples: [0, 2, 4][p.aa],
      shadowSize: [512, 1024, 2048][p.shadows],
      autoRotate: p.autoRotate,
      rotateButton: p.rotBtn ? 'right' : 'left',
      panButton: p.panBtn ? 'middle' : 'other',
      sensitivity: p.sens,
      invertY: p.invertY,
    });
    setSoundPrefs({ volume: demo ? 0 : p.volume, ui: p.uiSound, calc: p.calcSound });
    document.body.classList.toggle('no-hints', !p.hints);
  }
  function saveProgress() {
    if (demo) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch {
      /* хранилище недоступно — прогресс живёт до перезагрузки */
    }
  }
  const totalStars = () => Object.values(state.progress).reduce((a, b) => a + b, 0);
  const rank = () => (totalStars() < 6 ? 'Инженер-стажёр' : totalStars() < 12 ? 'Инженер II категории' : 'Главный инженер');

  // ────────────────────────────── разметка
  // Оформление 3.0 «Синька · Штамп»: экран — чертёжный лист, навигация — в штампе справа внизу
  const footBack = (act = 'go" data-to="menu') => `<button class="txt-btn" data-act="${act}">${icon('back')}Назад<kbd>Esc</kbd></button>`;
  const primary = (attrs, text) => `<button class="txt-btn primary" ${attrs}>${text}${icon('next')}</button>`;
  const viewHint = `<div class="view-hint"><b>Вид А</b>${icon('orbit')}Зажмите кнопку мыши, чтобы осмотреть</div>`;
  ui.innerHTML = `
    <div id="sheet" aria-hidden="true"></div>
    <div class="screen" id="scr-menu">
      <div class="scrim"></div>
      <div class="menu-center">
        <div class="menu-kicker">Электронный образовательный ресурс · Мосты Москвы</div>
        <div class="menu-head"><div class="wordmark menu-word">Мостострой</div>${dimLine('Типология мостов на реальных московских кейсах')}</div>
        <nav class="menu-list">
          <button class="menu-item" data-act="go" data-to="locations">Кейсы<span class="mi-note">${LOCATIONS.length} ${plural(LOCATIONS.length, ['кейс', 'кейса', 'кейсов'])}</span></button>
          <button class="menu-item" data-act="go" data-to="library">Каталог мостов<span class="mi-note">${BRIDGES.length} ${plural(BRIDGES.length, ['тип', 'типа', 'типов'])}</span></button>
          <button class="menu-item" data-act="go" data-to="theory">Теория<span class="mi-note">${THEORY.length} ${plural(THEORY.length, ['глава', 'главы', 'глав'])}</span></button>
          <button class="menu-item" data-act="settings">Настройки<span class="mi-note">—</span></button>
        </nav>
        <div class="menu-skyline">${SKYLINE}<span>Кремль · храм Христа Спасителя · МГУ · Академия наук · Москва-Сити · Серебряный бор</span></div>
      </div>
      <div class="tblock tb-menu"><div class="corner-logo">${LOGO_MARK}</div><div class="corner bl" id="menu-stats"></div></div>
    </div>

    <div class="screen" id="scr-locations">
      <div class="side-l rows scroll" id="loc-list"></div>
      <div class="side-r props" id="loc-details"></div>
      ${viewHint}
      <div class="foot">${footBack()}${primary('data-act="pick-start"', 'Выбрать тип моста')}</div>
    </div>

    <div class="screen" id="scr-library">
      <div class="side-l rows scroll" id="lib-list"></div>
      <div class="side-r props" id="lib-details"></div>
      <div class="explode-labels" id="explode-labels"></div>
      ${viewHint}
      <div class="foot">${footBack()}<span id="lib-primary">${primary('data-act="lib-theory"', 'Подробнее в теории')}</span></div>
    </div>

    <div class="screen" id="scr-theory">
      <div class="veil"></div>
      <div class="ch-col scroll" id="th-list"></div>
      <div class="article scroll" id="th-article"></div>
      <div class="side-r props" id="th-side"></div>
      <div class="foot">${footBack('back')}${primary('data-act="chapter" data-id="" id="th-next"', 'Следующая глава')}</div>
    </div>

    <div class="screen" id="scr-build">
      <div class="vignette" id="vignette"></div>
      <svg class="hud-frame" id="hud-frame" aria-hidden="true"></svg>
      <button class="menu-tab" data-act="go" data-to="menu">${icon('back')}Меню<kbd>Esc</kbd></button>
      <div class="hud-top" id="hud-top"></div>
      <div class="tools" id="build-left">
        <div class="kicker"><i>1.</i>Тип моста</div>
        <div class="tool-grid" id="bridge-grid"></div>
        <div class="tool-name" id="tool-name"></div>
      </div>
      <div class="stage-panel" id="stepper"></div>
      <div class="props hud-props" id="build-right"></div>
      <div class="hud-r"><div class="props hud-props hidden" id="result"></div><div class="risk hidden" id="risk"></div></div>
      <div class="place-hint" id="place-hint"><div class="xh"></div><div class="t">Выберите тип моста</div><div class="s">Модель появится над препятствием</div></div>
      <div class="hud-chips" id="hud-chips"></div>
      <div class="legend hidden" id="stress-legend"><span>Низкие</span><i class="ramp"></i><span>Предельные напряжения</span></div>
      <div class="ctrl" id="ctrl"></div>
    </div>

    <nav class="tabs hidden" id="tabs" aria-label="Разделы">${[
      ['locations', 'Кейсы'],
      ['library', 'Каталог мостов'],
      ['theory', 'Теория'],
    ]
      .map(([to, t]) => `<button class="sheet-tab" data-act="go" data-to="${to}"><i>${SHEET[to]}</i><span>${t}</span></button>`)
      .join('')}</nav>

    <header class="head hidden" id="head">
      <button class="logo-btn" data-act="go" data-to="menu" title="Главное меню">${LOGO_MARK}</button>
      <div class="crumbs" id="crumbs"></div>
      <div class="tb-sheet">Лист<b id="tb-sheet"></b></div>
    </header>

    <div class="toast" id="toast"></div>
    <div class="modal-wrap" id="settings">
      <header class="head">
        <div class="corner-logo">${LOGO_MARK}</div>
        <div class="crumbs"><span>Мостострой · Настройки</span><b id="set-crumb"></b></div>
        <div class="tb-sheet">Лист<b>06 / 06</b></div>
      </header>
      <div class="set-cats" id="set-cats"></div>
      <div class="set-body"><div class="set-rows" id="set-rows"></div><div class="set-info" id="set-info"></div></div>
      <div class="foot">${footBack('settings-close')}${primary('data-act="settings-apply"', 'Применить')}</div>
    </div>
    <div class="notice-wrap" id="notice"><div class="notice risk fail" id="notice-card"></div></div>
    <div class="modal-wrap" id="analysis">
      <header class="head">
        <div class="corner-logo">${LOGO_MARK}</div>
        <div class="crumbs" id="an-crumbs"></div>
        <div class="tb-sheet">Лист<b>07 / 07</b></div>
      </header>
      <div class="an-body" id="an-body"></div>
      <div class="foot">${footBack('analysis-close')}${primary('data-act="analysis-next"', 'Следующий кейс')}</div>
    </div>`;

  vignette = $('#vignette');

  // Типографика текстов интерфейса (данные, расчёт, теория — всё, что попадает в DOM):
  // однобуквенные слова не остаются в конце строки, тире не начинает строку, «м/с» и «кН/м» не рвутся.
  // Элементы-кнопки на div[data-act] получают фокус с клавиатуры (Enter / пробел — как щелчок).
  const TYPO = [
    [/(^|[\s(«>])([А-Яа-яЁё]) (?=\S)/g, '$1$2\u00a0'],
    [/(\S) (—|–) /g, '$1\u00a0$2 '],
    [/([А-Яа-яЁё])\/([А-Яа-яЁё])/g, '$1/\u2060$2'],
  ];
  const polish = (root) => {
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      let t = n.data;
      for (const [re, rep] of TYPO) t = t.replace(re, rep);
      t = t.replace(TYPO[0][0], TYPO[0][1]); // «и в» — два однобуквенных слова подряд
      if (t !== n.data) n.data = t;
    }
    if (root.querySelectorAll)
      for (const el of root.querySelectorAll('[data-act]:not(button):not(a):not([tabindex])')) {
        el.tabIndex = 0;
        el.setAttribute('role', 'button');
      }
  };
  polish(document.body);
  new MutationObserver((list) => {
    for (const m of list)
      for (const node of m.addedNodes) {
        const root = node.nodeType === 3 ? node.parentNode : node.nodeType === 1 ? node : null;
        if (root?.isConnected) polish(root); // узел мог быть снят до вызова наблюдателя
      }
  }).observe(document.body, { childList: true, subtree: true });
  ui.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('[data-act]:not(button):not(a)')) {
      e.preventDefault();
      e.target.click();
    }
  });

  // ────────────────────────────── обработчики
  ui.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (!el || busy || transitioning) return;
    const d = el.dataset;
    sound('click');
    switch (d.act) {
      case 'go':
        go(d.to, { tab: el.classList.contains('sheet-tab') });
        break;
      case 'back':
        go(state.backTo || 'menu');
        break;
      case 'loc':
        selectLocation(d.id);
        break;
      case 'build':
        go('build');
        break;
      case 'pick-start':
        // из кейса — в каталог: тип моста выбирается для этого кейса
        state.pickFor = state.locId;
        go('library');
        break;
      case 'pick':
        pickBridge(state.libBridge);
        break;
      case 'pick-cancel':
        state.pickFor = null;
        renderLibrary();
        break;
      case 'notice-close':
        closeNotice();
        break;
      case 'notice-go':
        closeNotice();
        buildCase(state.pickFor || state.locId, d.id);
        break;
      case 'lib-explode':
        toggleExplode();
        break;
      case 'analysis':
        openAnalysis();
        break;
      case 'analysis-close':
        $('#analysis').classList.remove('show');
        document.activeElement?.blur();
        break;
      case 'analysis-next':
        $('#analysis').classList.remove('show');
        nextLocation();
        break;
      case 'lib':
        selectLibBridge(d.id);
        break;
      case 'lib-forces':
        toggleForces();
        break;
      case 'lib-theory':
        go('theory', { chapter: bridgeById(state.libBridge).theory });
        break;
      case 'chapter':
        openChapter(d.id);
        break;
      case 'quiz':
        answerQuiz(+d.i);
        break;
      case 'bridge':
        chooseBridge(d.id);
        break;
      case 'load':
        chooseLoad(d.id);
        break;
      case 'intensity':
        setIntensity(d.id);
        break;
      case 'calc':
        runCalc();
        break;
      case 'edit':
        backToSetup();
        break;
      case 'retry':
        runCalc();
        break;
      case 'stress':
        toggleStress();
        break;
      case 'res-theory':
        go('theory', { chapter: d.id });
        break;
      case 'next-loc':
        nextLocation();
        break;
      case 'settings':
        openSettings();
        break;
      case 'settings-close':
        state.draft = null; // изменения без «Применить» отменяются
        $('#settings').classList.remove('show');
        document.activeElement?.blur();
        break;
      case 'settings-apply':
        if (!state.draft) break; // окно уже закрыто (повторное нажатие Enter на кнопке)
        state.prefs = { ...state.draft };
        state.draft = null;
        applyPrefs();
        if (!demo)
          try {
            localStorage.setItem(PREFS_KEY, JSON.stringify(state.prefs));
          } catch {
            /* хранилище недоступно */
          }
        $('#settings').classList.remove('show');
        document.activeElement?.blur();
        toast('Настройки применены', 'check');
        break;
      case 'set-cat':
        state.setCat = d.id;
        renderSettings();
        break;
      case 'set-cycle':
      case 'set-check': {
        if (!state.draft) break;
        const row = SETTINGS.find((c) => c.id === state.setCat).rows[+d.i];
        const p = state.draft;
        if (row.type === 'check') p[row.id] = !p[row.id];
        else p[row.id] = (p[row.id] + 1) % rowOpts(row, p).length;
        renderSettings();
        break;
      }
    }
  });

  // Esc — «Назад» (в штампе), «Меню» в конструкторе или закрыть настройки, как подписано на клавише
  window.addEventListener('keydown', (e) => {
    if (demo || e.key !== 'Escape' || e.repeat || busy || transitioning) return;
    (
      $('#notice.show [data-act="notice-close"]') ||
      $('#analysis.show [data-act="analysis-close"]') ||
      $('#settings.show [data-act="settings-close"]') ||
      $('.screen.active .foot .txt-btn:not(.primary)') ||
      $('.screen.active .menu-tab')
    )?.click();
  });

  // ползунки настроек: щелчок или перетаскивание по строке задаёт значение
  $('#set-rows').addEventListener('pointerdown', (e) => {
    const row = e.target.closest('.set-row[data-range]');
    if (!row) return;
    const bar = $('.range', row);
    const set = (x) => {
      const r = bar.getBoundingClientRect();
      const v = Math.round(clamp((x - r.left) / r.width, 0, 1) * 20) / 20;
      state.draft[row.dataset.range] = v;
      $('i', bar).style.width = $('b', bar).style.left = `${v * 100}%`;
      $('.rv', row).textContent = `${Math.round(v * 100)}%`;
    };
    set(e.clientX);
    row.setPointerCapture(e.pointerId);
    const move = (ev) => set(ev.clientX);
    const up = () => {
      row.removeEventListener('pointermove', move);
      row.removeEventListener('pointerup', up);
      row.removeEventListener('pointercancel', up);
    };
    row.addEventListener('pointermove', move);
    row.addEventListener('pointerup', up);
    row.addEventListener('pointercancel', up);
  });

  // ────────────────────────────── вспомогательное
  let toastSeq = 0;
  function toast(text, ic = 'info', dur = 2.6) {
    const t = $('#toast');
    const seq = ++toastSeq;
    t.innerHTML = `${icon(ic)}${text}`;
    t.classList.add('show');
    animate(dur, () => {}).then(() => seq === toastSeq && t.classList.remove('show'));
  }

  async function fadeTo(v, dur = 0.35) {
    const from = +(fadeEl.style.opacity || getComputedStyle(fadeEl).opacity);
    await animate(dur, (k) => (fadeEl.style.opacity = String(lerp(from, v, k))));
  }

  const remPx = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const rightEdge = (el) => el.offsetLeft + el.offsetWidth;
  // карточка с прокруткой: нижний край растворяется (класс clip), иначе текст выглядит обрезанным
  const markClip = (el) => {
    const b = el && $('.props-body', el);
    if (!b) return;
    b.classList.remove('clip');
    b.classList.toggle('clip', b.scrollHeight > b.clientHeight + 1);
  };

  // Свободная область конструктора: между плитками слева и слотом правой панели
  function buildBounds() {
    return { L: rightEdge($('#build-left')), R: $('#build-right').offsetLeft };
  }

  // 3D-вид центрируется в свободном пространстве между панелями
  function updateShift() {
    const W = window.innerWidth;
    let cx = W / 2;
    let cy = 0;
    const s = state.screen;
    if (s === 'locations' || s === 'library') {
      const p = s === 'locations' ? 'loc' : 'lib';
      cx = (rightEdge($(`#${p}-list`)) + $(`#${p}-details`).offsetLeft) / 2;
    } else if (s === 'build') {
      const { L, R } = buildBounds();
      cx = (L + R) / 2;
      // мост чуть выше центра: под ним — подписи условий и штамп HUD
      cy = window.innerHeight * 0.05;
      $('#scr-build').style.setProperty('--cx', `${cx}px`);
      document.body.style.setProperty('--hud-cx', `${cx}px`); // подписи ролика — по центру HUD
      drawFrame();
    }
    engine.setShift(cx - W / 2, cy);
  }

  // Ракурс конструктора: исходная камера локации, приближенная или отодвинутая вдоль того же
  // направления так, чтобы мост целиком (по габаритам) помещался в HUD-рамке между панелями
  // и не уходил под шкалу этапов сверху. zoom < 1 — дополнительное приближение (расчёт).
  const fitCamera = new THREE.PerspectiveCamera();
  function buildCam(zoom = 1, w = engine.world) {
    const base = w.cam;
    const b = w.bridge;
    if (!b || state.screen !== 'build') return { pos: base.pos.clone(), target: base.target.clone() };
    const W = window.innerWidth;
    const H = window.innerHeight;
    const r = remPx();
    const { L, R } = buildBounds();
    // карточки «ЭТАП» и «ЗАМЕЧАНИЯ» стоят в боковых колонках — мост заполняет кадр между ними
    const frameHalf = (R - L) / 2 - FRAME.x * r;
    const kx = (frameHalf * 0.9) / (W / 2);
    const cy = H * 0.05;
    const kTop = (H / 2 - cy - (FRAME.top + 0.8) * r) / (H / 2);
    const box = new THREE.Box3().setFromObject(b.group);
    const pts = [];
    for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) pts.push(new THREE.Vector3(x, y, z));
    const cam = fitCamera;
    cam.fov = engine.camera.fov;
    cam.aspect = W / H;
    cam.near = engine.camera.near;
    cam.far = engine.camera.far;
    cam.updateProjectionMatrix();
    const dir = base.pos.clone().sub(base.target);
    const tgt = base.target.clone();
    const place = (s) => {
      cam.position.copy(tgt).addScaledVector(dir, s);
      cam.lookAt(tgt);
      cam.updateMatrixWorld();
    };
    const fits = (s) => {
      place(s);
      for (const p of pts) {
        const v = p.clone().project(cam);
        if (v.z > 1 || Math.abs(v.x) > kx || v.y > kTop) return false;
      }
      return true;
    };
    const fitScale = () => {
      let lo = 0.75;
      let hi = 2.4;
      if (fits(lo)) return lo;
      for (let i = 0; i < 14; i++) {
        const m = (lo + hi) / 2;
        if (fits(m)) hi = m;
        else lo = m;
      }
      return hi;
    };
    // проезжая часть в середине пролёта — на 38 % высоты экрана, выше размерной линии и штампа HUD
    const deck = new THREE.Vector3(0, w.D ?? (box.min.y + box.max.y) / 2, 0);
    const want = (H / 2 - cy - 0.38 * H) / (H / 2);
    const span = dir.length();
    let s = 1;
    for (let pass = 0; pass < 3; pass++) {
      s = fitScale();
      const y0 = tgt.y;
      let a = -span;
      let c = span;
      for (let i = 0; i < 18; i++) {
        const m = (a + c) / 2;
        tgt.y = y0 + m;
        place(s);
        if (deck.clone().project(cam).y > want) a = m;
        else c = m;
      }
      tgt.y = y0 + (a + c) / 2;
    }
    s = fitScale();
    const pos = tgt.clone().addScaledVector(dir, s * zoom);
    if (w.heightAt) pos.y = Math.max(pos.y, w.heightAt(pos.x, pos.z) + 6); // не под рельефом
    return { pos, target: tgt.clone() };
  }

  // Ракурс библиотеки: дистанция подбирается под модель так, чтобы мост с анкерами и боковыми
  // пролётами помещался между списком и карточкой при любом повороте медленного облёта
  function libCam(room) {
    const target = new THREE.Vector3(0, room.D * 0.75, 0);
    const b = room.bridge;
    if (!b) return { pos: room.cam.pos.clone(), target };
    const W = window.innerWidth;
    const H = window.innerHeight;
    const r = remPx();
    const half = ($('#lib-details').offsetLeft - rightEdge($('#lib-list'))) / 2 - 1.5 * r;
    const kx = half / (W / 2);
    const kTop = (H / 2 - 13 * r) / (H / 2);
    const box = new THREE.Box3().setFromObject(b.group);
    const pts = [];
    for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) pts.push(new THREE.Vector3(x, y, z));
    const cam = fitCamera;
    cam.fov = engine.camera.fov;
    cam.aspect = W / H;
    cam.near = engine.camera.near;
    cam.far = engine.camera.far;
    cam.updateProjectionMatrix();
    const dir = room.cam.pos.clone().sub(target);
    const up = new THREE.Vector3(0, 1, 0);
    const fits = (s) => {
      for (let a = 0; a < 16; a++) {
        cam.position.copy(target).addScaledVector(dir.clone().applyAxisAngle(up, (a / 16) * Math.PI * 2), s);
        cam.lookAt(target);
        cam.updateMatrixWorld();
        for (const p of pts) {
          const v = p.clone().project(cam);
          if (v.z > 1 || Math.abs(v.x) > kx || v.y > kTop) return false;
        }
      }
      return true;
    };
    // не ближе исходного ракурса зала: отодвигаем только то, что в него не помещается
    let lo = 1;
    let hi = 3;
    if (fits(lo)) hi = lo;
    else
      for (let i = 0; i < 14; i++) {
        const m = (lo + hi) / 2;
        if (fits(m)) hi = m;
        else lo = m;
      }
    return { pos: target.clone().addScaledVector(dir, hi), target };
  }

  // Кадр конструктора как на чертеже: угловые метки, штрихпунктирные оси, размерная линия пролёта
  // «L = 260 м» под мостом; в результате — рамка и размер в цвете итога
  function drawFrame() {
    const svg = $('#hud-frame');
    const W = window.innerWidth;
    const H = window.innerHeight;
    const r = remPx();
    const { L, R } = buildBounds();
    const x0 = L + FRAME.x * r;
    const x1 = R - FRAME.x * r;
    const y0 = FRAME.top * r;
    const y1 = H - FRAME.bottom * r;
    if (x1 - x0 < 10 * r) {
      svg.innerHTML = '';
      return;
    }
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    const a = FRAME.a * r;
    const yd = y1 + FRAME.dim * r;
    const p = (n) => n.toFixed(1);
    const crop = (x, y, sx, sy) => `M${p(x + sx * a)} ${p(y)}H${p(x)}V${p(y + sy * a)}`;
    const tick = (x) => `M${p(x - 5)} ${p(yd + 5)}L${p(x + 5)} ${p(yd - 5)}`;
    const label = `L = ${fmt(locationById(state.locId).span)} м`;
    const gw = (label.length * 0.55 + 1.6) * r;
    const st = state.phase === 'result' && state.result ? state.result.status : '';
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML =
      (st ? `<rect class="fr st" x="${p(x0)}" y="${p(y0)}" width="${p(x1 - x0)}" height="${p(y1 - y0)}"/>` : '') +
      `<path class="fl st" d="${crop(x0, y0, 1, 1)}${crop(x1, y0, -1, 1)}${crop(x0, y1, 1, -1)}${crop(x1, y1, -1, -1)}"/>` +
      `<path class="ax" d="M${p(cx)} ${p(y0 - 0.6 * r)}V${p(y0 + 2.6 * r)}M${p(cx)} ${p(y1 - 2.6 * r)}V${p(y1 + 0.6 * r)}M${p(x0 - 0.6 * r)} ${p(cy)}H${p(x0 + 2.6 * r)}M${p(x1 - 2.6 * r)} ${p(cy)}H${p(x1 + 0.6 * r)}"/>` +
      `<path class="dl st" d="M${p(x0)} ${p(y1 + 0.5 * r)}V${p(yd + 0.6 * r)}M${p(x1)} ${p(y1 + 0.5 * r)}V${p(yd + 0.6 * r)}M${p(x0)} ${p(yd)}H${p(cx - gw / 2)}M${p(cx + gw / 2)} ${p(yd)}H${p(x1)}${tick(x0)}${tick(x1)}"/>` +
      `<text class="dt st" x="${p(cx)}" y="${p(yd + 0.32 * r)}" text-anchor="middle">${label}</text>`;
    svg.setAttribute('class', `hud-frame ${st}`);
  }

  let fxSeq = 0; // смена сцены/состояния отменяет незавершённые анимации эффектов
  let navSeq = 0; // номер текущего перехода между экранами
  let transitioning = false; // идёт смена 3D-сцены — клики игнорируются

  function resetFx() {
    fxSeq++;
    fx.mode = 'none';
    const u = bridgeUniforms;
    u.uGlow.value = 0;
    u.uDefAmp.value = 0;
    u.uShake.value = 0;
    u.uScanX.value = -1e5;
    u.uReveal.value = 1e5;
    u.uScanColor.value.copy(CYAN);
    vignette.className = 'vignette';
    vignette.style.opacity = '';
  }

  function bridgeExtent(b) {
    const box = new THREE.Box3().setFromObject(b.group);
    return { min: box.min.x, max: box.max.x };
  }

  async function reveal(b, dur = 1.5) {
    const seq = fxSeq;
    const ext = bridgeExtent(b);
    bridgeUniforms.uReveal.value = ext.min;
    await animate(dur, (k) => seq === fxSeq && (bridgeUniforms.uReveal.value = lerp(ext.min - 2, ext.max + 4, k)), ease.inOut);
    if (seq === fxSeq) bridgeUniforms.uReveal.value = 1e5;
  }

  // строка штампа: путь мелким моноширинным шрифтом и название листа
  function setCrumbs(...parts) {
    const last = parts.pop();
    $('#crumbs').innerHTML = `<span>Мостострой · ${parts.join(' · ')}</span><b>${last}</b>`;
  }

  // ────────────────────────────── навигация
  async function go(screen, opts = {}) {
    if (screen === state.screen && !opts.force) {
      if (screen === 'theory' && opts.chapter) openChapter(opts.chapter);
      return;
    }
    const nav = ++navSeq;
    const prev = state.screen;
    // из результата расчёта в теорию и обратно — результат остаётся на экране
    if (screen === 'theory' && prev === 'build' && state.phase === 'result') state.returnResult = true;
    else if (screen !== 'build') state.returnResult = false;
    state.screen = screen;
    // в теорию по закладке раздела — «Назад» ведёт в меню, как из других разделов; по ссылке «Подробнее» — обратно
    if (screen === 'theory' && prev !== 'theory') state.backTo = !opts.tab && ['library', 'build', 'locations'].includes(prev) ? prev : 'menu';
    $('#settings').classList.remove('show');
    $('#analysis').classList.remove('show');
    closeNotice();
    if (screen !== 'library' && state.libExplode) setExplode(false, true);
    // выбор типа для кейса заканчивается, когда игрок уходит из каталога не в конструктор
    if (!['library', 'build', 'theory'].includes(screen)) state.pickFor = null;
    // смена 3D-сцены: сначала затемнение, потом новый интерфейс — иначе он мелькает поверх старой сцены
    const target = { menu: worlds.get(MENU_CASE), locations: worlds.get(state.locId), build: worlds.get(state.locId), library: showroom }[screen];
    if (prev !== null && screen !== 'theory' && (!target || target !== engine.world)) {
      transitioning = true;
      await fadeTo(1, 0.3);
      if (nav !== navSeq) return;
    }
    $$('.screen').forEach((s) => s.classList.toggle('active', s.id === `scr-${screen}`));
    $('#head').classList.toggle('hidden', !['locations', 'library', 'theory'].includes(screen));
    // закладки разделов: переход между строительством, библиотекой и теорией без главного меню
    $('#tabs').classList.toggle('hidden', !['locations', 'library', 'theory'].includes(screen));
    $$('#tabs .sheet-tab').forEach((b) => b.classList.toggle('active', b.dataset.to === screen));
    $('#tb-sheet').textContent = `${SHEET[screen] ?? '—'} / 07`;
    refreshHeader();
    if (screen !== 'build') {
      state.phase = 'setup';
      resetFx();
      bridgeUniforms.uViz.value = 0;
    }
    if (screen === 'menu') {
      renderMenu();
      await showWorld('menu', prev, nav);
    } else if (screen === 'locations') {
      renderLocations();
      await showWorld('locations', prev, nav);
    } else if (screen === 'library') {
      renderLibrary();
      await showWorld('library', prev, nav);
    } else if (screen === 'theory') {
      state.theoryId = opts.chapter || state.theoryId;
      renderTheory();
      transitioning = false;
      // теория без своей 3D-сцены: если экран ещё тёмный (запуск сразу с теории), проявить его
      const op = +getComputedStyle(fadeEl).opacity;
      if (op > 0) {
        fadeEl.style.opacity = String(op);
        fadeTo(0, 0.4);
      }
      engine.setInteractive(false);
      engine.setOrbit(0.03);
    } else if (screen === 'build') {
      const restore = state.returnResult && prev === 'theory' && state.result && state.bridgeId;
      state.returnResult = false;
      enterBuild();
      await showWorld('build', prev, nav);
      if (restore && nav === navSeq) restoreResult();
    }
    updateShift();
  }

  // вернуть на экран результат последнего расчёта (после перехода в теорию)
  function restoreResult() {
    const res = state.result;
    const load = loadById(state.loadId);
    state.phase = 'result';
    $('#build-left').classList.add('locked');
    $('#build-right').classList.add('away');
    renderBuild();
    renderResult(res, locationById(state.locId), bridgeById(state.bridgeId), load);
    $('#result').classList.remove('hidden');
    $('#risk').classList.remove('hidden');
    fx.mode = res.status;
    fx.t0 = clock.now - 5;
    bridgeUniforms.uDefAmp.value = state.resultAmp || 0;
    engine.world.startTraffic(trafficKind(load));
    if (res.status === 'fail') engine.world.traffic.speedK = 0;
    updateShift();
  }

  async function showWorld(kind, prev, nav = navSeq) {
    let w;
    let cam;
    if (kind === 'menu') {
      w = getWorld(MENU_CASE);
      w.setBridge('suspension', 1, bridgeById('suspension').color);
      w.setSurface('road');
      w.startTraffic('cars');
      cam = MENU_CAM;
    } else if (kind === 'locations') {
      w = getWorld(state.locId);
      w.clearBridge();
      cam = w.view || { pos: w.cam.pos.clone().sub(w.cam.target).multiplyScalar(1.12).add(w.cam.target), target: w.cam.target };
    } else if (kind === 'library') {
      w = getRoom();
      const b = bridgeById(state.libBridge);
      w.setBridge(b.id, b.color);
      bridgeUniforms.uViz.value = state.libForces ? 2 : 0;
      cam = libCam(w);
    } else {
      w = getWorld(state.locId);
      if (state.bridgeId) {
        const b = bridgeById(state.bridgeId);
        w.setBridge(b.id, spanLayout(w.loc, b).spans, b.color);
      } else w.clearBridge();
      w.setSurface(loadById(state.loadId).rail ? 'rail' : 'road');
      cam = buildCam(1, w);
    }
    const sameWorld = engine.world === w;
    if (!sameWorld) {
      transitioning = true;
      if (prev !== null && +fadeEl.style.opacity < 1) await fadeTo(1, 0.3); // go() обычно уже затемнил
      if (nav !== navSeq) return; // пока гасли, начался другой переход — он и решает, что показать
      engine.setWorld(w, cam);
      applyView(w, cam, kind); // до проявления: иначе камера успеет упереться в пределы прежнего экрана
      updateShift();
      engine.snapShift();
      await fadeTo(0, 0.6);
      transitioning = false;
      if (nav !== navSeq) return;
    } else {
      w.applySpan?.();
      engine.flyTo(cam.pos, cam.target, 1.6);
      if (+fadeEl.style.opacity > 0) fadeTo(0, 0.4);
    }
    applyView(w, cam, kind);
  }

  // вращение, покачивание, ручной осмотр и его пределы — по виду экрана
  function applyView(w, cam, kind) {
    engine.setOrbit(kind === 'library' ? 0.07 : kind === 'locations' ? 0.025 : 0);
    engine.setSway(kind === 'menu' ? 0.14 : 0, 46);
    engine.setInteractive(kind !== 'menu' && !demo);
    viewLimits(w, cam, kind === 'build');
  }

  // пределы ручного осмотра: в конструкторе — с фасада макета (±70°); цель — не дальше краёв плиты
  function viewLimits(w, cam, facade = true) {
    const radius = w.X ? Math.min(w.X, w.Z) * 0.45 : 40;
    engine.setLimits({ pos: cam.pos, target: cam.target, arc: facade ? 1.22 : 0, radius });
  }

  function refreshHeader() {
    renderMenu();
  }

  // ────────────────────────────── меню
  function renderMenu() {
    const done = Object.keys(state.progress).length;
    const sep = '<span class="sep">/</span>';
    $('#menu-stats').innerHTML = `<span class="nw">${rank()}</span>${sep}<span class="nw">Звёзды <b>${totalStars()}/${LOCATIONS.length * 3}</b></span>${sep}<span class="nw">Кейсы <b>${done}/${LOCATIONS.length}</b></span>${sep}<span class="nw">Теория <b>${state.read.size}/${THEORY.length}</b></span>`;
  }

  // ────────────────────────────── локации
  function renderLocations() {
    setCrumbs('Кейсы', 'Выбор кейса');
    // ведомость кейсов по назначению моста: пешеходный, железнодорожный, метромост, автомобильный
    let n = 0;
    $('#loc-list').innerHTML =
      rowsHead('Поз.', 'Кейс', 'L, м · оценка') +
      PURPOSES.map((p) => {
        const items = LOCATIONS.filter((l) => l.purpose === p.id);
        return `<div class="rows-group">${icon(p.icon)}<span>${p.name}</span><i>${items.length}</i></div>${items
          .map(
            (l) => `
      <div class="row ${l.id === state.locId ? 'active' : ''}" data-act="loc" data-id="${l.id}">
        <span class="row-ic">${icon(l.icon)}</span>
        <div class="row-main">
          <div class="row-num">${num2(n++)}</div>
          <div class="row-title">${l.name}</div>
          <div class="row-place">${l.place}</div>
          <div class="row-desc"><div><p class="caps">${l.brief}</p></div></div>
        </div>
        <div class="row-meta"><span>${fmt(l.span)} <span class="nc">м</span></span>${starsHtml(state.progress[l.id] || 0)}</div>
      </div>`
          )
          .join('')}`;
      }).join('');
    renderLocDetails();
  }

  function renderLocDetails() {
    const l = locationById(state.locId);
    const load = loadById(l.load);
    const piers = l.maxPiers === 0 ? `${icon('warning')}нельзя` : `до ${l.maxPiers}`;
    const solved = (state.progress[l.id] || 0) > 0;
    $('#loc-details').innerHTML = `
      <div class="props-head has-lm">
        <div class="lm-badge" title="${l.place}">${icon(l.icon)}</div>
        <div class="kicker">Кейс · ${purposeById(l.purpose).name}</div>
        <h2 class="props-title">${l.name}</h2>
        <div class="props-sub props-split"><span>${l.place}</span><span class="nw">Сложность${diffHtml(l.difficulty)}</span></div>
      </div>
      <div class="props-body">
        <div class="sec">Задача</div>
        <p class="txt">${l.task}</p>
        <div class="sec">Нагрузка</div>
        ${prop(load.name, fmt(load.q * load.dyn, 1), 'кН/м', { cls: 'hi long' })}
        <p class="q-note">${l.loadInfo}</p>
        <div class="sec">Условия</div>
        ${prop('Ширина препятствия', fmt(l.span), 'м')}
        ${prop('Промежу&shy;точные опоры', piers, '', { cls: l.maxPiers === 0 ? 'bad' : '' })}
        ${prop('Судовой ход', l.fairway ? fmt(l.fairway) : 'нет', l.fairway ? 'м' : '')}
        ${prop('Грунт основания', GROUND[l.ground].short)}
        ${prop('Расчётный ветер', fmt(l.wind), 'м/с')}
        ${prop('Год постройки', String(l.year))}
        <div class="sec">Прототип в Москве</div>
        ${solved ? `<p class="txt"><b>${l.real.name}</b> · ${l.real.year}</p>` : `<p class="txt muted">${icon('lock')}Откроется после расчёта — сначала решите кейс сами.</p>`}
      </div>`;
    markClip($('#loc-details'));
  }

  async function selectLocation(id) {
    if (id === state.locId && engine.world?.id === id) return;
    state.locId = id;
    state.bridgeId = null;
    $$('#loc-list .row').forEach((c) => c.classList.toggle('active', c.dataset.id === id));
    renderLocDetails();
    await showWorld('locations', state.screen);
  }

  // ────────────────────────────── библиотека
  function renderLibrary() {
    const pick = state.pickFor && locationById(state.pickFor);
    // каталог — типология по группам: балочные, рамные, арочные, висячие и вантовые, особые
    let n = 0;
    $('#lib-list').innerHTML =
      (pick
        ? `<div class="pick-banner"><div><small>Выбор типа для кейса</small><b>${pick.name}</b></div><button class="pb-x" data-act="pick-cancel" title="Выйти из выбора">${icon('close')}</button></div>`
        : '') +
      rowsHead('Поз.', 'Тип моста', 'Пролёт в игре') +
      GROUPS.map((g) => {
        const items = BRIDGES.filter((b) => b.group === g.id);
        return `<div class="rows-group" title="${g.note}"><span>${g.name}</span><i>${items.length}</i></div>${items
          .map(
            (b) => `
      <div class="row ${b.id === state.libBridge ? 'active' : ''}" data-act="lib" data-id="${b.id}">
        <span class="row-ic">${icon(b.icon)}</span>
        <div class="row-main">
          <div class="row-num">${num2(n++)}</div>
          <div class="row-title">${b.name}</div>
          <div class="row-desc"><div><p class="caps">${b.summary}</p></div></div>
        </div>
        <div class="row-meta"><span>${b.floating ? 'на воде' : `до ${fmt(b.maxSpan)} <span class="nc">м</span>`}</span></div>
      </div>`
          )
          .join('')}`;
      }).join('');
    $('#lib-primary').innerHTML = pick ? primary('data-act="pick"', 'Выбрать для кейса') : primary('data-act="lib-theory"', 'Подробнее в теории');
    renderLibDetails();
  }

  function renderLibDetails() {
    const b = bridgeById(state.libBridge);
    const i = BRIDGES.indexOf(b);
    setCrumbs(state.pickFor ? `Каталог · ${locationById(state.pickFor).name}` : 'Каталог мостов', b.name);
    const spanK = b.floating ? 1 : Math.log10(b.maxSpan / 30) / Math.log10(2000 / 30);
    $('#lib-details').innerHTML = `
      <div class="props-head">
        <div class="kicker">Тип ${num2(i).slice(0, 2)} / ${String(BRIDGES.length).padStart(2, '0')} · ${GROUPS.find((g) => g.id === b.group).name}</div>
        <h2 class="props-title sm">${b.full}</h2>
        <div class="props-sub">${b.material}</div>
        <div class="check-row ${state.libForces ? 'on' : ''}" data-act="lib-forces"><span class="box">${icon('check')}</span>Схема усилий<span class="cr-note">слой</span></div>
        <div class="check-row ${state.libExplode ? 'on' : ''}" data-act="lib-explode" id="cr-explode"><span class="box">${icon('check')}</span>Разборка моста<span class="cr-note">по слоям</span></div>
        <div class="legend-in ${state.libForces ? '' : 'hidden'}" id="lib-legend">
          <span><i class="sw c"></i>Сжатие</span>
          <span><i class="sw t"></i>Растяжение</span>
          <span><i class="sw b"></i>Изгиб</span>
          <span><i class="sw n"></i>Без усилий</span>
        </div>
      </div>
      <div class="props-body">
        <div class="sec">Характеристики</div>
        ${prop('Предел пролёта', b.floating ? 'любой' : fmt(b.maxSpan), b.floating ? '' : 'м', { bar: spanK })}
        ${prop('Несущая способность', fmt(b.capacity), 'кН/м', { bar: b.capacity / 90 })}
        ${prop('Ветроустойчивость', fmt(b.windLimit), 'м/с', { bar: b.windLimit / 50 })}
        ${prop('Сейсмостойкость', fmt(b.seismicLimit, Number.isInteger(b.seismicLimit) ? 0 : 1), plural(b.seismicLimit, BALL), { bar: b.seismicLimit / 9 })}
        ${prop('Стоимость 1 м', fmt(b.costPerM), 'млн ₽', { bar: b.costPerM / Math.max(...BRIDGES.map((x) => x.costPerM)) })}
        <div class="sec">Достоинства</div>
        <ul class="plist">${b.pros.map((p) => `<li>${p}</li>`).join('')}</ul>
        <div class="sec">Ограничения</div>
        <ul class="plist minus">${b.cons.map((p) => `<li>${p}</li>`).join('')}</ul>
        <div class="sec">В Москве</div>
        <p class="txt">${b.moscow || 'В Москве такой мост не встречается.'}</p>
        <div class="sec">Примеры в мире</div>
        <p class="txt">${b.examples.join(' · ')}</p>
      </div>`;
    markClip($('#lib-details'));
  }

  async function selectLibBridge(id) {
    state.libBridge = id;
    $$('#lib-list .row').forEach((c) => c.classList.toggle('active', c.dataset.id === id));
    renderLibDetails();
    const room = getRoom();
    const b = bridgeById(id);
    const built = room.setBridge(id, b.color);
    if (state.libExplode) {
      built.explode?.(1);
      renderExplodeLabels();
    }
    const cam = libCam(room);
    engine.flyTo(cam.pos, cam.target, 1.2);
    viewLimits(room, cam, false);
    await reveal(built, 1.3);
  }

  // Разборка: опоры, несущая конструкция, канаты и проезжая часть расходятся по высоте с подписями
  function setExplode(on, instant = false) {
    state.libExplode = on;
    $('#cr-explode')?.classList.toggle('on', on);
    const br = getRoom().bridge;
    if (!br?.explode) return;
    const k0 = br.explodeK ?? 0;
    if (instant) br.explode(on ? 1 : 0);
    else animate(1.1, (k) => br.explode(lerp(k0, on ? 1 : 0, k)), ease.inOut);
    renderExplodeLabels();
    $('#explode-labels').classList.toggle('show', on);
  }
  function renderExplodeLabels() {
    const br = getRoom().bridge;
    $('#explode-labels').innerHTML = (br?.layerAnchors?.() || []).map((a, i) => `<div class="xl" data-layer="${a.id}"><i>${i + 1}</i>${a.name}</div>`).join('');
  }
  // подписи слоёв следуют за моделью (слева от каждого слоя)
  const _v = new THREE.Vector3();
  function placeExplodeLabels() {
    const br = getRoom().bridge;
    if (!br?.layerAnchors) return;
    const els = $$('#explode-labels .xl');
    br.layerAnchors().forEach((a, i) => {
      const el = els[i];
      if (!el) return;
      _v.copy(a.pos).project(engine.camera);
      // подпись не заходит на список каталога: правый край подписи — не левее края списка + ширина подписи
      const x = Math.max(((_v.x + 1) / 2) * window.innerWidth, rightEdge($('#lib-list')) + el.offsetWidth + 12);
      el.style.transform = `translate(calc(${x}px - 100%), ${((1 - _v.y) / 2) * window.innerHeight}px)`;
    });
  }
  function toggleExplode() {
    setExplode(!state.libExplode);
  }

  // Выбор типа для кейса: если схема не подходит — уведомление с причинами
  function pickBridge(id) {
    const loc = locationById(state.pickFor);
    const b = bridgeById(id);
    const res = calculate(loc, b, loadById(loc.load));
    if (res.status === 'fail') openNotice(loc, b, res);
    else buildCase(loc.id, id);
  }
  function openNotice(loc, b, res) {
    const reasons = res.checks
      .filter((c) => c.u > 1)
      .sort((a, b2) => b2.u - a.u)
      .slice(0, 3)
      .map((c) => `<li><b>${c.name}.</b> ${c.fail}</li>`)
      .join('');
    $('#notice-card').innerHTML = `<div class="cf">
      <div class="r-tag">${icon('close')}Этот мост не подойдёт</div>
      <div class="r-title">${b.full}</div>
      <div class="n-case">Кейс: ${loc.name}</div>
      <h4>Почему</h4><ul>${reasons}</ul>
      <div class="n-btns"><button class="txt-btn" data-act="notice-go" data-id="${b.id}">Всё равно испытать</button><button class="txt-btn primary" data-act="notice-close">${icon('back')}Выбрать другой тип</button></div>
    </div>`;
    $('#notice').classList.add('show');
    sound('fail');
  }
  function closeNotice() {
    $('#notice')?.classList.remove('show');
  }
  // построить выбранный тип в кейсе и перейти в конструктор
  function buildCase(caseId, bridgeId) {
    state.locId = caseId;
    state.bridgeId = bridgeId;
    state.lastLoc = null;
    go('build', { force: state.screen === 'build' });
  }

  function toggleForces() {
    state.libForces = !state.libForces;
    bridgeUniforms.uViz.value = state.libForces ? 2 : 0;
    $('#lib-details .check-row')?.classList.toggle('on', state.libForces);
    $('#lib-legend')?.classList.toggle('hidden', !state.libForces);
    markClip($('#lib-details'));
  }

  // ────────────────────────────── теория
  function renderTheory() {
    $('#th-list').innerHTML = THEORY.map(
      (t, i) => `
      <div class="ch-tile ${t.id === state.theoryId ? 'active' : ''}" data-act="chapter" data-id="${t.id}">
        ${state.read.has(t.id) ? `<span class="ch-done">${icon('check')}</span>` : ''}
        ${icon(t.icon)}
        <div class="ch-num">Глава ${ROMAN[i]}</div>
        <div class="ch-name">${t.title}</div>
      </div>`
    ).join('');
    renderArticle();
  }

  function renderArticle() {
    const t = theoryById(state.theoryId);
    const idx = THEORY.indexOf(t);
    setCrumbs('Теория', `Глава ${ROMAN[idx]}`);
    $('#th-article').innerHTML = `
      <div class="article-head"><div class="ch">Глава ${ROMAN[idx]}</div><h1>${t.title}</h1></div>
      <div class="article-body" style="counter-reset: chn ${idx + 1} h3">
        <div class="meta"><span>${t.minutes} мин чтения</span><span>${state.read.has(t.id) ? 'Глава изучена' : 'Ответьте на вопрос справа'}</span></div>
        <p class="lead">${t.lead}</p>${t.body}
      </div>`;
    $('#th-article').scrollTop = 0;
    const next = THEORY[(idx + 1) % THEORY.length];
    $('#th-next').dataset.id = next.id;
    const q = t.quiz;
    const ans = state.quiz[t.id];
    $('#th-side').innerHTML = `
      <div class="props-head"><div class="kicker">Проверьте себя</div><h2 class="props-title">Тест</h2><div class="props-sub">Глава ${ROMAN[idx]} · один вопрос</div></div>
      <div class="props-body">
        <div class="quiz-q">${q.q}</div>
        <div class="quiz-opts ${ans === q.answer ? 'done' : ''}">${q.options
          .map((o, i) => {
            // после неверного ответа отмечаем только выбранный вариант — правильный не подсказываем
            let cls = '';
            if (ans !== undefined) cls = i === ans ? (ans === q.answer ? 'right' : 'wrong') : '';
            return `<div class="opt ${cls}" data-act="quiz" data-i="${i}"><span class="dot"></span>${o}</div>`;
          })
          .join('')}</div>
        <div class="quiz-res">${
          ans === undefined ? '' : ans === q.answer ? `<span class="ok">${icon('check')}Верно — глава засчитана</span>` : `<span class="no">${icon('close')}Неверно — перечитайте раздел и выберите другой ответ</span>`
        }</div>
        <div class="sec">Ключевые понятия</div>
        <div class="gloss">${GLOSSARY.map(([k, v]) => `<div><b>${k}</b>${v}</div>`).join('')}</div>
      </div>`;
  }

  function openChapter(id) {
    state.theoryId = id;
    renderTheory();
  }

  function answerQuiz(i) {
    const t = theoryById(state.theoryId);
    if (state.quiz[t.id] === t.quiz.answer) return; // уже отвечено верно
    state.quiz[t.id] = i;
    if (i === t.quiz.answer) state.read.add(t.id);
    if (!demo)
      try {
        localStorage.setItem(THEORY_KEY, JSON.stringify({ read: [...state.read], quiz: state.quiz }));
      } catch {
        /* хранилище недоступно */
      }
    // статья перерисовывается вместе с тестом — место чтения сохраняется
    const art = $('#th-article');
    const top = art.scrollTop;
    renderTheory();
    art.scrollTop = top;
  }

  // ────────────────────────────── настройки
  function openSettings() {
    state.draft = { ...state.prefs };
    renderSettings();
    $('#settings').classList.add('show');
  }

  function renderSettings() {
    const cat = SETTINGS.find((c) => c.id === state.setCat);
    const p = state.draft || state.prefs;
    $('#set-crumb').textContent = cat.name;
    $('#set-cats').innerHTML = SETTINGS.map(
      (c) => `<div class="set-cat ${c.id === cat.id ? 'active' : ''}" data-act="set-cat" data-id="${c.id}"><div class="cat-ic">${icon(c.icon)}</div><div class="cat-t">${c.name}</div><p class="caps">${c.desc}</p></div>`
    ).join('');
    $('#set-rows').innerHTML = cat.rows
      .map((r, i) => {
        const val = r.id ? p[r.id] : r.v;
        let v;
        let attr = '';
        if (r.type === 'select') {
          v = `<span>${rowOpts(r, p)[val]}</span><span class="caret"></span>`;
          attr = `data-act="set-cycle" data-i="${i}"`;
        } else if (r.type === 'range') {
          v = `<span class="range"><i style="width:${val * 100}%"></i><b style="left:${val * 100}%"></b></span><span class="rv">${Math.round(val * 100)}%</span>`;
          attr = `data-range="${r.id}"`;
        } else if (r.type === 'check') {
          v = `<span>${val ? 'Вкл' : 'Выкл'}</span><span class="box ${val ? 'on' : ''}">${icon('check')}</span>`;
          attr = `data-act="set-check" data-i="${i}"`;
        } else v = `<span>${val}</span>`;
        return `<div class="set-row" ${attr}><div class="sl">${r.k}</div><div class="sv">${v}</div></div>`;
      })
      .join('');
    const [title, ...paras] = cat.info;
    $('#set-info').innerHTML = `<div class="kicker">Примечание · про эту настройку</div><h3>${title}</h3>${paras.map((t) => `<p class="caps">${t}</p>`).join('')}`;
  }

  // ────────────────────────────── конструктор
  function enterBuild() {
    const loc = locationById(state.locId);
    state.loadId = loc.load; // нагрузка — часть кейса: назначение моста задаёт состав, поток или толпу
    state.intensity = 'mid';
    state.lastLoc = loc.id;
    state.phase = 'setup';
    state.stressMap = false;
    resetFx();
    bridgeUniforms.uViz.value = 0;
    $('#result').classList.add('hidden');
    $('#risk').classList.add('hidden');
    $('#stress-legend').classList.add('hidden');
    $('#build-left').classList.remove('locked');
    $('#build-right').classList.remove('away');
    renderBuild();
  }

  const stageNum = () => (state.bridgeId ? (state.phase === 'setup' ? 3 : 4) : 2);

  function renderHudTop() {
    const s = stageNum();
    $('#hud-top').innerHTML = `<div class="hud-loc">${locationById(state.locId).name}</div><div class="stages">${STAGES.map((t, i) => {
      const n = i + 1;
      const cls = n < s || (n === 4 && state.phase === 'result') ? 'done' : n === s ? 'cur' : '';
      return `<div class="stage-seg ${cls}"><i></i><span>${t}</span></div>`;
    }).join('')}</div>`;
  }

  // Панель «ЭТАП»: шаги конструктора, а во время расчёта — шаги проверки
  function renderStepper() {
    renderHudTop();
    const loc = locationById(state.locId);
    const ck = `<span class="cb">${icon('check')}</span>`;
    let tab;
    let body;
    if (state.phase === 'setup') {
      const br = state.bridgeId && bridgeById(state.bridgeId);
      const load = loadById(state.loadId);
      const inten = INTENSITY.find((i) => i.id === state.intensity);
      tab = `Этап ${stageNum()}`;
      void inten;
      const items = [
        ['done', `Кейс: <b>${loc.name}</b>`, 'data-act="go" data-to="locations"'],
        [br ? 'done' : 'cur', br ? `Тип моста: <b>${br.name}</b>` : 'Выберите тип моста'],
        ['done', `Нагрузка: <b>${load.short}</b>`],
        [br ? 'cur' : '', 'Запустите расчёт'],
      ];
      // предварительная проверка: неподходящий тип отмечается сразу, причина — первая из не пройденных
      const pre = br && calculate(loc, br, load, state.intensity, false);
      // коротко: какие проверки не пройдены (подробные причины — в окне выбора и в карточке после расчёта)
      const failed = pre ? pre.checks.filter((c) => c.u > 1).sort((a, b) => b.u - a.u).slice(0, 3).map((c) => c.name.toLowerCase()) : [];
      const warn =
        pre && pre.status === 'fail'
          ? `<div class="pre-warn">${icon('warning')}<div><b>Не подойдёт:</b> ${failed.join(', ')}. Подробности — после расчёта.</div></div>`
          : '';
      body = `<ul class="tasks">${items.map(([c, t, a = '']) => `<li class="${c}" ${a}>${ck}<span>${t}</span></li>`).join('')}</ul>${warn}
        <div class="stage-task"><div class="kicker">Задание</div><p class="txt">${loc.task}</p></div>`;
    } else {
      tab = state.phase === 'calc' ? 'Этап 4 · Расчёт' : 'Этап 4 · Итог';
      const all = state.phase === 'result';
      body = `<ul class="tasks">${CALC_STEPS.map((t) => `<li class="cs ${all ? 'done' : ''}">${ck}<span>${t}</span></li>`).join('')}</ul>`;
      if (all && state.result) body += `<div class="stage-res">Итог<b class="st-${state.result.status}">${state.result.short || STATUS[state.result.status].short}</b></div>`;
    }
    $('#stepper').innerHTML = `<div class="tab"><i>2.</i>${tab}</div><div class="cf">${body}</div>`;
    if (state.screen === 'build') drawFrame();
  }

  function renderTools() {
    $('#scr-build').style.setProperty('--tools', BRIDGES.length); // карточка «Этап» — под списком типов
    $('#bridge-grid').innerHTML = BRIDGES.map(
      (b) => `<div class="tool ${b.id === state.bridgeId ? 'active' : ''}" data-act="bridge" data-id="${b.id}" data-name="${b.name}">${icon(b.icon)}</div>`
    ).join('');
    renderToolName();
  }

  function renderToolName() {
    const b = state.bridgeId && bridgeById(state.bridgeId);
    const el = $('#tool-name');
    el.className = `tool-name ${b ? '' : 'none'}`;
    el.innerHTML = b ? `<div class="tn">${b.name}</div><div class="kicker ts">${b.floating ? 'на воде' : `до ${fmt(b.maxSpan)} <span class="nc">м</span>`}</div>` : `<div class="tn">Не выбран</div>`;
  }

  function renderChips() {
    const loc = locationById(state.locId);
    const chip = (ic, k, v) => `<div class="hud-chip">${icon(ic)}<div>${k}<b>${v}</b></div></div>`;
    $('#hud-chips').innerHTML =
      chip('wind', 'Ветер', `${fmt(loc.wind)} <span class="nc">м/с</span>`) +
      chip('quake', 'Сейсмичность', loc.seismic ? `${loc.seismic} <span class="nc">${plural(loc.seismic, BALL)}</span>` : 'нет') +
      chip('ground', 'Грунт', GROUND[loc.ground].short);
    $('#hud-chips').classList.toggle('hidden', state.phase !== 'setup');
  }

  // Нижняя панель управления: «Рассчитать» → ход расчёта → действия с результатом
  function renderCtrl() {
    const br = state.bridgeId && bridgeById(state.bridgeId);
    const load = loadById(state.loadId);
    const inten = INTENSITY.find((i) => i.id === state.intensity);
    const side = (cls, html) => `<div class="ctrl-side ${cls}">${html}</div>`;
    let html;
    if (state.phase === 'setup') {
      html =
        side('l', br ? `Мост <b>${br.name}</b>` : 'Тип моста не выбран') +
        `<div class="ctrl-main"><button class="hud-btn primary big" id="btn-calc" data-act="calc" ${br ? '' : 'disabled'}>${icon('calc')}Рассчитать</button></div>` +
        side('r', `<span class="nc">q</span> = <b>${fmt(load.q * load.dyn * inten.k, 1)}</b> <span class="nc">кН/м</span>`);
    } else if (state.phase === 'calc') {
      html =
        side('l', `${br.name} · ${load.short}`) +
        `<div class="ctrl-main"><div class="prog"><div class="prog-top"><span id="calc-title">Сканирование конструкции</span><b id="calc-pct">0%</b></div><div class="bar"><i id="calc-bar" style="width:0"></i></div></div></div>` +
        side('r', `<span class="nc">u</span> = <span class="u-val" id="g-val">0%</span>`);
    } else {
      const res = state.result;
      const fail = res.status === 'fail';
      const b = (act, ic, t, extra = '') => `<button class="hud-btn" data-act="${act}" ${extra}>${icon(ic)}${t}</button>`;
      html = `<div class="ctrl-main">${fail ? '' : b('edit', 'back', 'Изменить мост')}${b('stress', 'stress', 'Карта напряжений', 'id="btn-stress"')}${b('analysis', 'book', 'Разбор кейса')}${b(
        'res-theory',
        'info',
        'Теория',
        `data-id="${res.worst.theory}"`
      )}${
        fail
          ? `<button class="hud-btn primary" data-act="edit">${icon('back')}Изменить мост</button>`
          : `<button class="hud-btn primary" data-act="next-loc">Далее${icon('next')}</button>`
      }</div>`;
    }
    $('#ctrl').innerHTML = html;
  }

  function renderBuild() {
    renderStepper();
    renderTools();
    renderBuildRight();
    renderChips();
    renderCtrl();
    $('#place-hint').classList.toggle('hidden', !!state.bridgeId);
  }

  function renderBuildRight() {
    const loc = locationById(state.locId);
    const load = loadById(state.loadId);
    const q = load.q * load.dyn;
    $('#build-right').innerHTML = `
      <div class="props-head">
        <div class="kicker">Параметры расчёта</div>
        <h2 class="props-title">Нагрузка</h2>
        <div class="props-sub">${purposeById(loc.purpose).name} мост · ${load.name}</div>
      </div>
      <div class="props-body">
        <div class="load-card">${icon(load.icon)}<div><b>${load.short}</b><span>${load.note}</span></div></div>
        <div class="sec">Расчётная нагрузка</div>
        ${prop('Нагрузка <span class="nc">q</span>', fmt(q, 1), 'кН/м', { cls: 'hi' })}
        <p class="q-note">${loc.loadInfo}</p>
        <div class="sec">Условия задачи</div>
        ${prop('Ширина препятствия', fmt(loc.span), 'м')}
        ${prop('Промежу&shy;точные опоры', loc.maxPiers ? `до ${loc.maxPiers}` : `${icon('warning')}нельзя`, '', { cls: loc.maxPiers ? '' : 'bad' })}
        ${prop('Судовой ход', loc.fairway ? fmt(loc.fairway) : 'нет', loc.fairway ? 'м' : '')}
        ${prop('Грунт', GROUND[loc.ground].short)}
        ${prop('Ветер', fmt(loc.wind), 'м/с')}
        ${prop('Год постройки', String(loc.year))}
      </div>`;
  }

  async function chooseBridge(id) {
    if (state.phase !== 'setup') return;
    state.bridgeId = id;
    $$('#bridge-grid .tool').forEach((t) => t.classList.toggle('active', t.dataset.id === id));
    renderToolName();
    renderStepper();
    renderCtrl();
    $('#place-hint').classList.add('hidden');
    renderBuildRight();
    const w = engine.world;
    const b = bridgeById(id);
    const built = w.setBridge(id, spanLayout(w.loc, b).spans, b.color);
    w.setSurface(loadById(state.loadId).rail ? 'rail' : 'road');
    const cam = buildCam();
    engine.flyTo(cam.pos, cam.target, 1.4);
    viewLimits(w, cam);
    await reveal(built, 1.6);
  }

  function chooseLoad(id) {
    if (state.phase !== 'setup') return;
    state.loadId = id;
    engine.world.setSurface?.(loadById(id).rail ? 'rail' : 'road');
    renderBuildRight();
    renderStepper();
    renderCtrl();
  }

  function setIntensity(id) {
    if (state.phase !== 'setup') return;
    state.intensity = id;
    renderBuildRight();
    renderStepper();
    renderCtrl();
  }

  async function runCalc() {
    if (!state.bridgeId || busy) return;
    busy = true;
    ui.classList.add('is-busy');
    const loc = locationById(state.locId);
    const br = bridgeById(state.bridgeId);
    const load = loadById(state.loadId);
    const res = calculate(loc, br, load, state.intensity);
    const w = engine.world;
    const b = w.bridge;
    state.phase = 'calc';
    state.result = res;
    state.stressMap = false;
    resetFx();
    bridgeUniforms.uViz.value = 0;
    w.traffic.clear();
    $('#result').classList.add('hidden');
    $('#risk').classList.add('hidden');
    $('#stress-legend').classList.add('hidden');
    $('#build-left').classList.add('locked');
    $('#build-right').classList.add('away');
    renderStepper();
    renderChips();
    renderCtrl();
    updateShift();

    // ссылки берутся один раз: даже если панель перерисуют, анимация расчёта не сломается
    const steps = $$('#stepper .cs');
    const bar = $('#calc-bar');
    const pctEl = $('#calc-pct');
    const titleEl = $('#calc-title');
    const gVal = $('#g-val');
    const setProgress = (p) => {
      bar.style.width = `${(p * 100).toFixed(1)}%`;
      pctEl.textContent = `${Math.round(p * 100)}%`;
      const n = p * CALC_STEPS.length;
      steps.forEach((s, i) => {
        s.classList.toggle('done', i < Math.floor(n) || p >= 1);
        s.classList.toggle('run', i === Math.floor(n) && p < 1);
      });
    };
    const setGauge = (u) => {
      gVal.textContent = pct(u);
      gVal.style.color = uColor(u);
    };

    // лёгкое приближение к мосту на время испытания (ракурс подобран так, что мост остаётся в рамке)
    const cam = buildCam(0.95);
    const camPos = cam.pos;
    engine.setOrbit(0);
    engine.flyTo(camPos, cam.target, 2.4);
    viewLimits(engine.world, cam);

    const ext = bridgeExtent(b);
    for (let pass = 0; pass < 2; pass++) {
      await animate(
        1.35,
        (k) => {
          bridgeUniforms.uScanX.value = lerp(ext.min - 6, ext.max + 6, k);
          setProgress(((pass + k) / 2) * 0.45);
          setGauge(res.maxU * 0.25 * ((pass + k) / 2));
        },
        ease.linear
      );
    }
    bridgeUniforms.uScanX.value = -1e5;
    titleEl.textContent = 'Испытание нагрузкой';
    w.startTraffic(trafficKind(load));
    const Ls = (b.spanB - b.spanA) / b.spans;
    const stiff = res.checks.find((c) => c.id === 'stiffness').u;
    const passAmp = Math.min(stiff, 1) * Ls * 0.006;
    const failAmp = clamp(res.maxU - 0.5, 0.7, 2.6) * Ls * 0.028;
    await animate(
      3.2,
      (k) => {
        bridgeUniforms.uDefAmp.value = passAmp * Math.min(1, k * 1.4);
        setProgress(0.45 + 0.55 * k);
        setGauge(res.maxU * (0.25 + 0.75 * ease.inOut(k)));
      },
      ease.linear
    );
    setProgress(1);
    setGauge(res.maxU);
    titleEl.textContent = 'Расчёт завершён';

    state.phase = 'result';
    renderStepper();
    sound(res.status);
    if (res.status === 'fail') {
      fx.mode = 'fail';
      fx.t0 = clock.now;
      $('#vignette').className = 'vignette fail';
      const seq = fxSeq;
      animate(1.8, (k) => seq === fxSeq && (bridgeUniforms.uDefAmp.value = lerp(passAmp, failAmp, k)), ease.outBack);
      state.resultAmp = failAmp;
    } else {
      state.resultAmp = passAmp;
      fx.mode = res.status;
      fx.t0 = clock.now;
      $('#vignette').className = `vignette ${res.status === 'ok' ? 'ok' : ''}`;
    }
    if (res.stars > (state.progress[loc.id] || 0)) {
      state.progress[loc.id] = res.stars;
      saveProgress();
      refreshHeader();
    }
    await animate(0.5, () => {});
    renderResult(res, loc, br, load);
    renderCtrl();
    $('#result').classList.remove('hidden');
    $('#risk').classList.remove('hidden');
    updateShift();
    busy = false;
    ui.classList.remove('is-busy');
  }

  // Что можно сделать: подсказки по не пройденным проверкам
  // «Что можно сделать»: причина главного отказа и схемы, которые в этих условиях действительно пройдут
  function advice(res, loc, br, load) {
    const out = [];
    const c = res.worst;
    let why = '';
    if (c.id === 'span')
      why = loc.maxPiers === 0 ? 'Опоры здесь ставить нельзя — нужна схема, перекрывающая препятствие одним пролётом.' : 'Нужна схема с большим пролётом.';
    else if (c.id === 'strength')
      why = load.id === 'rail' && br.railFactor < 0.9 ? 'Для поездов нужна более жёсткая схема.' : 'Нужна схема с большей несущей способностью.';
    else if (c.id === 'stiffness') why = 'Нужна более жёсткая конструкция.';
    else if (c.id === 'wind') why = 'Нужна схема с большей ветроустойчивостью — сравните их в библиотеке.';
    else if (c.id === 'seismic') why = 'Нужна схема с большей сейсмостойкостью.';
    else if (c.id === 'ground')
      why = br.floating
        ? 'Понтоны годятся только для тихой воды на малой высоте.'
        : br.needsRock
          ? 'Арке нужны скальные берега — нужна схема без распора, например арка с затяжкой.'
          : br.thrust
            ? 'Стойкам рамы нужны прочный грунт и высота под пролётом.'
            : 'Течение подмывает опоры — нужен пролёт без опор в русле.';
    else if (c.id === 'fairway')
      why = br.floating ? 'Понтоны перекрывают русло — нужен пролёт над судовым ходом.' : 'Нужен пролёт над всем судовым ходом, без опор в нём.';
    if (why) out.push(why);
    // проверяем расчётом все остальные схемы при той же нагрузке
    const alt = BRIDGES.filter((b) => b.id !== br.id)
      .map((b) => ({ b, r: calculate(loc, b, load, state.intensity, false) }))
      .filter((x) => x.r.status !== 'fail')
      .sort((a, b) => b.r.stars - a.r.stars || a.r.cost - b.r.cost);
    if (alt.length) out.push(`Пройдут проверку: ${alt.slice(0, 3).map((x) => x.b.name.toLowerCase()).join(', ')}.`);
    else out.push('С такой нагрузкой здесь не пройдёт ни одна схема — выберите нагрузку легче.');
    if (state.intensity !== 'low' && calculate(loc, br, load, 'low', false).status !== 'fail')
      out.push('Или снизьте интенсивность движения — при низкой этот мост выдержит.');
    return out;
  }

  function renderResult(res, loc, br, load) {
    const st = { label: res.title || STATUS[res.status].label, short: res.short || STATUS[res.status].short };
    const order = [...res.checks].sort((a, b) => b.u - a.u);
    const passed = res.checks.filter((c) => c.u <= 1).length;
    const n = res.checks.length;
    $('#result').innerHTML = `
      <div class="props-head">
        <div class="kicker">Результат расчёта</div>
        <h2 class="props-title st-${res.status}"><span class="st-tag">${icon(res.status === 'fail' ? 'close' : res.status === 'warn' ? 'warning' : 'check')}</span>${st.short}</h2>
        <div class="props-sub">${br.full}<br><b>${loc.name}</b></div>
      </div>
      <div class="sum"><div class="sum-row"><span>Проверки: ${passed} из ${n}</span><span>[${Math.round((passed / n) * 100)}%]</span></div><div class="bar"><i style="width:${(passed / n) * 100}%;background:${
        passed === n ? 'var(--ok)' : 'var(--text-2)'
      }"></i></div></div>
      <div class="props-body">${order
        .map((c) => {
          const s = c.u > 1 ? 'fail' : c.u > 0.8 ? 'warn' : 'ok';
          const ic = s === 'fail' ? 'close' : s === 'warn' ? 'warning' : 'check';
          return `<div class="chk ${s}"><div class="chk-row">${icon(ic)}${c.name}<span class="pct">${pct(c.u)}</span></div><div class="bar"><i style="width:${Math.min(100, (c.u / 1.25) * 100)}%"></i></div><div class="chk-txt">${
            s === 'fail' ? c.fail : c.text
          }</div></div>`;
        })
        .join('')}</div>`;

    const risk = $('#risk');
    risk.className = `risk ${res.status}`;
    if (res.status === 'fail') {
      // замечания и заключение — как «технические требования» над штампом чертежа
      risk.innerHTML = `<div class="cf"><div class="r-tag">${icon('close')}Замечания</div>
        <div class="r-title">${st.label}</div>
        <h4>Что можно сделать</h4><ul>${advice(res, loc, br, load)
          .map((a) => `<li>${a}</li>`)
          .join('')}</ul></div>`;
    } else {
      risk.innerHTML = `<div class="cf"><div class="r-tag">${icon(res.status === 'ok' ? 'check' : 'warning')}Заключение</div>${
        res.status === 'ok' ? '<div class="stamp">Принято</div>' : ''
      }
        <div class="r-title">${st.label}</div>
        ${starsHtml(res.stars)}
        <p>${res.verdict}</p>
        <div class="proto">${icon('map')}<div><small>В Москве построили</small><b>${loc.real.name}</b> · ${loc.real.year}</div></div>
        <div class="kpi3">
          <div><div class="v">${fmt(res.safety, 2)}</div><div class="k">Запас K</div></div>
          <div><div class="v">${fmt(res.q, 1)}</div><div class="k"><span class="nc">q, кН/м</span></div></div>
          <div><div class="v">${formatCost(res.cost).replace(' ₽', '')}</div><div class="k">Смета, ₽</div></div>
        </div></div>`;
    }
    markClip($('#result'));
  }

  function toggleStress() {
    state.stressMap = !state.stressMap;
    bridgeUniforms.uViz.value = state.stressMap ? 1 : 0;
    bridgeUniforms.uStressScale.value = clamp(state.result?.maxU ?? 0.6, 0.35, 1.4);
    $('#stress-legend').classList.toggle('hidden', !state.stressMap);
    $('#btn-stress')?.classList.toggle('on', state.stressMap);
  }

  function backToSetup() {
    state.phase = 'setup';
    state.stressMap = false;
    resetFx();
    bridgeUniforms.uViz.value = 0;
    engine.world.traffic.clear();
    $('#result').classList.add('hidden');
    $('#risk').classList.add('hidden');
    $('#stress-legend').classList.add('hidden');
    $('#build-left').classList.remove('locked');
    $('#build-right').classList.remove('away');
    renderBuild();
    const cam = buildCam();
    engine.flyTo(cam.pos, cam.target, 1.6);
    viewLimits(engine.world, cam);
    updateShift();
  }

  function nextLocation() {
    const i = LOCATIONS.findIndex((l) => l.id === state.locId);
    state.locId = LOCATIONS[(i + 1) % LOCATIONS.length].id;
    state.bridgeId = null;
    state.pickFor = null;
    go('locations');
  }

  // Разбор кейса: реальный мост и сравнение всех типов каталога в условиях этой задачи
  function openAnalysis() {
    const loc = locationById(state.locId);
    const load = loadById(loc.load);
    const rows = BRIDGES.map((b) => {
      const r = calculate(loc, b, load, 'mid', false);
      const best = loc.ideal.includes(b.id) && r.status !== 'fail';
      const st = r.status === 'fail' ? 'fail' : best ? 'best' : 'ok';
      const why = r.status === 'fail' ? r.worst.fail : best ? 'Так и построили в Москве.' : loc.notes?.[b.id] || r.verdict;
      const tag = st === 'fail' ? `${icon('close')}Не подходит` : st === 'best' ? `${icon('check')}Лучший выбор` : `${icon('warning')}Хуже`;
      return `<div class="an-row ${st} ${b.id === state.bridgeId ? 'mine' : ''}"><span class="an-ic">${icon(b.icon)}</span><div class="an-name">${b.name}${b.id === state.bridgeId ? '<small>ваш выбор</small>' : ''}</div><div class="an-tag">${tag}</div><div class="an-why">${why}</div></div>`;
    }).join('');
    $('#an-crumbs').innerHTML = `<span>Мостострой · Разбор кейса</span><b>${loc.name}</b>`;
    $('#an-body').innerHTML = `
      <div class="an-proto">
        <div class="kicker">Как решили в Москве</div>
        <h2>${loc.real.name}</h2>
        <div class="an-year">${loc.place}</div>
        <p>${loc.real.text}</p>
        <div class="sec">Что определило выбор</div>
        <p class="txt">${loc.brief}</p>
        <div class="sec">Нагрузка</div>
        <p class="txt">${loc.loadInfo}</p>
      </div>
      <div class="an-table">
        <div class="kicker">Типология в условиях кейса</div>
        <div class="an-head"><span></span><span>Тип моста</span><span>Итог</span><span>Почему</span></div>
        ${rows}
      </div>`;
    $('#analysis').classList.add('show');
  }

  // ────────────────────────────── покадровое обновление эффектов
  function update(dt, t) {
    if (state.libExplode && state.screen === 'library') placeExplodeLabels();
    const u = bridgeUniforms;
    const br = engine.world?.bridge;
    if (br?.halo) {
      br.halo.visible = u.uGlow.value > 0.05;
      u.uInflate.value = clamp(engine.world.S * 0.0045, 0.22, 0.9);
    }
    if (fx.mode === 'fail') {
      vignette.style.opacity = (0.775 + 0.225 * Math.sin(t * 5.24)).toFixed(3);
      u.uGlowColor.value.copy(RED);
      u.uGlow.value = 1.5 + 0.8 * Math.sin(t * 6.0);
      u.uShake.value = 0.3 + 0.2 * Math.max(0, 1 - (t - fx.t0) / 2);
      const tr = engine.world?.traffic;
      if (tr) tr.speedK = Math.max(0, tr.speedK - dt * 0.7);
    } else if (fx.mode === 'warn') {
      u.uGlowColor.value.copy(AMBER);
      u.uGlow.value = 0.45 + 0.25 * Math.sin(t * 3.5);
    } else if (fx.mode === 'ok') {
      const k = t - fx.t0;
      u.uGlowColor.value.copy(GREEN);
      u.uGlow.value = 0.18 + 1.3 * Math.exp(-k * 1.1);
      if (k < 1.6 && engine.world?.bridge) {
        const ext = bridgeExtent(engine.world.bridge);
        u.uScanColor.value.copy(GREEN);
        u.uScanX.value = lerp(ext.min - 6, ext.max + 6, k / 1.6);
      } else if (u.uScanX.value > -1e4) {
        u.uScanX.value = -1e5;
        u.uScanColor.value.copy(CYAN);
      }
    }
    // на карте напряжений свечение результата приглушено, иначе оно смешивается со шкалой цвета
    if (state.stressMap && fx.mode !== 'none') u.uGlow.value *= fx.mode === 'fail' ? 0.2 : 0;
  }

  // после изменения размера окна ракурс конструктора и библиотеки подбирается заново
  let refitTimer = 0;
  window.addEventListener('resize', () => {
    updateShift();
    markClip($('#loc-details'));
    markClip($('#lib-details'));
    clearTimeout(refitTimer);
    refitTimer = setTimeout(() => {
      if (demo || busy || transitioning) return;
      let cam;
      if (state.screen === 'build') cam = buildCam(state.phase === 'setup' ? 1 : 0.95);
      else if (state.screen === 'library') cam = libCam(engine.world);
      else return;
      engine.flyTo(cam.pos, cam.target, 0.6);
      viewLimits(engine.world, cam, state.screen === 'build');
    }, 250);
  });
  applyPrefs();
  renderSettings();

  return {
    state,
    go,
    update,
    getWorld,
    getRoom,
    selectLocation,
    chooseBridge,
    chooseLoad,
    setIntensity,
    runCalc,
    toggleStress,
    toggleForces,
    selectLibBridge,
    toggleExplode,
    pickBridge,
    openAnalysis,
    buildCase,
    openChapter,
    answerQuiz,
    backToSetup,
    toast,
    fadeTo,
    resetFx,
    isBusy: () => busy,
    openSettings,
  };
}
