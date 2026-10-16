// Контроллер интерфейса: экраны, состояние игры, связь с 3D-сценой и расчётом.
import * as THREE from 'three';
import { icon, injectSprite, LOGO_MARK } from './icons.js';
import { LOCATIONS, GROUND, locationById } from '../data/locations.js';
import { BRIDGES, bridgeById } from '../data/bridges.js';
import { LOADS, INTENSITY, loadById } from '../data/loads.js';
import { THEORY, theoryById } from '../data/theory.js';
import { calculate, fmt, formatCost, STATUS } from '../core/calc.js';
import { spanLayout } from '../core/calc.js';
import { animate, ease, clock } from '../core/clock.js';
import { bridgeUniforms } from '../world/materials.js';
import { createLocationWorld } from '../world/locationScene.js';
import { createShowroom } from '../world/showroom.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

const STORAGE_KEY = 'mostostroy-progress-v1';
const RED = new THREE.Color(1.0, 0.03, 0.02);
const GREEN = new THREE.Color(0.1, 1.0, 0.45);
const AMBER = new THREE.Color(1.0, 0.62, 0.05);
const CYAN = new THREE.Color(0.25, 0.85, 1.0);

const starsHtml = (n, total = 3) =>
  `<span class="stars">${Array.from({ length: total }, (_, i) => icon('star', i < n ? 'on' : 'off')).join('')}</span>`;
const diffHtml = (n) => `<span class="diff">${[1, 2, 3, 4].map((i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`;
const pct = (u) => `${Math.round(u * 100)}%`;

export function createApp(engine, { demo = false } = {}) {
  injectSprite();
  const ui = $('#ui');
  const fadeEl = $('#fade');

  const state = {
    screen: null,
    locId: 'gorge',
    bridgeId: null,
    loadId: 'trucks',
    intensity: 'mid',
    libBridge: 'suspension',
    libForces: false,
    theoryId: 'forces',
    phase: 'setup',
    result: null,
    stressMap: false,
    quiz: {},
    read: new Set(['history']),
    progress: demo ? { canal: 3, river: 2 } : loadProgress(),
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
  ui.innerHTML = `
    <div class="screen" id="scr-menu">
      <div class="shade"></div>
      <div class="menu-col">
        <div class="menu-logo">${LOGO_MARK}<div class="menu-title">МОСТО<span>СТРОЙ</span></div></div>
        <div class="menu-tag">3D-симулятор инженера-мостостроителя. <b>Выбери местность, подбери тип моста и проверь его расчётом.</b></div>
        <div class="menu-btns">
          <button class="menu-btn primary" data-act="go" data-to="locations">${icon('play')}<span>Строить мост<span class="sub">6 локаций с разной географией</span></span>${icon('next', 'go')}</button>
          <button class="menu-btn" data-act="go" data-to="library">${icon('library')}<span>Библиотека мостов<span class="sub">7 готовых 3D-моделей</span></span>${icon('chevron', 'go')}</button>
          <button class="menu-btn" data-act="go" data-to="theory">${icon('book')}<span>Теория мостостроения<span class="sub">6 глав с иллюстрациями и тестами</span></span>${icon('chevron', 'go')}</button>
          <button class="menu-btn" data-act="settings">${icon('settings')}<span>Настройки</span>${icon('chevron', 'go')}</button>
        </div>
        <div class="menu-progress" id="menu-stats"></div>
      </div>
      <div class="menu-foot">Электронный образовательный ресурс · <b>Прототип 0.9</b><br>Для учащихся 7–11 классов и студентов строительных специальностей</div>
    </div>

    <div class="screen" id="scr-locations">
      <div class="panel left">
        <div class="panel-head">${icon('map')}<span class="label">Выбор локации</span></div>
        <div class="list scroll" id="loc-list"></div>
      </div>
      <div class="view-title"><div class="label" id="loc-view-region"></div><h1 id="loc-view-name"></h1></div>
      <div class="panel right details" id="loc-details"></div>
      <div class="view-hint"><span class="chip">${icon('orbit')}Зажмите кнопку мыши, чтобы осмотреть местность</span></div>
    </div>

    <div class="screen" id="scr-library">
      <div class="panel left">
        <div class="panel-head">${icon('library')}<span class="label">Библиотека моделей</span></div>
        <div class="list scroll" id="lib-list"></div>
      </div>
      <div class="panel right details" id="lib-details"></div>
      <div class="panel legend hidden" id="lib-legend">
        <span><i class="sw" style="background:#2a73ff"></i>Сжатие</span>
        <span><i class="sw" style="background:#ff4728"></i>Растяжение</span>
        <span><i class="sw" style="background:linear-gradient(90deg,#ff4728,#8c99a8,#2a73ff)"></i>Изгиб</span>
        <span><i class="sw" style="background:#8c99a8"></i>Без усилий</span>
      </div>
    </div>

    <div class="screen" id="scr-theory">
      <div class="veil"></div>
      <div class="panel left">
        <div class="panel-head">${icon('book')}<span class="label">Теория мостостроения</span></div>
        <div class="list scroll" id="th-list"></div>
      </div>
      <div class="panel article scroll" id="th-article"></div>
      <div class="panel right" id="th-side"></div>
    </div>

    <div class="screen" id="scr-build">
      <div class="panel stepper" id="stepper"></div>
      <div class="panel left" id="build-left">
        <div class="panel-head">${icon('library')}<span class="label">Шаг 2 · Тип моста</span></div>
        <div class="grid2 scroll" id="bridge-grid"></div>
      </div>
      <div class="panel right" id="build-right"></div>
      <div class="place-hint" id="place-hint"><div class="ring">${icon('target')}</div><div class="t">Выберите тип моста из библиотеки</div><div class="s">Модель появится над препятствием</div></div>
      <div class="panel calc-hud hidden" id="calc-hud"></div>
      <div class="panel gauge hidden" id="gauge"></div>
      <div class="panel result hidden" id="result"></div>
      <div class="panel legend hidden" id="stress-legend"><span>Низкие</span><i class="ramp"></i><span>Предельные напряжения</span></div>
      <div class="vignette" id="vignette"></div>
    </div>

    <div class="topbar hidden" id="topbar">
      <div class="brand" data-act="go" data-to="menu">${LOGO_MARK}<div><div class="brand-name">МОСТОСТРОЙ</div><div class="brand-sub">Образовательный 3D-симулятор</div></div></div>
      <div class="nav">
        <button class="nav-item" data-act="go" data-to="locations" data-nav="locations">${icon('map')}Строительство</button>
        <button class="nav-item" data-act="go" data-to="library" data-nav="library">${icon('library')}Библиотека мостов</button>
        <button class="nav-item" data-act="go" data-to="theory" data-nav="theory">${icon('book')}Теория</button>
      </div>
      <div class="spacer"></div>
      <span class="chip" id="star-chip"></span>
      <div class="engineer"><div class="avatar">ИМ</div><div><div class="name">Иван Мостов</div><div class="rank" id="rank"></div></div></div>
      <button class="btn btn-icon" data-act="settings" title="Настройки">${icon('settings')}</button>
      <button class="btn btn-icon" data-act="go" data-to="menu" title="Главное меню">${icon('home')}</button>
    </div>

    <div class="panel toast" id="toast"></div>
    <div class="modal-wrap" id="settings">
      <div class="panel modal">
        <div class="panel-head">${icon('settings')}<span class="label">Настройки</span><button class="btn btn-icon" style="margin-left:auto;height:2.4rem;width:2.4rem" data-act="settings-close">${icon('close')}</button></div>
        <div class="panel-body">
          <div class="set-row">${icon('layers')}Качество графики<div class="ctl seg" style="width:15rem"><button>Среднее</button><button class="active">Высокое</button><button>Ультра</button></div></div>
          <div class="set-row">${icon('sound')}Громкость<div class="ctl range"><i></i><b></b></div></div>
          <div class="set-row">${icon('hint')}Подсказки при выборе моста<div class="ctl toggle on" style="padding:0;border:0;background:none"><span class="sw"></span></div></div>
          <div class="set-row">${icon('user')}Режим<div class="ctl seg" style="width:15rem;grid-template-columns:1fr 1fr"><button class="active">Ученик</button><button>Учитель</button></div></div>
          <div class="set-row" style="border:0">${icon('info')}Язык<div class="ctl chip">Русский</div></div>
        </div>
      </div>
    </div>`;

  // ────────────────────────────── обработчики
  ui.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (!el || busy) return;
    const d = el.dataset;
    switch (d.act) {
      case 'go':
        go(d.to);
        break;
      case 'loc':
        selectLocation(d.id);
        break;
      case 'build':
        go('build');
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
        $('#settings').classList.add('show');
        break;
      case 'settings-close':
        $('#settings').classList.remove('show');
        break;
    }
  });

  // ────────────────────────────── вспомогательное
  function toast(text, ic = 'info', dur = 2.6) {
    const t = $('#toast');
    t.innerHTML = `${icon(ic)}${text}`;
    t.classList.add('show');
    clearTimeout(t._h);
    animate(dur, () => {}).then(() => t.classList.remove('show'));
  }

  async function fadeTo(v, dur = 0.35) {
    const from = +fadeEl.style.opacity || 0;
    await animate(dur, (k) => (fadeEl.style.opacity = String(lerp(from, v, k))));
  }

  function updateShift() {
    const scr = $(`#scr-${state.screen}`);
    const W = window.innerWidth;
    let L = 0;
    let R = W;
    if (!scr) return engine.setShift(0);
    const lp = scr.querySelector('.panel.left:not(.away)');
    const rp = [...scr.querySelectorAll('.panel.right:not(.away), .panel.result:not(.hidden)')][0];
    if (lp && state.screen !== 'theory') L = lp.offsetLeft + lp.offsetWidth;
    if (rp && state.screen !== 'theory') R = rp.offsetLeft;
    if (state.screen === 'menu') L = W * 0.36;
    engine.setShift((L + R) / 2 - W / 2);
  }

  function resetFx() {
    fx.mode = 'none';
    const u = bridgeUniforms;
    u.uGlow.value = 0;
    u.uDefAmp.value = 0;
    u.uShake.value = 0;
    u.uScanX.value = -1e5;
    u.uReveal.value = 1e5;
    u.uScanColor.value.copy(CYAN);
    $('#vignette').className = 'vignette';
  }

  function bridgeExtent(b) {
    const box = new THREE.Box3().setFromObject(b.group);
    return { min: box.min.x, max: box.max.x };
  }

  async function reveal(b, dur = 1.5) {
    const ext = bridgeExtent(b);
    bridgeUniforms.uReveal.value = ext.min;
    await animate(dur, (k) => (bridgeUniforms.uReveal.value = lerp(ext.min - 2, ext.max + 4, k)), ease.inOut);
    bridgeUniforms.uReveal.value = 1e5;
  }

  // ────────────────────────────── навигация
  async function go(screen, opts = {}) {
    if (screen === state.screen && !opts.force) {
      if (screen === 'theory' && opts.chapter) openChapter(opts.chapter);
      return;
    }
    const prev = state.screen;
    state.screen = screen;
    $$('.screen').forEach((s) => s.classList.toggle('active', s.id === `scr-${screen}`));
    $('#topbar').classList.toggle('hidden', screen === 'menu');
    $$('.nav-item').forEach((n) => n.classList.toggle('active', n.dataset.nav === (screen === 'build' ? 'locations' : screen)));
    $('#settings').classList.remove('show');
    refreshHeader();
    if (screen !== 'build') {
      state.phase = 'setup';
      resetFx();
      bridgeUniforms.uViz.value = 0;
    }
    if (screen === 'menu') {
      renderMenu();
      await showWorld('menu', prev);
    } else if (screen === 'locations') {
      renderLocations();
      await showWorld('locations', prev);
    } else if (screen === 'library') {
      renderLibrary();
      await showWorld('library', prev);
    } else if (screen === 'theory') {
      state.theoryId = opts.chapter || state.theoryId;
      renderTheory();
      engine.setInteractive(false);
      engine.setOrbit(0.03);
    } else if (screen === 'build') {
      enterBuild();
      await showWorld('build', prev);
    }
    updateShift();
  }

  async function showWorld(kind, prev) {
    let w;
    let cam;
    if (kind === 'menu') {
      w = getWorld('strait');
      w.setBridge('suspension', 1, bridgeById('suspension').color);
      w.setSurface('road');
      w.startTraffic('cars');
      cam = { pos: new THREE.Vector3(-118, 22, 132), target: new THREE.Vector3(38, 40, 0) };
    } else if (kind === 'locations') {
      w = getWorld(state.locId);
      w.clearBridge();
      cam = w.view || { pos: w.cam.pos.clone().sub(w.cam.target).multiplyScalar(1.12).add(w.cam.target), target: w.cam.target };
    } else if (kind === 'library') {
      w = getRoom();
      const b = bridgeById(state.libBridge);
      w.setBridge(b.id, b.color);
      bridgeUniforms.uViz.value = state.libForces ? 2 : 0;
      cam = { pos: w.cam.pos, target: new THREE.Vector3(0, w.D * 0.75, 0) };
    } else {
      w = getWorld(state.locId);
      if (state.bridgeId) {
        const b = bridgeById(state.bridgeId);
        w.setBridge(b.id, spanLayout(w.loc, b).spans, b.color);
      } else w.clearBridge();
      w.setSurface(state.loadId === 'rail' ? 'rail' : 'road');
      cam = w.cam;
    }
    const sameWorld = engine.world === w;
    if (!sameWorld) {
      if (prev !== null) await fadeTo(1, 0.3);
      engine.setWorld(w, cam);
      updateShift();
      engine.shift = engine.shiftTarget;
      engine.applyShift();
      await fadeTo(0, 0.6);
    } else {
      w.applySpan?.();
      engine.flyTo(cam.pos, cam.target, 1.6);
    }
    engine.setOrbit(kind === 'menu' ? 0.03 : kind === 'library' ? 0.07 : kind === 'locations' ? 0.025 : 0);
    engine.setInteractive(kind !== 'menu' && !demo);
  }

  function refreshHeader() {
    $('#star-chip').innerHTML = `${icon('star')}<b>${totalStars()}</b>&nbsp;/ ${LOCATIONS.length * 3}`;
    $('#rank').textContent = rank();
  }

  // ────────────────────────────── меню
  function renderMenu() {
    const done = Object.keys(state.progress).length;
    $('#menu-stats').innerHTML = `
      <div class="stat"><div class="v">${done}<small> / ${LOCATIONS.length}</small></div><div class="k">Локаций пройдено</div></div>
      <div class="stat"><div class="v">${totalStars()}<small> / ${LOCATIONS.length * 3}</small></div><div class="k">Звёзд получено</div></div>
      <div class="stat"><div class="v">${state.read.size}<small> / ${THEORY.length}</small></div><div class="k">Глав изучено</div></div>`;
  }

  // ────────────────────────────── локации
  function renderLocations() {
    $('#loc-list').innerHTML = LOCATIONS.map(
      (l) => `
      <div class="card ${l.id === state.locId ? 'active' : ''}" data-act="loc" data-id="${l.id}">
        <div class="ico-box">${icon(l.icon)}</div>
        <div><div class="t1">${l.name}</div><div class="t2">Пролёт ${fmt(l.span)} м</div></div>
        <div class="meta">${diffHtml(l.difficulty)}${starsHtml(state.progress[l.id] || 0)}</div>
      </div>`
    ).join('');
    renderLocDetails();
  }

  function renderLocDetails() {
    const l = locationById(state.locId);
    $('#loc-view-region').textContent = l.region;
    $('#loc-view-name').textContent = l.name;
    const piers = l.maxPiers === 0 ? 'нельзя' : `до ${l.maxPiers}`;
    $('#loc-details').innerHTML = `
      <div class="panel-head">${icon('info')}<span class="label">Условия строительства</span></div>
      <div class="panel-body scroll" style="flex:1">
        <h2>${l.name}</h2>
        <div class="region">${l.region} · сложность ${diffHtml(l.difficulty)}</div>
        <p>${l.brief}</p>
        <div class="params">
          <div class="param">${icon('span')}<div><div class="pv">${fmt(l.span)} м</div><div class="pk">Ширина препятствия</div></div></div>
          <div class="param">${icon('height')}<div><div class="pv">${fmt(l.height)} м</div><div class="pk">Высота над дном / водой</div></div></div>
          <div class="param">${icon('flow')}<div><div class="pv">${fmt(l.flow, 1)} м/с</div><div class="pk">Скорость течения</div></div></div>
          <div class="param">${icon('wind')}<div><div class="pv">${fmt(l.wind)} м/с</div><div class="pk">Расчётный ветер</div></div></div>
          <div class="param">${icon('quake')}<div><div class="pv">${l.seismic ? `${l.seismic} баллов` : 'нет'}</div><div class="pk">Сейсмичность</div></div></div>
          <div class="param">${icon('ground')}<div><div class="pv">${GROUND[l.ground].short[0].toUpperCase() + GROUND[l.ground].short.slice(1)}</div><div class="pk">Грунт основания</div></div></div>
          <div class="param ${l.maxPiers === 0 ? 'bad' : ''}">${icon('pier')}<div><div class="pv">${piers}</div><div class="pk">Промежуточные опоры</div></div></div>
          <div class="param">${icon('ship')}<div><div class="pv">${l.fairway ? `${fmt(l.fairway)} м` : 'нет'}</div><div class="pk">Судовой ход</div></div></div>
        </div>
        <div class="task"><div class="label">${icon('target')}Задание</div>${l.task}</div>
      </div>
      <div class="panel-foot"><button class="btn btn-primary btn-lg btn-block" data-act="build">Начать строительство ${icon('next')}</button></div>`;
  }

  async function selectLocation(id) {
    if (id === state.locId && engine.world?.id === id) return;
    state.locId = id;
    state.bridgeId = null;
    $$('#loc-list .card').forEach((c) => c.classList.toggle('active', c.dataset.id === id));
    renderLocDetails();
    await showWorld('locations', state.screen);
  }

  // ────────────────────────────── библиотека
  function renderLibrary() {
    $('#lib-list').innerHTML = BRIDGES.map(
      (b) => `
      <div class="card ${b.id === state.libBridge ? 'active' : ''}" data-act="lib" data-id="${b.id}">
        <div class="ico-box">${icon(b.icon)}</div>
        <div><div class="t1">${b.name}</div><div class="t2">${b.spanRange}</div></div>
      </div>`
    ).join('');
    renderLibDetails();
  }

  function renderLibDetails() {
    const b = bridgeById(state.libBridge);
    const spanTxt = b.floating ? 'не ограничен' : `${fmt(b.maxSpan)} м`;
    const spanK = b.floating ? 1 : Math.log10(b.maxSpan / 30) / Math.log10(2000 / 30);
    const bars = [
      ['Макс. пролёт', spanTxt, spanK],
      ['Несущая способность', `${b.capacity} кН/м`, b.capacity / 90],
      ['Ветроустойчивость', `до ${b.windLimit} м/с`, b.windLimit / 50],
      ['Сейсмостойкость', `${fmt(b.seismicLimit, 1)} балла`, b.seismicLimit / 9],
      ['Стоимость 1 м', `${fmt(b.costPerM, 1)} млн ₽`, b.costPerM / 4.5],
    ];
    $('#lib-details').innerHTML = `
      <div class="panel-head">${icon('info')}<span class="label">Характеристики модели</span></div>
      <div class="panel-body scroll" style="flex:1">
        <h2>${b.full}</h2>
        <div class="region">${b.material}</div>
        <p>${b.summary}</p>
        <div class="bars">${bars
          .map(([k, v, f]) => `<div class="bar-row"><div class="bl">${k}<b>${v}</b></div><div class="bar"><i style="width:${Math.round(clamp(f, 0.04, 1) * 100)}%"></i></div></div>`)
          .join('')}</div>
        <div class="pc">
          <div class="plus"><span class="label">Достоинства</span><ul>${b.pros.map((p) => `<li>${icon('check')}${p}</li>`).join('')}</ul></div>
          <div class="minus"><span class="label">Ограничения</span><ul>${b.cons.map((p) => `<li>${icon('close')}${p}</li>`).join('')}</ul></div>
        </div>
        <div class="examples"><span class="label">Примеры</span><br>${b.examples.join(' · ')}</div>
      </div>
      <div class="panel-foot" style="display:flex;flex-direction:column;gap:.6rem">
        <div class="toggle ${state.libForces ? 'on' : ''}" data-act="lib-forces">${icon('forces')}Схема усилий<span class="sw"></span></div>
        <button class="btn btn-block" data-act="lib-theory">${icon('book')}Подробнее в теории</button>
      </div>`;
    $('#lib-legend').classList.toggle('hidden', !state.libForces);
  }

  async function selectLibBridge(id) {
    state.libBridge = id;
    $$('#lib-list .card').forEach((c) => c.classList.toggle('active', c.dataset.id === id));
    renderLibDetails();
    const room = getRoom();
    const b = bridgeById(id);
    const built = room.setBridge(id, b.color);
    engine.flyTo(room.cam.pos.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), 0), new THREE.Vector3(0, room.D * 0.75, 0), 1.2);
    await reveal(built, 1.3);
  }

  function toggleForces() {
    state.libForces = !state.libForces;
    bridgeUniforms.uViz.value = state.libForces ? 2 : 0;
    $('#lib-details .toggle').classList.toggle('on', state.libForces);
    $('#lib-legend').classList.toggle('hidden', !state.libForces);
  }

  // ────────────────────────────── теория
  function renderTheory() {
    $('#th-list').innerHTML = THEORY.map(
      (t, i) => `
      <div class="card ${t.id === state.theoryId ? 'active' : ''} ${state.read.has(t.id) ? 'done' : ''}" data-act="chapter" data-id="${t.id}">
        <div class="ico-box">${icon(t.icon)}</div>
        <div><div class="t1">${t.title}</div><div class="t2">${t.minutes} мин чтения</div></div>
        <div class="meta"><span class="chapter-num">${state.read.has(t.id) ? icon('check') : i + 1}</span></div>
      </div>`
    ).join('');
    renderArticle();
  }

  function renderArticle() {
    const t = theoryById(state.theoryId);
    const idx = THEORY.indexOf(t);
    $('#th-article').innerHTML = `
      <div class="article-head"><div class="ico-box">${icon(t.icon)}</div><div><div class="label">Глава ${idx + 1} из ${THEORY.length}</div><h1>${t.title}</h1></div></div>
      <div class="article-body"><p class="lead">${t.lead}</p>${t.body}</div>`;
    $('#th-article').scrollTop = 0;
    const q = t.quiz;
    const ans = state.quiz[t.id];
    $('#th-side').innerHTML = `
      <div class="panel-head">${icon('hint')}<span class="label">Проверь себя</span></div>
      <div class="panel-body quiz">
        <div class="q">${q.q}</div>
        ${q.options
          .map((o, i) => {
            let cls = '';
            if (ans !== undefined) cls = i === q.answer ? 'right' : i === ans ? 'wrong' : '';
            return `<div class="opt ${cls}" data-act="quiz" data-i="${i}"><span class="dot"></span>${o}</div>`;
          })
          .join('')}
        <div class="res">${ans === undefined ? '' : ans === q.answer ? '<span style="color:var(--c-ok);font-weight:700">Верно! Глава засчитана.</span>' : '<span style="color:var(--c-fail);font-weight:700">Неверно — перечитай раздел.</span>'}</div>
      </div>
      <div class="panel-head" style="border-top:1px solid var(--line)">${icon('book')}<span class="label">Ключевые понятия</span></div>
      <div class="panel-body glossary scroll" style="flex:1">
        <div><b>Пролёт</b> — расстояние между соседними опорами моста.</div>
        <div><b>Распор</b> — горизонтальная сила, с которой арка давит на берега.</div>
        <div><b>Пилон</b> — высокая опора, к которой крепятся ванты или кабели.</div>
        <div><b>Прогиб</b> — вертикальное перемещение пролёта под нагрузкой.</div>
        <div><b>Запас прочности</b> — во сколько раз несущая способность больше нагрузки.</div>
      </div>`;
  }

  function openChapter(id) {
    state.theoryId = id;
    renderTheory();
  }

  function answerQuiz(i) {
    const t = theoryById(state.theoryId);
    if (state.quiz[t.id] !== undefined) return;
    state.quiz[t.id] = i;
    if (i === t.quiz.answer) state.read.add(t.id);
    renderTheory();
  }

  // ────────────────────────────── конструктор
  function enterBuild() {
    const loc = locationById(state.locId);
    if (!state.loadId || state.lastLoc !== loc.id) state.loadId = loc.recommendedLoad;
    state.lastLoc = loc.id;
    state.phase = 'setup';
    state.stressMap = false;
    resetFx();
    bridgeUniforms.uViz.value = 0;
    $('#result').classList.add('hidden');
    $('#calc-hud').classList.add('hidden');
    $('#gauge').classList.add('hidden');
    $('#stress-legend').classList.add('hidden');
    $('#build-left').classList.remove('away');
    $('#build-right').classList.remove('away');
    $('#stepper').classList.remove('away');
    renderBuild();
  }

  function renderStepper() {
    const s = state.bridgeId ? (state.phase === 'setup' ? 3 : 4) : 2;
    const steps = ['Локация', 'Тип моста', 'Нагрузка', 'Расчёт'];
    $('#stepper').innerHTML = steps
      .map((t, i) => {
        const n = i + 1;
        const cls = n < s || (n === 4 && state.phase === 'result') ? 'done' : n === s ? 'current' : '';
        return `${i ? '<span class="step-sep"></span>' : ''}<div class="step ${cls}"><span class="n">${cls === 'done' ? icon('check') : n}</span>${t}${n === 1 ? `: ${locationById(state.locId).name}` : ''}</div>`;
      })
      .join('');
  }

  function renderBuild() {
    renderStepper();
    $('#bridge-grid').innerHTML = BRIDGES.map(
      (b) => `
      <div class="tile ${b.id === state.bridgeId ? 'active' : ''}" data-act="bridge" data-id="${b.id}">
        <span class="check">${icon('check')}</span>
        ${icon(b.icon)}<div class="t1">${b.name}</div><div class="t2">${b.spanRange}</div>
      </div>`
    ).join('');
    renderBuildRight();
    $('#place-hint').classList.toggle('hidden', !!state.bridgeId);
  }

  function renderBuildRight() {
    const loc = locationById(state.locId);
    const load = loadById(state.loadId);
    const inten = INTENSITY.find((i) => i.id === state.intensity);
    const q = load.q * load.dyn * inten.k;
    $('#build-right').innerHTML = `
      <div class="panel-head">${icon('graph')}<span class="label">Шаг 3 · Нагрузка</span></div>
      <div class="panel-body scroll" style="flex:1">
        <div class="section"><span class="label">Тип временной нагрузки</span>
          <div class="loads">${LOADS.map(
            (l) => `<div class="load-tile ${l.id === state.loadId ? 'active' : ''}" data-act="load" data-id="${l.id}">${icon(l.icon)}${l.short}<small>${l.q} кН/м</small></div>`
          ).join('')}</div>
        </div>
        <div class="section"><span class="label">Интенсивность движения</span>
          <div class="seg">${INTENSITY.map((i) => `<button class="${i.id === state.intensity ? 'active' : ''}" data-act="intensity" data-id="${i.id}">${i.name}</button>`).join('')}</div>
          <div class="q-sum"><span class="v">${fmt(q, 1)}</span><span class="k">кН/м — расчётная погонная нагрузка<br>${load.note}</span></div>
        </div>
        <div class="section"><span class="label">Условия локации (учитываются автоматически)</span>
          <div class="cond">
            <div class="cond-row">${icon('span')}Пролёт<b>${fmt(loc.span)} м</b></div>
            <div class="cond-row">${icon('wind')}Ветер<b>${loc.wind} м/с</b></div>
            <div class="cond-row">${icon('quake')}Сейсмичность<b>${loc.seismic ? `${loc.seismic} баллов` : 'нет'}</b></div>
            <div class="cond-row">${icon('ground')}Грунт<b>${GROUND[loc.ground].short}</b></div>
            <div class="cond-row">${icon('flow')}Течение<b>${fmt(loc.flow, 1)} м/с</b></div>
            <div class="cond-row">${icon('pier')}Опоры в пролёте<b>${loc.maxPiers ? `до ${loc.maxPiers}` : 'нельзя'}</b></div>
          </div>
        </div>
      </div>
      <div class="panel-foot"><button class="btn btn-primary btn-lg btn-block" data-act="calc" ${state.bridgeId ? '' : 'disabled'}>${icon('calc')}Рассчитать мост</button></div>`;
  }

  async function chooseBridge(id) {
    if (state.phase !== 'setup') return;
    state.bridgeId = id;
    $$('#bridge-grid .tile').forEach((t) => t.classList.toggle('active', t.dataset.id === id));
    renderStepper();
    $('#place-hint').classList.add('hidden');
    renderBuildRight();
    const w = engine.world;
    const b = bridgeById(id);
    const built = w.setBridge(id, spanLayout(w.loc, b).spans, b.color);
    w.setSurface(state.loadId === 'rail' ? 'rail' : 'road');
    await reveal(built, 1.6);
  }

  function chooseLoad(id) {
    if (state.phase !== 'setup') return;
    state.loadId = id;
    engine.world.setSurface?.(id === 'rail' ? 'rail' : 'road');
    renderBuildRight();
  }

  function setIntensity(id) {
    if (state.phase !== 'setup') return;
    state.intensity = id;
    renderBuildRight();
  }

  const CALC_STEPS = ['Сбор нагрузок', 'Статический расчёт', 'Проверка прочности', 'Прогиб и жёсткость', 'Ветер и сейсмика', 'Основания и опоры'];

  async function runCalc() {
    if (!state.bridgeId || busy) return;
    busy = true;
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
    $('#stress-legend').classList.add('hidden');
    $('#build-left').classList.add('away');
    $('#build-right').classList.add('away');
    renderStepper();
    updateShift();

    const hud = $('#calc-hud');
    hud.innerHTML = `
      <div class="calc-top"><div class="spin"></div><div><div class="label">${br.full} · ${load.short.toLowerCase()}</div><h3 id="calc-title">Идёт расчёт конструкции…</h3></div><div class="pct" id="calc-pct">0%</div></div>
      <div class="progress"><i id="calc-bar"></i></div>
      <div class="calc-steps">${CALC_STEPS.map((s) => `<div class="cs"><span class="d">${icon('check')}</span>${s}</div>`).join('')}</div>`;
    hud.classList.remove('hidden');
    const gauge = $('#gauge');
    gauge.innerHTML = `<div class="label">Коэффициент использования</div><div class="gv" id="g-val">0%</div><div class="gk">u = воздействие / несущая способность</div><div class="bar"><i id="g-bar" style="width:0"></i></div><div class="chip load-chip">${icon(load.icon === 'load-train' ? 'graph' : 'graph')}q = ${fmt(res.q, 1)} кН/м</div>`;
    gauge.classList.remove('hidden');

    const steps = $$('.cs', hud);
    const setProgress = (p) => {
      $('#calc-bar').style.width = `${(p * 100).toFixed(1)}%`;
      $('#calc-pct').textContent = `${Math.round(p * 100)}%`;
      const n = p * CALC_STEPS.length;
      steps.forEach((s, i) => {
        s.classList.toggle('done', i < Math.floor(n) || p >= 1);
        s.classList.toggle('run', i === Math.floor(n) && p < 1);
      });
    };
    const setGauge = (u) => {
      const col = u > 1 ? 'var(--c-fail)' : u > 0.8 ? 'var(--c-warn)' : 'var(--c-ok)';
      $('#g-val').textContent = pct(u);
      $('#g-val').style.color = col;
      $('#g-bar').style.width = `${Math.min(100, (u / 1.25) * 100)}%`;
      $('#g-bar').style.background = col;
    };

    const cam = w.cam;
    const camPos = cam.pos.clone().sub(cam.target).multiplyScalar(0.8).add(cam.target);
    engine.setOrbit(0);
    engine.flyTo(camPos, cam.target, 2.4);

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
    $('#calc-title').textContent = 'Испытание нагрузкой…';
    w.startTraffic(load.id);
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
    hud.classList.add('hidden');

    state.phase = 'result';
    renderStepper();
    if (res.status === 'fail') {
      fx.mode = 'fail';
      fx.t0 = clock.now;
      $('#vignette').className = 'vignette fail';
      animate(1.8, (k) => (bridgeUniforms.uDefAmp.value = lerp(passAmp, failAmp, k)), ease.outBack);
    } else {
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
    gauge.classList.add('hidden');
    renderResult(res, loc, br, load);
    $('#result').classList.remove('hidden');
    updateShift();
    busy = false;
  }

  function renderResult(res, loc, br, load) {
    const st = STATUS[res.status];
    const cls = { ok: 'res-ok', warn: 'res-warn', fail: 'res-fail' }[res.status];
    const badge = { ok: 'ok', warn: 'warning', fail: 'fail' }[res.status];
    const order = [...res.checks].sort((a, b) => b.u - a.u);
    const el = $('#result');
    el.className = `panel result ${cls}`;
    el.innerHTML = `
      <div class="res-head">
        <div class="status"><div class="badge">${icon(badge)}</div><div><h2>${st.label}</h2><div class="sub">${br.full} · ${loc.name}</div></div></div>
        <div class="kpis">
          <div class="kpi"><div class="v k-val">${fmt(res.safety, 2)}</div><div class="k">Запас прочности K</div></div>
          <div class="kpi"><div class="v">${fmt(res.q, 1)}</div><div class="k">Нагрузка, кН/м</div></div>
          <div class="kpi"><div class="v">${formatCost(res.cost).replace(' ₽', '')}</div><div class="k">Смета, ₽</div></div>
        </div>
      </div>
      <div class="panel-body scroll" style="flex:1">
        <div class="verdict">${icon(res.status === 'fail' ? 'warning' : 'hint')}<div>${res.verdict}${
          res.status !== 'fail' ? `<div style="margin-top:.4rem">${starsHtml(res.stars)}</div>` : ''
        }</div></div>
        <div class="checks">${order
          .map((c) => {
            const s = c.u > 1 ? 'fail' : c.u > 0.8 ? 'warn' : 'ok';
            const ic = s === 'fail' ? 'close' : s === 'warn' ? 'warning' : 'check';
            return `<div class="chk ${s}"><div class="row">${icon(ic)}${c.name}<span class="pct">${pct(c.u)}</span></div><div class="bar"><i style="width:${Math.min(100, (c.u / 1.25) * 100)}%"></i></div><div class="txt">${s === 'fail' ? c.fail : c.text}</div></div>`;
          })
          .join('')}</div>
      </div>
      <div class="panel-foot res-actions">
        <button class="btn" data-act="edit">${icon('back')}Изменить мост</button>
        <button class="btn" data-act="stress" id="btn-stress">${icon('stress')}Карта напряжений</button>
        <button class="btn" data-act="retry">${icon('reset')}Повторить</button>
        <button class="btn" data-act="res-theory" data-id="${res.worst.theory}">${icon('book')}Теория</button>
        ${
          res.status === 'fail'
            ? `<button class="btn btn-primary" data-act="edit">${icon('library')}Выбрать другой тип моста</button>`
            : `<button class="btn btn-primary" data-act="next-loc">Следующая локация ${icon('next')}</button>`
        }
      </div>`;
  }

  function toggleStress() {
    state.stressMap = !state.stressMap;
    bridgeUniforms.uViz.value = state.stressMap ? 1 : 0;
    bridgeUniforms.uStressScale.value = clamp(state.result?.maxU ?? 0.6, 0.35, 1.4);
    $('#stress-legend').classList.toggle('hidden', !state.stressMap);
    $('#btn-stress')?.classList.toggle('btn-primary', false);
    $('#btn-stress').style.borderColor = state.stressMap ? 'var(--c-accent-2)' : '';
  }

  function backToSetup() {
    state.phase = 'setup';
    state.stressMap = false;
    resetFx();
    bridgeUniforms.uViz.value = 0;
    engine.world.traffic.clear();
    $('#result').classList.add('hidden');
    $('#stress-legend').classList.add('hidden');
    $('#build-left').classList.remove('away');
    $('#build-right').classList.remove('away');
    renderBuild();
    const w = engine.world;
    engine.flyTo(w.cam.pos, w.cam.target, 1.6);
    updateShift();
  }

  function nextLocation() {
    const i = LOCATIONS.findIndex((l) => l.id === state.locId);
    state.locId = LOCATIONS[(i + 1) % LOCATIONS.length].id;
    state.bridgeId = null;
    go('locations');
  }

  // ────────────────────────────── покадровое обновление эффектов
  function update(dt, t) {
    const u = bridgeUniforms;
    const br = engine.world?.bridge;
    if (br?.halo) {
      br.halo.visible = u.uGlow.value > 0.05;
      u.uInflate.value = clamp(engine.world.S * 0.0045, 0.22, 0.9);
    }
    if (fx.mode === 'fail') {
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
  }

  window.addEventListener('resize', () => updateShift());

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
    openChapter,
    answerQuiz,
    backToSetup,
    toast,
    fadeTo,
    resetFx,
    isBusy: () => busy,
  };
}
