import React, { useEffect, useRef, useState } from 'react';
import { YALDA_CONFIG } from '../config/yaldaConfig';
import type { HafezGhazal } from '../data/hafezPool';
import { drawJoyfulFal } from '../utils/hafezService';
import { formatFalForCopy, toPersianDigits } from '../utils/yaldaLogic';
import {
  CheckIcon,
  CopyIcon,
  DiamondDivider,
  DivanBookEmblem,
  RefreshIcon,
  ShamsehEmblem,
} from './YaldaIcons';

interface HafezPavilionProps {
  onPlayChime: (variant: 'reveal') => void;
  onCopyText: (text: string, successMessage: string) => Promise<void>;
}

type DivinationPhase = 'idle' | 'spinning' | 'revealed';

export const HafezPavilion: React.FC<HafezPavilionProps> = ({
  onPlayChime,
  onCopyText,
}) => {
  const [phase, setPhase] = useState<DivinationPhase>('idle');
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);
  const [ghazal, setGhazal] = useState<HafezGhazal | null>(null);
  const [justCopied, setJustCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleDrawFal = async () => {
    if (phase === 'spinning') {
      return;
    }
    setPhase('spinning');
    setJustCopied(false);

    const drawPromise = drawJoyfulFal(currentIndex);
    const delayMs = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 250 : 1800;

    timerRef.current = window.setTimeout(async () => {
      const result = await drawPromise;
      setGhazal(result.ghazal);
      setCurrentIndex(result.index);
      setPhase('revealed');
      onPlayChime('reveal');
    }, delayMs);
  };

  const handleCopyFal = async () => {
    if (!ghazal) {
      return;
    }
    const text = formatFalForCopy(ghazal, YALDA_CONFIG.SENDER_NAME);
    await onCopyText(text, 'متن فال حافظ با موفقیت کپی شد');
    setJustCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => setJustCopied(false), 2400);
  };

  return (
    <section
      id="hafez"
      aria-labelledby="hafez-heading"
      className="w-full py-12 md:py-20"
    >
      <div className="mb-8 flex flex-col items-center text-center">
        <p className="mb-2 text-xs text-amber-200/75">
          دیوان حافظ · گزینش غزل‌های امیدبخش
        </p>
        <h2
          id="hafez-heading"
          className="font-poetry text-[clamp(1.9rem,3.6vw,2.9rem)] font-bold text-gold-gradient [text-wrap:balance]"
        >
          فال حافظ — نیت و گشایش
        </h2>
      </div>

      <div className="glass-panel relative overflow-hidden rounded-3xl px-6 py-10 sm:px-10 sm:py-12 md:px-14 md:py-14">
        {/* Corner hairline frames */}
        <span className="pointer-events-none absolute top-5 right-5 h-7 w-7 border-t border-r border-amber-200/25" aria-hidden="true" />
        <span className="pointer-events-none absolute top-5 left-5 h-7 w-7 border-t border-l border-amber-200/25" aria-hidden="true" />
        <span className="pointer-events-none absolute bottom-5 right-5 h-7 w-7 border-b border-r border-amber-200/25" aria-hidden="true" />
        <span className="pointer-events-none absolute bottom-5 left-5 h-7 w-7 border-b border-l border-amber-200/25" aria-hidden="true" />

        {phase === 'idle' && (
          <div className="mx-auto flex max-w-xl flex-col items-center py-6 text-center md:py-10">
            <DivanBookEmblem className="mb-6 h-16 w-16 md:h-20 md:w-20" />
            <p className="mb-8 text-base leading-loose text-amber-50/86 md:text-lg">
              چشمان خود را ببندید، نیتی کنید و دکمه زیر را لمس نمایید تا پیامی روشن از لسان‌الغیب برایتان گشوده شود.
            </p>
            <button
              type="button"
              onClick={handleDrawFal}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-amber-200/50 bg-gradient-to-l from-rose-800/90 via-rose-700/90 to-rose-800/90 px-8 py-3 text-sm font-medium text-amber-50 shadow-[0_12px_32px_-12px_rgba(225,29,72,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-200/80 hover:from-rose-700 hover:to-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/80 whitespace-nowrap shrink-0 cursor-pointer"
            >
              دریافت فال و پیام یلدا
            </button>
          </div>
        )}

        {phase === 'spinning' && (
          <div
            className="mx-auto flex max-w-md flex-col items-center py-10 text-center"
            role="status"
            aria-live="polite"
            data-testid="fal-spinning"
          >
            <div className="relative mb-7 flex h-40 w-40 items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-amber-300/12 blur-2xl" aria-hidden="true" />
              <ShamsehEmblem className="animate-shamseh-divine h-40 w-40" />
            </div>
            <p className="font-poetry text-2xl text-amber-100">
              در حال گشایش دیوان حافظ
            </p>
            <p className="mt-2 text-xs text-amber-200/70">
              لحظه‌ای با نیت خویش همراه باشید
            </p>
          </div>
        )}

        {phase === 'revealed' && ghazal && (
          <div
            className="animate-stage-enter mx-auto max-w-3xl"
            data-testid="fal-result"
          >
            {/* Metadata & Ghazal title */}
            <div className="mb-8 text-center">
              <div className="mb-2 flex flex-wrap items-center justify-center gap-2 text-xs text-amber-200/82">
                <span className="tabular-nums">غزل {toPersianDigits(ghazal.number)}</span>
                <span aria-hidden="true">·</span>
                <span>{ghazal.sourceLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{ghazal.theme}</span>
              </div>
              <h3 className="font-poetry text-3xl font-bold text-gold-gradient md:text-4xl">
                {ghazal.title}
              </h3>
            </div>

            {/* Classical Bayt couplet layout */}
            <div className="space-y-4 py-2 md:space-y-5">
              {ghazal.couplets.map((couplet, idx) => (
                <div
                  key={`${ghazal.id}-${idx}`}
                  className="grid grid-cols-1 gap-1.5 border-b border-amber-200/10 pb-4 text-center last:border-b-0 md:grid-cols-2 md:gap-8 md:pb-5"
                >
                  <p className="font-poetry text-[1.42rem] leading-[1.9] text-amber-50/95 md:text-left md:text-[1.6rem]">
                    {couplet.first}
                  </p>
                  <p className="font-poetry text-[1.42rem] leading-[1.9] text-amber-50/95 md:text-right md:text-[1.6rem]">
                    {couplet.second}
                  </p>
                </div>
              ))}
            </div>

            <DiamondDivider className="my-8" />

            {/* Uplifting Interpretation */}
            <div className="mx-auto max-w-2xl text-center">
              <p className="mb-3 text-xs font-medium text-amber-200/85">
                تفسیر فال
              </p>
              <p className="text-[15px] leading-[2] text-amber-50/88 md:text-base">
                {ghazal.interpretation}
              </p>
            </div>

            {/* Action buttons */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={handleDrawFal}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-amber-200/45 bg-gradient-to-l from-rose-800/85 to-rose-700/85 px-6 py-2.5 text-sm font-medium text-amber-50 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-200/80 hover:from-rose-700 hover:to-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/80 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RefreshIcon className="h-4 w-4" />
                <span>فال دوباره</span>
              </button>

              <button
                type="button"
                onClick={handleCopyFal}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-amber-200/25 bg-white/[0.04] px-6 py-2.5 text-sm font-medium text-amber-100 transition-colors duration-200 hover:border-amber-200/50 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/70 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {justCopied ? (
                  <CheckIcon className="h-4 w-4 text-emerald-300" />
                ) : (
                  <CopyIcon className="h-4 w-4 text-amber-200" />
                )}
                <span>{justCopied ? 'کپی شد' : 'کپی متن فال'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
