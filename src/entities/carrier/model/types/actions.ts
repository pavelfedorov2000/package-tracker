import { CARRIER_ACTION_TYPES } from '../constants';
import { TCarrier } from './carrier';

type TFetchCarriersAction = {
  type: typeof CARRIER_ACTION_TYPES.fetchCarriers;
};

type TFetchCarriersSuccessAction = {
  type: typeof CARRIER_ACTION_TYPES.fetchCarriersSuccess;
  payload: TCarrier[];
};

type TFetchCarriersErrorAction = {
  type: typeof CARRIER_ACTION_TYPES.fetchCarriersError;
  payload: string;
};

export type TCarriersAction =
  | TFetchCarriersAction
  | TFetchCarriersSuccessAction
  | TFetchCarriersErrorAction;
