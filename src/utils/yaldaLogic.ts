import type { HafezGhazal } from '../data/hafezPool';

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'] as const;
const DAY_MS = 24 * 60 * 60 * 1000;
const TEHRAN_TIME_ZONE = 'Asia/Tehran';

export function toPersianDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}

/**
 * Picks a ghazal index guaranteed not to immediately repeat the current one
 * when poolLength > 1. Uses a deterministic random value injector for testing.
 */
export function pickNextGhazalIndex(
  poolLength: number,
  currentIndex: number | null,
  randomValue: number = Math.random()
): number {
  if (poolLength <= 0) {
    return 0;
  }
  if (poolLength === 1) {
    return 0;
  }
  const safeRandom = Math.min(Math.max(randomValue, 0), 0.9999999);
  if (currentIndex === null || currentIndex < 0 || currentIndex >= poolLength) {
    return Math.floor(safeRandom * poolLength);
  }
  const offset = Math.floor(safeRandom * (poolLength - 1));
  return offset >= currentIndex ? offset + 1 : offset;
}

/**
 * Formats a selected Hafez ghazal for clean clipboard sharing without emojis.
 */
export function formatFalForCopy(ghazal: HafezGhazal, senderName: string): string {
  const verses = ghazal.couplets
    .map((couplet) => `${couplet.first}\n${couplet.second}`)
    .join('\n\n');

  return [
    `فال حافظ شب یلدا — غزل ${toPersianDigits(ghazal.number)} (${ghazal.sourceLabel})`,
    ghazal.title,
    '',
    verses,
    '',
    `تفسیر فال:`,
    ghazal.interpretation,
    '',
    `با آرزوی بهترین‌ها — ${senderName}`,
  ].join('\n');
}

export interface SolsticeDaylightInfo {
  label: string;
  daylightDurationText: string;
  nightDurationText: string;
  growthNote: string;
  daysToNowruz: number;
  daylightSharePercent: number;
}

interface CalendarDate {
  year: number;
  month: number;
  day: number;
}

/** Read the calendar date in Tehran, independent of the visitor's device timezone. */
function getTehranCalendarDate(date: Date): CalendarDate {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TEHRAN_TIME_ZONE,
    calendar: 'gregory',
    numberingSystem: 'latn',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);

  const getPart = (type: 'year' | 'month' | 'day') => {
    const value = parts.find((part) => part.type === type)?.value;
    if (!value) {
      throw new Error(`Could not determine Tehran calendar ${type}`);
    }
    return Number(value);
  };

  return {
    year: getPart('year'),
    month: getPart('month'),
    day: getPart('day'),
  };
}

/**
 * Estimate sunrise-to-sunset duration for Tehran using the NOAA solar
 * declination approximation and the conventional -0.833° sunrise altitude
 * (including average atmospheric refraction and the Sun's apparent radius).
 */
function getTehranDaylightMinutes(date: Date): number {
  const year = date.getUTCFullYear();
  const dayOfYear = Math.floor((date.getTime() - Date.UTC(year, 0, 1)) / DAY_MS) + 1;
  const daysInYear = (Date.UTC(year + 1, 0, 1) - Date.UTC(year, 0, 1)) / DAY_MS;
  const gamma = (2 * Math.PI * (dayOfYear - 1)) / daysInYear;

  const solarDeclination =
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) +
    0.00148 * Math.sin(3 * gamma);

  const latitude = (35.6892 * Math.PI) / 180;
  const sunriseZenith = (90.833 * Math.PI) / 180;
  const cosineHourAngle =
    Math.cos(sunriseZenith) / (Math.cos(latitude) * Math.cos(solarDeclination)) -
    Math.tan(latitude) * Math.tan(solarDeclination);
  const boundedCosine = Math.max(-1, Math.min(1, cosineHourAngle));
  const hourAngleDegrees = (Math.acos(boundedCosine) * 180) / Math.PI;

  return 8 * hourAngleDegrees;
}

function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return `${toPersianDigits(hours)} ساعت و ${toPersianDigits(remainingMinutes)} دقیقه`;
}

/**
 * Provides a date-aware Tehran daylight estimate and a Nowruz countdown.
 * The countdown targets March 20 as the approximate local calendar date of
 * the spring equinox; the UI presents it as a day count, not an exact time.
 */
export function getSolsticeDaylightInfo(now: Date = new Date()): SolsticeDaylightInfo {
  const tehranDate = getTehranCalendarDate(now);
  const tehranDateUtc = new Date(Date.UTC(tehranDate.year, tehranDate.month - 1, tehranDate.day));
  const todayUtc = tehranDateUtc.getTime();

  const thisNowruzUtc = Date.UTC(tehranDate.year, 2, 20);
  const targetNowruzUtc =
    todayUtc <= thisNowruzUtc ? thisNowruzUtc : Date.UTC(tehranDate.year + 1, 2, 20);
  const daysToNowruz = Math.max(0, Math.round((targetNowruzUtc - todayUtc) / DAY_MS));

  const daylightMinutes = Math.round(getTehranDaylightMinutes(tehranDateUtc));
  const nightMinutes = 24 * 60 - daylightMinutes;
  const tomorrowDaylightMinutes = getTehranDaylightMinutes(
    new Date(tehranDateUtc.getTime() + DAY_MS)
  );
  const daylightChange = tomorrowDaylightMinutes - getTehranDaylightMinutes(tehranDateUtc);

  let growthNote: string;
  if (daylightChange > 0.005) {
    growthNote = 'روزهای تهران در حال بلندتر شدن‌اند؛ روشنایی روز کم‌کم بیشتر می‌شود.';
  } else if (daylightChange < -0.005) {
    growthNote = 'روزهای تهران در حال کوتاه‌تر شدن‌اند؛ روشنایی روز کم‌کم کمتر می‌شود.';
  } else {
    growthNote = 'طول روز در تهران نزدیک به نقطهٔ انقلاب فصلی تقریباً ثابت مانده است.';
  }

  return {
    label: 'روشنایی روز در تهران',
    daylightDurationText: `روشنایی امروز: ${formatDuration(daylightMinutes)}`,
    nightDurationText: `${formatDuration(nightMinutes)} شب`,
    growthNote,
    daysToNowruz,
    daylightSharePercent: Math.round((daylightMinutes / (24 * 60)) * 100),
  };
}

export function countDiscoveredBlessings(discoveredIds: readonly string[]): number {
  return new Set(discoveredIds).size;
}

export function areAllBlessingsDiscovered(
  discoveredIds: readonly string[],
  totalCount: number
): boolean {
  return totalCount > 0 && countDiscoveredBlessings(discoveredIds) >= totalCount;
}

/**
 * Detects standard Unicode emoji / pictograph characters so tests can enforce zero emojis.
 */
export function containsEmoji(text: string): boolean {
  return /[\p{Extended_Pictographic}\p{Emoji_Presentation}]/u.test(text);
}
