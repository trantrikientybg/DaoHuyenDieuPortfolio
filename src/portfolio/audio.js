// Cổ phong Web Audio Engine: chuyển thể bộ tổng hợp đàn Cổ Tranh (Karplus-Strong Guzheng),
// âm bội (Fanyin) và làn gió thanh tao từ shanshui/tools/audio.mjs sang trình duyệt (không cần tải file WAV nặng).
// Mặc định TẮT, chỉ kích hoạt khi người dùng bấm nút loa trên Navbar.

const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);

// Thang ngũ cung Rê trưởng (D Gong Pentatonic: D, E, F#, A, B) — ấm áp, trong trẻo, cổ phong
const PENTATONIC_MIDIS = [50, 52, 54, 57, 59, 62, 64, 66, 69, 71, 74, 76, 78, 81];

// Các câu nhạc Cổ Tranh chậm rãi, thoáng đãng (mỗi cảnh mang một sắc thái nhẹ khác nhau)
const PHRASES = [
  [
    { dt: 0.0, m: 62, v: 0.42 },
    { dt: 0.9, m: 66, v: 0.36 },
    { dt: 1.75, m: 69, v: 0.44 },
    { dt: 3.1, m: 74, v: 0.38 },
    { dt: 4.3, m: 71, v: 0.32 },
    { dt: 5.5, m: 69, v: 0.34 },
  ],
  [
    { dt: 0.0, m: 57, v: 0.38 },
    { dt: 1.1, m: 62, v: 0.36 },
    { dt: 2.2, m: 64, v: 0.4 },
    { dt: 3.5, m: 69, v: 0.42 },
    { dt: 4.8, m: 66, v: 0.33 },
    { dt: 6.0, m: 62, v: 0.36 },
  ],
  [
    { dt: 0.0, m: 69, v: 0.4 },
    { dt: 0.85, m: 71, v: 0.35 },
    { dt: 1.8, m: 74, v: 0.44 },
    { dt: 3.2, m: 76, v: 0.36 },
    { dt: 4.4, m: 74, v: 0.32 },
    { dt: 5.7, m: 66, v: 0.38 },
  ],
];

function synthesizeGuzhengBuffer(ctx, midi, { vel = 0.42, T60 = 3.2, bright = 0.48 } = {}) {
  const sr = ctx.sampleRate;
  const f0 = mtof(midi);
  const dur = Math.min(T60 * 0.95, 4.2);
  const len = Math.ceil(dur * sr);
  const buffer = ctx.createBuffer(1, len, sr);
  const out = buffer.getChannelData(0);

  const P0 = sr / f0;
  const M = 1 << Math.ceil(Math.log2(P0 + 8));
  const delayLine = new Float32Array(M);

  const exLen = Math.round(P0);
  const ex = new Float32Array(exLen + 4);
  const lpA = 0.28 + 0.58 * clamp(vel * bright * 1.5, 0, 1);
  let lp = 0;
  for (let i = 0; i < exLen; i++) {
    lp += lpA * (Math.random() * 2 - 1 - lp);
    ex[i] = lp;
  }
  const pp = Math.max(1, Math.round(P0 * 0.14));
  for (let i = ex.length - 1; i >= pp; i--) ex[i] -= 0.88 * ex[i - pp];

  const g = Math.pow(10, -3 / (T60 * f0));
  const a = 0.44 + 0.44 * bright;
  const filtDelay = (1 - a) / a;
  const P = P0 - filtDelay;

  let w = 0;
  let prev = 0;
  for (let n = 0; n < len; n++) {
    const rp = w - P + M * 4;
    const i1 = Math.floor(rp);
    const fr = rp - i1;
    const y1 = delayLine[i1 & (M - 1)];
    const y2 = delayLine[(i1 + 1) & (M - 1)];
    const y = y1 + (y2 - y1) * fr;
    prev += a * (y - prev);
    delayLine[w & (M - 1)] = (n < ex.length ? ex[n] * vel : 0) + g * prev;
    let sample = y * 0.85;
    const rem = (len - n) / sr;
    if (rem < 0.18) sample *= rem / 0.18;
    out[n] = sample;
    w++;
  }
  return buffer;
}

function createHallImpulse(ctx, seconds = 2.6, decay = 2.4) {
  const sr = ctx.sampleRate;
  const len = Math.floor(sr * seconds);
  const impulse = ctx.createBuffer(2, len, sr);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      const env = Math.pow(1 - i / len, decay);
      data[i] = (Math.random() * 2 - 1) * env * 0.35;
    }
  }
  return impulse;
}

export class ShanshuiAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.reverb = null;
    this.windGain = null;
    this.noteCache = new Map();
    this.enabled = false;
    this.timerId = null;
    this.phraseIdx = 0;
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.0001;

    // Lọc nhẹ để âm thanh ấm, dịu, không chói khi đọc bài lâu
    const warmFilter = this.ctx.createBiquadFilter();
    warmFilter.type = 'lowpass';
    warmFilter.frequency.value = 3800;

    this.reverb = this.ctx.createConvolver();
    this.reverb.buffer = createHallImpulse(this.ctx, 2.5, 2.6);
    const wetGain = this.ctx.createGain();
    wetGain.gain.value = 0.42;

    this.master.connect(warmFilter);
    warmFilter.connect(this.ctx.destination);
    warmFilter.connect(this.reverb);
    this.reverb.connect(wetGain);
    wetGain.connect(this.ctx.destination);

    // Làn gió núi thung lũng siêu êm (pink-ish filtered noise)
    const windLen = this.ctx.sampleRate * 4;
    const windBuf = this.ctx.createBuffer(1, windLen, this.ctx.sampleRate);
    const wd = windBuf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < windLen; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + w * 0.029;
      b1 = 0.985 * b1 + w * 0.032;
      b2 = 0.95 * b2 + w * 0.048;
      wd[i] = (b0 + b1 + b2) * 0.25;
    }
    const windSrc = this.ctx.createBufferSource();
    windSrc.buffer = windBuf;
    windSrc.loop = true;

    const windBp = this.ctx.createBiquadFilter();
    windBp.type = 'bandpass';
    windBp.frequency.value = 340;
    windBp.Q.value = 1.4;

    this.windGain = this.ctx.createGain();
    this.windGain.gain.value = 0.05;

    windSrc.connect(windBp);
    windBp.connect(this.windGain);
    this.windGain.connect(this.master);
    windSrc.start();
  }

  playNote(midi, whenOffset = 0, { vel = 0.36, pan = 0 } = {}) {
    if (!this.ctx || !this.enabled) return;
    let buf = this.noteCache.get(midi);
    if (!buf) {
      buf = synthesizeGuzhengBuffer(this.ctx, midi, { vel: 0.48, T60: 3.1, bright: 0.46 });
      this.noteCache.set(midi, buf);
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;

    const g = this.ctx.createGain();
    g.gain.value = vel;

    if (typeof this.ctx.createStereoPanner === 'function') {
      const panner = this.ctx.createStereoPanner();
      panner.pan.value = clamp(pan, -0.5, 0.5);
      src.connect(g);
      g.connect(panner);
      panner.connect(this.master);
    } else {
      src.connect(g);
      g.connect(this.master);
    }
    src.start(this.ctx.currentTime + Math.max(0.01, whenOffset));
  }

  // Tiếng gảy nhẹ 3 nốt ngũ cung khi chuyển Tab
  playTransitionChime() {
    if (!this.enabled || !this.ctx) return;
    const baseIdx = 5 + Math.floor(Math.random() * 4);
    const notes = [
      PENTATONIC_MIDIS[baseIdx],
      PENTATONIC_MIDIS[baseIdx + 1],
      PENTATONIC_MIDIS[baseIdx + 2],
    ];
    notes.forEach((m, i) => {
      this.playNote(m, i * 0.11, { vel: 0.24 - i * 0.03, pan: -0.25 + i * 0.25 });
    });
  }

  scheduleNextPhrase() {
    if (!this.enabled) return;
    const phrase = PHRASES[this.phraseIdx % PHRASES.length];
    this.phraseIdx++;

    phrase.forEach((n, idx) => {
      const pan = ((idx % 3) - 1) * 0.22;
      this.playNote(n.m, n.dt + 0.08, { vel: n.v * 0.72, pan });
    });

    // Chèn 1 nốt trầm ngân nhẹ mở đầu câu nhạc
    this.playNote(50, 0.05, { vel: 0.22, pan: -0.15 });

    const nextGapMs = 8200 + Math.random() * 2400;
    this.timerId = setTimeout(() => this.scheduleNextPhrase(), nextGapMs);
  }

  async toggle() {
    this.init();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') await this.ctx.resume();

    this.enabled = !this.enabled;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);

    if (this.enabled) {
      this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), now);
      this.master.gain.exponentialRampToValueAtTime(0.45, now + 0.8);
      this.scheduleNextPhrase();
    } else {
      clearTimeout(this.timerId);
      this.timerId = null;
      this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), now);
      this.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    }
    return this.enabled;
  }

  isEnabled() {
    return this.enabled;
  }
}
