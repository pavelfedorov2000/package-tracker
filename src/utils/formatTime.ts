export const formatTime = (time: string) => {
  return time
    .split(':')
    .filter((_, i) => i !== 2)
    .join(':');
};
