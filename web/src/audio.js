// Âm thanh tổng hợp bằng WebAudio, không cần file âm thanh ngoài.
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.enabled = true;
    this.ambientStarted = false;
    this.ambientNodes = [];
    this.chimeTimer = null;
  }

  ensure() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try {
        this.ctx = new AC();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.42;
        this.master.connect(this.ctx.destination);
      } catch (err) {
        console.warn('WebAudio không khả dụng:', err);
        return null;
      }
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return this.ctx;
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    if (this.ctx && this.master) {
      this.master.gain.setTargetAtTime(enabled ? 0.42 : 0, this.ctx.currentTime, 0.04);
    }
    if (enabled) this.startAmbient();
  }

  tone({ freq, endFreq = null, duration = 0.2, type = 'sine', gain = 0.15, delay = 0, attack = 0.008 }) {
    const ctx = this.ensure();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(20, freq), t0);
      if (endFreq !== null) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + duration);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
      osc.connect(g).connect(this.master);
      osc.start(t0);
      osc.stop(t0 + duration + 0.05);
    } catch (err) {
      // Không để lỗi âm thanh làm hỏng gameplay.
    }
  }

  play(name) {
    if (!this.enabled) return;
    switch (name) {
      case 'click': this.tone({ freq: 520, endFreq: 660, duration: 0.07, type: 'triangle', gain: 0.09 }); break;
      case 'swing': this.tone({ freq: 560, endFreq: 160, duration: 0.16, type: 'sawtooth', gain: 0.10 }); break;
      case 'hit':
        this.tone({ freq: 150, endFreq: 68, duration: 0.13, type: 'square', gain: 0.14 });
        this.tone({ freq: 720, endFreq: 320, duration: 0.09, type: 'triangle', gain: 0.07 });
        break;
      case 'skill':
        this.tone({ freq: 520, endFreq: 1320, duration: 0.26, type: 'sawtooth', gain: 0.11 });
        this.tone({ freq: 880, endFreq: 1760, duration: 0.22, type: 'sine', gain: 0.08, delay: 0.03 });
        break;
      case 'hurt': this.tone({ freq: 190, endFreq: 65, duration: 0.24, type: 'sawtooth', gain: 0.18 }); break;
      case 'collect': this.tone({ freq: 740, endFreq: 1180, duration: 0.13, type: 'sine', gain: 0.13 }); break;
      case 'herb':
        this.tone({ freq: 880, endFreq: 1320, duration: 0.18, type: 'sine', gain: 0.12 });
        this.tone({ freq: 660, endFreq: 990, duration: 0.2, type: 'triangle', gain: 0.08, delay: 0.08 });
        break;
      case 'levelup':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone({ freq: f, duration: 0.24, type: 'triangle', gain: 0.11, delay: i * 0.085 }));
        break;
      case 'breakthrough':
        [196, 293.66, 392, 523.25, 783.99, 1046.5].forEach((f, i) => this.tone({ freq: f, duration: 0.6, type: 'triangle', gain: 0.10, delay: i * 0.09 }));
        break;
      case 'boss':
        this.tone({ freq: 92, endFreq: 46, duration: 0.85, type: 'sawtooth', gain: 0.22 });
        this.tone({ freq: 138, endFreq: 69, duration: 0.75, type: 'square', gain: 0.08, delay: 0.05 });
        break;
      case 'victory':
        [392, 523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => this.tone({ freq: f, duration: 0.5, type: 'triangle', gain: 0.12, delay: i * 0.14 }));
        break;
      case 'defeat':
        [392, 329.63, 261.63, 196, 130.81].forEach((f, i) => this.tone({ freq: f, duration: 0.55, type: 'sine', gain: 0.12, delay: i * 0.16 }));
        break;
      default: break;
    }
  }

  startAmbient() {
    if (!this.enabled || this.ambientStarted) return;
    const ctx = this.ensure();
    if (!ctx) return;
    this.ambientStarted = true;
    try {
      const bus = ctx.createGain();
      bus.gain.value = 0.09;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 420;
      filter.Q.value = 0.8;
      bus.connect(filter).connect(this.master);
      for (const [freq, gain, detune, type] of [[55, 0.52, -5, 'sine'], [82.41, 0.22, 6, 'triangle'], [110, 0.16, -9, 'sine'], [164.81, 0.08, 4, 'triangle']]) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        osc.detune.value = detune;
        g.gain.value = gain;
        osc.connect(g).connect(bus);
        osc.start();
        this.ambientNodes.push(osc);
      }
      const notes = [392, 440, 523.25, 587.33, 659.25, 783.99];
      this.chimeTimer = setInterval(() => {
        if (!this.enabled || !this.ctx) return;
        const f = notes[Math.floor(Math.random() * notes.length)];
        this.tone({ freq: f, duration: 2.4, type: 'sine', gain: 0.028, attack: 0.35 });
      }, 5200);
    } catch (err) {
      console.warn('Không thể tạo nhạc nền:', err);
    }
  }
}
