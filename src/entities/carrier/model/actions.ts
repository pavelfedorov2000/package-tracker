import { Dispatch } from 'redux';

import { getCarriers } from '../api';
import { CARRIER_ACTION_TYPES } from './constants';
import { TCarriersAction } from './types';

export const fetchCarriers =
  () => async (dispatch: Dispatch<TCarriersAction>) => {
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
