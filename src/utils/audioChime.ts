import { PERSIAN_AUDIO_TRACKS, type PersianAudioTrack } from '../config/yaldaConfig';

export interface AudioPlayerState {
  isPlaying: boolean;
  isLoading: boolean;
  trackIndex: number;
  track: PersianAudioTrack;
  error: string | null;
}

type StateListener = (state: AudioPlayerState) => void;

/**
 * Clean HTML5 Audio player streaming real classical Persian Santur & Tar recordings
 * with smooth volume fade, auto-advance playlist looping, and graceful fallback on errors.
 */
class PersianAudioPlayer {
  private audio: HTMLAudioElement | null = null;
  private fadeTimer: number | null = null;
  private trackIndex = 0;
  private isPlaying = false;
  private isLoading = false;
  private error: string | null = null;
  private consecutiveFailures = 0;
  private listeners = new Set<StateListener>();
  private readonly targetVolume = 0.58;

  private emit(): void {
    const snapshot = this.getState();
    for (const listener of this.listeners) {
      listener(snapshot);
    }
  }

  getState(): AudioPlayerState {
    const safeIdx =
      ((this.trackIndex % PERSIAN_AUDIO_TRACKS.length) + PERSIAN_AUDIO_TRACKS.length) %
      PERSIAN_AUDIO_TRACKS.length;
    return {
      isPlaying: this.isPlaying,
      isLoading: this.isLoading,
      trackIndex: safeIdx,
      track: PERSIAN_AUDIO_TRACKS[safeIdx],
      error: this.error,
    };
  }

  subscribe(listener: StateListener): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private clearFade(): void {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
  }

  private fadeVolumeTo(goal: number, durationMs = 550, onDone?: () => void): void {
    const audio = this.audio;
    if (!audio) {
      onDone?.();
      return;
    }
    this.clearFade();
    const startVol = audio.volume;
    const steps = 14;
    const stepMs = Math.max(20, Math.round(durationMs / steps));
    let current = 0;

    this.fadeTimer = window.setInterval(() => {
      current += 1;
      const ratio = Math.min(1, current / steps);
      audio.volume = Math.max(0, Math.min(1, startVol + (goal - startVol) * ratio));
      if (current >= steps) {
        this.clearFade();
        onDone?.();
      }
    }, stepMs);
  }

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') {
      return null;
    }
    if (this.audio) {
      return this.audio;
    }
    const audio = new Audio();
    audio.preload = 'none';
    audio.crossOrigin = 'anonymous';
    audio.volume = 0;

    audio.addEventListener('waiting', () => {
      if (this.isPlaying) {
        this.isLoading = true;
        this.emit();
      }
    });

    audio.addEventListener('playing', () => {
      this.isLoading = false;
      this.error = null;
      this.consecutiveFailures = 0;
      this.emit();
    });

    audio.addEventListener('canplay', () => {
      this.isLoading = false;
      this.emit();
    });

    audio.addEventListener('ended', () => {
      this.consecutiveFailures = 0;
      void this.nextTrack();
    });

    audio.addEventListener('error', () => {
      if (!this.isPlaying) {
        return;
      }
      this.consecutiveFailures += 1;
      if (this.consecutiveFailures < PERSIAN_AUDIO_TRACKS.length) {
        this.trackIndex = (this.trackIndex + 1) % PERSIAN_AUDIO_TRACKS.length;
        void this.loadAndPlayCurrent();
      } else {
        this.isPlaying = false;
        this.isLoading = false;
        this.error = 'پخش موسیقی در حال حاضر ممکن نیست؛ اتصال اینترنت را بررسی کنید';
        this.emit();
      }
    });

    this.audio = audio;
    return audio;
  }

  private async loadAndPlayCurrent(): Promise<void> {
    const audio = this.ensureAudio();
    if (!audio) {
      return;
    }
    const track = this.getState().track;
    this.error = null;
    this.isLoading = true;
    this.isPlaying = true;
    this.emit();

    if (audio.src !== track.url) {
      audio.src = track.url;
      audio.load();
    }
    audio.volume = 0.01;

    try {
      await audio.play();
      this.fadeVolumeTo(this.targetVolume, 700);
    } catch {
      this.isPlaying = false;
      this.isLoading = false;
      this.error = 'برای شروع موسیقی دوباره روی دکمه پخش بزنید';
      this.emit();
    }
  }

  async start(): Promise<void> {
    this.consecutiveFailures = 0;
    await this.loadAndPlayCurrent();
  }

  stop(): void {
    this.isPlaying = false;
    this.isLoading = false;
    this.emit();
    const audio = this.audio;
    if (!audio) {
      return;
    }
    this.fadeVolumeTo(0, 320, () => {
      audio.pause();
    });
  }

  async nextTrack(): Promise<void> {
    this.trackIndex = (this.trackIndex + 1) % PERSIAN_AUDIO_TRACKS.length;
    await this.loadAndPlayCurrent();
  }

  async prevTrack(): Promise<void> {
    this.trackIndex =
      (this.trackIndex - 1 + PERSIAN_AUDIO_TRACKS.length) % PERSIAN_AUDIO_TRACKS.length;
    await this.loadAndPlayCurrent();
  }
}

export const yaldaMusic = new PersianAudioPlayer();

// Kept as a no-op helper so interaction call sites remain clean without cheesy synthetic chimes.
export function playGentleChime(_variant: 'unseal' | 'reveal' | 'blessing' = 'unseal'): void {
  // Real classical Persian recordings handle the musical atmosphere cleanly.
}
