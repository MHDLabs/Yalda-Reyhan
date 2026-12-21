import React, { useState } from 'react';
import {
  PERSIAN_WISDOM_QUOTES,
  YALDA_TRADITIONS,
  type YaldaTradition,
} from '../config/yaldaConfig';
import { toPersianDigits } from '../utils/yaldaLogic';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DiamondDivider,
  PomegranateEmblem,
  ShahnamehScrollEmblem,
  SunMithraEmblem,
  TeaEstekanEmblem,
} from './YaldaIcons';

const renderTraditionIcon = (id: YaldaTradition['id']) => {
  switch (id) {
    case 'mithra':
      return <SunMithraEmblem className="h-12 w-12 md:h-14 md:w-14" />;
    case 'sofreh':
      return <PomegranateEmblem className="h-12 w-12 md:h-14 md:w-14" />;
    case 'poetry':
      return <ShahnamehScrollEmblem className="h-12 w-12 md:h-14 md:w-14" />;
    case 'hospitality':
      return <TeaEstekanEmblem className="h-12 w-12 md:h-14 md:w-14" />;
  }
};

export const YaldaTraditions: React.FC = () => {
  const [selectedId, setSelectedId] = useState<YaldaTradition['id']>('mithra');
  const [quoteIndex, setQuoteIndex] = useState<number>(0);

  const selected =
    YALDA_TRADITIONS.find((item) => item.id === selectedId) ?? YALDA_TRADITIONS[0];
  const activeQuote = PERSIAN_WISDOM_QUOTES[quoteIndex % PERSIAN_WISDOM_QUOTES.length];

  const handleNextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % PERSIAN_WISDOM_QUOTES.length);
  };

  const handlePrevQuote = () => {
    setQuoteIndex((prev) =>
      (prev - 1 + PERSIAN_WISDOM_QUOTES.length) % PERSIAN_WISDOM_QUOTES.length
    );
  };

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    let nextIndex: number;

    switch (event.key) {
      case 'ArrowLeft':
        nextIndex = (currentIndex + 1) % YALDA_TRADITIONS.length;
        break;
      case 'ArrowRight':
        nextIndex = (currentIndex - 1 + YALDA_TRADITIONS.length) % YALDA_TRADITIONS.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = YALDA_TRADITIONS.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const next = YALDA_TRADITIONS[nextIndex];
    setSelectedId(next.id);
    document.getElementById(`tradition-tab-${next.id}`)?.focus();
  };

  return (
    <section
      id="culture"
      aria-labelledby="culture-heading"
      className="w-full py-12 md:py-20"
    >
      <div className="mb-10 flex flex-col items-center text-center">
        <p className="mb-2 text-xs text-amber-200/80">
          میراث کهن ایرانی · فلسفه و نمادهای شب چله
        </p>
        <h2
          id="culture-heading"
          className="font-poetry text-[clamp(1.9rem,3.6vw,2.9rem)] font-bold text-gold-gradient [text-wrap:balance]"
        >
          قصه‌های قدیمی شب یلدا
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-amber-50/78 md:text-[15px]">
          از انار و حافظ تا دورهمی‌های گرم؛ هرکدوم از این رسم‌ها یه گوشه از زیبایی این شب رو با خودشون دارن.
        </p>
      </div>

      {/* Interactive tradition tab selector */}
      <div
        role="tablist"
        aria-label="بخش‌های فرهنگ شب یلدا"
        className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4"
      >
        {YALDA_TRADITIONS.map((item, index) => {
          const isActive = item.id === selectedId;
          return (
            <button
              key={item.id}
              id={`tradition-tab-${item.id}`}
              type="button"
              role="tab"
              tabIndex={isActive ? 0 : -1}
              aria-selected={isActive}
              aria-controls="tradition-panel"
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              onClick={() => setSelectedId(item.id)}
              className={`glass-panel flex min-h-[116px] flex-col items-center justify-center rounded-2xl px-4 py-5 text-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/80 ${
                isActive
                  ? 'border-amber-200/60 bg-white/[0.08] -translate-y-0.5'
                  : 'border-amber-200/18 opacity-85 hover:opacity-100 hover:border-amber-200/40 hover:-translate-y-0.5'
              }`}
            >
              <div className="mb-2.5">{renderTraditionIcon(item.id)}</div>
              <span className="font-poetry text-xl font-bold text-amber-100">
                {item.title}
              </span>
              <span className="mt-0.5 text-[11px] text-amber-200/72">
                {item.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active cultural story showcase */}
      <div
        id="tradition-panel"
        role="tabpanel"
        aria-labelledby={`tradition-tab-${selected.id}`}
        aria-live="polite"
        data-testid="tradition-panel"
        className="glass-panel rounded-3xl px-6 py-9 sm:px-10 sm:py-11 md:px-14"
      >
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-12 md:items-center md:gap-10">
          <div className="flex flex-col items-center justify-center md:col-span-3">
            {renderTraditionIcon(selected.id)}
            <span className="mt-3 text-center text-xs text-amber-200/75">
              {selected.subtitle}
            </span>
          </div>
          <div className="space-y-4 text-center md:col-span-9 md:border-r md:border-amber-200/15 md:pr-10 md:text-right">
            <h3 className="font-poetry text-3xl font-bold text-gold-gradient">
              {selected.title}
            </h3>
            <p className="text-[15px] leading-[1.95] text-amber-50/90 md:text-base">
              {selected.summary}
            </p>
            <p className="text-sm leading-[1.95] text-amber-50/78">
              {selected.detail}
            </p>
            <p className="pt-2 text-xs font-medium text-amber-200/85">
              {selected.symbolMeaning}
            </p>
          </div>
        </div>

        <DiamondDivider className="my-9" />

        {/* Classic Persian wisdom quote cycler */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 flex items-center justify-center gap-2 text-xs text-amber-200/80">
            <span>{activeQuote.poet}</span>
            <span aria-hidden="true">·</span>
            <span>{activeQuote.theme}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {toPersianDigits(quoteIndex + 1)} از {toPersianDigits(PERSIAN_WISDOM_QUOTES.length)}
            </span>
          </div>

          <div
            className="space-y-1 py-2"
            data-testid="wisdom-quote"
            aria-live="polite"
          >
            <p className="font-poetry text-2xl leading-relaxed text-amber-50/95 md:text-[1.7rem]">
              {activeQuote.first}
            </p>
            <p className="font-poetry text-2xl leading-relaxed text-amber-50/95 md:text-[1.7rem]">
              {activeQuote.second}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrevQuote}
              aria-label="بیت قبلی"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-200/22 bg-white/[0.04] text-amber-100 transition-colors hover:border-amber-200/50 hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/80 cursor-pointer"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNextQuote}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-amber-200/22 bg-white/[0.04] px-5 text-xs font-medium text-amber-100 transition-colors hover:border-amber-200/50 hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/80 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>بیت بعدی</span>
              <ChevronLeftIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
