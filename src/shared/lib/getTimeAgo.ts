import { formatDate } from './formatDate';

import { TIME_AGO_TEXTS, TIME_MS } from '@shared/constants';

type TTimeUnit = keyof typeof TIME_AGO_TEXTS.units;

/** `(7_200_000, 'hour')` → `2 h ago` */
const formatTimeAgo = (passed: number, unit: TTimeUnit) =>
  `${Math.floor(passed / TIME_MS[unit])} ${TIME_AGO_TEXTS.units[unit]} ${
    TIME_AGO_TEXTS.ago
  }`;

/** `just now`, `5 min ago`, `3 h ago`, `2 d ago`, and the date after a week. */
export const getTimeAgo = (datetime: string, now: number) => {
  const passed = now - new Date(datetime).getTime();

  if (passed < TIME_MS.minute) return TIME_AGO_TEXTS.justNow;
  if (passed < TIME_MS.hour) return formatTimeAgo(passed, 'minute');
  if (passed < TIME_MS.day) return formatTimeAgo(passed, 'hour');
  if (passed < TIME_MS.week) return formatTimeAgo(passed, 'day');

  return formatDate(datetime);
};
