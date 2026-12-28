// Royalty-Free Procedural Web Audio Engine + Full Mixer + Custom Soundtrack Loader

export class Soundscape {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.ambienceBus = null;
    this.musicBus = null;
    this.sfxBus = null;
    this.rainFilter = null;
    this.rainGain = null;
    this.synthGain = null;
    this.customAudioEl = null;
    this.customTrackName = null;
    this.customSourceNode = null;

    this.volumes = { master: 0.75, ambience: 0.7, music: 0.65, sfx: 0.8 };
    this.muted = false;
    this.initialized = false;
    this.stepTimer = 0;
  }

  init() {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();

    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : this.volumes.master;
    this.master.connect(this.ctx.destination);

    this.ambienceBus = this.ctx.createGain();
    this.ambienceBus.gain.value = this.volumes.ambience;
    this.ambienceBus.connect(this.master);

    this.musicBus = this.ctx.createGain();
    this.musicBus.gain.value = this.volumes.music;
    this.musicBus.connect(this.master);

    this.sfxBus = this.ctx.createGain();
    this.sfxBus.gain.value = this.volumes.sfx;
    this.sfxBus.connect(this.master);

    this._setupRain();
    this._setupVangelisPad();
    this.initialized = true;
  }

  _setupRain() {
    const sr = this.ctx.sampleRate;
    const len = sr * 4;
    const buf = this.ctx.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.950 * b2 + w * 0.048;
        data[i] = (b0 + b1 + b2 + w * 0.08) * 0.48;
      }
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    this.rainFilter = this.ctx.createBiquadFilter();
    this.rainFilter.type = 'lowpass';
    this.rainFilter.frequency.value = 620;
    this.rainFilter.Q.value = 0.7;

    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0.28;

    src.connect(this.rainFilter);
    this.rainFilter.connect(this.rainGain);
    this.rainGain.connect(this.ambienceBus);
    src.start();
  }

  _setupVangelisPad() {
    const freqs = [73.42, 110.0, 146.83, 174.61, 220.0];
    this.synthFilter = this.ctx.createBiquadFilter();
    this.synthFilter.type = 'lowpass';
    this.synthFilter.frequency.value = 340;
    this.synthFilter.Q.value = 1.8;

    this.synthGain = this.ctx.createGain();
    this.synthGain.gain.value = 0.11;

    this.synthFilter.connect(this.synthGain);
    this.synthGain.connect(this.musicBus);

    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = idx < 2 ? 'sawtooth' : 'triangle';
      osc.frequency.value = f;
      osc.detune.value = (idx % 2 === 0 ? 1 : -1) * (4 + idx * 1.6);

      const g = this.ctx.createGain();
      g.gain.value = idx === 0 ? 0.28 : 0.14;

      osc.connect(g);
      g.connect(this.synthFilter);
      osc.start();
    });

    const lfo = this.ctx.createOscillator();
    lfo.frequency.value = 0.065;
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 140;
    lfo.connect(lfoGain);
    lfoGain.connect(this.synthFilter.frequency);
    lfo.start();
  }

  loadCustomTrack(file) {
    this.init();
    if (!this.ctx || !file) return;
    if (this.customAudioEl) {
      this.customAudioEl.pause();
      URL.revokeObjectURL(this.customAudioEl.src);
    }
    const url = URL.createObjectURL(file);
    const el = new Audio(url);
    el.loop = true;
    el.crossOrigin = 'anonymous';
    this.customAudioEl = el;
    this.customTrackName = file.name;

    this.customSourceNode = this.ctx.createMediaElementSource(el);
    this.customSourceNode.connect(this.musicBus);
    // Mute built-in synth smoothly while custom soundtrack plays
    this.synthGain.gain.setTargetAtTime(0.0, this.ctx.currentTime, 0.35);
    el.play().catch(() => {});
  }

  clearCustomTrack() {
    if (this.customAudioEl) {
      this.customAudioEl.pause();
      URL.revokeObjectURL(this.customAudioEl.src);
      this.customAudioEl = null;
    }
    this.customTrackName = null;
    if (this.synthGain && this.ctx) {
      this.synthGain.gain.setTargetAtTime(0.11, this.ctx.currentTime, 0.35);
    }
  }

  setVolume(channel, val) {
    this.volumes[channel] = val;
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    if (channel === 'master') this.master.gain.setTargetAtTime(this.muted ? 0 : val, now, 0.08);
    if (channel === 'ambience') this.ambienceBus.gain.setTargetAtTime(val, now, 0.08);
    if (channel === 'music') this.musicBus.gain.setTargetAtTime(val, now, 0.08);
    if (channel === 'sfx') this.sfxBus.gain.setTargetAtTime(val, now, 0.08);
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : this.volumes.master, this.ctx.currentTime, 0.08);
    }
  }

  setEnvironment(zone) {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    if (zone === 'street') {
      this.rainFilter.frequency.setTargetAtTime(2400, now, 0.35);
      this.rainGain.gain.setTargetAtTime(0.42, now, 0.35);
    } else if (zone === 'bookshop') {
      this.rainFilter.frequency.setTargetAtTime(520, now, 0.35);
      this.rainGain.gain.setTargetAtTime(0.18, now, 0.35);
    } else {
      this.rainFilter.frequency.setTargetAtTime(640, now, 0.35);
      this.rainGain.gain.setTargetAtTime(0.24, now, 0.35);
    }
  }

  playFootstep(surface = 'concrete') {
    if (!this.initialized || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filt = this.ctx.createBiquadFilter();

    if (surface === 'wet') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(160 + Math.random() * 50, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + 0.09);
      filt.frequency.value = 950;
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    } else if (surface === 'wood') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(115 + Math.random() * 25, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.12);
      filt.frequency.value = 420;
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(95 + Math.random() * 20, now);
      osc.frequency.exponentialRampToValueAtTime(40, now + 0.08);
      filt.frequency.value = 340;
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    }
    osc.connect(filt);
    filt.connect(gain);
    gain.connect(this.sfxBus);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  playEchoChime(warning = false) {
    if (!this.initialized || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(warning ? 440 : 880, now);
    osc.frequency.setValueAtTime(warning ? 330 : 1174.66, now + 0.08);
    g.gain.setValueAtTime(0.08, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
    osc.connect(g);
    g.connect(this.sfxBus);
    osc.start(now);
    osc.stop(now + 0.34);
  }

  playShopBell() {
    if (!this.initialized || this.muted) return;
    const now = this.ctx.currentTime;
    [1318.5, 2637.0, 3955.5].forEach((f, i) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;
      g.gain.setValueAtTime(0.1 / (i + 1), now);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 1.15 - i * 0.2);
      osc.connect(g);
      g.connect(this.sfxBus);
      osc.start(now);
      osc.stop(now + 1.2);
    });
  }

  playKeypadBeep(ok = null) {
    if (!this.initialized || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    if (ok === true) {
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.setValueAtTime(990, now + 0.09);
    } else if (ok === false) {
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.setValueAtTime(160, now + 0.1);
    } else {
      osc.frequency.setValueAtTime(740, now);
    }
    g.gain.setValueAtTime(0.09, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(g);
    g.connect(this.sfxBus);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  playBrownoutDip() {
    if (!this.initialized || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.65);
    g.gain.setValueAtTime(0.08, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
    const f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 260;
    osc.connect(f);
    f.connect(g);
    g.connect(this.sfxBus);
    osc.start(now);
    osc.stop(now + 0.72);
  }

  playHauGlitch() {
    if (!this.initialized || this.muted) return;
    const now = this.ctx.currentTime;
    [220, 277.18, 329.63, 440].forEach((f, i) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = f;
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.07, now + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 2.2);
      osc.connect(g);
      g.connect(this.sfxBus);
      osc.start(now + i * 0.03);
      osc.stop(now + 2.3);
    });
  }
}
