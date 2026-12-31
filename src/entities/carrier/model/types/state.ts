import { CARRIER_ACTION_TYPES } from '../constants';
import { TCarrier } from './carrier';

export type TCarriersState = {
  carriers: TCarrier[];
  isLoading: boolean;
  error?: string;
};

export type TCarriersRootState = {
  carriers: TCarriersState;
};

export type TCarriersAction =
  | { type: typeof CARRIER_ACTION_TYPES.fetchCarriers }
  | {
      type: typeof CARRIER_ACTION_TYPES.fetchCarriersSuccess;
      payload: TCarrier[];
    }
  | { type: typeof CARRIER_ACTION_TYPES.fetchCarriersError; payload: string };
