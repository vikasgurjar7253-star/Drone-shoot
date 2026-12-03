(function () {
  "use strict";

  const DEFAULT_NAME = "MANKU";
  const LOOP_DURATION = 27.0;
  const BLINK_PERIOD = 15.5;
  const BLINK_TIMES = [1.2, 5.1, 5.45, 9.6, 13.4];
  const BLINK_DURATION = 0.26;

  const O_GLYPH = [[1, 0], [3, 0], [4, 1], [4, 5], [3, 6], [1, 6], [0, 5], [0, 1], [1, 0]];
  const P_GLYPH = [[0, 6], [0, 0], [3, 0], [4, 1], [4, 2], [3, 3], [0, 3]];

  const GLYPHS = {
    A: [[[0, 6], [2, 0], [4, 6]], [[0.7, 4], [3.3, 4]]],
    B: [[[0, 6], [0, 0], [3, 0], [4, 1], [4, 2], [3, 3], [0, 3]], [[3, 3], [4, 4], [4, 5], [3, 6], [0, 6]]],
    C: [[[4, 1], [3, 0], [1, 0], [0, 1], [0, 5], [1, 6], [3, 6], [4, 5]]],
    D: [[[0, 0], [0, 6], [2.5, 6], [4, 4.5], [4, 1.5], [2.5, 0], [0, 0]]],
    E: [[[4, 0], [0, 0], [0, 6], [4, 6]], [[0, 3], [3, 3]]],
    F: [[[4, 0], [0, 0], [0, 6]], [[0, 3], [3, 3]]],
    G: [[[4, 1], [3, 0], [1, 0], [0, 1], [0, 5], [1, 6], [3, 6], [4, 5], [4, 3.5], [2.5, 3.5]]],
    H: [[[0, 0], [0, 6]], [[4, 0], [4, 6]], [[0, 3], [4, 3]]],
    I: [[[1, 0], [3, 0]], [[2, 0], [2, 6]], [[1, 6], [3, 6]]],
    J: [[[4, 0], [4, 5], [3, 6], [1, 6], [0, 5]]],
    K: [[[0, 0], [0, 6]], [[4, 0], [0, 3.5]], [[1.3, 2.6], [4, 6]]],
    L: [[[0, 0], [0, 6], [4, 6]]],
    M: [[[0, 6], [0, 0], [2, 3], [4, 0], [4, 6]]],
    N: [[[0, 6], [0, 0], [4, 6], [4, 0]]],
    O: [O_GLYPH],
    P: [P_GLYPH],
    Q: [O_GLYPH, [[2.5, 4.5], [4, 6]]],
    R: [P_GLYPH, [[2, 3], [4, 6]]],
    S: [[[4, 1], [3, 0], [1, 0], [0, 1], [0, 2], [1, 3], [3, 3], [4, 4], [4, 5], [3, 6], [1, 6], [0, 5]]],
    T: [[[0, 0], [4, 0]], [[2, 0], [2, 6]]],
    U: [[[0, 0], [0, 5], [1, 6], [3, 6], [4, 5], [4, 0]]],
    V: [[[0, 0], [2, 6], [4, 0]]],
    W: [[[0, 0], [1, 6], [2, 3], [3, 6], [4, 0]]],
    X: [[[0, 0], [4, 6]], [[4, 0], [0, 6]]],
    Y: [[[0, 0], [2, 3], [4, 0]], [[2, 3], [2, 6]]],
    Z: [[[0, 0], [4, 0], [0, 6], [4, 6]]],
    "0": [O_GLYPH],
    "1": [[[1, 1], [2, 0], [2, 6]], [[1, 6], [3, 6]]],
    "2": [[[0, 1], [1, 0], [3, 0], [4, 1], [4, 2], [0, 6], [4, 6]]],
    "3": [[[0, 1], [1, 0], [3, 0], [4, 1], [4, 2], [3, 3], [1.5, 3]], [[3, 3], [4, 4], [4, 5], [3, 6], [1, 6], [0, 5]]],
    "4": [[[3, 6], [3, 0], [0, 4], [4, 4]]],
    "5": [[[4, 0], [0, 0], [0, 3], [3, 3], [4, 4], [4, 5], [3, 6], [0, 6]]],
    "6": [[[4, 0.5], [3, 0], [1, 0], [0, 1], [0, 5], [1, 6], [3, 6], [4, 5], [4, 4], [3, 3], [0, 3]]],
    "7": [[[0, 0], [4, 0], [1.5, 6]]],
    "8": [[[1, 3], [0, 2], [0, 1], [1, 0], [3, 0], [4, 1], [4, 2], [3, 3], [1, 3], [0, 4], [0, 5], [1, 6], [3, 6], [4, 5], [4, 4], [3, 3]]],
    "9": [[[4, 3], [1, 3], [0, 2], [0, 1], [1, 0], [3, 0], [4, 1], [4, 5], [3, 6], [1, 6]]],
    "-": [[[1, 3], [3, 3]]],
    "!": [[[2, 0], [2, 4.2]], [[2, 6], [2, 6]]],
    ".": [[[2, 6], [2, 6]]],
    "♥": [[[2, 6], [0, 3], [0, 1], [1, 0], [2, 1], [3, 0], [4, 1], [4, 3], [2, 6]]]
  };

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(x) {
    const t = clamp(x, 0, 1);
    return t * t * (3 - 2 * t);
  }

  function smootherstep(x) {
    const t = clamp(x, 0, 1);
    return t * t * t * (t * (t * 6 - 15) + 10);
  }

  function percentile(arr, p) {
    if (!arr || arr.length === 0) return 0;
    const sorted = Float32Array.from(arr).sort();
    const idx = clamp(p * (sorted.length - 1), 0, sorted.length - 1);
    const lo = Math.floor(idx);
    const hi = Math.ceil(idx);
    if (lo === hi) return sorted[lo];
    return lerp(sorted[lo], sorted[hi], idx - lo);
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  class SpatialHash {
    constructor(cellSize) {
      this.cellSize = Math.max(1, cellSize);
      this.buckets = new Map();
    }
    _key(cx, cy) {
      return ((cx & 0xffff) << 16) | (cy & 0xffff);
    }
    hasWithin(x, y, minDist) {
      const cs = this.cellSize;
      const r = Math.ceil(minDist / cs);
      const cx0 = Math.floor(x / cs);
      const cy0 = Math.floor(y / cs);
      const minD2 = minDist * minDist;
      for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          const list = this.buckets.get(this._key(cx0 + dx, cy0 + dy));
          if (!list) continue;
          for (let i = 0; i < list.length; i += 2) {
            const px = list[i] - x;
            const py = list[i + 1] - y;
            if (px * px + py * py < minD2) return true;
          }
        }
      }
      return false;
    }
    add(x, y) {
      const cx = Math.floor(x / this.cellSize);
      const cy = Math.floor(y / this.cellSize);
      const k = this._key(cx, cy);
      let list = this.buckets.get(k);
      if (!list) {
        list = [];
        this.buckets.set(k, list);
      }
      list.push(x, y);
    }
  }

  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d", { alpha: false });
  const welcomeEl = document.getElementById("welcome");
  const welcomeNameInput = document.getElementById("welcomeNameInput");
  const welcomeChooseBtn = document.getElementById("welcomeChooseBtn");
  const dropOverlay = document.getElementById("dropOverlay");
  const controlsEl = document.getElementById("controls");
  const fileInput = document.getElementById("fileInput");
  const btnPhoto = document.getElementById("btnPhoto");
  const btnName = document.getElementById("btnName");
  const btnReplay = document.getElementById("btnReplay");
  const btnSave = document.getElementById("btnSave");
  const btnSound = document.getElementById("btnSound");
  const iconSoundOff = document.getElementById("iconSoundOff");
  const iconSoundOn = document.getElementById("iconSoundOn");

  let W = window.innerWidth;
  let H = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  let skylineCanvas = document.createElement("canvas");
  let skylineCtx = skylineCanvas.getContext("2d");

  let loadedImage = null;
  let portraitModel = null;

  let showTime = 0;
  let totalTime = 0;
  let lastFrameTime = performance.now();
  let hideControlsTimer = null;

  const urlParams = new URLSearchParams(window.location.search);
  let userName = (() => {
    if (urlParams.has("name")) {
      return urlParams.get("name").trim().slice(0, 24);
    }
    const stored = localStorage.getItem("drone_show_name");
    if (stored !== null) return stored.trim().slice(0, 24);
    return DEFAULT_NAME;
  })();

  function buildSkyline() {
    skylineCanvas.width = Math.max(1, Math.round(W * dpr));
    skylineCanvas.height = Math.max(1, Math.round(H * dpr));
    const sctx = skylineCtx;
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sctx.clearRect(0, 0, W, H);

    const horizon = H * 0.965;
    const rand = mulberry32(421337);

    const glowGrad = sctx.createLinearGradient(0, H * 0.80, 0, horizon);
    glowGrad.addColorStop(0, "rgba(70, 35, 90, 0)");
    glowGrad.addColorStop(1, "rgba(90, 45, 80, 0.45)");
    sctx.fillStyle = glowGrad;
    sctx.fillRect(0, H * 0.80, W, horizon - H * 0.80);

    const widthScale = clamp(W / 1100, 0.45, 1);
    const maxHeightFactor = W > H ? 0.10 : 0.07;
    let x = -4;

    while (x < W + 4) {
      const bw = (18 + rand() * 55) * widthScale;
      const r1 = rand();
      const r2 = rand();
      const bh = H * (0.03 + r1 * r2 * maxHeightFactor);
      const bx = x;
      const by = horizon - bh;

      sctx.fillStyle = "#030306";
      sctx.fillRect(bx, by, bw + 0.6, bh + 2);

      if (rand() < 0.12) {
        const antH = H * 0.025;
        const antX = bx + bw * (0.3 + rand() * 0.4);
        sctx.fillRect(antX - 1, by - antH, 2, antH);
      }

      const marginX = 4;
      const marginY = 5;
      for (let wy = by + marginY; wy < horizon - 4; wy += 7) {
        for (let wx = bx + marginX; wx < bx + bw - 4; wx += 6) {
          if (rand() < 0.06) {
            const gVal = Math.round(190 + rand() * 50);
            const alpha = (0.25 + rand() * 0.35).toFixed(2);
            sctx.fillStyle = `rgba(255, ${gVal}, 120, ${alpha})`;
            sctx.fillRect(Math.round(wx), Math.round(wy), 2, 2);
          }
        }
      }

      x += bw;
    }

    sctx.fillStyle = "#030306";
    sctx.fillRect(0, horizon, W, H - horizon + 2);
  }

  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.compressor = null;
      this.noiseBuffer = null;
      this.enabled = localStorage.getItem("drone_show_sound") === "1";
      this._updateIcon();
    }

    _updateIcon() {
      if (this.enabled) {
        iconSoundOn.classList.remove("hidden");
        iconSoundOff.classList.add("hidden");
        btnSound.setAttribute("aria-pressed", "true");
      } else {
        iconSoundOn.classList.add("hidden");
        iconSoundOff.classList.remove("hidden");
        btnSound.setAttribute("aria-pressed", "false");
      }
    }

    initIfNeeded() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();

        this.compressor = this.ctx.createDynamicsCompressor();
        this.compressor.threshold.value = -16;
        this.compressor.ratio.value = 6;
        this.compressor.knee.value = 10;
        this.compressor.attack.value = 0.003;
        this.compressor.release.value = 0.25;

        this.master = this.ctx.createGain();
        this.master.gain.value = 0.7;

        this.master.connect(this.compressor);
        this.compressor.connect(this.ctx.destination);

        const sampleRate = this.ctx.sampleRate;
        const length = sampleRate * 2;
        this.noiseBuffer = this.ctx.createBuffer(1, length, sampleRate);
        const data = this.noiseBuffer.getChannelData(0);
        for (let i = 0; i < length; i++) {
          data[i] = Math.random() * 2 - 1;
        }
      }
      if (this.ctx.state === "suspended" && this.enabled) {
        this.ctx.resume().catch(() => {});
      }
    }

    toggle() {
      this.enabled = !this.enabled;
      localStorage.setItem("drone_show_sound", this.enabled ? "1" : "0");
      this._updateIcon();
      if (this.enabled) {
        this.initIfNeeded();
      } else if (this.ctx && this.ctx.state === "running") {
        this.ctx.suspend().catch(() => {});
      }
    }

    resumeOnGesture() {
      if (this.enabled) {
        this.initIfNeeded();
      }
    }

    _createPanner(normX) {
      const pan = clamp(normX * 2 - 1, -0.95, 0.95);
      if (this.ctx.createStereoPanner) {
        const sp = this.ctx.createStereoPanner();
        sp.pan.value = pan;
        sp.connect(this.master);
        return sp;
      }
      return this.master;
    }

    playLaunch(normX, duration) {
      if (!this.enabled) return;
      this.initIfNeeded();
      if (!this.ctx || this.ctx.state !== "running") return;

      const now = this.ctx.currentTime;
      const dest = this._createPanner(normX);

      if (Math.random() < 0.55) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        const fStart = 700 + Math.random() * 300;
        const fEnd = 1800 + Math.random() * 900;
        osc.frequency.setValueAtTime(fStart, now);
        osc.frequency.exponentialRampToValueAtTime(fEnd, now + duration);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.035, now + 0.08);
        gain.gain.setValueAtTime(0.035, now + duration * 0.7);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(gain);
        gain.connect(dest);
        osc.start(now);
        osc.stop(now + duration + 0.02);
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      noise.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.value = 2.2;
      filter.frequency.setValueAtTime(2500, now);
      filter.frequency.exponentialRampToValueAtTime(5000, now + duration);

      const nGain = this.ctx.createGain();
      nGain.gain.setValueAtTime(0.0001, now);
      nGain.gain.linearRampToValueAtTime(0.05, now + 0.06);
      nGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(dest);
      noise.start(now, Math.random());
      noise.stop(now + duration + 0.02);
    }

    playBurst(normX, distFactor, isWillow) {
      if (!this.enabled) return;
      this.initIfNeeded();
      if (!this.ctx || this.ctx.state !== "running") return;

      const delay = 0.04 + distFactor * 0.18;
      const atten = 1 - distFactor * 0.45;
      const t0 = this.ctx.currentTime + delay;
      const dest = this._createPanner(normX);

      const thumpOsc = this.ctx.createOscillator();
      const thumpGain = this.ctx.createGain();
      thumpOsc.type = "sine";
      thumpOsc.frequency.setValueAtTime(95, t0);
      thumpOsc.frequency.exponentialRampToValueAtTime(38, t0 + 0.45);

      thumpGain.gain.setValueAtTime(0.55 * atten, t0);
      thumpGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.46);

      thumpOsc.connect(thumpGain);
      thumpGain.connect(dest);
      thumpOsc.start(t0);
      thumpOsc.stop(t0 + 0.48);

      const rumbleDur = 1.2 + Math.random() * 0.8;
      const rumbleSrc = this.ctx.createBufferSource();
      rumbleSrc.buffer = this.noiseBuffer;
      rumbleSrc.loop = true;

      const lp = this.ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(1200, t0);
      lp.frequency.exponentialRampToValueAtTime(160, t0 + rumbleDur);

      const rumbleGain = this.ctx.createGain();
      rumbleGain.gain.setValueAtTime(0.45 * atten, t0);
      rumbleGain.gain.exponentialRampToValueAtTime(0.0001, t0 + rumbleDur);

      rumbleSrc.connect(lp);
      lp.connect(rumbleGain);
      rumbleGain.connect(dest);
      rumbleSrc.start(t0, Math.random());
      rumbleSrc.stop(t0 + rumbleDur + 0.03);

      const crackSrc = this.ctx.createBufferSource();
      crackSrc.buffer = this.noiseBuffer;
      const hp = this.ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 1800;

      const crackGain = this.ctx.createGain();
      crackGain.gain.setValueAtTime(0.5 * atten, t0);
      crackGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.12);

      crackSrc.connect(hp);
      hp.connect(crackGain);
      crackGain.connect(dest);
      crackSrc.start(t0, Math.random());
      crackSrc.stop(t0 + 0.14);

      if (isWillow || Math.random() < 0.35) {
        const popCount = Math.floor(26 + Math.random() * 31);
        const startOffset = isWillow ? 1.4 : 0.8;
        for (let i = 0; i < popCount; i++) {
          const popTime = t0 + startOffset + Math.random() * 1.1;
          const popDur = 0.012 + Math.random() * 0.020;

          const pSrc = this.ctx.createBufferSource();
          pSrc.buffer = this.noiseBuffer;

          const pHp = this.ctx.createBiquadFilter();
          pHp.type = "highpass";
          pHp.frequency.value = 2400 + Math.random() * 1800;

          const pGain = this.ctx.createGain();
          const amp = (0.14 + Math.random() * 0.16) * atten;
          pGain.gain.setValueAtTime(amp, popTime);
          pGain.gain.exponentialRampToValueAtTime(0.0001, popTime + popDur);

          pSrc.connect(pHp);
          pHp.connect(pGain);
          pGain.connect(dest);
          pSrc.start(popTime, Math.random());
          pSrc.stop(popTime + popDur + 0.01);
        }
      }
    }
  }

  const sound = new SoundEngine();

  const HUE_PALETTES = [
    [0, 30],
    [45, 55],
    [120, 160],
    [190, 210],
    [280, 320],
    [330, 350]
  ];

  class FireworkManager {
    constructor() {
      this.rockets = [];
      this.sparks = [];
      this.flashes = [];
      this.nextLaunchTimer = 0.4;
    }

    clear() {
      this.rockets.length = 0;
      this.sparks.length = 0;
      this.flashes.length = 0;
      this.nextLaunchTimer = 0.3;
    }

    _pickTargetPoint() {
      const horizon = H * 0.965;
      const pad = 0.10 * Math.min(W, H);
      let box = null;
      if (portraitModel && portraitModel.layout) {
        const L = portraitModel.layout;
        box = {
          left: L.portraitLeft - pad,
          right: L.portraitLeft + L.portraitWidth + pad,
          top: L.portraitTop - pad,
          bottom: L.portraitTop + L.portraitHeight + pad
        };
      }

      let tx = W * 0.5;
      let ty = horizon * 0.35;
      for (let attempt = 0; attempt < 30; attempt++) {
        tx = W * (0.04 + Math.random() * 0.92);
        ty = horizon * (0.08 + Math.random() * 0.72);
        if (!box) break;
        if (tx < box.left || tx > box.right || ty < box.top || ty > box.bottom) {
          break;
        }
      }
      return { x: tx, y: ty };
    }

    launchRocket(customTarget) {
      const horizon = H * 0.965;
      const target = customTarget || this._pickTargetPoint();
      const startX = clamp(target.x + (Math.random() - 0.5) * W * 0.14, W * 0.04, W * 0.96);
      const startY = horizon + 4;
      const duration = 0.9 + Math.random() * 0.6;

      this.rockets.push({
        startX,
        startY,
        targetX: target.x,
        targetY: target.y,
        x: startX,
        y: startY,
        prevX: startX,
        prevY: startY,
        elapsed: 0,
        duration
      });

      sound.playLaunch(startX / Math.max(1, W), duration);
    }

    spawnBurst(bx, by, silent) {
      const count = Math.floor(110 + Math.random() * 81);
      const isRing = Math.random() < 0.30;
      const isWillow = Math.random() < 0.18;
      const baseSpeed = Math.min(W, H) * (0.20 + Math.random() * 0.12);
      const palette = HUE_PALETTES[Math.floor(Math.random() * HUE_PALETTES.length)];
      const baseHue = lerp(palette[0], palette[1], Math.random());

      for (let i = 0; i < count; i++) {
        const angle = isRing
          ? (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.04
          : Math.random() * Math.PI * 2;
        const radialScale = isRing ? 1.0 : Math.sqrt(Math.random() * 0.85 + 0.15);
        const spd = baseSpeed * radialScale * (0.9 + Math.random() * 0.2);

        const vx = Math.cos(angle) * spd;
        const vy = Math.sin(angle) * spd;

        const maxLife = isWillow
          ? 2.6 + Math.random() * 1.0
          : 1.3 + Math.random() * 0.9;
        const drag = isWillow ? 1.6 : 1.1;

        let color;
        if (isWillow) {
          color = "255, 200, 120";
        } else {
          const h = Math.round((baseHue + (Math.random() - 0.5) * 14 + 360) % 360);
          color = hslToRgbString(h, 100, 64);
        }

        this.sparks.push({
          x: bx,
          y: by,
          vx,
          vy,
          life: 0,
          maxLife,
          drag,
          color,
          phase: Math.random() * Math.PI * 2
        });
      }

      this.flashes.push({
        x: bx,
        y: by,
        life: 0,
        maxLife: 0.6,
        radius: 0.32 * Math.min(W, H),
        color: isWillow ? "255, 210, 140" : hslToRgbString(Math.round(baseHue), 100, 72)
      });

      if (!silent) {
        const dx = (bx - W * 0.5) / Math.max(1, W);
        const dy = (by - H * 0.4) / Math.max(1, H);
        const distFactor = clamp(Math.hypot(dx, dy) * 1.2, 0, 1);
        sound.playBurst(bx / Math.max(1, W), distFactor, isWillow);
      }
    }

    update(dt, loopT) {
      this.nextLaunchTimer -= dt;
      if (this.nextLaunchTimer <= 0) {
        const climax = loopT >= 6.0 && loopT <= 20.0;
        this.launchRocket();
        if (climax && Math.random() < 0.32) {
          this.launchRocket();
        }
        this.nextLaunchTimer = climax
          ? 0.3 + Math.random() * 0.5
          : 0.9 + Math.random() * 1.3;
      }

      for (let i = this.rockets.length - 1; i >= 0; i--) {
        const r = this.rockets[i];
        r.prevX = r.x;
        r.prevY = r.y;
        r.elapsed += dt;
        const p = clamp(r.elapsed / r.duration, 0, 1);
        const ease = 1 - (1 - p) * (1 - p);
        r.x = lerp(r.startX, r.targetX, ease);
        r.y = lerp(r.startY, r.targetY, ease);

        if (p >= 1) {
          this.spawnBurst(r.targetX, r.targetY, false);
          this.rockets.splice(i, 1);
        }
      }

      const gravity = H * 0.09;
      for (let i = this.sparks.length - 1; i >= 0; i--) {
        const s = this.sparks[i];
        s.life += dt;
        if (s.life >= s.maxLife) {
          this.sparks.splice(i, 1);
          continue;
        }
        const damp = Math.exp(-s.drag * dt);
        s.vx *= damp;
        s.vy = s.vy * damp + gravity * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
      }

      for (let i = this.flashes.length - 1; i >= 0; i--) {
        const f = this.flashes[i];
        f.life += dt;
        if (f.life >= f.maxLife) {
          this.flashes.splice(i, 1);
        }
      }
    }

    draw(targetCtx) {
      targetCtx.save();
      targetCtx.globalCompositeOperation = "lighter";

      for (let i = 0; i < this.flashes.length; i++) {
        const f = this.flashes[i];
        const a = 0.22 * (1 - f.life / f.maxLife);
        if (a <= 0.002) continue;
        const grad = targetCtx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius);
        grad.addColorStop(0, `rgba(${f.color}, ${a.toFixed(3)})`);
        grad.addColorStop(1, `rgba(${f.color}, 0)`);
        targetCtx.fillStyle = grad;
        targetCtx.beginPath();
        targetCtx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        targetCtx.fill();
      }

      targetCtx.strokeStyle = "rgba(255, 220, 180, 0.8)";
      targetCtx.lineWidth = 2;
      targetCtx.lineCap = "round";
      for (let i = 0; i < this.rockets.length; i++) {
        const r = this.rockets[i];
        const dx = r.x - r.prevX;
        const dy = r.y - r.prevY;
        targetCtx.beginPath();
        targetCtx.moveTo(r.x - dx * 2.5, r.y - dy * 2.5);
        targetCtx.lineTo(r.x, r.y);
        targetCtx.stroke();
      }

      targetCtx.lineWidth = 1.8;
      targetCtx.lineCap = "round";
      for (let i = 0; i < this.sparks.length; i++) {
        const s = this.sparks[i];
        const ratio = s.life / s.maxLife;
        let alpha = Math.pow(Math.max(0, 1 - ratio), 1.5);
        if (ratio > 0.6) {
          alpha *= 0.6 + 0.4 * Math.sin(40 * s.life + s.phase);
        }
        if (alpha <= 0.01) continue;

        targetCtx.strokeStyle = `rgba(${s.color}, ${alpha.toFixed(3)})`;
        targetCtx.beginPath();
        targetCtx.moveTo(s.x - s.vx * 0.07, s.y - s.vy * 0.07);
        targetCtx.lineTo(s.x, s.y);
        targetCtx.stroke();
      }

      targetCtx.restore();
    }
  }

  function hslToRgbString(h, s, l) {
    s /= 100;
    l /= 100;
    const k = (n) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return `${Math.round(255 * f(0))}, ${Math.round(255 * f(8))}, ${Math.round(255 * f(4))}`;
  }

  const fireworks = new FireworkManager();

  function getScaledImageData(img, targetW, cropRect) {
    const sx = cropRect ? cropRect.x : 0;
    const sy = cropRect ? cropRect.y : 0;
    const sw = cropRect ? cropRect.w : img.naturalWidth || img.width;
    const sh = cropRect ? cropRect.h : img.naturalHeight || img.height;

    const aw = targetW;
    const ah = Math.max(1, Math.round((sh / sw) * aw));
    const off = document.createElement("canvas");
    off.width = aw;
    off.height = ah;
    const octx = off.getContext("2d");
    octx.drawImage(img, sx, sy, sw, sh, 0, 0, aw, ah);
    const imageData = octx.getImageData(0, 0, aw, ah);
    return { aw, ah, data: imageData.data };
  }

  function runKMeansRGB(samples, k, iterations) {
    const n = samples.length / 3;
    if (n === 0) return [];
    const actualK = Math.min(k, n);
    const centroids = new Float32Array(actualK * 3);

    for (let c = 0; c < actualK; c++) {
      const idx = Math.floor(((c + 0.5) / actualK) * n) * 3;
      centroids[c * 3] = samples[idx];
      centroids[c * 3 + 1] = samples[idx + 1];
      centroids[c * 3 + 2] = samples[idx + 2];
    }

    const counts = new Int32Array(actualK);
    const sums = new Float64Array(actualK * 3);

    for (let iter = 0; iter < iterations; iter++) {
      counts.fill(0);
      sums.fill(0);
      for (let i = 0; i < n; i++) {
        const r = samples[i * 3];
        const g = samples[i * 3 + 1];
        const b = samples[i * 3 + 2];
        let bestC = 0;
        let bestD = Infinity;
        for (let c = 0; c < actualK; c++) {
          const dr = r - centroids[c * 3];
          const dg = g - centroids[c * 3 + 1];
          const db = b - centroids[c * 3 + 2];
          const d = dr * dr + dg * dg + db * db;
          if (d < bestD) {
            bestD = d;
            bestC = c;
          }
        }
        counts[bestC]++;
        sums[bestC * 3] += r;
        sums[bestC * 3 + 1] += g;
        sums[bestC * 3 + 2] += b;
      }

      for (let c = 0; c < actualK; c++) {
        if (counts[c] > 0) {
          centroids[c * 3] = sums[c * 3] / counts[c];
          centroids[c * 3 + 1] = sums[c * 3 + 1] / counts[c];
          centroids[c * 3 + 2] = sums[c * 3 + 2] / counts[c];
        }
      }
    }

    const valid = [];
    const minCount = n * 0.10;
    for (let c = 0; c < actualK; c++) {
      if (counts[c] >= minCount) {
        valid.push([centroids[c * 3], centroids[c * 3 + 1], centroids[c * 3 + 2]]);
      }
    }
    if (valid.length === 0) {
      let bestC = 0;
      for (let c = 1; c < actualK; c++) {
        if (counts[c] > counts[bestC]) bestC = c;
      }
      valid.push([centroids[bestC * 3], centroids[bestC * 3 + 1], centroids[bestC * 3 + 2]]);
    }
    return valid;
  }

  function removeBackground(aw, ah, data, ovalCx, ovalCy, ovalRx, ovalRy) {
    const total = aw * ah;
    const samples = [];
    const upperLimitY = Math.floor(ah * 0.62);

    for (let y = 0; y < Math.min(3, ah); y++) {
      for (let x = 0; x < aw; x++) {
        const idx = (y * aw + x) * 4;
        if (data[idx + 3] >= 128) {
          samples.push(data[idx], data[idx + 1], data[idx + 2]);
        }
      }
    }
    for (let y = 3; y < upperLimitY; y++) {
      for (let x = 0; x < Math.min(3, aw); x++) {
        const idxL = (y * aw + x) * 4;
        if (data[idxL + 3] >= 128) {
          samples.push(data[idxL], data[idxL + 1], data[idxL + 2]);
        }
        const rx = aw - 1 - x;
        if (rx >= 3) {
          const idxR = (y * aw + rx) * 4;
          if (data[idxR + 3] >= 128) {
            samples.push(data[idxR], data[idxR + 1], data[idxR + 2]);
          }
        }
      }
    }

    const clusters = runKMeansRGB(samples, 4, 10);

    const bgDist = new Float32Array(total);
    for (let i = 0; i < total; i++) {
      const idx = i * 4;
      if (data[idx + 3] < 128) {
        bgDist[i] = 0;
        continue;
      }
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      let minD = Infinity;
      for (let c = 0; c < clusters.length; c++) {
        const cl = clusters[c];
        const dr = r - cl[0];
        const dg = g - cl[1];
        const db = b - cl[2];
        const d = Math.sqrt(dr * dr + dg * dg + db * db);
        if (d < minD) minD = d;
      }
      bgDist[i] = minD;
    }

    const sampleCount = samples.length / 3;
    const sampleDists = new Float32Array(sampleCount);
    for (let i = 0; i < sampleCount; i++) {
      const r = samples[i * 3];
      const g = samples[i * 3 + 1];
      const b = samples[i * 3 + 2];
      let minD = Infinity;
      for (let c = 0; c < clusters.length; c++) {
        const cl = clusters[c];
        const d = Math.hypot(r - cl[0], g - cl[1], b - cl[2]);
        if (d < minD) minD = d;
      }
      sampleDists[i] = minD;
    }
    const spread = percentile(sampleDists, 0.85);
    const tol = clamp(spread * 1.6 + 16, 24, 72);

    const isBg = new Uint8Array(total);
    const queue = new Int32Array(total);
    let qHead = 0;
    let qTail = 0;

    const invRx2 = 1 / Math.max(1, ovalRx * ovalRx);
    const invRy2 = 1 / Math.max(1, ovalRy * ovalRy);

    function inProtectedOval(x, y) {
      const dx = x - ovalCx;
      const dy = y - ovalCy;
      return dx * dx * invRx2 + dy * dy * invRy2 <= 1.0;
    }

    function trySeed(x, y) {
      const i = y * aw + x;
      if (isBg[i]) return;
      if (data[i * 4 + 3] < 128 || (bgDist[i] < tol && !inProtectedOval(x, y))) {
        isBg[i] = 1;
        queue[qTail++] = i;
      }
    }

    for (let x = 0; x < aw; x++) {
      trySeed(x, 0);
      trySeed(x, ah - 1);
    }
    for (let y = 1; y < ah - 1; y++) {
      trySeed(0, y);
      trySeed(aw - 1, y);
    }

    while (qHead < qTail) {
      const curr = queue[qHead++];
      const cx = curr % aw;
      const cy = (curr - cx) / aw;

      if (cx > 0) trySeed(cx - 1, cy);
      if (cx + 1 < aw) trySeed(cx + 1, cy);
      if (cy > 0) trySeed(cx, cy - 1);
      if (cy + 1 < ah) trySeed(cx, cy + 1);
    }

    for (let i = 0; i < total; i++) {
      if (data[i * 4 + 3] < 128) isBg[i] = 1;
    }

    const visited = new Uint8Array(total);
    let bestSize = 0;
    let bestComp = null;

    for (let i = 0; i < total; i++) {
      if (isBg[i] || visited[i]) continue;
      let compHead = 0;
      let compTail = 0;
      visited[i] = 1;
      queue[compTail++] = i;

      while (compHead < compTail) {
        const curr = queue[compHead++];
        const cx = curr % aw;
        const cy = (curr - cx) / aw;

        const n1 = curr - 1;
        if (cx > 0 && !isBg[n1] && !visited[n1]) {
          visited[n1] = 1;
          queue[compTail++] = n1;
        }
        const n2 = curr + 1;
        if (cx + 1 < aw && !isBg[n2] && !visited[n2]) {
          visited[n2] = 1;
          queue[compTail++] = n2;
        }
        const n3 = curr - aw;
        if (cy > 0 && !isBg[n3] && !visited[n3]) {
          visited[n3] = 1;
          queue[compTail++] = n3;
        }
        const n4 = curr + aw;
        if (cy + 1 < ah && !isBg[n4] && !visited[n4]) {
          visited[n4] = 1;
          queue[compTail++] = n4;
        }
      }

      if (compTail > bestSize) {
        bestSize = compTail;
        bestComp = queue.slice(0, compTail);
      }
    }

    const mask = new Uint8Array(total);
    if (bestComp) {
      for (let i = 0; i < bestComp.length; i++) {
        mask[bestComp[i]] = 1;
      }
    }

    const ratio = bestSize / total;
    const canSeparate = ratio >= 0.05 && ratio <= 0.92;
    return { mask, canSeparate, ratio };
  }

  function findFaceBox(aw, ah, data, subjectMask) {
    const total = aw * ah;

    let chromaSum = 0;
    let subjectCount = 0;
    const lumArr = new Float32Array(total);

    for (let i = 0; i < total; i++) {
      const idx = i * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const l = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      lumArr[i] = l;
      if (subjectMask[i]) {
        const mx = Math.max(r, g, b);
        const mn = Math.min(r, g, b);
        chromaSum += mx - mn;
        subjectCount++;
      }
    }

    const isBW = subjectCount > 0 ? chromaSum / subjectCount < 16 : false;
    const candidateMask = new Uint8Array(total);

    if (isBW) {
      const upperLums = [];
      const yLimit = Math.floor(ah * 0.70);
      for (let y = 0; y < yLimit; y++) {
        for (let x = 0; x < aw; x++) {
          const i = y * aw + x;
          if (subjectMask[i]) upperLums.push(lumArr[i]);
        }
      }
      const thresh = percentile(upperLums, 0.62);
      for (let y = 0; y < yLimit; y++) {
        for (let x = 0; x < aw; x++) {
          const i = y * aw + x;
          if (subjectMask[i] && lumArr[i] > thresh) {
            candidateMask[i] = 1;
          }
        }
      }
    } else {
      const skinLums = [];
      const rawSkin = new Uint8Array(total);
      for (let i = 0; i < total; i++) {
        if (!subjectMask[i]) continue;
        const idx = i * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const Y = 0.299 * r + 0.587 * g + 0.114 * b;
        const Cb = 128 - 0.1687 * r - 0.3313 * g + 0.5 * b;
        const Cr = 128 + 0.5 * r - 0.4187 * g - 0.0813 * b;
        if (Y > 30 && Cr > 136 && Cr < 178 && Cb > 80 && Cb < 132 && r > b) {
          rawSkin[i] = 1;
          skinLums.push(lumArr[i]);
        }
      }
      const p90 = percentile(skinLums, 0.90);
      const minSkinL = 0.55 * p90;
      for (let i = 0; i < total; i++) {
        if (rawSkin[i] && lumArr[i] > minSkinL) {
          candidateMask[i] = 1;
        }
      }
    }

    let subjTopY = ah;
    for (let y = 0; y < ah; y++) {
      let found = false;
      for (let x = 0; x < aw; x++) {
        if (subjectMask[y * aw + x]) {
          subjTopY = y;
          found = true;
          break;
        }
      }
      if (found) break;
    }

    const minBlobSize = Math.max(30, Math.round(total * 0.0004));
    const visited = new Uint8Array(total);
    const queue = new Int32Array(total);

    let bestScore = -1;
    let bestPixels = null;

    for (let i = 0; i < total; i++) {
      if (!candidateMask[i] || visited[i]) continue;
      let head = 0;
      let tail = 0;
      visited[i] = 1;
      queue[tail++] = i;

      let minX = aw, maxX = 0, minY = ah, maxY = 0;
      let sumX = 0, sumY = 0;
      let touchesEdge = false;

      while (head < tail) {
        const curr = queue[head++];
        const cx = curr % aw;
        const cy = (curr - cx) / aw;
        if (cx < minX) minX = cx;
        if (cx > maxX) maxX = cx;
        if (cy < minY) minY = cy;
        if (cy > maxY) maxY = cy;
        sumX += cx;
        sumY += cy;
        if (cx === 0 || cx === aw - 1 || cy === 0 || cy === ah - 1) {
          touchesEdge = true;
        }

        const n1 = curr - 1;
        if (cx > 0 && candidateMask[n1] && !visited[n1]) {
          visited[n1] = 1;
          queue[tail++] = n1;
        }
        const n2 = curr + 1;
        if (cx + 1 < aw && candidateMask[n2] && !visited[n2]) {
          visited[n2] = 1;
          queue[tail++] = n2;
        }
        const n3 = curr - aw;
        if (cy > 0 && candidateMask[n3] && !visited[n3]) {
          visited[n3] = 1;
          queue[tail++] = n3;
        }
        const n4 = curr + aw;
        if (cy + 1 < ah && candidateMask[n4] && !visited[n4]) {
          visited[n4] = 1;
          queue[tail++] = n4;
        }
      }

      if (tail < minBlobSize) continue;

      const bw = Math.max(1, maxX - minX + 1);
      const bh = Math.max(1, maxY - minY + 1);
      const aspect = bh / bw;
      const fillRatio = tail / (bw * bh);

      const aspectFactor = aspect >= 0.7 && aspect <= 3.0 ? 1.0 : 0.35;
      const fillFactor = fillRatio > 0.4 ? 1.0 : fillRatio > 0.25 ? 0.6 : 0.3;
      const edgeFactor = touchesEdge ? 0.12 : 1.0;
      const largeFactor = tail > total * 0.25 ? 0.1 : 1.0;

      const blobCx = sumX / tail;
      const blobCy = sumY / tail;
      const dxNorm = Math.abs(blobCx - aw * 0.5) / (aw * 0.5);
      const centrality = clamp(1.15 - dxNorm * 0.7, 0.2, 1.0);
      const topDist = Math.max(0, blobCy - subjTopY) / Math.max(1, ah - subjTopY);
      const topCloseness = clamp(1.1 - topDist * 0.85, 0.2, 1.0);

      const score =
        Math.sqrt(tail) *
        aspectFactor *
        fillFactor *
        edgeFactor *
        largeFactor *
        centrality *
        topCloseness;

      if (score > bestScore) {
        bestScore = score;
        bestPixels = queue.slice(0, tail);
      }
    }

    if (!bestPixels) {
      const fw = aw * 0.32;
      const fh = fw * 1.32;
      const fx = (aw - fw) * 0.5;
      const fy = ah * 0.22;
      return {
        x: fx,
        y: fy,
        w: fw,
        h: fh,
        cx: fx + fw * 0.5,
        cy: fy + fh * 0.5,
        rx: fw * 0.5 * 1.06,
        ry: fh * 0.5 * 1.06
      };
    }

    let minY = ah, maxY = 0;
    for (let i = 0; i < bestPixels.length; i++) {
      const y = Math.floor(bestPixels[i] / aw);
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    const blobH = Math.max(1, maxY - minY + 1);
    const top45Limit = minY + Math.max(1, Math.round(blobH * 0.45));

    const rowMinX = new Int32Array(ah).fill(aw);
    const rowMaxX = new Int32Array(ah).fill(-1);
    let topSumX = 0;
    let topCount = 0;

    for (let i = 0; i < bestPixels.length; i++) {
      const p = bestPixels[i];
      const y = Math.floor(p / aw);
      if (y <= top45Limit) {
        const x = p % aw;
        if (x < rowMinX[y]) rowMinX[y] = x;
        if (x > rowMaxX[y]) rowMaxX[y] = x;
        topSumX += x;
        topCount++;
      }
    }

    const rowWidths = [];
    for (let y = minY; y <= top45Limit; y++) {
      if (rowMaxX[y] >= rowMinX[y]) {
        rowWidths.push(rowMaxX[y] - rowMinX[y] + 1);
      }
    }

    const faceW = Math.max(12, percentile(rowWidths, 0.70));
    const faceH = 1.32 * faceW;
    const faceCx = topCount > 0 ? topSumX / topCount : aw * 0.5;
    const faceTop = Math.max(0, minY - 0.08 * faceW);
    const faceLeft = clamp(faceCx - faceW * 0.5, 0, Math.max(0, aw - faceW));
    const faceCy = faceTop + faceH * 0.5;

    return {
      x: faceLeft,
      y: faceTop,
      w: faceW,
      h: faceH,
      cx: faceCx,
      cy: faceCy,
      rx: faceW * 0.5 * 1.06,
      ry: faceH * 0.5 * 1.06
    };
  }

  function processPhoto(img) {
    const origW = img.naturalWidth || img.width;
    const origH = img.naturalHeight || img.height;

    function runPass(cropRect) {
      const { aw, ah, data } = getScaledImageData(img, 360, cropRect);
      const bg1 = removeBackground(aw, ah, data, aw * 0.5, ah * 0.42, aw * 0.13, ah * 0.18);
      const mask1 = bg1.canSeparate ? bg1.mask : new Uint8Array(aw * ah).fill(1);
      const faceBox = findFaceBox(aw, ah, data, mask1);

      const bg2 = removeBackground(
        aw,
        ah,
        data,
        faceBox.cx,
        faceBox.cy,
        faceBox.rx * 1.2,
        faceBox.ry * 1.2
      );

      let finalMask = bg2.mask;
      if (!bg2.canSeparate) {
        finalMask = new Uint8Array(aw * ah);
        const hsCx = faceBox.cx;
        const hsCy = faceBox.cy + faceBox.h * 0.55;
        const hsRx = Math.max(faceBox.w * 1.45, aw * 0.34);
        const hsRy = Math.max(faceBox.h * 1.45, ah * 0.46);
        for (let y = 0; y < ah; y++) {
          for (let x = 0; x < aw; x++) {
            const dx = (x - hsCx) / hsRx;
            const dy = (y - hsCy) / hsRy;
            if (dx * dx + dy * dy <= 1.0) {
              finalMask[y * aw + x] = 1;
            }
          }
        }
      }

      return { aw, ah, data, mask: finalMask, faceBox, cropRect };
    }

    let pass = runPass(null);

    if (pass.faceBox.h < pass.ah * 0.24 && pass.faceBox.w < pass.aw * 0.26) {
      const scaleToOrig = origW / pass.aw;
      const fxOrig = pass.faceBox.x * scaleToOrig;
      const fyOrig = pass.faceBox.y * scaleToOrig;
      const fwOrig = pass.faceBox.w * scaleToOrig;
      const fhOrig = pass.faceBox.h * scaleToOrig;
      const fCxOrig = fxOrig + fwOrig * 0.5;

      const cropW = Math.min(origW, fwOrig * 3.6);
      const cropH = Math.min(origH, fhOrig * 3.3);
      const cropX = clamp(fCxOrig - cropW * 0.5, 0, origW - cropW);
      const cropY = clamp(fyOrig - fhOrig * 0.75, 0, origH - cropH);

      if (cropW > 32 && cropH > 32) {
        pass = runPass({ x: cropX, y: cropY, w: cropW, h: cropH });
      }
    }

    const { aw, ah, data, mask, faceBox } = pass;
    const total = aw * ah;

    const subjLums = [];
    const origLum = new Float32Array(total);
    for (let i = 0; i < total; i++) {
      const idx = i * 4;
      const l = (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) / 255;
      origLum[i] = l;
      if (mask[i]) subjLums.push(l);
    }

    const p2 = percentile(subjLums, 0.02);
    const p985 = Math.max(p2 + 0.05, percentile(subjLums, 0.985));

    const stretchedLum = new Float32Array(total);
    const faceStretchedLums = [];
    const invFaceRx2 = 1 / Math.max(1, faceBox.rx * faceBox.rx);
    const invFaceRy2 = 1 / Math.max(1, faceBox.ry * faceBox.ry);

    for (let y = 0; y < ah; y++) {
      for (let x = 0; x < aw; x++) {
        const i = y * aw + x;
        const sl = clamp((origLum[i] - p2) / (p985 - p2), 0, 1);
        stretchedLum[i] = sl;
        if (mask[i]) {
          const dx = x - faceBox.cx;
          const dy = y - faceBox.cy;
          if (dx * dx * invFaceRx2 + dy * dy * invFaceRy2 <= 1.0) {
            faceStretchedLums.push(sl);
          }
        }
      }
    }

    const faceP60 = clamp(percentile(faceStretchedLums, 0.60), 0.08, 0.95);
    const gamma = Math.log(0.66) / Math.log(faceP60);

    const normRGB = new Float32Array(total * 3);
    const normLum = new Float32Array(total);

    for (let i = 0; i < total; i++) {
      const idx = i * 4;
      const oldL = Math.max(0.004, origLum[i]);
      const newL = Math.pow(stretchedLum[i], gamma);
      normLum[i] = newL;
      const scaleRGB = newL / oldL;
      normRGB[i * 3] = clamp(data[idx] * scaleRGB, 0, 255);
      normRGB[i * 3 + 1] = clamp(data[idx + 1] * scaleRGB, 0, 255);
      normRGB[i * 3 + 2] = clamp(data[idx + 2] * scaleRGB, 0, 255);
    }

    let sumR = 0, sumG = 0, sumB = 0, sumL = 0, cCount = 0;
    const halfRx2 = Math.max(1, (faceBox.rx * 0.5) * (faceBox.rx * 0.5));
    const halfRy2 = Math.max(1, (faceBox.ry * 0.5) * (faceBox.ry * 0.5));

    for (let y = 0; y < ah; y++) {
      for (let x = 0; x < aw; x++) {
        const i = y * aw + x;
        if (!mask[i]) continue;
        const dx = x - faceBox.cx;
        const dy = y - faceBox.cy;
        if (dx * dx / halfRx2 + dy * dy / halfRy2 <= 1.0) {
          sumR += normRGB[i * 3];
          sumG += normRGB[i * 3 + 1];
          sumB += normRGB[i * 3 + 2];
          sumL += normLum[i];
          cCount++;
        }
      }
    }

    const avgFaceR = cCount > 0 ? sumR / cCount : 210;
    const avgFaceG = cCount > 0 ? sumG / cCount : 170;
    const avgFaceB = cCount > 0 ? sumB / cCount : 145;
    const avgFaceL = cCount > 0 ? sumL / cCount : 0.65;
    const FACE_L = Math.max(0.3, avgFaceL);

    const skinMap = new Uint8Array(total);
    const inFaceOval = new Uint8Array(total);
    for (let y = 0; y < ah; y++) {
      for (let x = 0; x < aw; x++) {
        const i = y * aw + x;
        if (!mask[i]) continue;
        const dx = x - faceBox.cx;
        const dy = y - faceBox.cy;
        if (dx * dx * invFaceRx2 + dy * dy * invFaceRy2 <= 1.0) {
          inFaceOval[i] = 1;
        }
        const dr = normRGB[i * 3] - avgFaceR;
        const dg = normRGB[i * 3 + 1] - avgFaceG;
        const db = normRGB[i * 3 + 2] - avgFaceB;
        const dist = Math.hypot(dr, dg, db);
        if (dist < 62 && normLum[i] > 0.6 * avgFaceL) {
          skinMap[i] = 1;
        }
      }
    }

    const bustMask = new Uint8Array(total);
    let skinArea = 0;
    for (let y = 0; y < ah; y++) {
      for (let x = 0; x < aw; x++) {
        const i = y * aw + x;
        if (!mask[i]) continue;
        const dx = (x - faceBox.cx) / (aw * 0.5);
        const yCut = ah * 0.985 - ah * 0.06 * dx * dx;
        if (y < yCut) {
          bustMask[i] = 1;
          if (inFaceOval[i] || skinMap[i]) {
            skinArea++;
          }
        }
      }
    }

    const integral = new Float64Array((aw + 1) * (ah + 1));
    for (let y = 0; y < ah; y++) {
      let rowSum = 0;
      for (let x = 0; x < aw; x++) {
        rowSum += normLum[y * aw + x];
        integral[(y + 1) * (aw + 1) + (x + 1)] = integral[y * (aw + 1) + (x + 1)] + rowSum;
      }
    }

    const blurLum = new Float32Array(total);
    for (let y = 0; y < ah; y++) {
      for (let x = 0; x < aw; x++) {
        let s = 0;
        let c = 0;
        for (let dy = -1; dy <= 1; dy++) {
          const yy = y + dy;
          if (yy < 0 || yy >= ah) continue;
          for (let dx = -1; dx <= 1; dx++) {
            const xx = x + dx;
            if (xx < 0 || xx >= aw) continue;
            s += normLum[yy * aw + xx];
            c++;
          }
        }
        blurLum[y * aw + x] = s / c;
      }
    }

    const gradMag = new Float32Array(total);
    for (let y = 1; y < ah - 1; y++) {
      for (let x = 1; x < aw - 1; x++) {
        const i = y * aw + x;
        const gx = blurLum[i + 1] - blurLum[i - 1];
        const gy = blurLum[i + aw] - blurLum[i - aw];
        gradMag[i] = Math.hypot(gx, gy);
      }
    }

    return {
      aw,
      ah,
      mask,
      bustMask,
      skinMap,
      inFaceOval,
      normRGB,
      normLum,
      integral,
      gradMag,
      faceBox,
      FACE_L,
      avgFaceRGB: [avgFaceR, avgFaceG, avgFaceB],
      skinArea: Math.max(120, skinArea),
      layout: null
    };
  }

  function styleDroneColor(r, g, b, L, isSkinOrFace) {
    let cr = r * 1.35 + 30;
    let cg = g * 1.35 + 20;
    let cb = b * 1.35 + 25;

    const mean = (cr + cg + cb) / 3;
    cr = Math.max(0, mean + (cr - mean) * 1.45);
    cg = Math.max(0, mean + (cg - mean) * 1.45);
    cb = Math.max(0, mean + (cb - mean) * 1.45);

    const maxC = Math.max(1, cr, cg, cb);
    const s = 255 / maxC;
    cr *= s;
    cg *= s;
    cb *= s;

    if (isSkinOrFace) {
      const v = Math.min(1, 0.5 + 0.7 * Math.pow(Math.max(0, L), 0.9));
      cr *= v;
      cg *= v;
      cb *= v;
    } else {
      cr = cr * 0.62 + 255 * 0.3;
      cg = cg * 0.62 + 255 * 0.3;
      cb = cb * 0.62 + 255 * 0.3;
    }

    return [
      Math.round(clamp(cr, 0, 255)),
      Math.round(clamp(cg, 0, 255)),
      Math.round(clamp(cb, 0, 255))
    ];
  }

  function buildPortraitDrones(model, nameStr) {
    const {
      aw,
      ah,
      mask,
      bustMask,
      skinMap,
      inFaceOval,
      normRGB,
      normLum,
      integral,
      gradMag,
      faceBox,
      FACE_L,
      avgFaceRGB,
      skinArea
    } = model;

    const horizon = H * 0.965;
    const cleanName = (nameStr || "").toUpperCase().trim().slice(0, 24);
    const hasName = cleanName.length > 0;

    const textH = hasName ? Math.min(H * 0.06, W * 0.1) : 0;
    const gap = hasName ? H * 0.02 : 0;
    const room = horizon - H * (W > H ? 0.14 : 0.11);
    const scale = Math.min((W * 0.9) / aw, (room - textH - gap) / ah);

    const portraitWidth = aw * scale;
    const portraitHeight = ah * scale;
    const spare = room - portraitHeight - gap - textH;
    const rawTop = W > H ? spare - H * 0.04 : spare * 0.45;
    const portraitTop = Math.max(H * 0.025, rawTop);
    const portraitLeft = (W - portraitWidth) * 0.5;

    model.layout = {
      portraitLeft,
      portraitTop,
      portraitWidth,
      portraitHeight,
      scale,
      textH,
      gap,
      blockBottom: portraitTop + portraitHeight + gap + textH
    };

    const sp = Math.max(
      5,
      Math.sqrt((skinArea * scale * scale) / (2400 * 0.62 * clamp(portraitWidth / 900, 0.6, 1)))
    );
    const rad = Math.max(1, Math.round((sp / scale) * 0.4));

    const hash = new SpatialHash(sp);
    const placedDrones = [];

    function samplePatch(px, py) {
      const cx = Math.round(px);
      const cy = Math.round(py);
      let rSum = 0, gSum = 0, bSum = 0, lSum = 0;
      let count = 0;
      let skinCount = 0;
      let darkCount = 0;
      let brightEyeCount = 0;

      for (let dy = -rad; dy <= rad; dy++) {
        const y = cy + dy;
        if (y < 0 || y >= ah) continue;
        for (let dx = -rad; dx <= rad; dx++) {
          const x = cx + dx;
          if (x < 0 || x >= aw) continue;
          const i = y * aw + x;
          rSum += normRGB[i * 3];
          gSum += normRGB[i * 3 + 1];
          bSum += normRGB[i * 3 + 2];
          const l = normLum[i];
          lSum += l;
          if (skinMap[i]) skinCount++;
          if (l < FACE_L * 0.38) darkCount++;
          if (l > FACE_L * 0.85) brightEyeCount++;
          count++;
        }
      }

      if (count === 0) count = 1;
      const r = rSum / count;
      const g = gSum / count;
      const b = bSum / count;
      const L = lSum / count;

      const x0 = Math.max(0, cx - 8);
      const y0 = Math.max(0, cy - 8);
      const x1 = Math.min(aw - 1, cx + 8);
      const y1 = Math.min(ah - 1, cy + 8);
      const area = (x1 - x0 + 1) * (y1 - y0 + 1);
      const localSum =
        integral[(y1 + 1) * (aw + 1) + (x1 + 1)] -
        integral[y0 * (aw + 1) + (x1 + 1)] -
        integral[(y1 + 1) * (aw + 1) + x0] +
        integral[y0 * (aw + 1) + x0];
      const localAvgL = localSum / Math.max(1, area);

      const rn = r / 255, gn = g / 255, bn = b / 255;
      const maxC = Math.max(rn, gn, bn);
      const minC = Math.min(rn, gn, bn);
      const d = maxC - minC;
      const sat = maxC === 0 ? 0 : d / maxC;
      let hue = 0;
      if (d > 0) {
        if (maxC === rn) hue = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
        else if (maxC === gn) hue = ((bn - rn) / d + 2) * 60;
        else hue = ((rn - gn) / d + 4) * 60;
      }

      return {
        r,
        g,
        b,
        L,
        skinRatio: skinCount / count,
        darkRatio: darkCount / count,
        brightEyeRatio: brightEyeCount / count,
        localAvgL,
        hue,
        sat
      };
    }

    function addPortraitDrone(px, py, rgb, category, extra) {
      const sx = portraitLeft + px * scale;
      const sy = portraitTop + py * scale;
      const fade = 0.12 + 0.88 * smoothstep((ah * 0.985 - py) / (ah * 0.2));

      placedDrones.push({
        tx: sx,
        ty: sy,
        px,
        py,
        rgb,
        baseAlpha: fade,
        category,
        isEye: Boolean(extra && extra.isEye),
        hiddenEyelid: Boolean(extra && extra.hiddenEyelid),
        hairWeight: extra && extra.hairWeight ? extra.hairWeight : 0,
        hairSide: extra && extra.hairSide ? extra.hairSide : 0
      });
    }

    const edgePoints = [];
    for (let y = 1; y < ah - 1; y++) {
      for (let x = 1; x < aw - 1; x++) {
        const i = y * aw + x;
        if (!bustMask[i]) continue;

        let nx = 0, ny = 0;
        let touchesRealBg = false;
        if (!mask[i - 1]) { touchesRealBg = true; nx += 1; }
        if (!mask[i + 1]) { touchesRealBg = true; nx -= 1; }
        if (!mask[i - aw]) { touchesRealBg = true; ny += 1; }
        if (!mask[i + aw]) { touchesRealBg = true; ny -= 1; }

        if (touchesRealBg) {
          const len = Math.hypot(nx, ny) || 1;
          edgePoints.push({ x, y, nx: nx / len, ny: ny / len });
        }
      }
    }

    const edgeVisited = new Uint8Array(edgePoints.length);
    const orderedEdge = [];
    if (edgePoints.length > 0) {
      let currIdx = 0;
      while (currIdx !== -1) {
        edgeVisited[currIdx] = 1;
        const curr = edgePoints[currIdx];
        orderedEdge.push(curr);
        let nextIdx = -1;
        let bestD2 = 18;
        for (let j = 0; j < edgePoints.length; j++) {
          if (edgeVisited[j]) continue;
          const dx = edgePoints[j].x - curr.x;
          const dy = edgePoints[j].y - curr.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < bestD2) {
            bestD2 = d2;
            nextIdx = j;
          }
        }
        if (nextIdx === -1) {
          for (let j = 0; j < edgePoints.length; j++) {
            if (!edgeVisited[j]) {
              nextIdx = j;
              break;
            }
          }
        }
        currIdx = nextIdx;
      }
    }

    for (let k = 0; k < orderedEdge.length; k++) {
      const ep = orderedEdge[k];
      const sx = portraitLeft + ep.x * scale;
      const sy = portraitTop + ep.y * scale;
      if (hash.hasWithin(sx, sy, 0.92 * sp)) continue;

      const inX = clamp(ep.x + ep.nx * 2.2 * rad, 0, aw - 1);
      const inY = clamp(ep.y + ep.ny * 2.2 * rad, 0, ah - 1);
      const patch = samplePatch(inX, inY);
      const idx = Math.round(inY) * aw + Math.round(inX);
      const isSkin = Boolean(inFaceOval[idx] || skinMap[idx]);
      const rgb = styleDroneColor(patch.r, patch.g, patch.b, patch.L, isSkin);

      hash.add(sx, sy);
      addPortraitDrone(ep.x, ep.y, rgb, "silhouette", null);
    }

    const stepX = sp / scale;
    const stepY = (sp * 0.866) / scale;
    let rowIdx = 0;
    for (let py = 0; py < ah; py += stepY, rowIdx++) {
      const xOffset = (rowIdx % 2) * (stepX * 0.5);
      for (let px = xOffset; px < aw; px += stepX) {
        const ix = Math.round(px);
        const iy = Math.round(py);
        if (ix < 0 || ix >= aw || iy < 0 || iy >= ah) continue;
        const idx = iy * aw + ix;
        if (!bustMask[idx]) continue;

        const patch = samplePatch(px, py);
        const onFace = Boolean(inFaceOval[idx]);
        const isSkinSpot = onFace || patch.skinRatio > 0.5;
        if (!isSkinSpot) continue;

        const sx = portraitLeft + px * scale;
        const sy = portraitTop + py * scale;
        if (hash.hasWithin(sx, sy, 0.62 * sp)) continue;

        const relFaceY = (py - faceBox.y) / Math.max(1, faceBox.h);
        const inEyeBand = onFace && relFaceY >= 0.12 && relFaceY <= 0.50;

        let isGap = false;
        if (onFace) {
          const isLip = (patch.hue < 15 || patch.hue > 335) && patch.sat > 0.3;
          if (!isLip) {
            if (patch.darkRatio > 0.30 || patch.L < patch.localAvgL * 0.80) {
              isGap = true;
            }
          }
          if (patch.L < FACE_L * 0.6) {
            isGap = true;
          }
        }

        if (isGap) {
          if (inEyeBand && patch.darkRatio > 0.25) {
            const eyelidRgb = styleDroneColor(
              avgFaceRGB[0],
              avgFaceRGB[1],
              avgFaceRGB[2],
              FACE_L,
              true
            );
            addPortraitDrone(px, py, eyelidRgb, "skin", {
              isEye: true,
              hiddenEyelid: true
            });
          }
          continue;
        }

        const isEyeDrone = inEyeBand && patch.darkRatio > 0.08 && patch.brightEyeRatio > 0.12;
        const rgb = styleDroneColor(patch.r, patch.g, patch.b, patch.L, true);
        hash.add(sx, sy);
        addPortraitDrone(px, py, rgb, "skin", {
          isEye: isEyeDrone,
          hiddenEyelid: false
        });
      }
    }

    const nonSkinCandidates = [];
    const gradValues = [];
    for (let y = 1; y < ah - 1; y++) {
      for (let x = 1; x < aw - 1; x++) {
        const i = y * aw + x;
        if (!bustMask[i]) continue;
        if (inFaceOval[i] || skinMap[i]) continue;
        const g = gradMag[i];
        gradValues.push(g);
        nonSkinCandidates.push({ x, y, g });
      }
    }

    const gradThresh = percentile(gradValues, 0.62);
    const strongLines = nonSkinCandidates.filter((p) => p.g >= gradThresh);
    strongLines.sort((a, b) => b.g - a.g);

    let headTopY = ah;
    for (let y = 0; y < ah; y++) {
      let found = false;
      for (let x = 0; x < aw; x++) {
        if (bustMask[y * aw + x]) {
          headTopY = y;
          found = true;
          break;
        }
      }
      if (found) break;
    }

    for (let k = 0; k < strongLines.length; k++) {
      const pt = strongLines[k];
      const sx = portraitLeft + pt.x * scale;
      const sy = portraitTop + pt.y * scale;
      if (hash.hasWithin(sx, sy, 0.98 * sp)) continue;

      const patch = samplePatch(pt.x, pt.y);
      const rgb = styleDroneColor(patch.r, patch.g, patch.b, patch.L, false);

      let hairWeight = 0;
      let hairSide = 0;
      if (patch.L < FACE_L * 0.72 && pt.y < faceBox.y + faceBox.h * 1.35) {
        const downFrac = clamp((pt.y - headTopY) / Math.max(1, faceBox.h * 1.3), 0, 1);
        const dxNorm = (pt.x - faceBox.cx) / Math.max(1, faceBox.rx);
        const dyNorm = (pt.y - faceBox.cy) / Math.max(1, faceBox.ry);
        const ovalDist = Math.hypot(dxNorm, dyNorm);
        const outFactor = smoothstep((ovalDist - 1.0) / 0.45);
        hairWeight = downFrac * outFactor;
        hairSide = pt.x >= faceBox.cx ? 1 : -1;
      }

      hash.add(sx, sy);
      addPortraitDrone(pt.x, pt.y, rgb, "hair", { hairWeight, hairSide });
    }

    if (hasName) {
      const chars = Array.from(cleanName);
      const charW = 4;
      const charGap = 1.6;
      const totalUnitsW = chars.length * charW + Math.max(0, chars.length - 1) * charGap;

      let unit = textH / 6;
      const maxNamePxW = W * 0.82;
      if (totalUnitsW * unit > maxNamePxW) {
        unit = maxNamePxW / totalUnitsW;
      }

      const actualTextW = totalUnitsW * unit;
      const actualTextH = 6 * unit;
      const startX = (W - actualTextW) * 0.5;
      const startY = portraitTop + portraitHeight + gap + (textH - actualTextH) * 0.5;

      const stepUnits = 0.78;
      const minDupDist = 0.7 * stepUnits * unit;
      const nameHash = new SpatialHash(Math.max(2, minDupDist));
      const nameColor = [255, 196, 140];

      for (let cIdx = 0; cIdx < chars.length; cIdx++) {
        const ch = chars[cIdx];
        if (ch === " ") continue;
        const strokes = GLYPHS[ch];
        if (!strokes) continue;

        const baseUnitX = cIdx * (charW + charGap);
        for (let sIdx = 0; sIdx < strokes.length; sIdx++) {
          const poly = strokes[sIdx];
          if (poly.length === 0) continue;

          if (poly.length === 1 || (poly.length === 2 && poly[0][0] === poly[1][0] && poly[0][1] === poly[1][1])) {
            const sx = startX + (baseUnitX + poly[0][0]) * unit;
            const sy = startY + poly[0][1] * unit;
            if (!nameHash.hasWithin(sx, sy, minDupDist)) {
              nameHash.add(sx, sy);
              placedDrones.push({
                tx: sx,
                ty: sy,
                px: (sx - portraitLeft) / scale,
                py: (sy - portraitTop) / scale,
                rgb: nameColor,
                baseAlpha: 1.0,
                category: "name",
                isEye: false,
                hiddenEyelid: false,
                hairWeight: 0,
                hairSide: 0
              });
            }
            continue;
          }

          const segLens = [];
          let totalLen = 0;
          for (let p = 0; p < poly.length - 1; p++) {
            const dx = poly[p + 1][0] - poly[p][0];
            const dy = poly[p + 1][1] - poly[p][1];
            const l = Math.hypot(dx, dy);
            segLens.push(l);
            totalLen += l;
          }

          const steps = Math.max(1, Math.round(totalLen / stepUnits));
          for (let st = 0; st <= steps; st++) {
            const targetDist = (st / steps) * totalLen;
            let acc = 0;
            let ux = poly[0][0];
            let uy = poly[0][1];
            for (let p = 0; p < segLens.length; p++) {
              const sl = segLens[p];
              if (acc + sl >= targetDist || p === segLens.length - 1) {
                const t = sl > 0 ? clamp((targetDist - acc) / sl, 0, 1) : 0;
                ux = lerp(poly[p][0], poly[p + 1][0], t);
                uy = lerp(poly[p][1], poly[p + 1][1], t);
                break;
              }
              acc += sl;
            }

            const sx = startX + (baseUnitX + ux) * unit;
            const sy = startY + uy * unit;
            if (!nameHash.hasWithin(sx, sy, minDupDist)) {
              nameHash.add(sx, sy);
              placedDrones.push({
                tx: sx,
                ty: sy,
                px: (sx - portraitLeft) / scale,
                py: (sy - portraitTop) / scale,
                rgb: nameColor,
                baseAlpha: 1.0,
                category: "name",
                isEye: false,
                hiddenEyelid: false,
                hairWeight: 0,
                hairSide: 0
              });
            }
          }
        }
      }
    }

    const N = placedDrones.length;
    if (N === 0) return { sp, drones: [] };

    const byX = placedDrones.map((d, idx) => ({ idx, tx: d.tx }));
    byX.sort((a, b) => a.tx - b.tx);

    const rows = 10;
    const cols = Math.max(1, Math.ceil(N / rows));
    for (let rank = 0; rank < N; rank++) {
      const d = placedDrones[byX[rank].idx];
      const col = Math.floor(rank / rows);
      const row = rank % rows;
      const colFrac = cols > 1 ? col / (cols - 1) : 0.5;
      d.lx = W * 0.06 + colFrac * W * 0.88;
      d.ly = H * 0.975 + row * H * 0.0016;
      d.delay = Math.random() * 0.22;
    }

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const spherePts = new Array(N);
    for (let i = 0; i < N; i++) {
      const y = N > 1 ? 1 - (2 * i) / (N - 1) : 0;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      spherePts[i] = {
        x: Math.cos(theta) * rAtY,
        y: -y,
        z: Math.sin(theta) * rAtY
      };
    }

    const bands = Math.max(1, Math.round(Math.sqrt(N) / 1.4));
    const sortedDronesByY = placedDrones
      .map((d, idx) => ({ idx, tx: d.tx, ty: d.ty }))
      .sort((a, b) => a.ty - b.ty);

    for (let b = 0; b < bands; b++) {
      const start = Math.floor((b * N) / bands);
      const end = Math.floor(((b + 1) * N) / bands);
      if (start >= end) continue;

      const droneBand = sortedDronesByY.slice(start, end).sort((a, b) => a.tx - b.tx);
      const sphereBand = spherePts.slice(start, end).sort((a, b) => a.x - b.x);

      for (let k = 0; k < droneBand.length; k++) {
        const d = placedDrones[droneBand[k].idx];
        const spPt = sphereBand[k];
        d.gx = spPt.x;
        d.gy = spPt.y;
        d.gz = spPt.z;
      }
    }

    const breathPivotX = portraitLeft + faceBox.cx * scale;
    const breathPivotY = portraitTop + (faceBox.y + faceBox.h) * scale;
    const blockTop = portraitTop;
    const blockHeight = model.layout.blockBottom - blockTop;
    const globeCenterX = W * 0.5;
    const globeCenterY = blockTop + blockHeight * 0.47;
    const globeRadius = 0.4 * Math.min(portraitWidth, blockHeight);

    const eyelidRGB = styleDroneColor(
      avgFaceRGB[0],
      avgFaceRGB[1],
      avgFaceRGB[2],
      FACE_L,
      true
    );

    return {
      sp,
      drones: placedDrones,
      breathPivotX,
      breathPivotY,
      portraitHeight,
      globeCenterX,
      globeCenterY,
      globeRadius,
      eyelidRGB
    };
  }

  function getBlinkFactor(tAbs) {
    const m = ((tAbs % BLINK_PERIOD) + BLINK_PERIOD) % BLINK_PERIOD;
    for (let i = 0; i < BLINK_TIMES.length; i++) {
      const bt = BLINK_TIMES[i];
      if (m >= bt && m <= bt + BLINK_DURATION) {
        const u = (m - bt) / BLINK_DURATION;
        return Math.pow(Math.sin(Math.PI * u), 0.7);
      }
    }
    return 0;
  }

  function renderFrame(targetCtx, loopT, absT, forceEyesOpen) {
    const horizon = H * 0.965;

    const skyGrad = targetCtx.createLinearGradient(0, 0, 0, horizon);
    skyGrad.addColorStop(0, "#010207");
    skyGrad.addColorStop(1, "#0a0b1a");
    targetCtx.fillStyle = skyGrad;
    targetCtx.fillRect(0, 0, W, H);

    fireworks.draw(targetCtx);

    if (portraitModel && portraitModel.droneSystem && portraitModel.droneSystem.drones.length > 0) {
      const ds = portraitModel.droneSystem;
      const list = ds.drones;
      const R = Math.max(1.4, ds.sp * 0.2);
      const innerR = R * 0.58;

      const rotAngle =
        Math.PI * 2 * (smootherstep((loopT - 1.5) / 6.5) + smootherstep((loopT - 19.6) / 6.5));
      const cosA = Math.cos(rotAngle);
      const sinA = Math.sin(rotAngle);

      const holdWeight =
        smootherstep((loopT - 5.2) / 3.1) * (1 - smootherstep((loopT - 19.3) / 3.2));
      const breathScale = 1 + holdWeight * 0.007 * Math.sin((Math.PI * 2 * loopT) / 4.8);
      const breathLift = -holdWeight * 0.003 * ds.portraitHeight;
      const blink = forceEyesOpen ? 0 : getBlinkFactor(absT);

      targetCtx.save();
      targetCtx.globalCompositeOperation = "source-over";

      for (let i = 0; i < list.length; i++) {
        const d = list[i];

        const rx = d.gx * cosA + d.gz * sinA;
        const rz = -d.gx * sinA + d.gz * cosA;
        const ry = d.gy;

        const persp = 1 / (1.6 - rz * 0.5);
        const globeX = ds.globeCenterX + rx * ds.globeRadius * 1.25 * persp;
        const globeY = ds.globeCenterY + ry * ds.globeRadius * 1.25 * persp;
        const globeBright = 0.35 + 0.65 * ((rz + 1) * 0.5);

        let px = d.tx;
        let py = d.ty;
        if (d.category !== "name") {
          px = ds.breathPivotX + (px - ds.breathPivotX) * breathScale;
          py = ds.breathPivotY + (py - ds.breathPivotY) * breathScale + breathLift;

          if (d.hairWeight > 0 && holdWeight > 0.001) {
            const w = d.hairWeight * holdWeight;
            const dxHair =
              w * (3.4 * Math.sin(1.1 * loopT - py * 0.011) + Math.sin(2.3 * loopT + py * 0.03)) +
              w * d.hairSide * 1.1 * Math.sin(0.55 * loopT - py * 0.0055);
            const dyHair = w * 0.6 * Math.sin(1.1 * loopT - py * 0.011 + 1.3);
            px += dxHair;
            py += dyHair;
          }
        }

        let x, y, alpha;
        if (loopT < 1.2) {
          x = d.lx;
          y = d.ly;
          alpha = 0.5 * smootherstep(clamp((loopT - d.delay * 2.5) / 0.5, 0, 1));
        } else if (loopT < 4.0) {
          const q = smootherstep(clamp(((loopT - 1.2) / (4.0 - 1.2) - d.delay) / (1 - d.delay), 0, 1));
          x = lerp(d.lx, globeX, q);
          y = lerp(d.ly, globeY, q);
          alpha = lerp(0.5, globeBright, q);
        } else if (loopT < 4.8) {
          x = globeX;
          y = globeY;
          alpha = globeBright;
        } else if (loopT < 8.3) {
          const q = smootherstep(clamp(((loopT - 4.8) / (8.3 - 4.8) - d.delay) / (1 - d.delay), 0, 1));
          x = lerp(globeX, px, q);
          y = lerp(globeY, py, q);
          alpha = lerp(globeBright, d.baseAlpha, q);
        } else if (loopT < 19.3) {
          x = px;
          y = py;
          alpha = d.baseAlpha;
        } else if (loopT < 22.8) {
          const q = smootherstep(clamp(((loopT - 19.3) / (22.8 - 19.3) - d.delay) / (1 - d.delay), 0, 1));
          x = lerp(px, globeX, q);
          y = lerp(py, globeY, q);
          alpha = lerp(d.baseAlpha, globeBright, q);
        } else if (loopT < 26.2) {
          const q = smootherstep(clamp(((loopT - 22.8) / (26.2 - 22.8) - d.delay) / (1 - d.delay), 0, 1));
          x = lerp(globeX, d.lx, q);
          y = lerp(globeY, d.ly, q);
          alpha = lerp(globeBright, 0.5, q);
        } else {
          x = d.lx;
          y = d.ly;
          alpha = 0.5 * (1 - smootherstep(clamp((loopT - 26.0) / 1.0, 0, 1)));
        }

        let r = d.rgb[0];
        let g = d.rgb[1];
        let b = d.rgb[2];

        if (d.hiddenEyelid) {
          if (blink <= 0.01) continue;
          alpha *= blink * holdWeight;
        } else if (d.isEye && blink > 0.01) {
          const bMix = blink * holdWeight;
          r = Math.round(lerp(r, ds.eyelidRGB[0], bMix));
          g = Math.round(lerp(g, ds.eyelidRGB[1], bMix));
          b = Math.round(lerp(b, ds.eyelidRGB[2], bMix));
        }

        if (alpha <= 0.01) continue;

        const cr = Math.round(lerp(r, 255, 0.70));
        const cg = Math.round(lerp(g, 255, 0.70));
        const cb = Math.round(lerp(b, 255, 0.70));

        targetCtx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        targetCtx.beginPath();
        targetCtx.arc(x, y, R, 0, Math.PI * 2);
        targetCtx.fill();

        targetCtx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${alpha.toFixed(3)})`;
        targetCtx.beginPath();
        targetCtx.arc(x, y, innerR, 0, Math.PI * 2);
        targetCtx.fill();
      }

      targetCtx.restore();
    }

    targetCtx.drawImage(skylineCanvas, 0, 0, W, H);
  }

  function rebuildAll(resetShow) {
    W = window.innerWidth;
    H = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.max(1, Math.round(W * dpr));
    canvas.height = Math.max(1, Math.round(H * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    buildSkyline();

    if (loadedImage) {
      if (!portraitModel) {
        portraitModel = processPhoto(loadedImage);
      }
      portraitModel.droneSystem = buildPortraitDrones(portraitModel, userName);
      welcomeEl.classList.add("hidden");
    } else {
      portraitModel = null;
      welcomeEl.classList.remove("hidden");
    }

    if (resetShow) {
      showTime = 0;
      totalTime = 0;
      fireworks.clear();
    }
  }

  function loadPhotoFromSrc(src, resetShow) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = function () {
      loadedImage = img;
      portraitModel = null;
      rebuildAll(resetShow);
    };
    img.onerror = function () {
      loadedImage = null;
      portraitModel = null;
      rebuildAll(false);
    };
    img.src = src;
  }

  function loadPhotoFromFile(file) {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
      if (ev.target && typeof ev.target.result === "string") {
        if (!loadedImage && welcomeNameInput.value.trim().length > 0) {
          userName = welcomeNameInput.value.trim().slice(0, 24);
          localStorage.setItem("drone_show_name", userName);
        }
        loadPhotoFromSrc(ev.target.result, true);
      }
    };
    reader.readAsDataURL(file);
  }

  function saveSnapshot() {
    if (!portraitModel) return;

    const backupRockets = fireworks.rockets.slice();
    const backupSparks = fireworks.sparks.slice();
    const backupFlashes = fireworks.flashes.slice();
    const backupTimer = fireworks.nextLaunchTimer;

    fireworks.clear();
    const L = portraitModel.layout;
    const cx = L.portraitLeft + L.portraitWidth * 0.5;
    const cy = L.portraitTop + L.portraitHeight * 0.5;
    const rx = Math.min(W * 0.44, L.portraitWidth * 0.65 + Math.min(W, H) * 0.14);
    const ry = Math.min(H * 0.42, L.portraitHeight * 0.55 + Math.min(W, H) * 0.12);
    const horizon = H * 0.965;

    for (let i = 0; i < 6; i++) {
      const ang = -Math.PI * 0.85 + (i / 5) * Math.PI * 0.70 + (i % 2 === 0 ? -0.15 : 0.15);
      const bx = clamp(cx + Math.cos(ang) * rx, W * 0.06, W * 0.94);
      const by = clamp(cy + Math.sin(ang) * ry, horizon * 0.10, horizon * 0.78);
      fireworks.spawnBurst(bx, by, true);
    }

    const stepDt = 0.05;
    for (let s = 0; s < 11; s++) {
      const gravity = H * 0.09;
      for (let i = fireworks.sparks.length - 1; i >= 0; i--) {
        const spk = fireworks.sparks[i];
        spk.life += stepDt;
        const damp = Math.exp(-spk.drag * stepDt);
        spk.vx *= damp;
        spk.vy = spk.vy * damp + gravity * stepDt;
        spk.x += spk.vx * stepDt;
        spk.y += spk.vy * stepDt;
      }
      for (let i = fireworks.flashes.length - 1; i >= 0; i--) {
        fireworks.flashes[i].life += stepDt;
      }
    }

    const snapCanvas = document.createElement("canvas");
    snapCanvas.width = canvas.width;
    snapCanvas.height = canvas.height;
    const snapCtx = snapCanvas.getContext("2d", { alpha: false });
    snapCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    renderFrame(snapCtx, 14.0, 14.0, true);

    fireworks.rockets = backupRockets;
    fireworks.sparks = backupSparks;
    fireworks.flashes = backupFlashes;
    fireworks.nextLaunchTimer = backupTimer;

    const safeName = (userName || "portrait")
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "") || "portrait";

    snapCanvas.toBlob(function (blob) {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${safeName}-drone-show.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    }, "image/png");
  }

  function revealControls() {
    controlsEl.classList.remove("faded");
    if (hideControlsTimer) clearTimeout(hideControlsTimer);
    hideControlsTimer = setTimeout(() => {
      controlsEl.classList.add("faded");
    }, 2800);
  }

  window.addEventListener("mousemove", revealControls, { passive: true });
  window.addEventListener("pointerdown", () => {
    revealControls();
    sound.resumeOnGesture();
  }, { passive: true });

  canvas.addEventListener("click", () => {
    sound.resumeOnGesture();
    if (loadedImage) {
      showTime = 4.8;
    }
  });

  btnPhoto.addEventListener("click", (e) => {
    e.stopPropagation();
    fileInput.value = "";
    fileInput.click();
  });

  welcomeChooseBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    fileInput.value = "";
    fileInput.click();
  });

  welcomeNameInput.value = userName;
  welcomeNameInput.addEventListener("input", () => {
    userName = welcomeNameInput.value.trim().slice(0, 24);
    localStorage.setItem("drone_show_name", userName);
  });

  fileInput.addEventListener("change", (e) => {
    if (e.target.files && e.target.files[0]) {
      loadPhotoFromFile(e.target.files[0]);
    }
  });

  btnName.addEventListener("click", (e) => {
    e.stopPropagation();
    const entered = window.prompt("Name to write in drones (leave empty for none):", userName);
    if (entered !== null) {
      userName = entered.trim().slice(0, 24);
      localStorage.setItem("drone_show_name", userName);
      welcomeNameInput.value = userName;
      if (portraitModel) {
        portraitModel.droneSystem = buildPortraitDrones(portraitModel, userName);
      }
    }
  });

  btnReplay.addEventListener("click", (e) => {
    e.stopPropagation();
    showTime = 0;
    totalTime = 0;
    fireworks.clear();
  });

  btnSave.addEventListener("click", (e) => {
    e.stopPropagation();
    saveSnapshot();
  });

  btnSound.addEventListener("click", (e) => {
    e.stopPropagation();
    sound.toggle();
  });

  window.addEventListener("keydown", (e) => {
    if (document.activeElement === welcomeNameInput) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const key = e.key.toLowerCase();
    revealControls();
    if (key === "u") {
      e.preventDefault();
      fileInput.value = "";
      fileInput.click();
    } else if (key === "n") {
      e.preventDefault();
      btnName.click();
    } else if (key === "r") {
      e.preventDefault();
      btnReplay.click();
    } else if (key === "s") {
      e.preventDefault();
      saveSnapshot();
    } else if (key === "m") {
      e.preventDefault();
      sound.toggle();
    }
  });

  let dragCounter = 0;
  window.addEventListener("dragenter", (e) => {
    e.preventDefault();
    dragCounter++;
    dropOverlay.classList.remove("hidden");
  });
  window.addEventListener("dragover", (e) => {
    e.preventDefault();
  });
  window.addEventListener("dragleave", (e) => {
    e.preventDefault();
    dragCounter = Math.max(0, dragCounter - 1);
    if (dragCounter === 0) {
      dropOverlay.classList.add("hidden");
    }
  });
  window.addEventListener("drop", (e) => {
    e.preventDefault();
    dragCounter = 0;
    dropOverlay.classList.add("hidden");
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
      loadPhotoFromFile(e.dataTransfer.files[0]);
    }
  });

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      rebuildAll(false);
    }, 80);
  });

  function tick(now) {
    const rawDt = (now - lastFrameTime) / 1000;
    lastFrameTime = now;
    const dt = Math.min(rawDt, 0.05);

    totalTime += dt;
    showTime = (showTime + dt) % LOOP_DURATION;

    fireworks.update(dt, showTime);
    renderFrame(ctx, showTime, totalTime, false);

    requestAnimationFrame(tick);
  }

  rebuildAll(true);
  revealControls();

  const initialPhoto = urlParams.get("photo") || (typeof window.PHOTO_SRC === "string" && window.PHOTO_SRC.length > 0 ? window.PHOTO_SRC : null);
  if (initialPhoto) {
    loadPhotoFromSrc(initialPhoto, true);
  }

  requestAnimationFrame((now) => {
    lastFrameTime = now;
    requestAnimationFrame(tick);
  });
})();
