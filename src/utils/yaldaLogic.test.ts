import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PERSIAN_AUDIO_TRACKS,
  PERSIAN_WISDOM_QUOTES,
  YALDA_BLESSINGS,
  YALDA_CONFIG,
  YALDA_TRADITIONS,
} from '../config/yaldaConfig';
import { HAFEZ_POOL } from '../data/hafezPool';
import {
  formatProjectCreationDate,
  getProjectElapsedDuration,
  PROJECT_BUILD_STARTED_AT,
} from './projectTimeline';
import { drawJoyfulFal } from './hafezService';
import {
  areAllBlessingsDiscovered,
  containsEmoji,
  countDiscoveredBlessings,
  formatFalForCopy,
  getSolsticeDaylightInfo,
  pickNextGhazalIndex,
  toPersianDigits,
} from './yaldaLogic';

test('toPersianDigits converts ASCII digits to Persian digits', () => {
  assert.equal(toPersianDigits(440), '۴۴۰');
  assert.equal(toPersianDigits('2026-12-21'), '۲۰۲۶-۱۲-۲۱');
});

test('pickNextGhazalIndex never repeats the current ghazal when pool has multiple items', () => {
  for (let current = 0; current < 10; current += 1) {
    for (const r of [0, 0.15, 0.5, 0.85, 0.999]) {
      const next = pickNextGhazalIndex(10, current, r);
      assert.notEqual(next, current);
      assert.ok(next >= 0 && next < 10);
    }
  }
});

test('pickNextGhazalIndex handles initial null and single-item pools', () => {
  assert.equal(pickNextGhazalIndex(5, null, 0.4), 2);
  assert.equal(pickNextGhazalIndex(1, 0, 0.8), 0);
  assert.equal(pickNextGhazalIndex(0, null, 0.5), 0);
});

test('formatFalForCopy includes title, couplets, interpretation, sender and no emojis', () => {
  const ghazal = HAFEZ_POOL[0];
  const formatted = formatFalForCopy(ghazal, YALDA_CONFIG.SENDER_NAME);
  assert.ok(formatted.includes(ghazal.title));
  assert.ok(formatted.includes(ghazal.couplets[0].first));
  assert.ok(formatted.includes(ghazal.interpretation));
  assert.ok(formatted.includes(YALDA_CONFIG.SENDER_NAME));
  assert.equal(formatted.includes('امیرحسین ملکی'), false);
  assert.equal(formatted.includes('قزوینی'), false);
  assert.equal(formatted.includes('همکاران'), false);
  assert.equal(containsEmoji(formatted), false);
});

test('getSolsticeDaylightInfo estimates seasonal Tehran daylight and Nowruz countdown', () => {
  const winter = getSolsticeDaylightInfo(new Date('2026-12-21T12:00:00Z'));
  assert.equal(winter.daysToNowruz, 89);
  assert.equal(winter.daylightDurationText, 'روشنایی امروز: ۹ ساعت و ۴۴ دقیقه');
  assert.equal(winter.nightDurationText, '۱۴ ساعت و ۱۶ دقیقه شب');
  assert.match(winter.growthNote, /کوتاه‌تر/);
  assert.equal(winter.daylightSharePercent, 41);

  const TehranAfterSolstice = getSolsticeDaylightInfo(new Date('2026-12-21T21:00:00Z'));
  assert.equal(TehranAfterSolstice.daysToNowruz, 88);
  assert.match(TehranAfterSolstice.growthNote, /بلندتر/);

  const summer = getSolsticeDaylightInfo(new Date('2027-06-21T12:00:00Z'));
  assert.ok(summer.daylightSharePercent > winter.daylightSharePercent);
  assert.ok(summer.nightDurationText.length > 0);

  const nowruz = getSolsticeDaylightInfo(new Date('2027-03-20T12:00:00Z'));
  assert.equal(nowruz.daysToNowruz, 0);

  const afterNowruz = getSolsticeDaylightInfo(new Date('2027-03-21T12:00:00Z'));
  assert.equal(afterNowruz.daysToNowruz, 365);

  assert.equal(
    containsEmoji(winter.label + winter.growthNote + winter.nightDurationText),
    false
  );
});

test('project timeline shows the Persian creation date and elapsed full days, hours, and minutes', () => {
  assert.equal(formatProjectCreationDate(), '۳۰ آذر ۱۴۰۵');

  const start = Date.parse(PROJECT_BUILD_STARTED_AT);
  assert.deepEqual(
    getProjectElapsedDuration(new Date(start + (2 * 60 + 59) * 60_000)),
    { days: 0, hours: 2, minutes: 59 }
  );
  assert.deepEqual(
    getProjectElapsedDuration(new Date(start + (27 * 60 + 7) * 60_000)),
    { days: 1, hours: 3, minutes: 7 }
  );
  assert.deepEqual(
    getProjectElapsedDuration(new Date(start - 60_000)),
    { days: 0, hours: 0, minutes: 0 }
  );
});

test('drawJoyfulFal selects from the bundled pool without repeating the current ghazal', () => {
  const result = drawJoyfulFal(0);
  assert.equal(result.source, 'curated');
  assert.equal(result.ghazal, HAFEZ_POOL[result.index]);
  assert.notEqual(result.index, 0);
});

test('blessing discovery helpers count unique IDs and detect completion', () => {
  assert.equal(countDiscoveredBlessings([]), 0);
  assert.equal(countDiscoveredBlessings(['pomegranate', 'pomegranate']), 1);
  assert.equal(areAllBlessingsDiscovered(['pomegranate', 'candle'], 3), false);
  assert.equal(areAllBlessingsDiscovered(['pomegranate', 'candle', 'watermelon'], 3), true);
});

test('personalized sender details, creator credit, repository links, and zero emojis across all data', () => {
  assert.equal(YALDA_CONFIG.SENDER_NAME, 'از طرف رفیقت');
  assert.equal(YALDA_CONFIG.SENDER_ROLE, 'با عشق، برای تو');
  assert.equal(YALDA_CONFIG.SEAL_DEDICATION, 'برای ریحان، از طرف رفیقش');
  assert.equal(YALDA_CONFIG.GITHUB_REPO_URL, 'https://github.com/MHDLabs/Yalda-Friends');
  assert.equal(YALDA_CONFIG.LIVE_SITE_URL, 'https://mhdlabs.github.io/Yalda-Friends/');
  assert.ok(YALDA_CONFIG.CREDIT_TEXT.includes('From Mahdi'));
  assert.ok(YALDA_CONFIG.CREDIT_TEXT.includes('To Qween Reyhan ♕'));
  assert.ok(YALDA_CONFIG.CREDIT_TEXT.includes('MHDLabs'));
  assert.equal(YALDA_CONFIG.CREDIT_TEXT.includes('همکاران'), false);

  const allTexts: string[] = [];
  for (const [, value] of Object.entries(YALDA_CONFIG)) {
    if (typeof value === 'string') {
      allTexts.push(value.replaceAll('♕', ''));
    }
  }
  for (const b of YALDA_BLESSINGS) {
    allTexts.push(b.title, b.subtitle, b.wish, b.closingLine);
  }
  for (const t of YALDA_TRADITIONS) {
    allTexts.push(t.title, t.subtitle, t.summary, t.detail, t.symbolMeaning);
  }
  assert.ok(PERSIAN_AUDIO_TRACKS.length >= 3);
  for (const track of PERSIAN_AUDIO_TRACKS) {
    assert.ok(track.url.startsWith('https://'));
    assert.ok(track.url.endsWith('.mp3'));
    allTexts.push(track.title, track.instrument, track.artist);
  }
  for (const q of PERSIAN_WISDOM_QUOTES) {
    allTexts.push(q.poet, q.theme, q.first, q.second);
  }
  for (const g of HAFEZ_POOL) {
    allTexts.push(g.sourceLabel, g.title, g.theme, g.interpretation);
    for (const c of g.couplets) {
      allTexts.push(c.first, c.second);
    }
  }

  for (const text of allTexts) {
    assert.equal(containsEmoji(text), false, `Unexpected emoji in: ${text}`);
    assert.equal(text.includes('همکاران'), false, `Unexpected colleagues text in: ${text}`);
    assert.equal(text.includes('قزوینی'), false, `Unexpected edition jargon in: ${text}`);
  }
});
