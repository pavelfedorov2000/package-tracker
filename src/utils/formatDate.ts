import { MONTHS } from '../constants/months';

/** Date in the time zone of the device: `30 Dec 2026`. */
export const formatDate = (datetime: string) => {
  const date = new Date(datetime);
  const day = `${date.getDate()}`.padStart(2, '0');

  return `${day} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
};
