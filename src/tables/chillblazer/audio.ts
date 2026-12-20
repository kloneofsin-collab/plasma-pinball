/**
 * ChillBlazer Web Audio synthesizer:
 * Lively arcade bumper bells, ascending synth target chimes, bubbling bong-lock chime,
 * green laser zap + triple enemy explosion SFX, and punchy flipper/slingshot hits.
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
      this.master.gain.value = this.muted ? 0 : 0.44;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.44, this.ctx.currentTime, 0.02);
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
    g.gain.linearRampToValueAtTime(gainVal, now + Math.min(0.012, duration * 0.22));
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public flipperUp(): void {
    this.unlock();
    this.tone("triangle", 200, 460, 0.065, 0.34);
    this.tone("sine", 95, 185, 0.05, 0.24);
  }

  public flipperDown(): void {
    this.tone("sine", 160, 82, 0.045, 0.14);
  }

  public bumperHit(idx: number): void {
    this.unlock();
    // Punchy arcade bell + cosmic synth harmonic
    const scale = [349.23, 440, 523.25, 587.33, 659.25, 783.99];
    const base = scale[idx % scale.length];
    this.tone("triangle", base * 1.25, base * 0.92, 0.14, 0.38);
    this.tone("sine", base * 2, base * 1.96, 0.18, 0.22, 0.008);
    this.tone("square", base * 0.5, base * 0.38, 0.06, 0.12);
  }

  public slingshotHit(): void {
    this.unlock();
    this.tone("sawtooth", 280, 680, 0.085, 0.24);
    this.tone("triangle", 540, 320, 0.09, 0.22, 0.015);
  }

  public targetHit(count: number): void {
    this.unlock();
    // Crisp ascending musical chime per target hit
    const notes = [440, 493.88, 554.37, 659.25, 739.99, 880, 987.77, 1108.73];
    const root = notes[count % notes.length];
    this.tone("triangle", root, root * 1.18, 0.14, 0.3);
    this.tone("sine", root * 2, root * 2.25, 0.2, 0.18, 0.015);
  }

  public enemyHit(idx: number): void {
    this.unlock();
    // Crunchy metallic drone hit + descending zap
    const base = 240 + idx * 45;
    this.tone("sawtooth", base * 1.8, base * 0.65, 0.14, 0.28);
    this.tone("square", base, base * 0.45, 0.11, 0.18, 0.02);
  }

  public laserZapEnemies(count: number): void {
    this.unlock();
    // Sweeping green laser beam discharge
    this.tone("sawtooth", 1480, 220, 0.36, 0.3);
    this.tone("sine", 140, 48, 0.42, 0.36);
    this.tone("triangle", 980, 1760, 0.22, 0.2, 0.03);
    // Rapid-fire explosion pops for each destroyed enemy
    const n = Math.max(1, Math.min(3, count));
    for (let i = 0; i < n; i++) {
      const d = 0.07 + i * 0.085;
      this.tone("sawtooth", 340 + i * 70, 58, 0.2, 0.28, d);
      this.tone("triangle", 720 + i * 160, 1180 + i * 180, 0.16, 0.2, d + 0.02);
    }
  }

  public bongLockChime(): void {
    this.unlock();
    const bubbles = [280, 340, 420, 510, 620];
    bubbles.forEach((f, i) => {
      this.tone("sine", f * 0.72, f * 1.38, 0.075, 0.24, i * 0.055);
    });
    const chord = [261.63, 329.63, 392.0, 493.88, 587.33];
    chord.forEach((f, i) => {
      this.tone("triangle", f, f * 1.01, 0.55, 0.15, 0.16 + i * 0.025);
    });
  }

  public cannonBeam(): void {
    this.laserZapEnemies(3);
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
    this.laserZapEnemies(3);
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
