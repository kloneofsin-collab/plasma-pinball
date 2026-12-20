/**
 * ChillBlazer Web Audio synthesizer:
 * Psychedelic warm cosmic synth, bubbling bong-lock chime,
 * cosmic cannon beam whoosh, and crisp arcade flipper/bumper SFX.
 */
export class ChillBlazerAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private muted = false;

  public unlock(): void {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.42;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.42, this.ctx.currentTime, 0.02);
    }
    return this.muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private tone(
    type: OscillatorType,
    freqStart: number,
    freqEnd: number,
    duration: number,
    gainVal: number,
    delay = 0
  ): void {
    if (this.muted || !this.ctx || !this.master) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freqStart), now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainVal, now + Math.min(0.015, duration * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public flipperUp(): void {
    this.unlock();
    this.tone("triangle", 190, 440, 0.065, 0.34);
    this.tone("sine", 95, 175, 0.05, 0.22);
  }

  public flipperDown(): void {
    this.tone("sine", 160, 82, 0.045, 0.14);
  }

  public bumperHit(idx: number): void {
    this.unlock();
    // Warm psychedelic pentatonic notes
    const scale = [330, 392, 440, 523.25, 659.25];
    const base = scale[idx % scale.length];
    this.tone("triangle", base * 1.15, base * 0.85, 0.14, 0.36);
    this.tone("sine", base * 2, base * 1.5, 0.11, 0.18, 0.01);
  }

  public slingshotHit(): void {
    this.unlock();
    this.tone("sawtooth", 260, 620, 0.085, 0.22);
    this.tone("triangle", 520, 310, 0.09, 0.2, 0.015);
  }

  public targetHit(count: number): void {
    this.unlock();
    const root = 392 * Math.pow(1.12246, count % 6);
    this.tone("triangle", root, root * 1.25, 0.14, 0.28);
    this.tone("sine", root * 2, root * 2.5, 0.18, 0.14, 0.02);
  }

  public bongLockChime(): void {
    this.unlock();
    // Bubbling water pops + lush cosmic emerald chord
    const bubbles = [280, 340, 420, 510, 620];
    bubbles.forEach((f, i) => {
      this.tone("sine", f * 0.72, f * 1.38, 0.075, 0.24, i * 0.055);
    });
    // Warm cosmic Maj9 shimmer
    const chord = [261.63, 329.63, 392.0, 493.88, 587.33];
    chord.forEach((f, i) => {
      this.tone("triangle", f, f * 1.01, 0.55, 0.15, 0.16 + i * 0.025);
    });
  }

  public cannonBeam(): void {
    this.unlock();
    // Sweeping plasma cannon beam whoosh
    this.tone("sawtooth", 760, 140, 0.34, 0.26);
    this.tone("sine", 110, 55, 0.38, 0.35);
    this.tone("triangle", 980, 1480, 0.22, 0.16, 0.04);
  }

  public cosmicRampWhoosh(): void {
    this.unlock();
    this.tone("sine", 240, 720, 0.28, 0.24);
    this.tone("triangle", 480, 960, 0.24, 0.16, 0.05);
  }

  public plungerLaunch(power: number): void {
    this.unlock();
    const p = Math.max(0.2, Math.min(1, power));
    this.tone("sawtooth", 110 + p * 80, 320 + p * 260, 0.22, 0.28);
    this.tone("sine", 85, 220 + p * 140, 0.24, 0.3);
  }

  public multiball(): void {
    this.unlock();
    this.bongLockChime();
    this.cannonBeam();
  }

  public ballSave(): void {
    this.unlock();
    this.tone("triangle", 330, 660, 0.18, 0.26);
    this.tone("sine", 440, 880, 0.24, 0.22, 0.09);
  }

  public drain(): void {
    this.tone("triangle", 260, 95, 0.38, 0.26);
    this.tone("sine", 150, 62, 0.42, 0.22, 0.05);
  }

  public nudge(): void {
    this.unlock();
    this.tone("sine", 120, 52, 0.1, 0.32);
  }
}
