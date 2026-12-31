import { Dispatch } from 'redux';

import { CarrierResponse } from '../../interfaces/CarrierResponse';
import { ACTION_TYPES } from '../actionsList';
import { CarriersAction } from '../types/carriers';

import { API_ENDPOINTS, apiClient } from '@shared/api';

export const fetchCarriers = () => {
  return async (dispatch: Dispatch<CarriersAction>) => {
    try {
      dispatch({ type: ACTION_TYPES.fetchCarriers });
      const response = await apiClient.get<CarrierResponse[]>(
        API_ENDPOINTS.carriers,
      );
      const data = response.data.map(({ string, ...carrier }) => ({
        ...carrier,
        title: string,
      }));
      dispatch({
        type: ACTION_TYPES.fetchCarriersSuccess,
        payload: data,
      });
    } catch {
      dispatch({
        type: ACTION_TYPES.fetchCarriersError,
        payload: 'Something went wrong',
      });
    }
  };
};
