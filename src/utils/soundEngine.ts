/**
 * Crisp Web Audio API foley synthesizer for flat 2D newspaper/comic interactions.
 * Produces snappy paper-flick, ink-pop, rubber-stamp, and pencil-tick sounds
 * with zero external audio assets.
 */

type SoundKind = 'stage-up' | 'stage-down' | 'stamp' | 'tick' | 'paper-tab' | 'pop';

class ComicSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private lastStageSoundAt = 0;

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {
        // Browser may require a direct user gesture before audio unlocks.
      });
    }
    return this.ctx;
  }

  public unlock(): void {
    const ctx = this.ensureContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    if (next) {
      this.unlock();
      this.play('pop');
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public playStageTransition(stageIndex: number, direction: 'up' | 'down'): void {
    const nowMs = Date.now();
    if (nowMs - this.lastStageSoundAt < 140) return;
    this.lastStageSoundAt = nowMs;

    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;

    const t = ctx.currentTime;

    // 1. Short crisp newsprint flick (bandpass-filtered noise burst, ~45ms)
    const bufferSize = Math.floor(ctx.sampleRate * 0.048);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = Math.pow(1 - i / bufferSize, 1.8);
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(direction === 'up' ? 1850 + stageIndex * 220 : 1400, t);
    filter.Q.setValueAtTime(1.4, t);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.14, t);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, t + 0.048);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(t);

    // 2. Snappy comic ink-pop pitch sweep (woody cartoon snap)
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'triangle';

    const stageFreqs = [320, 415, 523, 659];
    const targetFreq = stageFreqs[Math.max(0, Math.min(3, stageIndex))];
    const startFreq = direction === 'up' ? targetFreq * 0.68 : targetFreq * 1.28;

    osc.frequency.setValueAtTime(startFreq, t);
    osc.frequency.exponentialRampToValueAtTime(targetFreq, t + 0.055);
    osc.frequency.exponentialRampToValueAtTime(targetFreq * 0.92, t + 0.11);

    oscGain.gain.setValueAtTime(0.001, t);
    oscGain.gain.linearRampToValueAtTime(0.16, t + 0.012);
    oscGain.gain.exponentialRampToValueAtTime(0.001, t + 0.115);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.12);
  }

  public play(kind: SoundKind): void {
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;

    const t = ctx.currentTime;

    if (kind === 'stage-up') {
      this.playStageTransition(2, 'up');
      return;
    }
    if (kind === 'stage-down') {
      this.playStageTransition(1, 'down');
      return;
    }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (kind === 'stamp') {
      // Tactile rubber-stamp thud + crisp click
      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, t);
      osc.frequency.exponentialRampToValueAtTime(92, t + 0.065);
      gain.gain.setValueAtTime(0.14, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.075);
      return;
    }

    if (kind === 'tick') {
      // Crisp pen check-mark tick
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, t);
      osc.frequency.exponentialRampToValueAtTime(780, t + 0.055);
      gain.gain.setValueAtTime(0.11, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.065);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.07);
      return;
    }

    if (kind === 'paper-tab') {
      // Quick page-flip tick
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(340, t);
      osc.frequency.exponentialRampToValueAtTime(480, t + 0.045);
      gain.gain.setValueAtTime(0.09, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.06);
      return;
    }

    // Default crisp bubble pop
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, t);
    osc.frequency.exponentialRampToValueAtTime(660, t + 0.05);
    gain.gain.setValueAtTime(0.1, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.065);
  }
}

export const soundEngine = new ComicSoundEngine();
