// Виртуальное время. Вся анимация (3D, интерфейс, демо-режим) идёт от clock.now,
// поэтому для записи видео время можно продвигать покадрово и получать идеально плавный ролик.

export const clock = { now: 0, frame: 0 };

const timers = [];
const tweens = new Set();

export function wait(sec) {
  return new Promise((resolve) => timers.push({ t: clock.now + Math.max(0, sec), resolve }));
}

export const ease = {
  linear: (k) => k,
  inOut: (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2),
  out: (k) => 1 - Math.pow(1 - k, 3),
  in: (k) => k * k * k,
  outBack: (k) => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2);
  },
};

// animate(1.2, k => ...) — вызывает fn(k) с k от 0 до 1, возвращает промис.
export function animate(duration, fn, easing = ease.inOut) {
  return new Promise((resolve) => {
    const tw = { start: clock.now, duration: Math.max(1e-4, duration), fn, easing, resolve };
    tweens.add(tw);
    fn(easing(0));
  });
}

export function cancelAll() {
  tweens.clear();
}

export function tick(dt) {
  clock.now += dt;
  clock.frame++;
  for (const tw of [...tweens]) {
    const k = Math.min(1, (clock.now - tw.start) / tw.duration);
    tw.fn(tw.easing(k));
    if (k >= 1) {
      tweens.delete(tw);
      tw.resolve();
    }
  }
  for (let i = timers.length - 1; i >= 0; i--) {
    if (timers[i].t <= clock.now) {
      const t = timers.splice(i, 1)[0];
      t.resolve();
    }
  }
}
