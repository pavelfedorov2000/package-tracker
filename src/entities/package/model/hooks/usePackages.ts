import { useSelector } from 'react-redux';

import { fetchPackages } from '../actions';
import { TPackagesRootState } from '../types';

import { useBoundActions } from '@shared/hooks';

const ACTIONS = { fetchPackages };

export const usePackages = () => {
  const { packages, isLoading, isMarkingDelivered } = useSelector(
    (state: TPackagesRootState) => state.packages,
  );

  return {
    packages,
    isLoading,
    isMarkingDelivered,
    ...useBoundActions(ACTIONS),
  };
};
