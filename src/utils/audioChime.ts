interface MelodyNote {
  freq: number;
  delayBeats: number;
  duration: number;
  velocity: number;
  ornament?: boolean;
}

/**
 * Peaceful Persian-inspired melodic phrases (Dastgah Mahour / Esfahan warm winter contour in D).
 * Frequencies in Hz:
 * D3=146.83, A3=220.00, C4=261.63, D4=293.66, E4=329.63, F4=349.23,
 * G4=392.00, A4=440.00, Bb4=466.16, C5=523.25, D5=587.33
 */
const MELODY_PHRASES: readonly (readonly MelodyNote[])[] = [
  // Phrase 1: Gentle opening ascent
  [
    { freq: 293.66, delayBeats: 0, duration: 2.8, velocity: 0.72 },
    { freq: 349.23, delayBeats: 1.5, duration: 2.4, velocity: 0.6 },
    { freq: 440.0, delayBeats: 2.8, duration: 3.1, velocity: 0.76, ornament: true },
    { freq: 392.0, delayBeats: 4.5, duration: 2.2, velocity: 0.55 },
    { freq: 349.23, delayBeats: 5.8, duration: 2.4, velocity: 0.58 },
    { freq: 329.63, delayBeats: 7.0, duration: 2.6, velocity: 0.52 },
    { freq: 293.66, delayBeats: 8.6, duration: 4.0, velocity: 0.68 },
  ],
  // Phrase 2: Contemplative winter answer
  [
    { freq: 440.0, delayBeats: 0, duration: 2.6, velocity: 0.68 },
    { freq: 523.25, delayBeats: 1.4, duration: 2.5, velocity: 0.62 },
    { freq: 587.33, delayBeats: 2.9, duration: 3.5, velocity: 0.74, ornament: true },
    { freq: 523.25, delayBeats: 4.6, duration: 2.3, velocity: 0.54 },
    { freq: 466.16, delayBeats: 5.9, duration: 2.4, velocity: 0.52 },
    { freq: 440.0, delayBeats: 7.4, duration: 3.6, velocity: 0.66 },
  ],
  // Phrase 3: Soft descending cadence back home
  [
    { freq: 392.0, delayBeats: 0, duration: 2.6, velocity: 0.64 },
    { freq: 440.0, delayBeats: 1.2, duration: 2.2, velocity: 0.56 },
    { freq: 349.23, delayBeats: 2.5, duration: 2.7, velocity: 0.62 },
    { freq: 329.63, delayBeats: 4.0, duration: 2.3, velocity: 0.5 },
    { freq: 261.63, delayBeats: 5.3, duration: 2.5, velocity: 0.54 },
    { freq: 293.66, delayBeats: 6.9, duration: 4.4, velocity: 0.72, ornament: true },
  ],
];

class YaldaMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delaySend: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private isPlaying = false;
  private phraseTimer: number | null = null;
  private phraseIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') {
      return null;
    }
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) {
      return null;
    }

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      // Gentle master lowpass so every note stays silky and warm
      const masterFilter = this.ctx.createBiquadFilter();
      masterFilter.type = 'lowpass';
      masterFilter.frequency.value = 2600;
      masterFilter.Q.value = 0.7;

      // Spacious soft courtyard echo/reverb bus
      const delay = this.ctx.createDelay(1.0);
      delay.delayTime.value = 0.42;
      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 1500;
      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.36;
      const delayWet = this.ctx.createGain();
      delayWet.gain.value = 0.34;
      this.delaySend = this.ctx.createGain();
      this.delaySend.gain.value = 0.8;

      this.delaySend.connect(delay);
      delay.connect(delayFilter);
      delayFilter.connect(feedback);
      feedback.connect(delay);
      delayFilter.connect(delayWet);
      delayWet.connect(masterFilter);

      masterFilter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  private startDrone(ctx: AudioContext): void {
    if (this.droneOscs.length > 0 || !this.masterGain) {
      return;
    }

    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.value = 390;

    this.droneGain = ctx.createGain();
    this.droneGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    this.droneGain.gain.linearRampToValueAtTime(0.055, ctx.currentTime + 2.2);

    // Subtle slow breathing LFO
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.09;
    lfoGain.gain.value = 0.012;
    lfo.connect(lfoGain);
    lfoGain.connect(this.droneGain.gain);
    lfo.start();

    const droneFreqs = [146.83, 220.0]; // Warm D3 + A3 fifth drone
    this.droneOscs = droneFreqs.map((freq) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      osc.connect(droneFilter);
      osc.start();
      return osc;
    });
    this.droneOscs.push(lfo);

    droneFilter.connect(this.droneGain);
    this.droneGain.connect(this.masterGain);
  }

  private stopDrone(ctx: AudioContext): void {
    if (this.droneGain) {
      try {
        this.droneGain.gain.cancelScheduledValues(ctx.currentTime);
        this.droneGain.gain.setValueAtTime(Math.max(this.droneGain.gain.value, 0.0001), ctx.currentTime);
        this.droneGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.45);
      } catch {
        // Ignore scheduling errors on teardown
      }
    }
    const oldOscs = this.droneOscs;
    this.droneOscs = [];
    this.droneGain = null;
    window.setTimeout(() => {
      for (const osc of oldOscs) {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Already stopped
        }
      }
    }, 520);
  }

  private playPluck(
    ctx: AudioContext,
    freq: number,
    startTime: number,
    duration: number,
    velocity: number
  ): void {
    if (!this.masterGain || !this.delaySend) {
      return;
    }

    // Fundamental (warm triangle reminiscent of soft santur/setar body)
    const osc1 = ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, startTime);

    // Subtle octave shimmer (santur metallic course)
    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.18, startTime);
    osc2Gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 0.45);

    const noteFilter = ctx.createBiquadFilter();
    noteFilter.type = 'lowpass';
    noteFilter.frequency.setValueAtTime(Math.min(freq * 4.5, 2900), startTime);
    noteFilter.frequency.exponentialRampToValueAtTime(Math.max(freq * 1.4, 380), startTime + duration);

    const env = ctx.createGain();
    const peak = 0.085 * velocity;
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peak, startTime + 0.018);
    env.gain.exponentialRampToValueAtTime(peak * 0.35, startTime + 0.35);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc1.connect(noteFilter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(noteFilter);
    noteFilter.connect(env);
    env.connect(this.masterGain);
    env.connect(this.delaySend);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 0.05);
    osc2.stop(startTime + duration + 0.05);
  }

  private scheduleNextPhrase(): void {
    if (!this.isPlaying) {
      return;
    }
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    const phrase = MELODY_PHRASES[this.phraseIndex % MELODY_PHRASES.length];
    this.phraseIndex += 1;

    const beatSec = 0.72; // Calm ~83 BPM flowing ballad tempo
    const startBase = ctx.currentTime + 0.08;
    let maxEndBeats = 0;

    for (const note of phrase) {
      const noteTime = startBase + note.delayBeats * beatSec;
      this.playPluck(ctx, note.freq, noteTime, note.duration, note.velocity);

      // Gentle double-strike santur grace ornament (ریز ملایم)
      if (note.ornament) {
        this.playPluck(ctx, note.freq, noteTime + 0.14, note.duration * 0.72, note.velocity * 0.45);
      }

      if (note.delayBeats + note.duration > maxEndBeats) {
        maxEndBeats = note.delayBeats + note.duration;
      }
    }

    // Rest warmly for ~1.8s between phrases before looping
    const nextMs = Math.max(4000, Math.round((maxEndBeats * beatSec + 0.9) * 1000));
    this.phraseTimer = window.setTimeout(() => {
      this.scheduleNextPhrase();
    }, nextMs);
  }

  start(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.isPlaying) {
      return;
    }
    this.isPlaying = true;
    this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), ctx.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(0.85, ctx.currentTime + 0.6);

    this.startDrone(ctx);
    this.scheduleNextPhrase();
  }

  stop(): void {
    this.isPlaying = false;
    if (this.phraseTimer !== null) {
      window.clearTimeout(this.phraseTimer);
      this.phraseTimer = null;
    }
    if (!this.ctx || !this.masterGain) {
      return;
    }
    try {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), this.ctx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.35);
    } catch {
      // Ignore teardown errors
    }
    this.stopDrone(this.ctx);
  }

  playChime(variant: 'unseal' | 'reveal' | 'blessing' = 'unseal'): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) {
      return;
    }
    if (this.masterGain.gain.value < 0.1) {
      this.masterGain.gain.setValueAtTime(0.75, ctx.currentTime);
    }

    const frequencies =
      variant === 'unseal'
        ? [293.66, 440.0, 587.33]
        : variant === 'reveal'
        ? [349.23, 440.0, 587.33, 698.46]
        : [392.0, 587.33];

    const now = ctx.currentTime;
    frequencies.forEach((freq, idx) => {
      this.playPluck(ctx, freq, now + idx * 0.11, 2.0, 0.72);
    });
  }
}

export const yaldaMusic = new YaldaMusicEngine();

export function playGentleChime(variant: 'unseal' | 'reveal' | 'blessing' = 'unseal'): void {
  yaldaMusic.playChime(variant);
}
