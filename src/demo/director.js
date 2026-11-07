// Сценарий презентационного ролика: виртуальный курсор «играет» в игру,
// подписи поясняют возможности ресурса. Работает в реальном времени (?demo) и покадрово (?demo&capture).
import * as THREE from 'three';
import { BRIDGES } from '../data/bridges.js';
import { LOCATIONS } from '../data/locations.js';
import { THEORY } from '../data/theory.js';
import { wait, animate, ease, clock } from '../core/clock.js';
import { MENU_CAM } from '../ui/app.js';

// Ракурсы заставки и финала: Крымский мост в нижней части кадра, над ним — название
const INTRO_CAM = { pos: new THREE.Vector3(-70, 26, 118), target: new THREE.Vector3(-4, 34, 0) };
const OUTRO_CAM = { pos: new THREE.Vector3(36, 30, 150), target: new THREE.Vector3(0, 38, 0) };

const $ = (s) => document.querySelector(s);

const CURSOR_SVG = `<svg viewBox="0 0 32 32" width="100%" height="100%"><path d="M6 3.5 25.5 17l-8.6 1.4 4.9 9.3-3.6 1.9-4.9-9.4L6.6 26z" fill="#fff" stroke="#0b1626" stroke-width="1.8" stroke-linejoin="round"/></svg><span class="ripple"></span>`;

// всё кликабельное в интерфейсе помечено data-act — курсор подсвечивает его так же, как :hover
const HOVERABLE = '[data-act]';

// Титульный кадр — лист чертежа: рамка с засечками зон, штрихпунктирные оси и штамп справа внизу
// (обозначение, год и бордовая графа «Лист» с номером кадра)
const TICKS = [1, 2, 3, 4, 5, 6, 7].map((i) => `M${20 + i * 235} 20v10M${20 + i * 235} 1060v-10`).join('');
const SLIDE_FRAME =
  `<svg class="tc-frame" viewBox="0 0 1920 1080" preserveAspectRatio="none" aria-hidden="true"><rect x="20" y="20" width="1880" height="1040"/><path class="tk" d="${TICKS}"/><path class="ax" d="M20 900H1900M1500 20V1060"/></svg>` +
  `<div class="tc-corner tl"><small>Электронный образовательный ресурс</small>Мостострой</div><div class="tc-corner bl"><small>Год</small>2026</div><div class="tc-corner br"><small>Лист</small><b id="tc-num">00</b></div>`;
// подзаголовок — подпись размерной линии под названием
const dim = (t) => `<div class="dim"><s class="l"></s><s class="r"></s><b></b><b></b><span>${t}</span></div>`;

export function runDemo(app, engine, { capture = false } = {}) {
  const state = { done: false, events: [] };
  const mark = (type) => state.events.push({ t: +clock.now.toFixed(3), type });
  document.body.insertAdjacentHTML(
    'beforeend',
    `<div id="cursor">${CURSOR_SVG}</div><div id="caption"><div class="cap"><span class="num"><small>Вид</small><b></b></span><span class="txt"></span></div></div>` +
      `<div id="titlecard"><div class="shade"></div>${SLIDE_FRAME}<div class="tc"></div></div>`
  );
  document.body.classList.add('demo');
  const cur = $('#cursor');
  const ripple = cur.querySelector('.ripple');
  const pos = { x: window.innerWidth * 0.62, y: window.innerHeight * 0.7 };
  let hovered = null;

  const place = () => {
    cur.style.transform = `translate(${pos.x - 6}px, ${pos.y - 4}px)`;
    const el = document.elementFromPoint(pos.x, pos.y)?.closest(HOVERABLE) || null;
    if (el !== hovered) {
      hovered?.classList.remove('is-hover');
      el?.classList.add('is-hover');
      hovered = el;
    }
  };

  const target = (sel) => {
    const el = typeof sel === 'string' ? $(sel) : sel;
    if (!el) throw new Error(`demo: нет элемента ${sel}`);
    const r = el.getBoundingClientRect();
    return { el, x: r.left + r.width * 0.5, y: r.top + r.height * 0.55 };
  };

  async function show() {
    cur.style.display = 'block';
    cur.style.opacity = '0';
    place();
    await animate(0.4, (k) => (cur.style.opacity = String(k)));
  }
  async function hide() {
    await animate(0.3, (k) => (cur.style.opacity = String(1 - k)));
    cur.style.display = 'none';
    hovered?.classList.remove('is-hover');
    hovered = null;
  }
  async function moveTo(sel, dur = 0.9) {
    const t = typeof sel === 'object' && 'x' in sel ? sel : target(sel);
    const x0 = pos.x;
    const y0 = pos.y;
    const dx = t.x - x0;
    const dy = t.y - y0;
    const bend = Math.min(80, Math.hypot(dx, dy) * 0.15);
    await animate(
      dur,
      (k) => {
        const arc = Math.sin(Math.PI * k) * bend;
        pos.x = x0 + dx * k + (-dy / (Math.hypot(dx, dy) || 1)) * arc;
        pos.y = y0 + dy * k + (dx / (Math.hypot(dx, dy) || 1)) * arc;
        place();
      },
      ease.inOut
    );
  }
  async function click(sel, { move = 0.85, pause = 0.25 } = {}) {
    if (sel) await moveTo(sel, move);
    await wait(pause);
    const el = document.elementFromPoint(pos.x, pos.y)?.closest('[data-act]');
    // промах (элемент перекрыт или за краем прокрутки) — это ошибка сценария, а не тихий пропуск
    if (sel) {
      const want = typeof sel === 'string' ? $(sel) : sel;
      if (want && el !== want && !want.contains(el) && !el?.contains(want)) throw new Error(`demo: клик мимо ${typeof sel === 'string' ? sel : 'элемента'}`);
    }
    hovered?.classList.add('is-press');
    animate(0.45, (k) => {
      ripple.style.opacity = String(1 - k);
      ripple.style.transform = `scale(${0.4 + k * 1.1})`;
    }, ease.out);
    await wait(0.12);
    hovered?.classList.remove('is-press');
    mark('click');
    el?.click();
    await wait(0.1);
  }
  async function caption(text, num) {
    const c = $('#caption');
    if (c.classList.contains('show')) {
      c.classList.remove('show');
      await wait(0.35);
    }
    c.querySelector('.num b').textContent = num ?? '';
    c.querySelector('.num').style.display = num ? '' : 'none';
    c.querySelector('.txt').textContent = text;
    c.classList.add('show');
  }
  const hideCaption = () => $('#caption').classList.remove('show');
  async function titleCard(html, dur, num = '00') {
    const tc = $('#titlecard');
    tc.querySelector('.tc').innerHTML = html;
    $('#tc-num').textContent = num;
    tc.classList.add('show');
    mark('title');
    if (dur) {
      await wait(dur);
      tc.classList.remove('show');
    }
  }
  async function until(fn, step = 0.1, max = 30) {
    const t0 = clock.now;
    while (!fn() && clock.now - t0 < max) await wait(step);
  }
  async function scrollEl(sel, to, dur) {
    const el = $(sel);
    const from = el.scrollTop;
    await animate(dur, (k) => (el.scrollTop = from + (to - from) * k), ease.inOut);
  }
  const uiEl = $('#ui');
  const setUi = (o) => (uiEl.style.opacity = String(o));

  const TITLE = (kicker, sub, extra = '') =>
    `<div class="tc-kicker">${kicker}</div><div class="tc-head"><h1 class="wordmark">Мостострой</h1>${dim(sub)}</div>${extra}`;

  async function script() {
    // ── 0. Заставка
    setUi(0);
    app.go('menu');
    await wait(0.2);
    engine.jumpTo(INTRO_CAM.pos, INTRO_CAM.target);
    engine.setOrbit(0.03);
    await titleCard(TITLE('Электронный образовательный ресурс · Мосты Москвы', 'Типология мостов на реальных московских кейсах'), 4.6);
    engine.flyTo(MENU_CAM.pos, MENU_CAM.target, 2.2);
    engine.setSway(0.14, 46);
    await wait(0.5);
    await animate(0.8, (k) => setUi(k));

    // ── 1. Меню → кейсы
    await wait(0.6);
    await show();
    await moveTo('#scr-menu .menu-item[data-to="library"]', 1.0);
    await wait(0.6);
    await click('#scr-menu .menu-item[data-to="locations"]', { move: 0.6 });
    caption('Кейсы: мосты Москвы по назначению', '01');
    await wait(1.4);
    await click('#loc-list .row[data-id="mck"]');
    caption('Узнаваемые места: Нескучный сад и здание Академии наук', '01');
    await wait(2.2);
    await click('#loc-list .row[data-id="krymsky"]');
    caption('Садовое кольцо: храм Христа Спасителя и Пётр I', '01');
    await wait(1.6);
    caption('Нагрузка задана массой: поток машин, состав, толпа', '01');
    await moveTo('#loc-details .q-note', 1.0);
    await wait(2.0);

    // ── 2. Каталог: неподходящий тип — уведомление
    hideCaption();
    await click('#scr-locations .txt-btn.primary');
    caption('Каталог: типология мостов по группам', '02');
    await wait(1.4);
    await click('#lib-list .row[data-id="beam"]');
    await wait(1.8);
    await click('#lib-primary .txt-btn');
    caption('Не тот мост — уведомление с причинами', '03');
    await wait(1.2);
    await moveTo('#notice-card ul', 0.9);
    await wait(2.2);
    // всё равно испытать: отказ в 3D подсвечен красным
    await click('#notice [data-act="notice-go"]');
    await wait(1.2);
    caption('Испытание расчётом', '04');
    await click('#btn-calc');
    await moveTo({ x: window.innerWidth * 0.5, y: window.innerHeight * 0.62 }, 1.0);
    await until(() => app.state.phase === 'result' && !app.isBusy());
    mark('fail');
    caption('Балка не перекроет 168 м — отказ подсвечен красным', '04');
    await wait(2.6);
    await moveTo('#result .chk.fail', 1.0);
    await wait(1.4);

    // ── 3. Верный тип — висячий, как у Крымского моста
    await click('#ctrl .hud-btn.primary');
    caption('Висячий мост: один пролёт без опор в русле', '05');
    await wait(1.0);
    await click('#bridge-grid .tool[data-id="suspension"]');
    await wait(2.2);
    await click('#btn-calc');
    await moveTo({ x: window.innerWidth * 0.48, y: window.innerHeight * 0.66 }, 1.0);
    await until(() => app.state.phase === 'result' && !app.isBusy());
    mark('success');
    caption('Так и построили Крымский мост (1938)', '05');
    await wait(1.2);
    await moveTo('#risk .proto', 1.0);
    await wait(1.8);

    // ── 4. Разбор кейса: почему другие схемы хуже
    await click('#ctrl [data-act="analysis"]');
    caption('Разбор кейса: почему другие схемы хуже', '06');
    await wait(1.2);
    await moveTo('#an-body .an-row.best', 1.0);
    await wait(1.6);
    await moveTo('#an-body .an-row[class*="fail"]:last-child', 1.0);
    await wait(1.8);
    await click('#analysis [data-act="analysis-close"]');
    await wait(0.6);

    // ── 5. Разборка моста в каталоге
    hideCaption();
    await click('#scr-build .menu-tab', { move: 0.8 });
    await wait(1.0);
    await click('#scr-menu .menu-item[data-to="library"]', { move: 0.7 });
    await wait(1.0);
    await click('#lib-list .row[data-id="cable"]');
    await wait(2.0);
    await click('#cr-explode');
    caption('Разборка моста: опоры, конструкция, проезд, ванты', '07');
    await wait(3.4);
    await click('#cr-explode');
    await wait(1.4);

    // ── 6. Теория
    await click('#tabs .sheet-tab[data-to="theory"]');
    caption('Теория: глава «Мосты Москвы»', '08');
    await wait(0.8);
    await click('#th-list .ch-tile[data-id="moscow"]');
    await wait(0.8);
    await moveTo('#th-article', 0.6);
    await scrollEl('#th-article', 520, 2.6);
    await wait(0.4);
    await click('#th-side .opt[data-i="0"]');
    await wait(1.4);
    await hide();
    hideCaption();

    // ── 7. Финал
    await animate(0.8, (k) => setUi(1 - k));
    app.go('menu');
    await wait(1.0);
    engine.setOrbit(0.025);
    engine.flyTo(OUTRO_CAM.pos, OUTRO_CAM.target, 6, ease.out);
    await titleCard(
      TITLE(
        'Электронный образовательный ресурс · Мосты Москвы',
        'Построим мост, изучая реальные кейсы',
        `<div class="feats">
           <span class="feat"><b>${LOCATIONS.length}</b>кейсов</span>
           <span class="feat"><b>${BRIDGES.length}</b>типов мостов</span>
           <span class="feat"><b>${THEORY.length}</b>глав теории</span>
           <span class="feat"><b>4</b>назначения</span>
         </div>`
      ),
      0,
      '09'
    );
    await wait(5.0);
    // в конце гаснет и заставка (она выше слоя затемнения), затем полсекунды светлого кадра
    $('#titlecard').classList.remove('show');
    await app.fadeTo(1, 1.2);
    await wait(0.5);
    mark('end');
    state.done = true;
  }

  script().catch((e) => {
    console.error(e);
    state.done = true;
    state.error = String(e);
  });
  return state;
}
