/**
 * Efectos de sonido sintetizados con Web Audio: no requieren archivos y
 * funcionan sin conexión. Se pueden sustituir por clips propios (ver ASSETS_REQUIRED.md).
 */
export type Sfx = 'tap' | 'equip' | 'unequip' | 'buy' | 'brush' | 'error' | 'whoosh' | 'save' | 'sparkle';

class SoundBoard {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private volume = 0.6;
  private lastBrush = 0;

  configure(enabled: boolean, volume: number) {
    this.enabled = enabled;
    this.volume = volume;
  }

  private ac(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    if (!this.ctx) this.ctx = new AC();
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    return this.ctx;
  }

  private tone(freq: number, start: number, dur: number, type: OscillatorType, gain: number, glideTo?: number) {
    const ctx = this.ac();
    if (!ctx) return;
    const t = ctx.currentTime + start;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain * this.volume, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  private noise(dur: number, gain: number) {
    const ctx = this.ac();
    if (!ctx) return;
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    const src = ctx.createBufferSource();
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 3200;
    const g = ctx.createGain();
    g.gain.value = gain * this.volume;
    src.buffer = buf;
    src.connect(f).connect(g).connect(ctx.destination);
    src.start();
  }

  play(name: Sfx) {
    if (!this.enabled) return;
    try {
      switch (name) {
        case 'tap':
          this.tone(880, 0, 0.07, 'sine', 0.12);
          break;
        case 'equip':
          this.tone(660, 0, 0.09, 'triangle', 0.14);
          this.tone(990, 0.06, 0.14, 'sine', 0.12);
          break;
        case 'unequip':
          this.tone(700, 0, 0.12, 'triangle', 0.1, 420);
          break;
        case 'buy':
          [784, 988, 1175, 1568].forEach((f, i) => this.tone(f, i * 0.08, 0.25, 'sine', 0.13));
          break;
        case 'save':
          this.tone(1046, 0, 0.12, 'sine', 0.12);
          this.tone(1568, 0.08, 0.2, 'sine', 0.1);
          break;
        case 'sparkle':
          [1760, 2349, 2637].forEach((f, i) => this.tone(f, i * 0.05, 0.18, 'sine', 0.06));
          break;
        case 'brush': {
          const now = performance.now();
          if (now - this.lastBrush < 90) return;
          this.lastBrush = now;
          this.noise(0.09, 0.18);
          break;
        }
        case 'whoosh':
          this.tone(300, 0, 0.18, 'sine', 0.07, 900);
          break;
        case 'error':
          this.tone(320, 0, 0.16, 'square', 0.05, 220);
          break;
      }
    } catch {
      /* audio no disponible */
    }
  }
}

export const sfx = new SoundBoard();
