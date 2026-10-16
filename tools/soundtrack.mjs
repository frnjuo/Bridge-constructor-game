// Синтез фоновой музыки и звуков интерфейса для презентационного ролика (WAV, 44.1 кГц, стерео).
// Использование как модуля: writeSoundtrack(path, durationSec, events)
// events: [{ t, type: 'click' | 'title' | 'fail' | 'success' | 'end' }]
import fs from 'node:fs';

const SR = 44100;

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

export function renderSoundtrack(duration, events = []) {
  const N = Math.ceil(duration * SR);
  const L = new Float32Array(N);
  const R = new Float32Array(N);
  const rnd = mulberry32(42);

  const add = (i, l, r = l) => {
    if (i >= 0 && i < N) {
      L[i] += l;
      R[i] += r;
    }
  };

  // Гармония: Am – F – C – G (по 2 такта), темп 84 BPM
  const bpm = 84;
  const beat = 60 / bpm;
  const bar = beat * 4;
  const chords = [
    [57, 60, 64, 69], // Am
    [53, 57, 60, 65], // F
    [48, 55, 60, 64], // C
    [55, 59, 62, 67], // G
  ];
  const chordAt = (t) => chords[Math.floor(t / (bar * 2)) % chords.length];

  // Пэд: расстроенные пилообразные волны через однополюсный ФНЧ, медленная атака
  {
    let lpL = 0;
    let lpR = 0;
    const phases = new Float64Array(16).map(() => rnd());
    for (let i = 0; i < N; i++) {
      const t = i / SR;
      const ch = chordAt(t);
      const pos = (t % (bar * 2)) / (bar * 2);
      const env = Math.min(1, pos * 6) * Math.min(1, (1 - pos) * 10 + 0.35);
      let sL = 0;
      let sR = 0;
      for (let k = 0; k < 4; k++) {
        const f = midi(ch[k]);
        for (let d = 0; d < 2; d++) {
          const idx = k * 2 + d;
          const det = d ? 1.004 : 0.996;
          phases[idx] = (phases[idx] + (f * det) / SR) % 1;
          const v = phases[idx] * 2 - 1;
          if (d) sR += v;
          else sL += v;
        }
      }
      const cutoff = 0.018 + 0.01 * Math.sin(t * 0.21);
      lpL += (sL - lpL) * cutoff;
      lpR += (sR - lpR) * cutoff;
      add(i, lpL * 0.05 * env, lpR * 0.05 * env);
    }
  }

  // Бас
  for (let b = 0; b * bar < duration; b++) {
    const t0 = b * bar;
    const root = chordAt(t0 + 0.01)[0] - 12;
    for (const off of [0, beat * 2.5]) {
      const start = Math.floor((t0 + off) * SR);
      const len = Math.floor(beat * 1.8 * SR);
      const f = midi(root);
      for (let j = 0; j < len; j++) {
        const tt = j / SR;
        const env = Math.min(1, tt * 40) * Math.exp(-tt * 1.6);
        add(start + j, Math.sin(2 * Math.PI * f * tt) * 0.11 * env);
      }
    }
  }

  // Арпеджио (мягкие «колокольчики») восьмыми, с паузами
  {
    const pattern = [0, 2, 1, 3, 2, 1, 3, 2];
    for (let s = 0; s * (beat / 2) < duration; s++) {
      const t0 = s * (beat / 2);
      if (t0 < 2.5) continue;
      if ((Math.floor(t0 / (bar * 4)) % 3) === 2 && (s % 4) > 1) continue;
      const ch = chordAt(t0 + 0.001);
      const note = ch[pattern[s % 8]] + 12;
      const f = midi(note);
      const start = Math.floor(t0 * SR);
      const len = Math.floor(0.9 * SR);
      const pan = 0.5 + 0.35 * Math.sin(s * 1.7);
      const vel = 0.05 + 0.02 * ((s % 4) === 0 ? 1 : 0);
      for (let j = 0; j < len; j++) {
        const tt = j / SR;
        const env = Math.min(1, tt * 300) * Math.exp(-tt * 5.5);
        const v = (Math.sin(2 * Math.PI * f * tt) + 0.25 * Math.sin(2 * Math.PI * f * 2 * tt) * Math.exp(-tt * 9)) * vel * env;
        add(start + j, v * (1 - pan) * 2 * 0.7, v * pan * 2 * 0.7);
      }
    }
  }

  // Звуки интерфейса и событий
  const sfx = {
    click(t) {
      const start = Math.floor(t * SR);
      for (let j = 0; j < 0.06 * SR; j++) {
        const tt = j / SR;
        const env = Math.exp(-tt * 70);
        const v = (Math.sin(2 * Math.PI * 1500 * tt) * 0.6 + (rnd() * 2 - 1) * 0.25) * env * 0.16;
        add(start + j, v);
      }
    },
    title(t) {
      const start = Math.floor(t * SR);
      const len = 3.2 * SR;
      let lp = 0;
      for (let j = 0; j < len; j++) {
        const tt = j / SR;
        const env = Math.sin(Math.PI * Math.min(1, tt / 3.2)) ** 2;
        lp += ((rnd() * 2 - 1) - lp) * (0.01 + 0.06 * env);
        add(start + j, lp * env * 0.35);
      }
      [69, 76, 81].forEach((n, k) => tone(t + 0.25 + k * 0.12, midi(n), 2.4, 0.06));
    },
    fail(t) {
      [[57, 0], [53, 0.22], [50, 0.44]].forEach(([n, d]) => tone(t + d, midi(n), 0.9, 0.12, 'square'));
      const start = Math.floor(t * SR);
      for (let j = 0; j < 1.6 * SR; j++) {
        const tt = j / SR;
        add(start + j, Math.sin(2 * Math.PI * 46 * tt) * Math.exp(-tt * 2.2) * 0.22);
      }
    },
    success(t) {
      [[72, 0], [76, 0.12], [79, 0.24], [84, 0.36]].forEach(([n, d]) => tone(t + d, midi(n), 1.6, 0.09));
    },
  };

  function tone(t, f, len, amp, kind = 'sine') {
    const start = Math.floor(t * SR);
    let lp = 0;
    for (let j = 0; j < len * SR; j++) {
      const tt = j / SR;
      const env = Math.min(1, tt * 200) * Math.exp(-tt * (3 / len));
      let v = Math.sin(2 * Math.PI * f * tt);
      if (kind === 'square') {
        v = Math.sign(v) * 0.6;
        lp += (v - lp) * 0.12;
        v = lp;
      }
      add(start + j, v * amp * env);
    }
  }

  for (const e of events) if (sfx[e.type]) sfx[e.type](e.t);

  // Мастеринг: плавные фейды, мягкое ограничение
  const fadeIn = 1.5 * SR;
  const fadeOut = 3 * SR;
  let peak = 0;
  for (let i = 0; i < N; i++) {
    const g = Math.min(1, i / fadeIn) * Math.min(1, (N - i) / fadeOut);
    L[i] = Math.tanh(L[i] * g * 1.4);
    R[i] = Math.tanh(R[i] * g * 1.4);
    peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  }
  const norm = peak > 0 ? 0.85 / peak : 1;
  for (let i = 0; i < N; i++) {
    L[i] *= norm;
    R[i] *= norm;
  }
  return { L, R };
}

export function writeWav(file, { L, R }) {
  const n = L.length;
  const buf = Buffer.alloc(44 + n * 4);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + n * 4, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) {
    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i])) * 32767), 44 + i * 4);
    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i])) * 32767), 46 + i * 4);
  }
  fs.writeFileSync(file, buf);
}

export function writeSoundtrack(file, duration, events) {
  writeWav(file, renderSoundtrack(duration, events));
}
