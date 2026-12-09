/* The Daily Claus: Fact-Check — game.js
 * Phaser 3.80 (CDN), vanilla JS, no build step.
 * Milestone 1: CONFIG, asset fallbacks, BootScene, TitleScene.
 */

// ════════════════════════════════════════════════════════════════════
// CONFIG — every magic number lives here
// ════════════════════════════════════════════════════════════════════
const CONFIG = {
  WIDTH: 1280,
  HEIGHT: 720,

  COLORS: {
    wood: 0x5c3a21,
    woodDark: 0x3a2414,
    parchment: 0xf6efe0,
    ink: 0x2b1a0e,
    red: 0xc92a2a,
    blue: 0x1c7ed6,
    green: 0x2f9e44,
    gold: 0xf59f00,
    night: 0x0f1a33,
    black: 0x000000,
    white: 0xffffff
  },
  CSS: {
    wood: '#5C3A21',
    parchment: '#F6EFE0',
    ink: '#2B1A0E',
    inkSoft: '#6B4F3A',
    red: '#C92A2A',
    blue: '#1C7ED6',
    green: '#2F9E44',
    gold: '#F59F00',
    white: '#FFFFFF',
    snow: '#E8F1FF',
    alert: '#FF6B6B'
  },

  FONTS: {
    HEADLINE: '"Merriweather", Georgia, "Times New Roman", serif',
    UI: '"Inter", "Helvetica Neue", Arial, sans-serif',
    PRELOAD: ['900 64px "Merriweather"', '700 32px "Merriweather"', '400 16px "Inter"', '600 16px "Inter"', '800 16px "Inter"'],
    LOAD_TIMEOUT_MS: 2500,
    TEXT_RESOLUTION: Math.min(2, window.devicePixelRatio || 1)
  },

  // Zones from docs/spec.md §1 — { x, y, w, h } (top-left origin)
  LAYOUT: {
    ticker: { x: 0, y: 0, w: 1280, h: 72 },
    booth: { x: 24, y: 92, w: 340, h: 460 },
    desk: { x: 388, y: 92, w: 504, h: 460 },
    rulebook: { x: 916, y: 92, w: 340, h: 460 },
    dock: { x: 388, y: 572, w: 504, h: 128 }
  },

  TITLE: {
    masthead: { x: 640, y: 128, w: 780, h: 196 },
    panel: { x: 640, y: 622, w: 780, h: 168 },
    startButton: { x: 640, y: 588, w: 300, h: 64 },
    fadeMs: 250
  },

  // Newsroom element positions. Booth/card positions are relative to their containers.
  NEWSROOM: {
    ticker: {
      mastheadX: 24,
      labelY: 22,
      valueY: 48,
      statX: { time: 350, score: 530, streak: 700, wave: 850 },
      strikeX: 985,
      strikeGap: 52,
      strikeSize: 44,
      muteX: 1228,
      lowTimeSeconds: 10
    },
    booth: {
      panelAlpha: 0.78,
      bubble: { x: 194, y: 148, w: 316, h: 104, tail: 16, pad: 14 },
      portrait: { x: 194, y: 312, size: 200 },
      nameY: 426,
      roleY: 450,
      badge: { x: 194, y: 505, w: 250, h: 88 }
    },
    card: {
      headerY: -132,
      datelineY: -114,
      ruleY: -98,
      headlineY: -88,
      textWidth: 372,
      gap: 12,
      stamp: { y: 112, scale: 0.78, angle: -9 }
    },
    rulebook: {
      tabY: 140,
      tabW: 98,
      tabH: 40,
      tabGap: 6,
      titleY: 198,
      rulesY: 232,
      rulesX: 946,
      rulesWidth: 284,
      ruleGap: 14,
      hintY: 494
    },
    dock: {
      buttonW: 236,
      buttonH: 100,
      inset: 4
    },
    banner: { x: 640, y: 516, w: 500 },
    waveBanner: { y: 330, h: 170 },
    alpha: { lockedTab: 0.45, usedStrike: 0.18, waveOverlay: 0.6 }
  },

  GAMEOVER: {
    panel: { x: 640, y: 360, w: 840, h: 650 },
    buttonsY: 633,
    hintY: 671,
    buttonW: 210,
    buttonH: 48,
    buttonGap: 120
  },

  AUDIO: {
    masterGain: 0.8,
    stamp: { from: 120, to: 40, dur: 0.1, gain: 0.7, noiseDur: 0.05, noiseGain: 0.25, noiseFreq: 1400 },
    correct: { low: 523, high: 784, dur: 0.15, gain: 0.25 },
    wrong: { from: 150, to: 110, dur: 0.22, gain: 0.16 },
    tab: { freq: 800, dur: 0.03, gain: 0.35 },
    alert: { high: 880, low: 660, dur: 0.1, gain: 0.08 }
  },

  // Screensaver after inactivity. Override for testing with ?idle=<seconds> in the URL.
  IDLE: {
    timeoutMs: 10 * 60 * 1000,
    checkMs: 1000,
    wakeGraceMs: 800, // ignore input right after the screensaver appears (stray pointermove)
    fadeMs: 600,
    videos: ['assets/videos/it_architect-chill.mp4'],
    greeting: { y: 330, size: 96, subY: 430, subSize: 28, glowMs: 1800, band: { y: 375, h: 230, alpha: 0.45 } },
    // "Press any key to play" toast, repeated while the screensaver runs
    toast: { firstDelayMs: 3000, intervalMs: 20000, visibleMs: 5000 }
  },

  SNOW: {
    texture: 'fx_snow',
    lifespan: 14000,
    speedMin: 30,
    speedMax: 70,
    drift: 14,
    scaleMin: 0.25,
    scaleMax: 0.9,
    alphaMin: 0.45,
    alphaMax: 0.95,
    frequency: 90,
    prewarmMs: 9000,
    newsroomArea: { x: 515, y: 72, w: 590, h: 293 },
    newsroomFrequency: 260
  },

  // Tween timings (docs/architecture.md §3)
  JUICE: {
    characterEnter: { fromX: -200, ms: 300, ease: 'Back.easeOut' },
    bubbleDelayMs: 140,
    bubbleMs: 200,
    cardEnter: { fromY: -100, angle: -2, ms: 320, ease: 'Back.easeOut' },
    stampSlam: { fromScale: 2.5, ms: 120, ease: 'Cubic.easeIn' },
    shake: { ms: 180, intensity: 0.008 },
    redFlash: { alpha: 0.28, ms: 260 },
    bannerPop: { fromScale: 0.85, ms: 180 },
    scorePunch: { scale: 1.3, ms: 140 },
    floatText: { rise: 60, ms: 700 },
    timePulse: { scale: 1.25, ms: 300 },
    waveSlideMs: 320,
    tabPulse: { ms: 260, repeat: 4, newTagHoldMs: 1500, newTagFadeMs: 400 },
    strikePop: { scale: 1.6, ms: 220 },
    startPulse: { scale: 1.06, ms: 650 },
    mastheadDrop: { fromY: -260, ms: 650, ease: 'Back.easeOut' },
    sleigh: { y: 96, amplitude: 18, ms: 14000, delayMs: 3000, scale: 0.6, offscreen: 200 },
    frontPage: { fromScale: 0.15, fromAngle: -540, toAngle: -1, ms: 750, ease: 'Back.easeOut', controlsFadeMs: 250 }
  },

  TIMING: {
    shiftSeconds: 90,
    correctPauseMs: 450,
    wrongPauseMs: 1200,
    fastScoopMs: 4000,
    waveAlertMs: 2600,
    endFadeMs: 300
  },

  SCORING: {
    basePoints: 100,
    fastScoopBonus: 25,
    streakStep: 3,
    maxMultiplier: 4,
    maxStrikes: 3
  },

  STORAGE: {
    highScore: 'dailyClaus.highScore',
    muted: 'dailyClaus.muted'
  },

  IMAGE_PATH: 'assets/images/',

  // Every texture key the game uses. w/h = placeholder size if the file is missing.
  ASSETS: [
    { key: 'bg_title', w: 1280, h: 720, kind: 'bg', label: 'TITLE BACKGROUND' },
    { key: 'bg_desk', w: 1280, h: 720, kind: 'bg', label: 'NEWSROOM DESK' },
    { key: 'char_santa', w: 400, h: 400, kind: 'char', label: 'SANTA' },
    { key: 'char_mrs_claus', w: 400, h: 400, kind: 'char', label: 'MRS. CLAUS' },
    { key: 'char_press_elf', w: 400, h: 400, kind: 'char', label: 'PRESS ELF', tint: '#1C7ED6' },
    { key: 'char_toy_elf', w: 400, h: 400, kind: 'char', label: 'TOY ELF', tint: '#2F9E44' },
    { key: 'char_rudolph', w: 400, h: 400, kind: 'char', label: 'RUDOLPH' },
    { key: 'char_grinch_disguise', w: 400, h: 400, kind: 'char', label: 'GRINCH?', tint: '#2F9E44' },
    { key: 'char_it_architect', w: 400, h: 400, kind: 'char', label: 'TDD ARCHITECT', tint: '#2F9E44' },
    { key: 'stamp_publish', w: 256, h: 128, kind: 'stamp', label: 'PUBLISHED', tint: '#2F9E44' },
    { key: 'stamp_spike', w: 256, h: 128, kind: 'stamp', label: 'FAKE NEWS', tint: '#C92A2A' },
    { key: 'ui_story_card', w: 504, h: 460, kind: 'ui', label: 'STORY CARD' },
    { key: 'ui_rulebook', w: 340, h: 460, kind: 'ui', label: 'RULEBOOK' },
    { key: 'ui_press_badge', w: 280, h: 99, kind: 'ui', label: 'PRESS ID' },
    { key: 'ui_strike_candycane', w: 64, h: 64, kind: 'icon', label: 'CANE', tint: '#C92A2A' },
    { key: 'silhouette_sleigh', w: 256, h: 128, kind: 'icon', label: 'SLEIGH', tint: '#0F1A33' }
  ]
};

// ════════════════════════════════════════════════════════════════════
// Helpers
// ════════════════════════════════════════════════════════════════════
const Storage = {
  get(key, fallback) {
    try {
      const v = window.localStorage.getItem(key);
      return v === null ? fallback : v;
    } catch (e) {
      return fallback;
    }
  },
  set(key, value) {
    try {
      window.localStorage.setItem(key, String(value));
    } catch (e) {
      /* storage unavailable (private mode) — ignore */
    }
  },
  getHighScore() {
    const n = parseInt(this.get(CONFIG.STORAGE.highScore, '0'), 10);
    return Number.isFinite(n) ? n : 0;
  }
};

/** Shorthand for a Phaser text style. */
function textStyle(size, overrides) {
  return Object.assign(
    {
      fontFamily: CONFIG.FONTS.UI,
      fontSize: `${size}px`,
      color: CONFIG.CSS.ink,
      resolution: CONFIG.FONTS.TEXT_RESOLUTION
    },
    overrides || {}
  );
}

/**
 * Asset fallback system (AGENTS.md constraint #3).
 * `ensure` checks `textures.exists(key)`; if the PNG failed to load it draws a
 * labeled placeholder onto a canvas texture under the SAME key, so all scene
 * code can use `this.add.image(x, y, key)` without caring whether art exists.
 */
const Assets = {
  missing: [],

  def(key) {
    return CONFIG.ASSETS.find((a) => a.key === key) || { key, w: 128, h: 128, kind: 'ui', label: key.toUpperCase() };
  },

  ensure(scene, key) {
    if (scene.textures.exists(key)) return key;
    const d = this.def(key);
    const tex = scene.textures.createCanvas(key, d.w, d.h);
    const ctx = tex.getContext();
    this.drawPlaceholder(ctx, d);
    tex.refresh();
    return key;
  },

  drawPlaceholder(ctx, d) {
    const { w, h } = d;
    const accent = d.tint || CONFIG.CSS.wood;

    if (d.kind === 'bg') {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#0F1A33');
      g.addColorStop(0.5, '#3A2414');
      g.addColorStop(1, CONFIG.CSS.wood);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    } else if (d.kind === 'stamp' || d.kind === 'icon') {
      ctx.clearRect(0, 0, w, h);
    } else {
      ctx.fillStyle = CONFIG.CSS.parchment;
      ctx.fillRect(0, 0, w, h);
    }

    // Character silhouette (head + shoulders)
    if (d.kind === 'char') {
      ctx.fillStyle = accent;
      ctx.globalAlpha = 0.35;
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.4, w * 0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(w / 2, h * 0.95, w * 0.34, h * 0.28, 0, Math.PI, 0);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Border (double rule for stamps, dashed for everything else)
    const lw = Math.max(2, Math.round(Math.min(w, h) * 0.03));
    ctx.lineWidth = lw;
    ctx.strokeStyle = d.kind === 'bg' ? 'rgba(246,239,224,0.35)' : accent;
    if (d.kind === 'stamp') {
      ctx.strokeRect(lw, lw, w - lw * 2, h - lw * 2);
      ctx.strokeRect(lw * 3, lw * 3, w - lw * 6, h - lw * 6);
    } else {
      ctx.setLineDash([lw * 3, lw * 2]);
      ctx.strokeRect(lw / 2, lw / 2, w - lw, h - lw);
      ctx.setLineDash([]);
    }

    // Label
    const fontSize = Math.max(10, Math.min(Math.floor(h * 0.16), Math.floor((w * 1.1) / Math.max(4, d.label.length))));
    ctx.font = `800 ${fontSize}px Inter, Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = d.kind === 'bg' ? 'rgba(246,239,224,0.5)' : accent;
    ctx.fillText(d.label, w / 2, d.kind === 'char' ? h * 0.72 : h / 2);
    if (d.kind !== 'icon' && d.kind !== 'stamp' && h >= 90) {
      ctx.font = `400 ${Math.max(9, Math.floor(fontSize * 0.4))}px Inter, Arial, sans-serif`;
      ctx.fillText(`missing: ${d.key}.png`, w / 2, (d.kind === 'char' ? h * 0.72 : h / 2) + fontSize * 0.85);
    }
  }
};

/**
 * Reusable button: rounded Graphics + label + interactive Zone.
 * Mouse: hover highlight + click. Keyboard bindings are wired by each scene.
 */
function createButton(scene, cfg) {
  const { x, y, w, h, label, fill, onClick } = cfg;
  const radius = cfg.radius || 14;
  const container = scene.add.container(x, y);

  const g = scene.add.graphics();
  const draw = (hover) => {
    g.clear();
    g.fillStyle(CONFIG.COLORS.black, 0.35);
    g.fillRoundedRect(-w / 2 + 3, -h / 2 + 5, w, h, radius);
    g.fillStyle(fill, 1);
    g.fillRoundedRect(-w / 2, -h / 2, w, h, radius);
    g.lineStyle(4, hover ? CONFIG.COLORS.white : CONFIG.COLORS.gold, 1);
    g.strokeRoundedRect(-w / 2, -h / 2, w, h, radius);
  };
  draw(false);

  const labelY = cfg.sublabel ? -12 : 0;
  const text = scene.add
    .text(0, labelY, label, textStyle(cfg.fontSize || 26, { fontStyle: '800', color: CONFIG.CSS.white }))
    .setOrigin(0.5);
  container.add([g, text]);

  if (cfg.sublabel) {
    const sub = scene.add
      .text(0, 24, cfg.sublabel, textStyle(14, { fontStyle: '600', color: CONFIG.CSS.parchment }))
      .setOrigin(0.5)
      .setAlpha(0.85);
    container.add(sub);
  }

  // Visual "pressed" feedback, used when the button is triggered from the keyboard.
  container.flash = () => {
    draw(true);
    scene.time.delayedCall(120, () => draw(false));
  };

  const zone = scene.add.zone(x, y, w, h).setInteractive({ useHandCursor: true });
  zone.on('pointerover', () => {
    draw(true);
    container.setScale(1.04);
  });
  zone.on('pointerout', () => {
    draw(false);
    container.setScale(1);
  });
  zone.on('pointerdown', () => onClick && onClick());

  container.zone = zone;
  return container;
}

/** Falling snow inside `area` ({x,y,w,h}); particles die when they leave it. */
function addSnow(scene, area, frequency) {
  const S = CONFIG.SNOW;
  const emitter = scene.add.particles(0, 0, S.texture, {
    x: { min: area.x, max: area.x + area.w },
    y: area.y - 6,
    lifespan: S.lifespan,
    speedY: { min: S.speedMin, max: S.speedMax },
    speedX: { min: -S.drift, max: S.drift },
    scale: { min: S.scaleMin, max: S.scaleMax },
    alpha: { min: S.alphaMin, max: S.alphaMax },
    frequency: frequency || S.frequency,
    quantity: 1,
    deathZone: { type: 'onLeave', source: new Phaser.Geom.Rectangle(area.x - 20, area.y - 10, area.w + 40, area.h + 10) }
  });
  if (emitter.fastForward) emitter.fastForward(S.prewarmMs);
  return emitter;
}

/** Sanity-check stories.js; logs warnings (never throws) so content bugs surface early. */
function validateGameData(data) {
  const problems = [];
  if (!data || !Array.isArray(data.stories) || !Array.isArray(data.rulebookTabs)) {
    return ['window.GAME_DATA is missing or malformed (expected { rulebookTabs: [], stories: [] }).'];
  }
  const required = ['id', 'wave', 'characterName', 'characterRole', 'portraitKey', 'idBadgeText', 'speech', 'headline', 'byline', 'claim', 'isTrue', 'failReason'];
  const ids = new Set();
  const assetKeys = new Set(CONFIG.ASSETS.map((a) => a.key));
  data.stories.forEach((s, i) => {
    required.forEach((f) => {
      if (s[f] === undefined || s[f] === '') problems.push(`Story #${i} (${s.id || '?'}) missing "${f}".`);
    });
    if (ids.has(s.id)) problems.push(`Duplicate story id "${s.id}".`);
    ids.add(s.id);
    if (![1, 2, 3].includes(s.wave)) problems.push(`Story "${s.id}" has invalid wave ${s.wave}.`);
    if (!assetKeys.has(s.portraitKey)) problems.push(`Story "${s.id}" uses unknown portraitKey "${s.portraitKey}".`);
  });
  if (data.rulebookTabs.length !== 3) problems.push(`Expected 3 rulebook tabs, found ${data.rulebookTabs.length}.`);
  return problems;
}

// ════════════════════════════════════════════════════════════════════
// SoundFX — procedural Web Audio synth (no audio files, ADR-003)
// ════════════════════════════════════════════════════════════════════
class SoundFX {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.noiseBuffer = null;
    this.muted = Storage.get(CONFIG.STORAGE.muted, 'false') === 'true';
  }

  /** Must be called from a user gesture (click / keydown) to satisfy autoplay policy. */
  unlock() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!this.ctx) {
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = CONFIG.AUDIO.masterGain;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  setMuted(m) {
    this.muted = m;
    Storage.set(CONFIG.STORAGE.muted, m);
  }

  toggleMute() {
    this.setMuted(!this.muted);
    if (!this.muted) this.playTab();
    return this.muted;
  }

  ready() {
    if (this.muted || !this.ctx) return false;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return true;
  }

  envelope(gainNode, t, peak, dur) {
    gainNode.gain.setValueAtTime(0.0001, t);
    gainNode.gain.exponentialRampToValueAtTime(peak, t + 0.005);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  }

  tone({ type = 'sine', from, to = from, dur, gain, delay = 0 }) {
    const t = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t);
    if (to !== from) osc.frequency.exponentialRampToValueAtTime(to, t + dur);
    this.envelope(g, t, gain, dur);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  noise({ dur, gain, filterType, freq, delay = 0 }) {
    if (!this.noiseBuffer) {
      const len = Math.floor(this.ctx.sampleRate * 0.5);
      this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }
    const t = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.value = freq;
    const g = this.ctx.createGain();
    this.envelope(g, t, gain, dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.master);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  /** Low thud: 120Hz → 40Hz triangle + a short filtered noise "slap". */
  playStamp() {
    if (!this.ready()) return;
    const a = CONFIG.AUDIO.stamp;
    this.tone({ type: 'triangle', from: a.from, to: a.to, dur: a.dur, gain: a.gain });
    this.noise({ dur: a.noiseDur, gain: a.noiseGain, filterType: 'lowpass', freq: a.noiseFreq });
  }

  /** Bright two-tone chime: 523Hz then 784Hz. */
  playCorrect() {
    if (!this.ready()) return;
    const a = CONFIG.AUDIO.correct;
    const half = a.dur / 2;
    this.tone({ from: a.low, dur: half, gain: a.gain });
    this.tone({ from: a.high, dur: half * 1.6, gain: a.gain, delay: half });
  }

  /** Sawtooth buzzer: 150Hz → 110Hz. */
  playWrong() {
    if (!this.ready()) return;
    const a = CONFIG.AUDIO.wrong;
    this.tone({ type: 'sawtooth', from: a.from, to: a.to, dur: a.dur, gain: a.gain });
  }

  /** Crisp high-passed noise click. */
  playTab() {
    if (!this.ready()) return;
    const a = CONFIG.AUDIO.tab;
    this.noise({ dur: a.dur, gain: a.gain, filterType: 'highpass', freq: a.freq });
  }

  /** "Breaking news" two-beep for wave alerts. */
  playAlert() {
    if (!this.ready()) return;
    const a = CONFIG.AUDIO.alert;
    this.tone({ type: 'square', from: a.high, dur: a.dur, gain: a.gain });
    this.tone({ type: 'square', from: a.low, dur: a.dur * 1.4, gain: a.gain, delay: a.dur * 1.2 });
  }
}

const sfx = new SoundFX();

// ════════════════════════════════════════════════════════════════════
// BootScene — preload every texture, fall back to placeholders
// ════════════════════════════════════════════════════════════════════
class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  preload() {
    this.createLoadingBar();

    this.load.on('loaderror', (file) => {
      Assets.missing.push(file.key);
    });

    CONFIG.ASSETS.forEach((a) => {
      this.load.image(a.key, `${CONFIG.IMAGE_PATH}${a.key}.png`);
    });
  }

  createLoadingBar() {
    const { WIDTH: W, HEIGHT: H } = CONFIG;
    const barW = 420;
    const barH = 18;
    this.add
      .text(W / 2, H / 2 - 40, 'Inking the presses…', textStyle(22, { color: CONFIG.CSS.parchment, fontFamily: CONFIG.FONTS.HEADLINE, fontStyle: '700' }))
      .setOrigin(0.5);
    const frame = this.add.graphics();
    frame.lineStyle(2, CONFIG.COLORS.gold, 1);
    frame.strokeRoundedRect(W / 2 - barW / 2, H / 2, barW, barH, 9);
    const fill = this.add.graphics();
    this.load.on('progress', (p) => {
      fill.clear();
      fill.fillStyle(CONFIG.COLORS.red, 1);
      fill.fillRoundedRect(W / 2 - barW / 2 + 3, H / 2 + 3, Math.max(0, (barW - 6) * p), barH - 6, 6);
    });
  }

  create() {
    CONFIG.ASSETS.forEach((a) => Assets.ensure(this, a.key));
    if (!this.textures.exists(CONFIG.SNOW.texture)) {
      const g = this.make.graphics({ x: 0, y: 0 }, false);
      g.fillStyle(CONFIG.COLORS.white, 1);
      g.fillCircle(4, 4, 4);
      g.generateTexture(CONFIG.SNOW.texture, 8, 8);
      g.destroy();
    }
    if (Assets.missing.length) {
      console.info(`[Daily Claus] Using placeholders for: ${Assets.missing.join(', ')}`);
    }

    const problems = validateGameData(window.GAME_DATA);
    problems.forEach((p) => console.warn(`[Daily Claus] stories.js: ${p}`));
    if (!window.GAME_DATA || !Array.isArray(window.GAME_DATA.stories)) {
      this.showFatal('stories.js failed to load — check the console.');
      return;
    }

    this.scene.start('TitleScene');
  }

  showFatal(msg) {
    this.children.removeAll();
    this.add.text(CONFIG.WIDTH / 2, CONFIG.HEIGHT / 2, msg, textStyle(24, { color: CONFIG.CSS.red })).setOrigin(0.5);
  }
}

// ════════════════════════════════════════════════════════════════════
// TitleScene — masthead, high score, controls, START SHIFT
// ════════════════════════════════════════════════════════════════════
class TitleScene extends Phaser.Scene {
  constructor() {
    super('TitleScene');
  }

  create() {
    this.starting = false;
    const { WIDTH: W, HEIGHT: H } = CONFIG;

    this.add.image(W / 2, H / 2, Assets.ensure(this, 'bg_title')).setDisplaySize(W, H);
    addSnow(this, { x: 0, y: 0, w: W, h: H });
    this.createSleigh();

    this.createMasthead();
    this.createBottomPanel();
    this.bindKeys();

    this.cameras.main.fadeIn(CONFIG.TITLE.fadeMs, 0, 0, 0);
  }

  createMasthead() {
    const m = CONFIG.TITLE.masthead;
    const left = m.x - m.w / 2;
    const top = m.y - m.h / 2;

    const g = this.add.graphics();
    g.fillStyle(CONFIG.COLORS.black, 0.35);
    g.fillRoundedRect(left + 5, top + 8, m.w, m.h, 10);
    g.fillStyle(CONFIG.COLORS.parchment, 1);
    g.fillRoundedRect(left, top, m.w, m.h, 10);
    g.lineStyle(3, CONFIG.COLORS.ink, 1);
    g.strokeRoundedRect(left + 10, top + 10, m.w - 20, m.h - 20, 6);
    // Newspaper double rules
    g.lineStyle(2, CONFIG.COLORS.ink, 1);
    g.lineBetween(left + 36, top + 52, left + m.w - 36, top + 52);
    g.lineBetween(left + 36, top + 140, left + m.w - 36, top + 140);
    g.lineStyle(1, CONFIG.COLORS.ink, 1);
    g.lineBetween(left + 36, top + 56, left + m.w - 36, top + 56);
    g.lineBetween(left + 36, top + 144, left + m.w - 36, top + 144);

    const kicker = this.add
      .text(m.x, top + 34, "★  THE NORTH POLE'S #1 NEWSPAPER  ★  EST. 1823  ★", textStyle(14, { fontStyle: '600', color: CONFIG.CSS.inkSoft }))
      .setOrigin(0.5);

    const title = this.add
      .text(m.x, top + 98, 'The Daily Claus', textStyle(64, { fontFamily: CONFIG.FONTS.HEADLINE, fontStyle: '900', color: CONFIG.CSS.ink }))
      .setOrigin(0.5);

    const edition = this.add
      .text(m.x, top + 166, 'FACT-CHECK  •  CHRISTMAS EVE EDITION  •  11:30 PM', textStyle(16, { fontStyle: '800', color: CONFIG.CSS.red }))
      .setOrigin(0.5);

    const D = CONFIG.JUICE.mastheadDrop;
    const masthead = this.add.container(0, D.fromY, [g, kicker, title, edition]);
    this.tweens.add({ targets: masthead, y: 0, duration: D.ms, ease: D.ease });
  }

  createSleigh() {
    const S = CONFIG.JUICE.sleigh;
    const sleigh = this.add.image(-S.offscreen, S.y, Assets.ensure(this, 'silhouette_sleigh')).setScale(S.scale);
    const fly = () => {
      sleigh.setX(-S.offscreen);
      this.tweens.add({
        targets: sleigh,
        x: CONFIG.WIDTH + S.offscreen,
        duration: S.ms,
        ease: 'Linear',
        onComplete: () => this.time.delayedCall(S.delayMs, fly)
      });
    };
    this.tweens.add({ targets: sleigh, y: S.y + S.amplitude, duration: S.ms / 6, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    fly();
  }

  createBottomPanel() {
    const p = CONFIG.TITLE.panel;
    const b = CONFIG.TITLE.startButton;

    const g = this.add.graphics();
    g.fillStyle(CONFIG.COLORS.woodDark, 0.88);
    g.fillRoundedRect(p.x - p.w / 2, p.y - p.h / 2, p.w, p.h, 16);
    g.lineStyle(2, CONFIG.COLORS.gold, 0.8);
    g.strokeRoundedRect(p.x - p.w / 2, p.y - p.h / 2, p.w, p.h, 16);

    const start = createButton(this, {
      x: b.x,
      y: b.y,
      w: b.w,
      h: b.h,
      label: 'START SHIFT',
      fill: CONFIG.COLORS.red,
      onClick: () => this.startShift()
    });
    const P = CONFIG.JUICE.startPulse;
    this.tweens.add({ targets: start, scale: P.scale, duration: P.ms, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });

    const best = Storage.getHighScore();
    this.add
      .text(p.x, b.y + 56, `BEST CIRCULATION: ${best.toLocaleString()}`, textStyle(18, { fontStyle: '800', color: CONFIG.CSS.gold }))
      .setOrigin(0.5);

    this.add
      .text(
        p.x,
        b.y + 86,
        'PUBLISH  → / D     SPIKE  ← / A     RULEBOOK  1 2 3 / ↑ ↓     MUTE  M     START  Enter / Space',
        textStyle(14, { fontStyle: '600', color: CONFIG.CSS.parchment })
      )
      .setOrigin(0.5);
  }

  bindKeys() {
    const kb = this.input.keyboard;
    kb.addCapture('SPACE,ENTER,UP,DOWN,LEFT,RIGHT');
    kb.on('keydown-ENTER', () => this.startShift());
    kb.on('keydown-SPACE', () => this.startShift());
    kb.on('keydown-M', () => sfx.toggleMute());
  }

  startShift() {
    if (this.starting) return;
    this.starting = true;
    sfx.unlock();
    sfx.playStamp();
    this.cameras.main.fadeOut(CONFIG.TITLE.fadeMs, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('NewsroomScene'));
  }
}

// ════════════════════════════════════════════════════════════════════
// NewsroomScene — core loop
//   state: 'PLAYING' | 'FEEDBACK' | 'WAVE_ALERT' | 'GAMEOVER'
// ════════════════════════════════════════════════════════════════════
class NewsroomScene extends Phaser.Scene {
  constructor() {
    super('NewsroomScene');
  }

  create() {
    this.initState();

    this.buildBackground();
    addSnow(this, CONFIG.SNOW.newsroomArea, CONFIG.SNOW.newsroomFrequency);
    this.buildTicker();
    this.buildBooth();
    this.buildCard();
    this.buildRulebook();
    this.buildDock();
    this.buildBanner();
    this.buildWaveAlert();
    this.buildFlash();
    this.bindKeys();
    this.startTimer();

    this.selectTab(0);
    this.updateTicker();
    this.cameras.main.fadeIn(CONFIG.TITLE.fadeMs, 0, 0, 0);
    this.nextStory();
  }

  // ── State ──────────────────────────────────────────────────────────
  initState() {
    this.tabs = window.GAME_DATA.rulebookTabs;
    this.state = 'PLAYING';
    this.timeLeft = CONFIG.TIMING.shiftSeconds;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.strikes = 0;
    this.decisions = 0;
    this.correctCount = 0;
    this.fastScoops = 0;
    this.mistakes = [];
    this.pendingPulseTab = null;
    this.currentWave = 1;
    this.currentTab = 0;
    this.story = null;
    this.lastStoryId = null;
    this.storyShownAt = 0;
    this.pendingCall = null;
    this.waveAlertCall = null;
    this.afterWaveAlert = null;
    this.deck = this.buildDeck();
  }

  /** Shuffle within each wave, keep waves in order. */
  buildDeck() {
    const stories = window.GAME_DATA.stories;
    const waves = [...new Set(stories.map((s) => s.wave))].sort((a, b) => a - b);
    this.finalWave = waves[waves.length - 1];
    return waves.flatMap((w) => Phaser.Utils.Array.Shuffle(stories.filter((s) => s.wave === w)));
  }

  /** Deck exhausted before time ran out: reshuffle the final wave, avoiding an immediate repeat. */
  refillDeck() {
    const pool = Phaser.Utils.Array.Shuffle(window.GAME_DATA.stories.filter((s) => s.wave === this.finalWave));
    if (pool.length > 1 && pool[0].id === this.lastStoryId) pool.push(pool.shift());
    this.deck = pool;
  }

  get multiplier() {
    const S = CONFIG.SCORING;
    return Math.min(S.maxMultiplier, 1 + Math.floor(this.streak / S.streakStep));
  }

  // ── Build: background & ticker ─────────────────────────────────────
  buildBackground() {
    const { WIDTH: W, HEIGHT: H } = CONFIG;
    this.add.image(W / 2, H / 2, Assets.ensure(this, 'bg_desk')).setDisplaySize(W, H);
  }

  buildTicker() {
    const Z = CONFIG.LAYOUT.ticker;
    const T = CONFIG.NEWSROOM.ticker;
    const midY = Z.y + Z.h / 2;

    const g = this.add.graphics();
    g.fillStyle(CONFIG.COLORS.woodDark, 0.95);
    g.fillRect(Z.x, Z.y, Z.w, Z.h);
    g.lineStyle(3, CONFIG.COLORS.gold, 1);
    g.lineBetween(Z.x, Z.y + Z.h, Z.x + Z.w, Z.y + Z.h);

    this.add
      .text(T.mastheadX, midY, 'The Daily Claus', textStyle(26, { fontFamily: CONFIG.FONTS.HEADLINE, fontStyle: '900', color: CONFIG.CSS.parchment }))
      .setOrigin(0, 0.5);

    const stat = (x, label) => {
      this.add.text(x, T.labelY, label, textStyle(11, { fontStyle: '800', color: CONFIG.CSS.gold })).setOrigin(0.5);
      return this.add.text(x, T.valueY, '', textStyle(26, { fontStyle: '800', color: CONFIG.CSS.parchment })).setOrigin(0.5);
    };
    this.timeText = stat(T.statX.time, 'TIME LEFT');
    this.scoreText = stat(T.statX.score, 'CIRCULATION');
    this.streakText = stat(T.statX.streak, 'STREAK');
    this.waveText = stat(T.statX.wave, 'WAVE');

    this.strikeIcons = [];
    for (let i = 0; i < CONFIG.SCORING.maxStrikes; i++) {
      const icon = this.add
        .image(T.strikeX + i * T.strikeGap, midY, Assets.ensure(this, 'ui_strike_candycane'))
        .setDisplaySize(T.strikeSize, T.strikeSize);
      this.strikeIcons.push(icon);
    }

    this.muteIcon = this.add.graphics();
    const muteZone = this.add.zone(T.muteX, midY, 48, 48).setInteractive({ useHandCursor: true });
    muteZone.on('pointerdown', () => this.toggleMute());
    this.drawMuteIcon();
  }

  drawMuteIcon() {
    const g = this.muteIcon;
    const x = CONFIG.NEWSROOM.ticker.muteX;
    const y = CONFIG.LAYOUT.ticker.y + CONFIG.LAYOUT.ticker.h / 2;
    const C = CONFIG.COLORS;
    g.clear();
    g.fillStyle(C.parchment, 1);
    g.fillRect(x - 16, y - 6, 8, 12);
    g.fillPoints(
      [
        { x: x - 8, y: y - 6 },
        { x: x + 2, y: y - 14 },
        { x: x + 2, y: y + 14 },
        { x: x - 8, y: y + 6 }
      ],
      true
    );
    if (sfx.muted) {
      g.lineStyle(3, C.red, 1);
      g.lineBetween(x + 7, y - 7, x + 19, y + 7);
      g.lineBetween(x + 7, y + 7, x + 19, y - 7);
    } else {
      g.lineStyle(2.5, C.parchment, 1);
      g.beginPath();
      g.arc(x + 3, y, 8, -0.8, 0.8);
      g.strokePath();
      g.beginPath();
      g.arc(x + 3, y, 14, -0.8, 0.8);
      g.strokePath();
    }
  }

  // ── Build: pitch booth ─────────────────────────────────────────────
  buildBooth() {
    const Z = CONFIG.LAYOUT.booth;
    const B = CONFIG.NEWSROOM.booth;
    const C = CONFIG.COLORS;
    const cx = Z.x + Z.w / 2;

    const panel = this.add.graphics();
    panel.fillStyle(C.woodDark, B.panelAlpha);
    panel.fillRoundedRect(Z.x, Z.y, Z.w, Z.h, 14);
    panel.lineStyle(2, C.gold, 0.7);
    panel.strokeRoundedRect(Z.x, Z.y, Z.w, Z.h, 14);

    // Character group (absolute coords inside a 0,0 container so it can be slid in later)
    this.character = this.add.container(0, 0);
    this.portrait = this.add.image(B.portrait.x, B.portrait.y, Assets.ensure(this, 'char_press_elf'));
    this.nameText = this.add
      .text(cx, B.nameY, '', textStyle(20, { fontFamily: CONFIG.FONTS.HEADLINE, fontStyle: '700', color: CONFIG.CSS.parchment }))
      .setOrigin(0.5);
    this.roleText = this.add.text(cx, B.roleY, '', textStyle(13, { fontStyle: '800', color: CONFIG.CSS.gold })).setOrigin(0.5);
    this.badge = this.add.image(B.badge.x, B.badge.y, Assets.ensure(this, 'ui_press_badge')).setDisplaySize(B.badge.w, B.badge.h);
    this.badgeText = this.add
      .text(B.badge.x, B.badge.y + 6, '', textStyle(15, { fontStyle: '800', align: 'center', wordWrap: { width: B.badge.w - 40 } }))
      .setOrigin(0.5);
    this.character.add([this.portrait, this.nameText, this.roleText, this.badge, this.badgeText]);

    // Speech bubble (drawn after the character so its tail overlaps the portrait top)
    const bb = B.bubble;
    const left = bb.x - bb.w / 2;
    const top = bb.y - bb.h / 2;
    const bottom = bb.y + bb.h / 2;
    const bg = this.add.graphics();
    bg.fillStyle(C.white, 1);
    bg.fillRoundedRect(left, top, bb.w, bb.h, 12);
    bg.lineStyle(2, C.ink, 1);
    bg.strokeRoundedRect(left, top, bb.w, bb.h, 12);
    bg.fillTriangle(bb.x - 14, bottom - 1, bb.x + 14, bottom - 1, bb.x, bottom + bb.tail);
    bg.lineBetween(bb.x - 14, bottom, bb.x, bottom + bb.tail);
    bg.lineBetween(bb.x + 14, bottom, bb.x, bottom + bb.tail);
    this.speechText = this.add
      .text(bb.x, bb.y, '', textStyle(15, { fontStyle: '600', align: 'center', lineSpacing: 2, wordWrap: { width: bb.w - bb.pad * 2 } }))
      .setOrigin(0.5);
    this.bubble = this.add.container(0, 0, [bg, this.speechText]);
  }

  // ── Build: story card ──────────────────────────────────────────────
  buildCard() {
    const Z = CONFIG.LAYOUT.desk;
    const C = CONFIG.NEWSROOM.card;
    const S = CONFIG.CSS;

    this.card = this.add.container(Z.x + Z.w / 2, Z.y + Z.h / 2);
    const bg = this.add.image(0, 0, Assets.ensure(this, 'ui_story_card')).setDisplaySize(Z.w, Z.h);
    const header = this.add.text(0, C.headerY, 'DRAFT  •  FOR FACT-CHECK', textStyle(12, { fontStyle: '800', color: S.red })).setOrigin(0.5);
    this.datelineText = this.add.text(0, C.datelineY, '', textStyle(12, { fontStyle: '600', color: S.inkSoft })).setOrigin(0.5);
    this.cardRules = this.add.graphics();
    this.headlineText = this.add
      .text(0, C.headlineY, '', textStyle(24, { fontFamily: CONFIG.FONTS.HEADLINE, fontStyle: '900', align: 'center', lineSpacing: 2, wordWrap: { width: C.textWidth } }))
      .setOrigin(0.5, 0);
    this.bylineText = this.add.text(0, 0, '', textStyle(13, { fontStyle: 'italic', color: S.inkSoft })).setOrigin(0.5, 0);
    this.claimLabel = this.add.text(0, 0, 'KEY CLAIM', textStyle(11, { fontStyle: '800', color: S.red })).setOrigin(0.5, 0);
    this.claimText = this.add
      .text(0, 0, '', textStyle(17, { fontStyle: '600', align: 'center', lineSpacing: 2, wordWrap: { width: C.textWidth } }))
      .setOrigin(0.5, 0);
    this.stamp = this.add
      .image(0, C.stamp.y, Assets.ensure(this, 'stamp_publish'))
      .setScale(C.stamp.scale)
      .setAngle(C.stamp.angle)
      .setVisible(false);

    this.card.add([bg, header, this.datelineText, this.cardRules, this.headlineText, this.bylineText, this.claimLabel, this.claimText, this.stamp]);
  }

  /** Stack byline/claim under a headline of variable height. */
  layoutCard() {
    const C = CONFIG.NEWSROOM.card;
    const half = C.textWidth / 2;
    let y = this.headlineText.y + this.headlineText.height + C.gap;
    this.bylineText.setY(y);
    y += this.bylineText.height + C.gap;

    const g = this.cardRules;
    g.clear();
    g.lineStyle(2, CONFIG.COLORS.ink, 0.85);
    g.lineBetween(-half, C.ruleY, half, C.ruleY);
    g.lineStyle(1, CONFIG.COLORS.ink, 0.5);
    g.lineBetween(-half, y, half, y);

    y += C.gap;
    this.claimLabel.setY(y);
    this.claimText.setY(y + this.claimLabel.height + 4);
  }

  // ── Build: rulebook ────────────────────────────────────────────────
  buildRulebook() {
    const Z = CONFIG.LAYOUT.rulebook;
    const R = CONFIG.NEWSROOM.rulebook;
    const cx = Z.x + Z.w / 2;

    this.add.image(cx, Z.y + Z.h / 2, Assets.ensure(this, 'ui_rulebook')).setDisplaySize(Z.w, Z.h);

    const totalW = this.tabs.length * R.tabW + (this.tabs.length - 1) * R.tabGap;
    const firstX = cx - totalW / 2 + R.tabW / 2;
    this.tabButtons = this.tabs.map((tab, i) => {
      const x = firstX + i * (R.tabW + R.tabGap);
      const g = this.add.graphics();
      const label = this.add.text(x, R.tabY, tab.title, textStyle(13, { fontStyle: '800' })).setOrigin(0.5);
      const zone = this.add.zone(x, R.tabY, R.tabW, R.tabH).setInteractive({ useHandCursor: true });
      zone.on('pointerdown', () => this.selectTab(i));
      const newTag = this.add
        .text(x, R.tabY - R.tabH / 2 - 12, 'NEW!', textStyle(11, { fontStyle: '800', color: CONFIG.CSS.white, backgroundColor: CONFIG.CSS.red, padding: { x: 6, y: 2 } }))
        .setOrigin(0.5)
        .setDepth(5)
        .setVisible(false);
      return { x, g, label, zone, newTag };
    });

    this.tabTitle = this.add
      .text(cx, R.titleY, '', textStyle(20, { fontFamily: CONFIG.FONTS.HEADLINE, fontStyle: '900' }))
      .setOrigin(0.5);
    this.rulesContainer = this.add.container(0, 0);
    this.add
      .text(cx, R.hintY, 'Switch tabs:  1  2  3   or   ↑ ↓', textStyle(12, { fontStyle: '600', color: CONFIG.CSS.inkSoft }))
      .setOrigin(0.5);
  }

  isTabUnlocked(i) {
    return this.tabs[i].unlockWave <= this.currentWave;
  }

  selectTab(i, quiet) {
    if (this.state === 'GAMEOVER') return;
    if (i < 0 || i >= this.tabs.length || !this.isTabUnlocked(i)) return;
    if (i !== this.currentTab && !quiet) sfx.playTab();
    this.currentTab = i;
    this.drawTabs();
    this.renderRules();
  }

  cycleTab(dir) {
    const open = this.tabs.map((_, i) => i).filter((i) => this.isTabUnlocked(i));
    const pos = open.indexOf(this.currentTab);
    this.selectTab(open[(pos + dir + open.length) % open.length]);
  }

  /** Draw the eye to a freshly unlocked tab. */
  pulseTab(i) {
    const P = CONFIG.JUICE.tabPulse;
    const b = this.tabButtons[i];
    if (!b) return;
    this.tweens.killTweensOf([b.label, b.newTag]);
    b.label.setScale(1);
    b.newTag.setVisible(true).setAlpha(1).setScale(1);
    this.tweens.add({
      targets: [b.label, b.newTag],
      scale: 1.18,
      duration: P.ms,
      yoyo: true,
      repeat: P.repeat,
      ease: 'Sine.easeInOut',
      onComplete: () =>
        this.tweens.add({
          targets: b.newTag,
          alpha: 0,
          delay: P.newTagHoldMs,
          duration: P.newTagFadeMs,
          onComplete: () => b.newTag.setVisible(false)
        })
    });
  }

  drawTabs() {
    const R = CONFIG.NEWSROOM.rulebook;
    const C = CONFIG.COLORS;
    this.tabButtons.forEach((b, i) => {
      const tab = this.tabs[i];
      const unlocked = this.isTabUnlocked(i);
      const active = i === this.currentTab;
      const left = b.x - R.tabW / 2;
      const top = R.tabY - R.tabH / 2;

      b.g.clear();
      b.g.fillStyle(active ? C.red : unlocked ? C.wood : C.ink, unlocked ? 1 : CONFIG.NEWSROOM.alpha.lockedTab);
      b.g.fillRoundedRect(left, top, R.tabW, R.tabH, 8);
      if (active) {
        b.g.lineStyle(3, C.gold, 1);
        b.g.strokeRoundedRect(left, top, R.tabW, R.tabH, 8);
      }
      if (!unlocked) {
        // padlock
        const lx = left + 18;
        const ly = R.tabY + 2;
        b.g.fillStyle(C.parchment, 0.9);
        b.g.fillRect(lx - 6, ly - 3, 12, 10);
        b.g.lineStyle(2, C.parchment, 0.9);
        b.g.beginPath();
        b.g.arc(lx, ly - 4, 4, Math.PI, 0);
        b.g.strokePath();
      }
      b.label
        .setText(unlocked ? tab.title : `Wave ${tab.unlockWave}`)
        .setX(unlocked ? b.x : b.x + 10)
        .setColor(CONFIG.CSS.parchment)
        .setAlpha(unlocked ? 1 : 0.75);
      b.zone.input.cursor = unlocked ? 'pointer' : 'default';
    });
  }

  renderRules() {
    const R = CONFIG.NEWSROOM.rulebook;
    const tab = this.tabs[this.currentTab];
    this.tabTitle.setText(tab.title.replace(/^\d+\.\s*/, '').toUpperCase());
    this.rulesContainer.removeAll(true);
    let y = R.rulesY;
    tab.rules.forEach((rule) => {
      const bullet = this.add.text(R.rulesX, y, '•', textStyle(16, { fontStyle: '800', color: CONFIG.CSS.red }));
      const text = this.add.text(R.rulesX + 16, y, rule, textStyle(15, { fontStyle: '600', lineSpacing: 3, wordWrap: { width: R.rulesWidth - 16 } }));
      this.rulesContainer.add([bullet, text]);
      y += text.height + R.ruleGap;
    });
  }

  // ── Build: stamp dock, feedback banner, wave alert ─────────────────
  buildDock() {
    const Z = CONFIG.LAYOUT.dock;
    const D = CONFIG.NEWSROOM.dock;
    const y = Z.y + Z.h / 2;
    this.spikeButton = createButton(this, {
      x: Z.x + D.inset + D.buttonW / 2,
      y,
      w: D.buttonW,
      h: D.buttonH,
      label: 'SPIKE',
      sublabel: '←  or  A',
      fontSize: 32,
      fill: CONFIG.COLORS.red,
      onClick: () => this.decide(false)
    });
    this.publishButton = createButton(this, {
      x: Z.x + Z.w - D.inset - D.buttonW / 2,
      y,
      w: D.buttonW,
      h: D.buttonH,
      label: 'PUBLISH',
      sublabel: '→  or  D',
      fontSize: 32,
      fill: CONFIG.COLORS.green,
      onClick: () => this.decide(true)
    });
  }

  buildBanner() {
    const B = CONFIG.NEWSROOM.banner;
    this.banner = this.add.container(B.x, B.y).setDepth(20).setVisible(false);
    this.bannerBg = this.add.graphics();
    this.bannerTitle = this.add.text(0, 0, '', textStyle(15, { fontStyle: '800', color: CONFIG.CSS.gold })).setOrigin(0.5, 0);
    this.bannerBody = this.add
      .text(0, 0, '', textStyle(16, { fontStyle: '700', color: CONFIG.CSS.white, align: 'center', lineSpacing: 2, wordWrap: { width: B.w - 40 } }))
      .setOrigin(0.5, 0);
    this.banner.add([this.bannerBg, this.bannerTitle, this.bannerBody]);
  }

  showBanner(kind, title, body) {
    const B = CONFIG.NEWSROOM.banner;
    const C = CONFIG.COLORS;
    this.bannerTitle.setText(title);
    this.bannerBody.setText(body || '');
    const pad = 12;
    const h = pad * 2 + this.bannerTitle.height + (body ? this.bannerBody.height + 4 : 0);
    const top = -h / 2;
    this.bannerTitle.setY(top + pad);
    this.bannerBody.setY(top + pad + this.bannerTitle.height + 4);

    const g = this.bannerBg;
    g.clear();
    g.fillStyle(C.black, 0.35);
    g.fillRoundedRect(-B.w / 2 + 4, top + 6, B.w, h, 12);
    g.fillStyle(kind === 'wrong' ? C.red : C.green, 0.97);
    g.fillRoundedRect(-B.w / 2, top, B.w, h, 12);
    g.lineStyle(3, C.gold, 1);
    g.strokeRoundedRect(-B.w / 2, top, B.w, h, 12);
    this.banner.setVisible(true);
    const J = CONFIG.JUICE.bannerPop;
    this.tweens.killTweensOf(this.banner);
    this.banner.setScale(J.fromScale).setAlpha(0);
    this.tweens.add({ targets: this.banner, scale: 1, alpha: 1, duration: J.ms, ease: 'Back.easeOut' });
  }

  buildWaveAlert() {
    const { WIDTH: W, HEIGHT: H } = CONFIG;
    const WB = CONFIG.NEWSROOM.waveBanner;
    const C = CONFIG.COLORS;

    this.waveOverlay = this.add.rectangle(W / 2, H / 2, W, H, C.black, CONFIG.NEWSROOM.alpha.waveOverlay).setInteractive();
    this.waveOverlay.on('pointerdown', () => this.dismissWaveAlert());
    this.waveOverlay.input.enabled = false;

    const g = this.add.graphics();
    g.fillStyle(C.red, 1);
    g.fillRect(0, WB.y - WB.h / 2, W, WB.h);
    g.lineStyle(4, C.gold, 1);
    g.lineBetween(0, WB.y - WB.h / 2 + 8, W, WB.y - WB.h / 2 + 8);
    g.lineBetween(0, WB.y + WB.h / 2 - 8, W, WB.y + WB.h / 2 - 8);

    const kicker = this.add.text(W / 2, WB.y - 54, '★  BREAKING  ★', textStyle(16, { fontStyle: '800', color: CONFIG.CSS.gold })).setOrigin(0.5);
    const title = this.add
      .text(W / 2, WB.y - 12, 'NEW EDITORIAL RULES!', textStyle(42, { fontFamily: CONFIG.FONTS.HEADLINE, fontStyle: '900', color: CONFIG.CSS.white }))
      .setOrigin(0.5);
    this.waveSub = this.add.text(W / 2, WB.y + 40, '', textStyle(18, { fontStyle: '600', color: CONFIG.CSS.parchment })).setOrigin(0.5);
    const hint = this.add
      .text(W / 2, WB.y + WB.h / 2 + 26, 'Click or press Enter to continue', textStyle(15, { fontStyle: '600', color: CONFIG.CSS.parchment }))
      .setOrigin(0.5);

    this.waveBand = this.add.container(0, 0, [g, kicker, title, this.waveSub, hint]);
    this.waveAlert = this.add.container(0, 0, [this.waveOverlay, this.waveBand]).setDepth(30).setVisible(false);
  }

  buildFlash() {
    const { WIDTH: W, HEIGHT: H } = CONFIG;
    this.flashRect = this.add.rectangle(W / 2, H / 2, W, H, CONFIG.COLORS.red, 1).setAlpha(0).setDepth(25);
  }

  // ── Input ──────────────────────────────────────────────────────────
  bindKeys() {
    const kb = this.input.keyboard;
    kb.addCapture('SPACE,ENTER,UP,DOWN,LEFT,RIGHT');
    const on = (key, fn) =>
      kb.on(`keydown-${key}`, (e) => {
        if (!e.repeat) fn();
      });
    on('LEFT', () => this.decide(false));
    on('A', () => this.decide(false));
    on('RIGHT', () => this.decide(true));
    on('D', () => this.decide(true));
    on('ONE', () => this.selectTab(0));
    on('TWO', () => this.selectTab(1));
    on('THREE', () => this.selectTab(2));
    on('UP', () => this.cycleTab(-1));
    on('DOWN', () => this.cycleTab(1));
    on('M', () => this.toggleMute());
    on('ENTER', () => this.dismissWaveAlert());
    on('SPACE', () => this.dismissWaveAlert());
  }

  toggleMute() {
    sfx.toggleMute();
    this.drawMuteIcon();
  }

  // ── Loop ───────────────────────────────────────────────────────────
  startTimer() {
    this.timerEvent = this.time.addEvent({ delay: 1000, loop: true, callback: this.onTick, callbackScope: this });
  }

  onTick() {
    if (this.state === 'GAMEOVER' || this.state === 'WAVE_ALERT') return;
    this.timeLeft = Math.max(0, this.timeLeft - 1);
    this.updateTicker();
    if (this.timeLeft > 0 && this.timeLeft <= CONFIG.NEWSROOM.ticker.lowTimeSeconds) {
      const P = CONFIG.JUICE.timePulse;
      this.tweens.killTweensOf(this.timeText);
      this.timeText.setScale(P.scale);
      this.tweens.add({ targets: this.timeText, scale: 1, duration: P.ms, ease: 'Cubic.easeOut' });
      sfx.playTab();
    }
    if (this.timeLeft === 0) this.endShift();
  }

  nextStory() {
    if (this.state === 'GAMEOVER') return;
    this.banner.setVisible(false);
    if (!this.deck.length) this.refillDeck();
    const story = this.deck.shift();
    if (story.wave > this.currentWave) {
      this.enterWave(story.wave, () => this.showStory(story));
    } else {
      this.showStory(story);
    }
  }

  showStory(s) {
    const B = CONFIG.NEWSROOM.booth;
    this.story = s;
    this.lastStoryId = s.id;

    this.portrait.setTexture(Assets.ensure(this, s.portraitKey)).setDisplaySize(B.portrait.size, B.portrait.size);
    this.nameText.setText(s.characterName);
    this.roleText.setText(s.characterRole.toUpperCase());
    this.badgeText.setText(s.idBadgeText);
    this.speechText.setText(`“${s.speech}”`);

    this.datelineText.setText(s.dateline || '');
    this.headlineText.setText(s.headline);
    this.bylineText.setText(s.byline);
    this.claimText.setText(`“${s.claim}”`);
    this.stamp.setVisible(false);
    this.layoutCard();
    this.playEnterTweens();

    this.state = 'PLAYING';
    // Fast Scoop clock starts when the card lands.
    this.storyShownAt = this.time.now + CONFIG.JUICE.cardEnter.ms;
  }

  playEnterTweens() {
    const J = CONFIG.JUICE;
    const B = CONFIG.NEWSROOM.booth;
    const Z = CONFIG.LAYOUT.desk;
    this.tweens.killTweensOf([this.character, this.bubble, this.card, this.stamp]);

    this.character.setX(J.characterEnter.fromX - B.portrait.x);
    this.tweens.add({ targets: this.character, x: 0, duration: J.characterEnter.ms, ease: J.characterEnter.ease });

    this.bubble.setAlpha(0).setY(12);
    this.tweens.add({ targets: this.bubble, alpha: 1, y: 0, delay: J.bubbleDelayMs, duration: J.bubbleMs, ease: 'Cubic.easeOut' });

    this.card.setY(J.cardEnter.fromY).setAngle(J.cardEnter.angle);
    this.tweens.add({ targets: this.card, y: Z.y + Z.h / 2, angle: 0, duration: J.cardEnter.ms, ease: J.cardEnter.ease });
  }

  slamStamp(publish) {
    const J = CONFIG.JUICE.stampSlam;
    const base = CONFIG.NEWSROOM.card.stamp.scale;
    this.tweens.killTweensOf(this.stamp);
    this.stamp
      .setTexture(Assets.ensure(this, publish ? 'stamp_publish' : 'stamp_spike'))
      .setVisible(true)
      .setScale(base * J.fromScale)
      .setAlpha(0);
    this.tweens.add({ targets: this.stamp, scale: base, alpha: 1, duration: J.ms, ease: J.ease, onComplete: () => sfx.playStamp() });
  }

  decide(publish) {
    if (this.state !== 'PLAYING' || !this.story) return;
    (publish ? this.publishButton : this.spikeButton).flash();

    const elapsed = this.time.now - this.storyShownAt;
    const correct = publish === this.story.isTrue;
    this.decisions++;
    this.state = 'FEEDBACK';
    this.slamStamp(publish);

    if (correct) this.onCorrect(elapsed);
    else this.onWrong(this.story);
    this.updateTicker();
  }

  onCorrect(elapsedMs) {
    const S = CONFIG.SCORING;
    const mult = this.multiplier;
    const fast = elapsedMs < CONFIG.TIMING.fastScoopMs;
    const points = S.basePoints * mult + (fast ? S.fastScoopBonus : 0);

    this.score += points;
    this.streak++;
    this.bestStreak = Math.max(this.bestStreak, this.streak);
    this.correctCount++;
    if (fast) this.fastScoops++;

    const detail = [mult > 1 ? `x${mult} streak` : null, fast ? `Fast Scoop +${S.fastScoopBonus}` : null].filter(Boolean).join('   •   ');
    this.showBanner('correct', `CORRECT!  +${points}`, detail);
    this.time.delayedCall(CONFIG.JUICE.stampSlam.ms, () => sfx.playCorrect());
    this.punchScore();
    this.floatText(`+${points}`);
    this.schedule(CONFIG.TIMING.correctPauseMs, () => this.nextStory());
  }

  punchScore() {
    const P = CONFIG.JUICE.scorePunch;
    this.tweens.killTweensOf(this.scoreText);
    this.scoreText.setScale(P.scale);
    this.tweens.add({ targets: this.scoreText, scale: 1, duration: P.ms, ease: 'Cubic.easeOut' });
  }

  floatText(str) {
    const F = CONFIG.JUICE.floatText;
    const Z = CONFIG.LAYOUT.desk;
    const t = this.add
      .text(Z.x + Z.w / 2, Z.y + 70, str, textStyle(34, { fontStyle: '800', color: CONFIG.CSS.gold, stroke: CONFIG.CSS.ink, strokeThickness: 5 }))
      .setOrigin(0.5)
      .setDepth(22);
    this.tweens.add({ targets: t, y: t.y - F.rise, alpha: 0, duration: F.ms, ease: 'Cubic.easeOut', onComplete: () => t.destroy() });
  }

  wrongJuice() {
    if (this.state === 'GAMEOVER') return;
    const J = CONFIG.JUICE;
    sfx.playWrong();
    this.cameras.main.shake(J.shake.ms, J.shake.intensity);
    this.tweens.killTweensOf(this.flashRect);
    this.flashRect.setAlpha(J.redFlash.alpha);
    this.tweens.add({ targets: this.flashRect, alpha: 0, duration: J.redFlash.ms });

    const icon = this.strikeIcons[CONFIG.SCORING.maxStrikes - this.strikes];
    if (icon) {
      const base = CONFIG.NEWSROOM.ticker.strikeSize / icon.width;
      this.tweens.killTweensOf(icon);
      icon.setScale(base);
      this.tweens.add({ targets: icon, scale: base * J.strikePop.scale, duration: J.strikePop.ms / 2, yoyo: true, ease: 'Cubic.easeOut' });
    }
  }

  onWrong(story) {
    this.strikes++;
    this.streak = 0;
    this.showBanner('wrong', "EDITOR'S NOTE", story.failReason);
    this.mistakes.push({ id: story.id, headline: story.headline, failReason: story.failReason });
    this.time.delayedCall(CONFIG.JUICE.stampSlam.ms, () => this.wrongJuice());
    const fired = this.strikes >= CONFIG.SCORING.maxStrikes;
    this.schedule(CONFIG.TIMING.wrongPauseMs, () => (fired ? this.endShift() : this.nextStory()));
  }

  schedule(ms, fn) {
    this.pendingCall = this.time.delayedCall(ms, fn);
  }

  enterWave(wave, then) {
    if (this.pendingCall) this.pendingCall.remove(false);
    this.pendingCall = null;
    this.currentWave = wave;
    this.state = 'WAVE_ALERT';
    this.story = null;
    this.timerEvent.paused = true;

    const unlocked = this.tabs.map((t, i) => ({ t, i })).filter(({ t }) => t.unlockWave === wave);
    this.waveSub.setText(
      unlocked.length
        ? `Rulebook tab "${unlocked.map(({ t }) => t.title).join('", "')}" is now open. Old rules still apply!`
        : 'New rules in effect. Old rules still apply!'
    );
    if (unlocked.length) this.selectTab(unlocked[0].i, true);
    else this.drawTabs();
    this.pendingPulseTab = unlocked.length ? unlocked[0].i : null;
    this.updateTicker();

    this.afterWaveAlert = then;
    this.waveOverlay.input.enabled = true;
    this.tweens.killTweensOf([this.waveBand, this.waveOverlay]);
    this.waveOverlay.setAlpha(1);
    this.waveBand.setX(-CONFIG.WIDTH);
    this.waveAlert.setVisible(true);
    this.tweens.add({ targets: this.waveBand, x: 0, duration: CONFIG.JUICE.waveSlideMs, ease: 'Cubic.easeOut' });
    sfx.playAlert();
    this.waveAlertCall = this.time.delayedCall(CONFIG.TIMING.waveAlertMs, () => this.dismissWaveAlert());
  }

  dismissWaveAlert() {
    if (this.state !== 'WAVE_ALERT') return;
    if (this.waveAlertCall) this.waveAlertCall.remove(false);
    this.waveAlertCall = null;
    this.waveOverlay.input.enabled = false;
    const slide = CONFIG.JUICE.waveSlideMs;
    this.tweens.killTweensOf([this.waveBand, this.waveOverlay]);
    this.tweens.add({ targets: this.waveBand, x: CONFIG.WIDTH, duration: slide, ease: 'Cubic.easeIn' });
    this.tweens.add({ targets: this.waveOverlay, alpha: 0, duration: slide, onComplete: () => this.waveAlert.setVisible(false) });
    if (this.pendingPulseTab !== null) this.pulseTab(this.pendingPulseTab);
    this.pendingPulseTab = null;
    this.timerEvent.paused = false;
    const then = this.afterWaveAlert;
    this.afterWaveAlert = null;
    if (then) then();
  }

  updateTicker() {
    const T = CONFIG.NEWSROOM.ticker;
    this.timeText.setText(`${this.timeLeft}s`).setColor(this.timeLeft <= T.lowTimeSeconds ? CONFIG.CSS.alert : CONFIG.CSS.parchment);
    this.scoreText.setText(this.score.toLocaleString());
    this.streakText.setText(`x${this.multiplier}`);
    this.waveText.setText(`${this.currentWave}/${this.finalWave}`);
    const remaining = CONFIG.SCORING.maxStrikes - this.strikes;
    this.strikeIcons.forEach((icon, i) => icon.setAlpha(i < remaining ? 1 : CONFIG.NEWSROOM.alpha.usedStrike));
  }

  endShift() {
    if (this.state === 'GAMEOVER') return;
    this.state = 'GAMEOVER';
    if (this.pendingCall) this.pendingCall.remove(false);
    if (this.waveAlertCall) this.waveAlertCall.remove(false);
    this.timerEvent.remove(false);

    const prevBest = Storage.getHighScore();
    const isNewBest = this.score > prevBest;
    if (isNewBest) Storage.set(CONFIG.STORAGE.highScore, this.score);

    const result = {
      fired: this.strikes >= CONFIG.SCORING.maxStrikes,
      score: this.score,
      decisions: this.decisions,
      correct: this.correctCount,
      accuracy: this.decisions ? Math.round((100 * this.correctCount) / this.decisions) : 0,
      bestStreak: this.bestStreak,
      fastScoops: this.fastScoops,
      isNewBest,
      highScore: Math.max(prevBest, this.score),
      mistakes: this.mistakes.slice()
    };

    this.cameras.main.fadeOut(CONFIG.TIMING.endFadeMs, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('GameOverScene', result));
  }
}

// ════════════════════════════════════════════════════════════════════
// GameOverScene — generated "Front Page" summary + replay
// ════════════════════════════════════════════════════════════════════
class GameOverScene extends Phaser.Scene {
  constructor() {
    super('GameOverScene');
  }

  init(data) {
    this.result = data || {};
  }

  create() {
    const { WIDTH: W, HEIGHT: H } = CONFIG;
    const r = this.result;
    this.leaving = false;

    this.add.image(W / 2, H / 2, Assets.ensure(this, 'bg_desk')).setDisplaySize(W, H);
    this.add.rectangle(W / 2, H / 2, W, H, CONFIG.COLORS.black, 0.55);
    addSnow(this, { x: 0, y: 0, w: W, h: H });

    const paper = this.buildFrontPage(r);
    this.buildControls();
    this.bindKeys();

    // Classic spinning-newspaper reveal
    const J = CONFIG.JUICE.frontPage;
    paper.setScale(J.fromScale).setAngle(J.fromAngle);
    this.tweens.add({
      targets: paper,
      scale: 1,
      angle: J.toAngle,
      duration: J.ms,
      ease: J.ease,
      onComplete: () => {
        sfx.playStamp();
        if (r.fired) sfx.playWrong();
        else sfx.playCorrect();
      }
    });
    this.tweens.add({ targets: this.controls, alpha: 1, delay: J.ms, duration: J.controlsFadeMs });

    this.cameras.main.fadeIn(CONFIG.TITLE.fadeMs, 0, 0, 0);
  }

  /** Front-page copy from stories.js (`GAME_DATA.frontPage`), with built-in defaults. */
  copy() {
    const defaults = {
      published: {
        headline: 'EDITION PUBLISHED!',
        subhead: 'Chief Fact-Checker saves the Christmas Eve edition',
        caption: 'The sleigh departs on schedule at the stroke of midnight.'
      },
      fired: {
        headline: 'FACT-CHECKER FIRED!',
        subhead: 'Fake news hits the front page in Christmas Eve scandal',
        caption: 'SUSPECT AT LARGE: last seen in a fake white beard.'
      }
    };
    const key = this.result.fired ? 'fired' : 'published';
    const fp = (window.GAME_DATA && window.GAME_DATA.frontPage) || {};
    return Object.assign({}, defaults[key], fp[key]);
  }

  buildFrontPage(r) {
    const P = CONFIG.GAMEOVER.panel;
    const C = CONFIG.COLORS;
    const S = CONFIG.CSS;
    const HL = CONFIG.FONTS.HEADLINE;
    const copy = this.copy();
    const left = -P.w / 2;
    const right = P.w / 2;
    const top = -P.h / 2;

    const paper = this.add.container(P.x, P.y);
    const text = (x, y, str, size, extra, origin) => {
      const t = this.add.text(x, y, str, textStyle(size, extra)).setOrigin(...(origin || [0.5, 0.5]));
      paper.add(t);
      return t;
    };

    const g = this.add.graphics();
    paper.add(g);
    g.fillStyle(C.black, 0.4);
    g.fillRect(left + 8, top + 12, P.w, P.h);
    g.fillStyle(C.parchment, 1);
    g.fillRect(left, top, P.w, P.h);
    g.lineStyle(2, C.ink, 1);
    const rule = (y, double) => {
      g.lineBetween(left + 30, y, right - 30, y);
      if (double) g.lineBetween(left + 30, y + 4, right - 30, y + 4);
    };
    rule(top + 50);
    rule(top + 116, true);
    rule(top + 152, true);
    rule(top + 280);
    rule(top + 538);
    g.lineStyle(1, C.ink, 0.6);
    g.lineBetween(0, top + 296, 0, top + 524); // column divider

    text(left + 34, top + 30, 'VOL. CCI  •  NO. 1224', 12, { fontStyle: '700', color: S.inkSoft }, [0, 0.5]);
    text(0, top + 30, "★  THE NORTH POLE'S #1 NEWSPAPER  ★", 12, { fontStyle: '800', color: S.inkSoft });
    text(right - 34, top + 30, 'PRICE: 2 COOKIES', 12, { fontStyle: '700', color: S.inkSoft }, [1, 0.5]);
    text(0, top + 84, 'The Daily Claus', 58, { fontFamily: HL, fontStyle: '900' });
    text(0, top + 136, 'FINAL EDITION  •  DECEMBER 25  •  12:00 AM', 13, { fontStyle: '800', color: r.fired ? S.red : S.green });
    text(0, top + 206, copy.headline, 46, { fontFamily: HL, fontStyle: '900' });
    text(0, top + 254, copy.subhead, 18, { fontStyle: 'italic', color: S.inkSoft });

    this.buildPhoto(paper, r, copy, left + 40, top + 300, 340, 196);
    this.buildStats(paper, r, 30, top + 300, right - 40);

    text(0, top + 556, r.isNewBest ? '★  NEW RECORD CIRCULATION!  ★' : `Record circulation: ${(r.highScore || 0).toLocaleString()}`, 15, {
      fontStyle: '800',
      color: r.isNewBest ? S.red : S.inkSoft
    });

    return paper;
  }

  buildPhoto(paper, r, copy, x, y, w, h) {
    const C = CONFIG.COLORS;
    const g = this.add.graphics();
    paper.add(g);

    if (!r.fired) {
      // Night sky, stars, moon, and the sleigh crossing it
      g.fillStyle(C.night, 1);
      g.fillRect(x, y, w, h);
      g.fillStyle(C.white, 0.8);
      for (let i = 0; i < 28; i++) {
        g.fillCircle(x + Phaser.Math.Between(6, w - 6), y + Phaser.Math.Between(6, h - 6), Phaser.Math.FloatBetween(0.6, 1.8));
      }
      g.fillStyle(C.parchment, 1);
      g.fillCircle(x + w * 0.58, y + h * 0.46, 62);
      const sleigh = this.add
        .image(x + w * 0.56, y + h * 0.48, Assets.ensure(this, 'silhouette_sleigh'))
        .setScale(0.75)
        .setAngle(-8)
        .setTint(C.ink);
      paper.add(sleigh);
    } else {
      g.fillStyle(C.woodDark, 1);
      g.fillRect(x, y, w, h);
      const suspect = this.add
        .image(x + w / 2, y + h / 2, Assets.ensure(this, 'char_grinch_disguise'))
        .setDisplaySize(h - 8, h - 8)
        .setTint(0xe8d9b5);
      paper.add(suspect);
    }

    const frame = this.add.graphics();
    frame.lineStyle(3, C.ink, 1);
    frame.strokeRect(x, y, w, h);
    paper.add(frame);

    const caption = this.add
      .text(x, y + h + 8, copy.caption, textStyle(13, { fontStyle: 'italic', color: CONFIG.CSS.inkSoft, wordWrap: { width: w } }))
      .setOrigin(0, 0);
    paper.add(caption);
  }

  buildStats(paper, r, x0, y, x1) {
    const S = CONFIG.CSS;
    const text = (x, ty, str, size, extra, origin) => {
      const t = this.add.text(x, ty, str, textStyle(size, extra)).setOrigin(...origin);
      paper.add(t);
      return t;
    };
    const truncate = (str, n) => (str.length > n ? `${str.slice(0, n - 1)}…` : str);

    text(x0, y, 'BY THE NUMBERS', 13, { fontStyle: '800', color: S.red }, [0, 0]);
    const rows = [
      ['Final Circulation', (r.score || 0).toLocaleString()],
      ['Accuracy', `${r.accuracy || 0}%  (${r.correct || 0}/${r.decisions || 0})`],
      ['Best Streak', `${r.bestStreak || 0}`],
      ['Fast Scoops', `${r.fastScoops || 0}`]
    ];
    rows.forEach(([label, value], i) => {
      const ry = y + 34 + i * 32;
      text(x0, ry, label, 15, { fontStyle: '600' }, [0, 0.5]);
      text(x1, ry, value, i === 0 ? 24 : 18, { fontFamily: CONFIG.FONTS.HEADLINE, fontStyle: '900', color: i === 0 ? (r.fired ? S.red : S.green) : S.ink }, [1, 0.5]);
    });

    const cy = y + 34 + rows.length * 32 + 4;
    text(x0, cy, 'CORRECTIONS', 13, { fontStyle: '800', color: S.red }, [0, 0]);
    const mistakes = r.mistakes || [];
    if (!mistakes.length) {
      text(x0, cy + 22, 'None. Flawless fact-checking!', 14, { fontStyle: 'italic', color: S.inkSoft }, [0, 0]);
      return;
    }
    // Two lines fit: either two headlines, or one headline + "…and N more".
    const shown = mistakes.length > 2 ? 1 : mistakes.length;
    mistakes.slice(0, shown).forEach((m, i) => {
      text(x0, cy + 22 + i * 20, `•  ${truncate(m.headline, 40)}`, 13, { fontStyle: '600' }, [0, 0]);
    });
    if (mistakes.length > shown) {
      text(x0, cy + 42, `…and ${mistakes.length - shown} more`, 13, { fontStyle: 'italic', color: S.inkSoft }, [0, 0]);
    }
  }

  buildControls() {
    const G = CONFIG.GAMEOVER;
    const C = CONFIG.COLORS;
    const again = createButton(this, {
      x: G.panel.x - G.buttonGap,
      y: G.buttonsY,
      w: G.buttonW,
      h: G.buttonH,
      label: 'PLAY AGAIN',
      fontSize: 20,
      fill: C.green,
      onClick: () => this.go('NewsroomScene')
    });
    const title = createButton(this, {
      x: G.panel.x + G.buttonGap,
      y: G.buttonsY,
      w: G.buttonW,
      h: G.buttonH,
      label: 'TITLE',
      fontSize: 20,
      fill: C.wood,
      onClick: () => this.go('TitleScene')
    });
    const hint = this.add
      .text(G.panel.x, G.hintY, 'Enter / Space: play again     Esc: title     M: mute', textStyle(12, { fontStyle: '600', color: CONFIG.CSS.inkSoft }))
      .setOrigin(0.5);
    this.controls = [again, title, hint];
    this.controls.forEach((o) => o.setAlpha(0));
  }

  bindKeys() {
    const kb = this.input.keyboard;
    kb.addCapture('SPACE,ENTER');
    kb.on('keydown-ENTER', () => this.go('NewsroomScene'));
    kb.on('keydown-SPACE', () => this.go('NewsroomScene'));
    kb.on('keydown-ESC', () => this.go('TitleScene'));
    kb.on('keydown-M', () => sfx.toggleMute());
  }

  go(key) {
    if (this.leaving) return;
    this.leaving = true;
    sfx.unlock();
    this.cameras.main.fadeOut(CONFIG.TITLE.fadeMs, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start(key));
  }
}

// ════════════════════════════════════════════════════════════════════
// ScreensaverScene — shown after CONFIG.IDLE.timeoutMs without input.
//   mode 'greeting': title background + snow + Merry Christmas message
//   mode 'video':    a looping full-window video from CONFIG.IDLE.videos
// Any key or mouse movement returns to the TitleScene (handled by Idle).
// ════════════════════════════════════════════════════════════════════
class ScreensaverScene extends Phaser.Scene {
  constructor() {
    super('ScreensaverScene');
  }

  init(data) {
    const videos = CONFIG.IDLE.videos || [];
    const modes = videos.length ? ['greeting', 'video'] : ['greeting'];
    this.mode = (data && data.mode) || Phaser.Utils.Array.GetRandom(modes);
    this.waking = false;
  }

  create() {
    const { WIDTH: W, HEIGHT: H } = CONFIG;
    // The greeting is always drawn: it is also the fallback if the video can't play.
    this.add.image(W / 2, H / 2, Assets.ensure(this, 'bg_title')).setDisplaySize(W, H);
    addSnow(this, { x: 0, y: 0, w: W, h: H });
    this.createGreeting();

    if (this.mode === 'video') this.playVideo(Phaser.Utils.Array.GetRandom(CONFIG.IDLE.videos));

    this.scheduleToast();

    document.body.classList.add('screensaver');
    this.events.once('shutdown', () => this.cleanup());
    this.cameras.main.fadeIn(CONFIG.IDLE.fadeMs, 0, 0, 0);
  }

  createGreeting() {
    const G = CONFIG.IDLE.greeting;
    const copy = Object.assign(
      { greeting: 'Merry Christmas!', subline: 'From everyone at The Daily Claus' },
      (window.GAME_DATA && window.GAME_DATA.screensaver) || {}
    );
    const shadow = { offsetX: 0, offsetY: 4, color: '#000000', blur: 18, fill: true };
    this.add.rectangle(CONFIG.WIDTH / 2, G.band.y, CONFIG.WIDTH, G.band.h, CONFIG.COLORS.night, G.band.alpha);
    const title = this.add
      .text(CONFIG.WIDTH / 2, G.y, copy.greeting, textStyle(G.size, { fontFamily: CONFIG.FONTS.HEADLINE, fontStyle: '900', color: CONFIG.CSS.parchment, shadow }))
      .setOrigin(0.5);
    this.add
      .text(CONFIG.WIDTH / 2, G.subY, copy.subline, textStyle(G.subSize, { fontStyle: '600', color: CONFIG.CSS.gold, shadow }))
      .setOrigin(0.5);
    this.tweens.add({ targets: title, scale: 1.04, duration: G.glowMs, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
  }

  /**
   * DOM toast (so it sits above the video overlay too) that regularly invites the
   * player back, then slides away after CONFIG.IDLE.toast.visibleMs.
   */
  scheduleToast() {
    const T = CONFIG.IDLE.toast;
    const data = (window.GAME_DATA && window.GAME_DATA.screensaver) || {};
    const el = document.createElement('div');
    el.className = 'screensaver-toast';
    el.textContent = data.toast || 'Press any key or move the mouse to play!';
    document.body.appendChild(el);
    this.toast = el;

    const show = () => {
      el.classList.add('visible');
      this.time.delayedCall(T.visibleMs, () => el.classList.remove('visible'));
    };
    this.time.delayedCall(T.firstDelayMs, show);
    this.time.addEvent({ delay: T.intervalMs, startAt: T.intervalMs - T.firstDelayMs, loop: true, callback: show });
  }

  /** Full-window looping video as a DOM overlay; muted so browsers allow autoplay. */
  playVideo(src) {
    const v = document.createElement('video');
    v.className = 'screensaver-video';
    Object.assign(v, { src, muted: true, loop: true, autoplay: true, playsInline: true });
    v.setAttribute('muted', '');
    // Fall back to the greeting if this element can't play (ignore stale elements' events).
    const fail = () => {
      if (this.video === v) this.removeVideo();
    };
    v.addEventListener('error', fail);
    document.body.appendChild(v);
    this.video = v;
    const p = v.play();
    if (p && p.catch) p.catch(fail);
  }

  removeVideo() {
    if (!this.video) return;
    this.video.pause();
    this.video.removeAttribute('src');
    this.video.load();
    this.video.remove();
    this.video = null;
  }

  wake() {
    if (this.waking) return;
    this.waking = true;
    this.removeVideo();
    // Short fade so the waking key/click isn't also handled by the TitleScene.
    this.cameras.main.fadeOut(CONFIG.TITLE.fadeMs, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('TitleScene'));
  }

  cleanup() {
    this.removeVideo();
    if (this.toast) {
      this.toast.remove();
      this.toast = null;
    }
    document.body.classList.remove('screensaver');
  }
}

/** Tracks the last keyboard/mouse activity and swaps in the screensaver when idle. */
const Idle = {
  lastActivity: Date.now(),
  shownAt: 0,

  timeoutMs() {
    const s = parseFloat(new URLSearchParams(window.location.search).get('idle'));
    return s > 0 ? s * 1000 : CONFIG.IDLE.timeoutMs;
  },

  start(game) {
    this.game = game;
    const timeout = this.timeoutMs();
    const onActivity = () => this.activity();
    ['keydown', 'pointermove', 'pointerdown', 'wheel', 'touchstart'].forEach((type) =>
      window.addEventListener(type, onActivity, { passive: true })
    );
    setInterval(() => {
      if (!this.isShowing() && Date.now() - this.lastActivity >= timeout) this.show();
    }, CONFIG.IDLE.checkMs);
  },

  scene() {
    return this.game.scene.getScene('ScreensaverScene');
  },

  // Tracked here rather than via scene status: Phaser applies scene changes on its
  // next frame, which never comes while the tab is hidden.
  showing: false,

  isShowing() {
    return this.showing;
  },

  show(mode) {
    const mgr = this.game && this.game.isBooted ? this.game.scene : null;
    if (!mgr || this.showing || !mgr.isActive('TitleScene') && !mgr.isActive('NewsroomScene') && !mgr.isActive('GameOverScene')) return;
    this.showing = true;
    this.shownAt = Date.now();
    mgr.getScenes(true).forEach((s) => s.scene.stop());
    mgr.start('ScreensaverScene', mode ? { mode } : undefined);
  },

  activity() {
    this.lastActivity = Date.now();
    if (!this.showing || Date.now() - this.shownAt < CONFIG.IDLE.wakeGraceMs) return;
    const ss = this.scene();
    if (ss.sys.isActive()) {
      this.showing = false;
      ss.wake();
    }
  }
};

// ════════════════════════════════════════════════════════════════════
// Bootstrap — wait for web fonts so Phaser text never renders in fallback
// ════════════════════════════════════════════════════════════════════
function waitForFonts() {
  if (!document.fonts || !document.fonts.load) return Promise.resolve();
  const loads = Promise.all(CONFIG.FONTS.PRELOAD.map((f) => document.fonts.load(f)));
  const timeout = new Promise((resolve) => setTimeout(resolve, CONFIG.FONTS.LOAD_TIMEOUT_MS));
  return Promise.race([loads, timeout]).catch(() => {});
}

waitForFonts().then(() => {
  window.game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game',
    width: CONFIG.WIDTH,
    height: CONFIG.HEIGHT,
    backgroundColor: '#1a0f08',
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [BootScene, TitleScene, NewsroomScene, GameOverScene, ScreensaverScene]
  });

  // If the page loads while its container is 0×0 (hidden tab/pane), FIT can stick at
  // zero size. Re-measure whenever the parent's size changes.
  Idle.start(window.game);

  const unlockAudio = () => sfx.unlock();
  window.addEventListener('pointerdown', unlockAudio);
  window.addEventListener('keydown', unlockAudio);

  const parent = document.getElementById('game');
  if (window.ResizeObserver && parent) {
    new ResizeObserver(() => {
      // Observer fires once on attach, before Phaser has created its canvas — skip until booted.
      if (window.game && window.game.isBooted) window.game.scale.refresh();
    }).observe(parent);
  }
});
