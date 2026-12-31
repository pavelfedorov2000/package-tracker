import { useEffect, useState } from 'react';

import { TIME_MS } from '@shared/constants';

/** Current timestamp that is refreshed every minute. */
export const useCurrentTime = () => {
  const [currentTime, setCurrentTime] = useState(Date.now);

  useEffect(() => {
    const interval = setInterval(
      () => setCurrentTime(Date.now()),
      TIME_MS.minute,
    );

    return () => clearInterval(interval);
  }, []);

  return currentTime;
};
