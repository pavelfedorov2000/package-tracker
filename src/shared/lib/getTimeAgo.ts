import { formatDate } from './formatDate';

import { TIME_MS } from '@shared/constants';

/** `just now`, `5 min ago`, `3 h ago`, `2 d ago`, and the date after a week. */
export const getTimeAgo = (datetime: string, now: number) => {
  const passed = now - new Date(datetime).getTime();

  if (passed < TIME_MS.minute) return 'just now';
  if (passed < TIME_MS.hour) {
    return `${Math.floor(passed / TIME_MS.minute)} min ago`;
  }
  if (passed < TIME_MS.day) {
    return `${Math.floor(passed / TIME_MS.hour)} h ago`;
  }
  if (passed < TIME_MS.week) {
    return `${Math.floor(passed / TIME_MS.day)} d ago`;
  }

  return formatDate(datetime);
};
