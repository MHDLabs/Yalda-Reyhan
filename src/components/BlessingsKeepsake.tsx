import React from 'react';
import { YALDA_BLESSINGS, YALDA_CONFIG, type YaldaBlessing } from '../config/yaldaConfig';
import {
  areAllBlessingsDiscovered,
  countDiscoveredBlessings,
  toPersianDigits,
} from '../utils/yaldaLogic';
import {
  CopyIcon,
  DiamondDivider,
  LanternCandleEmblem,
  PomegranateEmblem,
  WatermelonEmblem,
} from './YaldaIcons';

interface BlessingsKeepsakeProps {
  discoveredIds: string[];
  activeId: YaldaBlessing['id'] | null;
  onSelectBlessing: (id: YaldaBlessing['id']) => void;
  onShareLink: () => Promise<void>;
}

const renderEmblem = (id: YaldaBlessing['id']) => {
  switch (id) {
    case 'pomegranate':
      return <PomegranateEmblem className="h-14 w-14 md:h-16 md:w-16" />;
    case 'candle':
      return <LanternCandleEmblem className="h-14 w-14 md:h-16 md:w-16" />;
    case 'watermelon':
      return <WatermelonEmblem className="h-14 w-14 md:h-16 md:w-16" />;
  }
};

export const BlessingsKeepsake: React.FC<BlessingsKeepsakeProps> = ({
  discoveredIds,
  activeId,
  onSelectBlessing,
  onShareLink,
}) => {
  const discoveredCount = countDiscoveredBlessings(discoveredIds);
  const allFound = areAllBlessingsDiscovered(discoveredIds, YALDA_BLESSINGS.length);
  const activeBlessing = YALDA_BLESSINGS.find((item) => item.id === activeId) ?? null;

  return (
    <>
      <section
        id="blessings"
        aria-labelledby="blessings-heading"
        className="w-full py-12 md:py-20"
      >
        <div className="mb-10 flex flex-col items-center text-center">
          <p className="mb-2 text-xs text-amber-200/75 tabular-nums">
            سفر یلدایی · {toPersianDigits(discoveredCount)} از {toPersianDigits(YALDA_BLESSINGS.length)} نشان گشوده شد
          </p>
          <h2
            id="blessings-heading"
            className="font-poetry text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold text-gold-gradient [text-wrap:balance]"
          >
            از دل تاریکی، روشنایی می‌رسه
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-amber-50/76 md:text-[15px]">
            برای خواندن هر یک از آرزوهای یلدا، روی نشانه‌های زیر لمس کنید.
          </p>
        </div>

        {/* 3 balanced interactive emblem buttons */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {YALDA_BLESSINGS.map((item) => {
            const isActive = activeId === item.id;
            const isDiscovered = discoveredIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectBlessing(item.id)}
                aria-expanded={isActive}
                className={`glass-panel group flex min-h-[176px] flex-col items-center justify-center rounded-2xl px-6 py-8 text-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/80 ${
                  isActive
                    ? 'border-amber-200/60 bg-white/[0.08] -translate-y-0.5'
                    : isDiscovered
                    ? 'border-amber-200/35 hover:border-amber-200/55 hover:-translate-y-0.5'
                    : 'hover:border-amber-200/40 hover:-translate-y-0.5'
                }`}
              >
                <div className="mb-4 transition-transform duration-200 group-hover:scale-105">
                  {renderEmblem(item.id)}
                </div>
                <span className="font-poetry text-2xl font-bold text-amber-100">
                  {item.title}
                </span>
                <span className="mt-1 text-xs text-amber-200/75">
                  {item.subtitle}
                </span>
                <span className="mt-3 text-[11px] text-amber-100/55">
                  {isActive ? 'در حال نمایش' : isDiscovered ? 'گشوده شده' : 'لمس برای گشایش'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active wish reveal */}
        {activeBlessing && (
          <div
            className="animate-stage-enter mx-auto mt-8 max-w-2xl border-t border-b border-amber-200/20 py-8 text-center"
            role="region"
            aria-live="polite"
            data-testid="active-blessing-wish"
          >
            <p className="mb-2 text-xs text-amber-200/80">
              {activeBlessing.title} · {activeBlessing.subtitle}
            </p>
            <p className="text-[15px] leading-[2] text-amber-50/90 md:text-base">
              {activeBlessing.wish}
            </p>
            <p className="font-poetry mt-4 text-xl text-amber-200/95">
              {activeBlessing.closingLine}
            </p>
          </div>
        )}

        {/* Unifying closing note when all 3 are opened */}
        {allFound && (
          <div
            className="mx-auto mt-6 max-w-2xl text-center"
            data-testid="all-blessings-complete"
          >
            <p className="text-sm leading-relaxed text-amber-200/90">
              هر سه آرزو رو پیدا کردی؛ امیدوارم روزهات پر از اتفاق‌های خوب، خیال راحت و خنده‌های از ته دل باشه، ریحان.
            </p>
          </div>
        )}
      </section>

      {/* Minimalist footer */}
      <footer className="mt-8 pb-14 text-center">
        <DiamondDivider className="mb-8" />
        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
          <div className="flex flex-col items-center gap-1.5 sm:items-start">
            <p className="text-xs leading-relaxed text-amber-100/72">
              {YALDA_CONFIG.CREDIT_TEXT}
            </p>
            <div className="flex flex-col items-center gap-0.5 text-[11px] font-medium tracking-wide text-amber-200/80 sm:items-start" dir="ltr">
              <span>From Mahdi</span>
              <span className="text-amber-100/65">To Qween Reyhan♕</span>
            </div>
            <a
              href={YALDA_CONFIG.GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-amber-200/75 underline decoration-amber-200/30 underline-offset-4 transition-colors hover:text-amber-100 hover:decoration-amber-200/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/75"
              dir="ltr"
            >
              github.com/MHDLabs/Yalda-Friends
            </a>
          </div>

          <button
            type="button"
            onClick={onShareLink}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-amber-200/25 bg-white/[0.04] px-5 py-2 text-xs font-medium text-amber-100 transition-colors duration-200 hover:border-amber-200/50 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/75 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <CopyIcon className="h-3.5 w-3.5 text-amber-200" />
            <span>کپی لینک یادگاری</span>
          </button>
        </div>
      </footer>
    </>
  );
};
