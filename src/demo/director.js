// Сценарий презентационного ролика: виртуальный курсор «играет» в игру,
// подписи поясняют возможности ресурса. Работает в реальном времени (?demo) и покадрово (?demo&capture).
import * as THREE from 'three';
import { wait, animate, ease, clock } from '../core/clock.js';
import { icon, LOGO_MARK } from '../ui/icons.js';

const $ = (s) => document.querySelector(s);

const CURSOR_SVG = `<svg viewBox="0 0 32 32" width="100%" height="100%"><path d="M6 3.5 25.5 17l-8.6 1.4 4.9 9.3-3.6 1.9-4.9-9.4L6.6 26z" fill="#fff" stroke="#0b1626" stroke-width="1.8" stroke-linejoin="round"/></svg><span class="ripple"></span>`;

const HOVERABLE = '.btn, .card, .tile, .menu-btn, .nav-item, .load-tile, .seg button, .opt, .toggle, .brand';

export function runDemo(app, engine, { capture = false } = {}) {
  const state = { done: false, events: [] };
  const mark = (type) => state.events.push({ t: +clock.now.toFixed(3), type });
  document.body.insertAdjacentHTML(
    'beforeend',
    `<div id="cursor">${CURSOR_SVG}</div><div id="caption"><div class="cap"><span class="num"></span><span class="txt"></span></div></div><div id="titlecard"><div class="shade"></div><div class="tc"></div></div>`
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
    c.querySelector('.num').textContent = num ?? '';
    c.querySelector('.num').style.display = num ? '' : 'none';
    c.querySelector('.txt').textContent = text;
    c.classList.add('show');
  }
  const hideCaption = () => $('#caption').classList.remove('show');
  async function titleCard(html, dur) {
    const tc = $('#titlecard');
    tc.querySelector('.tc').innerHTML = html;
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

  async function script() {
    // ── 0. Заставка
    setUi(0);
    app.go('menu');
    await wait(0.2);
    engine.jumpTo(new THREE.Vector3(-70, 20, 62), new THREE.Vector3(40, 46, 0));
    engine.setOrbit(0.045);
    await titleCard(
      `${LOGO_MARK}<h1>МОСТО<span>СТРОЙ</span></h1><p>3D-симулятор инженера-мостостроителя</p>
       <div class="feats"><span class="feat">${icon('book')}Электронный образовательный ресурс</span></div>`,
      4.6
    );
    engine.flyTo(new THREE.Vector3(-118, 22, 132), new THREE.Vector3(38, 40, 0), 2.2);
    await wait(0.5);
    await animate(0.8, (k) => setUi(k));

    // ── 1. Главное меню → библиотека
    await wait(0.6);
    await show();
    await moveTo('#scr-menu .menu-btn.primary', 1.0);
    await wait(0.6);
    await moveTo('#scr-menu .menu-btn:nth-child(3)', 0.6);
    await wait(0.4);
    await click('#scr-menu .menu-btn:nth-child(2)', { move: 0.5 });
    await wait(0.9);
    caption('Библиотека: 7 готовых 3D-моделей мостов', 1);
    await wait(1.2);
    await click('#lib-list .card[data-id="arch"]');
    await wait(2.0);
    await click('#lib-list .card[data-id="cable"]');
    await wait(1.6);
    await click('#lib-details .toggle');
    caption('Схема усилий: сжатие и растяжение элементов', 1);
    await wait(2.2);
    await click('#lib-list .card[data-id="truss"]');
    await wait(2.4);
    await click('#lib-list .card[data-id="suspension"]');
    await wait(2.4);

    // ── 2. Теория
    await click('#topbar .nav-item[data-nav="theory"]');
    caption('Теория мостостроения с иллюстрациями и тестами', 2);
    await wait(1.0);
    await click('#th-list .card[data-id="forces"]');
    await wait(0.8);
    await moveTo('#th-article', 0.6);
    await scrollEl('#th-article', 380, 2.6);
    await wait(0.4);
    await click('#th-side .opt[data-i="1"]');
    await wait(1.6);

    // ── 3. Локации
    await click('#topbar .nav-item[data-nav="locations"]');
    caption('6 локаций с разной географической ситуацией', 3);
    await wait(1.4);
    await click('#loc-list .card[data-id="strait"]');
    await wait(2.4);
    await click('#loc-list .card[data-id="river"]');
    await wait(2.4);
    await click('#loc-list .card[data-id="gorge"]');
    await wait(2.6);
    await moveTo('#loc-details .param.bad', 0.8);
    await wait(1.0);
    await click('#loc-details .btn-primary');
    await wait(1.0);

    // ── 4. Конструктор: неверный выбор
    caption('Выбираем тип моста и нагрузку', 4);
    await wait(0.6);
    await click('#bridge-grid .tile[data-id="beam"]');
    await wait(1.8);
    await click('#build-right .load-tile[data-id="trucks"]');
    await wait(0.6);
    await click('#build-right .seg button[data-id="high"]', { move: 0.6 });
    await wait(0.7);
    await click('#build-right .btn-primary');
    caption('Расчёт конструкции и испытание нагрузкой', 5);
    await moveTo({ x: window.innerWidth * 0.5, y: window.innerHeight * 0.62 }, 1.0);
    await until(() => app.state.phase === 'result' && !app.isBusy());
    mark('fail');
    caption('Мост не подходит — система подсвечивает его красным', 5);
    await wait(2.6);
    await moveTo('#result .chk.fail', 1.0);
    await wait(2.4);

    // ── 5. Исправление
    await click('#result .btn-primary');
    caption('Подбираем подходящий тип — арочный мост на скальных берегах', 6);
    await wait(1.2);
    await click('#bridge-grid .tile[data-id="arch"]');
    await wait(2.2);
    await click('#build-right .btn-primary');
    await moveTo({ x: window.innerWidth * 0.48, y: window.innerHeight * 0.66 }, 1.0);
    await until(() => app.state.phase === 'result' && !app.isBusy());
    mark('success');
    caption('Проверка пройдена — зелёное свечение и оценка решения', 6);
    await wait(3.0);
    await click('#btn-stress');
    caption('Карта напряжений в элементах моста', 7);
    engine.setOrbit(0.06);
    await wait(3.6);
    await hide();
    hideCaption();

    // ── 6. Финал
    await animate(0.8, (k) => setUi(1 - k));
    app.go('menu');
    await wait(1.0);
    engine.setOrbit(0.05);
    engine.flyTo(new THREE.Vector3(-96, 26, 118), new THREE.Vector3(30, 44, 0), 6, ease.out);
    await titleCard(
      `${LOGO_MARK}<h1>МОСТО<span>СТРОЙ</span></h1><p>Учись проектировать мосты — от теории до расчёта</p>
       <div class="feats">
         <span class="feat">${icon('map')}6 локаций</span>
         <span class="feat">${icon('library')}7 моделей мостов</span>
         <span class="feat">${icon('book')}Теория и тесты</span>
         <span class="feat">${icon('calc')}Расчёт и визуализация</span>
       </div>`
    );
    await wait(5.0);
    await app.fadeTo(1, 1.2);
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
