// Временные (подвижные) нагрузки. q — расчётная погонная нагрузка, кН/м (учебная модель).

export const LOADS = [
  {
    id: 'ped',
    name: 'Пешеходная',
    short: 'Пешеходы',
    icon: 'load-ped',
    q: 6,
    dyn: 1.0,
    note: 'Толпа людей, 4 кПа на тротуар',
  },
  {
    id: 'cars',
    name: 'Легковой транспорт',
    short: 'Легковые',
    icon: 'load-car',
    q: 18,
    dyn: 1.0,
    note: 'Поток легковых автомобилей',
  },
  {
    id: 'trucks',
    name: 'Грузовой транспорт (А14)',
    short: 'Грузовые',
    icon: 'load-truck',
    q: 30,
    dyn: 1.0,
    note: 'Условная нагрузка по мотивам А14 (СП 35.13330)',
  },
  {
    id: 'metro',
    name: 'Метро и автомобили (два яруса)',
    short: 'Метро',
    icon: 'load-train',
    q: 40,
    dyn: 1.1,
    rail: true,
    note: 'Метропоезд из 8 вагонов ≈ 400 т на 160 м и автомобили на втором ярусе',
  },
  {
    id: 'rail',
    name: 'Железнодорожная (С14)',
    short: 'Поезд',
    icon: 'load-train',
    q: 48,
    dyn: 1.1,
    rail: true,
    note: 'Грузовой состав, динамический коэффициент 1,1',
  },
];

export const INTENSITY = [
  { id: 'low', name: 'Низкая', k: 0.8 },
  { id: 'mid', name: 'Средняя', k: 1.0 },
  { id: 'high', name: 'Высокая', k: 1.25 },
];

export const loadById = (id) => LOADS.find((l) => l.id === id);
