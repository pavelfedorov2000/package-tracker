import { TCarrier } from '@entities/carrier';

export type TCarrierItemProps = {
  carrier: TCarrier;
  onSelect: (carrier: TCarrier) => void;
};
