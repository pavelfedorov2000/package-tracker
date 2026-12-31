import { TCarrier } from './carrier';

export type TCarriersState = {
  carriers: TCarrier[];
  isLoading: boolean;
  error?: string;
};

export type TCarriersRootState = {
  carriers: TCarriersState;
};
