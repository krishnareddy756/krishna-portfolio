/**
 * Procedural Web Audio synthesizer for the isometric Vending Machine.
 * - Lazily initializes AudioContext only after explicit user interaction.
 * - Gracefully handles unsupported browsers and autoplay policies.
 * - Cleans up all active nodes and closes AudioContext on dispose().
 */

type AudioContextConstructor = typeof AudioContext;

function getAudioContextClass(): AudioContextConstructor | null {
  if (typeof window === "undefined") return null;
  if (typeof globalThis.AudioContext === "function") {
    return globalThis.AudioContext;
  }
  const win = window as unknown as {
    webkitAudioContext?: AudioContextConstructor;
  };
  return win.webkitAudioContext ?? null;
}

export class VendingAudioEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private muted: boolean;

  constructor(initialSoundEnabled: boolean) {
    this.muted = !initialSoundEnabled;
  }

  isMuted(): boolean {
    return this.muted;
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    if (!this.muted) {
      this.click();
    }
    return this.muted;
  }

  private ensureContext(): AudioContext | null {
    if (this.muted) return null;
    try {
      if (!this.ctx) {
        const Ctor = getAudioContextClass();
        if (!Ctor) return null;
        this.ctx = new Ctor();
      }
      if (this.ctx.state === "suspended") {
        void this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const len = ctx.sampleRate;
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  private tone(
    freq: number,
    duration: number,
    type: OscillatorType,
    peakGain: number,
    rampFreq?: number,
    delay = 0
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (typeof rampFreq === "number") {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(1, rampFreq),
        now + duration
      );
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + Math.min(0.01, duration * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
  }

  private noise(
    duration: number,
    filterType: BiquadFilterType,
    frequency: number,
    peakGain: number,
    delay = 0,
    q = 1
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = this.getNoiseBuffer(ctx);

    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(frequency, now);
    filter.Q.setValueAtTime(q, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(Math.max(0.0001, peakGain), now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + duration + 0.02);
    src.onended = () => {
      src.disconnect();
      filter.disconnect();
      gain.disconnect();
    };
  }

  coin(): void {
    this.tone(2637, 0.3, "sine", 0.14);
    this.tone(3520, 0.4, "sine", 0.1, undefined, 0.07);
    this.tone(5274, 0.2, "triangle", 0.04, undefined, 0.07);
  }

  drop(): void {
    this.tone(1400, 0.12, "triangle", 0.08);
    this.tone(900, 0.14, "triangle", 0.07, undefined, 0.09);
  }

  click(): void {
    this.tone(900, 0.05, "square", 0.05, 450);
    this.noise(0.03, "highpass", 3000, 0.1);
  }

  buzz(): void {
    this.tone(120, 0.28, "sawtooth", 0.12);
    this.tone(126, 0.28, "square", 0.05);
  }

  tick(freq: number): void {
    this.tone(freq, 0.07, "triangle", 0.07);
  }

  thud(strength: number): void {
    const k = Math.max(0.05, strength);
    this.tone(150, 0.2, "sine", 0.55 * k, 42);
    this.noise(0.12, "lowpass", 500, 0.45 * k);
  }

  take(): void {
    this.noise(0.07, "highpass", 1500, 0.14);
    this.tone(300, 0.1, "triangle", 0.1, 520);
  }

  rattle(row: number): void {
    const step = row < 2 ? 0.085 : 0.07;
    for (let i = 0; i < 7; i += 1) {
      if (row < 2) {
        this.noise(0.05, "bandpass", 1500 + Math.random() * 2500, 0.12, i * step, 3);
      } else {
        this.noise(0.045, "highpass", 4500, 0.1, i * step);
      }
    }
  }

  motor(duration: number): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(55, now);
    osc.frequency.linearRampToValueAtTime(82, now + duration * 0.3);
    osc.frequency.linearRampToValueAtTime(60, now + duration);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.setValueAtTime(420, now);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(0.2, now + 0.08);
    masterGain.gain.setValueAtTime(0.2, now + Math.max(0.09, duration - 0.1));
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const lfo = ctx.createOscillator();
    lfo.frequency.setValueAtTime(16, now);
    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(0.09, now);
    lfo.connect(lfoGain);
    lfoGain.connect(masterGain.gain);

    osc.connect(lowpass);
    lowpass.connect(masterGain);
    masterGain.connect(ctx.destination);

    osc.start(now);
    lfo.start(now);
    osc.stop(now + duration + 0.03);
    lfo.stop(now + duration + 0.03);

    osc.onended = () => {
      osc.disconnect();
      lfo.disconnect();
      lfoGain.disconnect();
      lowpass.disconnect();
      masterGain.disconnect();
    };

    const tickCount = Math.floor(duration / 0.07);
    for (let i = 0; i < tickCount; i += 1) {
      this.noise(0.025, "bandpass", 1800, 0.06, i * 0.07, 2);
    }
  }

  dispose(): void {
    const ctx = this.ctx;
    this.ctx = null;
    this.noiseBuffer = null;
    if (ctx && ctx.state !== "closed") {
      void ctx.close().catch(() => {});
    }
  }
}
