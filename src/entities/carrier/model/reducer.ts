import { CARRIER_ACTION_TYPES } from './constants';
import { TCarriersAction, TCarriersState } from './types';

const initialState: TCarriersState = {
  carriers: [],
  isLoading: false,
};

export const carriersReducer = (
  state = initialState,
  action: TCarriersAction,
): TCarriersState => {
  switch (action.type) {
    case CARRIER_ACTION_TYPES.fetchCarriers: {
      return { ...state, isLoading: true, error: undefined };
    }
    case CARRIER_ACTION_TYPES.fetchCarriersSuccess: {
      return { carriers: action.payload, isLoading: false };
    }
    case CARRIER_ACTION_TYPES.fetchCarriersError: {
      return { carriers: [], isLoading: false, error: action.payload };
    }
    default: {
      return state;
    }
  }
};
