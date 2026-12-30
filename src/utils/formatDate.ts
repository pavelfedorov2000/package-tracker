import { MONTHS } from '../constants/months';

export const formatDate = (date: string) => {
  const [year, month, day] = date.split('-');

  return [day, MONTHS[Number(month) - 1], year];
};
