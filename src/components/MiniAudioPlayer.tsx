import React from 'react';
import type { AudioPlayerState } from '../utils/audioChime';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  SoundOffIcon,
  SoundOnIcon,
} from './YaldaIcons';

interface MiniAudioPlayerProps {
  state: AudioPlayerState;
  onToggle: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export const MiniAudioPlayer: React.FC<MiniAudioPlayerProps> = ({
  state,
  onToggle,
  onNext,
  onPrev,
}) => {
  return (
    <div
      className="animate-stage-enter fixed right-4 bottom-4 left-4 z-40 mx-auto flex max-w-md items-center justify-between gap-3 rounded-2xl border border-amber-200/28 bg-[#1b050d]/92 px-4 py-2.5 shadow-[0_16px_42px_-12px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:left-auto sm:mx-0"
      role="region"
      aria-label="پخش‌کننده موسیقی سنتی ایرانی"
      data-testid="mini-audio-player"
    >
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-medium text-amber-100">
          {state.track.title}
        </p>
        <p className="truncate text-[11px] text-amber-200/72">
          {state.isLoading
            ? 'در حال بارگذاری موسیقی...'
            : `${state.track.instrument} · ${state.track.artist}`}
        </p>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={onPrev}
          aria-label="قطعه قبلی"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-amber-200/20 bg-white/[0.04] text-amber-100 transition-colors hover:border-amber-200/45 hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/80 cursor-pointer"
        >
          <ChevronRightIcon className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={onToggle}
          aria-label={state.isPlaying ? 'توقف موسیقی' : 'پخش موسیقی'}
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-amber-200/40 bg-rose-900/55 text-amber-50 transition-colors hover:border-amber-200/75 hover:bg-rose-800/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/80 cursor-pointer"
        >
          {state.isPlaying ? (
            <SoundOnIcon className="h-3.5 w-3.5 text-amber-200" />
          ) : (
            <SoundOffIcon className="h-3.5 w-3.5 text-amber-100/80" />
          )}
        </button>

        <button
          type="button"
          onClick={onNext}
          aria-label="قطعه بعدی"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-amber-200/20 bg-white/[0.04] text-amber-100 transition-colors hover:border-amber-200/45 hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/80 cursor-pointer"
        >
          <ChevronLeftIcon className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
