import React, { useEffect, useState } from 'react';
import { CalendarDays, Clock3, Heart, Sparkles } from 'lucide-react';
import { toPersianDigits } from '../utils/yaldaLogic';
import {
  formatProjectCreationDate,
  getProjectElapsedDuration,
  PROJECT_BUILD_END_TIME,
  PROJECT_BUILD_FINISHED_AT,
  PROJECT_BUILD_STARTED_AT,
  PROJECT_BUILD_START_TIME,
  type ProjectElapsedDuration,
} from '../utils/projectTimeline';

const CREATION_DATE = formatProjectCreationDate();

export const ProjectColophon: React.FC = () => {
  const [elapsed, setElapsed] = useState<ProjectElapsedDuration>(() =>
    getProjectElapsedDuration()
  );

  useEffect(() => {
    const refreshElapsedTime = () => setElapsed(getProjectElapsedDuration());
    refreshElapsedTime();

    const intervalId = window.setInterval(refreshElapsedTime, 60_000);
    document.addEventListener('visibilitychange', refreshElapsedTime);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', refreshElapsedTime);
    };
  }, []);

  return (
    <section
      aria-labelledby="project-colophon-heading"
      className="relative isolate mb-8 mt-3 overflow-hidden rounded-[28px] border border-amber-200/20 bg-[#16050d]/75 px-5 py-8 shadow-[0_24px_80px_-38px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:px-8 md:py-10"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(190,18,60,0.17),transparent_62%)]" />
        <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full border border-amber-200/10" />
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-amber-200/[0.07]" />
        <div className="absolute -bottom-28 -left-24 h-64 w-64 rounded-full bg-amber-200/[0.035] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-3xl text-center">
        <div className="mx-auto mb-4 flex w-fit items-center gap-2 text-[11px] tracking-[0.08em] text-amber-200/70">
          <span className="h-px w-8 bg-gradient-to-l from-amber-200/55 to-transparent" />
          <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
          <span>یادداشت پایانی این شب</span>
          <span className="h-px w-8 bg-gradient-to-r from-amber-200/55 to-transparent" />
        </div>

        <h2
          id="project-colophon-heading"
          className="font-poetry text-[clamp(1.7rem,3.5vw,2.45rem)] font-bold text-gold-gradient [text-wrap:balance]"
        >
          ردّ این شب، در زمان می‌ماند
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-[2] text-amber-50/75 md:text-[15px]">
          این یادگاری در یک شب یلدایی ساخته شد؛ میان چند خط کد، کمی اعصاب‌خوردی از AI و
          صدای شکستن کیبورد. چند ساعت بیشتر طول نکشید، اما قرار است خاطره‌اش بماند.
        </p>

        <div className="mx-auto mt-7 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-amber-200/14 bg-white/[0.035] px-4 py-4">
            <CalendarDays aria-hidden="true" className="mx-auto mb-2 h-4 w-4 text-amber-200/80" />
            <p className="text-[11px] text-amber-100/60">تاریخ ساخت</p>
            <time
              className="mt-1 block text-base font-semibold tabular-nums text-amber-100"
              dateTime={PROJECT_BUILD_STARTED_AT}
            >
              {CREATION_DATE}
            </time>
          </div>

          <div className="rounded-2xl border border-amber-200/14 bg-white/[0.035] px-4 py-4">
            <Clock3 aria-hidden="true" className="mx-auto mb-2 h-4 w-4 text-amber-200/80" />
            <p className="text-[11px] text-amber-100/60">بازه ساخت · به وقت ایران</p>
            <p className="mt-1 text-base font-semibold tabular-nums text-amber-100">
              <time dateTime={PROJECT_BUILD_STARTED_AT}>{PROJECT_BUILD_START_TIME}</time>
              <span className="px-2 text-amber-200/45">—</span>
              <time dateTime={PROJECT_BUILD_FINISHED_AT}>{PROJECT_BUILD_END_TIME}</time>
            </p>
          </div>
        </div>

        <div
          className="mx-auto mt-5 max-w-xl rounded-2xl border border-amber-200/20 bg-[linear-gradient(145deg,rgba(255,255,255,0.055),rgba(190,18,60,0.07))] px-5 py-6 shadow-[inset_0_1px_0_rgba(255,248,240,0.08)]"
          aria-live="off"
        >
          <p className="text-xs text-amber-200/75">از آن شب تا همین لحظه</p>
          <div className="mt-1 flex items-baseline justify-center gap-2">
            <span className="font-poetry text-[clamp(3.5rem,11vw,5.25rem)] font-bold leading-none tabular-nums text-gold-gradient">
              {toPersianDigits(elapsed.days)}
            </span>
            <span className="font-poetry text-2xl font-bold text-amber-100">روز گذشته</span>
          </div>
          <p className="mt-3 text-sm tabular-nums text-amber-100/80">
            {toPersianDigits(elapsed.hours)} ساعت و {toPersianDigits(elapsed.minutes)} دقیقه
          </p>
          <p className="mt-2 text-[11px] leading-relaxed text-amber-100/55">
            شمارش با هر بار باز کردن صفحه، از همان ساعت شروع دوباره به‌روز می‌شود.
          </p>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-amber-100/80">
          <Heart aria-hidden="true" className="h-4 w-4 fill-amber-200/25 text-amber-200/90" />
          <p>برای ریحان؛ چون بعضی یادگاری‌ها فقط برای ماندن ساخته می‌شوند.</p>
        </div>
      </div>
    </section>
  );
};
