import React from 'react';
import { YALDA_CONFIG } from '../config/yaldaConfig';
import { PersianArchCrest, PomegranateEmblem, ShamsehEmblem, SoundOffIcon, SoundOnIcon } from './YaldaIcons';

interface SealedCurtainProps {
  onOpen: () => void;
  isUnsealing: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const SealedCurtain: React.FC<SealedCurtainProps> = ({
  onOpen,
  isUnsealing,
  soundEnabled,
  onToggleSound,
}) => {
  return (
    <div
      className={`fixed inset-0 z-30 flex flex-col items-center justify-center p-5 md:p-8 transition-all duration-700 ease-out ${
        isUnsealing ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
      data-testid="sealed-curtain"
    >
      {/* Subtle sound toggle in top corner */}
      <div className="fixed top-5 left-5 z-40">
        <button
          type="button"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'قطع موسیقی آرام یلدا' : 'پخش موسیقی آرام یلدا'}
          aria-pressed={soundEnabled}
          className="inline-flex items-center gap-2 rounded-full border border-amber-200/20 bg-white/[0.04] px-3.5 py-2 text-xs text-amber-100/85 backdrop-blur-md transition-colors duration-200 hover:border-amber-200/45 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/70 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {soundEnabled ? <SoundOnIcon className="w-4 h-4 text-amber-200 shrink-0" /> : <SoundOffIcon className="w-4 h-4 text-amber-100/75 shrink-0" />}
          <span>{soundEnabled ? 'موسیقی روشن' : 'پخش موسیقی'}</span>
        </button>
      </div>

      <div className="glass-seal relative flex w-full max-w-lg flex-col items-center rounded-3xl px-8 py-12 text-center md:px-12 md:py-14">
        {/* Corner hairline accents */}
        <span className="pointer-events-none absolute top-4 right-4 h-6 w-6 border-t border-r border-amber-200/35" aria-hidden="true" />
        <span className="pointer-events-none absolute top-4 left-4 h-6 w-6 border-t border-l border-amber-200/35" aria-hidden="true" />
        <span className="pointer-events-none absolute bottom-4 right-4 h-6 w-6 border-b border-r border-amber-200/35" aria-hidden="true" />
        <span className="pointer-events-none absolute bottom-4 left-4 h-6 w-6 border-b border-l border-amber-200/35" aria-hidden="true" />

        <PersianArchCrest className="mb-3 h-9 w-48 opacity-85" />
        <p className="mb-5 text-xs tracking-wide text-amber-200/80">
          {YALDA_CONFIG.DATE_LABEL}
        </p>

        {/* Shamseh & Pomegranate wax seal centerpiece */}
        <div className="relative mb-8 flex h-44 w-44 items-center justify-center md:h-48 md:w-48">
          <div className="absolute inset-0 rounded-full bg-rose-700/18 blur-2xl" aria-hidden="true" />
          <ShamsehEmblem className="animate-shamseh-drift absolute inset-0 h-full w-full" />
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-amber-200/35 bg-gradient-to-br from-rose-900/90 via-rose-950/95 to-[#12040a] shadow-[0_0_28px_rgba(225,29,72,0.32)]">
            <PomegranateEmblem className="h-12 w-12" />
          </div>
        </div>

        <h1 className="font-poetry mb-3 text-4xl font-bold leading-snug text-gold-gradient md:text-5xl [text-wrap:balance]">
          یلدات مبارک، ریحان
        </h1>

        <p className="mb-9 max-w-sm text-base leading-relaxed text-amber-50/82 md:text-lg">
          {YALDA_CONFIG.SEAL_MOTTO}
        </p>

        <button
          type="button"
          onClick={onOpen}
          className="group relative inline-flex min-h-[48px] items-center justify-center rounded-xl border border-amber-200/50 bg-gradient-to-l from-rose-800/90 via-rose-700/90 to-rose-800/90 px-9 py-3 text-sm font-medium text-amber-50 shadow-[0_12px_32px_-12px_rgba(225,29,72,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-200/80 hover:from-rose-700 hover:to-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/80 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>دیدن یادگاری</span>
        </button>

        <p className="mt-7 text-xs text-amber-100/60">
          {YALDA_CONFIG.SEAL_DEDICATION}
        </p>
      </div>
    </div>
  );
};
