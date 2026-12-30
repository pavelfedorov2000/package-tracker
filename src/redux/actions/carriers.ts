import { Dispatch } from 'redux';
import { CarrierResponse } from '../../interfaces/CarrierResponse';
import { apiClient } from '../../services/ApiService';
import { ACTION_TYPES } from '../actionsList';
import { CarriersAction } from '../types/carriers';

export const fetchCarriers = () => {
  return async (dispatch: Dispatch<CarriersAction>) => {
    try {
      dispatch({ type: ACTION_TYPES.fetchCarriers });
      const response = await apiClient.get<CarrierResponse[]>(
        'api/v1/carriers/',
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
