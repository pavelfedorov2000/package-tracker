const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** Durations in milliseconds. */
export const TIME_MS = {
  minute: MINUTE,
  hour: HOUR,
  day: DAY,
  week: 7 * DAY,
} as const;

export const TIME_AGO_TEXTS = {
  justNow: 'just now',
  ago: 'ago',
  units: {
    minute: 'min',
    hour: 'h',
    day: 'd',
  },
} as const;
