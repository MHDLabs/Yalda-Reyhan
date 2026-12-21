import type { HafezGhazal } from '../data/hafezPool';

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'] as const;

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
  nightDurationText: string;
  growthNote: string;
  daysToNowruz: number;
  daylightSharePercent: number;
}

/**
 * Estimates daylight duration for Tehran from the date's solar declination.
 * Sunrise and sunset include the standard atmospheric-refraction correction.
 */
export function getSolsticeDaylightInfo(now: Date = new Date()): SolsticeDaylightInfo {
  const year = now.getFullYear();
  const month = now.getMonth();
  const day = now.getDate();
  const msPerDay = 24 * 60 * 60 * 1000;

  // Use UTC date-only values to avoid daylight-saving and timezone boundary errors.
  const todayUtc = Date.UTC(year, month, day);
  const thisNowruzUtc = Date.UTC(year, 2, 20);
  const targetNowruzUtc =
    todayUtc <= thisNowruzUtc ? thisNowruzUtc : Date.UTC(year + 1, 2, 20);
  const daysToNowruz = Math.max(0, Math.round((targetNowruzUtc - todayUtc) / msPerDay));

  const dayOfYear = Math.round((todayUtc - Date.UTC(year, 0, 0)) / msPerDay);
  const latitude = (35.6892 * Math.PI) / 180;
  const solarDeclination =
    (-23.44 * Math.cos((2 * Math.PI * (dayOfYear + 10)) / 365.2422) * Math.PI) / 180;
  const sunriseAltitude = (-0.833 * Math.PI) / 180;

  const cosineHourAngle =
    (Math.sin(sunriseAltitude) -
      Math.sin(latitude) * Math.sin(solarDeclination)) /
    (Math.cos(latitude) * Math.cos(solarDeclination));
  const hourAngle = Math.acos(Math.max(-1, Math.min(1, cosineHourAngle)));
  const daylightHours = (24 * hourAngle) / Math.PI;

  const nightMinutes = Math.round((24 - daylightHours) * 60);
  const nightHours = Math.floor(nightMinutes / 60);
  const remainingMinutes = nightMinutes % 60;

  return {
    label: 'روشنایی روز در تهران',
    nightDurationText: `${toPersianDigits(nightHours)} ساعت و ${toPersianDigits(remainingMinutes)} دقیقه شب`,
    growthNote: 'پس از انقلاب زمستانی، روشنایی روزها در نیمکره شمالی به‌تدریج بیشتر می‌شود',
    daysToNowruz,
    daylightSharePercent: Math.round((daylightHours / 24) * 100),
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
