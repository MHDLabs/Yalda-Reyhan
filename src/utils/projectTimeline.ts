export const PROJECT_BUILD_STARTED_AT = '2026-12-21T21:00:00+03:30';
export const PROJECT_BUILD_FINISHED_AT = '2026-12-21T23:59:00+03:30';
export const PROJECT_BUILD_START_TIME = '۲۱:۰۰';
export const PROJECT_BUILD_END_TIME = '۲۳:۵۹';
export const PROJECT_TIME_ZONE = 'Asia/Tehran';

export interface ProjectElapsedDuration {
  days: number;
  hours: number;
  minutes: number;
}

/**
 * Returns completed 24-hour days plus the remaining hours and minutes
 * since the fixed project start instant. A future start is clamped to zero.
 */
export function getProjectElapsedDuration(
  now: Date = new Date(),
  startedAt: string = PROJECT_BUILD_STARTED_AT
): ProjectElapsedDuration {
  const elapsedMilliseconds = Math.max(0, now.getTime() - Date.parse(startedAt));
  const totalMinutes = Math.floor(elapsedMilliseconds / 60_000);
  const minutesPerDay = 24 * 60;

  return {
    days: Math.floor(totalMinutes / minutesPerDay),
    hours: Math.floor((totalMinutes % minutesPerDay) / 60),
    minutes: totalMinutes % 60,
  };
}

/** Formats the fixed creation instant as a Solar Hijri date in Tehran time. */
export function formatProjectCreationDate(): string {
  return new Intl.DateTimeFormat('fa-IR-u-ca-persian-nu-arabext', {
    timeZone: PROJECT_TIME_ZONE,
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(PROJECT_BUILD_STARTED_AT));
}
