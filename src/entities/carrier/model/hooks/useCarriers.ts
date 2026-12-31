import { useSelector } from 'react-redux';

import { fetchCarriers } from '../actions';
import { TCarriersRootState } from '../types';

import { useBoundActions } from '@shared/hooks';

const ACTIONS = { fetchCarriers };

export const useCarriers = () => {
  const { carriers, isLoading } = useSelector(
    (state: TCarriersRootState) => state.carriers,
  );

  return { carriers, isLoading, ...useBoundActions(ACTIONS) };
};
