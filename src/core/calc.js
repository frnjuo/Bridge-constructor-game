// Упрощённый учебный расчёт моста. Каждая проверка возвращает коэффициент
// использования u = воздействие / несущая способность. u > 1 — проверка не пройдена.

import { GROUND } from '../data/locations.js';
import { INTENSITY } from '../data/loads.js';
import { BRIDGES } from '../data/bridges.js';

const fmt = (v, d = 0) =>
  Number(v).toLocaleString('ru-RU', { minimumFractionDigits: d, maximumFractionDigits: d });
const NB = '\u00A0';
// скорость течения: 0,15 · 0,3 · 4,5
export const fmtFlow = (v) => fmt(v, v < 1 && Math.round(v * 100) % 10 !== 0 ? 2 : 1); // неразрывный пробел между числом и единицей
// склонение по числу: plural(5, ['пролёт', 'пролёта', 'пролётов'])
export const plural = (n, [one, few, many]) => {
  if (!Number.isInteger(n)) return few;
  const a = Math.abs(n) % 100;
  const b = a % 10;
  if (a > 10 && a < 20) return many;
  if (b === 1) return one;
  if (b >= 2 && b <= 4) return few;
  return many;
};
export const BALL = ['балл', 'балла', 'баллов'];
// целые значения — без дробной части (сейсмичность 9, а не 9,0)
const fmtN = (v) => fmt(v, Number.isInteger(v) ? 0 : 1);

export const STATUS = {
  ok: { label: 'Мост прошёл испытание', short: 'Надёжно' },
  warn: { label: 'Мост выдержит, но на пределе', short: 'На пределе' },
  fail: { label: 'Мост не выдерживает нагрузку', short: 'Разрушение' },
};

// Сколько пролётов нужно балочной/ферменной схеме, чтобы каждый был не длиннее 85% предельного.
export function spanLayout(loc, bridge) {
  if (bridge.floating) return { spans: 1, effSpan: 0, piers: 0 };
  if (!bridge.multiSpan) return { spans: 1, effSpan: loc.span, piers: 0 };
  const wanted = Math.max(1, Math.ceil(loc.span / (bridge.maxSpan * 0.85)));
  const spans = Math.min(loc.maxPiers + 1, wanted);
  return { spans, effSpan: loc.span / spans, piers: spans - 1 };
}

// «балочный мост», «арочный мост с затяжкой» — для фраз о схеме
export const noun = (b) => b.noun || `${b.name} мост`;
const lower = (s) => s[0].toLowerCase() + s.slice(1);

// распор на основание: доля несущей способности грунта (арка; у рамы — с понижающим коэффициентом)
const THRUST = { rock: 0.45, gravel: 0.8, clay: 1.25, silt: 1.7 };

export function calculate(loc, bridge, load, intensityId = 'mid', alternatives = true) {
  const intensity = INTENSITY.find((i) => i.id === intensityId) || INTENSITY[1];
  const layout = spanLayout(loc, bridge);
  const r = bridge.floating ? 0 : layout.effSpan / bridge.maxSpan;
  const railK = load.rail ? 1 / bridge.railFactor : 1;
  const q = load.q * load.dyn * intensity.k;
  const qEff = q * railK;
  const capacity = (bridge.capacity * (1.15 - 0.35 * Math.min(r, 1.2))) / Math.max(1, r);
  const checks = [];

  // 1. Пролёт
  {
    const u = bridge.floating ? 0.1 : r;
    let text;
    if (bridge.floating) text = 'Понтоны лежат на воде — длина перехода не ограничена.';
    else if (layout.spans > 1)
      text = `${layout.spans} ${plural(layout.spans, ['пролёт', 'пролёта', 'пролётов'])} по ${fmt(layout.effSpan)}${NB}м при допустимых ${fmt(bridge.maxSpan)}${NB}м.`;
    else text = `Пролёт ${fmt(loc.span)}${NB}м при допустимом ${fmt(bridge.maxSpan)}${NB}м.`;
    let fail = '';
    if (u > 1) {
      if (!bridge.multiSpan)
        fail = `В учебной модели ${lower(noun(bridge))} перекрывает одним пролётом не более ${fmt(bridge.maxSpan)}${NB}м, а здесь ${fmt(loc.span)}${NB}м.`;
      else if (loc.maxPiers === 0)
        fail = `В учебной модели ${lower(noun(bridge))} перекрывает не более ${fmt(bridge.maxSpan)}${NB}м, а здесь ${fmt(loc.span)}${NB}м — и поставить промежуточные опоры невозможно.`;
      else
        fail = `Даже с ${loc.maxPiers} ${plural(loc.maxPiers, ['промежуточной опорой', 'промежуточными опорами', 'промежуточными опорами'])} пролёт ${fmt(layout.effSpan)}${NB}м больше допустимых в учебной модели ${fmt(bridge.maxSpan)}${NB}м.`;
    }
    checks.push({ id: 'span', name: 'Длина пролёта', u, text, fail, theory: 'types' });
  }

  // 2. Прочность
  {
    const u = qEff / capacity;
    const text = `Нагрузка ${fmt(q, 1)}${NB}кН/м · несущая способность ${fmt(capacity / railK, 1)}${NB}кН/м.`;
    let fail = '';
    if (u > 1) {
      fail =
        load.rail && bridge.railFactor <= 0.5
          ? `${noun(bridge)} слишком гибкий для тяжёлых поездов: динамика состава перегружает конструкцию.`
          : load.rail && bridge.railFactor < 0.9
            ? `${noun(bridge)} не рассчитан на такую нагрузку от поездов: динамика тяжёлого состава перегружает пролётное строение.`
            : `Погонная нагрузка ${fmt(q, 1)}${NB}кН/м превышает несущую способность пролётного строения (${fmt(capacity / railK, 1)}${NB}кН/м).`;
    }
    checks.push({ id: 'strength', name: 'Прочность', u, text, fail, theory: 'loads' });
  }

  // 3. Жёсткость (прогиб)
  {
    const u = (qEff / bridge.capacity) * (0.55 + 0.6 * Math.min(r, 3)) * (bridge.floating ? 1 : 1);
    const limit = load.rail ? 600 : 400;
    const ratio = Math.round(limit / Math.max(u, 0.05));
    const text = `Прогиб ≈ L/${fmt(ratio)} при допустимом L/${limit}.`;
    const fail = u > 1 ? `Прогиб в середине пролёта (L/${fmt(ratio)}) больше допустимого L/${limit} — мост «провисает».` : '';
    checks.push({ id: 'stiffness', name: 'Жёсткость (прогиб)', u, text, fail, theory: 'calc' });
  }

  // 4. Ветер
  {
    // длинный пролёт раскачивается сильнее: предел устойчивости снижается с относительным пролётом r
    const lim = bridge.windLimit / (1 + 0.25 * Math.min(r, 1.5));
    const u = loc.wind / lim;
    const text =
      r < 0.05
        ? `Ветер ${fmt(loc.wind)}${NB}м/с · предел устойчивости ${fmt(lim)}${NB}м/с.`
        : `Ветер ${fmt(loc.wind)}${NB}м/с · для пролёта ${fmt(layout.effSpan)}${NB}м предел ≈${NB}${fmt(lim)}${NB}м/с.`;
    const fail =
      u > 1
        ? `Ветер ${fmt(loc.wind)}${NB}м/с больше предела ≈${NB}${fmt(lim)}${NB}м/с для такого пролёта — опасные колебания (вспомните мост Такома-Нэрроуз, 1940).`
        : '';
    checks.push({ id: 'wind', name: 'Ветровая устойчивость', u, text, fail, theory: 'calc' });
  }

  // 5. Сейсмика
  {
    const u = loc.seismic / bridge.seismicLimit;
    const text = loc.seismic
      ? `Сейсмичность ${loc.seismic}${NB}${plural(loc.seismic, BALL)} · конструкция рассчитана на ${fmtN(bridge.seismicLimit)}${NB}${plural(bridge.seismicLimit, BALL)}.`
      : 'Район несейсмичен.';
    const fail = u > 1 ? `Конструкция не рассчитана на землетрясение силой ${loc.seismic}${NB}${plural(loc.seismic, BALL)}.` : '';
    checks.push({ id: 'seismic', name: 'Сейсмостойкость', u, text, fail, theory: 'loads' });
  }

  // 6. Основания и опоры
  {
    let u = 0.35;
    let text = `Грунт основания — ${GROUND[loc.ground].short}.`;
    let fail = '';
    const groundAdd = { rock: 0, gravel: 0.1, clay: 0.15, silt: 0.25 }[loc.ground];
    if (bridge.floating) {
      // сначала вода (течение, волна), затем высота, на которой должна пройти дорога
      const uw = Math.max(loc.flow / 1.2, loc.waves / 1.0, 0.2);
      const high = loc.height > 15;
      u = high ? Math.max(uw, 2.4) : uw;
      text = `Течение ${fmtFlow(loc.flow)}${NB}м/с · волна ${fmt(loc.waves, 1)}${NB}м.`;
      const water =
        uw > 1
          ? loc.flow > 1.2
            ? `Течение ${fmtFlow(loc.flow)}${NB}м/с сорвёт понтоны с якорей`
            : `Волны высотой ${fmt(loc.waves, 1)}${NB}м разрушат плавучий настил`
          : '';
      if (high && water) fail = `${water}, а дорога должна пройти на высоте ${fmt(loc.height)}${NB}м.`;
      else if (high) fail = 'Понтонный мост лежит на воде, а дорога должна пройти высоко над препятствием.';
      else if (water) fail = `${water}.`;
    } else if (bridge.needsRock) {
      u = THRUST[loc.ground];
      text = `Распор арки передаётся на ${GROUND[loc.ground].acc}.`;
      if (u > 1)
        fail = `Арка передаёт на берега огромный распор — нужна скала, а здесь ${GROUND[loc.ground].name.toLowerCase()}.`;
    } else if (bridge.thrust) {
      // рама с наклонными стойками: распор меньше, чем у арки
      u = THRUST[loc.ground] * bridge.thrust;
      text = `Наклонные стойки упираются в ${GROUND[loc.ground].acc}.`;
      const weak = u > 1;
      const low = loc.height < 5; // стойкам негде развернуться под пролётом
      if (low) u = Math.max(u, 1.6);
      if (weak && low)
        fail = `Стойкам рамы нужны прочные склоны и высота под пролётом, а здесь ${GROUND[loc.ground].name.toLowerCase()} и дорога лишь в ${fmtN(loc.height)}${NB}м над водой.`;
      else if (low) fail = `Наклонным стойкам рамы нужна высота под пролётом, а здесь дорога лишь в ${fmtN(loc.height)}${NB}м над водой.`;
      else if (weak)
        fail = `Стойки рамы передают на склоны распор — нужен прочный грунт, а здесь ${GROUND[loc.ground].name.toLowerCase()}.`;
    } else if (bridge.multiSpan && spanLayout(loc, bridge).piers > 0) {
      const piers = spanLayout(loc, bridge).piers;
      u = 0.35 + loc.flow / 3 + groundAdd * 1.2;
      text = `${piers} ${plural(piers, ['промежуточная опора', 'промежуточные опоры', 'промежуточных опор'])} · течение ${fmtFlow(loc.flow)}${NB}м/с.`;
      if (u > 1) fail = `Течение ${fmtFlow(loc.flow)}${NB}м/с подмоет промежуточные опоры в русле.`;
    } else {
      const heavy = { cable: 0.5, suspension: 0.5, cantilever: 0.45, bascule: 0.5, tiedarch: 0.4 }[bridge.id] || 0.35;
      u = heavy + groundAdd;
    }
    checks.push({ id: 'ground', name: 'Основания и опоры', u, text, fail, theory: 'materials' });
  }

  // 7. Судоходный габарит (только для судоходных акваторий)
  if (loc.fairway > 0) {
    let u;
    let fail = '';
    if (bridge.floating) {
      u = 2.0;
      fail = 'Понтонный мост полностью перекроет судоходство.';
    } else {
      const free = spanLayout(loc, bridge).effSpan;
      u = loc.fairway / free;
      if (u > 1) fail = `Опоры сужают судовой ход до ${fmt(free)}${NB}м при необходимых ${fmt(loc.fairway)}${NB}м.`;
    }
    let text = `Требуемая ширина судового хода — ${fmt(loc.fairway)}${NB}м.`;
    if (bridge.movable && u <= 1)
      text = `Разводной пролёт ${fmt(spanLayout(loc, bridge).effSpan)}${NB}м раскрывается — проходят суда любой высоты.`;
    else if (bridge.movable) fail = `Разводной пролёт (до ${fmt(bridge.maxSpan)}${NB}м) не освободит судовой ход шириной ${fmt(loc.fairway)}${NB}м.`;
    checks.push({
      id: 'fairway',
      name: 'Судоходный габарит',
      u,
      text,
      fail,
      theory: 'types',
    });
  }

  // 8. Технологии эпохи: схема должна уже существовать в год постройки
  if (loc.year && bridge.since && loc.year < bridge.since)
    checks.push({ id: 'era', name: 'Технологии эпохи', u: 2, text: '', fail: `В ${loc.year} году ${bridge.sinceNote}`, theory: 'history' });

  // 9. Условия кейса, которые расчёт не описывает (назначение моста, город, движение)
  if (loc.reject?.[bridge.id]) checks.push({ id: 'case', name: 'Условия задачи', u: 1.6, text: '', fail: loc.reject[bridge.id], theory: 'types' });

  const maxU = Math.max(...checks.map((c) => c.u));
  const status = maxU > 1 ? 'fail' : maxU > 0.8 ? 'warn' : 'ok';
  const safety = 1 / Math.max(maxU, 0.01);
  const worst = checks.reduce((a, c) => (c.u > a.u ? c : a), checks[0]);

  const loadCost = { ped: 0.6, cars: 1, trucks: 1.2, metro: 1.5, rail: 1.4 }[load.id] ?? 1;
  const cost = loc.span * bridge.costPerM * loadCost; // млн руб.
  const ideal = loc.ideal.includes(bridge.id);

  let stars = 0;
  if (status !== 'fail') stars = ideal && status === 'ok' ? 3 : status === 'ok' ? 2 : 1;

  let verdict;
  if (status === 'fail') verdict = worst.fail || 'Конструкция не проходит проверку.';
  else if (status === 'warn')
    verdict = `Все проверки пройдены, но по проверке «${worst.name.toLowerCase()}» запас почти исчерпан: ${Math.round(worst.u * 100)}% от допустимого.`;
  else if (ideal) verdict = `${bridge.full} — оптимальное решение для этой задачи.`;
  else if (loc.notes?.[bridge.id]) verdict = `Мост выдержит нагрузку, но для этой задачи он хуже: ${lower(loc.notes[bridge.id])}`;
  else if (!alternatives) verdict = 'Мост выдержит нагрузку, но для этой задачи есть более рациональное решение.';
  else {
    // есть ли среди оптимальных для местности схем такая, что выдержит ту же нагрузку
    const better = BRIDGES.filter((b) => loc.ideal.includes(b.id))
      .map((b) => ({ b, r: calculate(loc, b, load, intensityId, false) }))
      .filter((x) => x.r.status !== 'fail')
      .sort((a, b) => a.r.cost - b.r.cost);
    if (!better.length)
      verdict = `Мост выдержит нагрузку. Оптимальные для этой задачи схемы с ней не справятся — здесь это хорошее решение.`;
    else if (better[0].r.cost < cost)
      verdict = `Мост выдержит нагрузку, но есть решение рациональнее и дешевле — ${lower(noun(better[0].b))}.`;
    else verdict = `Мост выдержит нагрузку, но для этой задачи рациональнее ${lower(noun(better[0].b))}.`;
  }

  // заголовок результата зависит от того, какая проверка не пройдена
  let title = STATUS[status].label;
  let short = STATUS[status].short;
  if (status === 'fail') {
    if (worst.id === 'fairway') {
      title = 'Мост перекрывает судовой ход';
      short = 'Не годится';
    } else if (['span', 'ground', 'era', 'case'].includes(worst.id)) {
      title = 'Схема не подходит для этой задачи';
      short = 'Не подходит';
    }
  }

  return {
    status,
    title,
    short,
    stars,
    safety,
    maxU,
    checks,
    worst,
    verdict,
    cost,
    layout: spanLayout(loc, bridge),
    q,
    capacity,
    ideal,
  };
}

export function formatCost(mln) {
  if (mln >= 1000) return `${fmt(mln / 1000, 1)} млрд ₽`;
  return `${fmt(mln)} млн ₽`;
}

export { fmt };
