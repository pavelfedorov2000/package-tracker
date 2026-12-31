import { useCallback, useEffect } from 'react';

import { useCarriers } from '@entities/carrier';
import { usePackages } from '@entities/package';

import { useBooleanState } from '@shared/hooks';

/** Loads the packages as soon as the user is authorized. */
export const useLoadPackages = (isAuthFinished: boolean) => {
  const { isLoading, fetchPackages } = usePackages();
  const { fetchCarriers } = useCarriers();
  const [isFirstLoading, { setIsFalse: finishFirstLoading }] =
    useBooleanState(true);

  const loadPackages = useCallback(async () => {
    // Skips the request if the carriers are already loaded
    fetchCarriers();
    await fetchPackages();
  }, [fetchCarriers, fetchPackages]);

  useEffect(() => {
    if (!isAuthFinished) return;

    loadPackages().finally(finishFirstLoading);
  }, [isAuthFinished, loadPackages, finishFirstLoading]);

  return { isFirstLoading, isRefreshing: isLoading, refresh: loadPackages };
};
