import { Dispatch } from 'redux';

import { getCarriers } from '../api';
import { CARRIER_ACTION_TYPES } from './constants';
import { TCarriersAction, TCarriersRootState } from './types';

/** The list does not change while the app is open, so it is loaded only once. */
export const fetchCarriers =
  () =>
  async (
    dispatch: Dispatch<TCarriersAction>,
    getState: () => TCarriersRootState,
  ) => {
    const { carriers, isLoading } = getState().carriers;

    if (isLoading || carriers.length > 0) return;

    dispatch({ type: CARRIER_ACTION_TYPES.fetchCarriers });

    try {
      dispatch({
        type: CARRIER_ACTION_TYPES.fetchCarriersSuccess,
        payload: await getCarriers(),
      });
    } catch {
      dispatch({
        type: CARRIER_ACTION_TYPES.fetchCarriersError,
        payload: 'Something went wrong',
      });
    }
  };
