import React, { useMemo, useRef, useState } from 'react';
import { YALDA_CONFIG } from '../config/yaldaConfig';
import { getSolsticeDaylightInfo, toPersianDigits } from '../utils/yaldaLogic';
import {
  ArrowDownIcon,
  DiamondDivider,
  PomegranateBranchCorner,
  YaldaSofrehVignette,
} from './YaldaIcons';

interface HeroPostcardProps {
  onJumpToFal: () => void;
}

export const HeroPostcard: React.FC<HeroPostcardProps> = ({ onJumpToFal }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState<{ rotateX: number; rotateY: number }>({
    rotateX: 0,
    rotateY: 0,
  });

  const solstice = useMemo(() => getSolsticeDaylightInfo(new Date()), []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const el = cardRef.current;
    if (!el) {
      return;
    }
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -relY * 3.5,
      rotateY: relX * 4,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <section
      id="message"
      aria-labelledby="postcard-heading"
      className="perspective-shell w-full pt-8 pb-16 md:pt-12 md:pb-24"
    >
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        }}
        className="glass-panel tilt-card relative overflow-hidden rounded-3xl px-6 py-10 sm:px-10 sm:py-12 md:px-14 md:py-16"
      >
        {/* Asymmetric botanical pomegranate corner motifs tucked clear of text */}
        <PomegranateBranchCorner className="pointer-events-none absolute top-0 right-0 h-28 w-28 -scale-x-100 opacity-50 sm:h-36 sm:w-36 md:h-40 md:w-40" />
        <PomegranateBranchCorner className="pointer-events-none absolute bottom-0 left-0 h-24 w-24 -scale-y-100 opacity-45 sm:h-32 sm:w-32" />

        {/* Asymmetric editorial grid */}
        <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Primary message column */}
          <div className="lg:col-span-8">
            <div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-amber-200/85">
              <span>{YALDA_CONFIG.POSTCARD_KICKER}</span>
              <span aria-hidden="true">·</span>
              <span>{YALDA_CONFIG.DATE_LABEL}</span>
            </div>

            <h1
              id="postcard-heading"
              className="font-poetry mb-6 text-[clamp(2.1rem,4.5vw,3.55rem)] font-bold leading-[1.35] text-gold-gradient [text-wrap:balance]"
            >
              {YALDA_CONFIG.POSTCARD_TITLE}
            </h1>

            <div className="max-w-2xl space-y-4 text-[15px] leading-[1.95] text-amber-50/90 md:text-base">
              <p>{YALDA_CONFIG.POSTCARD_MESSAGE}</p>
              <p className="text-amber-50/82">{YALDA_CONFIG.POSTCARD_SECOND_PARAGRAPH}</p>
            </div>

            <DiamondDivider className="my-8 max-w-md" />

            {/* Signature & primary action row */}
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-poetry text-2xl font-bold text-amber-100 md:text-3xl">
                  {YALDA_CONFIG.SENDER_NAME}
                </p>
                <p className="mt-1 text-xs text-amber-200/78">
                  {YALDA_CONFIG.SENDER_ROLE}
                </p>
              </div>

              <button
                type="button"
                onClick={onJumpToFal}
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-xl border border-amber-200/45 bg-gradient-to-l from-rose-800/85 to-rose-700/85 px-6 py-2.5 text-sm font-medium text-amber-50 shadow-[0_10px_28px_-12px_rgba(225,29,72,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-200/75 hover:from-rose-700 hover:to-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/80 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>دریافت فال حافظ</span>
                <ArrowDownIcon className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* End visual & Solstice daylight progression column */}
          <div className="flex flex-col justify-between gap-8 border-t border-amber-200/15 pt-8 lg:col-span-4 lg:border-t-0 lg:border-r lg:pr-10 lg:pt-0">
            {/* Rich Yalda Sofreh SVG illustration */}
            <div className="flex flex-col items-center justify-center py-1">
              <YaldaSofrehVignette className="w-full max-w-[270px] h-auto" />
              <p className="mt-2 text-center text-xs text-amber-200/75">
                انار · هندوانه · شمع · آجیل شب چله
              </p>
            </div>

            {/* Subtle unboxed Longest Night / Daylight indicator */}
            <div className="space-y-3 border-t border-amber-200/15 pt-6">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-xs text-amber-200/85">{solstice.label}</span>
                <span className="text-xs tabular-nums text-amber-100/82">
                  {toPersianDigits(solstice.daysToNowruz)} روز تا بهار
                </span>
              </div>

              <div
                className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/10"
                role="progressbar"
                aria-valuenow={solstice.daylightSharePercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="درصد روشنایی روز در تهران"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-l from-amber-200 via-amber-400 to-rose-500"
                  style={{ width: `${solstice.daylightSharePercent}%` }}
                />
              </div>

              <div className="space-y-1">
                <p className="text-xs leading-relaxed text-amber-50/84 tabular-nums">
                  {solstice.daylightDurationText}
                </p>
                <p className="text-xs leading-relaxed text-amber-50/84">
                  {solstice.growthNote}
                </p>
                <p className="text-[11px] text-amber-200/72 tabular-nums">
                  {solstice.nightDurationText} · برآورد خورشیدی برای تهران
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
