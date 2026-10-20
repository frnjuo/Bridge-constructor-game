// Звуки интерфейса и сигналы расчёта — синтез Web Audio, без звуковых файлов.
// Контекст создаётся при первом звуке после действия игрока (политика автозапуска браузеров).
let ctx = null;
const prefs = { volume: 0.7, ui: true, calc: true };

export function setSoundPrefs(p) {
  Object.assign(prefs, p);
}

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

// тон: частота f (Гц), начало через t0 с, длительность d с, громкость g
function tone(a, f, t0, d, g, type = 'sine') {
  const o = a.createOscillator();
  const v = a.createGain();
  const t = a.currentTime + t0;
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  v.gain.setValueAtTime(0, t);
  v.gain.linearRampToValueAtTime(g * prefs.volume, t + 0.008);
  v.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(v).connect(a.destination);
  o.start(t);
  o.stop(t + d + 0.02);
}

// kind: click | ok | warn | fail
export function sound(kind) {
  if (prefs.volume <= 0 || !(kind === 'click' ? prefs.ui : prefs.calc)) return;
  const a = audio();
  if (!a) return;
  if (kind === 'click') tone(a, 1320, 0, 0.05, 0.08, 'triangle');
  else if (kind === 'ok') [660, 880, 1320].forEach((f, i) => tone(a, f, i * 0.11, 0.35, 0.12));
  else if (kind === 'warn') [740, 740].forEach((f, i) => tone(a, f, i * 0.18, 0.16, 0.1, 'triangle'));
  else if (kind === 'fail') [220, 165].forEach((f, i) => tone(a, f, i * 0.22, 0.4, 0.14, 'sawtooth'));
}
