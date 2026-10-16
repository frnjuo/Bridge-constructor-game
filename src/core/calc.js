// Упрощённый учебный расчёт моста. Каждая проверка возвращает коэффициент
// использования u = воздействие / несущая способность. u > 1 — проверка не пройдена.

import { GROUND } from '../data/locations.js';
import { INTENSITY } from '../data/loads.js';

const fmt = (v, d = 0) =>
  Number(v).toLocaleString('ru-RU', { minimumFractionDigits: d, maximumFractionDigits: d });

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

export function calculate(loc, bridge, load, intensityId = 'mid') {
  const intensity = INTENSITY.find((i) => i.id === intensityId) || INTENSITY[1];
  const layout = spanLayout(loc, bridge);
  const r = bridge.floating ? 0 : layout.effSpan / bridge.maxSpan;
  const railK = load.id === 'rail' ? 1 / bridge.railFactor : 1;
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
      text = `${layout.spans} пролёта по ${fmt(layout.effSpan)} м при допустимых ${fmt(bridge.maxSpan)} м.`;
    else text = `Пролёт ${fmt(loc.span)} м при допустимом ${fmt(bridge.maxSpan)} м.`;
    let fail = '';
    if (u > 1) {
      fail =
        loc.maxPiers === 0
          ? `${bridge.name} мост перекрывает не более ${fmt(bridge.maxSpan)} м, а здесь ${fmt(loc.span)} м — и поставить промежуточные опоры невозможно.`
          : `Даже с ${loc.maxPiers} промежуточными опорами пролёт ${fmt(layout.effSpan)} м больше допустимых ${fmt(bridge.maxSpan)} м.`;
    }
    checks.push({ id: 'span', name: 'Длина пролёта', u, text, fail, theory: 'types' });
  }

  // 2. Прочность
  {
    const u = qEff / capacity;
    const text = `Нагрузка ${fmt(q)} кН/м · несущая способность ${fmt(capacity / railK)} кН/м.`;
    let fail = '';
    if (u > 1) {
      fail =
        load.id === 'rail' && bridge.railFactor < 0.9
          ? `${bridge.name} мост слишком гибкий для тяжёлых поездов: динамика состава перегружает конструкцию.`
          : `Погонная нагрузка ${fmt(q)} кН/м превышает несущую способность пролётного строения (${fmt(capacity / railK)} кН/м).`;
    }
    checks.push({ id: 'strength', name: 'Прочность', u, text, fail, theory: 'loads' });
  }

  // 3. Жёсткость (прогиб)
  {
    const u = (qEff / bridge.capacity) * (0.55 + 0.6 * Math.min(r, 3)) * (bridge.floating ? 1 : 1);
    const limit = load.id === 'rail' ? 600 : 400;
    const ratio = Math.round(limit / Math.max(u, 0.05));
    const text = `Прогиб ≈ L/${fmt(ratio)} при допустимом L/${limit}.`;
    const fail = u > 1 ? `Прогиб в середине пролёта (L/${fmt(ratio)}) больше допустимого L/${limit} — мост «провисает».` : '';
    checks.push({ id: 'stiffness', name: 'Жёсткость (прогиб)', u, text, fail, theory: 'calc' });
  }

  // 4. Ветер
  {
    const u = (loc.wind / bridge.windLimit) * (1 + 0.25 * Math.min(r, 1.5));
    const text = `Ветер ${fmt(loc.wind)} м/с · предел устойчивости ${fmt(bridge.windLimit)} м/с.`;
    const fail =
      u > 1
        ? `Ветер ${fmt(loc.wind)} м/с вызывает опасные колебания пролёта (вспомните мост Такома-Нэрроуз, 1940).`
        : '';
    checks.push({ id: 'wind', name: 'Ветровая устойчивость', u, text, fail, theory: 'calc' });
  }

  // 5. Сейсмика
  {
    const u = loc.seismic / bridge.seismicLimit;
    const text = loc.seismic
      ? `Сейсмичность ${loc.seismic} баллов · конструкция рассчитана на ${fmt(bridge.seismicLimit, 1)}.`
      : 'Район несейсмичен.';
    const fail = u > 1 ? `Конструкция не рассчитана на землетрясение силой ${loc.seismic} баллов.` : '';
    checks.push({ id: 'seismic', name: 'Сейсмостойкость', u, text, fail, theory: 'loads' });
  }

  // 6. Основания и опоры
  {
    let u = 0.35;
    let text = `Грунт: ${GROUND[loc.ground].name.toLowerCase()}.`;
    let fail = '';
    const groundAdd = { rock: 0, gravel: 0.1, clay: 0.15, silt: 0.25 }[loc.ground];
    if (bridge.floating) {
      if (loc.height > 15) {
        u = 2.4;
        fail = 'Понтонный мост лежит на воде, а дорога должна пройти высоко над препятствием.';
      } else {
        u = Math.max(loc.flow / 1.2, loc.waves / 1.0, 0.2);
        text = `Течение ${fmt(loc.flow, 1)} м/с · волна ${fmt(loc.waves, 1)} м.`;
        if (u > 1)
          fail =
            loc.flow > 1.2
              ? `Течение ${fmt(loc.flow, 1)} м/с сорвёт понтоны с якорей.`
              : `Волны высотой ${fmt(loc.waves, 1)} м разрушат плавучий настил.`;
      }
    } else if (bridge.needsRock) {
      u = { rock: 0.45, gravel: 0.8, clay: 1.25, silt: 1.7 }[loc.ground];
      text = `Распор арки передаётся на ${GROUND[loc.ground].short}.`;
      if (u > 1)
        fail = `Арка передаёт на берега огромный распор — нужна скала, а здесь ${GROUND[loc.ground].name.toLowerCase()}.`;
    } else if (bridge.multiSpan && spanLayout(loc, bridge).piers > 0) {
      const piers = spanLayout(loc, bridge).piers;
      u = 0.35 + loc.flow / 3 + groundAdd * 1.2;
      text = `${piers} промежуточн${piers === 1 ? 'ая опора' : piers < 5 ? 'ые опоры' : 'ых опор'} · течение ${fmt(loc.flow, 1)} м/с.`;
      if (u > 1) fail = `Течение ${fmt(loc.flow, 1)} м/с подмоет промежуточные опоры в русле.`;
    } else {
      const heavy = { cable: 0.5, suspension: 0.5, cantilever: 0.45 }[bridge.id] || 0.35;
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
      if (u > 1) fail = `Опоры сужают судовой ход до ${fmt(free)} м при необходимых ${fmt(loc.fairway)} м.`;
    }
    checks.push({
      id: 'fairway',
      name: 'Судоходный габарит',
      u,
      text: `Требуемая ширина судового хода — ${fmt(loc.fairway)} м.`,
      fail,
      theory: 'types',
    });
  }

  const maxU = Math.max(...checks.map((c) => c.u));
  const status = maxU > 1 ? 'fail' : maxU > 0.8 ? 'warn' : 'ok';
  const safety = 1 / Math.max(maxU, 0.01);
  const worst = checks.reduce((a, c) => (c.u > a.u ? c : a), checks[0]);

  const loadCost = { ped: 0.6, cars: 1, trucks: 1.2, rail: 1.4 }[load.id];
  const cost = loc.span * bridge.costPerM * loadCost; // млн руб.
  const ideal = loc.ideal.includes(bridge.id);

  let stars = 0;
  if (status !== 'fail') stars = ideal && status === 'ok' ? 3 : status === 'ok' ? 2 : 1;

  let verdict;
  if (status === 'fail') verdict = worst.fail || 'Конструкция не проходит проверку.';
  else if (status === 'warn')
    verdict = `Все проверки пройдены, но «${worst.name.toLowerCase()}» использована на ${Math.round(worst.u * 100)}% — запаса почти нет.`;
  else if (ideal) verdict = `${bridge.full} — оптимальное решение для этой местности.`;
  else verdict = 'Мост выдержит нагрузку, но для этой местности есть более рациональное и дешёвое решение.';

  return {
    status,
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
