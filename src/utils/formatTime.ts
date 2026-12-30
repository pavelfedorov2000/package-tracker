/** Time in the time zone of the device: `09:05`. */
export const formatTime = (datetime: string) => {
  const date = new Date(datetime);

  return [date.getHours(), date.getMinutes()]
    .map((value) => `${value}`.padStart(2, '0'))
    .join(':');
};
