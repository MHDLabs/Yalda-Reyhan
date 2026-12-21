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
 * HTML5 audio playlist for Persian instrumental recordings.
 * Request versioning prevents stale play promises and events from reviving stopped audio.
 */
class PersianAudioPlayer {
  private audio: HTMLAudioElement | null = null;
  private activeTrackUrl: string | null = null;
  private trackIndex = 0;
  private requestVersion = 0;
  private isPlaying = false;
  private isLoading = false;
  private error: string | null = null;
  private consecutiveFailures = 0;
  private listeners = new Set<StateListener>();
  private readonly targetVolume = 0.58;
  private fadeTimer: number | null = null;

  private emit(): void {
    const snapshot = this.getState();
    for (const listener of this.listeners) listener(snapshot);
  }

  getState(): AudioPlayerState {
    const safeIndex =
      ((this.trackIndex % PERSIAN_AUDIO_TRACKS.length) + PERSIAN_AUDIO_TRACKS.length) %
      PERSIAN_AUDIO_TRACKS.length;
    return {
      isPlaying: this.isPlaying,
      isLoading: this.isLoading,
      trackIndex: safeIndex,
      track: PERSIAN_AUDIO_TRACKS[safeIndex],
      error: this.error,
    };
  }

  subscribe(listener: StateListener): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => this.listeners.delete(listener);
  }

  private clearFade(): void {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
  }

  private fadeVolumeTo(goal: number, durationMs: number, requestVersion: number): void {
    const audio = this.audio;
    if (!audio) return;
    this.clearFade();

    const startVolume = audio.volume;
    const steps = 14;
    const stepDuration = Math.max(20, Math.round(durationMs / steps));
    let currentStep = 0;

    let timerId = 0;
    timerId = window.setInterval(() => {
      if (requestVersion !== this.requestVersion) {
        window.clearInterval(timerId);
        if (this.fadeTimer === timerId) this.fadeTimer = null;
        return;
      }

      currentStep += 1;
      const progress = Math.min(1, currentStep / steps);
      audio.volume = Math.max(0, Math.min(1, startVolume + (goal - startVolume) * progress));
      if (currentStep >= steps) {
        window.clearInterval(timerId);
        if (this.fadeTimer === timerId) this.fadeTimer = null;
      }
    }, stepDuration);
    this.fadeTimer = timerId;
  }

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (this.audio) return this.audio;

    const audio = new Audio();
    audio.preload = 'none';
    audio.volume = 0.01;

    audio.addEventListener('waiting', () => {
      if (this.isPlaying && !audio.paused) {
        this.isLoading = true;
        this.emit();
      }
    });

    audio.addEventListener('playing', () => {
      if (!this.isPlaying || audio.paused) return;
      this.isLoading = false;
      this.error = null;
      this.consecutiveFailures = 0;
      this.emit();
    });

    audio.addEventListener('canplay', () => {
      if (!this.isPlaying || audio.paused) return;
      this.isLoading = false;
      this.emit();
    });

    audio.addEventListener('ended', () => {
      if (this.isPlaying && !audio.paused) {
        this.consecutiveFailures = 0;
        void this.nextTrack();
      }
    });

    audio.addEventListener('error', () => {
      if (!this.isPlaying || !this.isCurrentSource(audio)) return;

      this.consecutiveFailures += 1;
      if (this.consecutiveFailures < PERSIAN_AUDIO_TRACKS.length) {
        this.trackIndex = (this.trackIndex + 1) % PERSIAN_AUDIO_TRACKS.length;
        void this.loadAndPlayCurrent();
        return;
      }

      this.requestVersion += 1;
      this.clearFade();
      this.isPlaying = false;
      this.isLoading = false;
      this.error = 'پخش موسیقی در دسترس نیست؛ لطفاً اتصال اینترنت را بررسی کنید';
      audio.pause();
      this.emit();
    });

    this.audio = audio;
    return audio;
  }

  private isCurrentSource(audio: HTMLAudioElement): boolean {
    if (typeof window === 'undefined') return false;
    const currentUrl = new URL(this.getState().track.url, window.location.href).href;
    return audio.src === currentUrl;
  }

  private async loadAndPlayCurrent(): Promise<void> {
    const audio = this.ensureAudio();
    if (!audio) return;

    const requestVersion = ++this.requestVersion;
    const track = this.getState().track;

    this.clearFade();
    this.isPlaying = true;
    this.isLoading = true;
    this.error = null;
    this.emit();

    audio.pause();
    audio.volume = 0.01;

    if (this.activeTrackUrl !== track.url) {
      this.activeTrackUrl = track.url;
      audio.src = track.url;
      audio.load();
    }

    try {
      await audio.play();
      // A newer start, track change, or stop owns the audio element now.
      if (requestVersion !== this.requestVersion) return;
      if (!this.isPlaying) {
        audio.pause();
        return;
      }

      this.isLoading = false;
      this.emit();
      this.fadeVolumeTo(this.targetVolume, 650, requestVersion);
    } catch {
      if (requestVersion !== this.requestVersion) return;
      this.isPlaying = false;
      this.isLoading = false;
      this.error = 'برای شروع موسیقی دوباره روی دکمه پخش بزنید';
      audio.pause();
      this.emit();
    }
  }

  async start(): Promise<void> {
    this.consecutiveFailures = 0;
    await this.loadAndPlayCurrent();
  }

  stop(): void {
    this.requestVersion += 1;
    this.clearFade();
    this.isPlaying = false;
    this.isLoading = false;
    if (this.audio) {
      this.audio.pause();
      this.audio.volume = 0.01;
    }
    this.emit();
  }

  async nextTrack(): Promise<void> {
    this.consecutiveFailures = 0;
    this.trackIndex = (this.trackIndex + 1) % PERSIAN_AUDIO_TRACKS.length;
    await this.loadAndPlayCurrent();
  }

  async prevTrack(): Promise<void> {
    this.consecutiveFailures = 0;
    this.trackIndex =
      (this.trackIndex - 1 + PERSIAN_AUDIO_TRACKS.length) % PERSIAN_AUDIO_TRACKS.length;
    await this.loadAndPlayCurrent();
  }
}

export const yaldaMusic = new PersianAudioPlayer();
