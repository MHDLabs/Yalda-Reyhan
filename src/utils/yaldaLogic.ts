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
 * Calculates winter solstice daylight progression details for Tehran latitude (~35.7°N).
 * Always stays deterministic and positive around the Yalda turning point.
 */
export function getSolsticeDaylightInfo(now: Date = new Date()): SolsticeDaylightInfo {
  const year = now.getFullYear();
  const nextNowruz = new Date(Date.UTC(year + 1, 2, 20));
  const thisNowruz = new Date(Date.UTC(year, 2, 20));
  const targetNowruz = now < thisNowruz ? thisNowruz : nextNowruz;
  const msPerDay = 24 * 60 * 60 * 1000;
  const daysToNowruz = Math.max(
    1,
    Math.min(365, Math.ceil((targetNowruz.getTime() - now.getTime()) / msPerDay))
  );

  // At Tehran solstice (Dec 21): ~9h 45m daylight, ~14h 15m night (~40.6% daylight).
  return {
    label: 'آغاز فزونی روشنایی',
    nightDurationText: '۱۴ ساعت و ۱۵ دقیقه شب',
    growthNote: 'از فردا، هر روز یک دقیقه به روشنایی روز افزوده می‌شود',
    daysToNowruz,
    daylightSharePercent: 41,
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
